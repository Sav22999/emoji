#!/usr/bin/env python3
"""
SavEmojis Color — the shared kit: palette, shapes and the helpers every set uses (see ../STYLE.md).

Every emoji is drawn from scratch with this kit, on a 128 × 128 grid. The style:

- soft, rounded shapes without outlines;
- volume from a darker rim at the bottom right (the "shade" drawn under the body, which is moved up and left);
- a glass highlight: a white, half transparent shine at the top left, like the panels of SavComponents Glass;
- eyes with a small white light in them, thick rounded features.

Only filled shapes are used (no strokes, no gradients, no masks): the same drawing then becomes every font format
(COLRv0, OpenType-SVG, bitmaps) without changing.
"""

import math
import os

# ---------------------------------------------------------------- palette

INK = '#45290c'          # features of the faces
WHITE = '#ffffff'
FACE = ('#ffc83a', '#ef9a1c')                    # base, shade
ANGRY = ('#f4694c', '#d2412b')
TONGUE = '#ec5a6e'
MOUTH = '#7a3510'
TEAR = '#4fb3f0'
TEAR_SHADE = '#2c8fd6'
HEART = ('#f2445f', '#c72a43')
BLUSH = '#ff6f7f'
GOLD = ('#ffc83a', '#ef9a1c')
# skin tones: default (yellow) and the five Fitzpatrick tones, (base, shade)
TONES = {
    '': ('#ffc83a', '#ef9a1c'),
    '1f3fb': ('#fbe0cb', '#e5bc9c'),
    '1f3fc': ('#ecc79f', '#d3a376'),
    '1f3fd': ('#cf9a6c', '#b17a4d'),
    '1f3fe': ('#a36a44', '#83502f'),
    '1f3ff': ('#64412d', '#4a2e1f'),
}


# ---------------------------------------------------------------- the kit

def num(v):
    return f'{v:.2f}'.rstrip('0').rstrip('.')


def attrs(fill, opacity=None, transform=None):
    out = f' fill="{fill}"'
    if opacity is not None:
        out += f' fill-opacity="{num(opacity)}"'
    if transform:
        out += f' transform="{transform}"'
    return out


def circle(cx, cy, r, fill, opacity=None):
    return f'<circle cx="{num(cx)}" cy="{num(cy)}" r="{num(r)}"{attrs(fill, opacity)}/>'


def ellipse(cx, cy, rx, ry, fill, opacity=None, rotate=0):
    t = f'rotate({num(rotate)} {num(cx)} {num(cy)})' if rotate else None
    return f'<ellipse cx="{num(cx)}" cy="{num(cy)}" rx="{num(rx)}" ry="{num(ry)}"{attrs(fill, opacity, t)}/>'


def rect(x, y, w, h, rx, fill, opacity=None, rotate=None):
    t = f'rotate({num(rotate[0])} {num(rotate[1])} {num(rotate[2])})' if rotate else None
    return f'<rect x="{num(x)}" y="{num(y)}" width="{num(w)}" height="{num(h)}" rx="{num(rx)}"{attrs(fill, opacity, t)}/>'


def path(d, fill, opacity=None, transform=None):
    return f'<path d="{d}"{attrs(fill, opacity, transform)}/>'


def polar(cx, cy, r, a):
    a = math.radians(a)
    return cx + r * math.cos(a), cy + r * math.sin(a)


def band(cx, cy, r, t, a0, a1, fill, opacity=None):
    """A thick arc with round ends (smiles, closed eyes). Angles in degrees, 0 = right, 90 = down."""
    ro, ri, cap = r + t / 2, r - t / 2, t / 2
    large = 1 if (a1 - a0) % 360 > 180 else 0
    p0, p1 = polar(cx, cy, ro, a0), polar(cx, cy, ro, a1)
    q1, q0 = polar(cx, cy, ri, a1), polar(cx, cy, ri, a0)
    d = (f'M{num(p0[0])} {num(p0[1])}A{num(ro)} {num(ro)} 0 {large} 1 {num(p1[0])} {num(p1[1])}'
         f'A{num(cap)} {num(cap)} 0 0 1 {num(q1[0])} {num(q1[1])}'
         f'A{num(ri)} {num(ri)} 0 {large} 0 {num(q0[0])} {num(q0[1])}'
         f'A{num(cap)} {num(cap)} 0 0 1 {num(p0[0])} {num(p0[1])}Z')
    return path(d, fill, opacity)


HEART_D = ('M0 .95C-.16 .8-1 .26-1-.3C-1-.76-.62-.96-.33-.96C-.15-.96-.04-.86 0-.7C.04-.86 .15-.96 .33-.96'
           'C.62-.96 1-.76 1-.3C1 .26 .16 .8 0 .95Z')
DROP_D = 'M0-1C.22-.62 .7-.12 .7 .3C.7 .72 .38 1 0 1C-.38 1-.7 .72-.7 .3C-.7-.12-.22-.62 0-1Z'


