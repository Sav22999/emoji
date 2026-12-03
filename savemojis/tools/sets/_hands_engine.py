"""SavEmojis Color — the hand engine shared by the hand drawings (see hands.py).

One hand construction for every gesture: a palm, four fingers and a thumb, each a rounded shape in the hand's own
coordinates (palm view, fingers up, thumb on the left). A gesture only says which fingers are up or folded, their
angles and the thumb pose; the whole hand is then turned, mirrored and scaled with one transform. Every piece gets
its darker shade copy moved down/right in page coordinates (so the light always comes from the top left, whatever
the rotation), and the pieces are stacked so that each finger shows a thin dark rim over its neighbour.
"""

import math

from kit import *  # noqa: F401,F403

SHADE_OFF = (3, 3.5)

# ---------------------------------------------------------------- 2D affine matrices (a, b, c, d, e, f) as in SVG

I = (1, 0, 0, 1, 0, 0)


def mul(m, n):
    a1, b1, c1, d1, e1, f1 = m
    a2, b2, c2, d2, e2, f2 = n
    return (a1 * a2 + c1 * b2, b1 * a2 + d1 * b2, a1 * c2 + c1 * d2, b1 * c2 + d1 * d2,
            a1 * e2 + c1 * f2 + e1, b1 * e2 + d1 * f2 + f1)


def chain(*ms):
    out = I
    for m in ms:
        out = mul(out, m)
    return out


def T(x, y):
    return (1, 0, 0, 1, x, y)


def R(deg):
    a = math.radians(deg)
    c, s = math.cos(a), math.sin(a)
    return (c, s, -s, c, 0, 0)


def S(sx, sy=None):
    return (sx, 0, 0, sx if sy is None else sy, 0, 0)


def apply(m, x, y):
    a, b, c, d, e, f = m
    return a * x + c * y + e, b * x + d * y + f


def mstr(m):
    return 'matrix(' + ' '.join(num(v) for v in m) + ')'


def mscale(m):
    a, b, c, d, _, _ = m
    return math.sqrt(abs(a * d - b * c))


# ---------------------------------------------------------------- colours

def mix(c1, c2, k):
    p = [int(c1[i:i + 2], 16) for i in (1, 3, 5)]
    q = [int(c2[i:i + 2], 16) for i in (1, 3, 5)]
    return '#' + ''.join(f'{round(a + (b - a) * k):02x}' for a, b in zip(p, q))


def skin(tone):
    base, shade = TONES[tone]
    return base, shade, mix(base, '#fff6ee', .45)      # base, shade, nail


# ---------------------------------------------------------------- pieces

