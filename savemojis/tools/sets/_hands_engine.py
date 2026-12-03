"""SavEmojis Color — the drawing tools of the hands (see hands.py).

A hand is ILLUSTRATED, not assembled: each gesture is one continuous outline written as anchor points placed by
hand around the silhouette (fingertips, knuckles, the web of the thumb, the heel of the palm, the wrist). The points
are joined by one smooth closed curve of cubic Béziers (each anchor gets handles along the line of its neighbours,
like the smooth nodes of a drawing program; k = 0 makes a corner). Fingers are written with `finger()`, which only
places anchors along a gently curved spine that tapers to a rounded tip; everything else is placed point by point.

On top of the silhouette come only a few thin curved lines (narrow tapered shapes in a darker shade colour) where
fingers touch or fold, "front" parts (a thumb across a fist) with a soft dark edge, nails on back views and one
glass shine. The shade copy of the whole silhouette is moved down/right in PAGE coordinates and the shine is put at
the top left of the page shape, so mirrored or rotated hands keep the same light.
"""

import math

from kit import *  # noqa: F401,F403

SHADE_OFF = (3, 3.5)
EDGE_OFF = (1.5, 1.8)     # the dark edge under a front part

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


FLIP_X = S(-1, 1)
FLIP_Y = S(1, -1)


def apply(m, x, y):
    a, b, c, d, e, f = m
    return a * x + c * y + e, b * x + d * y + f


def mscale(m):
    a, b, c, d, _, _ = m
    return math.sqrt(abs(a * d - b * c))


# ---------------------------------------------------------------- colours

def mix(c1, c2, k):
    p = [int(c1[i:i + 2], 16) for i in (1, 3, 5)]
    q = [int(c2[i:i + 2], 16) for i in (1, 3, 5)]
    return '#' + ''.join(f'{round(a + (b - a) * k):02x}' for a, b in zip(p, q))


def skin(tone):
    """(base, shade, nail, line) of a skin tone."""
    base, shade = TONES[tone]
    return base, shade, mix(base, '#fff6ee', .5), mix(shade, '#3a1a00', .1)


# ---------------------------------------------------------------- contours: (start, [(c1, c2, p), ...])

def smooth(pts, closed=True, k=1.0):
    """One smooth curve through anchor points [(x, y) or (x, y, k)]; k scales the handles (0 = a corner)."""
    P = [(p[0], p[1]) for p in pts]
    K = [p[2] if len(p) > 2 else k for p in pts]
    n = len(P)
    hin, hout = [], []
    for i in range(n):
        if closed:
            a, b = P[i - 1], P[(i + 1) % n]
        else:
            a, b = P[max(i - 1, 0)], P[min(i + 1, n - 1)]
        dx, dy = b[0] - a[0], b[1] - a[1]
        L = math.hypot(dx, dy) or 1
        dx, dy = dx / L, dy / L
        lp = math.hypot(P[i][0] - a[0], P[i][1] - a[1]) * K[i] / 3
        ln = math.hypot(b[0] - P[i][0], b[1] - P[i][1]) * K[i] / 3
        hin.append((P[i][0] - dx * lp, P[i][1] - dy * lp))
        hout.append((P[i][0] + dx * ln, P[i][1] + dy * ln))
    segs = []
    for i in range(n if closed else n - 1):
        j = (i + 1) % n
        segs.append((hout[i], hin[j], P[j]))
    return P[0], segs


def transform_contour(c, M):
    start, segs = c
    return apply(M, *start), [tuple(apply(M, *p) for p in sg) for sg in segs]


