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


def mono(color):
    """The face in one colour: the outline, the eyes, the open mouth and the tongue (a gap between them, the groove
    cut out of the tongue)."""
    lines = [l.strip() for l in inner(FACE).splitlines()]
    d = lambda fill: re.search(r'd="([^"]+)"', next(l for l in lines if l.startswith('<path') and f'fill="{fill}"' in l)).group(1)
    eyes = [re.sub(r'fill="#[0-9a-f]+"', f'fill="{color}"', l) for l in lines if 'fill="#45290c"' in l]
    mouth, tongue = d('#7a3510'), d('#ec5a6e')
    groove = re.search(r'<rect [^>]*fill="#c43d55"/>', inner(FACE)).group(0).replace('fill="#c43d55"', 'fill="#000"')
    ring = (f'<path d="M64 6A58 58 0 1 1 63.99 6ZM64 14A50 50 0 1 0 64.01 14Z" fill="{color}" fill-rule="evenodd"/>')
    masks = ('<defs><mask id="gap"><rect width="128" height="128" fill="#fff"/>'
             f'<path d="{tongue}" fill="#000" stroke="#000" stroke-width="7"/></mask>'
             f'<mask id="groove"><rect width="128" height="128" fill="#fff"/>{groove}</mask></defs>')
    face = eyes + [f'<path d="{mouth}" fill="{color}" mask="url(#gap)"/>', f'<path d="{tongue}" fill="{color}" mask="url(#groove)"/>']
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
