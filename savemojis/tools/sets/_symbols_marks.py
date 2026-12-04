"""SavEmojis Color — symbols: religion, zodiac, gender, math, punctuation, currency, other symbols."""

import math

from kit import WHITE, circle, ellipse, gloss, path, rect, rounded_polygon, thick
from sets._symbols_pen import *  # noqa: F401,F403
from sets._symbols_signs import densify, polar_pt


def solo(d, colors, off=3, shine=None):
    """A standalone symbol: its shade copy moved down-right, the symbol, a small shine."""
    base, shade = colors
    out = [path(d, shade, transform=f'translate({off} {off})'), path(d, base)]
    if shine:
        x, y, rx, ry, r = shine
        out.append(ellipse(x, y, rx, ry, WHITE, .5, r))
    return out


def glyph_box(items, t, size=64, cx=CX, cy=CY):
    """Strokes of a 10 x 10 glyph scaled to `size` and centred on (cx, cy)."""
    return strokes_d(items, t, cx - size / 2, cy - size / 2, size / 10)


# ---------------------------------------------------------------- religion (purple tiles)

P = PURPLE
PB, PS = P


def worship():
    def draw(c):
        body = strokes_d([('L', 60, 46, 56, 72)], 15) + strokes_d([('L', 56, 76, 82, 82, 52, 90)], 11)
        arm = strokes_d([('L', 62, 52, 78, 58, 82, 40)], 7)
        return [circle(66, 31, 10, c), path(body + arm, c), rect(24, 96, 74, 7, 3.5, c)]
    return on_tile(P, draw)


def loop_pts(fx, n=72):
    pts = [fx(2 * math.pi * i / n) for i in range(n + 1)]
    return pts + [pts[1]]


def atom():
    d = ''
    for a in (0, 60, 120):
        ca, sa = math.cos(math.radians(a)), math.sin(math.radians(a))
        def fx(u, ca=ca, sa=sa):
            x, y = 42 * math.cos(u), 15 * math.sin(u)
            return 61 + x * ca - y * sa, 61 + x * sa + y * ca
        d += band_d(loop_pts(fx), 3.5)
    d += dot_d((61, 61), 8)
    return on_tile(P, lambda c: [path(d, c)])


def om():
    items = [('A', 3, 4.6, 1.9, 200, 450), ('A', 3, 8.2, 1.7, 270, 530), ('C', 3, 6.5, 6.6, 5.8, 10, 7.2, 8.6, 10),
             ('A', 7.4, 1.6, 2.1, 15, 165), ('D', 7.4, .2)]
    return on_tile(P, lambda c: [path(glyph_box(items, 7.5, 70), c)])


def star_of_david():
    up = [polar_pt(61, 62, 42, a) for a in (-90, 30, 150)]
    dn = [polar_pt(61, 62, 42, a) for a in (90, 210, 330)]
    d = strokes_d([('Z', *[c for p in up for c in p]), ('Z', *[c for p in dn for c in p])], 8)
    return on_tile(P, lambda c: [path(d, c)])


def dharma():
    d = ring_d((61, 61), 28, 4) + ring_d((61, 61), 8, 3)
    for i in range(8):
        a = i * 45 + 22.5
        d += capsule_d(polar_pt(61, 61, 9, a), polar_pt(61, 61, 40, a), 2.6) + dot_d(polar_pt(61, 61, 41, a), 5.5)
    return on_tile(P, lambda c: [path(d, c)])


def yin_yang():
    dark = '#4a2384'
    d = 'M61 23A38 38 0 0 1 61 99A19 19 0 0 1 61 61A19 19 0 0 0 61 23Z'
    return (tile(P) + emboss(lambda c: [circle(61, 61, 38, c)], WHITE, PS)
            + [path(d, dark), circle(61, 80, 6, dark), circle(61, 42, 6, WHITE)])


def latin_cross():
    return on_tile(P, lambda c: [rect(53, 18, 16, 88, 5, c), rect(32, 40, 58, 15, 5, c)])


def orthodox_cross():
    return on_tile(P, lambda c: [rect(54, 14, 14, 94, 4.5, c), rect(44, 28, 34, 10, 4, c), rect(30, 46, 62, 13, 4.5, c),
                                 rect(40, 80, 42, 11, 4, c, rotate=(-22, 61, 85.5))])


def star_crescent():
    d = crescent_d((54, 62), 36, (68, 56), 29) + star_d(86, 58, 16, 7)
    return on_tile(P, lambda c: [path(d, c)])


