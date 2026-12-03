"""SavEmojis Color — small helpers shared by the food & activities drawings (built on kit.py)."""

import math

from kit import *  # noqa: F401,F403

# colour pairs (base, shade)
RED = ('#e8403c', '#b8232b')
TOMATO = ('#f04a3a', '#c42c22')
ORANGE = ('#ff9a2e', '#e0701a')
YELLOW = ('#ffd84d', '#e8ae1c')
LEMON = ('#ffe04a', '#e8b820')
GREEN = ('#5cb34a', '#3e8f33')
LEAF = ('#6cc24a', '#469a2e')
DKGREEN = ('#3f9a45', '#2a7431')
LIME = ('#9ad94a', '#6fb02e')
BROWN = ('#b5743a', '#8a5224')
DKBROWN = ('#7a4524', '#5a2f16')
CRUST = ('#e6a552', '#bd7a30')
BREAD = ('#f5c46e', '#d9963c')
PURPLE = ('#8a55d8', '#6537b0')
BLUE = ('#4fb3f0', '#2c8fd6')
NAVY = ('#3d5bd0', '#2a3f9e')
PINK = ('#ff8fb0', '#e0607f')
CREAM = ('#fff1d0', '#e8cfa0')
SNOW = ('#ffffff', '#d8dee8')
GREY = ('#aab4c2', '#7f8a9a')
STEEL = ('#d4dbe5', '#a3aebd')
DARK = ('#3a3f4b', '#22262f')
CHOC = ('#7a4524', '#55290f')
WOOD = ('#c98a4b', '#9c6330')
GLASS = ('#cfeaff', '#9fcbea')
SILVER = ('#d8dee6', '#a7b2c0')
BRONZE = ('#d98a4a', '#a8602a')
VIOLET = ('#7b55e0', '#5a37b8')
TEAL = ('#2fbfa8', '#1e9482')
MAGENTA = ('#d8337a', '#a8205a')


def tr(dx, dy):
    return f'translate({num(dx)} {num(dy)})'


def g(parts, transform):
    return f'<g transform="{transform}">' + ''.join(parts) + '</g>'


def rot(parts, a, cx=64, cy=64):
    return g(parts, f'rotate({num(a)} {num(cx)} {num(cy)})')


RIM = '#d5dce6'


def P(d, colors, off=3.5, rim=None):
    """A path with its darker shade below (moved down/right, so the rim shows bottom-right).
    `rim`: a thin edge on the top-left too (for white things that would vanish on a white page)."""
    base, shade = colors
    out = [path(d, shade, transform=tr(off, off))]
    if rim:
        out.append(path(d, rim, transform=tr(-1.6, -1.6)))
    return out + [path(d, base)]


def C(cx, cy, r, colors, off=3):
    base, shade = colors
    return [circle(cx + off, cy + off, r, shade), circle(cx, cy, r, base)]


def E(cx, cy, rx, ry, colors, rotate=0, off=3, rim=None):
    base, shade = colors
    out = [ellipse(cx + off, cy + off, rx, ry, shade, rotate=rotate)]
    if rim:
        out.append(ellipse(cx - 1.5, cy - 1.5, rx, ry, rim, rotate=rotate))
    return out + [ellipse(cx, cy, rx, ry, base, rotate=rotate)]


def R(x, y, w, h, rx, colors, off=3, rotate=None):
    base, shade = colors
    r2 = (rotate[0], rotate[1] + off, rotate[2] + off) if rotate else None
    return [rect(x + off, y + off, w, h, rx, shade, rotate=r2), rect(x, y, w, h, rx, base, rotate=rotate)]


def poly(pts):
    return 'M' + 'L'.join(f'{num(x)} {num(y)}' for x, y in pts) + 'Z'


def RP(pts, radius, colors, off=3.5, rim=None):
    return P(rounded_polygon(pts, radius), colors, off, rim)


def line(x1, y1, x2, y2, t, fill, opacity=None):
    """A thick segment with round ends."""
    length = math.hypot(x2 - x1, y2 - y1)
    a = math.degrees(math.atan2(y2 - y1, x2 - x1))
    return rect(x1 - t / 2, y1 - t / 2, length + t, t, t / 2, fill, opacity, rotate=(a, x1, y1))


