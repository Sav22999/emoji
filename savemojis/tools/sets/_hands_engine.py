"""SavEmojis Color — the hand engine shared by the hand drawings (see hands.py).

One hand for every gesture. In the hand's own coordinates (palm towards us, fingers up, thumb on the left) the palm,
the four fingers and the thumb are hulls of circles (a finger is a capsule from its knuckle to its tip, a bent finger
two capsules). All the parts that make the outline of the hand are written into ONE path (the subpaths fill as their
union), so the hand is a single clean silhouette with no rims between touching parts. On top of it come only:

- a few thin seams (shade colour) where two fingers touch or a finger folds;
- "front" parts (a thumb across a fist, a crossed finger) with a thin seam rim around them;
- the nails (back of the hand) and one glass shine.

The whole silhouette gets one shade copy moved down/right in page coordinates, so the light comes from the top left
whatever the rotation or mirroring of the hand. A gesture only says which fingers are up, bent or folded, their angles
and the thumb pose; one transform then turns, mirrors and scales the hand on the page.
"""

import math

from kit import *  # noqa: F401,F403

SHADE_OFF = (3, 3.5)
SEAM = 2.6               # width of the thin shade lines (hand units)
SH = f'translate({SHADE_OFF[0]} {SHADE_OFF[1]})'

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


def mscale(m):
    a, b, c, d, _, _ = m
    return math.sqrt(abs(a * d - b * c))


# ---------------------------------------------------------------- colours

def mix(c1, c2, k):
    p = [int(c1[i:i + 2], 16) for i in (1, 3, 5)]
    q = [int(c2[i:i + 2], 16) for i in (1, 3, 5)]
    return '#' + ''.join(f'{round(a + (b - a) * k):02x}' for a, b in zip(p, q))


def skin(tone):
    """(base, shade, nail, seam) of a skin tone."""
    base, shade = TONES[tone]
    return base, shade, mix(base, '#fff6ee', .5), mix(shade, '#3a1a00', .12)


# ---------------------------------------------------------------- contours: (start, [(c1, c2, p), ...]) cubic Béziers

def _arc(cx, cy, r, a0, sweep):
    """Cubic pieces of a circle arc from angle a0 (radians, y down: positive sweep = clockwise on the page)."""
    n = max(1, math.ceil(abs(sweep) / (math.pi / 2) - 1e-9))
    th = sweep / n
    k = 4 / 3 * math.tan(th / 4)
    segs, a = [], a0
    for _ in range(n):
        b = a + th
        p0 = (cx + r * math.cos(a), cy + r * math.sin(a))
        p3 = (cx + r * math.cos(b), cy + r * math.sin(b))
        segs.append(((p0[0] - k * r * math.sin(a), p0[1] + k * r * math.cos(a)),
                     (p3[0] + k * r * math.sin(b), p3[1] - k * r * math.cos(b)), p3))
        a = b
    return segs


def _line(p, q):
    return ((p[0] + (q[0] - p[0]) / 3, p[1] + (q[1] - p[1]) / 3),
            (p[0] + (q[0] - p[0]) * 2 / 3, p[1] + (q[1] - p[1]) * 2 / 3), q)


def hull_contour(circs):
    """The convex hull of circles [(x, y, r)] (listed in order around the hull)."""
    if len(circs) == 1:
        x, y, r = circs[0]
        return (x + r, y), _arc(x, y, r, 0, 2 * math.pi)
    n = len(circs)
    if n > 2:
        area = sum(circs[i][0] * circs[(i + 1) % n][1] - circs[(i + 1) % n][0] * circs[i][1] for i in range(n))
        if area < 0:
            circs = circs[::-1]
    normals = []
    for i in range(n):
        (ax, ay, ra), (bx, by, rb) = circs[i], circs[(i + 1) % n]
        dx, dy = bx - ax, by - ay
        L = math.hypot(dx, dy) or 1e-6
        dx, dy = dx / L, dy / L
        s = max(-1, min(1, (ra - rb) / L))
        c = math.sqrt(1 - s * s)
        normals.append((dy * c + dx * s, -dx * c + dy * s))
    x0, y0, r0 = circs[0]
    start = (x0 + r0 * normals[0][0], y0 + r0 * normals[0][1])
    segs = []
    for i in range(n):
        bx, by, rb = circs[(i + 1) % n]
        n0, n1 = normals[i], normals[(i + 1) % n]
        segs.append(_line(segs[-1][2] if segs else start, (bx + rb * n0[0], by + rb * n0[1])))
        a0, a1 = math.atan2(n0[1], n0[0]), math.atan2(n1[1], n1[0])
        sweep = (a1 - a0) % (2 * math.pi)
        if sweep > 2 * math.pi - 1e-6:
            sweep = 0
        if sweep > 1e-4:
            segs += _arc(bx, by, rb, a0, sweep)
    return start, segs


