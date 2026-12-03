"""SavEmojis Color — the open hand seen from the palm or the back (see hands.py)."""

from kit import *  # noqa: F401,F403
from sets._hands_engine import *  # noqa: F401,F403

# the hand seen from the palm, fingers up, thumb on the left (hand units: about one page unit)
BASES = {'i': (-18.5, -14), 'm': (-5, -17), 'r': (8.5, -16), 'l': (20.5, -10)}
LENS = {'i': 46, 'm': 52, 'r': 47, 'l': 36}
WIDTHS = {'i': (13.6, 11.6), 'm': (14.2, 12), 'r': (13.4, 11.4), 'l': (11.6, 9.8)}
TOGETHER = {'i': -7, 'm': -1, 'r': 5, 'l': 13}
SPREAD = {'i': -20, 'm': -5, 'r': 10, 'l': 26}
THUMBS = {               # base, tip, (w0, w1), bend
    'out': ((-21, 12), (-48, -22), (18.5, 13.2), 2.5),
    'wide': ((-21, 12), (-54, -8), (18.5, 13.2), 3),
    'side': ((-20, 10), (-38, -34), (18, 13), 2),
    'tuck': ((-20, 12), (-32, -22), (18, 13.4), 1.5),
}


def nail(tip, ang, w):
    """A small nail just below a fingertip (ang: the finger's direction, degrees from up)."""
    c = polar_pt(tip, w * .6, ang + 180)
    return ellipse_contour(c[0], c[1], w * .29, w * .37, ang)


def palm_hand(up='imrl', a=None, k=None, bend=None, thumb='out', view='palm', fold=None, across=None, nails=None):
    """An open hand seen from the palm (or the back: nails, no crease); fingers in `up` are raised at angles a
    (degrees from up), the others folded. thumb: out | wide | side | tuck | across (lying over the folded fingers)."""
    a = dict(TOGETHER, **(a or {}))
    k = k or {}
    bend = bend or {}
    back = view == 'back'
    nails = back if nails is None else nails
    h = Hand()
    pts = [(-15, 47, .9), (-23.5, 30)]
    tips = {}
    if thumb in THUMBS:
        tb, tt, (tw0, tw1), tbend = THUMBS[thumb]
        pts += finger(tb, tt, tw0, tw1, tbend, at=(.36, .7))
        pts.append((-27, -4, .9))
        if nails:
            h.add('nail', nail(tt, math.degrees(math.atan2(tt[0] - tb[0], tb[1] - tt[1])), tw1))
    else:
        pts += [(-28.5, 12), (-29, -4), (-25.5, -12, .9)]
    prev = None
    folded = []
    for c in 'imrl':
        b = BASES[c]
        w0, w1 = WIDTHS[c]
        if c in up:
            L = LENS[c] * k.get(c, 1)
            tip = polar_pt(b, L, a[c])
            tips[c] = (tip, a[c])
            if prev is not None and prev[0] == 'U':
                spread = a[c] - prev[2]
                depth = max(3, 15 - spread * .55)
                cx, cy = (prev[1][0] + b[0]) / 2, (prev[1][1] + b[1]) / 2
                ca = (prev[2] + a[c]) / 2
                cp = polar_pt((cx, cy), depth, ca)
                pts.append((cp[0], cp[1], .45))
                if depth > 7:
                    h.lines([cp, polar_pt((cx, cy), depth * .5, ca), (cx, cy + 3)], ends=(.8, .2))
            elif prev is not None:
                pts.append((b[0] - w0 / 2 - .5, b[1] - 1, .6))
            pts += finger(b, tip, w0, w1, bend.get(c, 0), at=(.42, .74))
            if nails:
                h.add('nail', nail(tip, a[c], w1))
            prev = ('U', b, a[c])
        else:
            folded.append(c)
            top = (b[0], b[1] - 6)
            if prev is not None and prev[0] == 'U':
                pts.append((b[0] - w0 / 2 + 1, b[1] - 1, .6))
            elif prev is not None:
                pts.append((b[0] - w0 / 2, top[1] + 3.5, .5))
            pts += [(b[0] - w0 / 2 + .5, top[1] + 2), (top[0], top[1] - .5, 1.1), (b[0] + w0 / 2 - .5, top[1] + 2)]
            prev = ('f', b, 0)
    pts += [(29.5, -1), (28.5, 20), (21, 38), (15, 48, .8), (0, 50)]
    h.body = [smooth(pts)]
    if folded:
        fl = fold or 20
        for c1, c2 in zip(folded, folded[1:]):
            if 'imrl'.index(c2) - 'imrl'.index(c1) == 1:
                x = (BASES[c1][0] + BASES[c2][0]) / 2
                y = (BASES[c1][1] + BASES[c2][1]) / 2
                h.lines([(x, y - 3.5), (x + .5, y + fl * .5), (x, y + fl - 3)], ends=(.7, .3))
        for c in folded:
            (x, y), w = BASES[c], WIDTHS[c][0]
            h.lines([(x - w / 2 + 1.2, y + fl - 6), (x - w / 4, y + fl - 1), (x + w / 4, y + fl - 1), (x + w / 2 - 1.2, y + fl - 6)],
                    ends=.3, w=2.4)
    if thumb == 'across':
        tip = across or (BASES[folded[-1]][0] - 2 if folded else 6, BASES['m'][1] + 13)
        th = finger((-21, 13), tip, 16, 13, -1.5, at=(.4, .72))
        h.piece([(-28.5, 3, .8)] + th + [(-27.5, 22, .8)], [(-28, 4)] + th[:-1])
        h.shine = (-6, -6, 18)
    if not back and thumb in THUMBS:
        h.lines([(-25, 4), (-18, 21), (-7, 34)], ends=(.2, .25))
    h.shine = h.shine or (3, 6, 30)
    h.tips = tips
    return h
