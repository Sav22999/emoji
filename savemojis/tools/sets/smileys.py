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
    """🤤 a stream of drool from the right corner of the mouth (drawn before the mouth, so it comes out from under
    it), running down to a round drop."""
    d = 'M83 74C83.5 84 83 92 82 97C79 101 79.5 110.5 87.5 110.5C95.5 110.5 96 101 92 97C89.5 92 88.5 84 88.5 74Z'
    return [path(d, TEAR_SHADE, transform='translate(1.4 1.8)'), path(d, TEAR),
            rect(84.2, 82, 1.8, 12, .9, WHITE, .55), ellipse(84.5, 102, 1.8, 3, WHITE, .75, 15)]


def snot_bubble():
    """😪 a big drop hanging under the right eye."""
    return tear(86, 80, 12)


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
    """A glass thermometer held in the corner of the mouth, sticking out up to the right, the red line high."""
    rot = (-30, 66, 92)
    return [rect(66, 89, 50, 10, 5, '#aeb8c6', rotate=rot), rect(65, 87.5, 50, 10, 5, '#eef3f8', rotate=rot),
            rect(68, 90.5, 36, 4, 2, '#f2445f', rotate=rot)] + [
            rect(80 + 7 * i, 85, 1.6, 3.4, .8, '#9aa6b6', rotate=rot) for i in range(5)]


def bandage():
    """A gauze strip wound diagonally across the forehead, the skin showing above and below it: its ends follow the
    round of the head, a turn of the wrap shows as a soft line, a spot of blood and a strip of tape."""
    import math
    gz, gz_sh, line_c, tape = '#f6f8fb', '#c3ccd9', '#dde3ec', '#f2c79a'
    P = lambda deg, r=58: f'{num(64 + r * math.cos(math.radians(deg)))} {num(64 - r * math.sin(math.radians(deg)))}'
    strip = f'M{P(176)}Q54 58 {P(36)}A58 58 0 0 0 {P(72)}Q46 22 {P(142)}A58 58 0 0 0 {P(176)}Z'
    low = f'M{P(176)}Q54 58 {P(36)}L{P(40)}Q52 52 {P(172)}Z'
    return [path(strip, gz), path(low, gz_sh), path('M10 52Q52 34 100 26L101 29Q54 37 11 55Z', line_c),
            ellipse(36, 46, 6, 4.5, '#e8505a', .55, -24), ellipse(35, 45, 3.2, 2.4, '#d63845', .5, -24),
            rect(80, 13, 13, 22, 3, tape, rotate=(-36, 86, 24)), rect(81.5, 19, 10, 2.6, 1.3, '#d9a774', rotate=(-36, 86, 20)),
            rect(81.5, 25, 10, 2.6, 1.3, '#d9a774', rotate=(-36, 86, 26)), gloss(28, 36, 8, 3, -34, .8)]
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


def crack_shape(spine, w0, w1=.4):
    """A crack along a jagged spine: sharp corners, widest where it starts (at the edge of the face), tapering to a
    point. Each corner is pushed out along the bisector of its two segments (a mitre), so the sides stay parallel."""
    n = len(spine)
    left, right = [], []
    for i, (x, y) in enumerate(spine[:-1]):
        w = (w0 + (w1 - w0) * i / (n - 1)) / 2
        dirs = []
        for a, b in ((spine[max(i - 1, 0)], spine[i]), (spine[i], spine[i + 1])):
            L = math.hypot(b[0] - a[0], b[1] - a[1]) or 1
            dirs.append(((b[0] - a[0]) / L, (b[1] - a[1]) / L))
        if i == 0:
            dirs[0] = dirs[1]
        nx, ny = -(dirs[0][1] + dirs[1][1]), dirs[0][0] + dirs[1][0]
        L = math.hypot(nx, ny) or 1
        cos = max(.7, (nx * -dirs[1][1] + ny * dirs[1][0]) / L)
        nx, ny = nx / L * w / cos, ny / L * w / cos
        left.append((x + nx, y + ny))
        right.append((x - nx, y - ny))
    pts = left + [spine[-1]] + right[::-1]
    return 'M' + 'L'.join(f'{num(x)} {num(y)}' for x, y in pts) + 'Z'


