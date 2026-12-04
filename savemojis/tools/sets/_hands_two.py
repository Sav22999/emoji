"""SavEmojis Color — two hands together and hands with props (see hands.py)."""

from kit import *  # noqa: F401,F403
from sets._hands_engine import *  # noqa: F401,F403
from sets._hands_open import palm_hand
from sets import _hands_closed as C


def at(cx, cy, rot=0, mirror=False, sx=1, sy=1):
    return chain(T(cx, cy), R(rot), S(-sx if mirror else sx, sy))


def two(specs, box=(6, 8, 122, 120), grow=10):
    """Hands fitted together in the box: specs = [(tone, hand, G, render kwargs)], drawn in that order."""
    cs = []
    for _, h, G, _ in specs:
        cs += extent(h, G)
    F = fit_matrix(cs, box, grow)
    out = []
    for tone, h, G, kw in specs:
        out += render(h, mul(F, G), skin(tone), **kw)
    return out


def clapping(t):
    a = palm_hand(thumb='side', view='back')
    b = palm_hand(thumb='side')
    sparks = rays(64, 50, 46, 56, (-135, -90, -45), 6, SPARK)
    return two([(t, a, at(-22, 0, 20), {}), (t, b, at(16, 8, -26, True), dict(rim=skin(t)[3]))], box=(12, 26, 116, 122)) + sparks


def raising(t):
    sparks = [dash(14, 24, 8, 14), dash(64, 16, 64, 6), dash(114, 24, 120, 14)]
    h = palm_hand(a={'i': -10, 'm': -2, 'r': 6, 'l': 14})
    return two([(t, h, at(-32, 0, -12), {}), (t, h, at(32, 0, 12, True), {})], box=(4, 26, 124, 122)) + sparks


def open_hands(t):
    h = palm_hand()
    return two([(t, h, at(-40, 0, -34), {}), (t, h, at(40, 0, 34, True), {})], box=(4, 14, 124, 116))


def palms_up(t):
    """🤲 two open hands side by side, joined at the little fingers, palms up (a little foreshortened)."""
    h = palm_hand(a={'i': -8, 'm': -3, 'r': 2, 'l': 7}, k={c: .8 for c in 'imrl'}, thumb='wide')
    return two([(t, h, chain(at(-27, 0, -10), S(1, .88)), {}), (t, h, chain(at(27, 0, 10, True), S(1, .88)), {})],
               box=(4, 24, 124, 112))


def folded(t):
    """🙏 two hands pressed palm to palm, seen from the side: one tall shape with a rounded top, the thumbs in front."""
    h = Hand()
    pts = [(-29, 52, .8), (-31.5, 32), (-28, 8), (-22, -16), (-15, -38), (-9, -51), (-3.5, -57), (0, -58, 1.1), (3.5, -57),
           (9, -51), (15, -38), (22, -16), (28, 8), (31.5, 32), (29, 52, .8), (0, 55)]
    h.body = [smooth(pts)]
    h.lines([(0, -56), (0, -20), (0, 14)], ends=(.2, .4))
    for m in (1, -1):
        h.lines([(-5 * m, -49), (-12 * m, -28), (-17 * m, -6)], ends=(.15, .35))
        th = finger((-15 * m, 44), (-4 * m, 4), 14.5, 11.5, 1.5 * m, at=(.4, .72))
        ends = [(-25 * m, 42, .8), (-6 * m, 50, .8)]
        h.piece([ends[0]] + th + [ends[1]] if m == 1 else [ends[1]] + th + [ends[0]], th, ends=(.15, .15))
    h.shine = (-12, -14, 18)
    sparks = rays(64, 52, 44, 52, (-165, -143, -37, -15), 5, SPARK)
    return draw(t, h, box=(32, 12, 96, 124)) + sparks


def heart_hands(t):
    """🫶 two hands make a heart: the curled fingers are its two rounded lobes at the top (their tips meeting in the
    middle), the thumbs its point at the bottom; through the hole in the middle the background shows."""
    left = [(64, 101, 0), (52, 102.5), (42, 104.5), (35, 111), (31, 124, 0), (8, 124, 0), (13, 101), (18, 82), (20, 64),
            (19, 47), (24, 33), (34, 25), (47, 23.5), (58, 30), (64, 43, 0)]
    right = [(128 - x, y) + p[2:] for (x, y, *_), p in zip(left, left)][::-1]
    outer = right[:-1] + left[:-1]          # from the top middle round the right hand, the bottom, up the left hand
    hole = [(64, 54, 0), (57, 43), (47, 41), (41, 50), (43, 63), (53, 77), (64, 90, 0), (75, 77), (85, 63), (87, 50), (81, 41), (71, 43)]
    h = Hand(outer, hole[::-1])
    h.holes = (1,)
    for m in (1, -1):
        X = lambda x: x if m > 0 else 128 - x
        # the folds between the curled fingers, around the lobe
        h.lines([(X(42), 47), (X(30), 41)], [(X(46), 40), (X(38), 30)], [(X(54), 40.5), (X(52), 28)], ends=(.6, .1))
        # the thumb, along the bottom of the heart
        h.lines([(X(36), 98), (X(48), 94), (X(60), 95)], ends=(.1, .5))
    h.lines([(64, 92), (64, 101)], ends=(.5, .5), w=2.4)
    h.lines([(64, 43), (64, 54)], ends=(.5, .5), w=2.4)
    h.shine = (30, 40, 18)
    return render(h, I, skin(t))