def sample(c, n=6):
    """Points on the curve (for bounding boxes and thin lines)."""
    out = [c[0]]
    p0 = c[0]
    for c1, c2, p3 in c[1]:
        for i in range(1, n + 1):
            t = i / n
            u = 1 - t
            out.append((u ** 3 * p0[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t ** 3 * p3[0],
                        u ** 3 * p0[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t ** 3 * p3[1]))
        p0 = p3
    return out


def signed_area(c):
    pts = sample(c, 3)
    n = len(pts)
    return sum(pts[i][0] * pts[(i + 1) % n][1] - pts[(i + 1) % n][0] * pts[i][1] for i in range(n))


def reverse_contour(c):
    start, segs = c
    pts = [start] + [s[2] for s in segs]
    return pts[-1], [(segs[i][1], segs[i][0], pts[i]) for i in range(len(segs) - 1, -1, -1)]


def num1(v):
    s = f'{v:.1f}'
    if s.endswith('.0'):
        s = s[:-2]
    return '0' if s == '-0' else s


def d_of(cs, holes=()):
    """Path data; contours turn clockwise (they fill as their union), the ones listed in holes counter-clockwise."""
    out = []
    for i, c in enumerate(cs):
        cw = signed_area(c) > 0
        if cw == (i in holes):
            c = reverse_contour(c)
        start, segs = c
        s = f'M{num1(start[0])} {num1(start[1])}'
        for sg in segs:
            s += 'C' + ' '.join(f'{num1(x)} {num1(y)}' for x, y in sg)
        out.append(s + 'Z')
    return ''.join(out)


def ellipse_contour(cx, cy, rx, ry, rot=0):
    pts = [(math.cos(a * math.pi / 2), math.sin(a * math.pi / 2), 1.17) for a in range(4)]
    return transform_contour(smooth(pts), chain(T(cx, cy), R(rot), S(rx, ry)))


# ---------------------------------------------------------------- drawing helpers (anchor points)

def unit(dx, dy):
    L = math.hypot(dx, dy) or 1
    return dx / L, dy / L


def quad(p0, c, p1, t):
    u = 1 - t
    return (u * u * p0[0] + 2 * u * t * c[0] + t * t * p1[0], u * u * p0[1] + 2 * u * t * c[1] + t * t * p1[1])


def quad_tan(p0, c, p1, t):
    return unit(2 * (1 - t) * (c[0] - p0[0]) + 2 * t * (p1[0] - c[0]), 2 * (1 - t) * (c[1] - p0[1]) + 2 * t * (p1[1] - c[1]))


def finger(base, tip, w0, w1, bend=0, at=(.3, .68), knuckle=0, tipk=1.18, side=None):
    """Anchors of a finger from its base (centre, where it leaves the hand) to its tip (the very end), in the order
    of a clockwise outline: up the left side, round the tip, down the right side. w0/w1: width at the base and near
    the tip; bend: how much the spine bows (positive = towards the finger's right); knuckle: extra width at the
    middle joint. side = 'l' or 'r' keeps only that side (with the tip)."""
    dx, dy = unit(tip[0] - base[0], tip[1] - base[1])
    r1 = w1 / 2
    end = (tip[0] - dx * r1, tip[1] - dy * r1)          # the spine ends at the centre of the round tip
    mid = ((base[0] + end[0]) / 2 - dy * bend, (base[1] + end[1]) / 2 + dx * bend)

    def at_s(s):
        p = quad(base, mid, end, s)
        tx, ty = quad_tan(base, mid, end, s)
        w = w0 + (w1 - w0) * s + knuckle * math.sin(math.pi * s) ** 4
        return p, (ty, -tx), w / 2

    left, right = [], []
    for s in at:
        p, (nx, ny), r = at_s(s)
        left.append((p[0] + nx * r, p[1] + ny * r))
        right.append((p[0] - nx * r, p[1] - ny * r))
    p, (nx, ny), _ = at_s(1)
    tx, ty = -ny, nx
    tipl = (p[0] + nx * r1, p[1] + ny * r1, 1.05)
    apex = (p[0] + tx * r1, p[1] + ty * r1, tipk)
    tipr = (p[0] - nx * r1, p[1] - ny * r1, 1.05)
    out = []
    if side != 'r':
        out += left
    out += [tipl, apex, tipr]
    if side != 'l':
        out += right[::-1]
    return out


def polar_pt(p, length, angle):
    """The point at `length` from p in direction `angle` (degrees, 0 = up, positive = clockwise)."""
    a = math.radians(angle)
    return p[0] + length * math.sin(a), p[1] - length * math.cos(a)


def line(pts, w=2.6, ends=.3, k=1.0):
    """A thin curved line along anchor points: a narrow shape, thickest in the middle, tapering to round ends.
    ends: the width left at the ends (a fraction), or (start, end)."""
    e0_, e1_ = ends if isinstance(ends, tuple) else (ends, ends)
    c = smooth(pts, closed=False, k=k)
    sp = sample(c, 8)
    acc = [0]
    for a, b in zip(sp, sp[1:]):
        acc.append(acc[-1] + math.hypot(b[0] - a[0], b[1] - a[1]))
    total = acc[-1] or 1
    n = max(4, min(12, int(total / 4)))
    left, right = [], []
    j = 0
    for i in range(n + 1):
        target = total * i / n
        while j < len(acc) - 2 and acc[j + 1] < target:
            j += 1
        a = sp[max(j - 1, 0)]
        b = sp[min(j + 1, len(sp) - 1)]
        tx, ty = unit(b[0] - a[0], b[1] - a[1])
        s = i / n
        e = e0_ + (e1_ - e0_) * s
        r = w / 2 * (e + (1 - e) * math.sin(math.pi * s) ** .6)
        p = sp[j] if i < n else sp[-1]
        left.append((p[0] + ty * r, p[1] - tx * r))
        right.append((p[0] - ty * r, p[1] + tx * r))
    p0, p1 = sp[0], sp[-1]
    t0 = unit(sp[1][0] - p0[0], sp[1][1] - p0[1])
    t1 = unit(p1[0] - sp[-2][0], p1[1] - sp[-2][1])
    e0 = (p0[0] - t0[0] * w / 2 * e0_, p0[1] - t0[1] * w / 2 * e0_)
    e1 = (p1[0] + t1[0] * w / 2 * e1_, p1[1] + t1[1] * w / 2 * e1_)
    return smooth([e0] + left + [e1] + right[::-1])


def arc_pts(cx, cy, r, a0, a1, n=None):
    """Anchors on a circle arc (degrees, 0 = right, 90 = down)."""
    n = n or max(2, int(abs(a1 - a0) / 30))
    return [polar(cx, cy, r, a0 + (a1 - a0) * i / n) for i in range(n + 1)]


# ---------------------------------------------------------------- a hand

class Hand:
    """A drawing in its own coordinates: body = closed contours of the silhouette (their union), holes = indexes of
    body contours that are holes; layers in drawing order: ('line', c) thin dark lines, ('front', c) parts over the
    body with a soft dark edge, ('deep', c) shade colour, ('nail', c); shine = (x, y, r) where the shine goes;
    under / over = props [(contours, (base, shade), shine size)]."""

    def __init__(self, *outline):
        self.body = [smooth(o) if isinstance(o, list) else o for o in outline]
        self.holes = ()
        self.layers = []
        self.shine = None
        self.under = []
        self.over = []
        self.paint = None

    def add(self, kind, c):
        self.layers.append((kind, smooth(c) if isinstance(c, list) else c))
        return self

    def piece(self, pts, edge, w=2.6, ends=(.15, .15)):
        """A part lying over the hand (a thumb across the fingers): it joins the silhouette, is filled again over the
        fingers under it and gets a thin line along its edge (anchors `edge`, open, fading at the ends)."""
        c = smooth(pts)
        self.body.append(c)
        self.layers.append(('fill', c))
        self.layers.append(('line', line(edge, w, ends)))
        return self

    def lines(self, *pts_lists, w=2.6, ends=.3):
        for pts in pts_lists:
            self.layers.append(('line', line(pts, w, ends)))
        return self


def extent(h, G):
    cs = [transform_contour(c, G) for c in h.body]
    for kind, c in h.layers:
        if kind == 'front':     # a part over the body with a soft dark edge at its bottom right
            cs.append(transform_contour(c, G))
    for prims, _, _ in h.under + h.over:
        cs += [transform_contour(c, G) for c in prims]
    return cs


def bbox(cs):
    pts = [p for c in cs for p in sample(c, 6)]
    xs, ys = [p[0] for p in pts], [p[1] for p in pts]
    return min(xs), min(ys), max(xs), max(ys)


def fit_matrix(cs, box, grow=10):
    x0, y0, x1, y1 = bbox(cs)
    bx0, by0, bx1, by1 = box
    k = min((bx1 - bx0) / (x1 - x0), (by1 - by0) / (y1 - y0), grow)
    return chain(T((bx0 + bx1) / 2, (by0 + by1) / 2), S(k), T(-(x0 + x1) / 2, -(y0 + y1) / 2))


def place(h, G=I, box=(10, 10, 118, 118), grow=10):
    """G (turn, mirror) followed by the scale that fits the hand in the box."""
    return mul(fit_matrix(extent(h, G), box, grow), G)


def prop_elements(cs, colors, M, shine_k=None):
    cs = [transform_contour(c, M) for c in cs]
    out = []
    if colors[1]:
        out.append(path(d_of([transform_contour(c, T(*SHADE_OFF)) for c in cs]), colors[1]))
    out.append(path(d_of(cs), colors[0]))
    if shine_k:
        x0, y0, x1, y1 = bbox(cs)
        w, hh = x1 - x0, y1 - y0
        r = min(w, hh)
        out.append(ellipse(x0 + w * .3, y0 + hh * .26, r * .2 * shine_k, r * .1 * shine_k, WHITE, .5, -35))
    return out


def render(h, M, colors, shade=True, rim=None):
    """SVG elements of the hand placed by M (page = M · hand). colors = skin(tone). rim: colour of a thin edge at the
    top left of the silhouette (a hand drawn over another one)."""
    base, sh, nail, line_c = colors
    out = []
    for cs, cols, sk in h.under:
        out += prop_elements(cs, cols, M, sk)
    body = [transform_contour(c, M) for c in h.body]
    if rim:
        out.append(path(d_of([transform_contour(c, T(-1.6, -1.6)) for c in body], h.holes), rim))
    if shade:
        out.append(path(d_of([transform_contour(c, T(*SHADE_OFF)) for c in body], h.holes), sh))
    out.append(path(d_of(body, h.holes), base))
    group, kind0 = [], [None]

    def flush():
        if group:
            col = {'line': line_c, 'deep': sh, 'nail': h.paint or nail, 'fill': base}[kind0[0]]
            out.append(path(d_of(group), col))
            group.clear()
    for kind, c in h.layers:
        c = transform_contour(c, M)
        if kind == 'front':     # a part over the body with a soft dark edge at its bottom right
            flush()
            out.append(path(d_of([transform_contour(c, T(*EDGE_OFF))]), line_c))
            out.append(path(d_of([c]), base))
            kind0[0] = None
            continue
        if kind != kind0[0]:
            flush()
            kind0[0] = kind
        group.append(c)
    flush()
    if h.shine:
        px, py, pr = h.shine
        k = mscale(M)
        cx, cy = apply(M, px, py)
        r = pr * k
        out.append(ellipse(cx - r * .28, cy - r * .3, r * .34, r * .16, WHITE, .45, -35))
    for cs, cols, sk in h.over:
        out += prop_elements(cs, cols, M, sk)
    return out


def draw(tone, h, G=I, box=(10, 10, 118, 118), grow=10, **kw):
    return render(h, place(h, G, box, grow), skin(tone), **kw)


# ---------------------------------------------------------------- decorations in page coordinates

MOTION = ('#7cc3f2', '#4fa3dc')
SPARK = '#ffb52e'


def band_d(cx, cy, r, t, a0, a1):
    """A thick arc with round ends (angles in degrees, 0 = right, 90 = down), as path data."""
    return d_of([line(arc_pts(cx, cy, r, a0, a1, max(3, int(abs(a1 - a0) / 15))), t, ends=.95)])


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
