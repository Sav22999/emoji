"""SavEmojis Color — symbols: transport signs, warnings, arrows, audio-video buttons."""

import math

from kit import WHITE, circle, ellipse, gloss, path, rect, rounded_polygon
from sets._symbols_pen import *  # noqa: F401,F403

# ---------------------------------------------------------------- pictogram people and things (any fill)


def man(cx, cy, k, fill):
    arms = strokes_d([('L', cx - 15 * k, cy - 16 * k, cx - 17 * k, cy + 6 * k), ('L', cx + 15 * k, cy - 16 * k, cx + 17 * k, cy + 6 * k)], 8 * k)
    legs = strokes_d([('L', cx - 6 * k, cy + 4 * k, cx - 6 * k, cy + 36 * k), ('L', cx + 6 * k, cy + 4 * k, cx + 6 * k, cy + 36 * k)], 10 * k)
    return [circle(cx, cy - 33 * k, 9 * k, fill), rect(cx - 13 * k, cy - 22 * k, 26 * k, 32 * k, 9 * k, fill), path(arms + legs, fill)]


def woman(cx, cy, k, fill):
    dress = rounded_polygon([(cx - 10 * k, cy - 22 * k), (cx + 10 * k, cy - 22 * k), (cx + 20 * k, cy + 16 * k), (cx - 20 * k, cy + 16 * k)], 7 * k)
    arms = strokes_d([('L', cx - 13 * k, cy - 16 * k, cx - 19 * k, cy + 2 * k), ('L', cx + 13 * k, cy - 16 * k, cx + 19 * k, cy + 2 * k)], 8 * k)
    legs = strokes_d([('L', cx - 6 * k, cy + 12 * k, cx - 6 * k, cy + 36 * k), ('L', cx + 6 * k, cy + 12 * k, cx + 6 * k, cy + 36 * k)], 8 * k)
    return [circle(cx, cy - 33 * k, 9 * k, fill), path(dress, fill), path(arms + legs, fill)]


def walker(cx, cy, k, fill):
    X = lambda *v: [c * k + (cx if i % 2 == 0 else cy) for i, c in enumerate(v)]  # noqa: E731
    d = strokes_d([('L', *X(2, -18, 0, 2)), ], 13 * k)
    d += strokes_d([('L', *X(0, 2, 8, 15, 9, 30)), ('L', *X(0, 2, -7, 15, -15, 26)),
                    ('L', *X(2, -15, 10, -5, 16, -2)), ('L', *X(1, -15, -7, -6, -10, 3))], 8 * k)
    return [circle(cx + 5 * k, cy - 31 * k, 8 * k, fill), path(d, fill)]


def thrower(cx, cy, k, fill):
    """A person dropping something in a bin (litter)."""
    X = lambda *v: [c * k + (cx if i % 2 == 0 else cy) for i, c in enumerate(v)]  # noqa: E731
    d = strokes_d([('L', *X(-22, -16, -22, 4))], 13 * k)
    d += strokes_d([('L', *X(-22, 4, -16, 18, -16, 32)), ('L', *X(-22, 4, -28, 18, -32, 32)),
                    ('L', *X(-20, -13, -8, -8, 2, -14)), ('L', *X(-24, -12, -30, 0))], 8 * k)
    bin_ = rounded_polygon([(X(8, 0)[0], X(8, 0)[1]), tuple(X(34, 0)), tuple(X(31, 32)), tuple(X(11, 32))], 4 * k)
    return [circle(*X(-20, -28), 8 * k, fill), path(d, fill), path(bin_, fill),
            rect(*X(5, -8), 32 * k, 5 * k, 2.5 * k, fill), rect(*X(14, -24), 8 * k, 8 * k, 2 * k, fill, rotate=(20, *X(18, -20)))]


def faucet(cx, cy, k, fill):
    X = lambda *v: [c * k + (cx if i % 2 == 0 else cy) for i, c in enumerate(v)]  # noqa: E731
    return [rect(*X(-32, -30), 46 * k, 14 * k, 7 * k, fill), rect(*X(0, -30), 14 * k, 30 * k, 7 * k, fill),
            rect(*X(-22, -42), 14 * k, 14 * k, 3 * k, fill), rect(*X(-29, -46), 28 * k, 7 * k, 3.5 * k, fill),
            path(f'M{f(X(7, 5)[0])} {f(X(7, 5)[1])}' + 'c0 0 -5 7 -5 10a5 5 0 0 0 10 0c0 -3 -5 -10 -5 -10z', fill)]