def peace():
    d = ring_d((61, 61), 36, 5) + strokes_d([('L', 61, 26, 61, 96), ('L', 61, 62, 37, 86), ('L', 61, 62, 85, 86)], 10)
    return on_tile(P, lambda c: [path(d, c)])


def menorah():
    items = [('L', 61, 34, 61, 92)]
    for r in (11, 21, 31, 41):
        items.append(('A', 61, 44, r, 0, 180))
        items += [('L', 61 - r, 44, 61 - r, 40), ('L', 61 + r, 44, 61 + r, 40)]
    d = strokes_d(items, 5.5) + 'M44 90H78A5 5 0 0 1 78 100H44A5 5 0 0 1 44 90Z'
    flames = [(61 + dx, 28 if dx else 20) for dx in (-41, -31, -21, -11, 0, 11, 21, 31, 41)]
    return (on_tile(P, lambda c: [path(d, c)])
            + [path(f'M{f(x)} {f(y - 8)}c3 4 5 6 5 9a5 5 0 0 1-10 0c0-3 2-5 5-9z', '#ffd84d') for x, y in flames])


def dotted_star():
    pts = []
    for i in range(12):
        r = 46 if i % 2 == 0 else 26.5
        pts.append(polar_pt(61, 61, r, -90 + i * 30))
    return on_tile(P, lambda c: [path(rounded_polygon(pts, 3), c)]) + [circle(61, 61, 9, PB)]


def khanda():
    def draw(c):
        blade = round_poly_d([(61, 12), (68, 28), (68, 84), (54, 84), (54, 28)], 2)
        d = ring_d((61, 62), 23, 4.5)
        swords = strokes_d([('C', 72, 106, 30, 102, 12, 74, 24, 36), ('C', 50, 106, 92, 102, 110, 74, 98, 36)], 6)
        hilts = strokes_d([('L', 44, 90, 78, 90), ('L', 61, 90, 61, 104), ('L', 54, 96, 46, 106), ('L', 68, 96, 76, 106)], 7)
        return [path(blade + d + swords + hilts, c)]
    return on_tile(P, draw)


# ---------------------------------------------------------------- zodiac (orange tiles)

ZODIAC = {
    '2648': [('A', 2.7, 3.4, 2.3, 0, -180), ('A', 7.3, 3.4, 2.3, 180, 360), ('L', 5, 3.4, 5, 10), ('A', .4, 3.4, .01, 180, 181)],
    '2649': [('O', 5, 6.6, 3.2), ('A', 5, -.9, 4.3, 150, 30)],
    '264a': [('L', 3.3, 1.6, 3.3, 8.4), ('L', 6.7, 1.6, 6.7, 8.4), ('C', .6, .4, 3.5, 2, 6.5, 2, 9.4, .4),
             ('C', .6, 9.6, 3.5, 8, 6.5, 8, 9.4, 9.6)],
    '264b': [('O', 2.6, 3.6, 1.8), ('C', 2.6, 1.8, 5, .5, 8, .7, 9.8, 3), ('O', 7.4, 6.4, 1.8), ('C', 7.4, 8.2, 5, 9.5, 2, 9.3, .2, 7)],
    '264c': [('O', 2.4, 6.8, 2), ('C', 4.2, 6, 2.6, .6, 6.2, .5, 7.4, .5), ('C', 7.4, .5, 10.4, .6, 9, 4.4, 7.4, 6.6),
             ('C', 7.4, 6.6, 6, 8.8, 7.6, 10.4, 9.8, 9.2)],
    '264d': [('L', .6, 1.6, .6, 9.4), ('A', 2.2, 3.2, 1.6, 180, 360), ('L', 3.8, 3.2, 3.8, 9.4), ('A', 5.4, 3.2, 1.6, 180, 360),
             ('L', 7, 3.2, 7, 7.2), ('C', 7, 7.2, 7, 10.2, 10.2, 9.6, 9.8, 7), ('C', 9.8, 7, 9.4, 5, 7.2, 6.4, 5.6, 10)],
    '264e': [('L', .4, 9.2, 9.6, 9.2), ('L', .4, 6.8, 3, 6.8), ('A', 5, 5, 2.6, 138, 402), ('L', 7, 6.8, 9.6, 6.8)],
    '264f': [('L', .4, 1.6, .4, 8.4), ('A', 2, 3.2, 1.6, 180, 360), ('L', 3.6, 3.2, 3.6, 8.4), ('A', 5.2, 3.2, 1.6, 180, 360),
             ('L', 6.8, 3.2, 6.8, 8), ('A', 8, 8, 1.2, 180, 90), ('L', 8, 9.2, 9.8, 9.2), ('L', 8.6, 8, 9.9, 9.2, 8.6, 10.4)],
    '2650': [('L', .8, 9.2, 9.2, .8), ('L', 4.4, .8, 9.2, .8, 9.2, 5.6), ('L', 2.2, 4.6, 5.4, 7.8)],
    '2651': [('L', .2, 1.4, 1.6, 1.6, 3, 8.6, 5, 1.6), ('C', 5, 1.6, 5.4, 0, 6.4, 3, 6.4, 7), ('O', 7.9, 7.4, 1.6),
             ('C', 7.9, 9, 7, 10.2, 5.4, 10, 4.6, 9.2)],
    '2652': [('L', .3, 4, 2.7, 2.2, 5, 4, 7.3, 2.2, 9.7, 4), ('L', .3, 7.8, 2.7, 6, 5, 7.8, 7.3, 6, 9.7, 7.8)],
    '2653': [('A', -3.4, 5, 5.6, -50, 50), ('A', 13.4, 5, 5.6, 230, 130), ('L', 2.2, 5, 7.8, 5)],
    '26ce': [('A', 5, 4.2, 3.4, 180, 360), ('L', 1.6, 4.2, 1.6, 6.6), ('L', 8.4, 4.2, 8.4, 6.6),
             ('C', .2, 9.4, 3.2, 6.6, 6.8, 10.8, 9.8, 8.2)],
}


