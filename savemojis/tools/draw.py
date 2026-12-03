#!/usr/bin/env python3
"""
SavEmojis Color — writes the SVG files of every set, checks the coverage, draws review sheets.

    python3 savemojis/tools/draw.py                      # every set -> svg/ (and removes SVG files no set draws)
    python3 savemojis/tools/draw.py --set animals        # one set only (nothing is removed)
    python3 savemojis/tools/draw.py --set animals --missing        # what that set still has to draw
    python3 savemojis/tools/draw.py --set animals --sheet          # + preview/sheets/animals.png to look at

The sets live in tools/sets/<name>.py; each owns some groups of data/emoji-test.txt (see SETS) and has
drawings() -> {file name: [SVG elements]}. The style and the shared shapes are in tools/kit.py and ../STYLE.md.
"""

import argparse
import importlib
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, '..'))
OUT = os.path.join(ROOT, 'svg')
sys.path.insert(0, HERE)
from kit import svg  # noqa: E402

HANDS = ('hand-fingers-open', 'hand-fingers-partial', 'hand-single-finger', 'hand-fingers-closed', 'hands', 'hand-prop',
         'body-parts')
# set -> which (group, subgroup) of emoji-test.txt it draws
SETS = {
    'smileys': lambda g, s: g == 'Smileys & Emotion',
    'hands': lambda g, s: g == 'People & Body' and s in HANDS,
    'people': lambda g, s: (g == 'People & Body' and s not in HANDS) or g == 'Component',
    'animals': lambda g, s: g == 'Animals & Nature',
    'food': lambda g, s: g in ('Food & Drink', 'Activities'),
    'travel': lambda g, s: g == 'Travel & Places',
    'objects': lambda g, s: g == 'Objects',
    'symbols': lambda g, s: g == 'Symbols',
    'flags': lambda g, s: g == 'Flags',
}
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'


def file_name(cps):
    return '-'.join(f'{c:x}' for c in cps if c != 0xFE0F)


def unicode_list():
    """[(file name, emoji, name, group, subgroup)] for every fully-qualified emoji and component of emoji-test.txt."""
    out, group, sub = [], '', ''
    for line in open(os.path.join(ROOT, 'data', 'emoji-test.txt'), encoding='utf-8'):
        if line.startswith('# group:'):
            group = line.split(':', 1)[1].strip()
        elif line.startswith('# subgroup:'):
            sub = line.split(':', 1)[1].strip()
        m = re.match(r'^([0-9A-F ]+?)\s*;\s*(fully-qualified|component)\s*#\s*(\S+)\s+E[\d.]+\s+(.*)$', line)
        if m:
            cps = [int(c, 16) for c in m.group(1).split()]
            out.append((file_name(cps), m.group(3), m.group(4).strip(), group, sub))
    return out


def owner(group, sub):
    for name, test in SETS.items():
        if test(group, sub):
            return name
    return None


def write_sheet(name, files, labels):
    """A contact sheet: every drawing big and at text size, to judge it."""
    os.makedirs(os.path.join(ROOT, 'preview', 'sheets'), exist_ok=True)
    html = os.path.join(ROOT, 'preview', 'sheets', f'{name}.html')
    cells = ''.join(f'<div><img src="../../svg/{f}.svg"><img class="s" src="../../svg/{f}.svg"><span>{labels.get(f, f)}</span></div>'
                    for f in files)
    open(html, 'w').write(
        '<!doctype html><meta charset="utf-8"><style>body{margin:8px;font:9px sans-serif;background:#fff8ec;display:grid;'
        'grid-template-columns:repeat(12,1fr);gap:4px}div{display:grid;justify-items:center;background:#fff;border-radius:8px;'
        'padding:4px}img{width:64px;height:64px}img.s{width:20px;height:20px}span{color:#777;text-align:center;overflow:hidden;'
        'max-height:22px}</style>' + cells)
    rows = (len(files) + 11) // 12
    png = html[:-5] + '.png'
    subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--allow-file-access-from-files', '--hide-scrollbars',
                    f'--window-size=1300,{max(200, rows * 112 + 20)}', f'--screenshot={png}', 'file://' + html],
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=180)
    print(f'sheet: {png}')


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--set', choices=list(SETS))
    ap.add_argument('--missing', action='store_true')
    ap.add_argument('--sheet', action='store_true')
    args = ap.parse_args()

    wanted, labels = {}, {}
    for f, e, n, g, s in unicode_list():
        wanted.setdefault(owner(g, s), []).append(f)
        labels[f] = f'{e} {n}'
    os.makedirs(OUT, exist_ok=True)

    drawn = {}
    for name in ([args.set] if args.set else list(SETS)):
        result = importlib.import_module(f'sets.{name}').drawings()
        mine = wanted.get(name, [])
        foreign = sorted(set(result) - set(mine))
        if foreign:
            print(f'{name}: not in its groups (or not in emoji-test.txt): {", ".join(foreign[:20])}')
        for f, parts in result.items():
            if f in drawn:
                raise SystemExit(f'{f} drawn by two sets: {drawn[f]} and {name}')
            drawn[f] = name
            data = parts if isinstance(parts, str) else svg(*parts)
            path = os.path.join(OUT, f'{f}.svg')
            if not os.path.isfile(path) or open(path).read() != data:
                open(path, 'w').write(data)
        todo = [f for f in mine if f not in result]
        print(f'{name}: {len(result)} drawn, {len(todo)} missing of {len(mine)}')
        if args.missing:
            for f in todo:
                print(f'  {f}  {labels[f]}')
        if args.sheet:
            write_sheet(name, [f for f in mine if f in result] + foreign, labels)
    if not args.set:
        stale = [f for f in os.listdir(OUT) if f.endswith('.svg') and f[:-4] not in drawn]
        for f in stale:
            os.remove(os.path.join(OUT, f))
        if stale:
            print(f'removed {len(stale)} SVG files no set draws')
        print(f'total: {len(drawn)} drawn of {sum(len(v) for v in wanted.values())}')


if __name__ == '__main__':
    main()