def glass(cx, cy, k, fill):
    X = lambda *v: tuple(c * k + (cx if i % 2 == 0 else cy) for i, c in enumerate(v))  # noqa: E731
    return [path(rounded_polygon([X(-16, -14), X(16, -14), X(12, 14), X(-12, 14)], 4 * k), fill)]


def suitcase(cx, cy, w, h, fill):
    handle = strokes_d([('L', cx - w * .18, cy - h / 2, cx - w * .18, cy - h / 2 - 10, cx + w * .18, cy - h / 2 - 10, cx + w * .18, cy - h / 2)], 7)
    return [path(handle, fill), rect(cx - w / 2, cy - h / 2, w, h, 8, fill)]


def straps(cx, cy, w, h, fill):
    return [rect(cx - w * .28 - 2.5, cy - h / 2 + 5, 5, h - 10, 2.5, fill), rect(cx + w * .28 - 2.5, cy - h / 2 + 5, 5, h - 10, 2.5, fill)]


def phone(cx, cy, w, h, fill):
    return [rect(cx - w / 2, cy - h / 2, w, h, w * .22, fill)]


# ---------------------------------------------------------------- transport signs (blue tiles)

B = BLUE
BB, BS = B


def atm():
    return (tile(B) + ink(text_d('ATM', CX, 46, 32, 8, 82), WHITE, BS)
            + emboss(lambda c: [rect(33, 70, 56, 30, 6, c)], WHITE, BS) + [rect(33, 78, 56, 7, 0, BB), rect(40, 90, 16, 4, 2, BB)])


def litter_sign():
    return on_tile(B, lambda c: thrower(66, 64, 1.05, c))


def potable():
    return on_tile(B, lambda c: faucet(64, 52, 1, c) + glass(62, 92, 1, c)) + [rect(50, 88, 24, 5, 2.5, BS, .5)]


def wheelchair_items(cx=60, cy=60, k=1):
    X = lambda *v: [c * k + (cx if i % 2 == 0 else cy) for i, c in enumerate(v)]  # noqa: E731
    body = strokes_d([('L', *X(-10, -18, -8, 6, 14, 6, 22, 28))], 11 * k) + strokes_d([('L', *X(-8, -8, 8, -8))], 8 * k)
    wheel = strokes_d([('A', *X(-8, 22), 22 * k, -20, 250)], 8 * k)
    return body, wheel, X(-11, -32), 8.5 * k


def wheelchair():
    body, wheel, head, r = wheelchair_items()
    return on_tile(B, lambda c: [circle(*head, r, c), path(body + wheel, c)])


def mens():
    return on_tile(B, lambda c: man(CX, 60, 1.25, c))


def womens():
    return on_tile(B, lambda c: woman(CX, 60, 1.25, c))


def restroom():
    return on_tile(B, lambda c: man(36, 62, .95, c) + woman(86, 62, .95, c) + [rect(58.5, 22, 5, 80, 2.5, c)])


def baby():
    def draw(c):
        curl = strokes_d([('A', 64, 30, 6, 90, 400)], 5)
        return [circle(61, 66, 30, c), circle(34, 64, 7, c), circle(88, 64, 7, c), path(curl, c)]
    return on_tile(B, draw) + [ellipse(50, 62, 3.5, 4.5, BS), ellipse(72, 62, 3.5, 4.5, BS),
                               circle(61, 80, 8, BS), circle(61, 80, 4, WHITE), ellipse(48, 74, 5, 3, '#ff8fa0', .7),
                               ellipse(74, 74, 5, 3, '#ff8fa0', .7)]


def wc():
    return word_tile(B, 'WC', 48, 9, 80)


def passport():
    def draw(c):
        return [rect(36, 22, 50, 76, 8, c)]
    return (on_tile(B, draw) + [path(ring_d((61, 54), 13, 2.8), BB), path(strokes_d([('L', 61, 41, 61, 67), ('L', 48, 54, 74, 54)], 3), BB),
                                path(strokes_d([('A', 61, 54, 13, 0, 0.01)], 3), BB), rect(46, 78, 30, 6, 3, BB)])