def zodiac(items):
    return on_tile(ORANGE, lambda c: [path(glyph_box(items, 8, 62), c)])


# ---------------------------------------------------------------- gender

def female():
    d = ring_d((64, 42), 25, 6.5) + strokes_d([('L', 64, 68, 64, 112), ('L', 45, 92, 83, 92)], 13)
    return solo(d, PINK, 3, (46, 22, 7, 3.5, -40))


def male():
    d = ring_d((50, 78), 26, 6.5) + strokes_d([('L', 69, 59, 106, 22), ('L', 80, 22, 106, 22, 106, 48)], 13)
    return solo(d, BLUE, 3, (32, 58, 7, 3.5, -40))


def transgender():
    """⚧️ the ring with the arrow of ♂ (up right), the arrow with a crossbar (up left) and the cross of ♀ below;
    solid arrowheads, the crossbar well apart from the head."""
    cx, cy = 64, 70
    d = ring_d((cx, cy), 19, 5)
    s2 = math.sqrt(2) / 2
    along = lambda dist, sx: (cx + sx * dist * s2, cy - dist * s2)
    for sx in (-1, 1):
        d += capsule_d(along(22, sx), along(58, sx), 4.5)
        tip = along(74, sx)
        head = [tip, (tip[0] - sx * 24, tip[1]), (tip[0], tip[1] + 24)]
        d += rounded_polygon(head if sx < 0 else head[::-1], 2.5)
    m = along(42, -1)
    d += capsule_d((m[0] - 9 * s2, m[1] + 9 * s2), (m[0] + 9 * s2, m[1] - 9 * s2), 4.5)
    d += capsule_d((cx, cy + 22), (cx, 122), 4.5) + capsule_d((cx - 13, 108), (cx + 13, 108), 4.5)
    return solo(d, PURPLE, 3, (48, 56, 6, 3, -40))
# ---------------------------------------------------------------- math, punctuation (slate, red)

S = SLATE
PALE = ('#eef1f6', '#a3adc0')       # the white question and exclamation marks
SH = (34, 30, 8, 4, -40)


def heavy(items, t=22, colors=S, shine=SH):
    return solo(strokes_d(items, t), colors, 3, shine)


def infinity():
    def fx(u):
        den = 1 + math.sin(u) ** 2
        return 64 + 46 * math.cos(u) / den, 64 + 46 * math.sin(u) * math.cos(u) / den
    return solo(band_d(loop_pts(fx, 96), 7.5), S, 3, (30, 50, 7, 3.5, -40))


def bang(x, colors, top=14, bottom=84, w=11):
    d = round_poly_d([(x - w, top), (x + w, top), (x + w * .5, bottom), (x - w * .5, bottom)], 6) + dot_d((x, bottom + 18), w * .9)
    return d


def question(cx, size=1, t=17):
    k = size
    return strokes_d([('A', cx, 14 + 26 * k, 26 * k, 195, 450), ('L', cx, 14 + 52 * k, cx, 18 + 58 * k)], t) + dot_d((cx, 100), t * .62)


