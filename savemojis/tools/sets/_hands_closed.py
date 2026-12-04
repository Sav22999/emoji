"""SavEmojis Color — fists, side views and pointing hands, each written point by point (see hands.py).

Every function returns a Hand in its own coordinates (about page units, centred near 0); hands.py places it.
"""

import math

from kit import *  # noqa: F401,F403
from sets._hands_engine import *  # noqa: F401,F403


def nail_at(tip, ang, w):
    """A nail just below a fingertip (ang: the finger's direction, degrees from up)."""
    c = polar_pt(tip, w * .6, ang + 180)
    return ellipse_contour(c[0], c[1], w * .29, w * .37, ang)


def bump_row(x_end, y, t, k=1.1):
    """The rounded end of a curled finger seen from the side (facing left): bottom, end, top (clockwise going up)."""
    return [(x_end + 4.5, y + t / 2), (x_end, y, k), (x_end + 4.5, y - t / 2)]


def knuckle_bumps(cols, top_drop=4.5):
    """The rounded tops of curled fingers seen from the front: [(x, top, width)], left to right, with soft valleys."""
    pts = []
    for i, (x, top, w) in enumerate(cols):
        if i:
            px, ptop, pw = cols[i - 1]
            pts.append(((px + pw / 2 + x - w / 2) / 2, max(top, ptop) + top_drop, .45))
        pts += [(x - w / 2 + .6, top + 3.2), (x, top, 1.1), (x + w / 2 - .6, top + 3.2)]
    return pts


# ---------------------------------------------------------------- the fist seen from the side (👍 🤛 💪)

# index, middle, ring, little: (centre y of the row, left end x, thickness)
ROWS = ((-21, -27, 14.5), (-6.5, -28, 14.5), (7.5, -26, 13.5), (20.5, -21, 12))


def side_fist(thumb='fold', wrist='down'):
    """A fist seen from the thumb side: the curled fingers in four soft rows facing left, the back of the hand on the
    right. thumb: 'fold' (lying over the index row, pointing left) or none.
    wrist: 'down' or 'right' (the forearm goes off to the right: a punch)."""
    rows = ROWS
    pts = [(0, 27.5)]
    for i in range(len(rows) - 1, -1, -1):
        y, x, t = rows[i]
        pts += bump_row(x, y, t)
        if i:
            yb = (y - t / 2 + rows[i - 1][0] + rows[i - 1][2] / 2) / 2
            pts.append((max(x, rows[i - 1][1]) + 11, yb, .45))
    h = Hand()
    pts += [(-12, -30), (0, -32), (12, -29)]
    pts += [(25, -22)]
    if wrist == 'down':
        pts += [(34, -14), (37.5, 2), (36, 20), (31, 40, .8), (18, 43), (5, 39, .8)]
    else:
        pts += [(33, -18), (48, -15.5), (64, -15, 0), (65.5, 1, .9), (64, 17, 0), (46, 17.5), (30, 23), (14, 29)]
    h.body = [smooth(pts)]
    for i in range(len(rows) - 1):
        y, x, t = rows[i]
        yb = (y + t / 2 + rows[i + 1][0] - rows[i + 1][2] / 2) / 2
        xv = max(x, rows[i + 1][1]) + 11
        h.lines([(xv, yb), (xv + 8, yb + .5), (xv + 17, yb - .8)], ends=(.75, .15), w=2.8)
    if thumb == 'fold':
        f = finger((10, -18), (-27, -19), 17, 14, 1.5, at=(.4, .72))
        h.piece([(15, -10, .8)] + f + [(15, -27.5, .8)], f + [(12, -27.8)], ends=(.1, .2), w=3)
        h.add('nail', ellipse_contour(-19.5, -23.5, 5.4, 3.2, -4))
    h.shine = (8, -6, 24)
    return h


# ---------------------------------------------------------------- the thumb sign (👍 👎 🫹 🫺)

# the four curled fingers of 👍 stacked on the right of the fist, index on top: (centre y, right end x, thickness)
THUMB_ROWS = ((-6, 46, 22), (15, 49, 21.5), (35.5, 48, 20.5), (54.5, 42, 18.5))
CUFF = ('#5c8ee6', '#3f6fc6')   # the blue sleeve, as in 🤝


