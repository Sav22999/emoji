"""SavEmojis Color — symbols: the pen (uniform-weight strokes), a small geometric alphabet and the tiles.

Every letter, digit, kana and kanji of the symbols set is drawn here as strokes of the same weight with round ends:
straight segments become capsules, arcs and curves become smooth bands. All strokes of a glyph go into one path; every
sub-path is wound clockwise, so overlaps stay filled with the default nonzero rule (rings wind their hole the other way).

Glyph coordinates: a box `w` wide and 10 high (y down, 0 = cap line, 10 = base line), on the centre line of the stroke.
Primitives: ('L', x0, y0, x1, y1, ...) polyline of straight segments, ('A', cx, cy, r, a0, a1) arc (degrees, 0 = right,
90 = down, swept from a0 to a1), ('C', x0, y0, x1, y1, x2, y2, x3, y3) cubic, ('O', cx, cy, r) ring, ('D', x, y) dot.
"""

import math

from kit import WHITE, circle, ellipse, gloss, path, rect

# ---------------------------------------------------------------- colours of the families (base, shade)

BLUE = ('#3b8beb', '#2466c2')
INDIGO = ('#6d64f0', '#4a40c8')
PURPLE = ('#a35ee6', '#7a38c2')
ORANGE = ('#ff9c2e', '#e06f17')
RED = ('#f2445f', '#c72a43')
GREEN = ('#3cc46b', '#24974b')
TEAL = ('#1fb7a6', '#128c7e')
YELLOW = ('#ffc83a', '#ef9a1c')
SLATE = ('#56627f', '#384260')
KEY = ('#6f82a8', '#4c5c80')
BROWN = ('#b5733f', '#8a5128')
BLACK = ('#3b404c', '#20242d')
LIGHT = ('#f4f6fa', '#c6cdda')
PINK = ('#ff5c9a', '#d6367a')
DARK = '#2f3340'          # dark pictograms on white or yellow


def f(v):
    s = f'{v:.1f}'
    if s.endswith('.0'):
        s = s[:-2]
    return '0' if s == '-0' else s


def pt(p):
    return f'{f(p[0])} {f(p[1])}'


def area(poly):
    return sum(poly[i][0] * poly[(i + 1) % len(poly)][1] - poly[(i + 1) % len(poly)][0] * poly[i][1]
               for i in range(len(poly)))


# ---------------------------------------------------------------- stroke outlines (final coordinates)

def dot_d(c, r):
    return f'M{f(c[0] - r)} {f(c[1])}A{f(r)} {f(r)} 0 1 1 {f(c[0] + r)} {f(c[1])}A{f(r)} {f(r)} 0 1 1 {f(c[0] - r)} {f(c[1])}Z'


def ring_d(c, r, h):
    ro, ri = r + h, r - h
    out = dot_d(c, ro)
    out += (f'M{f(c[0] - ri)} {f(c[1])}A{f(ri)} {f(ri)} 0 1 0 {f(c[0] + ri)} {f(c[1])}'
            f'A{f(ri)} {f(ri)} 0 1 0 {f(c[0] - ri)} {f(c[1])}Z')
    return out


def capsule_d(p0, p1, h):
    dx, dy = p1[0] - p0[0], p1[1] - p0[1]
    ln = math.hypot(dx, dy)
    if ln < 1e-6:
        return dot_d(p0, h)
    nx, ny = -dy / ln * h, dx / ln * h
    a, b = (p0[0] + nx, p0[1] + ny), (p1[0] + nx, p1[1] + ny)
    c, d = (p1[0] - nx, p1[1] - ny), (p0[0] - nx, p0[1] - ny)
    if area([a, b, c, d]) < 0:
        a, b, c, d = d, c, b, a
    return f'M{pt(a)}L{pt(b)}A{f(h)} {f(h)} 0 0 1 {pt(c)}L{pt(d)}A{f(h)} {f(h)} 0 0 1 {pt(a)}Z'


