"""SavEmojis Color — objects: shared helpers (shaded shapes, thick lines, glyphs) and the objects palette."""

import math

from kit import *  # noqa: F401,F403

# ---------------------------------------------------------------- palette (base, shade)
METAL = ('#cfd7e2', '#9aa5b4')
STEEL = ('#9aa5b4', '#6f7a8a')
DARK = ('#4a5260', '#2f3540')
BLACK = ('#2f3540', '#1c2027')
WOOD = ('#c98a4b', '#9a6230')
LWOOD = ('#e2b07a', '#c18a52')
LEATHER = ('#a8642e', '#7f4519')
RED = ('#f2445f', '#c72a43')
ORANGE = ('#ff9a2e', '#d9701a')
YELLOW = ('#ffd84d', '#f0a91c')
GREEN = ('#5cc46a', '#3a9a4a')
LGREEN = ('#9be07a', '#6cba4c')
BLUE = ('#4fb3f0', '#2c8fd6')
NAVY = ('#3d6fd6', '#2a50a8')
PURPLE = ('#9b6be0', '#7246b8')
PINK = ('#ff8fb3', '#e0608a')
TEAL = ('#3cc6c0', '#24999a')
PAPER = ('#fbf7ee', '#d9cfbb')
WHITEISH = ('#f4f7fb', '#c9d2de')
CREAM = ('#fff1cc', '#e9cf8f')
BROWN = ('#8a5a33', '#66401f')
SCREEN = ('#3b4a63', '#26324a')
GLASS = '#bfe6ff'

O = [3.5, 3.5]   # current shade offset (changed inside tilted groups so the rim stays bottom-right)


def flat(parts):
    out = []
    for p in parts:
        if isinstance(p, (list, tuple)):
            out += flat(p)
        elif p:
            out.append(p)
    return out


def g(parts, transform):
    return f'<g transform="{transform}">' + ''.join(flat(parts)) + '</g>'


def tilted(angle, build, cx=64, cy=64):
    """Draw build() rotated by angle around (cx, cy), keeping the shade towards the bottom right."""
    a = math.radians(-angle)
    old = O[:]
    O[0] = 3.5 * math.cos(a) - 3.5 * math.sin(a)
    O[1] = 3.5 * math.sin(a) + 3.5 * math.cos(a)
    try:
        parts = build()
    finally:
        O[:] = old
    return [g(parts, f'rotate({num(angle)} {num(cx)} {num(cy)})')]


def sp(d, c, k=1):
    """Shaded path: c = (base, shade)."""
    if isinstance(c, str):
        return [path(d, c)]
    return [path(d, c[1], transform=f'translate({num(O[0] * k)} {num(O[1] * k)})'), path(d, c[0])]


def sr(x, y, w, h, rx, c, k=1):
    if isinstance(c, str):
        return [rect(x, y, w, h, rx, c)]
    return [rect(x + O[0] * k, y + O[1] * k, w, h, rx, c[1]), rect(x, y, w, h, rx, c[0])]


def sc(cx, cy, r, c, k=1):
    if isinstance(c, str):
        return [circle(cx, cy, r, c)]
    return [circle(cx + O[0] * k, cy + O[1] * k, r, c[1]), circle(cx, cy, r, c[0])]


def se(cx, cy, rx, ry, c, rot=0, k=1):
    if isinstance(c, str):
        return [ellipse(cx, cy, rx, ry, c, rotate=rot)]
    return [ellipse(cx + O[0] * k, cy + O[1] * k, rx, ry, c[1], rotate=rot), ellipse(cx, cy, rx, ry, c[0], rotate=rot)]


def spoly(pts, rad, c, k=1):
    return sp(rounded_polygon(pts, rad), c, k)


def poly(pts, rad, fill, opacity=None):
    return path(rounded_polygon(pts, rad), fill, opacity)


def seg(x1, y1, x2, y2, t, fill, opacity=None):
    """A thick line with round ends."""
    length = math.hypot(x2 - x1, y2 - y1)
    angle = math.degrees(math.atan2(y2 - y1, x2 - x1))
    return rect(x1 - t / 2, y1 - t / 2, length + t, t, t / 2, fill, opacity, rotate=(angle, x1, y1))


def line(pts, t, fill, opacity=None):
    return [seg(*pts[i], *pts[i + 1], t, fill, opacity) for i in range(len(pts) - 1)]


def sline(pts, t, c, k=1):
    """Shaded thick polyline."""
    sh = [(x + O[0] * k * .8, y + O[1] * k * .8) for x, y in pts]
    return line(sh, t, c[1]) + line(pts, t, c[0])


def sband(cx, cy, r, t, a0, a1, c, k=1):
    return [band(cx + O[0] * k * .8, cy + O[1] * k * .8, r, t, a0, a1, c[1]), band(cx, cy, r, t, a0, a1, c[0])]


