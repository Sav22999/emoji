"""SavEmojis Color — flags: the shared flag shape, clipping and the reusable stripes, crosses and emblems.

Every country flag is drawn in *local* coordinates on a 108 x 76 field (origin at the top-left corner of the
field) and placed on the grid by `flag()`, which adds the faint drop shadow, the glass band at the top and the
translate. Everything that touches an edge (stripes, crosses, triangles, cantons...) is clipped against the
rounded rectangle with Sutherland-Hodgman, so no clipPath is needed: the result is plain polygons.
"""

import math

from kit import *  # noqa: F401,F403

W, H, R = 108.0, 76.0, 12.0
OX, OY = 10, 26

# ---------------------------------------------------------------- palette (each colour friendly and saturated)

RED = '#e0393e'
WH = '#f6f6f2'
GREEN = '#2aa34b'
DGREEN = '#18763c'
BLUE = '#2b5cc0'
NAVY = '#203a78'
SKY = '#5fb0ea'
LBLUE = '#3f8fde'
YEL = '#ffcd2e'
GOLDF = '#f2ac1d'
ORANGE = '#f5891f'
BLACK = '#2b2b31'
MAROON = '#8b1e40'
CRIMSON = '#c62038'
BROWN = '#8d5a2b'
GREY = '#a7afba'
PURPLE = '#7b3fa0'
TEAL = '#1aa3a8'


def fmt(v):
    s = f'{v:.1f}'
    if s.endswith('.0'):
        s = s[:-2]
    return '0' if s == '-0' else s


# ---------------------------------------------------------------- geometry

def _arc_pts(cx, cy, r, a0, a1, n):
    return [polar(cx, cy, r, a0 + (a1 - a0) * i / n) for i in range(n + 1)]


def rrect_pts(x, y, w, h, r, n=6):
    if r <= 0:
        return [(x, y), (x + w, y), (x + w, y + h), (x, y + h)]
    return (_arc_pts(x + r, y + r, r, 180, 270, n) + _arc_pts(x + w - r, y + r, r, 270, 360, n)
            + _arc_pts(x + w - r, y + h - r, r, 0, 90, n) + _arc_pts(x + r, y + h - r, r, 90, 180, n))


FLAG = rrect_pts(0, 0, W, H, R)


def rect_pts(x, y, w, h):
    return [(x, y), (x + w, y), (x + w, y + h), (x, y + h)]


def _area(pts):
    return sum(pts[i - 1][0] * pts[i][1] - pts[i][0] * pts[i - 1][1] for i in range(len(pts))) / 2


def clip_poly(subject, clipper):
    """Sutherland-Hodgman: subject clipped by a convex clipper."""
    sign = 1 if _area(clipper) > 0 else -1
    out = list(subject)
    for i in range(len(clipper)):
        a, b = clipper[i - 1], clipper[i]
        if not out:
            break
        inp, out = out, []

        def inside(p):
            return sign * ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) >= -1e-9

        def cut(p, q):
            dx, dy = q[0] - p[0], q[1] - p[1]
            ex, ey = b[0] - a[0], b[1] - a[1]
            den = dx * ey - dy * ex
            if abs(den) < 1e-12:
                return q
            t = ((a[0] - p[0]) * ey - (a[1] - p[1]) * ex) / den
            return p[0] + dx * t, p[1] + dy * t
        for j in range(len(inp)):
            p, q = inp[j - 1], inp[j]
            if inside(q):
                if not inside(p):
                    out.append(cut(p, q))
                out.append(q)
            elif inside(p):
                out.append(cut(p, q))
    return out


def d_of(pts):
    if not pts:
        return ''
    clean = []
    for p in pts:
        q = (fmt(p[0]), fmt(p[1]))
        if not clean or clean[-1] != q:
            clean.append(q)
    if len(clean) > 1 and clean[0] == clean[-1]:
        clean.pop()
    if len(clean) < 3:
        return ''
    return 'M' + 'L'.join(f'{x} {y}' for x, y in clean) + 'Z'