class Piece:
    """A shape in piece coordinates, placed in the hand by M. kind: cap (w, L) | rr (x, y, w, h, rx) | ell (cx, cy, rx, ry)
    | path (d, cx, cy, size)."""

    def __init__(self, kind, geom, M=I, z=0, colors=None, nail=False, shine=False, shade=True, nail_color=None, key=None):
        self.kind, self.geom, self.M, self.z = kind, geom, M, z
        self.colors, self.nail, self.shine, self.shade = colors, nail, shine, shade
        self.nail_color, self.key = nail_color, key

    def center(self):
        g = self.geom
        if self.kind == 'cap':
            return 0, -g[1] / 2
        if self.kind == 'rr':
            return g[0] + g[2] / 2, g[1] + g[3] / 2
        if self.kind == 'ell':
            return g[0], g[1]
        return g[1], g[2]

    def size(self):
        g = self.geom
        return {'cap': lambda: g[0], 'rr': lambda: min(g[2], g[3]), 'ell': lambda: min(g[2], g[3]) * 2,
                'path': lambda: g[3]}[self.kind]()

    def outline(self):
        """Some points of the outline (piece coordinates), to measure the drawing."""
        g = self.geom
        if self.kind == 'cap':
            w, L = g
            r = w / 2
            pts = [(r * math.cos(math.radians(t)), -L + r - r * math.sin(math.radians(t))) for t in range(0, 181, 20)]
            return pts + [(-r, -r), (r, -r), (-r * .7, -r * .3), (r * .7, -r * .3), (0, 0)]
        if self.kind == 'rr':
            x, y, w, h, rx = g
            return [(x + rx * .3, y + rx * .3), (x + w - rx * .3, y + rx * .3), (x + rx * .3, y + h - rx * .3),
                    (x + w - rx * .3, y + h - rx * .3), (x + w / 2, y), (x + w / 2, y + h), (x, y + h / 2), (x + w, y + h / 2)]
        if self.kind == 'ell':
            cx, cy, rx, ry = g
            return [(cx + rx * math.cos(math.radians(t)), cy + ry * math.sin(math.radians(t))) for t in range(0, 360, 20)]
        return g[4] if len(g) > 4 else [(g[1] - g[3] / 2, g[2] - g[3] / 2), (g[1] + g[3] / 2, g[2] + g[3] / 2)]

    def element(self, fill, m, opacity=None):
        g, t = self.geom, mstr(m)
        if self.kind == 'cap':
            w, L = g
            return f'<rect x="{num(-w / 2)}" y="{num(-L)}" width="{num(w)}" height="{num(L)}" rx="{num(w / 2)}"{attrs(fill, opacity, t)}/>'
        if self.kind == 'rr':
            x, y, w, h, rx = g
            return f'<rect x="{num(x)}" y="{num(y)}" width="{num(w)}" height="{num(h)}" rx="{num(rx)}"{attrs(fill, opacity, t)}/>'
        if self.kind == 'ell':
            cx, cy, rx, ry = g
            return f'<ellipse cx="{num(cx)}" cy="{num(cy)}" rx="{num(rx)}" ry="{num(ry)}"{attrs(fill, opacity, t)}/>'
        return f'<path d="{g[0]}"{attrs(fill, opacity, t)}/>'


def cap(base, angle, w, L, z, **kw):
    """A finger-like capsule: its base end at `base`, pointing at `angle` (0 = up, positive = clockwise)."""
    return Piece('cap', (w, L), chain(T(*base), R(angle)), z, **kw)


def bbox(pieces, G):
    xs, ys = [], []
    for p in pieces:
        m = mul(G, p.M)
        for x, y in p.outline():
            gx, gy = apply(m, x, y)
            xs.append(gx)
            ys.append(gy)
    return min(xs), min(ys), max(xs), max(ys)


def fit(pieces, G, box=(7, 7, 118, 117), grow=1.25, shrink=True):
    """G, moved (and scaled, at most by `grow`) so that the drawing sits in the middle of the box."""
    x0, y0, x1, y1 = bbox(pieces, G)
    bx0, by0, bx1, by1 = box
    k = min((bx1 - bx0) / (x1 - x0), (by1 - by0) / (y1 - y0))
    k = min(k, grow) if shrink or k > 1 else 1
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    return chain(T((bx0 + bx1) / 2, (by0 + by1) / 2), S(k), T(-cx, -cy), G)


def render(pieces, G, colors):
    """SVG elements of the pieces, placed on the page by G. colors = (base, shade, nail) for pieces without own colours."""
    out = []
    sh = T(*SHADE_OFF)
    items = []
    for p in pieces:
        m = mul(G, p.M)
        cx, cy = apply(m, *p.center())
        items.append((p.z, -(cx + cy) if p.key is None else p.key, len(items), p, m))
    for z, _, _, p, m in sorted(items, key=lambda t: (t[0], t[1], t[2])):
        base, shade = (p.colors or colors)[:2]
        if p.shade:
            out.append(p.element(shade, mul(sh, m)))
        out.append(p.element(base, m))
        if p.nail and p.kind == 'cap':
            w, L = p.geom
            nc = p.nail_color or colors[2]
            out.append(Piece('rr', (-w * .3, -L + w * .16, w * .6, w * .74, w * .29)).element(nc, m))
        if p.shine:
            out.append(shine_of(p, m))
    return out


