"""SavEmojis Color — smileys, emotions, hearts.

Owns the emoji group(s): "Smileys & Emotion". `drawings()` returns {file name: list of SVG elements}; file names are
the code points in lowercase hex joined by "-", without fe0f (as in data/emoji-test.txt minus fe0f).

The face kit used here is extended in _smileys_kit.py; costume faces, cats and monkeys are in _smileys_more.py,
hearts and emotion symbols in _smileys_hearts.py.
"""

import math

from kit import *  # noqa: F401,F403
from sets._smileys_kit import *  # noqa: F401,F403
from sets._smileys_hands import *  # noqa: F401,F403
from sets import _smileys_more, _smileys_hearts


def party_hat():
    """A short striped cone hat sitting on the top left of the head, well tilted, with a pom-pom."""
    H = 36                                       # height of the cone (short, so it stays inside the picture)
    def cone(t0, t1, half=20, height=H):
        # the band of the cone between heights t0 and t1 (0 = brim, 1 = tip)
        w0, w1 = half * (1 - t0), half * (1 - t1)
        y0, y1 = -height * t0, -height * t1
        return f'M{num(-w0)} {num(y0)}L{num(w0)} {num(y0)}L{num(w1)} {num(y1)}L{num(-w1)} {num(y1)}Z'
    parts = [path(cone(0, 1), '#5a3bc4', transform='translate(2.5 2.5)'),           # shade
             path(cone(0, 1), '#7b55e0'),
             path(cone(.22, .4), '#ffd84d'), path(cone(.6, .76), '#ffd84d'),
             ellipse(0, 0, 22, 5.5, '#e8527e'), ellipse(0, -1.5, 21, 4.2, '#ff6f9a'),   # brim
             circle(1.5, -H + 1.5, 7, '#e8527e'), circle(0, -H, 6.5, '#ff6f9a'), circle(-2.2, -H - 2.5, 2.2, WHITE, .6),
             ellipse(-7, -15, 2.4, 7, WHITE, .4, 22)]                                 # shine
    return [f'<g transform="translate(40 36) rotate(-34) scale(.86)">' + ''.join(parts) + '</g>']


def party_blower():
    """The party horn in the mouth, unrolled to the right with a curl at its end."""
    stripes = ''.join(rect(x, 81, 5, 12, 2, '#ffd84d') for x in (84, 96))
    return [ellipse(64, 87, 7, 6, MOUTH),                                             # puckered lips
            f'<g transform="rotate(14 66 87)">'
            + rect(70, 82, 40, 13, 6.5, '#e8527e') + rect(68, 80, 40, 12, 6, '#ff6f9a') + stripes
            + band(106, 96, 9, 7, 250, 520, '#ff6f9a') + rect(56, 82, 15, 10, 4, '#3f9ad8') + rect(55, 81, 14, 8, 4, '#4fb3f0')
            + '</g>']


def party_confetti():
    return [rect(8, 88, 6, 14, 3, '#4fb3f0', rotate=(-30, 11, 95)), rect(108, 30, 6, 14, 3, '#5cb34a', rotate=(25, 111, 37)),
            circle(14, 72, 4, '#ffd84d'), circle(118, 58, 4, '#ff6f9a'), circle(100, 14, 3.5, '#4fb3f0'),
            rect(28, 112, 5, 12, 2.5, '#ff6f9a', rotate=(40, 30, 118))]


# ---------------------------------------------------------------- props

def halo():
    return [ring(65.5, 13.5, 40, 10, 6.5, '#3f9ad8'), ring(64, 12, 40, 10, 6.5, '#8fdcff'), ellipse(40, 8, 7, 2, WHITE, .7, -8)]


def hearts_around():
    out = []
    for x, y, s, a in ((16, 34, 12, -18), (112, 30, 10, 16), (110, 100, 12, 14)):
        out += [heart(x + 1.5, y + 2, s, HEART[1], rotate=a), heart(x, y, s, HEART[0], rotate=a),
                ellipse(x - s * .35, y - s * .4, s * .25, s * .14, WHITE, .6, -35)]
    return out


def kiss_heart():
    return [heart(101.5, 95, 12, HEART[1], rotate=15), heart(100, 93, 12, HEART[0], rotate=15), ellipse(96, 89, 3, 1.8, WHITE, .6, -30)]