def heart(cx, cy, s, fill, opacity=None, rotate=0):
    return path(HEART_D, fill, opacity, f'translate({num(cx)} {num(cy)}) rotate({num(rotate)}) scale({num(s)})')


def drop(cx, cy, s, fill, opacity=None, rotate=0):
    return path(DROP_D, fill, opacity, f'translate({num(cx)} {num(cy)}) rotate({num(rotate)}) scale({num(s)})')


def star_points(cx, cy, r_out, r_in, n=5, start=-90):
    pts = []
    for i in range(n * 2):
        r = r_out if i % 2 == 0 else r_in
        pts.append(polar(cx, cy, r, start + i * 180 / n))
    return pts


def rounded_polygon(pts, radius):
    """A polygon with rounded corners (quadratic curves at each corner)."""
    n = len(pts)
    d = ''
    for i in range(n):
        p0, p1, p2 = pts[i - 1], pts[i], pts[(i + 1) % n]
        def toward(a, b, dist):
            length = math.hypot(b[0] - a[0], b[1] - a[1]) or 1
            k = min(dist, length / 2) / length
            return a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k
        a = toward(p1, p0, radius)
        b = toward(p1, p2, radius)
        d += ('M' if i == 0 else 'L') + f'{num(a[0])} {num(a[1])}Q{num(p1[0])} {num(p1[1])} {num(b[0])} {num(b[1])}'
    return d + 'Z'


def gloss(cx, cy, rx, ry, rotate=-30, opacity=.5):
    """The glass shine."""
    return ellipse(cx, cy, rx, ry, WHITE, opacity, rotate)


def fit(parts, k, dx=0, dy=0):
    """The drawing scaled by k around the centre of the grid and moved by (dx, dy): to bring back inside the grid a
    drawing that would be cut by its edges."""
    o = 64 * (1 - k)
    body = ''.join(p for p in parts if p)
    return [f'<g transform="matrix({num(k)} 0 0 {num(k)} {num(o + dx)} {num(o + dy)})">{body}</g>']


def svg(*parts):
    body = '\n  '.join(p for p in parts if p)
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">\n  {body}\n</svg>\n'


# ---------------------------------------------------------------- face kit (smileys, cat faces, people...)

def face(colors=FACE):
    base, shade = colors
    return [circle(64, 64, 58, shade), circle(61, 60.5, 53.5, base), gloss(40, 30, 19, 10, -32, .55), circle(24, 50, 4, WHITE, .4)]


def eyes_open(y=54, ry=9.5):
    out = []
    for x in (44, 84):
        out += [ellipse(x, y, 7, ry, INK), circle(x + 2.4, y - ry / 2.4, 2.8, WHITE, .95)]
    return out


def eyes_happy(y=58):
    return [band(x, y, 9, 6, 200, 340, INK) for x in (44, 84)]


def eyes_laugh(y=54):
    # > <, rounded
    out = []
    for x, s in ((44, 1), (84, -1)):
        pts = [(x - 9 * s, y - 9), (x + 8 * s, y), (x - 9 * s, y + 9)]
        out.append(chevron(pts, 6, INK))
    return out


def chevron(pts, t, fill):
    """Two thick rounded segments meeting at a corner (a 'v' or '>' shape)."""
    out = []
    for a, b in ((pts[0], pts[1]), (pts[1], pts[2])):
        length = math.hypot(b[0] - a[0], b[1] - a[1])
        angle = math.degrees(math.atan2(b[1] - a[1], b[0] - a[0]))
        out.append(rect(a[0] - t / 2, a[1] - t / 2, length + t, t, t / 2, fill, rotate=(angle, a[0], a[1])))
    return ''.join(out)


def eyes_wink(y=54):
    return [ellipse(44, y, 7, 9.5, INK), circle(46.4, y - 4, 2.8, WHITE, .95), band(84, y + 4, 9, 6, 200, 340, INK)]


def eyes_heart(y=52):
    out = []
    for x in (42, 86):
        out += [heart(x + 1.5, y + 2, 15, HEART[1]), heart(x, y, 15, HEART[0]), ellipse(x - 6, y - 7, 4.5, 2.6, WHITE, .6, -35)]
    return out


def brows_sad(y=36):
    return [rect(32, y, 22, 6, 3, INK, rotate=(-14, 43, y + 3)), rect(74, y, 22, 6, 3, INK, rotate=(14, 85, y + 3))]


def brows_angry(y=38):
    return [rect(30, y, 26, 7, 3.5, INK, rotate=(22, 43, y + 3.5)), rect(72, y, 26, 7, 3.5, INK, rotate=(-22, 85, y + 3.5))]


def mouth_smile(y=70, r=26, t=6.5):
    return [band(64, y, r, t, 28, 152, INK)]