def customs():
    def draw(c):
        return suitcase(52, 74, 56, 38, c) + [path(ring_d((86, 42), 15, 5), c), path(capsule_d((96, 54), (106, 66), 4.5), c)]
    return on_tile(B, draw) + straps(52, 74, 56, 38, BB) + [circle(86, 42, 12.5, BB), circle(82, 38, 5, WHITE, .5)]


def baggage_claim():
    def draw(c):
        return suitcase(58, 58, 50, 40, c) + [path(capsule_d((22, 94), (98, 94), 7), c)]
    rollers = [circle(x, 94, 3, BB) for x in (30, 48, 66, 84)]
    return on_tile(B, draw) + straps(58, 58, 50, 40, BB) + rollers


def left_luggage():
    def draw(c):
        return suitcase(52, 64, 56, 42, c)
    lock = [path(strokes_d([('A', 86, 76, 8, 180, 360), ('L', 78, 76, 78, 84), ('L', 94, 76, 94, 84)], 5), WHITE),
            rect(74, 80, 24, 22, 5, WHITE), circle(86, 89, 3, BB), rect(84.5, 89, 3, 7, 1.5, BB)]
    knock = [rect(70, 76, 32, 30, 8, BB), path(strokes_d([('A', 86, 76, 8, 180, 360)], 11), BB)]
    return on_tile(B, draw) + straps(52, 64, 56, 42, BB) + knock + lock


# ---------------------------------------------------------------- warning

def warning_sign():
    pts = [(64, 8), (123, 114), (5, 114)]
    sh = tri_d(pts, 14)
    inner = [(61, 9), (117, 108), (5, 108)]
    return [path(sh, YELLOW[1]), path(tri_d(inner, 13), YELLOW[0]), gloss(46, 38, 12, 6, -58, .5),
            path(capsule_d((61, 48), (61, 76), 7), DARK), circle(61, 93, 7.5, DARK)]


def children():
    sq = rounded_polygon([(64, 4), (124, 64), (64, 124), (4, 64)], 16)
    base = rounded_polygon([(61, 6), (117, 61), (61, 116), (5, 61)], 15)
    return ([path(sq, YELLOW[1]), path(base, YELLOW[0]), gloss(38, 38, 14, 6, -45, .5)]
            + walker(50, 62, 1.05, DARK) + walker(76, 74, .72, DARK))


def no_entry():
    return disc(RED) + ink(f'M30 52H92A9 9 0 0 1 92 70H30A9 9 0 0 1 30 52Z', WHITE, RED[1])


def prohibit_marks():
    ring = ring_d((64, 64), 47, 7.5) + capsule_d((31, 31), (97, 97), 7.5)
    return [path(ring, RED[1], transform='translate(2 2)'), path(ring, RED[0]), gloss(40, 30, 13, 5, -38, .5)]


def prohibited():
    return prohibit_marks()


def no(draw):
    return [circle(64, 64, 54, LIGHT[1]), circle(62, 62, 51, '#ffffff')] + draw(DARK) + prohibit_marks()


def bicycle(c):
    d = ring_d((40, 76), 13, 3.5) + ring_d((88, 76), 13, 3.5)
    d += strokes_d([('L', 40, 76, 54, 54, 80, 54, 88, 76), ('L', 54, 54, 64, 76, 40, 76), ('L', 64, 76, 80, 54),
                    ('L', 50, 46, 60, 46), ('L', 80, 54, 76, 44, 84, 42)], 5)
    return [path(d, c)]


def cigarette(c):
    smoke = strokes_d([('C', 38, 56, 30, 48, 46, 42, 38, 32), ('C', 54, 56, 46, 48, 62, 42, 54, 32)], 4.5)
    return [rect(24, 62, 62, 16, 3, c), rect(86, 62, 18, 16, 3, '#ef8a2c'), path(smoke, c, .55)]


def phone_no(c):
    return [rect(44, 26, 40, 76, 9, c), rect(50, 36, 28, 52, 3, '#8a9bb5'), circle(64, 95, 3, '#8a9bb5')]


def under18(c):
    return [path(text_d('18', 64, 64, 42, 9.5), c)]


def no_water(c):
    return faucet(70, 64, .72, c) + glass(64, 94, .72, c)


def radioactive():
    d = ''.join(sector_d(61, 61, 14, 42, a - 30, a + 30) for a in (90, 210, 330)) + dot_d((61, 61), 9)
    return tile(YELLOW) + ink(d, DARK, YELLOW[1])