def curve(p0, p1, bend, t, fill, opacity=None):
    """A thick round-ended arc from p0 to p1 bulging by `bend` (positive = to the left of p0->p1 in screen coords)."""
    (x0, y0), (x1, y1) = p0, p1
    c = math.hypot(x1 - x0, y1 - y0)
    if abs(bend) < .01:
        return line(x0, y0, x1, y1, t, fill, opacity)
    s = abs(bend)
    r = (c * c / 4 + s * s) / (2 * s)
    mx, my = (x0 + x1) / 2, (y0 + y1) / 2
    nx, ny = (y1 - y0) / c, -(x1 - x0) / c          # left normal (screen coords)
    if bend < 0:
        nx, ny = -nx, -ny
    bx, by = mx + nx * s, my + ny * s                # the bulge point
    cx, cy = bx - nx * r, by - ny * r
    a0 = math.degrees(math.atan2(y0 - cy, x0 - cx))
    a1 = math.degrees(math.atan2(y1 - cy, x1 - cx))
    ab = math.degrees(math.atan2(by - cy, bx - cx))
    if (ab - a0) % 360 > (a1 - a0) % 360:
        a0, a1 = a1, a0
    if (a1 - a0) % 360 < 1e-6:
        a1 += 360
    a1 = a0 + (a1 - a0) % 360
    return band(cx, cy, r, t, a0, a1, fill, opacity)


def shine(cx, cy, rx, ry, rotate=-30, opacity=.5):
    return gloss(cx, cy, rx, ry, rotate, opacity)


def leaf(cx, cy, length, width, angle, colors=LEAF, vein=True):
    """A pointed leaf whose base is at (cx, cy), pointing at `angle` degrees."""
    L, W = length, width
    d = f'M0 0C{num(L * .3)} {num(-W)} {num(L * .75)} {num(-W)} {num(L)} 0C{num(L * .75)} {num(W)} {num(L * .3)} {num(W)} 0 0Z'
    t = f'translate({num(cx)} {num(cy)}) rotate({num(angle)})'
    out = [path(d, colors[1], transform=t + ' translate(1.5 2)'), path(d, colors[0], transform=t)]
    if vein:
        out.append(path(f'M{num(L * .1)} -1.2L{num(L * .8)} -.6L{num(L * .8)} .6L{num(L * .1)} 1.2Z', colors[1], .6, t))
    return out


def star(cx, cy, ro, ri, colors, n=5, radius=3, start=-90, off=2.5):
    return P(rounded_polygon(star_points(cx, cy, ro, ri, n, start), radius), colors, off)


def sparkle(cx, cy, r, fill, opacity=None):
    """A four-pointed twinkle."""
    k = r * .22
    d = (f'M{num(cx)} {num(cy - r)}Q{num(cx + k)} {num(cy - k)} {num(cx + r)} {num(cy)}Q{num(cx + k)} {num(cy + k)} {num(cx)} {num(cy + r)}'
         f'Q{num(cx - k)} {num(cy + k)} {num(cx - r)} {num(cy)}Q{num(cx - k)} {num(cy - k)} {num(cx)} {num(cy - r)}Z')
    return path(d, fill, opacity)


def steam(xs, y0=8, y1=34, fill=WHITE, opacity=.8):
    out = []
    for x in xs:
        out.append(curve((x, y1), (x, (y0 + y1) / 2), 4, 5, fill, opacity))
        out.append(curve((x, (y0 + y1) / 2), (x, y0), -4, 5, fill, opacity))
    return out


def glyph(digit, x, y, h, fill):
    """A bold digit 1-3 drawn with shapes, top-left at (x, y), height h."""
    t = h * .2
    w = h * .62
    if digit == 1:
        return [line(x + w * .55, y + t / 2, x + w * .55, y + h - t / 2, t, fill), line(x + w * .55, y + t / 2, x + w * .15, y + h * .28, t, fill)]
    if digit == 2:
        return [curve((x + t / 2, y + h * .3), (x + w * .9, y + h * .42), h * .3, t, fill),
                line(x + w * .9, y + h * .42, x + t / 2, y + h - t / 2, t, fill), line(x + t / 2, y + h - t / 2, x + w, y + h - t / 2, t, fill)]
    if digit == 3:
        cx = x + w * .45
        return [band(cx, y + h * .27, h * .22, t, -160, 90, fill), band(cx, y + h * .71, h * .25, t, -90, 160, fill)]
    if digit == 8:
        return [band(x + w / 2, y + h * .27, h * .2, t, 0, 359.9, fill), band(x + w / 2, y + h * .7, h * .23, t, 0, 359.9, fill)]
    return []


def ring_d(cx, cy, ro, ri):
    """Path data of a ring (use with evenodd)."""
    return (f'M{num(cx - ro)} {num(cy)}A{num(ro)} {num(ro)} 0 1 0 {num(cx + ro)} {num(cy)}A{num(ro)} {num(ro)} 0 1 0 {num(cx - ro)} {num(cy)}Z'
            f'M{num(cx - ri)} {num(cy)}A{num(ri)} {num(ri)} 0 1 0 {num(cx + ri)} {num(cy)}A{num(ri)} {num(ri)} 0 1 0 {num(cx - ri)} {num(cy)}Z')


def eo(d, fill, opacity=None, transform=None):
    """A path filled with the even-odd rule (holes)."""
    return f'<path d="{d}" fill-rule="evenodd"{attrs(fill, opacity, transform)}/>'