def poly(pts, c, clip=None, op=None, edge=True):
    """A filled polygon, clipped by the optional convex region(s) `clip` and by the flag shape."""
    regions = [] if clip is None else (clip if clip and isinstance(clip[0][0], (list, tuple)) else [clip])
    if edge:
        regions = regions + [FLAG]
    for reg in regions:
        pts = clip_poly(pts, reg)
    d = d_of(pts)
    return [path(d, c, op)] if d else []


def shape(pts, c, op=None):
    """An emblem polygon (not clipped)."""
    d = d_of(pts)
    return [path(d, c, op)] if d else []


def xf(pts, cx=0, cy=0, s=1, rot=0, sx=None, sy=None):
    """Transform unit-design points: scale, rotate (degrees), translate."""
    sx = s if sx is None else sx
    sy = s if sy is None else sy
    ca, sa = math.cos(math.radians(rot)), math.sin(math.radians(rot))
    return [(cx + (x * sx) * ca - (y * sy) * sa, cy + (x * sx) * sa + (y * sy) * ca) for x, y in pts]


# ---------------------------------------------------------------- fields, stripes, crosses

def bg(c):
    return [rect(0, 0, W, H, R, c)]


def box(x, y, w, h, c, clip=None):
    return poly(rect_pts(x, y, w, h), c, clip)


def _split(total, ratios, n):
    ratios = ratios or [1] * n
    s = sum(ratios)
    acc, out = 0, []
    for r in ratios:
        out.append((acc / s * total, r / s * total))
        acc += r
    return out


def hs(*cols, r=None, area=(0, 0, W, H)):
    """Horizontal stripes (top to bottom) with optional ratios, inside `area` (x, y, w, h)."""
    x, y, w, h = area
    out = []
    for c, (o, t) in zip(cols, _split(h, r, len(cols))):
        if c:
            out += box(x, y + o, w, t + (0.4 if o + t < h - 0.01 else 0), c)
    return out


def vs(*cols, r=None, area=(0, 0, W, H)):
    """Vertical stripes (hoist to fly) with optional ratios."""
    x, y, w, h = area
    out = []
    for c, (o, t) in zip(cols, _split(w, r, len(cols))):
        if c:
            out += box(x + o, y, t + (0.4 if o + t < w - 0.01 else 0), h, c)
    return out


def bar(x0, y0, x1, y1, t, c, clip=None, ext=0):
    """A straight band of thickness t from (x0, y0) to (x1, y1), extended by `ext` at both ends."""
    L = math.hypot(x1 - x0, y1 - y0) or 1
    ux, uy = (x1 - x0) / L, (y1 - y0) / L
    nx, ny = -uy * t / 2, ux * t / 2
    ax, ay, bx, by = x0 - ux * ext, y0 - uy * ext, x1 + ux * ext, y1 + uy * ext
    return poly([(ax + nx, ay + ny), (bx + nx, by + ny), (bx - nx, by - ny), (ax - nx, ay - ny)], c, clip)


def cross(c, t, cx=W / 2, cy=H / 2, area=(0, 0, W, H)):
    x, y, w, h = area
    return box(cx - t / 2, y, t, h, c, clip=rect_pts(*area)) + box(x, cy - t / 2, w, t, c, clip=rect_pts(*area))


def nordic(c, t, cx=40):
    return cross(c, t, cx)


def nordic2(outer, inner, t_out=19, t_in=9, cx=40):
    return cross(outer, t_out, cx) + cross(inner, t_in, cx)


def saltire(c, t, area=(0, 0, W, H)):
    x, y, w, h = area
    reg = rect_pts(*area)
    return bar(x, y, x + w, y + h, t, c, reg, 20) + bar(x + w, y, x, y + h, t, c, reg, 20)


def tri(pts, c, clip=None):
    return poly(pts, c, clip)


def hoist_tri(c, depth=W * .4, top=0, bottom=H):
    return poly([(0, top), (depth, (top + bottom) / 2), (0, bottom)], c)


