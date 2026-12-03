"""SavEmojis Color — helpers and palette shared by the travel, places, sky and weather drawings (see travel.py)."""

import math

from kit import *  # noqa: F401,F403

# ---------------------------------------------------------------- palette (base, shade)
SKY = ('#66c8f7', '#3ea4e0')
NIGHT = ('#353b80', '#242a5c')
GLASS = ('#c4ebff', '#86c9ee')
METAL = ('#d7dee8', '#a4b0bf')
STEEL = ('#8792a2', '#636d7c')
TIRE = '#2e333d'
RED = ('#f2445f', '#c72a43')
ORANGE = ('#ff9a2e', '#df7316')
YELLOW = ('#ffc83a', '#ef9a1c')
GREEN = ('#5ccb6a', '#35a04a')
DKGREEN = ('#2f9e57', '#1f7a41')
BLUE = ('#4f8df5', '#2f67cf')
TEAL = ('#2ec4b6', '#1a9a8e')
PURPLE = ('#9a72ee', '#7350cc')
PINK = ('#ff7eb0', '#e0558c')
BROWN = ('#b8763e', '#8c5326')
WOOD = ('#dc9d5c', '#b0733a')
WALL = ('#fff1dc', '#e6cba6')
PAPER = ('#f7f9fc', '#ccd6e2')
ROOF = ('#e8553f', '#bb3a2b')
STONE = ('#bcb5b0', '#8e8580')
SAND = ('#f8d78e', '#e0b462')
WATER = ('#4fb3f0', '#2c8fd6')
GRASS = ('#7dd36f', '#4fae4a')
SNOW = ('#ffffff', '#cfdff0')
DARK = ('#3c4250', '#272c37')
CLOUD = ('#edf3fa', '#a3b7cf')
GREY_CLOUD = ('#aab5c5', '#7f8b9c')
MOON = ('#ffe17a', '#efb43a')
MOON_DARK = ('#4d5370', '#383d56')

SH = 'translate(3 3.5)'


def g(parts, transform):
    return f'<g transform="{transform}">' + ''.join(parts) + '</g>'


def flat(parts):
    out = []
    for p in parts:
        if isinstance(p, (list, tuple)):
            out += flat(p)
        elif p:
            out.append(p)
    return out


def sp(d, c, opacity=None):
    """A path with its darker shade copy under it (moved down/right)."""
    return [path(d, c[1], transform=SH), path(d, c[0], opacity)]


def sr(x, y, w, h, rx, c, rotate=None):
    """A rounded rect whose shade shows as a rim at the bottom right (silhouette = the given box)."""
    return [rect(x, y, w, h, rx, c[1], rotate=rotate), rect(x, y, w - 3, h - 3.5, max(rx - 1, 0), c[0], rotate=rotate)]


def sc(cx, cy, r, c):
    return [circle(cx, cy, r, c[1]), circle(cx - 2.5, cy - 3, r - 2.5, c[0])]


def se(cx, cy, rx, ry, c, rot=0):
    return [ellipse(cx + 2.5, cy + 3, rx, ry, c[1], rotate=rot), ellipse(cx, cy, rx, ry, c[0], rotate=rot)]


def ring(cx, cy, ro, ri, fill, opacity=None):
    """A ring: outer circle clockwise, inner counter-clockwise (works with the non-zero rule)."""
    d = (f'M{num(cx - ro)} {num(cy)}A{num(ro)} {num(ro)} 0 1 1 {num(cx + ro)} {num(cy)}A{num(ro)} {num(ro)} 0 1 1 {num(cx - ro)} {num(cy)}Z'
         f'M{num(cx - ri)} {num(cy)}A{num(ri)} {num(ri)} 0 1 0 {num(cx + ri)} {num(cy)}A{num(ri)} {num(ri)} 0 1 0 {num(cx - ri)} {num(cy)}Z')
    return path(d, fill, opacity)