def biohazard():
    out = tile(YELLOW)
    cx, cy = 61, 63
    for a in (-90, 30, 150):
        x, y = polar_pt(cx, cy, 20, a)
        out.append(circle(x, y, 21, DARK))
    for a in (-90, 30, 150):
        x, y = polar_pt(cx, cy, 27, a)
        out.append(circle(x, y, 14.5, YELLOW[0]))
    out.append(path(ring_d((cx, cy), 16, 3.2), DARK))
    out.append(circle(cx, cy, 6.5, YELLOW[0]))
    for a in (90, 210, 330):
        x, y = polar_pt(cx, cy, 10, a)
        out.append(rect(x - 2, y - 7, 4, 14, 1, YELLOW[0], rotate=(a + 90, x, y)))
    return out


def polar_pt(cx, cy, r, a):
    return cx + r * math.cos(math.radians(a)), cy + r * math.sin(math.radians(a))


# ---------------------------------------------------------------- arrows (indigo tiles)

I = INDIGO


def straight(angle, both=False):
    p0, p1 = rot([(61, 96), (61, 26)], angle)
    if angle % 90:
        p0, p1 = rot([(61, 100), (61, 22)], angle)
    return on_tile(I, lambda c: [path(arrow_d(p0, p1, 16, 25, 27, both=both), c)])


def uturn(mirror=False):
    tail_first = [(42, 90), (78, 90)] + arc_pts(78, 68, 22, 90, -90)[1:] + [(46, 46), (24, 46)]
    d = curve_arrow_d(densify(tail_first), 13, 20, 22)

    def draw(c):
        g = [path(d, c)]
        return [group(g, 'matrix(-1 0 0 1 122 0)')] if mirror else g
    return on_tile(I, draw)


def densify(pts, step=6):
    out = [pts[0]]
    for a, b in zip(pts, pts[1:]):
        n = max(1, int(math.hypot(b[0] - a[0], b[1] - a[1]) / step))
        out += [(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n) for i in range(1, n + 1)]
    return out


def curving(up=True):
    if up:
        pts = [(24, 86), (60, 86)] + arc_pts(60, 58, 28, 90, 0)[1:] + [(88, 28)]
    else:
        pts = [(24, 36), (60, 36)] + arc_pts(60, 64, 28, -90, 0)[1:] + [(88, 96)]
    d = curve_arrow_d(densify(pts), 13, 20, 22)
    return on_tile(I, lambda c: [path(d, c)])


def circular(cw=True):
    if cw:   # clockwise vertical arrows: right side going down, left side going up
        arcs = [arc_pts(61, 61, 30, -62, 62, 5), arc_pts(61, 61, 30, 118, 242, 5)]
    else:    # counterclockwise: top going left, bottom going right
        arcs = [arc_pts(61, 61, 30, 332, 208, 5), arc_pts(61, 61, 30, 152, 28, 5)]
    d = ''.join(curve_arrow_d(a, 11, 17, 19) for a in arcs)
    return on_tile(I, lambda c: [path(d, c)])


def word_arrow(word, kind):
    def draw(c):
        if kind == 'top':
            return [path(arrow_d((61, 56), (61, 20), 9, 15, 16), c), path(text_d(word, CX, 80, 26, 7, 84), c)]
        a = {'left': ((94, 82), (28, 82)), 'right': ((28, 82), (94, 82)), 'both': ((26, 82), (96, 82))}[kind]
        return [path(text_d(word, CX, 44, 28, 7, 88), c), path(arrow_d(*a, 9, 15, 16, both=kind == 'both'), c)]
    return on_tile(I, draw)


# ---------------------------------------------------------------- av symbols (indigo tiles)

def tri_right(x0, x1, cy, h):
    return tri_d([(x0, cy - h / 2), (x1, cy), (x0, cy + h / 2)], 5)


def av(draw_d, mirror=False, rotate=0, colors=I):
    def draw(c):
        g = [path(draw_d(), c)]
        if mirror:
            return [group(g, 'matrix(-1 0 0 1 122 0)')]
        if rotate:
            return [group(g, f'rotate({rotate} 61 61)')]
        return g
    return on_tile(colors, draw)