# each crack starts on the rim of the face and runs inwards: (spine, width at the rim, [branches (spine, width)])
CRACKS = (
    ([(64, 7.5), (58.5, 15), (66, 21), (60, 28.5), (64, 35)], 5.2, [([(58.5, 15), (51.5, 18.5), (48, 15.5)], 2.6)]),
    ([(119.5, 74), (108.5, 77.5), (112, 86.5), (100.5, 90.5), (103, 99)], 6, [([(108.5, 77.5), (102.5, 71), (104, 65.5)], 2.8),
                                                                       ([(112, 86.5), (117.5, 94)], 2.4)]),
    ([(11, 83.5), (20.5, 86.5), (16.5, 94.5), (26.5, 99), (24.5, 106)], 5, [([(20.5, 86.5), (27, 81.5)], 2.4)]),
)


def cracks():
    """🫫 the face is breaking: dark fissures with a thin light lip under them."""
    dark, lip = '#8a4a0b', '#ffe6a8'
    shapes = []
    for spine, w, branches in CRACKS:
        shapes.append(crack_shape(spine, w))
        shapes += [crack_shape(b, bw) for b, bw in branches]
    d = ''.join(shapes)
    return [path(d, lip, .6, transform='translate(1.1 1.4)'), path(d, dark)]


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


def tilted(parts, deg):
    """A shaking face: turned a little around the centre (the motion arcs around it stay straight)."""
    return [g(parts, f'rotate({num(deg)} 64 64)')]


def melting():
    """🫠 the head, a little lower and leaning to one side, flares out at the bottom into a wide, uneven puddle (a lobe
    running down, a drop on its own); the smiling face tilts with it."""
    d = ('M3 116C3 110 10 108 17 108C23 108 26 105 26 100C26 95 19 89 19 76C19 50 37 32 59 32'
         'C82 31 101 47 102 67C103 77 99 86 102 92C104 97 110 98 115 100C121 102 125 106 124 111'
         'C123 116 116 117 108 117C98 117 92 115 84 117C78 119 76 124 68 124C61 124 60 119 52 119'
         'C40 119 30 121 18 121C9 121 3 120 3 116Z'
         'M96 122.5C96 120.5 99 119.5 102 119.5C106 119.5 107 121.5 105 123.5C103 125.5 96 125.5 96 122.5Z')
    out = [path(d, FACE[1], transform='translate(2.5 2.5)'), path(d, FACE[0]),
           gloss(41, 48, 14, 7.5, -38, .55), circle(27, 64, 3.4, WHITE, .4), ellipse(12, 112, 3.4, 1.8, WHITE, .45, -8)]
    face = [ellipse(45, 0, 6.5, 8.5, INK), circle(47.2, -3.6, 2.6, WHITE, .95),
            ellipse(74, 0, 6.5, 8.5, INK), circle(76.2, -3.6, 2.6, WHITE, .95),
            band(59.5, 9.5, 20, 6.5, 25, 155, INK)]
    return out + [g(face, 'translate(1 69) rotate(-16 60 0)')]


FOG = ('#f5f8fc', '#9eadc4', '#c3cedf')   # base, shade, rim

def cloud(circles, shines, off=(2.6, 3.2), rim=False):
    """One cloud: all its circles share one shade, so they merge into a single soft shape. rim: a thin grey-blue edge
    at the top left, for a cloud lying over another one."""
    out = [circle(x - 1.8, y - 1.8, r, FOG[2]) for x, y, r in circles] if rim else []
    out += [circle(x + off[0], y + off[1], r, FOG[1]) for x, y, r in circles]
    out += [circle(x, y, r, FOG[0]) for x, y, r in circles]
    return out + [ellipse(x, y, rx, rx / 2.1, WHITE, .9, -22) for x, y, rx in shines]

