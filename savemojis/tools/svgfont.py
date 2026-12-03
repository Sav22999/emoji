#!/usr/bin/env python3
"""
(SavEmojis Color uses the SVG reader of this file through tools/build-font.py; it is the add-on's
tools/build-twemoji-font.py, kept identical so that both fonts read SVG the same way.)

Builds font/twemoji.ttf: a colour font (COLRv0 + CPAL) made from the Twemoji SVG files.

    python3 tools/build-twemoji-font.py <twemoji folder> [emoji-test.txt] [-o font/twemoji.ttf]

<twemoji folder> is a copy of https://github.com/jdecked/twemoji (the maintained Twemoji) with assets/svg/. Only that
folder is needed:
    git clone --depth 1 --filter=blob:none --sparse --branch v17.0.3 https://github.com/jdecked/twemoji.git
    cd twemoji && git sparse-checkout set --no-cone /assets/svg /LICENSE-GRAPHICS /package.json

emoji-test.txt (https://unicode.org/Public/emoji/latest/emoji-test.txt) is optional but recommended: with it the font
also understands every way an emoji can be written (with or without the variation selector U+FE0F).

Why COLRv0: it is the colour format every engine the add-on runs in can draw, on every system — Firefox and
Thunderbird (Gecko), Chrome and Edge (Blink/Skia) on Windows, macOS, Linux and ChromeOS. SVG-in-OpenType fonts (the
other Twemoji TTF around) are not drawn by Chrome. Twemoji is flat colours, so nothing is lost.

Needs only fontTools (pip install fonttools).
"""

import argparse
import itertools
import json
import math
import os
import re
import sys
import xml.etree.ElementTree as ET

from fontTools.colorLib.builder import buildCOLR, buildCPAL
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from fontTools.fontBuilder import FontBuilder
from fontTools.misc.transform import Identity, Transform
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.recordingPen import RecordingPen
from fontTools.pens.reverseContourPen import ReverseContourPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.svgLib.path import parse_path

UPM = 1024
ASCENT, DESCENT = 896, -128          # the 36×36 drawing fills the em from -128 to 896 (the proportions of Twemoji Mozilla)
LINE_ASCENT, LINE_DESCENT, LINE_GAP = 954, -182, 92
SCALE = UPM / 36
CU2QU_ERROR = 0.5                    # font units: how far the quadratic curves may stray from Twemoji's cubic ones
FE0F, ZWJ = 0xFE0F, 0x200D
# drawn by nobody, but needed so that sequences can be shaped: keycap bases, joiners, the tags of subdivision flags
SUPPORT = {0x23: True, 0x2A: True, **{c: True for c in range(0x30, 0x3A)}, ZWJ: False, FE0F: False, 0x20E3: False,
           **{c: False for c in range(0xE0020, 0xE0080)}}   # True: as wide as an emoji, False: no width

# CSS colour names (the ones Twemoji has used; add more here if a new release needs them)
NAMED = {'black': '#000000', 'white': '#ffffff', 'red': '#ff0000', 'green': '#008000', 'navy': '#000080', 'blue': '#0000ff',
         'yellow': '#ffff00', 'orange': '#ffa500', 'gray': '#808080', 'grey': '#808080', 'silver': '#c0c0c0', 'maroon': '#800000',
         'purple': '#800080', 'olive': '#808000', 'teal': '#008080', 'lime': '#00ff00', 'aqua': '#00ffff', 'fuchsia': '#ff00ff',
         'gold': '#ffd700', 'none': None, 'transparent': None}


def log(*args):
    print(*args, file=sys.stderr)


# ---------------------------------------------------------------- SVG

def parse_transform(text):
    """An SVG transform list as a fontTools Transform."""
    result = Identity
    for name, args in re.findall(r'(matrix|translate|scale|rotate|skewX|skewY)\s*\(([^)]*)\)', text or ''):
        v = [float(x) for x in re.split(r'[\s,]+', args.strip()) if x]
        if name == 'matrix':
            t = Transform(*v)
        elif name == 'translate':
            t = Transform(1, 0, 0, 1, v[0], v[1] if len(v) > 1 else 0)
        elif name == 'scale':
            t = Transform(v[0], 0, 0, v[1] if len(v) > 1 else v[0], 0, 0)
        elif name == 'rotate':
            a = math.radians(v[0])
            t = Transform(math.cos(a), math.sin(a), -math.sin(a), math.cos(a), 0, 0)
            if len(v) == 3:
                t = Transform(1, 0, 0, 1, v[1], v[2]).transform(t).transform(Transform(1, 0, 0, 1, -v[1], -v[2]))
        elif name == 'skewX':
            t = Transform(1, 0, math.tan(math.radians(v[0])), 1, 0, 0)
        else:
            t = Transform(1, math.tan(math.radians(v[0])), 0, 1, 0, 0)
        result = result.transform(t)
    return result