def band_d(pts, h):
    """A smooth band along a sampled curve (no sharp corners), round ends."""
    if len(pts) == 2:
        return capsule_d(pts[0], pts[1], h)
    n = len(pts)
    left, right = [], []
    for i, p in enumerate(pts):
        def unit(a, b):
            dx, dy = b[0] - a[0], b[1] - a[1]
            ln = math.hypot(dx, dy) or 1
            return dx / ln, dy / ln
        if i == 0:
            d = unit(pts[0], pts[1]); m = 1
        elif i == n - 1:
            d = unit(pts[-2], pts[-1]); m = 1
        else:
            u, v = unit(pts[i - 1], p), unit(p, pts[i + 1])
            d = (u[0] + v[0], u[1] + v[1])
            ln = math.hypot(*d) or 1
            d = (d[0] / ln, d[1] / ln)
            m = 1 / max(.5, d[0] * u[0] + d[1] * u[1])
        nx, ny = -d[1] * h * m, d[0] * h * m
        left.append((p[0] + nx, p[1] + ny))
        right.append((p[0] - nx, p[1] - ny))
    if area(left + right[::-1]) < 0:
        left, right = right, left          # walking the other way round keeps the outline clockwise
    s = f'M{pt(left[0])}' + ''.join(f'L{pt(q)}' for q in left[1:])
    s += f'A{f(h)} {f(h)} 0 0 1 {pt(right[-1])}' + ''.join(f'L{pt(q)}' for q in right[-2::-1])
    s += f'A{f(h)} {f(h)} 0 0 1 {pt(left[0])}Z'
    return s


def arc_pts(cx, cy, r, a0, a1, step=9):
    n = max(3, int(abs(a1 - a0) / step) + 1)
    return [(cx + r * math.cos(math.radians(a0 + (a1 - a0) * i / n)), cy + r * math.sin(math.radians(a0 + (a1 - a0) * i / n)))
            for i in range(n + 1)]


def cubic_pts(p0, p1, p2, p3, n=14):
    out = []
    for i in range(n + 1):
        t = i / n
        a, b, c, d = (1 - t) ** 3, 3 * (1 - t) ** 2 * t, 3 * (1 - t) * t * t, t ** 3
        out.append((a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1]))
    return out


# ---------------------------------------------------------------- strokes in any coordinate frame

def strokes_d(items, t, ox=0, oy=0, s=1, dot=1.3):
    """Outline of a list of primitives (see the module doc), scaled by s and moved to (ox, oy); weight t."""
    h = t / 2
    X = lambda x, y: (ox + x * s, oy + y * s)  # noqa: E731
    out = ''
    for it in items:
        k, v = it[0], it[1:]
        if k in ('L', 'Z'):
            ps = [X(v[i], v[i + 1]) for i in range(0, len(v), 2)]
            if k == 'Z':
                ps.append(ps[0])
            for a, b in zip(ps, ps[1:]):
                out += capsule_d(a, b, h)
        elif k == 'A':
            cx, cy, r, a0, a1 = v
            out += band_d([X(x, y) for x, y in arc_pts(cx, cy, r, a0, a1)], h)
        elif k == 'C':
            out += band_d([X(x, y) for x, y in cubic_pts(*(v[i:i + 2] for i in range(0, 8, 2)))], h)
        elif k == 'O':
            out += ring_d(X(v[0], v[1]), v[2] * s, h)
        elif k == 'D':
            out += dot_d(X(v[0], v[1]), h * (v[2] if len(v) > 2 else dot))
        elif k == 'P':       # a filled closed polygon (clockwise)
            ps = [X(v[i], v[i + 1]) for i in range(0, len(v), 2)]
            if area(ps) < 0:
                ps = ps[::-1]
            out += f'M{pt(ps[0])}' + ''.join(f'L{pt(q)}' for q in ps[1:]) + 'Z'
    return out