def drool():
    return [drop(85, 98, 7, TEAR_SHADE), drop(84, 96, 7, TEAR), ellipse(82.5, 97, 1.3, 2, WHITE, .7)]


def snot_bubble():
    return [circle(82, 80, 11, TEAR, .45), circle(85, 83, 8, TEAR_SHADE, .25), ellipse(78, 75, 3.5, 2, WHITE, .8, -35)]


def zzz():
    return [zee(86, 4, 18, '#4a7fd8'), zee(84, 4 - 1.5, 18, '#7fb4ff'), zee(108, 20, 12, '#4a7fd8'), zee(107, 19, 12, '#7fb4ff')]


def cowboy_hat():
    brown, dark, band_ = '#b8733a', '#8a4f22', '#5a3216'
    return [path('M2 36Q8 46 64 46Q120 46 126 36Q126 26 112 28Q64 34 16 28Q2 26 2 36Z', dark),
            path('M30 32C28 10 38 2 50 6Q64 12 78 6C90 2 100 10 98 32Q64 40 30 32Z', dark),
            path('M28 30C26 8 36 0 48 4Q62 10 76 4C88 0 98 8 96 30Q62 38 28 30Z', brown),
            path('M29 23Q62 31 97 23L96 31Q62 38 28 31Z', band_),
            path('M0 33Q6 42 62 42Q118 42 124 33Q122 27 110 28Q62 34 14 28Q2 27 0 33Z', brown),
            ellipse(42, 12, 6, 3, WHITE, .4, -40)]


def nerd_glasses(y=56):
    frame = '#2b2f3a'
    out = []
    for x in (42, 86):
        out += [circle(x, y, 18, WHITE, .35), ring(x, y, 18, 18, 5, frame)]
    out += [rect(58, y - 4, 12, 5, 2.5, frame), rect(10, y - 6, 16, 5, 2.5, frame), rect(102, y - 6, 16, 5, 2.5, frame)]
    return out


def buck_teeth(y=80):
    return [band(64, y - 18, 22, 6.5, 38, 142, INK), rect(55.5, y + 1, 8, 11, 3, '#d7c9bd'), rect(64.5, y + 1, 8, 11, 3, '#d7c9bd'),
            rect(55, y, 8, 10.5, 3, WHITE), rect(64, y, 8, 10.5, 3, WHITE)]


def monocle(y=54):
    gold = ('#ffcf4a', '#c98a10')
    return [circle(85, y + 1, 17, '#bfe6ff', .35), ring(86.5, y + 1.5, 17, 17, 4.5, gold[1]), ring(85, y, 17, 17, 4.5, gold[0]),
            rect(98, y + 12, 3.5, 54, 1.75, gold[1], rotate=(-12, 99.75, y + 12)), ellipse(78, y - 7, 5, 2.5, WHITE, .7, -35)]


def disguise():
    frame, hair = '#2b2f3a', '#3b2a1e'
    out = []
    for x in (42, 86):
        out += [ring(x, 54, 15, 14, 4.5, frame)]
    out += [rect(55, 50, 18, 5, 2.5, frame), band(42, 48, 18, 7, 220, 320, hair), band(86, 48, 18, 7, 220, 320, hair)]
    out += [ellipse(66, 74, 13, 15, '#d4733f'), ellipse(64, 72, 13, 15, '#f2955e'), ellipse(59, 66, 4, 3, WHITE, .5, -30)]
    out += [path('M64 84C56 82 44 82 34 92C42 98 54 96 64 90C74 96 86 98 94 92C84 82 72 82 64 84Z', hair)]
    out += [band(64, 86, 16, 6, 40, 140, INK)]
    return out


def mask():
    m, sh, fold = '#f4f7fb', '#c3ccd9', '#d9e0ea'
    return [rect(4, 70, 26, 4, 2, sh, rotate=(-22, 30, 72)), rect(98, 70, 26, 4, 2, sh, rotate=(22, 98, 72)),
            path('M24 70Q64 60 104 70Q106 96 92 106Q64 116 36 106Q22 96 24 70Z', sh, transform='translate(2 2.5)'),
            path('M24 70Q64 60 104 70Q106 96 92 106Q64 116 36 106Q22 96 24 70Z', m),
            rect(34, 80, 60, 4, 2, fold), rect(36, 92, 56, 4, 2, fold), ellipse(40, 74, 7, 2.5, WHITE, .8, -10)]