def band_contour(cx, cy, R, w, a0, a1):
    """A thick arc with round ends; angles in degrees (0 = right, 90 = down), from a0 clockwise to a1."""
    A0, A1 = math.radians(a0), math.radians(a1)
    while A1 < A0:
        A1 += 2 * math.pi
    ro, ri, h = R + w / 2, R - w / 2, w / 2
    start = (cx + ro * math.cos(A0), cy + ro * math.sin(A0))
    segs = _arc(cx, cy, ro, A0, A1 - A0)
    segs += _arc(cx + R * math.cos(A1), cy + R * math.sin(A1), h, A1, math.pi)
    segs += _arc(cx, cy, ri, A1, A0 - A1)
    segs += _arc(cx + R * math.cos(A0), cy + R * math.sin(A0), h, A0 + math.pi, math.pi)
    return start, segs


def ellipse_contour(cx, cy, rx, ry, rot=0):
    return transform_contour(((1, 0), _arc(0, 0, 1, 0, 2 * math.pi)), chain(T(cx, cy), R(rot), S(rx, ry)))


def transform_contour(c, M):
    start, segs = c
    return apply(M, *start), [tuple(apply(M, *p) for p in sg) for sg in segs]


def contour_points(c):
    return [c[0]] + [p for sg in c[1] for p in sg]


def signed_area(c):
    pts = contour_points(c)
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


def d_of(cs):
    """Path data of contours, all turned clockwise so that they fill as their union (nonzero rule)."""
    out = []
    for c in cs:
        if signed_area(c) < 0:
            c = reverse_contour(c)
        start, segs = c
        s = f'M{num1(start[0])} {num1(start[1])}'
        for sg in segs:
            s += 'C' + ' '.join(f'{num1(x)} {num1(y)}' for x, y in sg)
        out.append(s + 'Z')
    return ''.join(out)


# ---------------------------------------------------------------- primitives (in hand coordinates)

def limb(*circs):
    """A capsule (or a cone, or a bent finger) through circles (x, y, r): every pair of neighbours is hulled."""
    if len(circs) == 1:
        return [('hull', list(circs))]
    return [('hull', [circs[i], circs[i + 1]]) for i in range(len(circs) - 1)]


def blob(*circs):
    """The hull of several circles (listed around it)."""
    return [('hull', list(circs))]


def band(cx, cy, R, w, a0, a1):
    return [('band', (cx, cy, R, w, a0, a1))]


def oval(cx, cy, rx, ry, rot=0):
    return [('ell', (cx, cy, rx, ry, rot))]


def contour(prim, grow=0):
    kind, g = prim
    if kind == 'hull':
        return hull_contour([(x, y, r + grow) for x, y, r in g])
    if kind == 'band':
        cx, cy, R, w, a0, a1 = g
        return band_contour(cx, cy, R, w + 2 * grow, a0, a1)
    cx, cy, rx, ry, rot = g
    return ellipse_contour(cx, cy, rx + grow, ry + grow, rot)


def contours(prims, M, grow=0):
    return [transform_contour(contour(p, grow), M) for p in prims]


def seg(p, q, w=SEAM):
    """A thin line with round ends (a seam)."""
    return limb((p[0], p[1], w / 2), (q[0], q[1], w / 2))


