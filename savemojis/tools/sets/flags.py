"""SavEmojis Color — flags.

Owns the emoji group(s): "Flags". `drawings()` returns {file name: list of SVG elements}; file names are
the code points in lowercase hex joined by "-", without fe0f (as in data/emoji-test.txt minus fe0f).

Country and region flags are table-driven: one spec per ISO code in `_flags_data_a.py` / `_flags_data_m.py`
(built from the stripes, crosses, cantons and emblems of `_flags_kit.py`), all on the same rounded flag shape;
flags with the same design share one spec through ALIASES. The symbol flags (chequered, pennant, waving
flags...) are in `_flags_symbols.py`.
"""

from kit import *  # noqa: F401,F403
from sets._flags_kit import flag
from sets._flags_data_a import SPECS as SPECS_A
from sets._flags_data_m import SPECS as SPECS_M, CUSTOM
from sets._flags_symbols import SYMBOLS

SPECS = {**SPECS_A, **SPECS_M}
SPECS.update({k: None for k in CUSTOM})

# same design as another flag
ALIASES = {
    'BV': 'NO', 'SJ': 'NO', 'UM': 'US', 'MF': 'FR', 'BL': 'FR', 'CP': 'FR', 'GF': 'FR', 'GP': 'FR', 'RE': 'FR',
    'YT': 'FR', 'EA': 'ES', 'HM': 'AU', 'DG': 'IO', 'BQ': 'NL',
}

# England, Scotland, Wales (tag sequences)
SUBDIVISIONS = {'gbeng': 'ENG', 'gbsct': 'SCT', 'gbwls': 'WLS'}


def regional(code):
    return '-'.join(f'{0x1F1E6 + ord(ch) - 65:x}' for ch in code)


def tag_name(sub):
    return '1f3f4-' + '-'.join(f'{0xE0000 + ord(ch):x}' for ch in sub) + '-e007f'


def drawings():
    out = {}
    for code in sorted(set(SPECS) | set(ALIASES)):
        code2 = ALIASES.get(code, code)
        if len(code) != 2 or code2 not in SPECS:
            continue
        out[regional(code)] = CUSTOM[code2]() if code2 in CUSTOM else flag(SPECS[code2]())
    for sub, code in SUBDIVISIONS.items():
        if code in SPECS:
            out[tag_name(sub)] = flag(SPECS[code]())
    for name, fn in SYMBOLS.items():
        out[name] = fn()
    return out