def bars(xs, y0=34, y1=88, w=14):
    return ''.join(f'M{f(x - w / 2 + 4)} {y0}H{f(x + w / 2 - 4)}A4 4 0 0 1 {f(x + w / 2)} {y0 + 4}V{y1 - 4}A4 4 0 0 1 {f(x + w / 2 - 4)} {y1}'
                   f'H{f(x - w / 2 + 4)}A4 4 0 0 1 {f(x - w / 2)} {y1 - 4}V{y0 + 4}A4 4 0 0 1 {f(x - w / 2 + 4)} {y0}Z' for x in xs)


PLAY = lambda: tri_right(42, 90, 61, 54)                                   # noqa: E731
FAST = lambda: tri_right(26, 62, 61, 46) + tri_right(58, 94, 61, 46)       # noqa: E731
NEXT = lambda: tri_right(24, 54, 61, 40) + tri_right(52, 82, 61, 40) + bars([90], 41, 81, 11)  # noqa: E731
PLAYPAUSE = lambda: tri_right(24, 58, 61, 46) + bars([74, 92], 38, 84, 11)  # noqa: E731
SMALL_UP = lambda: tri_d([(61, 38), (88, 80), (34, 80)], 5)                 # noqa: E731
FAST_UP = lambda: tri_d([(61, 22), (90, 58), (32, 58)], 5) + tri_d([(61, 56), (90, 92), (32, 92)], 5)  # noqa: E731
PAUSE = lambda: bars([47, 75], 34, 88, 17)                                  # noqa: E731
STOP = lambda: 'M42 34H80A8 8 0 0 1 88 42V80A8 8 0 0 1 80 88H42A8 8 0 0 1 34 80V42A8 8 0 0 1 42 34Z'  # noqa: E731
RECORD = lambda: dot_d((61, 61), 28)                                        # noqa: E731
EJECT = lambda: tri_d([(61, 26), (92, 64), (30, 64)], 5) + 'M36 74H86A6 6 0 0 1 86 86H36A6 6 0 0 1 36 74Z'  # noqa: E731


def shuffle():
    a = cubic_pts((24, 40), (54, 40), (62, 82), (96, 82), 18)
    b = cubic_pts((24, 82), (54, 82), (62, 40), (96, 40), 18)
    d = curve_arrow_d(a, 10, 15, 17) + curve_arrow_d(b, 10, 15, 17)
    return on_tile(I, lambda c: [path(d, c)])


def repeat(single=False):
    top = densify([(30, 70), (30, 54)]) + arc_pts(44, 54, 14, 180, 270, 10)[1:] + densify([(44, 40), (94, 40)])[1:]
    bot = densify([(92, 52), (92, 68)]) + arc_pts(78, 68, 14, 0, 90, 10)[1:] + densify([(78, 82), (28, 82)])[1:]
    d = curve_arrow_d(top, 10, 15, 17) + curve_arrow_d(bot, 10, 15, 17)
    if single:
        d += text_d('1', 61, 61, 22, 6)
    return on_tile(I, lambda c: [path(d, c)])


# ---------------------------------------------------------------- phone, light, signal (teal tiles)

T = TEAL
TB, TS = T


def cinema():
    def draw(c):
        return [circle(42, 42, 12, c), circle(68, 38, 15, c), rect(26, 56, 54, 36, 7, c),
                path(round_poly_d([(76, 74), (98, 58), (98, 90)], 4), c)]
    return on_tile(T, draw) + [circle(42, 42, 4, TB), circle(68, 38, 5, TB), rect(34, 64, 22, 6, 3, TB, .6)]


def sun(rays_r0, rays_r1, core, t):
    d = dot_d((61, 61), core)
    for i in range(8):
        a = i * 45
        p0, p1 = polar_pt(61, 61, rays_r0, a), polar_pt(61, 61, rays_r1, a)
        d += capsule_d(p0, p1, t / 2)
    return d


def antenna():
    d = ''.join(f'M{x + 4} {92 - hh}H{x + 9}A4 4 0 0 1 {x + 13} {96 - hh}V88A4 4 0 0 1 {x + 9} 92H{x + 4}A4 4 0 0 1 {x} 88V{96 - hh}A4 4 0 0 1 {x + 4} {92 - hh}Z'
                for x, hh in ((26, 18), (44, 32), (62, 46), (80, 62)))
    return on_tile(T, lambda c: [path(d, c)])