def parse_color(value, opacity):
    if value is None:
        return None
    value = value.strip().lower()
    value = NAMED.get(value, value)
    if value is None:
        return None
    m = re.fullmatch(r'#([0-9a-f]{3}|[0-9a-f]{6})', value)
    if not m:
        raise ValueError(f'unsupported colour {value!r}')
    h = m.group(1)
    if len(h) == 3:
        h = ''.join(c * 2 for c in h)
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), max(0, min(255, round(opacity * 255))))


def shape_path(tag, a):
    """Path data for the basic shapes."""
    f = lambda k, d=0.0: float(a.get(k, d))
    if tag == 'path':
        return a.get('d', '')
    if tag == 'circle':
        cx, cy, r = f('cx'), f('cy'), f('r')
        return f'M{cx - r},{cy}A{r},{r} 0 1,0 {cx + r},{cy}A{r},{r} 0 1,0 {cx - r},{cy}Z'
    if tag == 'ellipse':
        cx, cy, rx, ry = f('cx'), f('cy'), f('rx'), f('ry')
        return f'M{cx - rx},{cy}A{rx},{ry} 0 1,0 {cx + rx},{cy}A{rx},{ry} 0 1,0 {cx - rx},{cy}Z'
    if tag == 'rect':
        x, y, w, h = f('x'), f('y'), f('width'), f('height')
        rx = float(a.get('rx', a.get('ry', 0)))
        ry = float(a.get('ry', rx))
        if rx or ry:
            rx, ry = min(rx, w / 2), min(ry, h / 2)
            return (f'M{x + rx},{y}H{x + w - rx}A{rx},{ry} 0 0,1 {x + w},{y + ry}V{y + h - ry}A{rx},{ry} 0 0,1 {x + w - rx},{y + h}'
                    f'H{x + rx}A{rx},{ry} 0 0,1 {x},{y + h - ry}V{y + ry}A{rx},{ry} 0 0,1 {x + rx},{y}Z')
        return f'M{x},{y}H{x + w}V{y + h}H{x}Z'
    if tag in ('polygon', 'polyline'):
        pts = [float(p) for p in re.split(r'[\s,]+', a.get('points', '').strip()) if p]
        if len(pts) < 4:
            return ''
        d = 'M' + ' L'.join(f'{pts[i]},{pts[i + 1]}' for i in range(0, len(pts) - 1, 2))
        return d + ('Z' if tag == 'polygon' else '')
    if tag == 'line':
        return f"M{f('x1')},{f('y1')}L{f('x2')},{f('y2')}"
    return ''


def record(d, transform):
    """Path data drawn through a transform; every subpath is closed (a filled shape always is)."""
    rec = RecordingPen()
    parse_path(d, TransformPen(rec, transform))
    return [(op if op != 'endPath' else 'closePath', args) for op, args in rec.value]


def contours(value):
    out, current = [], []
    for op, args in value:
        current.append((op, args))
        if op in ('closePath', 'endPath'):
            out.append(current)
            current = []
    if current:
        out.append(current + [('closePath', ())])
    return out


def flatten(contour, steps=8):
    """Points along a contour (curves sampled), for orientation, nesting and strokes."""
    pts, last = [], None
    for op, args in contour:
        if op == 'moveTo':
            last = args[0]
            pts.append(last)
        elif op == 'lineTo':
            last = args[0]
            pts.append(last)
        elif op in ('curveTo', 'qCurveTo'):
            ctrl = [last] + list(args)
            if op == 'qCurveTo' and len(ctrl) > 3:      # implied on-curve points: approximate with the controls
                pts.extend(ctrl[1:])
            else:
                for i in range(1, steps + 1):
                    t = i / steps
                    pts.append(bezier(ctrl, t))
            last = args[-1]
    return pts