def thumb_sign(shine_low=False):
    """👍 the hand lying on its side, the wrist on the left in a blue cuff, drawn as a fist seen from the thumb side:
    the thumb stands up tall from the top, its base and the ball of the palm come down over the ends of the four
    curled fingers, of which only the short middle part shows on the right, one above the other, each round with a
    shade below and a dark edge where the one above lies on it. 👎 is the same hand flipped upside down (shine_low:
    the shine and the shades of the fingers on the other side, to end up right once flipped), 🫹 🫺 turned a quarter."""
    rows, tip, w0, w1, bend, rxk = THUMB_ROWS, (10, -60), 34, 26, -3, 1.15
    rolls = []
    for y, x, t in rows:
        r = t / 2
        rx = rxk * r
        ex = x - rx
        arc = [(ex + rx * math.cos(math.radians(a)), y + r * math.sin(math.radians(a))) for a in range(-90, 91, 30)]
        roll = smooth([(-14, y - r * .92)] + arc + [(-14, y + r * .92), (-20, y, 1)])
        # the shade along the bottom of the finger, round its end
        low = [(ex + rx * .92 * math.cos(math.radians(a)), y + r * .55 + r * .38 * math.sin(math.radians(a)))
               for a in range(-20, 91, 22)]
        sp = [(-14, y + r * .45)] + [(ex + rx * .6, y + r * .4)] + low[1:] + [(-14, y + r * .86)]
        if shine_low:       # 👎 is this hand flipped upside down: the shade goes to the other side, to end up below
            sp = [(px, 2 * y - py) for px, py in sp]
        shade = smooth(sp)
        rolls.append((roll, shade))
    top = rows[0][0] - rows[0][2] / 2
    bot = rows[-1][0] + rows[-1][2] / 2
    pts = [(-46, bot, 0), (-46, top + 14, 0), (-32, top + 4), (-20, top - 4)]
    pts += finger((0, top - 4), tip, w0, w1, bend, at=(.3, .66))
    pts += [(18, top + 4, .9), (17, 20), (12, 40), (4, bot - 3), (-10, bot + 2), (-30, bot + 1)]
    hand = smooth(pts)
    h = Hand(*[r for r, _ in rolls], hand)
    for roll, shade in (rolls if shine_low else reversed(rolls)):
        h.layers.append(('front', roll))
        h.layers.append(('deep', shade))
    h.layers.append(('front', hand))
    h.lines([(-26, top + 18), (-12, top + 14), (0, top + 7)], ends=(.2, .6), w=2.8)
    h.shine = (-18, top + 24, 20) if shine_low else (-2, tip[1] + 14, 16)
    mid = (top + bot) / 2 + 6
    cuff = smooth([(-57, top + 10, .8), (-42, top + 11, .8), (-40, mid), (-42, bot + 2, .8), (-57, bot + 3, .8), (-59, mid)])
    h.over.append(([cuff], CUFF, None))
    return h


def punch(t, left):
    """🤛 🤜 a fist punching sideways, the forearm behind it, motion lines."""
    h = side_fist('fold', 'right')
    if left:
        return draw(t, h, box=(6, 22, 108, 106)) + [dash(112, y, 122, y) for y in (46, 64, 82)]
    return draw(t, h, FLIP_X, box=(20, 22, 122, 106)) + [dash(6, y, 16, y) for y in (46, 64, 82)]


# ---------------------------------------------------------------- fists seen from the front

FIST_COLS = ((-21, -36, 13.6), (-7, -38.5, 14.2), (7, -37.5, 13.4), (20, -32.5, 11.8))


def raised_fist():
    """✊ the fist seen from the palm: four curled fingers side by side, the thumb lying across them."""
    h = Hand()
    pts = [(-16, 43, .9), (-24.5, 29), (-31, 12), (-32, -6), (-29, -22)]
    pts += knuckle_bumps(FIST_COLS)
    pts += [(27, -22), (29, -6), (28.5, 12), (24, 29), (16, 43, .9), (0, 45)]
    h.body = [smooth(pts)]
    for (x1, _, _), (x2, _, _) in zip(FIST_COLS, FIST_COLS[1:]):
        x = (x1 + x2) / 2
        h.lines([(x, -33), (x + .4, -20), (x, -8)], ends=(.6, .3))
    for x, _, w in FIST_COLS:
        h.lines([(x - w / 2 + 1.2, -9), (x - w / 4, -3.5), (x + w / 4, -3.5), (x + w / 2 - 1.2, -9)], ends=.3, w=2.4)
    f = finger((-22, 6), (13, -4), 17, 13.5, 1.5, at=(.4, .72))
    h.piece([(-31, -6, .8)] + f + [(-29, 16, .8)], [(-30, -5)] + f[:-1])
    h.shine = (-12, -24, 20)
    return h


