"""SavEmojis Color — hands and body parts.

Owns the emoji group(s): "People & Body" — subgroups hand-*, hands, hand-prop, body-parts. `drawings()` returns
{file name: list of SVG elements}; file names are the code points in lowercase hex joined by "-", without fe0f.

Every hand comes from the hand engine (_hands_engine.py): the same palm, fingers and thumb for every gesture, merged
into one clean silhouette with one shade and one shine; a gesture only poses the fingers and turns the hand. Views the
front hand cannot give (side views, fists seen from the side, two hands together) are built here from the same
proportions (finger width ~12, the same knuckle and thumb sizes).
"""

from kit import *  # noqa: F401,F403
from sets._hands_engine import *  # noqa: F401,F403
from sets._hands_body import TONED, PLAIN, side_fist

FLIP_X = S(-1, 1)
FLIP_Y = S(1, -1)


def D(t, h, G=None, box=(7, 7, 118, 117), grow=1.25, **kw):
    return draw(t, h, G or place(), box, grow, **kw)


def thumb_pose(joint, tip):
    """tpose (for hand()) that puts the thumb joint and tip at these points (hand coordinates)."""
    bx, by, _ = THUMB_BASE

    def al(p, q):
        dx, dy = q[0] - p[0], q[1] - p[1]
        return math.degrees(math.atan2(dx, -dy)), math.hypot(dx, dy)
    return al((bx, by), joint), al(joint, tip)


def add_thumb_front(h, joint, tip, rim_from=.35):
    """A thumb lying over the fingers: its base joins the palm, the rest is a front part with a rim."""
    jc, tc = (joint[0], joint[1], 7.3), (tip[0], tip[1], 6.3)
    h.body += limb(THUMB_BASE, jc)
    m = (joint[0] + (tip[0] - joint[0]) * rim_from, joint[1] + (tip[1] - joint[1]) * rim_from)
    h.front.append((limb(jc, tc), limb((m[0], m[1], 8.6), (tip[0], tip[1], 7.7))))


# ---------------------------------------------------------------- open hands

def waving(t):
    h = hand('UUUU', a={'i': -11, 'm': -3, 'r': 5, 'l': 13}, thumb='out')
    marks = [path(band_d(64, 64, 54, 6, 198, 230), MOTION[0]), path(band_d(64, 64, 54, 6, -50, -18), MOTION[0])]
    return D(t, h, place(rot=-16), box=(18, 14, 110, 120)) + marks


def pushing(t, mirror):
    """A hand pushing sideways (palm towards the push), motion marks behind it."""
    h = hand('UUUU', thumb='side')
    if mirror:
        lines = [dash(8, y, 20 - (y == 64) * 4, y) for y in (42, 64, 86)]
        return lines + D(t, h, place(rot=12, mirror=True), box=(30, 8, 120, 120))
    lines = [dash(108 + (y == 64) * 4, y, 120, y) for y in (42, 64, 86)]
    return lines + D(t, h, place(rot=-12), box=(8, 8, 98, 120))


def side_ways():
    """🫱 🫲 the hand held out sideways, fingers together, thumb up."""
    return hand('UUUU', a={'i': -1, 'm': 0, 'r': 1, 'l': 2}, tpose=((-62, 17), (-42, 21)), view='back')


def flat_hand(up):
    """A flat hand seen from its side, fingers to the right: palm down (back up, thumb under) or palm up."""
    h = Hand()
    h.body += blob((-38, -10, 11), (-2, -12, 10), (2, 8, 9), (-36, 11, 11))    # palm, wrist on the left
    rows = (((2, -12, 5.8), (26, -15, 5.5), (44, -12, 5.2)),                   # ring finger, far
            ((2, -6, 6.2), (28, -8, 5.9), (50, -4, 5.5)),                     # middle finger
            ((0, 1, 6.4), (24, 2, 6.1), (45, 6, 5.6)))                        # index, near
    for r in rows:
        h.body += limb(*r)
    h.seams += seg((10, -9.6), (40, -9.6)) + seg((10, -2.4), (42, -1.2))
    h.body += limb((-20, 8, 9.5), (0, 19, 7.3), (17, 25, 6.3))                 # thumb, under the hand
    h.palm = (-18, -2, 14)
    return h


def flat(t, up):
    G = S(1.1) if not up else S(1.1, -1.1)
    return D(t, flat_hand(up), G, box=(6, 24, 122, 104), grow=1.2)


# ---------------------------------------------------------------- partial fingers