def greek_cross(cx, cy, size, arm, c):
    return [rect(cx - arm / 2, cy - size / 2, arm, size, 0, c), rect(cx - size / 2, cy - arm / 2, size, arm, 0, c)]


# ---------------------------------------------------------------- emblems

def star(cx, cy, r, c, n=5, ratio=.382, rot=-90, op=None):
    return shape(star_points(cx, cy, r, r * ratio, n, rot), c, op)


def disc(cx, cy, r, c, op=None):
    return [circle(cx, cy, r, c, op)]


def ring(cx, cy, ro, ri, c):
    d = (f'M{fmt(cx - ro)} {fmt(cy)}A{fmt(ro)} {fmt(ro)} 0 1 0 {fmt(cx + ro)} {fmt(cy)}'
         f'A{fmt(ro)} {fmt(ro)} 0 1 0 {fmt(cx - ro)} {fmt(cy)}Z'
         f'M{fmt(cx - ri)} {fmt(cy)}A{fmt(ri)} {fmt(ri)} 0 1 1 {fmt(cx + ri)} {fmt(cy)}'
         f'A{fmt(ri)} {fmt(ri)} 0 1 1 {fmt(cx - ri)} {fmt(cy)}Z')
    return [path(d, c)]


def circle_pts(cx, cy, r, n=36, a0=0, a1=360):
    return [polar(cx, cy, r, a0 + (a1 - a0) * i / n) for i in range(n + (0 if a1 - a0 >= 360 else 1))]


def crescent(cx, cy, r, c, off=.32, r2=.82, ang=0):
    """A crescent: disc of radius r minus a disc of radius r*r2 moved by r*off towards angle `ang` (0 = right)."""
    ox, oy = polar(0, 0, r * off, ang)
    rr = r * r2
    pts = []
    n = 72
    outer = [polar(cx, cy, r, a * 360 / n) for a in range(n)]
    outer = [p for p in outer if math.hypot(p[0] - cx - ox, p[1] - cy - oy) >= rr]
    # walk the outer arc starting from the point right after the gap
    angs = sorted(((math.degrees(math.atan2(p[1] - cy, p[0] - cx)) - ang) % 360 - 180, p) for p in outer)
    pts = [p for _, p in angs]
    # inner arc of the second circle, inside the first, going back
    inner = [polar(cx + ox, cy + oy, rr, a * 360 / n) for a in range(n)]
    inner = [p for p in inner if math.hypot(p[0] - cx, p[1] - cy) <= r]
    iang = sorted(((math.degrees(math.atan2(p[1] - cy - oy, p[0] - cx - ox)) - ang) % 360 - 180, p)
                  for p in inner)
    pts += [p for _, p in reversed(iang)]
    return shape(pts, c)


def sun(cx, cy, r, rays, c, n=12, rot=-90, core=None):
    return shape(star_points(cx, cy, rays, r * 1.02, n, rot), c) + disc(cx, cy, r, core or c)


def ellipse_pts(cx, cy, rx, ry, n=36, rot=0):
    return xf([(math.cos(2 * math.pi * i / n), math.sin(2 * math.pi * i / n)) for i in range(n)], cx, cy, 1, rot, rx, ry)


def shield(cx, cy, w, h, c, op=None):
    x0, x1, y0 = cx - w / 2, cx + w / 2, cy - h / 2
    d = (f'M{fmt(x0)} {fmt(y0)}H{fmt(x1)}V{fmt(cy + h * .08)}C{fmt(x1)} {fmt(cy + h * .36)} {fmt(cx + w * .2)} '
         f'{fmt(cy + h * .46)} {fmt(cx)} {fmt(cy + h / 2)}C{fmt(cx - w * .2)} {fmt(cy + h * .46)} {fmt(x0)} '
         f'{fmt(cy + h * .36)} {fmt(x0)} {fmt(cy + h * .08)}Z')
    return [path(d, c, op)]