def shine(cx, cy, rx, ry, rot=-30, op=.5):
    return gloss(cx, cy, rx, ry, rot, op)


def star(cx, cy, ro, ri, fill, n=5, rad=2):
    return path(rounded_polygon(star_points(cx, cy, ro, ri, n), rad), fill)


def arc_path(cx, cy, r, a0, a1):
    p0, p1 = polar(cx, cy, r, a0), polar(cx, cy, r, a1)
    large = 1 if (a1 - a0) % 360 > 180 else 0
    return f'M{num(cx)} {num(cy)}L{num(p0[0])} {num(p0[1])}A{num(r)} {num(r)} 0 {large} 1 {num(p1[0])} {num(p1[1])}Z'


def slash(fill=RED[0], t=10):
    return [seg(22, 22, 106, 106, t + 4, WHITE), seg(22, 22, 106, 106, t, fill)]


# ---------------------------------------------------------------- glyphs (drawn as shapes)

def glyph_dollar(cx, cy, s, fill, t=None):
    t = t or s * .32
    r = s * .3
    return [band(cx, cy - r, r, t, 90, 340, fill), band(cx, cy + r, r, t, 270, 520, fill),
            seg(cx, cy - s * .95, cx, cy + s * .95, t * .7, fill)]


def glyph_euro(cx, cy, s, fill, t=None):
    t = t or s * .3
    return [band(cx + s * .1, cy, s * .62, t, 45, 315, fill), seg(cx - s * .78, cy - s * .18, cx + s * .1, cy - s * .18, t * .75, fill),
            seg(cx - s * .78, cy + s * .2, cx + s * .05, cy + s * .2, t * .75, fill)]


def glyph_pound(cx, cy, s, fill, t=None):
    t = t or s * .3
    return [band(cx + s * .12, cy - s * .38, s * .36, t, 180, 350, fill),
            seg(cx - s * .24, cy - s * .38, cx - s * .24, cy + s * .6, t, fill),
            seg(cx - s * .55, cy + s * .7, cx + s * .55, cy + s * .7, t, fill),
            seg(cx - s * .55, cy + s * .08, cx + s * .2, cy + s * .08, t * .8, fill)]


def glyph_yen(cx, cy, s, fill, t=None):
    t = t or s * .28
    return [seg(cx - s * .55, cy - s * .8, cx, cy - s * .05, t, fill), seg(cx + s * .55, cy - s * .8, cx, cy - s * .05, t, fill),
            seg(cx, cy - s * .05, cx, cy + s * .8, t, fill),
            seg(cx - s * .45, cy + s * .12, cx + s * .45, cy + s * .12, t * .75, fill),
            seg(cx - s * .45, cy + s * .45, cx + s * .45, cy + s * .45, t * .75, fill)]


def note_head(x, y, fill, s=1):
    return ellipse(x, y, 9 * s, 6.5 * s, fill, rotate=-25)


def music_note(x, y, fill, s=1, flag=True):
    """Eighth note, head centre at (x, y)."""
    out = [note_head(x, y, fill, s), rect(x + 5.5 * s, y - 40 * s, 5 * s, 41 * s, 2.5 * s, fill)]
    if flag:
        out.append(path(f'M{num(x + 6 * s)} {num(y - 40 * s)}C{num(x + 12 * s)} {num(y - 30 * s)} {num(x + 26 * s)} {num(y - 26 * s)} '
                        f'{num(x + 20 * s)} {num(y - 10 * s)}C{num(x + 20 * s)} {num(y - 20 * s)} {num(x + 14 * s)} {num(y - 24 * s)} '
                        f'{num(x + 8 * s)} {num(y - 26 * s)}Z', fill))
    return out


def check(cx, cy, s, fill, t=None):
    t = t or s * .3
    return line([(cx - s * .5, cy), (cx - s * .12, cy + s * .4), (cx + s * .6, cy - s * .45)], t, fill)


def arrow(x1, y1, x2, y2, t, fill, head=None):
    head = head or t * 2.2
    a = math.atan2(y2 - y1, x2 - x1)
    bx, by = x2 - math.cos(a) * head * .9, y2 - math.sin(a) * head * .9
    p1 = (bx + math.cos(a + math.pi / 2) * head, by + math.sin(a + math.pi / 2) * head)
    p2 = (bx - math.cos(a + math.pi / 2) * head, by - math.sin(a + math.pi / 2) * head)
    return [seg(x1, y1, bx, by, t, fill), poly([(x2, y2), p1, p2], t * .3, fill)]


def mix(a, b, k):
    """Blend colour a towards colour b by k (0..1)."""
    a, b = a.lstrip('#'), b.lstrip('#')
    out = [round(int(a[i:i + 2], 16) * (1 - k) + int(b[i:i + 2], 16) * k) for i in (0, 2, 4)]
    return '#' + ''.join(f'{v:02x}' for v in out)