def mouth_grin(top=74, bottom=104, half=31, tongue=True):
    l, r = 64 - half, 64 + half
    d = f'M{l} {top}Q64 {top - 3} {r} {top}C{r - 2} {bottom - 4} {64 + half * .45} {bottom} 64 {bottom}C{64 - half * .45} {bottom} {l + 2} {bottom - 4} {l} {top}Z'
    out = [path(d, MOUTH)]
    teeth = f'M{l + 1.5} {top + .5}Q64 {top - 2.5} {r - 1.5} {top + .5}Q{r - 2.5} {top + 9} {r - 4.5} {top + 11}L{l + 4.5} {top + 11}Q{l + 2.5} {top + 9} {l + 1.5} {top + .5}Z'
    out.append(path(teeth, WHITE))
    if tongue:
        out.append(ellipse(64, bottom - 7, half * .5, 6.5, TONGUE))
    return out


def mouth_frown(y=104, r=24, t=6.5):
    return [band(64, y, r, t, 212, 328, INK)]


def mouth_o(y=88):
    return [ellipse(64, y, 9.5, 12, MOUTH), ellipse(64, y + 6, 6, 4, TONGUE, .9)]


def blush():
    return [ellipse(30, 74, 9, 5.5, BLUSH, .45), ellipse(98, 74, 9, 5.5, BLUSH, .45)]


def tear(x, y, s=9, rotate=0):
    return [drop(x + 1, y + 1.5, s, TEAR_SHADE, rotate=rotate), drop(x, y, s, TEAR, rotate=rotate),
            ellipse(x - s * .25, y + s * .15, s * .16, s * .26, WHITE, .65, rotate)]


def sunglasses(y=52):
    out = [rect(20, y - 9, 88, 7, 3.5, '#22262f')]
    for x0 in (22, 68):
        x1 = x0 + 38
        d = (f'M{x0} {y - 6}H{x1}Q{x1 + 2} {y - 6} {x1} {y + 4}C{x1 - 2} {y + 16} {x0 + 26} {y + 20} {x0 + 19} {y + 20}'
             f'C{x0 + 9} {y + 20} {x0} {y + 14} {x0} {y + 4}Z')
        out += [path(d, '#2b303b'), ellipse(x0 + 12, y + 2, 7, 3.2, WHITE, .35, -28)]
    return out


def tone_name(base, tone):
    """File name of an emoji with a skin tone: tone_name('1f44d', '1f3fd') -> '1f44d-1f3fd' ('' = default yellow)."""
    return base if not tone else f'{base}-{tone}'


def thick(p0, p1, t, fill, opacity=None):
    """A straight bar of thickness t with round ends, from p0 to p1."""
    (x0, y0), (x1, y1) = p0, p1
    length = math.hypot(x1 - x0, y1 - y0)
    return rect(x0 - t / 2, y0 - t / 2, length + t, t, t / 2, fill, opacity,
                rotate=(math.degrees(math.atan2(y1 - y0, x1 - x0)), x0, y0))


def poly_band(pts, t, fill):
    """A thick polyline with round ends, through the points pts (drawn as one filled shape)."""
    left, right = [], []
    n = len(pts)
    for i, (x, y) in enumerate(pts):
        a, b = pts[max(i - 1, 0)], pts[min(i + 1, n - 1)]
        dx, dy = b[0] - a[0], b[1] - a[1]
        length = math.hypot(dx, dy)
        nx, ny = -dy / length * t / 2, dx / length * t / 2
        left.append((x + nx, y + ny))
        right.append((x - nx, y - ny))
    d = 'M' + 'L'.join(f'{num(x)} {num(y)}' for x, y in left + right[::-1]) + 'Z'
    # the round ends as two discs (an arc in the outline would bulge the wrong way for some directions)
    return path(d, fill) + circle(*pts[0], t / 2, fill) + circle(*pts[-1], t / 2, fill)


def qcurve(p0, p1, bend, t, fill):
    """A thick curve with round ends from p0 to p1, bulging by about `bend` to the left of p0->p1."""
    (x0, y0), (x1, y1) = p0, p1
    length = math.hypot(x1 - x0, y1 - y0)
    cx = (x0 + x1) / 2 + (y1 - y0) / length * bend * 2
    cy = (y0 + y1) / 2 - (x1 - x0) / length * bend * 2
    pts = [((1 - u) ** 2 * x0 + 2 * (1 - u) * u * cx + u * u * x1, (1 - u) ** 2 * y0 + 2 * (1 - u) * u * cy + u * u * y1)
           for u in (i / 24 for i in range(25))]
    return poly_band(pts, t, fill)


def shaded_path(d, colors, off=3):
    """A path with its darker copy moved down-right: colors = (base, shade)."""
    return [path(d, colors[1], transform=f'translate({num(off)} {num(off)})'), path(d, colors[0])]