def shield_pts(cx, cy, w, h):
    """The shield outline as a polygon (to clip divisions inside it)."""
    pts = [(cx - w / 2, cy - h / 2), (cx + w / 2, cy - h / 2), (cx + w / 2, cy + h * .08)]
    for i in range(1, 9):
        a = math.radians(90 * i / 8)
        pts.append((cx + w / 2 * math.cos(a), cy + h * .08 + h * .42 * math.sin(a)))
    for i in range(1, 9):
        a = math.radians(90 + 90 * i / 8)
        pts.append((cx + w / 2 * math.cos(a), cy + h * .08 + h * .42 * math.sin(a)))
    return pts


def inshield(cx, cy, w, h, parts):
    """Clip a list of (points, colour) to the shield (and keep them inside the flag)."""
    sp = shield_pts(cx, cy, w, h)
    out = []
    for pts, c in parts:
        out += poly(pts, c, [sp], edge=False)
    return out


def leaf(cx, cy, l, w, c, rot=0):
    pts = []
    for i in range(13):
        t = i / 12
        pts.append((t * l, -math.sin(math.pi * t) * w / 2))
    for i in range(11, 0, -1):
        t = i / 12
        pts.append((t * l, math.sin(math.pi * t) * w / 2))
    return shape(xf(pts, cx, cy, 1, rot), c)


def wreath(cx, cy, r, c, a0=110, a1=250, n=6, size=5, side=1):
    """Leaves along an arc (olive branches); side=1 left branch, -1 mirrored."""
    out = []
    for i in range(n):
        a = a0 + (a1 - a0) * i / max(1, n - 1)
        px, py = polar(cx, cy, r, a)
        rot = a + (90 if side > 0 else -90) + (-40 if side > 0 else 40)
        out += leaf(px, py, size, size * .45, c, rot)
    return out


def wreath_pair(cx, cy, r, c, n=6, size=5, gap=30):
    return wreath(cx, cy, r, c, 90 + gap, 270 - 20, n, size, 1) + wreath(cx, cy, r, c, 90 - gap, -90 + 20, n, size, -1)


MAPLE = [(0, -1), (.12, -.74), (.3, -.82), (.24, -.36), (.52, -.62), (.58, -.48), (.86, -.54), (.76, -.26),
         (.86, -.2), (.5, .12), (.56, .26), (.06, .2), (.06, .62), (-.06, .62), (-.06, .2), (-.56, .26), (-.5, .12),
         (-.86, -.2), (-.76, -.26), (-.86, -.54), (-.58, -.48), (-.52, -.62), (-.24, -.36), (-.3, -.82), (-.12, -.74)]


def maple(cx, cy, s, c):
    return shape(xf(MAPLE, cx, cy, s), c)


def hexagram(cx, cy, r, t, c):
    """Star of David outline: two triangle rings."""
    out = []
    for rot in (-90, 90):
        o = [polar(cx, cy, r, rot + 120 * i) for i in range(3)]
        i_ = [polar(cx, cy, r - 2 * t, rot + 120 * i) for i in range(3)]
        out.append(path(d_of(o) + d_of(list(reversed(i_))), c))
    return out


def pentagram(cx, cy, r, t, c):
    pts = [polar(cx, cy, r, -90 + 72 * i) for i in range(5)]
    out = []
    for i in range(5):
        a, b = pts[i], pts[(i + 2) % 5]
        out += _seg(a, b, t, c, t * .3)
    return out


def _seg(a, b, t, c, ext=0):
    L = math.hypot(b[0] - a[0], b[1] - a[1]) or 1
    ux, uy = (b[0] - a[0]) / L, (b[1] - a[1]) / L
    nx, ny = -uy * t / 2, ux * t / 2
    ax, ay, bx, by = a[0] - ux * ext, a[1] - uy * ext, b[0] + ux * ext, b[1] + uy * ext
    return shape([(ax + nx, ay + ny), (bx + nx, by + ny), (bx - nx, by - ny), (ax - nx, ay - ny)], c)


def seg(x0, y0, x1, y1, t, c, ext=0):
    return _seg((x0, y0), (x1, y1), t, c, ext)