def ok_hand(t):
    h = hand('nUUU', a={'m': -2, 'r': 8, 'l': 18}, thumb='none')
    c, R_ = (-28, -23), 13.5
    h.body += band(c[0], c[1], R_, 11, 112, 382)                         # index + thumb tip: the ring
    h.body += limb((-17, -7, RB), (-16, -17, 5.8))                         # base of the index
    h.body += limb(THUMB_BASE, (-25, 6, 6.9), (-30, -6, 6.1))              # thumb
    h.seams += seg(polar(c[0], c[1], R_ - 4.5, 112), polar(c[0], c[1], R_ + 4.5, 112))
    return D(t, h, place(rot=4))


BUD = {'i': ((-22, -25), (-9, -46)), 'm': ((-9, -31), (-4, -52)), 'r': ((9, -28), (1, -48)), 'l': ((18, -19), (5, -40))}


def pinched(t):
    """🤌 all the tips together, pointing up: a round bud of fingers, shaken (marks at the sides)."""
    h = Hand()
    h.body += blob(*PALM)
    for c in 'lrmi':
        (bx, by), _ = FINGERS[c]
        (mx, my), (tx, ty) = BUD[c]
        h.body += limb((bx, by, RB), (mx, my, RB), (tx, ty, RT))
    for c1, c2 in zip('imr', 'mrl'):
        (m1, t1), (m2, t2) = BUD[c1], BUD[c2]
        b = ((FINGERS[c1][0][0] + FINGERS[c2][0][0]) / 2, -13)
        m = ((m1[0] + m2[0]) / 2, (m1[1] + m2[1]) / 2)
        e = ((m[0] * .4 + (t1[0] + t2[0]) * .3), (m[1] * .4 + (t1[1] + t2[1]) * .3))
        h.seams += seg(b, m) + seg(m, e)
    add_thumb_front(h, (-26, 0), (-12, -34), .4)
    marks = [dash(14, 34, 14, 50, 5), dash(8, 40, 8, 46, 5), dash(114, 34, 114, 50, 5), dash(120, 40, 120, 46, 5)]
    return D(t, h, place(), box=(20, 6, 108, 120)) + marks


def pinching(t):
    """🤏 index and thumb almost touching (a clear small gap), the other fingers curled: a fist seen from the side."""
    return D(t, side_fist('pinch'), chain(R(-8), FLIP_X, S(1.1)), box=(8, 10, 120, 118), grow=1.35)


def finger_heart(t):
    """🫰 index and thumb crossed at the tips (a little heart above)."""
    h = hand('Ufff', a={'i': 14}, k={'i': .78}, thumb='none', fold_len=18)
    add_thumb_front(h, (-24, 2), (-4, -32), .5)
    hh = [heart(84, 22, 15, HEART[1]), heart(82.5, 20.5, 15, HEART[0]), ellipse(77, 15, 3.5, 2, WHITE, .6, -35)]
    return D(t, h, place(rot=-6), box=(8, 26, 100, 120), grow=1.3) + hh


def victory(t):
    return D(t, hand('UUff', a={'i': -13, 'm': 9}, thumb='across'))


def crossed(t):
    return D(t, hand('UUff', a={'i': 22, 'm': -20}, k={'i': .95, 'm': .92}, cross='m', thumb='across'))


def love_you(t):
    return D(t, hand('UffU', a={'i': -6, 'l': 18}, thumb='wide'))


def horns(t):
    h = hand('UffU', a={'i': -5, 'l': 11}, thumb='none')
    add_thumb_front(h, (-24, 8), (2, 2))
    return D(t, h)


def call_me(t):
    h = hand('fffU', a={'l': 46}, k={'l': 1.05}, thumb='none')
    h.body += limb(THUMB_BASE, (-27, 9, 6.9), (-42, -8, 6.1))
    return D(t, h, place(rot=-22), grow=1.3)


# ---------------------------------------------------------------- one finger

def backhand(t, rot, mirror=False, c='i'):
    f = {'i': 'Ufff', 'm': 'fUff'}[c]
    h = hand(f, a={'i': 0, 'm': 0}, view='back', tpose=thumb_pose((-25, 6), (-14, -8)))
    return D(t, h, place(rot=rot, mirror=mirror))


def index_up(t):
    return D(t, hand('Ufff', a={'i': 0}, thumb='across'))