# ---------------------------------------------------------------- handshake

SLEEVES = (('#5c8ee6', '#3f6fc6'), ('#9a72e0', '#7a52c2'))


def handshake(t1, t2):
    """🤝 a hand from the left (tone t1) shakes a hand from the right (tone t2): A's fingers wrap over the back of B,
    B's thumb lies over A's hand; a cuff at each wrist."""
    B = Hand([(106, 55, .8), (90, 49), (72, 45.5), (58, 49), (54, 66), (66, 86), (88, 93), (106, 94, .8)])
    B.under.append(([smooth([(104, 52, .8), (118, 47, .8), (124, 74), (121, 100, .8), (106, 99, .8), (108, 76)])], SLEEVES[1], None))
    B.shine = (100, 70, 12)
    A = Hand([(22, 55, .8), (36, 47.5), (52, 42), (66, 41), (80, 43.5), (91, 49.5), (98, 60), (98.5, 72), (96, 78.5),
              (93.5, 80.5, 1.1), (90, 79.5, .5), (87, 84, 1.1), (82, 82.5, .5), (78, 86, 1.1), (73.5, 84, .5), (69, 86, 1.1),
              (63.5, 83), (52, 81), (36, 85.5), (22, 92, .8)])
    A.under.append(([smooth([(6, 47, .8), (24, 52, .8), (20, 76), (22, 99, .8), (7, 102, .8), (3, 74)])], SLEEVES[0], None))
    A.lines([(73, 43.5), (74.5, 64), (73.5, 84)], [(82, 46), (83.5, 65), (82, 82.5)], [(90, 50.5), (91.5, 66), (90, 79.5)],
            ends=(.15, .5))
    A.lines([(62, 47), (64.5, 63), (63.5, 79)], ends=(.2, .2))
    A.shine = (38, 60, 16)
    th = finger((82, 49), (47, 44.5), 14, 11.6, 1.5, at=(.4, .72))
    Bt = Hand()
    Bt.layers.append(('fill', smooth([(86, 55, .8)] + th + [(86, 43, .8)])))
    Bt.layers.append(('line', line(th + [(84, 42.5)], 2.6, (.15, .15))))
    Bt.add('nail', ellipse_contour(51.5, 42.4, 4.2, 2.8, -4))
    out = render(B, I, skin(t2)) + render(A, I, skin(t1))
    out += [path(d_of([transform_contour(smooth([(86, 55, .8)] + th + [(86, 43, .8)]), T(*SHADE_OFF))]), skin(t2)[1])]
    out += render(Bt, I, skin(t2), shade=False)
    return out


# ---------------------------------------------------------------- props

def writing(t):
    """✍️ a hand holding a pen, writing on a line."""
    h = Hand()
    ix = finger((-1, -3), (-27, 25), 13, 11, 1.5, at=(.36, .7))
    pts = [(46, -9, .8), (47.5, 8, .9), (44, 24, .8), (30, 27), (16, 31), (4, 31.5), (-6, 30)] + ix + [(-4, -10), (10, -14.5), (28, -13.5)]
    h.body = [smooth(pts)]
    h.lines([(4, 31.5), (6, 23), (14, 16)], [(16, 31), (20, 22)], ends=(.4, .1))
    th = finger((8, 10), (-16, 16), 14.5, 12, -1, at=(.4, .72))
    h.piece([(12, 18, .8)] + th + [(10, 2, .8)], th)
    h.add('nail', ellipse_contour(-22.5, 18.5, 4.2, 2.8, -42))
    pen = [line([(-44, 44), (40, -42)], 9, ends=.9)]
    h.under.append((pen, ('#4f7fe8', '#2f5cc0'), None))
    h.under.append(([line([(-45.5, 45.5), (-37, 37)], 6, ends=.4)], ('#2b303b', None), None))
    h.shine = (16, -2, 22)
    return [rect(10, 112, 60, 6, 3, INK, .8)] + draw(t, h, box=(10, 6, 120, 108))


def nail_polish(t):
    h = palm_hand(a={'i': -12, 'm': -3, 'r': 6, 'l': 15}, view='back')
    h.paint = HEART[0]
    bottle = [rect(93, 86, 24, 28, 7, HEART[1]), rect(90, 82, 24, 28, 7, HEART[0]), rect(95, 66, 14, 18, 4, '#2b303b'),
              ellipse(96, 92, 3, 7, WHITE, .5, 10)]
    return draw(t, h, R(22), box=(6, 6, 96, 120)) + bottle


def selfie(t):
    h = C.raised_fist()
    h.under.append(([smooth([(-28, -88, .5), (24, -88, .5), (24, -14, .5), (-28, -14, .5)])], ('#3b4250', '#262b35'), 1))
    h.under.append(([ellipse_contour(-16, -76, 5, 5)], ('#1b1e25', None), None))
    h.under.append(([ellipse_contour(-17.5, -77.5, 1.8, 1.8)], ('#8fa0b8', None), None))
    return draw(t, h, R(10))