def wireless():
    d = strokes_d([('A', 61, 88, 18, 228, 312), ('A', 61, 88, 36, 230, 310), ('A', 61, 88, 54, 232, 308)], 10) + dot_d((61, 88), 8)
    return on_tile(T, lambda c: [path(d, c)])


def vibration():
    waves = strokes_d([('L', 30, 40, 24, 48, 30, 56, 24, 64, 30, 72, 24, 80), ('L', 92, 40, 98, 48, 92, 56, 98, 64, 92, 72, 98, 80)], 5)
    return on_tile(T, lambda c: phone(61, 61, 36, 70, c) + [path(waves, c)]) + [rect(49, 34, 24, 46, 3, TB), circle(61, 88, 3, TB)]


def phone_off():
    power = strokes_d([('A', 61, 62, 10, 300, 600), ('L', 61, 48, 61, 60)], 4.5)
    return on_tile(T, lambda c: phone(61, 61, 40, 76, c)) + [rect(47, 33, 28, 52, 3, TS), path(power, WHITE), circle(61, 91, 3, TB)]


DRAW = {
    '1f3e7': atm,
    '1f6ae': litter_sign,
    '1f6b0': potable,
    '267f': wheelchair,
    '1f6b9': mens,
    '1f6ba': womens,
    '1f6bb': restroom,
    '1f6bc': baby,
    '1f6be': wc,
    '1f6c2': passport,
    '1f6c3': customs,
    '1f6c4': baggage_claim,
    '1f6c5': left_luggage,
    '26a0': warning_sign,
    '1f6b8': children,
    '26d4': no_entry,
    '1f6ab': prohibited,
    '1f6b3': lambda: no(bicycle),
    '1f6ad': lambda: no(cigarette),
    '1f6af': lambda: no(lambda c: thrower(68, 66, .95, c)),
    '1f6b1': lambda: no(no_water),
    '1f6b7': lambda: no(lambda c: walker(62, 64, 1.15, c)),
    '1f4f5': lambda: no(phone_no),
    '1f51e': lambda: no(under18),
    '2622': radioactive,
    '2623': biohazard,
    '2b06': lambda: straight(0),
    '2197': lambda: straight(45),
    '27a1': lambda: straight(90),
    '2198': lambda: straight(135),
    '2b07': lambda: straight(180),
    '2199': lambda: straight(225),
    '2b05': lambda: straight(270),
    '2196': lambda: straight(315),
    '2195': lambda: straight(0, True),
    '2194': lambda: straight(90, True),
    '21a9': lambda: uturn(),
    '21aa': lambda: uturn(True),
    '2934': lambda: curving(True),
    '2935': lambda: curving(False),
    '1f503': lambda: circular(True),
    '1f504': lambda: circular(False),
    '1f519': lambda: word_arrow('BACK', 'left'),
    '1f51a': lambda: word_arrow('END', 'left'),
    '1f51b': lambda: word_arrow('ON!', 'both'),
    '1f51c': lambda: word_arrow('SOON', 'right'),
    '1f51d': lambda: word_arrow('TOP', 'top'),
    '1f500': shuffle,
    '1f501': repeat,
    '1f502': lambda: repeat(True),
    '25b6': lambda: av(PLAY),
    '23e9': lambda: av(FAST),
    '23ed': lambda: av(NEXT),
    '23ef': lambda: av(PLAYPAUSE),
    '25c0': lambda: av(PLAY, mirror=True),
    '23ea': lambda: av(FAST, mirror=True),
    '23ee': lambda: av(NEXT, mirror=True),
    '1f53c': lambda: av(SMALL_UP),
    '23eb': lambda: av(FAST_UP),
    '1f53d': lambda: av(SMALL_UP, rotate=180),
    '23ec': lambda: av(FAST_UP, rotate=180),
    '23f8': lambda: av(PAUSE),
    '23f9': lambda: av(STOP),
    '23fa': lambda: av(RECORD),
    '23cf': lambda: av(EJECT),
    '1f3a6': cinema,
    '1f505': lambda: on_tile(T, lambda c: [path(sun(26, 31, 13, 7), c)]),
    '1f506': lambda: on_tile(T, lambda c: [path(sun(26, 42, 16, 9), c)]),
    '1f4f6': antenna,
    '1f6dc': wireless,
    '1f4f3': vibration,
    '1f4f4': phone_off,
}