def pointing_viewer(t):
    """🫵 the index points at us: a strongly foreshortened finger (a circle with its nail) over the curled fingers."""
    h = hand('nfff', thumb='none', fold_len=20)
    add_thumb_front(h, (-26, 6), (3, 3), .45)
    tip = (-14, -11)
    h.body += limb((-17, -7, RB), (tip[0], tip[1], 9))
    h.front.append((oval(tip[0], tip[1], 13, 13.5), oval(tip[0], tip[1], 14.9, 15.4)))
    h.nails += oval(tip[0], tip[1] - 5.5, 8.6, 6.2)
    h.palm = (8, 14, 16)
    return D(t, h, place(rot=4), grow=1.3)


# ---------------------------------------------------------------- closed

def thumbs(t, G, box=(10, 7, 118, 117)):
    return D(t, side_fist('up'), chain(G, S(1.12)), box=box, grow=1.3)


def raised_fist(t):
    return D(t, hand('ffff', thumb='across', fold_len=22), grow=1.3)


def oncoming(t):
    h = hand('ffff', thumb='across', fold_len=22)
    return D(t, h, place(rot=-12), box=(18, 16, 112, 118), grow=1.4) + rays(64, 62, 52, 61, (-150, -110, -70, -30), 6, SPARK)


def side_punch(t, left):
    G = S(1.12) if left else chain(FLIP_X, S(1.12))
    box = (6, 18, 104, 112) if left else (24, 18, 122, 112)
    xs = (108, 122) if left else (20, 6)
    lines = [dash(xs[0], y, xs[1], y) for y in (46, 66, 86)]
    return lines + D(t, side_fist('fold'), G, box=box, grow=1.35)


# ---------------------------------------------------------------- two hands

def two(specs, box=(6, 8, 122, 120), grow=1.3):
    """Hands fitted together in the box: specs = [(tone, hand, G, render kwargs)], drawn in that order."""
    cs = []
    for _, h, G, _ in specs:
        cs += hand_extent(h, G)
    F = fit_matrix(cs, box, grow)
    out = []
    for tone, h, G, kw in specs:
        out += render(h, mul(F, G), skin(tone), **kw)
    return out


def clapping(t):
    a = hand('UUUU', thumb='side', view='back')
    b = hand('UUUU', thumb='side')
    sparks = rays(64, 52, 47, 57, (-135, -90, -45), 6, SPARK)
    return two([(t, a, place(rot=22, cx=44), {}),
                (t, b, place(rot=-28, cx=80, cy=72, mirror=True), dict(rim=skin(t)[3]))], box=(10, 26, 118, 122)) + sparks


def raising(t):
    sparks = [dash(14, 24, 8, 14), dash(64, 16, 64, 6), dash(114, 24, 120, 14)]
    h = hand('UUUU', a={'i': -10, 'm': -2, 'r': 5, 'l': 12}, thumb='out')
    return two([(t, h, place(rot=-12, cx=36), {}), (t, h, place(rot=12, cx=92, mirror=True), {})],
               box=(4, 26, 124, 122)) + sparks


def open_hands(t):
    h = hand('UUUU', thumb='out')
    return two([(t, h, place(rot=-34, cx=24), {}), (t, h, place(rot=34, cx=104, mirror=True), {})], box=(4, 16, 124, 116))


def palms_up(t):
    """🤲 two open hands side by side, joined at the little fingers, palms up (fingers shorter: seen at an angle)."""
    h = hand('UUUU', a={'i': -8, 'm': -3, 'r': 2, 'l': 7}, k={c: .74 for c in 'imrl'}, thumb='wide')
    G = lambda cx, rot, m: chain(T(cx, 70), R(rot), S(-1.1 if m else 1.1, .9), T(-24, 0))
    return two([(t, h, G(64, -12, False), {}), (t, h, G(64, 12, True), {})], box=(4, 26, 124, 110), grow=1.4)


def folded(t):
    """🙏 two hands palm to palm, seen from the side: one rounded arch with a seam in the middle, thumbs in front."""
    h = Hand()
    for m in (1, -1):
        X = lambda x: x * m
        h.body += blob((X(-1.5), -48, 5.5), (X(-15), -10, 9), (X(-17), 26, 10), (X(-1), 32, 8))
        h.front.append((limb((X(-13), 24, 7.4), (X(-10), 4, 6.6), (X(-6.5), -12, 6)),
                        limb((X(-11), 9, 8.4), (X(-6.5), -12, 7.6))))
    h.top += seg((0, -46), (0, -17))
    h.palm = (-9, -14, 14)
    sparks = rays(64, 34, 34, 42, (-150, -90, -30), 5, SPARK)
    return D(t, h, place(), box=(28, 24, 100, 124), grow=1.35) + sparks