def face_in_clouds():
    """😶‍🌫️ a bank of clouds over the lower face (two rows, the front one with a rim), two small clouds at the top."""
    out = face() + eyes(50)
    out += cloud([(13, 27, 7.5), (22.5, 21, 10), (33, 26.5, 7), (23, 30.5, 6.5)], [(19.5, 17.5, 3.8)])
    out += cloud([(96, 30, 7), (106, 23.5, 9.5), (116, 29.5, 7), (106, 33, 6.5)], [(103, 20, 3.6)])
    back = [(13, 95, 12), (30, 85, 15), (51, 89, 15), (72, 81, 16.5), (94, 87, 15), (113, 95, 11.5), (62, 95, 12), (36, 97, 10), (98, 97, 10)]
    out += cloud(back, [(25, 77, 6), (66, 72, 6.5), (90, 78.5, 5)], off=(3, 3.8))
    front = [(21, 108, 12.5), (43, 109, 14), (67, 106, 15.5), (91, 107, 13.5), (110, 108, 9)]
    out += cloud(front, [(39, 100, 5), (63, 96.5, 5.5)], off=(3, 3.8), rim=True)
    return out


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
    """🫪 a face in a fun-house mirror: the outline and the features bent by one strong S-shaped wave, the top
    pulled one way and the bottom the other; one eye big, one small; a wobbly mouth."""
    wave = lambda y: 11 * math.sin((y - 10) / 17)
    pts = []
    for a in range(0, 360, 12):
        x, y = polar(61, 60.5, 52, a)
        pts.append((x + wave(y), y))
    out = [path(blob(pts), FACE[1], transform='translate(3.5 3.5)'), path(blob(pts), FACE[0]),
           gloss(38 + wave(30), 30, 15, 8, -20, .55)]
    out += [ellipse(43 + wave(50), 50, 9, 12.5, INK, rotate=10), circle(46.5 + wave(50), 44.5, 3.4, WHITE),
            ellipse(84 + wave(60), 60, 5.5, 7, INK, rotate=-12), circle(86 + wave(60), 57, 2.2, WHITE)]
    mp = [(x + wave(y), y) for x, y in ((38, 90), (48, 84), (58, 92), (68, 98), (78, 92), (88, 88))]
    out += polyline(mp, 6.5, INK)
    return out


def steam(side):
    """A puff of steam blown out of the nose, down and to one side: three round clouds growing away from the face."""
    base, shade = '#f5f8fc', '#9eadc4'
    pts = [(49, 83, 5.5), (37, 90, 8), (21, 100, 11.5)]
    if side > 0:
        pts = [(128 - x, y, r) for x, y, r in pts]
    out = [circle(x + 2, y + 2.5, r, shade) for x, y, r in pts] + [circle(x, y, r, base) for x, y, r in pts]
    x, y, r = pts[-1]
    out.append(ellipse(x - r * .35, y - r * .4, r * .4, r * .2, WHITE, .9, -25))
    return out


def huffing():
    """😤 deep frowning brows, narrowed eyes, a tight frown and two big puffs of steam out of the nose."""
    out = face()
    out += [rect(26, 34, 30, 8, 4, INK, rotate=(22, 41, 38)), rect(72, 34, 30, 8, 4, INK, rotate=(-22, 87, 38))]
    for x in (44, 84):
        out += [ellipse(x, 58, 7, 7.5, INK), circle(x + 2.2, 55.5, 2.4, WHITE, .95)]
    out += [path('M34 49L54 54L54 48L34 44Z', FACE[0]), path('M94 49L74 54L74 48L94 44Z', FACE[0])]
    out += [band(64, 116, 17, 6.5, 235, 305, INK)]
    out += [ellipse(57, 78, 2.6, 1.8, INK, .55), ellipse(71, 78, 2.6, 1.8, INK, .55)]
    out += steam(-1) + steam(1)
    return out


def tear_river(x, side):
    """A stream of tears from the outer corner of an eye down the cheek, widening and wavy, to the chin."""
    s = side
    d = (f'M{x - 5 * s} 58C{x - 2 * s} 70 {x - 10 * s} 80 {x - 6 * s} 92C{x - 3 * s} 102 {x - 12 * s} 110 {x - 10 * s} 118'
         f'L{x + 8 * s} 118C{x + 8 * s} 108 {x + 1 * s} 100 {x + 4 * s} 90C{x + 7 * s} 80 {x + 3 * s} 68 {x + 6 * s} 58Z')
    hl = f'M{x - 1 * s} 64C{x + 1 * s} 72 {x - 5 * s} 80 {x - 2 * s} 90'
    return [path(d, TEAR_SHADE, transform='translate(1.5 2)'), path(d, TEAR),
            f'<path d="{hl}" fill="none" stroke="#ffffff" stroke-opacity=".6" stroke-width="3" stroke-linecap="round"/>']


def loudly_crying():
    out = face() + eyes_happy(54)
    out += tear_river(38, 1) + tear_river(90, -1)
    out += mouth_wail(70, 20, 30)
    return out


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
    """A white paper tissue pinched at the nose: the sheet hangs down to the left in a fan of soft points, with the
    creases running from the pinch to each point."""
    t, sh, fold = '#f7f9fc', '#b4bfcf', '#d5dce8'
    d = ('M60 64Q72 60 82 66Q84 74 78 80Q70 92 66 110Q58 108 52 114Q46 106 38 106Q36 98 26 94'
         'Q32 86 40 82Q34 78 32 72Q46 70 60 64Z')
    return [path(d, sh, transform='translate(3 3.5)'), path(d, t),
            path('M66 74Q58 92 56 110L60 109Q61 92 69 76Z', fold), path('M62 74Q50 88 41 104L45 106Q55 90 65 76Z', fold),
            path('M60 72Q48 80 30 92L33 95Q50 84 62 76Z', fold),
            path('M62 64Q72 61 80 66Q78 72 70 72Q64 72 62 64Z', '#e8edf4'),
            ellipse(48, 76, 7, 2.4, WHITE, .95, -20)]