def chakra(cx, cy, r, c, spokes=24):
    out = ring(cx, cy, r, r * .78, c) + disc(cx, cy, r * .22, c)
    for i in range(spokes // 2):
        a = 180 * i / (spokes // 2)
        p, q = polar(cx, cy, r * .8, a), polar(cx, cy, r * .8, a + 180)
        out += _seg(p, q, max(.7, r * .07), c)
    return out


def eagle(cx, cy, s, c, heads=1, accent=None):
    """A heraldic eagle silhouette (spread wings), simplified."""
    body = [(0, -.55), (.12, -.42), (.1, -.2), (.2, -.2), (.45, -.5), (.8, -.6), (.92, -.42), (.7, -.12), (.86, -.08),
            (.62, .12), (.72, .2), (.38, .26), (.2, .2), (.24, .62), (.08, .5), (0, .7), (-.08, .5), (-.24, .62),
            (-.2, .2), (-.38, .26), (-.72, .2), (-.62, .12), (-.86, -.08), (-.7, -.12), (-.92, -.42), (-.8, -.6),
            (-.45, -.5), (-.2, -.2), (-.1, -.2), (-.12, -.42)]
    out = shape(xf(body, cx, cy, s), c)
    if heads == 2:
        for side in (-1, 1):
            out += disc(cx + side * .2 * s, cy - .5 * s, .13 * s, c)
            out += shape(xf([(side * .28, -.56), (side * .42, -.5), (side * .28, -.44)], cx, cy, s), accent or c)
    else:
        out += disc(cx, cy - .5 * s, .14 * s, c)
        out += shape(xf([(.1, -.56), (.28, -.48), (.1, -.42)], cx, cy, s), accent or c)
    return out


def wave_band(x0, x1, y, amp, t, c, waves=2, n=32, clip=None):
    """A horizontal wavy band (sea) of thickness t centred on y."""
    top = [(x0 + (x1 - x0) * i / n, y - t / 2 + amp * math.sin(2 * math.pi * waves * i / n)) for i in range(n + 1)]
    bot = [(x, yy + t) for x, yy in reversed(top)]
    return poly(top + bot, c, clip)


# ---------------------------------------------------------------- composite pieces

def union_jack(x=0, y=0, w=W / 2, h=H / 2):
    reg = rect_pts(x, y, w, h)
    cx, cy = x + w / 2, y + h / 2
    out = box(x, y, w, h, '#24408e')
    out += bar(x, y, x + w, y + h, h * .22, WH, reg, 20) + bar(x + w, y, x, y + h, h * .22, WH, reg, 20)
    rt = h * .075
    for ex, ey in ((x, y), (x + w, y), (x + w, y + h), (x, y + h)):
        dx, dy = ex - cx, ey - cy
        L = math.hypot(dx, dy)
        sx, sy = dy / L * rt / 2, -dx / L * rt / 2
        out += bar(cx + sx, cy + sy, ex + sx, ey + sy, rt, '#d22b3c', reg, 6)
    out += box(cx - h * .17, y, h * .34, h, WH, reg) + box(x, cy - h * .17, w, h * .34, WH, reg)
    out += box(cx - h * .1, y, h * .2, h, '#d22b3c', reg) + box(x, cy - h * .1, w, h * .2, '#d22b3c', reg)
    return out


def ensign(field='#24408e', badge=None):
    out = bg(field) + union_jack()
    if badge:
        out += badge(81, 38)
    return out


def flag(layers):
    """The shared flag: faint drop shadow, the field drawn by `layers`, the glass band; placed on the grid."""
    body = ''.join(layers + [rect(6, 4, 96, 10, 5, WHITE, .3)])
    return [rect(OX, OY + 3, W, H, R, '#000000', .14), f'<g transform="translate({OX} {OY})">{body}</g>']


def arc(cx, cy, r, t, a0, a1, c, op=None):
    """A thick arc with round ends (kit band) as a layer list."""
    return [band(cx, cy, r, t, a0, a1, c, op)]
