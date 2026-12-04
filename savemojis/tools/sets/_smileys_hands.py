"""SavEmojis Color — the hands drawn on faces (smileys, cats, monkeys) and on people.

They are the hands of the hands set (see _hands_engine.py / _hands_open.py / _hands_closed.py): one organic outline,
thin fold lines, nails on back views, one shine. Here they are only placed on another picture: put() moves the hand
origin to (x, y), turns it (degrees, clockwise), scales it and mirrors it. The shade copy stays at the bottom right
of the page and, on a mirrored hand, the shine is mirrored back so it stays at the top left. A thin rim at the top
left (a darker tone of the hand) keeps a yellow hand readable over a yellow face.
"""

import os
import sys

from kit import *  # noqa: F401,F403
from sets._hands_engine import (I, T, R, S, FLIP_X, chain, apply, render, mix, skin, Hand, smooth, finger, line,
                                ellipse_contour, extent, bbox)
from sets._hands_open import palm_hand, BASES
from sets import _hands_closed as HC

__all__ = ['palm_hand', 'BASES', 'HC', 'Hand', 'smooth', 'finger', 'line', 'ellipse_contour', 'hand_colors',
           'FACE_HAND', 'mat', 'at', 'put', 'hand_box', 'wrist_at', 'WRIST', 'covering', 'hand_skin']


def hand_colors(base, shade):
    """(base, shade, nail, line) for a hand in any colour (a cat's paw, a monkey's hand)."""
    return base, shade, mix(base, '#fff6ee', .5), mix(shade, '#3a1a00', .12)


# the default yellow of the hands set, a touch lighter so a hand reads over a yellow face
FACE_HAND = hand_colors('#ffd24e', '#ef9a1c')


def hand_skin(tone):
    """The hand colours of a skin tone (the default yellow tone gets FACE_HAND)."""
    return FACE_HAND if not tone else skin(tone)


def mat(x, y, k, rot=0, mirror=False, sy=1):
    """Hand coordinates -> page: mirror, scale k (sy < 1 shortens the hand along its fingers: seen at a slant),
    turn rot degrees (clockwise), move the origin to (x, y)."""
    return chain(T(x, y), R(rot), S(k, k * sy), FLIP_X if mirror else I)


def at(M, px, py):
    """Where a point of the hand lands on the page."""
    return apply(M, px, py)


def hand_box(h, x, y, k, rot=0, mirror=False, sy=1):
    """The page bounding box (x0, y0, x1, y1) of a placed hand (to keep it inside the picture)."""
    return bbox(extent(h, mat(x, y, k, rot, mirror, sy)))


def put(h, x, y, k, rot=0, mirror=False, colors=FACE_HAND, rim=True, shade=True, sy=1):
    """SVG elements of the hand h placed on the page (see mat)."""
    M = mat(x, y, k, rot, mirror, sy)
    if os.environ.get('HANDBOX'):
        print('hand box', [round(v) for v in hand_box(h, x, y, k, rot, mirror, sy)], file=sys.stderr)
    saved = h.shine
    if mirror and h.shine:
        h.shine = (-h.shine[0], h.shine[1], h.shine[2])
    rim_c = mix(colors[1], '#2a1000', .32) if rim is True else rim
    out = render(h, M, colors, shade=shade, rim=rim_c or None)
    h.shine = saved
    return out


def covering(view='back', spread=None, thumb='tuck', k_len=None):
    """An open hand with the fingers together (a hand laid over a face), seen from the back by default."""
    a = spread or {'i': -5, 'm': -1, 'r': 4, 'l': 10}
    k = {c: k_len for c in 'imrl'} if k_len else None
    return palm_hand(a=a, k=k, thumb=thumb, view=view)


WRIST = (0, 42)          # the middle of the wrist of palm_hand() and covering() (hand coordinates)


def wrist_at(h, wrist, k, rot=0, mirror=False, colors=FACE_HAND, sy=1, rim=True):
    """The hand placed so that its wrist lands on the page point `wrist` (the end of an arm)."""
    dx, dy = at(mat(0, 0, k, rot, mirror, sy), *WRIST)
    return put(h, wrist[0] - dx, wrist[1] - dy, k, rot, mirror, colors, rim=rim, sy=sy)