def thermometer():
    return [rect(64, 84, 52, 9, 4.5, '#aeb8c6', rotate=(-28, 64, 88)), rect(64, 82, 52, 9, 4.5, '#eef3f8', rotate=(-28, 64, 86)),
            rect(70, 84.5, 30, 4, 2, '#f2445f', rotate=(-28, 70, 86.5)), circle(66, 88, 7.5, '#c72a43'), circle(65, 86.5, 7, '#f2445f'),
            circle(63, 84.5, 2, WHITE, .7)]


def bandage():
    b, sh, tape = '#f4f7fb', '#c3ccd9', '#f2c79a'
    d = 'M10 44Q60 14 116 30L118 42Q62 28 12 58Z'
    return [path(d, sh, transform='translate(2 3)'), path(d, b), path('M14 47Q60 20 115 34', b),
            rect(78, 18, 14, 18, 3, tape, rotate=(14, 85, 27)), rect(80, 21, 10, 3, 1.5, '#d9a774', rotate=(14, 85, 22)),
            rect(80, 27, 10, 3, 1.5, '#d9a774', rotate=(14, 85, 28)), ellipse(30, 40, 9, 2.5, WHITE, .8, -28)]


def vomit():
    green, dark = '#7ccf45', '#4f9b26'
    d = 'M50 84Q64 80 78 84L84 108Q88 120 96 126L32 126Q40 120 44 108Z'
    return [ellipse(64, 86, 15, 7, MOUTH), path(d, dark, transform='translate(2 1)'), path(d, green),
            circle(46, 110, 4, dark), circle(78, 114, 5, '#a7e36f'), ellipse(58, 98, 3, 8, WHITE, .4)]


def icicles():
    y, a = 26, math.sqrt(53.5 ** 2 - 34.5 ** 2)
    d = (f'M{num(61 - a)} {y}A53.5 53.5 0 0 1 {num(61 + a)} {y}L96 {y}L92 38L86 {y}L78 {y}L74 42L69 {y}L58 {y}L54 38L50 {y}'
         f'L40 {y}L36 36L32 {y}Z')
    return [path(d, '#e8f7ff', .95)]


def explosion():
    orange, yellow, smoke, smoke2 = '#ff8a2a', '#ffd23a', '#c9ced8', '#9aa2b1'
    out = [circle(x + 2, y + 2.5, r, smoke2) for x, y, r in ((32, 20, 16), (64, 12, 20), (96, 20, 16), (48, 30, 14), (80, 30, 14))]
    out += [circle(x, y, r, smoke) for x, y, r in ((32, 20, 16), (64, 12, 20), (96, 20, 16), (48, 30, 14), (80, 30, 14))]
    out += [path(rounded_polygon(star_points(64, 34, 30, 15, 9, -80), 3), orange),
            path(rounded_polygon(star_points(64, 34, 18, 9, 9, -80), 2), yellow), ellipse(54, 6, 7, 3, WHITE, .5, -25)]
    return out


def exploded_face():
    y, a = 40, math.sqrt(53.5 ** 2 - 20.5 ** 2)
    zig = 'L101 34L92 43L82 33L72 42L62 32L52 42L42 33L31 42L21 35Z'
    d = f'M{num(61 - a)} {y}A53.5 53.5 0 1 0 {num(61 + a)} {y}' + zig
    return [path(d, FACE[1], transform='translate(3 3.5)'), path(d, FACE[0]), ellipse(26, 66, 5, 9, WHITE, .4, 10)]


def cracks():
    c = '#9a5a10'
    return (polyline([(22, 22), (34, 34), (28, 44), (40, 52)], 4, c) + polyline([(34, 34), (44, 30)], 3.5, c)
            + polyline([(110, 78), (98, 82), (102, 94), (92, 100)], 4, c) + polyline([(64, 8), (60, 20), (68, 26)], 3.5, c))