def sneeze_spray():
    """Little drops and puff lines bursting out of the tissue to the left."""
    out = []
    for (x0, y0, x1, y1) in ((24, 82, 12, 76), (22, 102, 8, 104), (34, 116, 26, 124)):
        out.append(segment((x0, y0), (x1, y1), 5, '#7cc3f2'))
    for x, y, r in ((8, 88, 3.4), (16, 114, 3.2), (6, 98, 2.4)):
        out += [circle(x + .8, y + 1, r, TEAR_SHADE), circle(x, y, r, TEAR)]
    return out
def sneezing():
    """🤧 eyes squeezed shut, a crumpled tissue pinched at the nose by a hand, the sneeze bursting out."""
    h = covering()
    return (face() + brows_sad(26) + eyes_laugh(48) + [g(sneeze_tissue(), 'matrix(1.18 0 0 1.18 -12.6 -16.6)')]
            + put(h, 96, 86, .36, -50) + sneeze_spray())


def feverish():
    """🤒 a thermometer in the corner of the mouth, flushed cheeks, a drop of sweat."""
    flush = [ellipse(30, 80, 11, 7, '#ff6f6f', .45), ellipse(96, 80, 11, 7, '#ff6f6f', .45)]
    mouth = [band(58, 104, 14, 5.5, 225, 315, INK)]
    lip = [ellipse(70, 93.5, 5, 4.2, INK)]
    return (face()[:3] + flush + brows_sad(30) + eyes(58, 7, 9) + mouth + thermometer() + lip
            + sweat(108, 44, 9, 20))



def eyes_heavy(y=60, base=HOT_FACE[0]):
    """Tired, heavy eyes: the upper lid comes down over half the eye and droops to the outer corner."""
    out = []
    for x, s in ((44, 1), (84, -1)):
        out += [ellipse(x, y, 7.5, 10, INK), circle(x + 2.2, y + 2, 2.6, WHITE, .9),
                path(f'M{x - 11} {y - 14}H{x + 11}V{y - 4 - 2.5 * s}L{x - 11} {y - 4 + 2.5 * s}Z', base),
                rect(x - 10.5, y - 6.4, 21, 4.4, 2.2, INK, rotate=(-13.4 * s, x, y - 4.2))]
    return out



def mouth_panting(y=84):
    """Open mouth panting in the heat, the tongue hanging out over the lower lip."""
    d = f'M44 {y}Q64 {y - 6} 84 {y}Q84 {y + 22} 64 {y + 22}Q44 {y + 22} 44 {y}Z'
    t = f'M54 {y + 12}Q64 {y + 6} 74 {y + 12}V{y + 26}Q74 {y + 36} 64 {y + 36}Q54 {y + 36} 54 {y + 26}Z'
    return [path(d, MOUTH), path(t, '#c43d55', transform='translate(1 1.5)'), path(t, TONGUE),
            rect(62.8, y + 16, 2.4, 12, 1.2, '#c43d55'), ellipse(58.5, y + 20, 2.2, 4, WHITE, .35)]



