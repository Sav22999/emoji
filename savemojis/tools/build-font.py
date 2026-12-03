#!/usr/bin/env python3
"""
SavEmojis Color — builds the fonts from savemojis/svg/.

    python3 savemojis/tools/build-font.py [--version 0.1]

Writes into savemojis/fonts/:

    SavEmojisColor.ttf    TrueType outlines + COLRv0/CPAL + OpenType-SVG
    SavEmojisColor.otf    CFF outlines      + COLRv0/CPAL + OpenType-SVG
    SavEmojisColor.woff   the TTF compressed for the web (WOFF2 too, when the brotli module is installed)

Why both colour tables in one file: every system and browser draws at least one of them.
COLRv0 — Chrome, Edge, Opera and every Chromium browser, Firefox, Windows (DirectWrite), Android, Linux (FreeType/Cairo).
OpenType-SVG — Safari and every app on macOS and iOS, Firefox, Adobe apps.
A program picks the table it knows; the drawing is the same in both (flat colours with transparency).

Needs only fontTools (pip install fonttools; brotli for WOFF2).
"""

import argparse
import importlib.util
import os
import re
import sys
import xml.etree.ElementTree as ET

from fontTools.colorLib.builder import buildCOLR, buildCPAL
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.t2CharStringPen import T2CharStringPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont, newTable
from fontTools.ttLib.tables.S_V_G_ import SVGDocument

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, '..'))

# the SVG reader and the sequence rules are shared with the Twemoji font of the add-on (tools/build-twemoji-font.py)
spec = importlib.util.spec_from_file_location('svgfont', os.path.join(HERE, 'svgfont.py'))
svgfont = importlib.util.module_from_spec(spec)
spec.loader.exec_module(svgfont)
UPM, ASCENT, DESCENT = svgfont.UPM, svgfont.ASCENT, svgfont.DESCENT
FE0F, ZWJ = svgfont.FE0F, svgfont.ZWJ

FAMILY = 'SavEmojis Color'
PS_NAME = 'SavEmojisColor'
FILE = 'SavEmojisColor'
SVG_NS = 'http://www.w3.org/2000/svg'


def log(*args):
    print(*args, file=sys.stderr)


def svg_document(path, gid):
    """The SVG of one glyph for the OpenType-SVG table: same drawing, moved onto the baseline (y down, em = 1024)."""
    ET.register_namespace('', SVG_NS)
    root = ET.parse(path).getroot()
    vb = [float(x) for x in re.split(r'[\s,]+', root.get('viewBox', '0 0 128 128').strip())]
    s = UPM / max(vb[2], vb[3])
    inner = ''.join(ET.tostring(child, encoding='unicode') for child in root)
    inner = inner.replace(f' xmlns="{SVG_NS}"', '')
    return (f'<svg xmlns="{SVG_NS}"><g id="glyph{gid}" transform="translate({-vb[0] * s:g} {-ASCENT - vb[1] * s:g}) scale({s:g})">'
            f'{inner}</g></svg>')


# ---------------------------------------------------------------- fewer layers

V0_BUDGET = 65000          # COLRv0 counts its layer records in 16 bits: at most 65535 in the whole font
TONES = {0x1F3FB, 0x1F3FC, 0x1F3FD, 0x1F3FE, 0x1F3FF}


def bounds(value):
    pen = BoundsPen(None)
    for op, args in value:
        getattr(pen, op)(*args)
    return pen.bounds


def normalise(value):
    """Gives every filled area the same winding (+1) and every hole the opposite one, so that layers of the same colour
    can be put in one glyph and still fill as their union with the nonzero rule."""
    cs = svgfont.contours(value)
    polys = [svgfont.flatten(c) for c in cs]
    areas = [svgfont.area(p) if len(p) >= 3 else 0.0 for p in polys]
    idx = sorted(range(len(cs)), key=lambda i: -abs(areas[i]))
    sign = {}
    out = []
    for k, i in enumerate(idx):
        if not areas[i]:
            continue
        parent = None
        for j in reversed(idx[:k]):          # the smallest bigger contour that contains this one
            if areas[j] and abs(areas[j]) > abs(areas[i]) and svgfont.inside(polys[i][0], polys[j]):
                parent = j
                break
        if parent is None:
            sign[i] = 1
        else:
            same = (areas[i] > 0) == (areas[parent] > 0)
            sign[i] = sign[parent] if same else -sign[parent]
        c = cs[i]
        out.extend(c if (areas[i] > 0) == (sign[i] > 0) else svgfont.reverse(c))
    return out