# ---------------------------------------------------------------- the alphabet

def _stadium(x0=0, w=6, top=0, bottom=10):
    r = w / 2
    return [('A', x0 + r, top + r, r, 180, 360), ('L', x0 + w, top + r, x0 + w, bottom - r),
            ('A', x0 + r, bottom - r, r, 0, 180), ('L', x0, bottom - r, x0, top + r)]


def _box(x0, y0, x1, y1):
    return ('Z', x0, y0, x1, y0, x1, y1, x0, y1)


# name: (width, primitives)
GLYPHS = {
    'A': (7, [('L', 0, 10, 3.5, 0, 7, 10), ('L', 1.4, 6.6, 5.6, 6.6)]),
    'B': (6, [('L', 0, 0, 0, 10), ('L', 0, 0, 3, 0), ('A', 3, 2.5, 2.5, -90, 90), ('L', 3, 5, 0, 5),
              ('L', 0, 5, 3.3, 5), ('A', 3.3, 7.5, 2.5, -90, 90), ('L', 3.3, 10, 0, 10)]),
    'C': (6, [('A', 3, 3, 3, 180, 330), ('L', 0, 3, 0, 7), ('A', 3, 7, 3, 30, 180)]),
    'D': (6, [('L', 3, 0, 0, 0, 0, 10, 3, 10), ('A', 3, 3, 3, -90, 0), ('L', 6, 3, 6, 7), ('A', 3, 7, 3, 0, 90)]),
    'E': (5.5, [('L', 5.5, 0, 0, 0, 0, 10, 5.5, 10), ('L', 0, 5, 4.6, 5)]),
    'F': (5.5, [('L', 5.5, 0, 0, 0, 0, 10), ('L', 0, 5, 4.6, 5)]),
    'G': (6, [('A', 3, 3, 3, 180, 330), ('L', 0, 3, 0, 7), ('A', 3, 7, 3, 0, 180), ('L', 6, 7, 6, 5.4, 3.4, 5.4)]),
    'H': (6, [('L', 0, 0, 0, 10), ('L', 6, 0, 6, 10), ('L', 0, 5, 6, 5)]),
    'I': (0, [('L', 0, 0, 0, 10)]),
    'J': (5, [('L', 5, 0, 5, 7.5), ('A', 2.5, 7.5, 2.5, 0, 160)]),
    'K': (6, [('L', 0, 0, 0, 10), ('L', 5.8, 0, 0, 6.4), ('L', 2.3, 4, 6, 10)]),
    'L': (5, [('L', 0, 0, 0, 10, 5, 10)]),
    'M': (8, [('L', 0, 10, 0, 0, 4, 6.4, 8, 0, 8, 10)]),
    'N': (6, [('L', 0, 10, 0, 0, 6, 10, 6, 0)]),
    'O': (6, _stadium()),
    'P': (6, [('L', 0, 10, 0, 0, 3, 0), ('A', 3, 3, 3, -90, 90), ('L', 3, 6, 0, 6)]),
    'Q': (6, _stadium() + [('L', 3.8, 7.2, 6.4, 10.4)]),
    'R': (6, [('L', 0, 10, 0, 0, 3, 0), ('A', 3, 3, 3, -90, 90), ('L', 3, 6, 0, 6), ('L', 2.8, 6, 6, 10)]),
    'S': (6, [('A', 3, 2.5, 2.5, 330, 90), ('A', 3, 7.5, 2.5, 270, 510)]),
    'T': (6, [('L', 0, 0, 6, 0), ('L', 3, 0, 3, 10)]),
    'U': (6, [('L', 0, 0, 0, 7), ('A', 3, 7, 3, 180, 0), ('L', 6, 7, 6, 0)]),
    'V': (7, [('L', 0, 0, 3.5, 10, 7, 0)]),
    'W': (9, [('L', 0, 0, 2.2, 10, 4.5, 2.4, 6.8, 10, 9, 0)]),
    'X': (6, [('L', 0, 0, 6, 10), ('L', 6, 0, 0, 10)]),
    'Y': (6, [('L', 0, 0, 3, 5, 6, 0), ('L', 3, 5, 3, 10)]),
    'Z': (6, [('L', 0, 0, 6, 0, 0, 10, 6, 10)]),
    '0': (6, _stadium()),
    '1': (3.4, [('L', 0, 2.2, 3, 0, 3, 10)]),
    '2': (6, [('A', 3, 3, 3, 195, 380), ('L', 5.64, 4.03, 0, 10, 6, 10)]),
    '3': (6, [('A', 3, 2.5, 2.5, 200, 450), ('A', 3, 7.5, 2.5, 270, 520)]),
    '4': (6, [('L', 4.6, 10, 4.6, 0, 0, 7, 6, 7)]),
    '5': (6, [('L', 5.6, 0, 0.8, 0, 0.6, 4.6), ('A', 2.9, 6.9, 3.1, 228, 495)]),
    '6': (6, [('O', 3, 7, 3), ('C', 0, 7, 0, 3.4, 1.8, 0.4, 4.8, 0.1)]),
    '7': (6, [('L', 0, 0, 6, 0, 2, 10)]),
    '8': (6, [('O', 3, 2.45, 2.45), ('O', 3, 7.3, 2.7)]),
    '9': (6, [('O', 3, 3, 3), ('C', 6, 3, 6, 6.6, 4.2, 9.6, 1.2, 9.9)]),
    '!': (0, [('L', 0, 0, 0, 6.2), ('D', 0, 9.5)]),
    '?': (6, [('A', 3, 2.9, 2.9, 195, 450), ('L', 3, 5.8, 3, 6.6), ('D', 3, 9.5)]),
    '#': (6.4, [('L', 2.4, 0.6, 1.6, 9.4), ('L', 5.2, 0.6, 4.4, 9.4), ('L', 0.2, 3.4, 6.4, 3.4), ('L', 0, 6.6, 6.2, 6.6)]),
    '*': (7, [('L', 3.5, 1.2, 3.5, 8.8), ('L', .2, 3.1, 6.8, 6.9), ('L', .2, 6.9, 6.8, 3.1)]),
    '$': (6, [('A', 3, 3, 2.3, 320, 90), ('A', 3, 7.6, 2.3, 270, 500), ('L', 3, -.6, 3, 10.6)]),
    '%': (7, [('O', 1.6, 1.8, 1.6), ('O', 5.4, 8.2, 1.6), ('L', 6.4, 0.2, 0.6, 9.8)]),
    '&': (7, [('C', 7, 10, 3.4, 6.4, .6, 3.6, 2.4, .8), ('C', 2.4, .8, 3.6, -.8, 6.4, 1.2, 3.8, 3.8),
              ('C', 3.8, 3.8, .4, 6, -.4, 9, 2.6, 9.9), ('C', 2.6, 9.9, 4.6, 10.4, 6.2, 8.4, 6.8, 6.4)]),
    'a': (6, [('O', 3, 7, 3), ('L', 6, 4, 6, 10)]),
    'b': (6, [('L', 0, 0, 0, 10), ('O', 3, 7, 3)]),
    'c': (5.6, [('A', 3, 7, 3, 320, 40)]),
    'd': (6, [('O', 3, 7, 3), ('L', 6, 0, 6, 10)]),
    'i': (0, [('D', 0, 0.6), ('L', 0, 3.6, 0, 10)]),
    # kana and kanji (box 10 x 10)
    'ココ': (10, [('L', 0, 2, 3.8, 2, 3.8, 8.4, 0, 8.4), ('L', 6.2, 2, 10, 2, 10, 8.4, 6.2, 8.4)]),
    'サ': (10, [('L', 0, 3.4, 10, 3.4), ('L', 2.8, .4, 2.8, 6.6), ('L', 7.2, .4, 7.2, 5.4),
                ('C', 7.2, 5.4, 7.2, 8.2, 5.8, 9.6, 3.2, 10)]),
    '月': (8, [('C', 1, .4, 1, 6, .8, 8.4, -.6, 10), ('L', 1, .4, 7.4, .4, 7.4, 10, 6, 9.4), ('L', 1, 3.6, 7.4, 3.6),
              ('L', 1, 6.6, 7.4, 6.6)]),
    '有': (10, [('L', 0, 2.4, 10, 2.4), ('C', 5, 0, 4.4, 3.6, 2.6, 7, .2, 9.4), ('L', 3.6, 4.8, 3.6, 10),
               ('L', 3.6, 4.8, 8.8, 4.8, 8.8, 10, 7.6, 9.4), ('L', 3.6, 6.5, 8.8, 6.5), ('L', 3.6, 8.2, 8.8, 8.2)]),
    '指': (10, [('L', 0, 3, 3.8, 3), ('L', 2, 0, 2, 9.8, 0.8, 9), ('L', 0, 7.4, 3.8, 5.6),
               ('L', 9, .4, 5.4, 2), ('L', 5.4, 0, 5.4, 3.6, 9.8, 3.6),
               _box(5.4, 5.4, 9.6, 10), ('L', 5.4, 7.7, 9.6, 7.7)]),
    '得': (10, [('L', 2.6, 0, .2, 2.4), ('L', 2.8, 2.8, .2, 5.4), ('L', 1.8, 4.4, 1.8, 10),
               _box(4.6, .2, 9.2, 3.8), ('L', 4.6, 2, 9.2, 2), ('L', 3.8, 5.3, 10, 5.3), ('L', 3.8, 7.1, 10, 7.1),
               ('L', 8.4, 5.4, 8.4, 10, 7.2, 9.4), ('D', 5.6, 8.6, 1.1)]),
    '割': (10, [('L', 3, 0, 3, 1.4), ('L', .4, 2.8, .4, 1.4, 5.6, 1.4, 5.6, 2.8), ('L', 1, 3.4, 5, 3.4),
               ('L', 1.4, 4.8, 4.6, 4.8), ('L', .2, 6.2, 5.8, 6.2), ('L', 3, 2.2, 3, 6.2), _box(1.2, 7.6, 4.8, 10),
               ('L', 7.3, 1.6, 7.3, 7.6), ('L', 9.6, 0, 9.6, 10, 8.4, 9.4)]),
    '無': (10, [('L', 2.4, 0, .8, 2.4), ('L', 1.6, 1.5, 9, 1.5), ('L', .3, 4, 9.7, 4), ('L', .8, 6.4, 9.2, 6.4),
               ('L', 3.2, 1.5, 3.2, 6.4), ('L', 5, 1.5, 5, 6.4), ('L', 6.8, 1.5, 6.8, 6.4),
               ('L', 1, 8.3, .3, 9.8), ('L', 3.4, 8.3, 3.8, 9.8), ('L', 6.2, 8.3, 6.6, 9.8), ('L', 8.6, 8.3, 9.6, 9.8)]),
    '禁': (10, [('L', .2, 1.8, 4.4, 1.8), ('L', 2.3, 0, 2.3, 5), ('L', 2.3, 2.2, .3, 4.4), ('L', 2.5, 2.6, 4, 3.8),
               ('L', 5.6, 1.8, 9.8, 1.8), ('L', 7.7, 0, 7.7, 5), ('L', 7.6, 2.2, 5.6, 4.6), ('L', 7.8, 2.2, 9.8, 4.4),
               ('L', 2.4, 6, 7.6, 6), ('L', .6, 7.6, 9.4, 7.6), ('L', 5, 7.6, 5, 10, 4, 9.4),
               ('L', 2.8, 8.6, 1.2, 9.9), ('L', 7.2, 8.6, 8.8, 9.9)]),
    '可': (10, [('L', 0, 1, 10, 1), _box(1.4, 3.4, 5.4, 7.2), ('L', 7.9, 1, 7.9, 10, 6.4, 9.2)]),
    '申': (10, [_box(1.2, 2, 8.8, 7.8), ('L', 1.2, 4.9, 8.8, 4.9), ('L', 5, 0, 5, 10)]),
    '合': (10, [('L', 5, 0, .2, 4.4), ('L', 5, 0, 9.8, 4.4), ('L', 2.8, 4.9, 7.2, 4.9), _box(2, 6.8, 8, 10)]),
    '空': (10, [('L', 5, 0, 5, 1.4), ('L', .6, 3, .6, 1.6, 9.4, 1.6, 9.4, 3), ('L', 3.8, 3.2, 1.6, 5.2),
               ('L', 6.2, 3.2, 8.6, 5.2), ('L', 2, 6.6, 8, 6.6), ('L', 5, 6.6, 5, 9.8), ('L', .6, 9.8, 9.4, 9.8)]),
    '祝': (10, [('L', 1.6, 0, 2.2, 1), ('L', .3, 2.4, 3.6, 2.4, .3, 6.2), ('L', 2.2, 4.4, 2.2, 10), ('L', 2.8, 5.4, 3.8, 6.6),
               _box(5.2, .6, 9.4, 4.6), ('C', 6.4, 4.8, 6.4, 7.6, 5.8, 9, 4.4, 9.8), ('L', 8.2, 4.8, 8.2, 9.4, 10, 9.4, 10, 8.2)]),
    '秘': (10, [('L', 3.6, 0, .6, 1), ('L', .2, 3, 4.2, 3), ('L', 2.2, .6, 2.2, 10), ('L', 2.2, 3.6, .2, 7.4),
               ('L', 2.5, 4.4, 4, 6.2), ('L', 6, .4, 6.8, 1.6), ('L', 6.6, 3.2, 6.6, 8.8, 9.6, 8.8, 9.6, 7.4),
               ('L', 9.6, 1.6, 5, 9.6), ('L', 4.8, 4.8, 5.1, 6.6), ('L', 9.6, 4.4, 10, 6)]),
    '営': (10, [('L', 2, 0, 2.8, 1.3), ('L', 5, 0, 5, 1.3), ('L', 8, 0, 7.2, 1.3), ('L', .6, 3.6, .6, 2.2, 9.4, 2.2, 9.4, 3.6),
               _box(3, 3.8, 7, 6), _box(2.2, 7.4, 7.8, 10)]),
    '満': (10, [('L', .4, .6, 1.6, 1.6), ('L', .2, 3.8, 1.4, 4.8), ('L', .4, 9.8, 1.8, 6.8), ('L', 3, 1.4, 10, 1.4),
               ('L', 5, 0, 5, 2.6), ('L', 8, 0, 8, 2.6), ('L', 3.2, 3.7, 9.8, 3.7), ('L', 6.5, 3.7, 6.5, 5.4),
               ('L', 3.6, 10, 3.6, 5.6, 9.4, 5.6, 9.4, 10), ('L', 5.4, 7, 5.4, 9.2, 7.6, 9.2, 7.6, 7)]),
}