def hot():
    """🥵 red-hot: tired heavy eyes, worried brows, panting with the tongue out, big drops of sweat."""
    base, shade = HOT_FACE
    return (face(HOT_FACE) + brows_sad(34) + eyes_heavy(60) + mouth_panting(84)
            + sweat(104, 34, 13, 18) + sweat(18, 52, 9, -15) + [ellipse(30, 82, 9, 5.5, '#e83a2a', .45), ellipse(96, 82, 9, 5.5, '#e83a2a', .45)])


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
    '1fae0': melting,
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
    '1f636-200d-1f32b': face_in_clouds,
    '1f60f': lambda: face() + eyes_side(56, 1) + mouth_smirk(),
    '1f612': lambda: face() + eyes_side(56, 1) + rotated(mouth_small_frown(104, 20), 8),
    '1f644': lambda: face() + eyes_roll() + mouth_diagonal(88, 28, -6),
    '1f62c': lambda: face() + eyes(52) + mouth_teeth(86, 64, 26, grid=True),
    '1f62e-200d-1f4a8': lambda: face() + eyes_closed(56) + [ellipse(68, 86, 7, 8, MOUTH)] + puff(100, 96, 1.05, circles=[(-10, 0, 8), (2, -4, 10), (14, 0, 9), (4, 6, 8)]),
    '1f925': lambda: face() + eyes(52) + mouth_smirk(92)
             + [rect(62, 68, 62, 17, 8.5, FACE[1]), rect(60, 65, 62, 16, 8, '#ffd458'), ellipse(108, 69, 6, 2.4, WHITE, .6)],
    '1fae8': lambda: tilted(shrink(face() + eyes_wide(52, 10, 0, 5) + mouth_teeth(88, 40, 18, grid=True)), -12) + motion_arcs('h'),
    '1f642-200d-2194': lambda: tilted(shrink(face() + eyes_open() + mouth_small_smile()), -10) + motion_arcs('h'),
    '1f642-200d-2195': lambda: tilted(shrink(face() + eyes_open() + mouth_small_smile()), -6) + motion_arcs('v'),
    # --- sleepy
    '1f60c': lambda: face() + eyes_closed(58) + mouth_small_smile(68, 22) + blush(),
    '1f614': lambda: face() + brows_sad(36) + eyes_closed(62) + mouth_small_frown(106, 16),
    '1f62a': lambda: face() + eyes_closed(58) + mouth_flat(94, 22) + snot_bubble(),
    '1f924': lambda: face() + eyes_happy(56) + brows_raised(30) + drool() + mouth_smile(66, 24),
    '1f634': lambda: face() + eyes_closed(58) + [ellipse(64, 90, 8, 9, MOUTH)] + zzz(),
    '1fae9': lambda: face() + eyes_tired(58) + mouth_wavy(92, 32, 4, 3),
    # --- unwell
    '1f637': lambda: face() + brows_sad(32) + eyes(54) + mask(),
    '1f912': feverish,
    '1f915': lambda: face() + bandage() + eyes(66, 7, 9) + mouth_small_frown(104, 16),
    '1f922': lambda: face(GREEN_FACE) + eyes_sad_closed(56) + mouth_wavy(90, 44, 4, 4) + [ellipse(28, 80, 9, 5, '#5f9a2a', .45), ellipse(100, 80, 9, 5, '#5f9a2a', .45)],
    '1f92e': lambda: face(GREEN_FACE) + eyes_laugh(50) + vomit(),
    '1f927': sneezing,
    '1f975': hot,
    '1f976': lambda: face(BLUE_FACE) + icicles() + [gloss(40, 30, 19, 10, -32, .55)] + eyes(56) + mouth_teeth(88, 54, 20, grid=True),
    '1f974': lambda: face() + eyes_uneven(52) + rotated(mouth_wavy(90, 40, 4, 4), -8) + blush(),
    '1f635': lambda: face() + eyes_x() + mouth_o(90),
    '1f635-200d-1f4ab': lambda: face() + eyes_spiral() + mouth_wavy(90, 36, 4, 3),
    '1f92f': lambda: exploded_face() + eyes_wide(66, 9.5, 0, 4.5) + mouth_o(96) + explosion(),
    # --- hats, glasses
    # the head a little smaller and lower, so all of its top is inside the crown of the hat
    '1f920': lambda: [g(shrink(face() + eyes(64, 7, 9) + mouth_grin(78, 104, 26), .84), 'translate(0 12)')] + [g(cowboy_hat(), 'translate(0 6)')],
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
    '1f62d': loudly_crying,
    '1f631': screaming,
    '1f616': lambda: face() + eyes_laugh() + mouth_wavy(92, 44, 6, 4),
    '1f623': lambda: face() + eyes_laugh() + mouth_frown(108, 20),
    '1f61e': lambda: face() + brows_sad(34) + eyes_sad_closed(58) + mouth_frown(108, 22),
    '1f613': lambda: face() + brows_sad(34) + eyes_closed(60) + mouth_frown(108, 22) + sweat(100, 28, 11, 15),
    '1f629': lambda: face() + brows_sad(32) + eyes_sad_closed(54) + mouth_wail(74, 22, 28),
    '1f62b': lambda: face() + brows_sad(28) + eyes_laugh(52) + mouth_wail(74, 22, 28),
    '1f971': yawning,
    # --- negative
    '1f624': huffing,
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