def merge_layers(layers):
    """Joins layers of the same colour when no layer painted between them overlaps (by contour boxes): same picture,
    fewer layers."""
    groups = []            # [colour, [values], [boxes]]
    for value, color in layers:
        boxes = [b for b in (bounds(c) for c in svgfont.contours(value)) if b]
        if not boxes:
            continue
        target = None
        for g in reversed(groups):
            if g[0] == color:
                target = g
                break
            if any(a[0] < b[2] and b[0] < a[2] and a[1] < b[3] and b[1] < a[3] for a in boxes for b in g[2]):
                break
        if target is None:
            groups.append([color, [value], boxes])
        else:
            target[1].append(value)
            target[2].extend(boxes)
    out = []
    for color, values, _ in groups:
        if len(values) == 1:
            out.append((values[0], color))
        else:
            out.append(([op for v in values for op in normalise(v)], color))
    return out


def build(svg_dir, emoji_test, version):
    files = sorted(f[:-4] for f in os.listdir(svg_dir) if re.fullmatch(r'[0-9a-f]+(-[0-9a-f]+)*\.svg', f))
    log(f'{FAMILY} {version}: {len(files)} SVG files')

    order = ['.notdef']
    outlines = {'.notdef': []}          # recorded pen operations, font units
    palette, palette_index = [], {}
    layer_by_key = {}
    colr, emoji_glyph, svg_source, cps_of = {}, {}, {}, {}

    for n, name in enumerate(files):
        cps = tuple(int(x, 16) for x in name.split('-'))
        layers, notes = svgfont.svg_layers(os.path.join(svg_dir, name + '.svg'))
        if notes:
            log(f'  {name}.svg: {", ".join(sorted(notes))}')
        layers = merge_layers(layers)
        base = f'e{n}'
        order.append(base)
        outlines[base] = []
        stack = []
        for value, color in layers:
            key = svgfont.outline_key(svgfont.glyph_from(value))
            if key is None:
                continue
            if key not in layer_by_key:
                lname = f'l{len(layer_by_key)}'
                layer_by_key[key] = lname
                order.append(lname)
                outlines[lname] = value
            if color not in palette_index:
                palette_index[color] = len(palette)
                palette.append(color)
            stack.append((layer_by_key[key], palette_index[color]))
        colr[base] = stack
        cps_of[base] = cps
        emoji_glyph[cps] = base
        svg_source[base] = os.path.join(svg_dir, name + '.svg')

    # COLRv0 for as many emojis as its 16-bit layer count allows (the ones without a skin tone first), COLRv1 for the rest
    bases = sorted(colr, key=lambda g: (any(c in TONES for c in cps_of[g]), int(g[1:])))
    used, fallback = 0, {}
    for g in bases:
        if used + len(colr[g]) <= V0_BUDGET:
            used += len(colr[g])
        else:
            fallback[g] = colr[g][0][0]          # programs without COLRv1 draw at least the silhouette (first layer)
            outlines[g] = outlines[fallback[g]]
            colr[g] = {'Format': 1, 'Layers': [{'Format': 10, 'Glyph': lname, 'Paint': {'Format': 2, 'PaletteIndex': pal, 'Alpha': 1.0}}
                                               for lname, pal in colr[g]]}
    log(f'  COLRv0: {len(colr) - len(fallback)} emojis ({used} layers), COLRv1: {len(fallback)} emojis')

    cmap, widths = {}, {g: UPM for g in order}
    for cp, wide in svgfont.SUPPORT.items():
        if (cp,) in emoji_glyph:
            continue
        g = f'u{cp:04X}'
        order.append(g)
        outlines[g] = []
        widths[g] = UPM if wide else 0
        cmap[cp] = g
    for cps, g in emoji_glyph.items():
        if len(cps) == 1:
            cmap[cps[0]] = g
    # characters used only inside sequences (e.g. the regional indicator letters of the flags): an empty glyph, so the
    # sequence can be shaped; alone they are drawn by the next font of the page
    for cps in emoji_glyph:
        for cp in cps:
            if cp not in cmap:
                g = f'u{cp:04X}'
                order.append(g)
                outlines[g] = []
                widths[g] = UPM
                cmap[cp] = g

    # sequences (the same rules as the Twemoji font): with and without U+FE0F, and every form listed by Unicode
    ligatures = {}
    by_plain = {tuple(c for c in cps if c != FE0F): g for cps, g in emoji_glyph.items()}

    def add(seq, g):
        if len(seq) > 1 and all(c in cmap for c in seq):
            ligatures.setdefault(seq, g)

    for cps, g in emoji_glyph.items():
        plain = tuple(c for c in cps if c != FE0F)
        add(cps, g)
        add(plain, g)
        if len(plain) > 1:
            add((plain[0], FE0F) + plain[1:], g)
    if emoji_test:
        for seq in svgfont.sequences_from_test(emoji_test):
            g = by_plain.get(tuple(c for c in seq if c != FE0F))
            if g:
                add(seq, g)
    fea = ''
    if ligatures:
        rules = '\n'.join('    sub ' + ' '.join(cmap[c] for c in seq) + f' by {g};'
                          for seq, g in sorted(ligatures.items(), key=lambda kv: (-len(kv[0]), kv[0])))
        fea = ('languagesystem DFLT dflt;\nlanguagesystem latn dflt;\n\nlookup emoji_sequences useExtension {\n' + rules +
               '\n} emoji_sequences;\n\nfeature ccmp {\n    lookup emoji_sequences;\n} ccmp;\n')
    log(f'  glyphs: {len(order)} ({len(layer_by_key)} layers), colours: {len(palette)}, sequences: {len(ligatures)}')
    return dict(fallback=fallback, order=order, outlines=outlines, widths=widths, cmap=cmap, colr=colr, palette=palette, fea=fea,
                svg_source=svg_source, count=len(files))