def shine_of(p, m):
    """A white glass shine on the side of the piece that faces the top left of the page."""
    k = mscale(m)
    if p.kind == 'cap':
        w, L = p.geom
        best = None
        for s in (1, -1):
            gx, gy = apply(m, s * w * .2, -L * .62)
            if best is None or gx + gy < best[0] + best[1]:
                best = (gx, gy)
        ax, ay = apply(m, 0, -1)
        ox, oy = apply(m, 0, 0)
        ang = math.degrees(math.atan2(ay - oy, ax - ox)) + 90
        return ellipse(best[0], best[1], w * .14 * k, min(L * .2, 9) * k, WHITE, .45, ang)
    cx, cy = p.center()
    gx, gy = apply(m, cx, cy)
    r = p.size() * k
    return ellipse(gx - r * .2, gy - r * .22, r * .2, r * .11, WHITE, .5, -35)


# ---------------------------------------------------------------- the hand

# palm view, fingers up, thumb on the left: base point, width, length
FINGERS = {
    'i': ((-18.5, -17), 13.6, 40),
    'm': ((-6.2, -19), 14, 45),
    'r': ((6.2, -18), 13.6, 41),
    'l': ((18, -14.5), 12.4, 32),
}
ORDER = 'imrl'
PALM_PTS = [(-26.5, -24), (26, -22), (22.5, 30), (-20.5, 30)]
PALM_D = rounded_polygon(PALM_PTS, 13)
SPREAD = {'i': -13, 'm': -3, 'r': 7, 'l': 17}
TOGETHER = {'i': -3, 'm': -1, 'r': 1.5, 'l': 4}


def hand(f='ffff', a=None, k=None, thumb='across', ta=None, tk=1, tb=None, view='palm', nails=None, z=None, mound=True):
    """The pieces of one hand.

    f:  one letter per finger (index, middle, ring, little): U = up, f = folded, n = hidden.
    a:  {finger: angle} (default: together), k: {finger: length factor}.
    thumb: out | across | side | up | none; ta = its angle, tk = length factor.
    view: palm (palm towards us) or back (back of the hand: nails, no palm crease).
    """
    a = dict(TOGETHER, **(a or {}))
    k = dict({c: 1 for c in ORDER}, **(k or {}))
    back = view == 'back'
    pieces = [Piece('path', (PALM_D, 0, 3, 48, [(x * .9, y * .9 + .3) for x, y in PALM_PTS]), z=2, shine=True)]
    for c, state in zip(ORDER, f):
        (bx, by), w, L = FINGERS[c]
        if state == 'U':
            zz = (z or {}).get(c, 1)
            pieces.append(cap((bx, by + 6), a[c], w, L * k[c] + 6, zz, nail=back if nails is None else nails))
        elif state == 'f':
            if back:
                pieces.append(cap((bx, by - 7), 180, w + .4, 22, 3))
            else:
                pieces.append(cap((bx, by - 8), 180, w + .6, 30 * k[c], 3))
    if thumb != 'none':
        z_t = 0 if back else 4
        if thumb == 'out':
            t = cap(tb or (-20, 11), -46 if ta is None else ta, 16, 32 * tk, z_t, nail=back)
        elif thumb == 'across':
            t = cap(tb or (-25, 8), 76 if ta is None else ta, 15.5, 40 * tk, 5)
        elif thumb == 'side':
            t = cap(tb or (-21, 12), -14 if ta is None else ta, 15, 30 * tk, z_t, nail=back)
        else:  # up: along the left edge, pointing up (for thumbs up the hand is then turned)
            t = cap(tb or (-20, 2), -90 if ta is None else ta, 16.5, 42 * tk, 5, nail=True, shine=True)
        pieces.append(t)
        if mound and not back and thumb in ('out', 'side', 'across'):
            pieces.append(Piece('ell', (-12, 15, 12, 15), R(-12), z=4))   # the mound at the base of the thumb
    return pieces


