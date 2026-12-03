"""SavEmojis Color — symbols.

Owns the emoji group(s): "Symbols". `drawings()` returns {file name: list of SVG elements}; file names are
the code points in lowercase hex joined by "-", without fe0f (as in data/emoji-test.txt minus fe0f).

The pen, the geometric alphabet (letters, digits, kana and kanji drawn as strokes of one weight) and the tiles are in
_symbols_pen.py; the drawings are in _symbols_signs.py, _symbols_marks.py and _symbols_alnum.py (each has a DRAW dict).
"""

import importlib

from kit import *  # noqa: F401,F403

MODULES = ('sets._symbols_signs', 'sets._symbols_marks', 'sets._symbols_alnum')


def drawings():
    out = {}
    for name in MODULES:
        try:
            mod = importlib.import_module(name)
        except ModuleNotFoundError as e:
            if e.name != name:
                raise
            continue
        for fname, draw in mod.DRAW.items():
            out[fname] = draw()
    # the 26 regional indicator letters alone (🇦…🇿): not full emojis for Unicode, but lists of emojis (the add-on) show
    # them and a font must not draw them empty; two of them together are a flag (sets/flags.py)
    from sets._symbols_pen import word_tile, INDIGO
    for i in range(26):
        out[f'{0x1F1E6 + i:x}'] = word_tile(INDIGO, chr(ord('A') + i), 64, 13)
    return out
