#!/usr/bin/env python3
"""
Emoji — screenshots of the popup (1280 × 800, for the stores and the website) and banners, made from the real popup.
Keep the screenshots of each version in screenshots/<version>/ and the banners in banners/.

    python3 tools/screenshots/shots.py [--out DIR]          # default: dist/screenshots/

It builds dist/chrome (tools/build.py --unpacked chrome), adds the fake extension APIs of stub.js, serves the folder on
localhost and photographs frame.html (the popup in a frame, with a title) with headless Google Chrome, once per scene.
The scenes and their titles are in SHOTS; the banners in BANNERS. Needs Google Chrome.
"""

import argparse
import functools
import http.server
import json
import os
import shutil
import subprocess
import sys
import threading
import urllib.parse

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, '..', '..'))
CHROME = os.environ.get('CHROME', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome')

# file name, popup scene (see stub.js), title, text, dark page
SHOTS = [
    ('1', 'tab=smileys&recent=1', 'Every emoji, one click away', 'Search by keyword, colour or gender: click an emoji and it is copied, or typed where you are writing.', False),
    ('2', 'theme=1&tab=animals', 'Light, dark or like your system', 'The popup follows the theme you like, and the style of the emojis too.', True),
    ('3', 'tab=people&tones=40', 'Every skin tone', 'Right-click an emoji with the dot to choose its skin tone, or set one for all of them.', False),
    ('4', 'settings=1', 'Make it yours', 'Emoji style, size, columns and rows, the icon, the language and a keyboard shortcut.', False),
]
# file name, width, height, layout
BANNERS = [
    ('banner', 1024, 500, 'logo'),
    ('small-banner', 440, 280, 'logo'),
    ('big', 1400, 560, 'popup'),
]


def serve(folder):
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=folder)
    handler.log_message = lambda *a: None
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return server


def shoot(url, out, width, height):
    subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
                    f'--window-size={width},{height}', '--virtual-time-budget=12000', f'--screenshot={out}', url],
                   check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--out', default=os.path.join(ROOT, 'dist', 'screenshots'))
    args = ap.parse_args()
    subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'build.py'), '--unpacked', 'chrome'], check=True, stdout=subprocess.DEVNULL)
    site = os.path.join(ROOT, 'dist', 'chrome')
    shutil.copy(os.path.join(HERE, 'stub.js'), os.path.join(site, 'stub.js'))
    for extra in ('frame.html', 'stack-sans-notch.ttf'):
        shutil.copy(os.path.join(HERE, extra), os.path.join(site, extra))
    popup = os.path.join(site, 'popup.html')
    html = open(popup, encoding='utf-8').read()
    if 'stub.js' not in html:
        html = html.replace('<script src="js/release_notes.js"></script>', '<script src="stub.js"></script>\n    <script src="js/release_notes.js"></script>')
        open(popup, 'w', encoding='utf-8').write(html)
    os.makedirs(args.out, exist_ok=True)
    server = serve(site)
    base = f'http://127.0.0.1:{server.server_port}/frame.html'
    try:
        for name, scene, title, text, dark in SHOTS:
            q = urllib.parse.urlencode({'scene': scene, 'title': title, 'text': text, 'dark': int(dark), 'layout': 'shot',
                                        'credit': int(name == '1')})       # the first one says who made it
            shoot(f'{base}?{q}', os.path.join(args.out, f'{name}.png'), 1280, 800)
            print(f'{name}.png  {title}')
        for name, w, h, layout in BANNERS:
            q = urllib.parse.urlencode({'scene': 'tab=smileys&recent=1', 'layout': layout})
            shoot(f'{base}?{q}', os.path.join(args.out, f'{name}.png'), w, h)
            print(f'{name}.png  {w}×{h}')
    finally:
        server.shutdown()
    print(f'-> {args.out}')


if __name__ == '__main__':
    main()