def wavy():
    pts = [(14 + i * 2, 64 - 16 * math.sin((i * 2) / 100 * 3 * math.pi)) for i in range(51)]
    return solo(band_d(pts, 6.5), S, 3)


# ---------------------------------------------------------------- currency (green)

def dollar_big():
    d = text_d('$', 64, 64, 104, 17)
    return solo(d, GREEN, 3, (44, 26, 8, 4, -40))


EURO = (6.4, [('A', 4.2, 3.4, 3.4, 300, 180), ('L', .8, 3.4, .8, 6.6), ('A', 4.2, 6.6, 3.4, 180, 60),
              ('L', -.6, 4.2, 4, 4.2), ('L', -.6, 6, 3.6, 6)])


def exchange():
    g = dict(GLYPHS)
    g['€'] = EURO
    out = solo(text_d('$', 38, 40, 56, 10), GREEN, 2.5) + solo(text_d('€', 88, 88, 56, 10, glyphs=g), BLUE, 2.5)
    arrows = curve_arrow_d(arc_pts(64, 64, 44, -70, -8, 4), 8, 12, 13) + curve_arrow_d(arc_pts(64, 64, 44, 110, 172, 4), 8, 12, 13)
    return out + solo(arrows, ORANGE, 2.5)


# ---------------------------------------------------------------- other symbols

GOLDEN = ('#ffc23a', '#e08a12')


def medical():
    """⚕️ the rod of Asclepius: a wooden staff with a knob, a snake coiled round it; where the coil comes towards
    us it crosses in front of the staff, where it goes away it passes behind."""
    staff = capsule_d((64, 16), (64, 120), 6)
    n = 90
    turns = 2.75
    phase = lambda i: i / n * turns * 2 * math.pi + math.pi / 2
    amp = lambda i: 17 - 3 * i / n
    pts = [(64 + amp(i) * math.sin(phase(i)), 112 - i * 1.0) for i in range(n + 1)]
    front = lambda i: math.cos(phase(i)) > 0
    runs, cur, side = [], [pts[0]], front(0)
    for i in range(1, n + 1):
        cur.append(pts[i])
        if front(i) != side:
            runs.append((side, cur))
            cur, side = [pts[i]], front(i)
    runs.append((side, cur))
    hx, hy = pts[-1]
    head = (f'M{f(hx - 4)} {f(hy + 4)}C{f(hx - 6)} {f(hy - 5)} {f(hx + 6)} {f(hy - 10)} {f(hx + 13)} {f(hy - 7)}'
            f'C{f(hx + 18)} {f(hy - 4)} {f(hx + 15)} {f(hy + 3)} {f(hx + 7)} {f(hy + 4)}C{f(hx + 3)} {f(hy + 5)} {f(hx - 2)} {f(hy + 6)} {f(hx - 4)} {f(hy + 4)}Z')
    out = []
    for fr, r in runs:
        if not fr:
            out += solo(band_d(r, 5), GREEN, 2.5)
    out += solo(staff, BROWN, 2.5, (61, 30, 1.8, 7, 0)) + solo(dot_d((64, 13), 8), BROWN, 2.5) + [circle(61, 10, 2.2, WHITE, .4)]
    for fr, r in runs:
        if fr:
            out += solo(band_d(r, 5), GREEN, 2.5)
    out += [thick((hx + 15, hy - 4), (hx + 21, hy - 2), 1.6, '#e8403c')] + solo(head, GREEN, 2) + [circle(hx + 8, hy - 4, 1.8, DARK)]
    return out
def recycling():
    cx, cy, r = 64, 70, 50
    v = [polar_pt(cx, cy, r, a) for a in (-90, 30, 150)]
    d = ''
    lerp = lambda a, b, k: (a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k)  # noqa: E731
    for i in range(3):
        a, b, c = v[i - 1], v[i], v[(i + 1) % 3]
        start = lerp(a, b, .58)
        corner_in, corner_out = lerp(a, b, .9), lerp(b, c, .1)
        tip = lerp(b, c, .5)
        d += strokes_d([('L', *start, *corner_in), ('A', *corner_in, .01, 0, 1)], 14)
        d += strokes_d([('L', *corner_in, *corner_out)], 14)
        d += arrow_d(corner_out, tip, 14, 16, 18)
    return solo(d, GREEN, 3, (44, 40, 7, 3.5, -60))