def finish(fb, model, version):
    names = {
        'copyright': 'Copyright 2026 Saverio Morelli and the SavEmojis contributors',
        'familyName': FAMILY,
        'styleName': 'Regular',
        'uniqueFontIdentifier': f'{PS_NAME} {version}',
        'fullName': FAMILY,
        'version': f'Version {version}',
        'psName': PS_NAME,
        'manufacturer': 'Saverio Morelli',
        'designer': 'Saverio Morelli',
        'description': 'Open-source colour emoji font: soft glass style, made for the Emoji add-on and emojiaddon.com.',
        'vendorURL': 'https://www.emojiaddon.com',
        'licenseDescription': 'This Font Software is licensed under the SIL Open Font License, Version 1.1.',
        'licenseInfoURL': 'https://openfontlicense.org',
    }
    fb.setupNameTable(names)
    fb.setupOS2(version=4, sTypoAscender=ASCENT, sTypoDescender=DESCENT, sTypoLineGap=svgfont.LINE_GAP,
                usWinAscent=svgfont.LINE_ASCENT, usWinDescent=-svgfont.LINE_DESCENT, fsType=0, achVendID='SAVM',
                fsSelection=0x40 | 0x80, usWeightClass=400, ulCodePageRange1=1)
    fb.setupHorizontalHeader(ascent=svgfont.LINE_ASCENT, descent=svgfont.LINE_DESCENT, lineGap=svgfont.LINE_GAP)
    font = fb.font
    font['CPAL'] = buildCPAL([[(r / 255, g / 255, b / 255, a / 255) for r, g, b, a in model['palette']]])
    font['COLR'] = buildCOLR(model['colr'])
    # OpenType-SVG: one document per emoji, the glyph ids must be the final ones
    gids = {g: i for i, g in enumerate(model['order'])}
    # each document gzip-compressed, as the OpenType spec allows (every SVG-in-OT engine reads it)
    docs = [SVGDocument(svg_document(src, gids[g]), gids[g], gids[g], compressed=True)
            for g, src in sorted(model['svg_source'].items(), key=lambda kv: gids[kv[0]])]
    svg = newTable('SVG ')
    svg.docList = docs
    font['SVG '] = svg
    if model['fea']:
        addOpenTypeFeaturesFromString(font, model['fea'])