def heart_hands(t):
    """🫶 the curled fingers make the top of a heart, the thumbs its point."""
    h = Hand()
    for m in (1, -1):
        X = lambda x: 64 + (x - 64) * m
        a0, a1 = (150, 345) if m == 1 else (195, 390)
        h.body += band(X(45), 52, 16, 12.5, a0, a1)                              # curled index
        h.body += blob((X(22), 52, 9), (X(32), 76, 12), (X(18), 92, 11), (X(8), 70, 10))   # the hand at the side
        h.body += limb((X(30), 82, 7.5), (X(48), 96, 6.8), (X(63), 104, 6.1))   # thumb to the point
        h.seams += arc_seam(X(45), 52, 16, *((195, 230) if m == 1 else (310, 345)))
        h.seams += seg((X(25), 63), (X(31), 80))
    h.palm = None
    return D(t, h, I, box=(6, 14, 122, 116), grow=1.3)


# ---------------------------------------------------------------- handshake

SLEEVES = (('#5c8ee6', '#3f6fc6'), ('#9a72e0', '#7a52c2'))


def handshake(t1, t2):
    """🤝 a hand from the left (tone t1) shakes a hand from the right (tone t2): A's four fingers wrap across the back
    of B, B's thumb lies over A's hand, a cuff at each wrist (the arms rise a little towards the middle)."""
    A, B, Bt = Hand(), Hand(), Hand()
    B.under.append((blob((106, 62, 6), (119, 56, 6), (125, 96, 6), (112, 102, 6)), SLEEVES[1], None))
    B.body += blob((104, 68, 12), (70, 50, 12), (64, 74, 12), (100, 90, 12))
    B.palm = (98, 72, 9)
    A.under.append((blob((9, 56, 6), (22, 62, 6), (16, 102, 6), (3, 96, 6)), SLEEVES[0], None))
    A.body += blob((24, 66, 12), (56, 48, 12), (62, 72, 12), (28, 90, 12))
    A.palm = (34, 66, 12)
    fingers = []
    for i, L in enumerate((32, 33, 31, 26)):
        x = 60 + 11 * i
        y = 42 + (x - 60) * .42
        fingers.append(((x, y), (x + 6, y + L)))
    F = Hand()
    rim = []
    for (p0, p1) in fingers:
        F.body += limb((p0[0], p0[1], 6.2), (p1[0], p1[1], 5.7))
        rim += limb((p0[0], p0[1] + 8, 7.8), (p1[0], p1[1], 7.4))
    for (a0, a1), (b0, b1) in zip(fingers, fingers[1:]):
        F.seams += seg(((a0[0] + b0[0]) / 2 + .6, (a0[1] + b0[1]) / 2 + 6), ((a1[0] + b1[0]) / 2, (a1[1] + b1[1]) / 2 - 7))
    Bt.front.append((limb((76, 50, 7.6), (58, 44, 6.7), (42, 44, 6.2)), limb((60, 44, 8.6), (42, 44, 8))))
    Bt.nails += oval(45, 43, 3.6, 2.6, 4)
    sk1, sk2 = skin(t1), skin(t2)
    out = render(B, I, sk2) + render(A, I, sk1)
    out.append(path(d_of(contours(rim, I)), sk2[3]))
    out += render(F, I, sk1)
    out += render(Bt, I, (sk2[0], sk2[1], sk2[2], sk1[3]))
    return out


# ---------------------------------------------------------------- props

def writing(t):
    """✍️ a hand holding a pen at a clear angle, writing on a line."""
    h = Hand()
    tip, ang = (-40, 36), 40
    top = polar_pt(tip, 100, ang)
    h.under.append((limb((tip[0], tip[1], 2.6), (*polar_pt(tip, 10, ang), 5.2), (top[0], top[1], 5.2)),
                    ('#4f7fe8', '#2f5cc0'), None))
    h.under.append((limb((tip[0], tip[1], 2.2), (*polar_pt(tip, 7.5, ang), 4.2)), ('#2b303b', None), None))
    h.body += blob((-6, -8, 12), (20, -10, 13), (26, 18, 14), (-2, 22, 12))      # the curled hand, from the side
    h.body += limb((24, 16, 13), (46, 30, 11.5))                                 # wrist
    h.body += limb((-4, -8, 7), (-16, 4, 6.4), (-26, 16, 6))                     # index along the pen
    h.seams += seg((-4, 6), (-12, 15))
    h.front.append((limb((2, 16, 8), (-12, 22, 7), (-21, 23, 6.3)), limb((-8, 21.5, 8.4), (-21, 23, 7.7))))
    h.palm = (8, 0, 16)
    line = [rect(10, 112, 64, 6, 3, INK, .8)]
    return line + D(t, h, I, box=(8, 6, 120, 110), grow=1.3)


