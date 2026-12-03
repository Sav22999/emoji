"""SavEmojis Color — objects.

Owns the emoji group(s): "Objects". `drawings()` returns {file name: list of SVG elements}; file names are
the code points in lowercase hex joined by "-", without fe0f (as in data/emoji-test.txt minus fe0f).

The drawings live in the helper modules _objects_*.py (one per family of subgroups); each has a DRAW dict.
"""

import importlib
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from kit import *  # noqa: F401,F403,E402
from _objects_kit import flat  # noqa: E402

MODULES = ('_objects_wear', '_objects_sound', '_objects_tech', '_objects_paper', '_objects_office', '_objects_tools',
           '_objects_misc')


def bulb():
    return [circle(64, 50, 40, '#ffd84d', .25), circle(66, 52, 33, '#f0a91c'), circle(64, 50, 32, '#ffd84d'),
            path('M48 74H80L76 92H52Z', '#ffd84d'), band(64, 70, 9, 4, 200, 340, '#f0a91c'),
            rect(50, 90, 28, 8, 4, '#9aa5b4'), rect(52, 99, 24, 8, 4, '#7c8796'), rect(57, 108, 14, 8, 4, '#5f6978'),
            gloss(52, 34, 10, 6, -35, .6)]


def drawings():
    out = {}
    out['1f4a1'] = bulb()
    for name in MODULES:
        try:
            mod = importlib.import_module(name)
        except ModuleNotFoundError as e:
            if e.name != name:
                raise
            continue
        for f, draw in mod.DRAW.items():
            out[f] = flat(draw())
    return out