def glyph_d(ch, ox, oy, s, t, glyphs=None):
    return strokes_d((glyphs or GLYPHS)[ch][1], t, ox, oy, s)


def text_d(text, cx, cy, size, t, max_w=None, gap=None, glyphs=None):
    """A word centred on (cx, cy): `size` = visual cap height (stroke included), weight t, shrunk to max_w if needed."""
    g = glyphs or GLYPHS
    chars = text if isinstance(text, (list, tuple)) else list(text)
    gap = t * .8 if gap is None else gap
    n = len(chars)
    ws = [g[c][0] for c in chars]
    s = (size - t) / 10
    total = sum(ws) * s + n * t + gap * (n - 1)
    if max_w and total > max_w and sum(ws):
        s = (max_w - n * t - gap * (n - 1)) / sum(ws)
        total = max_w
    x = cx - total / 2
    oy = cy - 5 * s
    out = ''
    for c, w in zip(chars, ws):
        out += glyph_d(c, x + t / 2, oy, s, t, g)
        x += w * s + t + gap
    return out


# ---------------------------------------------------------------- tiles and helpers

CX = CY = 61          # centre of a tile face


def tile(colors, x=6, size=116, r=26, shine=True):
    base, shade = colors
    k = size / 116
    out = [rect(x, x, size, size, r, shade), rect(x + k, x + k, size - 8 * k, size - 8 * k, r - 3 * k, base)]
    if shine:
        out += [gloss(x + 30 * k, x + 18 * k, 21 * k, 8 * k, -24, .45), circle(x + 12 * k, x + 36 * k, 3.2 * k, WHITE, .35)]
    return out