def nail_polish(t):
    h = hand('UUUU', a={'i': -12, 'm': -3, 'r': 6, 'l': 15}, thumb='out', view='back')
    h.paint = HEART[0]
    bottle = [rect(93, 86, 24, 28, 7, HEART[1]), rect(90, 82, 24, 28, 7, HEART[0]), rect(95, 66, 14, 18, 4, '#2b303b'),
              ellipse(96, 92, 3, 7, WHITE, .5, 10)]
    return D(t, h, place(rot=22), box=(6, 6, 96, 120)) + bottle


def selfie(t):
    h = hand('ffff', thumb='across', fold_len=22)
    h.under.append((blob((-26, -70, 7), (20, -70, 7), (20, -6, 7), (-26, -6, 7)), ('#3b4250', '#262b35'), 1))
    h.under.append((blob((-16, -60, 6.5)), ('#1b1e25', None), None))
    h.under.append((blob((-18, -62, 2)), ('#8fa0b8', None), None))
    return D(t, h, place(rot=10), grow=1.3)


GESTURES = {
    # hand-fingers-open
    '1f44b': waving,
    '1f91a': lambda t: D(t, hand('UUUU', thumb='out', view='back'), place(mirror=True)),
    '1f590': lambda t: D(t, hand('UUUU', a=SPREAD, thumb='wide')),
    '270b': lambda t: D(t, hand('UUUU', thumb='out')),
    '1f596': lambda t: D(t, hand('UUUU', a={'i': -15, 'm': -14, 'r': 12, 'l': 14}, thumb='wide')),
    '1faf1': lambda t: D(t, side_ways(), place(rot=90)),
    '1faf2': lambda t: D(t, side_ways(), place(rot=-90, mirror=True)),
    '1faf3': lambda t: flat(t, False),
    '1faf4': lambda t: flat(t, True),
    '1faf7': lambda t: pushing(t, False),
    '1faf8': lambda t: pushing(t, True),
    # hand-fingers-partial
    '1f44c': ok_hand,
    '1f90c': pinched,
    '1f90f': pinching,
    '270c': victory,
    '1f91e': crossed,
    '1faf0': finger_heart,
    '1f91f': love_you,
    '1f918': horns,
    '1f919': call_me,
    # hand-single-finger
    '1f448': lambda t: backhand(t, -90, True),
    '1f449': lambda t: backhand(t, 90),
    '1f446': lambda t: backhand(t, 0),
    '1f595': lambda t: backhand(t, 0, c='m'),
    '1f447': lambda t: backhand(t, 180, True),
    '261d': index_up,
    '1faf5': pointing_viewer,
    # hand-fingers-closed
    '1f44d': lambda t: thumbs(t, I),
    '1f44e': lambda t: thumbs(t, FLIP_Y),
    '1faf9': lambda t: thumbs(t, R(-90)),
    '1fafa': lambda t: thumbs(t, chain(FLIP_X, R(-90))),
    '270a': raised_fist,
    '1f44a': oncoming,
    '1f91b': lambda t: side_punch(t, True),
    '1f91c': lambda t: side_punch(t, False),
    # hands
    '1f44f': clapping,
    '1f64c': raising,
    '1faf6': heart_hands,
    '1f450': open_hands,
    '1f932': palms_up,
    '1f64f': folded,
    '1f91d': lambda t: handshake(t, t),
    # hand-prop
    '270d': writing,
    '1f485': nail_polish,
    '1f933': selfie,
}


def drawings():
    out = {}
    for code, fn in GESTURES.items():
        for tone in TONES:
            out[tone_name(code, tone)] = fn(tone)
    for code, fn in TONED.items():
        for tone in TONES:
            out[tone_name(code, tone)] = fn(tone)
    for code, fn in PLAIN.items():
        out[code] = fn()
    for t1 in TONES:
        for t2 in TONES:
            if t1 and t2 and t1 != t2:
                out[f'1faf1-{t1}-200d-1faf2-{t2}'] = handshake(t1, t2)
    return out
