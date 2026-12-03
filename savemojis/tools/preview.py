#!/usr/bin/env python3
"""
SavEmojis Color — writes preview/index.html: every emoji of data/emoji-test.txt written as text with the font, by
group, with a switch between the font files (TTF, OTF, WOFF) and the SVG pictures.

    python3 savemojis/tools/preview.py
"""

import html
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from draw import ROOT, unicode_list  # noqa: E402


def main():
    groups = {}
    for f, e, n, g, s in unicode_list():
        groups.setdefault(g, []).append((f, e, n))
    sections = []
    for g, items in groups.items():
        cells = ''.join(f'<span title="{html.escape(n)}" data-f="{f}">{e}</span>' for f, e, n in items)
        sections.append(f'<h2>{html.escape(g)} <small>{len(items)}</small></h2><div class="grid">{cells}</div>')
    total = sum(len(v) for v in groups.values())
    page = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>SavEmojis Color</title>
<style>
  @font-face {{ font-family: 'SavEmojis TTF'; src: url('../fonts/SavEmojisColor.ttf') format('truetype'); }}
  @font-face {{ font-family: 'SavEmojis OTF'; src: url('../fonts/SavEmojisColor.otf') format('opentype'); }}
  @font-face {{ font-family: 'SavEmojis WOFF'; src: url('../fonts/SavEmojisColor.woff') format('woff'); }}
  body {{ margin: 0; padding: 20px 16px 40px; font: 15px system-ui, sans-serif; background: #fff8ec; color: #45290c; }}
  header {{ position: sticky; top: 0; display: flex; flex-wrap: wrap; gap: 10px; align-items: center; padding: 10px 0;
           background: #fff8ec; z-index: 1; }}
  h1 {{ margin: 0 12px 0 0; font-size: 22px; }}
  h2 {{ margin: 22px 0 8px; font-size: 16px; }} h2 small {{ color: #a08060; font-weight: 400; }}
  button {{ font: inherit; padding: 5px 12px; border-radius: 999px; border: 1px solid #e3cfa8; background: #fff; cursor: pointer; }}
  button[aria-pressed="true"] {{ background: rgb(242 176 30 / .18); box-shadow: inset 0 0 0 2px #ffc83a; }}
  input {{ font: inherit; padding: 5px 10px; border-radius: 999px; border: 1px solid #e3cfa8; }}
  .grid {{ display: flex; flex-wrap: wrap; gap: 2px; font-size: var(--size, 40px); line-height: 1.15; }}
  .grid span {{ cursor: default; }}
  .ttf .grid {{ font-family: 'SavEmojis TTF', sans-serif; }} .otf .grid {{ font-family: 'SavEmojis OTF', sans-serif; }}
  .woff .grid {{ font-family: 'SavEmojis WOFF', sans-serif; }}
  .svg .grid span {{ font-size: 0; }}
  .svg .grid img {{ width: var(--size, 40px); height: var(--size, 40px); margin: 0 1px; }}
</style>
</head>
<body class="ttf">
<header>
  <h1>SavEmojis Color <small style="font-weight:400;color:#a08060">{total} emojis · Unicode 18.0</small></h1>
  <button data-mode="ttf" aria-pressed="true">TTF</button><button data-mode="otf">OTF</button>
  <button data-mode="woff">WOFF</button><button data-mode="svg">SVG files</button>
  <label>Size <input type="range" min="16" max="96" value="40" id="size"></label>
</header>
{''.join(sections)}
<script>
  const buttons = document.querySelectorAll('[data-mode]');
  buttons.forEach((b) => b.addEventListener('click', () => {{
    document.body.className = b.dataset.mode;
    buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    if (b.dataset.mode === 'svg') document.querySelectorAll('.grid span').forEach((s) => {{
      if (!s.querySelector('img')) s.insertAdjacentHTML('beforeend', `<img src="../svg/${{s.dataset.f}}.svg" alt="" loading="lazy">`);
    }});
  }}));
  document.getElementById('size').addEventListener('input', (e) => document.body.style.setProperty('--size', e.target.value + 'px'));
</script>
</body>
</html>
'''
    out = os.path.join(ROOT, 'preview', 'index.html')
    open(out, 'w', encoding='utf-8').write(page)
    print(f'{out}: {total} emojis')


if __name__ == '__main__':
    main()