def bezier(ctrl, t):
    pts = list(ctrl)
    while len(pts) > 1:
        pts = [((1 - t) * a[0] + t * b[0], (1 - t) * a[1] + t * b[1]) for a, b in zip(pts, pts[1:])]
    return pts[0]


def area(pts):
    return sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(pts, pts[1:] + pts[:1])) / 2


def inside(point, poly):
    x, y = point
    hit = False
    for (x1, y1), (x2, y2) in zip(poly, poly[1:] + poly[:1]):
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1:
            hit = not hit
    return hit


def reverse(contour):
    rec = RecordingPen()
    pen = ReverseContourPen(rec)
    for op, args in contour:
        getattr(pen, op)(*args)
    return rec.value


def even_odd_to_nonzero(value):
    """TrueType fills with the nonzero rule: give contours alternate directions by how deep they are nested."""
    cs = contours(value)
    polys = [flatten(c) for c in cs]
    out = []
    for i, c in enumerate(cs):
        if len(polys[i]) < 3:
            continue
        probe = polys[i][0]
        depth = sum(1 for j, p in enumerate(polys) if j != i and len(p) >= 3 and inside(probe, p))
        positive = area(polys[i]) > 0
        out.extend(c if positive == (depth % 2 == 0) else reverse(c))
    return out


def stroke(value, width):
    """A stroked line as filled polygons: a quad per segment and a round joint at every point (all one direction)."""
    out, r = [], width / 2

    def polygon(pts):
        if area(pts) < 0:
            pts = pts[::-1]
        return [('moveTo', (pts[0],))] + [('lineTo', (p,)) for p in pts[1:]] + [('closePath', ())]

    for c in contours(value):
        pts = flatten(c, 12)
        for (x1, y1), (x2, y2) in zip(pts, pts[1:]):
            length = math.hypot(x2 - x1, y2 - y1)
            if length == 0:
                continue
            nx, ny = -(y2 - y1) / length * r, (x2 - x1) / length * r
            out += polygon([(x1 + nx, y1 + ny), (x2 + nx, y2 + ny), (x2 - nx, y2 - ny), (x1 - nx, y1 - ny)])
        for x, y in pts:
            out += polygon([(x + r * math.cos(k * math.pi / 8), y + r * math.sin(k * math.pi / 8)) for k in range(16)])
    return out


def svg_layers(path):
    """The layers of an SVG, in painting order: [(recorded outline in font units, (r, g, b, a))]."""
    root = ET.parse(path).getroot()
    tag = lambda el: el.tag.split('}')[-1]
    vb = [float(x) for x in re.split(r'[\s,]+', root.get('viewBox', '0 0 36 36').strip())]
    s = 36 / max(vb[2], vb[3])
    # the drawing (centred if it is not square) → font units, y up
    base = Transform(SCALE, 0, 0, -SCALE, 0, ASCENT).transform(
        Transform(s, 0, 0, s, (36 - vb[2] * s) / 2 - vb[0] * s, (36 - vb[3] * s) / 2 - vb[1] * s))
    layers, notes = [], set()

    def walk(el, transform, style):
        t = tag(el)
        if t in ('defs', 'clipPath', 'mask', 'title', 'desc', 'metadata', 'style', 'linearGradient', 'radialGradient'):
            return
        if el.get('clip-path'):
            notes.add('clip-path ignored')
        if el.get('mask'):
            notes.add('mask ignored')
        style = dict(style)
        for k in ('fill', 'fill-rule', 'stroke', 'stroke-width'):
            if el.get(k) is not None:
                style[k] = el.get(k)
        style['opacity'] = style.get('opacity', 1.0) * float(el.get('opacity', 1))
        if el.get('fill-opacity') is not None:
            style['fill-opacity'] = float(el.get('fill-opacity'))
        transform = transform.transform(parse_transform(el.get('transform')))
        if t in ('svg', 'g', 'a', 'switch'):
            for child in el:
                walk(child, transform, style)
            return
        d = shape_path(t, el.attrib)
        if not d:
            if t not in ('use',):
                return
            notes.add('use ignored')
            return
        fill = parse_color(style.get('fill', '#000000'), style['opacity'] * style.get('fill-opacity', 1.0))
        if fill is not None and fill[3] > 0:
            value = record(d, transform)
            if style.get('fill-rule') == 'evenodd':
                value = even_odd_to_nonzero(value)
            layers.append((value, fill))
        stroke_color = parse_color(style.get('stroke'), style['opacity'])
        if stroke_color is not None and stroke_color[3] > 0:
            width = float(style.get('stroke-width', 1))
            # stroke in drawing units, then into font units
            outline = stroke(record(d, Identity.transform(transform)), width * abs(transform[0]) or width)
            layers.append((outline, stroke_color))

    walk(root, base, {})
    return layers, notes