def disc(colors, cx=64, cy=64, r=58, shine=True):
    base, shade = colors
    k = r / 58
    out = [circle(cx, cy, r, shade), circle(cx - 3 * k, cy - 3.5 * k, r - 4.5 * k, base)]
    if shine:
        out += [gloss(cx - 24 * k, cy - 34 * k, 19 * k, 10 * k, -32, .5), circle(cx - 40 * k, cy - 14 * k, 4 * k, WHITE, .35)]
    return out


def ink(d, fill=WHITE, shade=None, off=2.5):
    """A path with its darker copy moved down-right (volume)."""
    out = []
    if shade:
        out.append(path(d, shade, transform=f'translate({f(off)} {f(off)})'))
    out.append(path(d, fill))
    return out


def group(parts, transform):
    return f'<g transform="{transform}">' + ''.join(parts) + '</g>'


def emboss(draw, fill=WHITE, shade=None, off=2.5):
    """draw(fill) -> [elements]; returns the shade copy (moved down-right) and the drawing."""
    out = []
    if shade:
        out.append(group(draw(shade), f'translate({f(off)} {f(off)})'))
    return out + draw(fill)


def on_tile(colors, draw, fill=WHITE, off=2.5):
    return tile(colors) + emboss(draw, fill, colors[1], off)