def symbol_bar():
    bar, w = '#2b2f3a', WHITE
    return [rect(32, 76, 64, 26, 11, '#1a1d24', ), rect(30, 74, 64, 26, 11, bar),
            path(rounded_polygon(star_points(44, 87, 8, 3.5), 1), '#ffd23a'),
            rect(55, 80, 3, 15, 1.5, w, rotate=(12, 56.5, 87)), rect(61, 80, 3, 15, 1.5, w, rotate=(12, 62.5, 87)),
            rect(52, 83, 14, 3, 1.5, w), rect(52, 89, 14, 3, 1.5, w),
            ring(76, 87, 6, 6, 3, '#ff6f7f'), rect(85, 79, 4, 11, 2, w), circle(87, 94, 2.2, w)]


def shrink(parts, k=.86):
    o = 64 * (1 - k)
    return [g(parts, f'matrix({num(k)} 0 0 {num(k)} {num(o)} {num(o)})')]


def melting():
    d = ('M8 70A56 56 0 0 1 120 70C120 86 112 92 112 100C112 108 124 108 124 116C124 122 116 123 64 123'
         'C14 123 4 122 4 116C4 110 16 110 16 102C16 92 8 88 8 70Z')
    return [path(d, FACE[1]), path(d, FACE[0], transform='translate(-3 -3) scale(1.02 1.0)'),
            path('M90 112Q94 104 98 112Q98 118 94 118Q90 118 90 112Z', FACE[1]),
            gloss(40, 34, 18, 9, -32, .55), circle(22, 56, 4, WHITE, .4)]


def dotted_face():
    out = [circle(61, 60.5, 53.5, FACE[0], .3)]
    for i in range(18):
        a = i * 20
        x, y = polar(64, 64, 54, a)
        out.append(rect(x - 3, y - 7, 6, 14, 3, FACE[1], rotate=(a, x, y)))
    out += [ellipse(44, 54, 7, 9.5, INK, .4), ellipse(84, 54, 7, 9.5, INK, .4)]
    out += [rect(x, 84.75, 8, 6.5, 3.25, INK, .4) for x in (46, 60, 74)]
    return out


def distorted():
    """A face seen in a wavy mirror: the outline and the features shift sideways in waves."""
    wave = lambda y: 7 * math.sin((y - 8) / 13)
    pts = []
    for a in range(0, 360, 15):
        x, y = polar(61, 60.5, 53.5, a)
        pts.append((x + wave(y), y))
    out = [path(blob(pts), FACE[1], transform='translate(3.5 3.5)'), path(blob(pts), FACE[0]),
           gloss(40 + wave(30), 30, 17, 9, -32, .55)]
    out += [ellipse(44 + wave(50), 50, 8, 11, INK), circle(47 + wave(50), 45, 3.2, WHITE),
            ellipse(84 + wave(58), 58, 6, 8, INK), circle(86 + wave(58), 55, 2.4, WHITE)]
    out += polyline([(40 + wave(88), 88), (52 + wave(84), 84), (64 + wave(90), 90), (76 + wave(96), 96), (88 + wave(92), 92)], 6.5, INK)
    return out


# ---------------------------------------------------------------- faces with hands (the hands of the hands set)

def hugging():
    """🤗 two open hands held up at the bottom corners, palms to us, thumbs towards the face."""
    h = palm_hand(a={'i': -16, 'm': -4, 'r': 8, 'l': 21}, thumb='out')
    return (face() + eyes_happy(52) + mouth_smile(62, 22) + blush()
            + put(h, 26, 99, .5, -20, True) + put(h, 102, 99, .5, 20))


def hand_over_mouth():
    """🤭 the back of a hand over the mouth, fingers to the left, the wrist off at the bottom right."""
    h = covering()
    return face() + eyes_happy(52) + blush() + put(h, 94, 98, .5, -70)


def open_hand_over_mouth():
    """🫢 wide eyes, a hand held upright over the mouth (its back to us)."""
    h = covering()
    return face() + brows_raised(24) + eyes(50, 7.5, 11) + put(h, 70, 100, .48, -14)