def fleur():
    petal = 'M64 6C82 26 84 50 64 82C44 50 46 26 64 6Z'
    left = 'M58 78C38 82 16 70 16 48C16 34 28 26 40 32C30 36 28 50 40 56C50 60 58 66 58 78Z'
    right = 'M70 78C90 82 112 70 112 48C112 34 100 26 88 32C98 36 100 50 88 56C78 60 70 66 70 78Z'
    band_ = 'M34 74H94A7 7 0 0 1 94 88H34A7 7 0 0 1 34 74Z'
    foot = 'M56 88H72L70 104Q64 114 58 104Z'
    tails = strokes_d([('C', 48, 88, 44, 100, 34, 104, 28, 100), ('C', 80, 88, 84, 100, 94, 104, 100, 100)], 9)
    d = petal + left + right + foot + tails
    out = solo(d, GOLDEN, 3, (56, 30, 3.5, 9, 25))
    return out + solo(band_, ('#ff9c2e', '#c86a10'), 2.5)


def trident():
    d = strokes_d([('L', 64, 30, 64, 118), ('A', 64, 46, 30, 0, 180), ('L', 34, 46, 34, 30), ('L', 94, 46, 94, 30)], 9)
    for x, y in ((64, 8), (34, 14), (94, 14)):
        d += tri_d([(x, y), (x + 11, y + 20), (x - 11, y + 20)], 3)
    d += 'M50 84H78A6 6 0 0 1 78 96H50A6 6 0 0 1 50 84Z'
    return solo(d, GOLDEN, 3, (30, 30, 2.5, 6, 0))


def name_badge():
    shape = 'M12 42Q22 12 40 32Q52 4 64 28Q76 4 88 32Q106 12 116 42V82Q116 118 64 118Q12 118 12 82Z'
    shade = ('#ff6b3d', '#d4441b')
    return [path(shape, shade[1], transform='translate(3 3)'), path(shape, shade[0]), rect(28, 52, 72, 42, 9, WHITE),
            gloss(32, 34, 12, 5, -30, .5), rect(38, 70, 52, 6, 3, '#f5c9b8')]


def beginner():
    left = rounded_polygon([(62, 34), (16, 8), (16, 76), (62, 120)], 6)
    right = rounded_polygon([(66, 34), (112, 8), (112, 76), (66, 120)], 6)
    return (solo(left, ('#ffd23a', '#e9a312'), 3) + solo(right, ('#3cc46b', '#24974b'), 3)
            + [ellipse(30, 32, 6, 12, WHITE, .5, -30)])


def hollow():
    return solo(ring_d((64, 64), 44, 11), RED, 3.5, (36, 34, 9, 4.5, -40))


CHECK = [('L', 34, 62, 53, 82, 90, 40)]


def heavy_check():
    return solo(strokes_d([('L', 18, 64, 46, 94, 110, 26)], 22), S, 3, (24, 58, 6, 3, 45))


def cross_mark():
    return heavy([('L', 26, 26, 102, 102), ('L', 102, 26, 26, 102)], 24, RED, (30, 24, 8, 4, 45))


def curly(two=False):
    if two:
        fx = lambda s: (64 + 9 * (s - math.pi) - 21 * math.sin(s), 70 - 24 * math.cos(s))  # noqa: E731
        ss = [-math.pi + 4 * math.pi * i / 140 for i in range(141)]
        ss = [-.0 + s for s in ss]
    else:
        fx = lambda s: (64 + 17 * s - 30 * math.sin(s), 68 - 26 * math.cos(s))  # noqa: E731
        ss = [-math.pi + 2 * math.pi * i / 90 for i in range(91)]
    return solo(band_d([fx(s) for s in ss], 6.5), S, 3)


def part_alt():
    d = strokes_d([('L', 14, 98, 38, 42, 58, 80, 86, 18, 110, 112)], 13)
    return solo(d, ORANGE, 3)


def spokes():
    d = ''.join(capsule_d(polar_pt(61, 61, 36, a), polar_pt(61, 61, 36, a + 180), 5.5) for a in (0, 45, 90, 135))
    return on_tile(GREEN, lambda c: [path(d, c)])


def eight_star():
    return on_tile(ORANGE, lambda c: [path(star_d(61, 61, 42, 19, 8, -90, 3), c)])


def sparkle():
    d = 'M61 18Q65 57 104 61Q65 65 61 104Q57 65 18 61Q57 57 61 18Z'
    for a in (45, 135, 225, 315):
        x, y = polar_pt(61, 61, 36, a)
        d += dot_d((x, y), 5)
    return on_tile(GREEN, lambda c: [path(d, c)])