def knuckles():
    """👊 the fist coming at us: the backs of the curled fingers (knuckles, a joint line on each), the thumb with its
    nail across the bottom."""
    h = Hand()
    cols = ((-21, -34, 14.4), (-6.5, -36.5, 15), (8, -35.5, 14.2), (21.5, -30.5, 12.6))
    pts = [(-15, 45, .9), (-25, 34), (-32, 18), (-31.5, 0), (-30, -20)]
    pts += knuckle_bumps(cols, 5)
    pts += [(29, -19), (30.5, 0), (28, 18), (20, 38), (14, 45, .9), (0, 47)]
    h.body = [smooth(pts)]
    for (x1, _, _), (x2, _, _) in zip(cols, cols[1:]):
        x = (x1 + x2) / 2
        h.lines([(x, -31), (x + .5, -12), (x, 6)], ends=(.6, .3))
    for x, top, w in cols:
        h.lines([(x - w / 2 + 2, top + 15), (x, top + 17), (x + w / 2 - 2, top + 15)], ends=.35, w=2.3)
        h.lines([(x - w / 2 + 1.5, 4), (x - w / 4, 9), (x + w / 4, 9), (x + w / 2 - 1.5, 4)], ends=.3, w=2.4)
    f = finger((-24, 24), (12, 15), 17, 14, 1.5, at=(.4, .72))
    h.piece([(-31, 10, .8)] + f + [(-27, 33, .8)], [(-30, 11)] + f[:-1])
    h.add('nail', ellipse_contour(5, 14, 5.4, 4.2, -14))
    h.shine = (-12, -22, 22)
    return h


# ---------------------------------------------------------------- pointing

def point_side():
    """👉 the hand from the thumb side: the index pointing right, the thumb resting above it, the other fingers
    curled below in soft rows, the wrist on the left."""
    h = Hand()
    th = finger((-3, -15), (21, -28), 16.5, 12.6, -1.5, at=(.36, .7))
    ix = finger((5, -8.5), (61, -6.5), 13.8, 11.2, -.8, at=(.3, .7))
    pts = [(-42, -12, .8), (-27, -16.5), (-12, -18.5)] + th + [(8, -14.5, .6)] + ix
    pts += [(17, .5, .45), (25, 1.5), (28.5, 7, 1.1), (25, 12.5), (15.5, 13.2, .45), (22, 14), (25, 19, 1.1), (21.5, 24),
            (12.5, 24.6, .45), (17, 25.5), (19, 30, 1.1), (14.5, 34.5), (2, 36), (-14, 32), (-29, 25), (-43, 22, .8), (-45, 5, .9)]
    h.body = [smooth(pts)]
    h.lines([(17, .5), (9, 1.5), (1, .5)], [(15.5, 13.2), (8, 14.2), (1, 13.5)], [(12.5, 24.6), (6, 25.6)], ends=(.7, .15))
    h.lines([(8, -14.5), (0, -11.5), (-8, -10.5)], ends=(.6, .15))
    h.add('nail', ellipse_contour(54.5, -9.6, 4.4, 2.7, 1))
    h.add('nail', ellipse_contour(16.5, -27.5, 4.2, 2.9, -28))
    h.shine = (-8, -6, 22)
    return h


def at_viewer():
    """🫵 the index points at us: its round tip (with the nail) in front of the back of the fist."""
    h = Hand()
    pts = [(-15, 46, .9), (-25, 30), (-30, 10), (-28, -8), (-22, -24)]
    pts += knuckle_bumps(((-9, -27, 14), (4, -31, 14.2), (16.5, -29, 13.2), (27, -22, 11)))
    pts += [(32, -10), (32, 10), (26, 30), (17, 46, .9), (1, 48)]
    h.body = [smooth(pts)]
    h.lines([(10, -27), (10.5, -16), (10, -6)], [(22, -24), (22.5, -14), (22, -5)], ends=(.6, .3))
    h.lines([(-4, -2), (12, 1), (28, -2)], ends=.2)
    th = finger((-26, 24), (-14, 4), 15.5, 12.6, -1, at=(.4, .72))
    h.piece([(-31, 14, .8)] + th + [(-19, 32, .8)], [(-30, 15)] + th[:-1])
    ix = finger((-11, -24), (-7, 26), 15, 33, 0, at=(.45, .8))
    h.piece([(-3, -22, .8)] + ix + [(-18, -26, .8)], ix + [(-18, -20)], ends=(.1, .15), w=3)
    h.add('nail', ellipse_contour(-7.5, 1.5, 9.5, 7.6, 0))
    h.shine = (16, -10, 20)
    return h


