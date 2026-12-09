#!/usr/bin/env python3
"""
Builds the icons of the add-on from the SavEmojis Color drawings in img/source/ (the 😛 face is the icon of Emoji).

    python3 tools/build-icons.py

Writes:
    img/icon-dark.svg, img/icon-light.svg     the face with a dark / light ring (stores, light / dark toolbars)
    img/icon-dark-{16,24,48,96,128}.png, img/icon-light-{16,24,48,96}.png
    img/emoji-icon.svg                        the face alone
    img/extension-icons/extension-icon-N.png  the icons to choose in the settings (320 px): 1 = the default face,
                                              2–11 other emojis, 12–13 one-colour faces (dark, white),
                                              14 = the Twemoji face of Emoji 3.x (kept as it was, not rebuilt)
    img/stickers/emoji-stickers.svg/.png      the face, big

Needs Google Chrome (headless, to draw the SVG files) and macOS `sips` (to scale the PNG files down).
"""

import os
import re
import shutil
import subprocess
import tempfile
import xml.etree.ElementTree as ET

ROOT = os.path.normpath(os.path.join(os.path.dirname(__file__), '..'))
IMG = os.path.join(ROOT, 'img')
SRC = os.path.join(IMG, 'source')
CHROME = os.environ.get('CHROME', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome')
FACE = '1f61b'
# the icons to choose (2–11), in the order of Emoji 3.x
CHOICES = ['1f602', '1f642', '1f60d', '1f929', '1f98a', '1f60e', '1f62d', '1f44d', '1f44e', '1f3ca']


def inner(name):
    """The drawing of an SVG file without its <svg> element."""
    s = open(os.path.join(SRC, f'{name}.svg'), encoding='utf-8').read()
    return re.sub(r'^\s*<svg[^>]*>|</svg>\s*$', '', s.strip()).strip()


def svg(body, view='0 0 128 128'):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{view}">\n  {body}\n</svg>\n'


def ringed(color):
    # a ring around the face, so the icon stands out on any toolbar
    return svg(f'<circle cx="64" cy="64" r="63.5" fill="{color}"/>\n  ' + inner(FACE))


def parts(name):
    """The shapes of a 3D drawing with their bounds. The shading, the shine and the glints (a fill-opacity, or a
    gradient with see-through stops) are marked not solid. Returns [(element, (x0, y0, x1, y1), solid)]."""
    root = ET.parse(os.path.join(SRC, f'{name}.svg')).getroot()
    ns = '{http://www.w3.org/2000/svg}'
    gradients = {g.get('id'): g for g in root.iter() if g.tag in (ns + 'linearGradient', ns + 'radialGradient')}

    def solid(el):
        if float(el.get('fill-opacity', '1')) < 1:
            return False
        ref = re.fullmatch(r'url\(#(.+)\)', el.get('fill', ''))
        return not ref or all(float(st.get('stop-opacity', '1')) >= 1 for st in gradients[ref.group(1)])

    def box(el):
        if el.tag == ns + 'path':       # the 3D drawings use absolute M, L, C and Z only: the points bound the shape
            n = [float(v) for v in re.findall(r'-?[0-9.]+', el.get('d'))]
            return min(n[0::2]), min(n[1::2]), max(n[0::2]), max(n[1::2])
        cx, cy = float(el.get('cx')), float(el.get('cy'))
        rx = float(el.get('rx') or el.get('r')); ry = float(el.get('ry') or el.get('r'))
        return cx - rx, cy - ry, cx + rx, cy + ry

    return [(el, box(el), solid(el)) for el in root if el.tag in (ns + 'path', ns + 'ellipse', ns + 'circle')]


def mono(color):
    """The face in one colour: the ring, the eyes, the smile and the tongue (a gap between them, the groove cut out
    of the tongue). The parts are taken from the 3D drawing of 😛 by their shape: the eyes are its solid ellipses (the
    whites), the smile and the tongue its solid paths under the eyes (the widest and the tallest), the groove the thin
    see-through path in the tongue."""
    shapes = parts(FACE)
    eyes = [b for el, b, ok in shapes if ok and el.tag.endswith('ellipse')]
    low = [(el, b) for el, b, ok in shapes if ok and el.tag.endswith('path') and b[1] > 64]
    if len(eyes) != 2 or len(low) != 2:
        raise SystemExit(f'img/source/{FACE}.svg: expected 2 eyes and a smile and a tongue, found {len(eyes)} and {len(low)}: '
                         'update mono() in tools/build-icons.py for the new drawing')
    smile_el, sb = max(low, key=lambda p: p[1][2] - p[1][0])
    smile = smile_el.get('d')
    tongue_el, tb = max(low, key=lambda p: p[1][3] - p[1][1])
    tongue = tongue_el.get('d')
    grooves = [b for el, b, ok in shapes if not ok and el.tag.endswith('path') and b[2] - b[0] < 5
               and b[3] - b[1] > 10 and tb[0] < b[0] and b[2] < tb[2] and tb[1] <= b[1]]
    if len(grooves) != 1:
        raise SystemExit(f'img/source/{FACE}.svg: the groove of the tongue not found: update mono() in tools/build-icons.py')
    # the eyes a little bigger than the whites, so they stay open at 16 px
    eye = ''.join(f'<ellipse cx="{(x0 + x1) / 2:g}" cy="{(y0 + y1) / 2:g}" rx="{(x1 - x0) / 2 + 1:g}" ry="{(y1 - y0) / 2 + 1:g}" '
                  f'fill="{color}"/>' for x0, y0, x1, y1 in eyes)
    ring = f'<path d="M64 6A58 58 0 1 1 63.99 6ZM64 14A50 50 0 1 0 64.01 14Z" fill="{color}" fill-rule="evenodd"/>'
    # the smile is drawn over the tongue with a gap around it; the groove, wider and a little longer than in the drawing,
    # starts under the gap so that it does not split the tongue
    gx, y0 = (grooves[0][0] + grooves[0][2]) / 2, sb[3] + 6
    y1 = max(grooves[0][3], y0 + 10)
    masks = ('<defs><mask id="tongue"><rect width="128" height="128" fill="#fff"/>'
             f'<path d="{smile}" fill="#000" stroke="#000" stroke-width="7" stroke-linejoin="round"/>'
             f'<path d="M{gx:g} {y0:g}V{y1:g}" stroke="#000" stroke-width="2.8" stroke-linecap="round"/></mask></defs>')
    face = [eye, f'<path d="{smile}" fill="{color}" stroke="{color}" stroke-width="1.5" stroke-linejoin="round"/>',
            f'<path d="{tongue}" fill="{color}" mask="url(#tongue)"/>']
    # a little smaller and higher, so the tongue does not touch the ring
    return svg('\n  '.join([masks, ring, '<g transform="translate(64 60) scale(.88) translate(-64 -64)">'] + face + ['</g>']))


def render(svg_text, out, size):
    """SVG text -> PNG of size × size with a transparent background."""
    with tempfile.TemporaryDirectory() as tmp:
        src = os.path.join(tmp, 'icon.svg')
        open(src, 'w').write(svg_text)
        page = os.path.join(tmp, 'page.html')
        big = max(512, size)
        open(page, 'w').write(f'<html><body style="margin:0;background:transparent"><img src="icon.svg" width="{big}" height="{big}"></body></html>')
        png = os.path.join(tmp, 'big.png')
        subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--allow-file-access-from-files', '--hide-scrollbars',
                        '--default-background-color=00000000', f'--window-size={big},{big}', f'--screenshot={png}', 'file://' + page],
                       check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        if size == big:
            shutil.copy(png, out)
        else:
            subprocess.run(['sips', '-z', str(size), str(size), png, '--out', out], check=True, stdout=subprocess.DEVNULL)