def arc_seam(cx, cy, R, a0, a1, w=SEAM):
    return band(cx, cy, R, w, a0, a1)


def polar_pt(p, length, angle):
    """The point at `length` from p in direction `angle` (degrees, 0 = up, positive = clockwise)."""
    a = math.radians(angle)
    return p[0] + length * math.sin(a), p[1] - length * math.cos(a)


# ---------------------------------------------------------------- one hand

class Hand:
    """The parts of a hand in hand coordinates (see the module docstring)."""

    def __init__(self):
        self.body = []        # silhouette primitives
        self.front = []       # (primitives, rim primitives) drawn over the body with a seam rim
        self.seams = []       # thin lines over the body (under the front parts)
        self.top = []         # thin lines over everything
        self.nails = []
        self.palm = None      # (x, y, r): where the shine goes
        self.under = []       # props under the hand: (primitives, colors, shine size)
        self.over = []        # props over the hand
        self.paint = None     # nail colour override
        self.tips = {}
        self.thumb_tip = None

    def all_body(self):
        return self.body + [p for f, _ in self.front for p in f]


# palm view, fingers up, thumb on the left: knuckle (base of the capsule), length to the tip centre
FINGERS = {
    'i': ((-17, -7), 38),
    'm': ((-5.6, -9), 43),
    'r': ((5.8, -8), 39),
    'l': ((16.6, -4), 30),
}
ORDER = 'imrl'
RB, RT = 6.1, 5.5        # finger radius at the base and at the tip
PALM = [(-17.5, -9, 7), (18.5, -6, 6.5), (13.5, 26, 9), (-9, 27, 10)]
TOGETHER = {'i': -3.5, 'm': -1, 'r': 2, 'l': 5}
SPREAD = {'i': -16, 'm': -4, 'r': 8, 'l': 20}
THUMB_BASE = (-12.5, 20, 12)
THUMBS = {               # (angle, length) of the first bone, (angle, length) of the tip, from THUMB_BASE
    'out': ((-62, 17), (-32, 22)),
    'wide': ((-74, 17), (-56, 22)),
    'side': ((-42, 17), (-12, 21)),
    'across': ((-50, 16), (76, 26)),
}
FOLD_TOP = -16           # top of a folded finger (palm view)


def finger(h, c, angle, kf=1, bend=None, nails=False, front_rim=False):
    """Add a raised finger to h; bend = (where along it, angle of the tip part)."""
    (bx, by), L = FINGERS[c]
    L *= kf
    base = (bx, by, RB)
    if bend:
        at, ang = bend
        j = polar_pt((bx, by), L * at, angle)
        t = polar_pt(j, L * (1 - at) * .95, angle + ang)
        prims = limb(base, (j[0], j[1], (RB + RT) / 2), (t[0], t[1], RT))
        tip_dir = angle + ang
    else:
        t = polar_pt((bx, by), L, angle)
        prims = limb(base, (t[0], t[1], RT))
        tip_dir = angle
    h.tips[c] = (t, tip_dir)
    if front_rim:
        m = polar_pt((bx, by), L * .4, angle)
        h.front.append((prims, limb((m[0], m[1], RB + 1.3), (t[0], t[1], RT + 1.4))))
    else:
        h.body += prims
    if nails:
        h.nails += oval(*polar_pt(t, -1.2, tip_dir), RT * .62, RT * .78, tip_dir)
    return t