def peeking():
    """🫣 two hands over the face: the left one hides the left eye, the right one has the fingers apart and the
    right eye peeks between them."""
    left = covering()
    right = palm_hand(a={'i': -38, 'm': 8, 'r': 15, 'l': 24}, thumb='tuck', view='back')
    k, rot = .5, 6
    gx, gy = -23, -53                               # the gap between index and middle (hand coordinates)
    M = mat(0, 0, k, rot)
    dx, dy = at(M, gx, gy)
    return (face() + eyes(50, 7, 9.5, xs=(84,)) + put(right, 84 - dx, 52 - dy, k, rot)
            + put(left, 34, 78, k, 2, True))


def shushing():
    """🤫 the index finger upright in front of the pursed lips."""
    h = palm_hand('i', a={'i': 0}, thumb='across')
    k = .5
    tip = BASES['i']
    return (face() + brows_raised(26) + eyes(52) + [ellipse(64, 88, 10, 8, MOUTH)]
            + put(h, 64 - tip[0] * k, 70 + 60 * k, k, 0))


def thinking():
    """🤔 the hand under the chin: the index lies up along the chin, the thumb under it."""
    h = palm_hand('i', a={'i': 4}, thumb='wide')
    return (face() + brow_raised_one(26) + eyes(52) + [rect(58, 74.75, 28, 6.5, 3.25, INK, rotate=(-10, 72, 78))]
            + put(h, 40, 106, .42, 16, True))


def saluting():
    """🫡 the hand flat at the brow, fingers together, the arm going off to the right."""
    h = palm_hand(a={'i': -3, 'm': 0, 'r': 3, 'l': 7}, thumb='side')
    return face() + eyes(62) + mouth_flat(92, 30) + put(h, 100, 44, .46, -60)


def yawning():
    """🥱 the back of a hand covering the side of the yawning mouth."""
    h = covering()
    return face() + brows_sad(30) + eyes_closed(52) + mouth_yawn(90) + put(h, 104, 102, .45, -76)


def screaming():
    """😱 both hands pressed on the cheeks (their backs to us), fingers up."""
    h = covering()
    return (face_base(FACE, FEAR) + eyes_wide(46, 11, 0, 4.5) + mouth_scream(86, 12, 18)
            + put(h, 20, 102, .44, 12, True) + put(h, 108, 102, .44, -12))


def sneeze_tissue():
    """A white paper tissue pressed over the nose and mouth: a soft sheet with a wavy bottom and two creases."""
    t, sh, fold = '#f7f9fc', '#b4bfcf', '#d9e0ea'
    d = ('M34 74Q62 64 94 70Q100 86 98 104Q88 112 78 106Q68 114 58 107Q46 114 38 105Q30 90 34 74Z')
    return [path(d, sh, transform='translate(3 3.5)'), path(d, t),
            path('M52 72Q50 88 54 108L58 107Q55 88 57 71Z', fold), path('M74 69Q76 86 74 106L78 106Q80 86 79 69Z', fold),
            ellipse(46, 78, 7, 2.6, WHITE, .95, -12)]


def sneeze_spray():
    """Little drops and puff lines bursting out of the tissue to the left."""
    out = []
    for (x0, y0, x1, y1) in ((26, 70, 14, 62), (24, 88, 9, 88), (28, 106, 16, 114)):
        out.append(segment((x0, y0), (x1, y1), 5, '#7cc3f2'))
    for x, y, r in ((8, 74, 3.4), (12, 102, 3.2), (5, 95, 2.4), (22, 56, 2.6)):
        out += [circle(x + .8, y + 1, r, TEAR_SHADE), circle(x, y, r, TEAR)]
    return out


def sneezing():
    """🤧 eyes squeezed shut, a tissue held to the nose by a hand, the sneeze bursting out."""
    h = covering()
    return (face() + brows_sad(26) + eyes_laugh(48) + sneeze_tissue()
            + put(h, 106, 101, .42, -74) + sneeze_spray())