def metrics_of(model):
    out = {}
    for g in model['order']:
        pen = BoundsPen(None)
        for op, args in model['outlines'][g]:
            getattr(pen, op)(*args)
        out[g] = (model['widths'][g], int(pen.bounds[0]) if pen.bounds else 0)
    return out


def write_ttf(model, version, path):
    fb = FontBuilder(UPM, isTTF=True)
    fb.setupGlyphOrder(model['order'])
    fb.setupCharacterMap(model['cmap'])
    glyphs, names = {}, set(model['order'])
    for g in model['order']:
        if g in model['fallback']:              # the silhouette: a reference to the first layer, not a copy
            pen = TTGlyphPen(names)
            pen.addComponent(model['fallback'][g], (1, 0, 0, 1, 0, 0))
            glyphs[g] = pen.glyph()
        elif model['outlines'][g]:
            glyphs[g] = svgfont.glyph_from(model['outlines'][g])
        else:
            glyphs[g] = TTGlyphPen(None).glyph()
    fb.setupGlyf(glyphs)
    fb.setupHorizontalMetrics(metrics_of(model))
    fb.setupPost(keepGlyphNames=False)
    finish(fb, model, version)
    fb.save(path)


def write_otf(model, version, path):
    fb = FontBuilder(UPM, isTTF=False)
    fb.setupGlyphOrder(model['order'])
    fb.setupCharacterMap(model['cmap'])
    charstrings = {}
    for g in model['order']:
        pen = T2CharStringPen(model['widths'][g], None)
        for op, args in model['outlines'][g]:
            getattr(pen, op)(*args)
        charstrings[g] = pen.getCharString()
    fb.setupCFF(PS_NAME, {'FullName': FAMILY, 'FamilyName': FAMILY, 'Weight': 'Regular',
                          'Copyright': 'Copyright 2026 Saverio Morelli. SIL Open Font License 1.1'}, charstrings, {})
    fb.setupHorizontalMetrics(metrics_of(model))
    fb.setupPost()
    finish(fb, model, version)
    fb.save(path)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--svg', default=os.path.join(ROOT, 'svg'))
    ap.add_argument('--emoji-test', default=os.path.join(ROOT, 'data', 'emoji-test.txt'))
    ap.add_argument('--out', default=os.path.join(ROOT, 'fonts'))
    ap.add_argument('--version', default='0.1')
    args = ap.parse_args()
    os.makedirs(args.out, exist_ok=True)
    model = build(args.svg, args.emoji_test if os.path.isfile(args.emoji_test) else None, args.version)
    ttf = os.path.join(args.out, f'{FILE}.ttf')
    otf = os.path.join(args.out, f'{FILE}.otf')
    write_ttf(model, args.version, ttf)
    write_otf(model, args.version, otf)
    for flavor in ('woff', 'woff2'):
        try:
            f = TTFont(ttf)
            # the web formats compress the whole file: plain SVG documents compress better than gzipped ones
            svg = f['SVG ']
            svg.docList = [SVGDocument(d.data, d.startGlyphID, d.endGlyphID, False) for d in svg.docList]
            f.flavor = flavor
            f.save(os.path.join(args.out, f'{FILE}.{flavor}'))
        except ImportError:
            log(f'  {flavor}: skipped (pip install brotli)')
    for name in sorted(os.listdir(args.out)):
        log(f'  {name}: {os.path.getsize(os.path.join(args.out, name)) // 1024} KB')


if __name__ == '__main__':
    main()