def hand(f='UUUU', a=None, k=None, bend=None, thumb='out', tpose=None, view='palm', nails=None,
         cross=None, fold_len=20):
    """Build a hand.

    f: one letter per finger (index, middle, ring, little): U = up, f = folded, n = none.
    a: {finger: angle} (degrees from up, clockwise), k: {finger: length factor}, bend: {finger: (at, angle)}.
    thumb: out | wide | side | across | low | none; tpose = ((angle, length), (angle, length)) sets it freely.
    view: palm | back (nails, knuckles instead of folded fingers).
    cross: the finger drawn in front of its neighbour with a rim (crossed fingers).
    """
    h = Hand()
    a = dict(TOGETHER, **(a or {}))
    k = dict({c: 1 for c in ORDER}, **(k or {}))
    bend = bend or {}
    back = view == 'back'
    nails = back if nails is None else nails
    h.body += blob(*PALM)
    h.palm = (-2, 6, 24)
    folded = []
    for c, state in zip(ORDER, f):
        (bx, by), L = FINGERS[c]
        if state == 'U':
            finger(h, c, a[c], k[c], bend.get(c), nails, cross == c)
        elif state == 'f':
            folded.append(c)
            if back:      # knuckles: the bent fingers go away from us
                h.body += blob((bx, by - 5, RB + .5))
            else:         # the curled finger seen from the front
                h.body += limb((bx, FOLD_TOP + RB, RB + .3), (bx, FOLD_TOP + fold_len, RB + .3))
    # seams between two raised fingers that touch, from the knuckle to where they part
    for c1, c2 in zip(ORDER, ORDER[1:]):
        if c1 in h.tips and c2 in h.tips and cross not in (c1, c2) and c1 not in bend and c2 not in bend:
            (b1, _), (b2, _) = FINGERS[c1], FINGERS[c2]
            t1, t2 = h.tips[c1][0], h.tips[c2][0]
            last = None
            for i in range(1, 80):
                s = i / 80
                p1 = (b1[0] + (t1[0] - b1[0]) * s, b1[1] + (t1[1] - b1[1]) * s)
                p2 = (b2[0] + (t2[0] - b2[0]) * s, b2[1] + (t2[1] - b2[1]) * s)
                r = RB + (RT - RB) * s
                if math.hypot(p1[0] - p2[0], p1[1] - p2[1]) > 2 * r - 1.2:
                    break
                last = ((p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2)
            if last and last[1] < -20:
                h.seams += seg(((b1[0] + b2[0]) / 2, -14), (last[0], last[1] + 1.5))
    # seams between folded fingers, and the line of the folded tips
    for c1, c2 in zip(ORDER, ORDER[1:]):
        if c1 in folded and c2 in folded:
            x = (FINGERS[c1][0][0] + FINGERS[c2][0][0]) / 2
            if back:
                y = (FINGERS[c1][0][1] + FINGERS[c2][0][1]) / 2 - 5
                h.seams += seg((x, y - 3), (x, y + 5))
            else:
                h.seams += seg((x, FOLD_TOP + 3), (x, FOLD_TOP + fold_len))
    if folded and not back and thumb != 'across':
        xs = [FINGERS[c][0][0] for c in folded]
        y = FOLD_TOP + fold_len + RB + .3
        h.seams += seg((min(xs) - 3, y), (max(xs) + 3, y))
    # thumb
    if thumb != 'none' or tpose:
        (a1, l1), (a2, l2) = tpose or THUMBS[thumb]
        j = polar_pt(THUMB_BASE[:2], l1, a1)
        t = polar_pt(j, l2, a2)
        jc, tc = (j[0], j[1], 7.3), (t[0], t[1], 6.3)
        h.thumb_tip = (t, a2)
        # the web between the thumb and the index
        w = polar_pt(THUMB_BASE[:2], l1 * .75, a1)
        h.body += blob((-18.5, -2, 4.5), (w[0], w[1], 6))
        if thumb == 'across' and not back:
            h.body += limb(THUMB_BASE, jc)
            m = polar_pt(j, l2 * .32, a2)
            h.front.append((limb(jc, tc), limb((m[0], m[1], 7.3 + 1.3), (t[0], t[1], 6.3 + 1.4))))
        else:
            h.body += limb(THUMB_BASE, jc, tc)
            if nails and back:
                h.nails += oval(*polar_pt(t, -1.4, a2), 6.1 * .6, 6.1 * .76, a2)
    return h


# ---------------------------------------------------------------- placing and drawing

def place(cx=64, cy=66, rot=0, s=1.12, mirror=False, sx=None, sy=None, pivot=(0, -6)):
    """The transform that puts the hand's pivot point at (cx, cy), turned by rot (degrees), mirrored, scaled."""
    flip = S(-1 if mirror else 1, 1)
    scale = S(s if sx is None else sx, s if sy is None else sy)
    return chain(T(cx, cy), R(rot), flip, scale, T(-pivot[0], -pivot[1]))


def bbox_of(cs):
    pts = [p for c in cs for p in contour_points(c)]
    xs, ys = [p[0] for p in pts], [p[1] for p in pts]
    return min(xs), min(ys), max(xs), max(ys)


def fit_matrix(cs, box, grow):
    """The page transform that centres contours cs in the box (scaled at most by grow)."""
    x0, y0, x1, y1 = bbox_of(cs)
    bx0, by0, bx1, by1 = box
    k = min((bx1 - bx0) / (x1 - x0), (by1 - by0) / (y1 - y0), grow)
    return chain(T((bx0 + bx1) / 2, (by0 + by1) / 2), S(k), T(-(x0 + x1) / 2, -(y0 + y1) / 2))


def hand_extent(h, G):
    cs = contours(h.all_body(), G)
    for prims, _, _ in h.under + h.over:
        cs += contours(prims, G)
    return cs


def fit(h, G, box=(7, 7, 118, 117), grow=1.25):
    return mul(fit_matrix(hand_extent(h, G), box, grow), G)


def shine_at(cs, k=1.0, opacity=.45):
    """A glass shine at the top left of the shape made by contours cs (page coordinates)."""
    x0, y0, x1, y1 = bbox_of(cs)
    w, hh = x1 - x0, y1 - y0
    r = min(w, hh)
    return ellipse(x0 + w * .32, y0 + hh * .3, r * .2 * k, r * .1 * k, WHITE, opacity, -35)


def prop_elements(prims, colors, M, shine_k=None):
    """A prop (pen, phone...) of primitives in hand coordinates, with its shade copy."""
    cs = contours(prims, M)
    d = d_of(cs)
    out = [path(d, colors[1], transform=SH), path(d, colors[0])] if colors[1] else [path(d, colors[0])]
    if shine_k:
        out.append(shine_at(cs, shine_k))
    return out


def render(h, G, colors, shade=True, rim=None):
    """SVG elements of a hand placed on the page by G. colors = skin(tone).
    rim: a colour for a thin rim around the whole silhouette (a hand drawn over another hand)."""
    base, sh, nail, seam_c = colors
    out = []
    for prims, cols, sk in h.under:
        out += prop_elements(prims, cols, G, sk)
    body = contours(h.all_body(), G)
    if rim:
        out.append(path(d_of(contours(h.all_body(), G, 1.8)), rim))
    d = d_of(body)
    if shade:
        out.append(path(d, sh, transform=SH))
    out.append(path(d, base))
    if h.seams:
        out.append(path(d_of(contours(h.seams, G)), seam_c))
    for prims, rim_p in h.front:
        out.append(path(d_of(contours(rim_p, G)), seam_c))
        out.append(path(d_of(contours(prims, G)), base))
    if h.top:
        out.append(path(d_of(contours(h.top, G)), seam_c))
    if h.nails:
        out.append(path(d_of(contours(h.nails, G)), h.paint or nail))
    if h.palm:
        px, py, pr = h.palm
        k = mscale(G)
        cx, cy = apply(G, px, py)
        out.append(ellipse(cx - pr * k * .3, cy - pr * k * .32, pr * k * .3, pr * k * .15, WHITE, .42, -35))
    for prims, cols, sk in h.over:
        out += prop_elements(prims, cols, G, sk)
    return out


def draw(tone, h, G, box=(7, 7, 118, 117), grow=1.25, **kw):
    """One hand, fitted in the box."""
    return render(h, fit(h, G, box, grow), skin(tone), **kw)


# ---------------------------------------------------------------- decorations in page coordinates

MOTION = ('#7cc3f2', '#4fa3dc')
SPARK = '#ffb52e'


def band_d(cx, cy, r, t, a0, a1):
    """The outline of a thick arc with round ends (angles in degrees, 0 = right, 90 = down), as path data."""
    return d_of([band_contour(cx, cy, r, t, a0, a1)])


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