FACES = {
    # --- smiling
    '1f600': lambda: face() + eyes_open() + mouth_grin(),
    '1f603': lambda: face() + eyes(50, 8, 12.5) + mouth_grin(),
    '1f604': lambda: face() + eyes_happy(56) + mouth_grin(),
    '1f601': lambda: face() + eyes_happy(56) + mouth_teeth(88, 62, 24),
    '1f606': lambda: face() + eyes_laugh() + mouth_grin(70, 104, 32),
    '1f605': lambda: face() + eyes_happy(56) + mouth_grin() + sweat(102, 30, 12, 15),
    '1f923': lambda: face() + rotated(eyes_laugh(50) + mouth_grin(68, 102, 32) + tear(16, 62, 10, -30) + tear(112, 62, 10, 30), -24),
    '1f602': lambda: face() + eyes_happy(54) + mouth_grin(70, 104, 33) + tear(16, 66, 11, -30) + tear(112, 66, 11, 30),
    '1f642': lambda: face() + eyes_open() + mouth_small_smile(),
    '1f643': lambda: face() + rotated(eyes_open() + mouth_small_smile(), 180, 62, 62),
    '1fae0': lambda: melting() + eyes(62, 7, 9) + [band(64, 74, 22, 6.5, 38, 142, INK)],
    '1faeb': lambda: face() + cracks() + brows_worried(30) + eyes(56, 7, 9) + mouth_wavy(90, 40, 4, 4),
    '1f609': lambda: face() + eyes_wink() + mouth_smile(),
    '1f60a': lambda: face() + eyes_happy() + mouth_smile() + blush(),
    '1f607': lambda: face() + eyes_happy(58) + mouth_smile(70, 24) + halo(),
    # --- affection
    '1f970': lambda: face() + eyes_happy(56) + mouth_smile(70, 24) + blush() + hearts_around(),
    '1f60d': lambda: face() + eyes_heart() + mouth_grin(76, 102, 26, tongue=False),
    '1f929': lambda: face() + eyes_star() + mouth_grin(76, 104, 28),
    '1f618': lambda: face() + eyes_wink() + mouth_kiss() + kiss_heart(),
    '1f617': lambda: face() + eyes_open() + mouth_kiss(),
    '263a': lambda: face() + eyes_happy(58) + [band(64, 64, 32, 6, 40, 140, INK)] + [ellipse(28, 76, 11, 7, BLUSH, .6), ellipse(100, 76, 11, 7, BLUSH, .6)],
    '1f61a': lambda: face() + eyes_closed(56) + mouth_kiss() + blush(),
    '1f619': lambda: face() + eyes_happy(56) + mouth_kiss(),
    '1f972': lambda: face() + eyes_happy(56) + mouth_small_smile(66, 22) + tear(30, 76, 9),
    # --- tongue
    '1f60b': lambda: face() + eyes_happy(56) + mouth_tongue(82, 12) + blush(),
    '1f61b': lambda: face() + eyes_open() + mouth_tongue(82, 0),
    '1f61c': lambda: face() + eyes_wink() + mouth_tongue(82, 6),
    '1f92a': lambda: face() + eyes_uneven(52) + rotated(mouth_open_tongue(76, 24, 24), -12),
    '1f61d': lambda: face() + eyes_laugh() + mouth_open_tongue(74, 26, 28),
    '1f911': lambda: face() + eyes_dollar() + mouth_open_tongue(74, 24, 26, ('#4cc46e', '#24873f')),
    # --- hands
    '1f917': hugging,
    '1f92d': hand_over_mouth,
    '1fae2': open_hand_over_mouth,
    '1fae3': peeking,
    '1f92b': shushing,
    '1f914': thinking,
    '1fae1': saluting,
    # --- neutral / skeptical
    '1f910': lambda: face() + eyes(54) + [rect(28, 80, 72, 12, 6, '#8a95a8'), rect(28, 79, 72, 10, 5, '#c9d1dd')]
             + [rect(32 + i * 8, 81, 5, 6, 1.5, '#8a95a8') for i in range(8)] + [rect(92, 76, 14, 18, 4, '#8a95a8'), rect(94, 78, 10, 14, 3, '#dfe6ee')],
    '1f928': lambda: face() + brow_raised_one(28) + eyes(56) + mouth_flat(88, 30),
    '1f610': lambda: face() + eyes(54) + mouth_flat(88, 36),
    '1f611': lambda: face() + eyes_line(56) + mouth_flat(88, 36),
    '1f636': lambda: face() + eyes(56),
    '1fae5': dotted_face,
    '1f636-200d-1f32b': lambda: face() + eyes(48) + puff(30, 84, 1.25) + puff(96, 90, 1.35) + puff(62, 104, 1.2),
    '1f60f': lambda: face() + eyes_side(56, 1) + mouth_smirk(),
    '1f612': lambda: face() + eyes_side(56, 1) + rotated(mouth_small_frown(104, 20), 8),
    '1f644': lambda: face() + eyes_roll() + mouth_diagonal(88, 28, -6),
    '1f62c': lambda: face() + eyes(52) + mouth_teeth(86, 64, 26, grid=True),
    '1f62e-200d-1f4a8': lambda: face() + eyes_closed(56) + [ellipse(68, 86, 7, 8, MOUTH)] + puff(100, 96, 1.05, circles=[(-10, 0, 8), (2, -4, 10), (14, 0, 9), (4, 6, 8)]),
    '1f925': lambda: face() + eyes(52) + mouth_smirk(92)
             + [rect(62, 68, 62, 17, 8.5, FACE[1]), rect(60, 65, 62, 16, 8, '#ffd458'), ellipse(108, 69, 6, 2.4, WHITE, .6)],
    '1fae8': lambda: shrink(face() + eyes_wide(52, 10, 0, 5) + mouth_teeth(88, 40, 18, grid=True)) + motion_arcs('h'),
    '1f642-200d-2194': lambda: shrink(face() + eyes_open() + mouth_small_smile()) + motion_arcs('h'),
    '1f642-200d-2195': lambda: shrink(face() + eyes_open() + mouth_small_smile()) + motion_arcs('v'),
    # --- sleepy
    '1f60c': lambda: face() + eyes_closed(58) + mouth_small_smile(68, 22) + blush(),
    '1f614': lambda: face() + brows_sad(36) + eyes_closed(62) + mouth_small_frown(106, 16),
    '1f62a': lambda: face() + eyes_closed(58) + mouth_flat(94, 22) + snot_bubble(),
    '1f924': lambda: face() + eyes_closed(56) + mouth_smile(66, 24) + drool(),
    '1f634': lambda: face() + eyes_closed(58) + [ellipse(64, 90, 8, 9, MOUTH)] + zzz(),
    '1fae9': lambda: face() + eyes_tired(58) + mouth_wavy(92, 32, 4, 3),
    # --- unwell
    '1f637': lambda: face() + brows_sad(32) + eyes(54) + mask(),
    '1f912': lambda: face() + brows_sad(32) + eyes(56) + thermometer(),
    '1f915': lambda: face() + eyes(62, 7, 9) + mouth_small_frown(110, 16) + bandage(),
    '1f922': lambda: face(GREEN_FACE) + eyes_sad_closed(56) + mouth_wavy(90, 44, 4, 4) + [ellipse(28, 80, 9, 5, '#5f9a2a', .45), ellipse(100, 80, 9, 5, '#5f9a2a', .45)],
    '1f92e': lambda: face(GREEN_FACE) + eyes_laugh(50) + vomit(),
    '1f927': sneezing,
    '1f975': lambda: face(HOT_FACE) + eyes(52) + mouth_open_tongue(74, 22, 22) + sweat(16, 40, 10, -15) + sweat(110, 38, 10, 15),
    '1f976': lambda: face(BLUE_FACE) + icicles() + [gloss(40, 30, 19, 10, -32, .55)] + eyes(56) + mouth_teeth(88, 54, 20, grid=True),
    '1f974': lambda: face() + eyes_uneven(52) + rotated(mouth_wavy(90, 40, 4, 4), -8) + blush(),
    '1f635': lambda: face() + eyes_x() + mouth_o(90),
    '1f635-200d-1f4ab': lambda: face() + eyes_spiral() + mouth_wavy(90, 36, 4, 3),
    '1f92f': lambda: exploded_face() + eyes_wide(66, 9.5, 0, 4.5) + mouth_o(96) + explosion(),
    # --- hats, glasses
    '1f920': lambda: face() + eyes(64, 7, 9) + mouth_grin(78, 104, 26) + cowboy_hat(),
    '1f978': lambda: face() + disguise(),
    '1f913': lambda: face() + eyes(56, 6, 8) + nerd_glasses() + buck_teeth(),
    '1f9d0': lambda: face() + brow_raised_one(26) + eyes(54) + mouth_flat(90, 28) + monocle(),
    '1f60e': lambda: face() + sunglasses() + mouth_smile(72, 22),
    # --- concerned
    '1f615': lambda: face() + eyes(54) + rotated(mouth_small_frown(106, 20), -14, 64, 92),
    '1fae4': lambda: face() + eyes(54) + mouth_diagonal(88, 36, -14),
    '1f61f': lambda: face() + brows_worried(30) + eyes(56) + mouth_frown(106, 22),
    '1f641': lambda: face() + eyes(54) + mouth_small_frown(104, 18),
    '2639': lambda: face() + eyes(54) + mouth_frown(108, 28),
    '1f62e': lambda: face() + eyes_open(52, 10) + mouth_o(),
    '1f62f': lambda: face() + brows_raised(26) + eyes(54) + [ellipse(64, 88, 7, 8, MOUTH)],
    '1f632': lambda: face() + brows_raised(24) + eyes_wide(52, 11, 0, 5) + mouth_scream(92, 11, 14),
    '1f633': lambda: face() + eyes_wide(52, 12, 0, 5) + mouth_flat(92, 20) + [ellipse(26, 76, 12, 7, BLUSH, .7), ellipse(102, 76, 12, 7, BLUSH, .7)],
    '1faea': distorted,
    '1f97a': lambda: face() + brows_worried(28) + eyes_big_glossy(56) + mouth_small_frown(104, 12),
    '1f979': lambda: face() + brows_worried(28) + eyes_watery(54) + [band(64, 70, 18, 6, 45, 135, INK)],
    '1f626': lambda: face() + eyes(54) + mouth_open_frown(84),
    '1f627': lambda: face() + brows_worried(30) + eyes(56) + mouth_open_frown(84, 22, 22),
    '1f628': lambda: face_base(FACE, FEAR) + brows_worried(30) + eyes(58) + mouth_open_frown(86),
    '1f630': lambda: face_base(FACE, FEAR) + brows_worried(30) + eyes(58) + mouth_open_frown(86) + sweat(102, 46, 11, 15),
    '1f625': lambda: face() + brows_worried(30) + eyes(56) + mouth_small_frown(106, 18) + sweat(100, 30, 11, 15),
    '1f622': lambda: face() + brows_sad() + eyes_open(58, 9) + mouth_frown() + tear(34, 82, 8),
    '1f62d': lambda: face() + eyes_happy(54) + tear_stream(58, 50) + mouth_wail(72, 22, 28),
    '1f631': screaming,
    '1f616': lambda: face() + eyes_laugh() + mouth_wavy(92, 44, 6, 4),
    '1f623': lambda: face() + eyes_laugh() + mouth_frown(108, 20),
    '1f61e': lambda: face() + brows_sad(34) + eyes_sad_closed(58) + mouth_frown(108, 22),
    '1f613': lambda: face() + brows_sad(34) + eyes_closed(60) + mouth_frown(108, 22) + sweat(100, 28, 11, 15),
    '1f629': lambda: face() + brows_sad(32) + eyes_sad_closed(54) + mouth_wail(74, 22, 28),
    '1f62b': lambda: face() + brows_sad(28) + eyes_laugh(52) + mouth_wail(74, 22, 28),
    '1f971': yawning,
    # --- negative
    '1f624': lambda: face() + brows_angry(36) + eyes(58, 7, 8) + mouth_frown(108, 20)
             + puff(22, 100, .8, circles=[(-6, 0, 8), (6, -2, 9), (2, 6, 7)]) + puff(106, 100, .8, circles=[(-6, -2, 9), (6, 0, 8), (-2, 6, 7)]),
    '1f621': lambda: face(ANGRY) + brows_angry() + eyes_open(58, 8) + mouth_frown(108, 22),
    '1f620': lambda: face() + brows_angry() + eyes_open(58, 8) + mouth_frown(108, 22),
    '1f92c': lambda: face(RED_FACE) + brows_angry(32) + eyes_open(52, 8) + symbol_bar(),
    '1f973': lambda: face() + eyes_happy(56) + blush() + party_blower() + party_confetti() + party_hat(),
}


def drawings():
    out = {}
    for name, draw in FACES.items():
        out[name] = draw()
    out.update(_smileys_more.drawings())
    out.update(_smileys_hearts.drawings())
    return out