def place(cx=64, cy=66, rot=0, s=1.12, mirror=False, sx=None, sy=None, pivot=(-4, -16)):
    """The transform that puts the hand's pivot point (about the middle of the hand) at (cx, cy)."""
    flip = S(-1 if mirror else 1, 1)
    scale = S(s if sx is None else sx, s if sy is None else sy)
    return chain(T(cx, cy), R(rot), flip, scale, T(-pivot[0], -pivot[1]))


def draw_hand(tone, G, box=(7, 7, 118, 117), grow=1.25, extra=(), **kw):
    """One hand, fitted in the box. extra = more pieces in hand coordinates (props)."""
    pieces = hand(**kw) + list(extra)
    return render(pieces, fit(pieces, G, box, grow), skin(tone))


def band_d(cx, cy, r, t, a0, a1):
    """The outline of a thick arc with round ends (angles in degrees, 0 = right, 90 = down), as path data."""
    ro, ri, c = r + t / 2, r - t / 2, t / 2
    large = 1 if (a1 - a0) % 360 > 180 else 0
    p0, p1 = polar(cx, cy, ro, a0), polar(cx, cy, ro, a1)
    q1, q0 = polar(cx, cy, ri, a1), polar(cx, cy, ri, a0)
    return (f'M{num(p0[0])} {num(p0[1])}A{num(ro)} {num(ro)} 0 {large} 1 {num(p1[0])} {num(p1[1])}'
            f'A{num(c)} {num(c)} 0 0 1 {num(q1[0])} {num(q1[1])}'
            f'A{num(ri)} {num(ri)} 0 {large} 0 {num(q0[0])} {num(q0[1])}'
            f'A{num(c)} {num(c)} 0 0 1 {num(p0[0])} {num(p0[1])}Z')


def arc_piece(cx, cy, r, t, a0, a1, z, M=I, **kw):
    """A thick arc as a hand piece (a curled finger, the ring of the OK sign...)."""
    pts = [polar(cx, cy, r + s * t / 2, a0 + (a1 - a0) * i / 8) for i in range(9) for s in (-1, 1)]
    return Piece('path', (band_d(cx, cy, r, t, a0, a1), cx, cy, t, pts), M, z, **kw)


def ell_piece(cx, cy, rx, ry, z, rot=0, **kw):
    return Piece('ell', (0, 0, rx, ry), chain(T(cx, cy), R(rot)), z, **kw)


def rr_piece(x, y, w, h, rx, z, rot=0, **kw):
    """A rounded rect turned by rot around its centre."""
    cx, cy = x + w / 2, y + h / 2
    return Piece('rr', (-w / 2, -h / 2, w, h, rx), chain(T(cx, cy), R(rot)), z, **kw)


def path_piece(d, pts, z, M=I, **kw):
    xs, ys = [p[0] for p in pts], [p[1] for p in pts]
    cx, cy = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2
    return Piece('path', (d, cx, cy, min(max(xs) - min(xs), max(ys) - min(ys)), pts), M, z, **kw)


# ---------------------------------------------------------------- decorations in page coordinates

MOTION = ('#7cc3f2', '#4fa3dc')


def dash(x0, y0, x1, y1, t=6, color=MOTION[0]):
    """A short thick line with round ends (motion marks)."""
    L = math.hypot(x1 - x0, y1 - y0)
    ang = math.degrees(math.atan2(y1 - y0, x1 - x0))
    return rect(x0 - t / 2, y0 - t / 2, L + t, t, t / 2, color, rotate=(ang, x0, y0))


def rays(cx, cy, r0, r1, angles, t=6, color=MOTION[0]):
    out = []
    for a in angles:
        p, q = polar(cx, cy, r0, a), polar(cx, cy, r1, a)
        out.append(dash(p[0], p[1], q[0], q[1], t, color))
    return out