def ering(cx, cy, rxo, ryo, rxi, ryi, fill, opacity=None, rotate=0):
    d = (f'M{num(cx - rxo)} {num(cy)}A{num(rxo)} {num(ryo)} 0 1 1 {num(cx + rxo)} {num(cy)}A{num(rxo)} {num(ryo)} 0 1 1 {num(cx - rxo)} {num(cy)}Z'
         f'M{num(cx - rxi)} {num(cy)}A{num(rxi)} {num(ryi)} 0 1 0 {num(cx + rxi)} {num(cy)}A{num(rxi)} {num(ryi)} 0 1 0 {num(cx - rxi)} {num(cy)}Z')
    return path(d, fill, opacity, f'rotate({num(rotate)} {num(cx)} {num(cy)})' if rotate else None)


def bar(x0, y0, x1, y1, t, fill, opacity=None):
    """A thick segment with round ends."""
    length = math.hypot(x1 - x0, y1 - y0)
    angle = math.degrees(math.atan2(y1 - y0, x1 - x0))
    return rect(x0 - t / 2, y0 - t / 2, length + t, t, t / 2, fill, opacity, rotate=(angle, x0, y0))


def poly(pts, fill, opacity=None):
    return path('M' + 'L'.join(f'{num(x)} {num(y)}' for x, y in pts) + 'Z', fill, opacity)


def rpoly(pts, r, fill, opacity=None, transform=None):
    return path(rounded_polygon(pts, r), fill, opacity, transform)


def srpoly(pts, r, c):
    d = rounded_polygon(pts, r)
    return [path(d, c[1], transform=SH), path(d, c[0])]


def shine(x, y, w=10, h=5, rot=-30, op=.5):
    return gloss(x, y, w, h, rot, op)


# ---------------------------------------------------------------- vehicles

def wheel(cx, cy, r, hub=METAL):
    return [circle(cx + 1.5, cy + 1.5, r, '#1d2028'), circle(cx, cy, r, TIRE), circle(cx, cy, r * .5, hub[1]),
            circle(cx - .8, cy - .8, r * .42, hub[0]), circle(cx - r * .45, cy - r * .5, r * .16, WHITE, .35)]


def window(x, y, w, h, rx=4, c=GLASS):
    return [rect(x, y, w, h, rx, c[1]), rect(x, y, w - 1.5, h - 2, rx, c[0]),
            path(f'M{num(x + w * .2)} {num(y + 2)}h{num(w * .22)}l{num(-w * .3)} {num(h - 5)}h{num(-w * .1)}Z', WHITE, .55)
            if w > h * .6 else rect(x + 2, y + 2, w * .25, h * .5, 1.5, WHITE, .5)]


def light(cx, cy, r, c='#fff3a8'):
    return [circle(cx, cy, r, c), circle(cx - r * .3, cy - r * .3, r * .35, WHITE, .7)]


# ---------------------------------------------------------------- scenes on a rounded card

CL, CT, CR, CB, CRAD = 5, 5, 119, 119, 18


def card(c, shade='#00000000'):
    """The square card of a scene (sky colour c[0]); its shade rim c[1]."""
    return [rect(CL + 3, CT + 4, CR - CL, CB - CT, CRAD, c[1]), rect(CL, CT, CR - CL, CB - CT, CRAD, c[0])]


def card_fill(top, color, opacity=None):
    """Fill the card from a top edge down to the card's rounded bottom.
    `top` is a path start 'M5 y ...' that ends on the right edge (x = 119), both ends at y <= 101."""
    r = CRAD
    d = top + f'V{CB - r}A{r} {r} 0 0 1 {CR - r} {CB}H{CL + r}A{r} {r} 0 0 1 {CL} {CB - r}Z'
    return path(d, color, opacity)


def card_band(y, color, opacity=None):
    return card_fill(f'M{CL} {y}H{CR}', color, opacity)


def card_sky_bands(colors, y0, step):
    """Horizontal bands (a soft gradient) from y0 downwards."""
    return [card_band(y0 + i * step, c) for i, c in enumerate(colors)]


def card_shine():
    return [gloss(30, 22, 14, 6, -28, .35)]


# ---------------------------------------------------------------- clouds, sun, stars