# ---------------------------------------------------------------- the font

def glyph_from(value):
    tt = TTGlyphPen(None)
    pen = Cu2QuPen(tt, CU2QU_ERROR, reverse_direction=False)
    for op, args in value:
        getattr(pen, op)(*args)
    return tt.glyph()


def outline_key(glyph):
    if not glyph.numberOfContours:
        return None
    coords = glyph.coordinates
    return (tuple(glyph.endPtsOfContours), tuple(glyph.flags), tuple((int(round(x)), int(round(y))) for x, y in coords))


def sequences_from_test(path):
    """emoji-test.txt: every listed way of writing an emoji (fully-qualified, minimally-qualified, unqualified)."""
    seqs = []
    for line in open(path, encoding='utf-8'):
        m = re.match(r'^([0-9A-F ]+?)\s*;\s*(fully-qualified|minimally-qualified|unqualified)\s*#', line)
        if m:
            seqs.append(tuple(int(c, 16) for c in m.group(1).split()))
    return seqs


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('twemoji')
    ap.add_argument('emoji_test', nargs='?')
    ap.add_argument('-o', '--output', default=os.path.join(os.path.dirname(__file__), '..', 'font', 'twemoji.ttf'))
    ap.add_argument('--version', default='')
    args = ap.parse_args()

    svg_dir = os.path.join(args.twemoji, 'assets', 'svg')
    version = args.version
    if not version and os.path.isfile(os.path.join(args.twemoji, 'package.json')):
        version = json.load(open(os.path.join(args.twemoji, 'package.json'))).get('version', '')
    version = version or 'unknown'

    files = sorted(f[:-4] for f in os.listdir(svg_dir) if re.fullmatch(r'[0-9a-f]+(-[0-9a-f]+)*\.svg', f))
    log(f'Twemoji {version}: {len(files)} SVG files')

    order = ['.notdef']
    glyphs = {'.notdef': TTGlyphPen(None).glyph()}
    widths = {'.notdef': UPM}
    palette, palette_index = [], {}
    layer_by_outline = {}
    colr = {}
    emoji_glyph = {}          # code points (tuple, with fe0f as in the file name) -> glyph name
    notes = {}

    for n, name in enumerate(files):
        cps = tuple(int(x, 16) for x in name.split('-'))
        try:
            layers, why = svg_layers(os.path.join(svg_dir, name + '.svg'))
        except Exception as e:
            log(f'  skipped {name}.svg: {e}')
            continue
        if why:
            notes[name] = sorted(why)
        base = f'e{n}'
        order.append(base)
        glyphs[base] = TTGlyphPen(None).glyph()
        widths[base] = UPM
        stack = []
        for value, color in layers:
            g = glyph_from(value)
            key = outline_key(g)
            if key is None:
                continue
            if key not in layer_by_outline:
                lname = f'l{len(layer_by_outline)}'
                layer_by_outline[key] = lname
                order.append(lname)
                glyphs[lname] = g
                widths[lname] = UPM
            if color not in palette_index:
                palette_index[color] = len(palette)
                palette.append(color)
            stack.append((layer_by_outline[key], palette_index[color]))
        colr[base] = stack
        emoji_glyph[cps] = base

    # characters that only take part in sequences
    cmap = {}
    for cp, wide in SUPPORT.items():
        if (cp,) in emoji_glyph:
            continue
        g = f'u{cp:04X}'
        order.append(g)
        glyphs[g] = TTGlyphPen(None).glyph()
        widths[g] = UPM if wide else 0
        cmap[cp] = g
    for cps, g in emoji_glyph.items():
        if len(cps) == 1:
            cmap[cps[0]] = g

    # sequences: the file names, the same without fe0f, and every form listed by Unicode
    by_plain = {}
    for cps, g in emoji_glyph.items():
        by_plain.setdefault(tuple(c for c in cps if c != FE0F), g)
    ligatures = {}

    def add(seq, g):
        if len(seq) > 1 and all(c in cmap for c in seq):
            ligatures.setdefault(seq, g)

    for cps, g in emoji_glyph.items():
        add(cps, g)
        plain = tuple(c for c in cps if c != FE0F)
        add(plain, g)
        # with the variation selector after any of the first characters (how many keyboards write them)
        slots = [i for i, c in enumerate(plain) if c not in (ZWJ, 0x20E3) and not 0x1F3FB <= c <= 0x1F3FF and not 0xE0020 <= c <= 0xE007F]
        for k in range(1, min(3, len(slots)) + 1):
            for chosen in itertools.combinations(slots, k):
                seq = []
                for i, c in enumerate(plain):
                    seq.append(c)
                    if i in chosen:
                        seq.append(FE0F)
                add(tuple(seq), g)
    if args.emoji_test:
        listed = 0
        for seq in sequences_from_test(args.emoji_test):
            g = by_plain.get(tuple(c for c in seq if c != FE0F))
            if g:
                add(seq, g)
                listed += 1
        log(f'  {listed} sequences listed by Unicode matched')
    # a single emoji followed by fe0f is drawn by the emoji itself: the shaper drops the variation selector

    log(f'  glyphs: {len(order)} ({len(layer_by_outline)} shared layers), colours: {len(palette)}, ligatures: {len(ligatures)}')
    if len(order) > 65535:
        raise SystemExit('too many glyphs for one font')

    fb = FontBuilder(UPM, isTTF=True)
    fb.setupGlyphOrder(order)
    fb.setupCharacterMap(cmap)
    fb.setupGlyf(glyphs)
    glyf = fb.font['glyf']
    metrics = {}
    for g in order:
        gl = glyf[g]
        gl.recalcBounds(glyf)
        metrics[g] = (widths[g], getattr(gl, 'xMin', 0) if gl.numberOfContours else 0)
    fb.setupHorizontalMetrics(metrics)
    fb.setupHorizontalHeader(ascent=LINE_ASCENT, descent=LINE_DESCENT, lineGap=LINE_GAP)
    family = 'Twemoji'
    fb.setupNameTable({
        'copyright': 'Copyright Twitter, Inc. and other contributors. Graphics licensed under CC-BY 4.0: https://creativecommons.org/licenses/by/4.0/',
        'familyName': family,
        'styleName': 'Regular',
        'uniqueFontIdentifier': f'{family} {version}',
        'fullName': family,
        'version': f'Version {version}',
        'psName': 'Twemoji',
        'manufacturer': 'Twemoji (jdecked/twemoji); font built for the Emoji add-on by Saverio Morelli',
        'licenseDescription': 'Graphics: CC-BY 4.0 (Twitter, Inc. and other contributors). This font is made from them.',
        'licenseInfoURL': 'https://creativecommons.org/licenses/by/4.0/',
        'vendorURL': 'https://github.com/jdecked/twemoji',
    })
    fb.setupOS2(version=4, sTypoAscender=ASCENT, sTypoDescender=DESCENT, sTypoLineGap=LINE_GAP,
                usWinAscent=LINE_ASCENT, usWinDescent=-LINE_DESCENT, fsType=0, achVendID='SAVM',
                fsSelection=0x40 | 0x80, usWeightClass=400, ulCodePageRange1=1)
    fb.setupPost(keepGlyphNames=False)
    fb.font['CPAL'] = buildCPAL([[(r / 255, g / 255, b / 255, a / 255) for r, g, b, a in palette]])
    fb.font['COLR'] = buildCOLR(colr, version=0)

    rules = []
    for seq, g in sorted(ligatures.items(), key=lambda kv: (-len(kv[0]), kv[0])):
        rules.append('    sub ' + ' '.join(cmap[c] for c in seq) + f' by {g};')
    fea = ('languagesystem DFLT dflt;\nlanguagesystem latn dflt;\n\n'
           'lookup emoji_sequences useExtension {\n' + '\n'.join(rules) + '\n} emoji_sequences;\n\n'
           'feature ccmp {\n    lookup emoji_sequences;\n} ccmp;\n')
    addOpenTypeFeaturesFromString(fb.font, fea)

    out = os.path.abspath(args.output)
    fb.save(out)
    log(f'  saved {out} ({os.path.getsize(out) // 1024} KB)')
    if notes:
        log(f'  notes: {len(notes)} files: ' + ', '.join(f'{k} ({", ".join(v)})' for k, v in list(notes.items())[:10]))


if __name__ == '__main__':
    main()