def pinched():
    """🤌 the palm toward us, the wrist down at the left: the four fingers curl up and the thumb rises from the palm,
    all the tips bunched together at the top; between thumb and index an open gap."""
    h = Hand()
    pts = [(-26, 66, .8), (-48, 50), (-46, 26), (-36, 6), (-24, -16), (-12, -36), (-3, -52), (4, -60), (9, -66, 1.1),
           (14, -67), (17, -64, .5), (21, -68, 1.1), (27, -66), (30, -61, .5), (34, -57, 1.1), (38, -38), (41, -16), (40, 8),
           (33, 30), (18, 48), (2, 60), (-12, 68, .8)]
    gap = [(7, -46, .5), (15, -32), (17, -12), (10, 0), (0, -4), (-3, -16, .7)]
    h.body = [smooth(pts), smooth(gap)]
    h.holes = (1,)
    # the fingers: the index curls down into the palm, the others behind it, all up to the same tips
    h.lines([(15, -36), (20, -22), (19, -2), (10, 12)], [(17, -64), (28, -42), (32, -18), (30, 4)],
            [(30, -61), (35, -44), (37, -24)], ends=(.1, .5), w=2.6)
    th = finger((-30, 24), (4, -56), 22, 13, 5, at=(.35, .72))
    h.piece([(-44, 32, .8)] + th + [(-16, 22, .8)], th[3:] + [(-16, 20)], ends=(.1, .4))
    h.add('nail', ellipse_contour(0, -49, 3.2, 4.6, 38))
    h.lines([(-34, 46), (-16, 40), (4, 26)], ends=(.5, .5), w=2.2)
    h.shine = (30, 6, 16)
    return h


def pinching(cross=False):
    """🤏 index and thumb almost touching (a clear gap), the other fingers curled below: seen from the thumb side.
    cross: 🫰 the thumb tip crosses over the index tip instead."""
    h = Hand()
    if cross:
        ix = finger((1, -17), (-47, -25), 13.4, 11, 2.5, at=(.36, .7))
        th = finger((1, 4), (-24, -50), 18, 13.5, -2, at=(.36, .7))
    else:
        ix = finger((1, -17), (-40, -37), 13.4, 11, 4, at=(.36, .7))
        th = finger((1, 5), (-38, -12), 18, 14, -2, at=(.36, .7))
    rows = [(-8.5, 36.5, 10.5), (-13, 26.5, 11.5), (-16, 16, 12)]
    pts = [(8, 46, .8), (2, 41.5)]
    for i, (x, y, t) in enumerate(rows):
        pts += bump_row(x, y, t)
        pts.append((x + 13, y - t / 2 - .3, .45))
    pts.pop()
    if cross:
        pts += [(-9, 8), (-12, -3, .6)] + ix + [(9, -27.5), (22, -24), (32, -14), (35.5, 4), (33, 26), (28, 46, .8), (18, 48.5)]
    else:
        pts += th + [(-11, -11, .5)] + ix + [(9, -27.5), (22, -24), (32, -14), (35.5, 4), (33, 26), (28, 46, .8), (18, 48.5)]
    h.body = [smooth(pts)]
    for (x, y, t), (x2, y2, t2) in zip(rows, rows[1:]):
        yb = (y - t / 2 + y2 + t2 / 2) / 2
        h.lines([(x + 13, yb), (x + 20, yb + .4), (x + 27, yb - .5)], ends=(.7, .15))
    if cross:
        h.piece([(-6, 16, .8)] + th + [(-12, -2, .8)], th[:-1], ends=(.1, .2))
        h.add('nail', ellipse_contour(-21.5, -44, 3.6, 4.8, 26))
    else:
        h.lines([(-11, -11), (-2, -8), (7, -8)], ends=(.6, .15))
        h.add('nail', ellipse_contour(-34, -40, 4.4, 2.8, 22))
    h.shine = (14, -6, 22)
    return h


def flat_hand():
    """🫳 a flat hand seen from the thumb side, fingers to the right, palm down (the thumb under it)."""
    h = Hand()
    th = finger((12, 6), (37, 17), 15, 12, 1.5, at=(.4, .72))
    pts = [(-46, -12, .8), (-30, -15.5), (-10, -16.5), (8, -15.5), (26, -13.5), (44, -11.5), (54, -10), (57.5, -6, 1.1),
           (55, -2.5), (50.5, -1.5, .5), (53, 2, 1.1), (50, 5.5), (38, 6.5), (27, 6.5), (20, 6, .5)] + th
    pts += [(0, 18), (-20, 16.5), (-46, 13, .8), (-48.5, 0, .9)]
    h.body = [smooth(pts)]
    h.lines([(50.5, -1.5), (36, -1.5), (20, -3.5), (8, -6)], [(46, -7.5), (32, -7), (20, -9)], ends=(.5, .1))
    h.lines([(20, 6), (12, 8.5), (2, 9)], ends=(.6, .1))
    h.shine = (-14, -8, 24)
    return h