def word_tile(colors, word, size=44, t=8.5, max_w=86, cy=CY):
    return tile(colors) + ink(text_d(word, CX, cy, size, t, max_w), WHITE, colors[1])


# ---------------------------------------------------------------- filled shapes with round corners

def inset(pts, dist):
    """A convex polygon with every edge moved inwards by dist."""
    if area(pts) < 0:
        pts = pts[::-1]
    n = len(pts)
    lines = []
    for i in range(n):
        a, b = pts[i], pts[(i + 1) % n]
        dx, dy = b[0] - a[0], b[1] - a[1]
        ln = math.hypot(dx, dy) or 1
        nx, ny = -dy / ln * dist, dx / ln * dist        # inwards for a clockwise (screen) polygon
        lines.append(((a[0] + nx, a[1] + ny), (dx, dy)))
    out = []
    for i in range(n):
        (p, r), (q, s_) = lines[i - 1], lines[i]
        den = r[0] * s_[1] - r[1] * s_[0]
        if abs(den) < 1e-9:
            out.append(q)
            continue
        t = ((q[0] - p[0]) * s_[1] - (q[1] - p[1]) * s_[0]) / den
        out.append((p[0] + r[0] * t, p[1] + r[1] * t))
    return out


def round_poly_d(pts, rr):
    """A convex polygon whose corners are rounded with radius rr (it keeps its outer size): the polygon moved
    inwards by rr plus a round-ended outline of weight 2 rr around it."""
    inner = inset(pts, rr)
    flat = [c for p in inner for c in p]
    return strokes_d([('P', *flat)], 0) + strokes_d([('Z', *flat)], 2 * rr)