def circled(letter):
    d = ring_d((64, 64), 50, 6.5) + text_d(letter, 64, 64, 54, 12)
    return solo(d, S, 3, (32, 30, 8, 4, -40))


def splatter():
    pts = []
    for i in range(96):
        a = 2 * math.pi * i / 96
        r = 36 + 8 * math.sin(5 * a + .6) + 5 * math.sin(9 * a + 2) + 3 * math.sin(13 * a)
        pts.append((62 + r * math.cos(a), 64 + r * math.sin(a)))
    d = strokes_d([('P', *[c for p in pts for c in p])], 0)
    for x, y, r in ((106, 30, 7), (114, 56, 4), (22, 100, 8), (14, 76, 4), (100, 106, 6), (30, 22, 5), (64, 118, 4)):
        d += dot_d((x, y), r)
    d += capsule_d((92, 40), (104, 32), 4) + capsule_d((34, 92), (24, 100), 4)
    return solo(d, PINK, 3, (46, 42, 10, 5, -35))


DRAW = {
    '1f6d0': worship,
    '269b': atom,
    '1f549': om,
    '2721': star_of_david,
    '2638': dharma,
    '262f': yin_yang,
    '271d': latin_cross,
    '2626': orthodox_cross,
    '262a': star_crescent,
    '262e': peace,
    '1f54e': menorah,
    '1f52f': dotted_star,
    '1faaf': khanda,
    '2640': female,
    '2642': male,
    '26a7': transgender,
    '2716': lambda: heavy([('L', 30, 30, 98, 98), ('L', 98, 30, 30, 98)], 22),
    '2795': lambda: heavy([('L', 64, 20, 64, 108), ('L', 20, 64, 108, 64)], 22, shine=(56, 30, 2.5, 6, 0)),
    '2796': lambda: heavy([('L', 18, 64, 110, 64)], 24, shine=(28, 60, 6, 2.5, 0)),
    '2797': lambda: solo(capsule_d((20, 64), (108, 64), 11) + dot_d((64, 30), 12) + dot_d((64, 98), 12), S, 3, (58, 26, 4, 2.5, -40)),
    '1f7f0': lambda: heavy([('L', 22, 46, 106, 46), ('L', 22, 84, 106, 84)], 22, shine=(32, 43, 6, 2.5, 0)),
    '267e': infinity,
    '203c': lambda: solo(bang(40, RED) + bang(88, RED), RED, 3, (38, 26, 3, 7, 0)),
    '2049': lambda: solo(bang(30, RED, w=10) + question(78, .8, 15), RED, 3, (28, 26, 3, 7, 0)),
    '2753': lambda: solo(question(64), RED, 3, (44, 22, 7, 3, -30)),
    '2754': lambda: solo(question(64), PALE, 3.5, (44, 22, 7, 3, -30)),
    '2755': lambda: solo(bang(64, RED, w=14), PALE, 3.5, (60, 26, 3, 8, 0)),
    '2757': lambda: solo(bang(64, RED, w=14), RED, 3, (60, 26, 3, 8, 0)),
    '3030': wavy,
    '1f4b1': exchange,
    '1f4b2': dollar_big,
    '2695': medical,
    '267b': recycling,
    '269c': fleur,
    '1f531': trident,
    '1f4db': name_badge,
    '1f530': beginner,
    '2b55': hollow,
    '2705': lambda: on_tile(GREEN, lambda c: [path(strokes_d(CHECK, 15), c)]),
    '2611': lambda: tile(LIGHT) + [path(strokes_d([('Z', 32, 32, 90, 32, 90, 90, 32, 90)], 7), '#9aa5b8'),
                                   path(strokes_d([('L', 40, 58, 56, 76, 98, 26)], 14), S[0])],
    '2714': heavy_check,
    '274c': cross_mark,
    '274e': lambda: on_tile(GREEN, lambda c: [path(strokes_d([('L', 38, 38, 84, 84), ('L', 84, 38, 38, 84)], 15), c)]),
    '27b0': curly,
    '27bf': lambda: curly(True),
    '303d': part_alt,
    '2733': spokes,
    '2734': eight_star,
    '2747': sparkle,
    'a9': lambda: circled('C'),
    'ae': lambda: circled('R'),
    '2122': lambda: solo(text_d('TM', 64, 64, 50, 12, 112), S, 3),
    '1fadf': splatter,
}
DRAW.update({k: (lambda v=v: zodiac(v)) for k, v in ZODIAC.items()})
