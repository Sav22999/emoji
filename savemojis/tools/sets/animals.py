"""SavEmojis Color — animals and nature.

Owns the emoji group(s): "Animals & Nature". `drawings()` returns {file name: list of SVG elements}; file names are
the code points in lowercase hex joined by "-", without fe0f (as in data/emoji-test.txt minus fe0f).
"""

from kit import *  # noqa: F401,F403
from sets._animals_faces import faces
from sets._animals_mammals import mammals
from sets._animals_birds import birds
from sets._animals_sea import sea
from sets._animals_bugs import bugs
from sets._animals_plants import plants


def fox():
    head = 'M64 114C40 104 18 82 16 54L22 14L48 36C58 32 70 32 80 36L106 14L112 54C110 82 88 104 64 114Z'
    shade = 'M64 118C40 108 20 86 18 58L24 18L50 40C60 36 72 36 82 40L108 18L114 58C112 86 90 108 64 118Z'
    cheeks = 'M64 114C48 108 32 96 26 78C38 86 50 84 64 92C78 84 90 86 102 78C96 96 80 108 64 114Z'
    return [path(shade, '#d9661a'), path(head, '#f6892d'), path('M26 24L44 40L30 50Z', '#7a3a18'), path('M102 24L84 40L98 50Z', '#7a3a18'),
            path(cheeks, '#fff7ef'), ellipse(46, 62, 6, 8, INK), circle(48, 58.5, 2.4, WHITE, .95), ellipse(82, 62, 6, 8, INK),
            circle(84, 58.5, 2.4, WHITE, .95), ellipse(64, 98, 8, 6, INK), gloss(40, 36, 10, 5, -35, .45)]


def drawings():
    out = {}
    out['1f98a'] = fox()
    out.update(faces())
    out.update(mammals())
    out.update(birds())
    out.update(sea())
    out.update(bugs())
    out.update(plants())
    return out