def tri_d(pts, rr=5):
    return round_poly_d(pts, rr)


def head_pts(tip, ux, uy, hw, hl):
    """Arrow head: tip and direction (unit vector) -> triangle."""
    bx, by = tip[0] - ux * hl, tip[1] - uy * hl
    return [tip, (bx - uy * hw, by + ux * hw), (bx + uy * hw, by - ux * hw)]


def arrow_d(p0, p1, t=14, hw=None, hl=None, rr=4, both=False):
    """A straight arrow from p0 to the tip p1 (both=True: a head at each end)."""
    hw = hw or t * 1.6
    hl = hl or t * 1.9
    dx, dy = p1[0] - p0[0], p1[1] - p0[1]
    ln = math.hypot(dx, dy)
    ux, uy = dx / ln, dy / ln
    a = (p0[0] + ux * hl * .6, p0[1] + uy * hl * .6) if both else p0
    b = (p1[0] - ux * hl * .6, p1[1] - uy * hl * .6)
    out = capsule_d(a, b, t / 2) + tri_d(head_pts(p1, ux, uy, hw, hl), rr)
    if both:
        out += tri_d(head_pts(p0, -ux, -uy, hw, hl), rr)
    return out


def curve_arrow_d(pts, t=12, hw=None, hl=None, rr=4):
    """An arrow along a sampled curve (list of points); the head at the end."""
    hw = hw or t * 1.6
    hl = hl or t * 1.9
    tip = pts[-1]
    # cut the curve where the head begins
    acc, cut = 0, len(pts) - 1
    for i in range(len(pts) - 1, 0, -1):
        acc += math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])
        cut = i - 1
        if acc >= hl * .7:
            break
    body = pts[:cut + 1]
    ref = pts[max(0, cut)]
    dx, dy = tip[0] - ref[0], tip[1] - ref[1]
    ln = math.hypot(dx, dy) or 1
    out = band_d(body, t / 2) if len(body) > 1 else ''
    return out + tri_d(head_pts(tip, dx / ln, dy / ln, hw, hl), rr)