def main():
    dark, light = ringed('#2b1d0e'), ringed('#ffffff')
    open(os.path.join(IMG, 'icon-dark.svg'), 'w').write(dark)
    open(os.path.join(IMG, 'icon-light.svg'), 'w').write(light)
    open(os.path.join(IMG, 'emoji-icon.svg'), 'w').write(svg(inner(FACE)))
    for size in (16, 24, 48, 96, 128):
        render(dark, os.path.join(IMG, f'icon-dark-{size}.png'), size)
    for size in (16, 24, 48, 96):
        render(light, os.path.join(IMG, f'icon-light-{size}.png'), size)
    icons = os.path.join(IMG, 'extension-icons')
    render(svg(inner(FACE)), os.path.join(icons, 'extension-icon-1.png'), 320)
    for i, name in enumerate(CHOICES, start=2):
        render(svg(inner(name)), os.path.join(icons, f'extension-icon-{i}.png'), 320)
    render(mono('#3a3a3a'), os.path.join(icons, 'extension-icon-12.png'), 320)
    render(mono('#ffffff'), os.path.join(icons, 'extension-icon-13.png'), 320)
    if not os.path.isfile(os.path.join(icons, 'extension-icon-14.png')):
        raise SystemExit('extension-icon-14.png (the Twemoji face of 3.x) is missing: restore it from git')
    stickers = os.path.join(IMG, 'stickers')
    open(os.path.join(stickers, 'emoji-stickers.svg'), 'w').write(svg(inner(FACE)))
    render(svg(inner(FACE)), os.path.join(stickers, 'emoji-stickers.png'), 3000)
    print('icons written to img/')


if __name__ == '__main__':
    main()