def cloud(cx, cy, s, c=CLOUD, shine_it=True):
    """A puffy cloud centred on (cx, cy), about 100*s wide."""
    bumps = [(-26, 6, 20), (-6, -8, 26), (20, -2, 22), (34, 10, 16)]
    base_d = f'M{num(cx - 44 * s)} {num(cy + 26 * s)}'
    out_sh, out = [], []
    for dx, dy, r in bumps:
        out_sh.append(circle(cx + dx * s + 3, cy + dy * s + 3.5, r * s, c[1]))
        out.append(circle(cx + dx * s, cy + dy * s, r * s, c[0]))
    body = rect(cx - 46 * s, cy + 2 * s, 96 * s, 24 * s, 12 * s, c[0])
    body_sh = rect(cx - 46 * s + 3, cy + 2 * s + 3.5, 96 * s, 24 * s, 12 * s, c[1])
    res = out_sh + [body_sh] + out + [body]
    if shine_it:
        res.append(gloss(cx - 12 * s, cy - 18 * s, 12 * s, 6 * s, -25, .6))
    return res


def sun(cx, cy, r, rays=True, n=10):
    out = []
    if rays:
        for i in range(n):
            a = i * 360 / n - 90
            p = [polar(cx, cy, r * 1.85, a), polar(cx, cy, r * 1.15, a - 13), polar(cx, cy, r * 1.15, a + 13)]
            out.append(rpoly(p, 3, '#ffb22e'))
    out += [circle(cx + 2, cy + 2.5, r, '#f39a1a'), circle(cx, cy, r, '#ffd23f'), gloss(cx - r * .38, cy - r * .42, r * .36, r * .2, -35, .6)]
    return out


def star(cx, cy, r, c=YELLOW, rot=0, shine_it=True):
    pts_s = star_points(cx + 2, cy + 2.5, r, r * .45, start=-90 + rot)
    pts = star_points(cx, cy, r, r * .45, start=-90 + rot)
    out = [path(rounded_polygon(pts_s, r * .12), c[1]), path(rounded_polygon(pts, r * .12), c[0])]
    if shine_it and r > 8:
        out.append(ellipse(cx - r * .25, cy - r * .2, r * .2, r * .11, WHITE, .55, -35))
    return out


def sparkle(cx, cy, r, fill=WHITE, opacity=None):
    """A four-point twinkle."""
    k = r * .22
    d = (f'M{num(cx)} {num(cy - r)}Q{num(cx + k)} {num(cy - k)} {num(cx + r)} {num(cy)}Q{num(cx + k)} {num(cy + k)} {num(cx)} {num(cy + r)}'
         f'Q{num(cx - k)} {num(cy + k)} {num(cx - r)} {num(cy)}Q{num(cx - k)} {num(cy - k)} {num(cx)} {num(cy - r)}Z')
    return path(d, fill, opacity)


def mountain(pts, c, snow=None, r=6):
    """A mountain polygon with its shade; snow = list of points of a snow cap."""
    out = srpoly(pts, r, c)
    if snow:
        cx = sum(x for x, y in snow) / len(snow)
        cy = sum(y for x, y in snow) / len(snow)
        inner = [(cx + (x - cx) * .84, cy + (y - cy) * .84 + 1.5) for x, y in snow]
        out += [rpoly(snow, 3, '#c4d8ee'), rpoly(inner, 3, WHITE)]
    return out


def crescent_path(cx, cy, R, dx, dy, R2):
    """Outer circle (cx, cy, R) minus a circle (cx+dx, cy+dy, R2): the lit crescent away from the cut."""
    d = math.hypot(dx, dy)
    a = (R * R - R2 * R2 + d * d) / (2 * d)
    h = math.sqrt(max(R * R - a * a, 0))
    ux, uy = dx / d, dy / d
    mx, my = cx + a * ux, cy + a * uy
    p1 = (mx - h * uy, my + h * ux)
    p2 = (mx + h * uy, my - h * ux)
    return (f'M{num(p1[0])} {num(p1[1])}A{num(R)} {num(R)} 0 1 1 {num(p2[0])} {num(p2[1])}'
            f'A{num(R2)} {num(R2)} 0 0 0 {num(p1[0])} {num(p1[1])}Z')