def sector_d(cx, cy, r0, r1, a0, a1):
    p = lambda r, a: (cx + r * math.cos(math.radians(a)), cy + r * math.sin(math.radians(a)))  # noqa: E731
    large = 1 if abs(a1 - a0) > 180 else 0
    return (f'M{pt(p(r1, a0))}A{f(r1)} {f(r1)} 0 {large} 1 {pt(p(r1, a1))}L{pt(p(r0, a1))}'
            f'A{f(r0)} {f(r0)} 0 {large} 0 {pt(p(r0, a0))}Z')


def crescent_d(c1, r1, c2, r2):
    """The part of circle 1 outside circle 2 (the two circles must cross)."""
    dx, dy = c2[0] - c1[0], c2[1] - c1[1]
    d = math.hypot(dx, dy)
    a = (r1 * r1 - r2 * r2 + d * d) / (2 * d)
    hh = math.sqrt(max(0, r1 * r1 - a * a))
    mx, my = c1[0] + dx * a / d, c1[1] + dy * a / d
    p = (mx + dy * hh / d, my - dx * hh / d)
    q = (mx - dy * hh / d, my + dx * hh / d)
    return f'M{pt(p)}A{f(r1)} {f(r1)} 0 1 0 {pt(q)}A{f(r2)} {f(r2)} 0 0 1 {pt(p)}Z'


def star_d(cx, cy, ro, ri, n=5, start=-90, rr=0):
    pts = []
    for i in range(n * 2):
        r = ro if i % 2 == 0 else ri
        a = math.radians(start + i * 180 / n)
        pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    if not rr:
        return strokes_d([('P', *[c for p in pts for c in p])], 0)
    from kit import rounded_polygon
    return rounded_polygon(pts, rr)


def rot(points, angle, cx=CX, cy=CY):
    a = math.radians(angle)
    c, s = math.cos(a), math.sin(a)
    return [(cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c) for x, y in points]
