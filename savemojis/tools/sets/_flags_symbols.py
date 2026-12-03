"""SavEmojis Color — the symbol flags: chequered, triangular, crossed, black, white, rainbow, transgender, pirate.

They wave on a pole: a flag drawn in (u, v) coordinates (0..1 along the cloth, 0..1 top to bottom) is warped onto a
waving cloth, so stripes and chequers follow the folds.
"""

import math

from kit import *  # noqa: F401,F403
from sets._flags_kit import d_of, WH

POLE = ('#9aa3ae', '#717a86')
X0, X1, Y0, HT = 27, 116, 14, 58


def warp(u, v):
    amp = 5.5 * (0.35 + 0.65 * u)
    dy = amp * math.sin(2 * math.pi * (u * 1.05 + .02))
    return X0 + (X1 - X0) * u, Y0 + HT * v + dy - 6 * u * (1 - v) * .2 + 4 * u * v * .2


def uv_poly(pts, n=14):
    """Warp a polygon given in (u, v), subdividing its edges so they bend with the cloth."""
    out = []
    for i in range(len(pts)):
        (u0, v0), (u1, v1) = pts[i], pts[(i + 1) % len(pts)]
        steps = max(1, int(abs(u1 - u0) * n * 2) + (2 if abs(v1 - v0) > 0 else 0))
        for k in range(steps):
            t = k / steps
            out.append(warp(u0 + (u1 - u0) * t, v0 + (v1 - v0) * t))
    return out


def uv_rect(u0, v0, u1, v1):
    return [(u0, v0), (u1, v0), (u1, v1), (u0, v1)]


def cloth(fill_layers, shade):
    """Pole, cloth with its darker rim, the drawing on it, two soft folds and the glass shine."""
    outline = uv_poly(uv_rect(0, 0, 1, 1))
    rim = [(x + 2.5, y + 3) for x, y in outline]
    out = pole()
    out.append(path(d_of(rim), shade))
    out += fill_layers
    for u0, u1 in ((.18, .36), (.66, .84)):
        out.append(path(d_of(uv_poly(uv_rect(u0, 0, u1, 1))), '#000000', .1))
    out.append(ellipse(46, 24, 13, 4.5, WHITE, .5, -12))
    return out


def pole():
    return [rect(18, 10, 9, 114, 4.5, POLE[1]), rect(17, 9, 7.5, 113, 3.75, POLE[0]), rect(18.5, 14, 2.5, 100, 1.25, WHITE, .45),
            circle(21.5, 9, 6.5, '#d9961c'), circle(20.5, 8, 5.5, '#ffc83a'), circle(18.5, 6, 2, WHITE, .6)]


def stripes(cols):
    n = len(cols)
    out = []
    for k, c in enumerate(cols):
        v1 = (k + 1) / n + (0.004 if k < n - 1 else 0)
        out.append(path(d_of(uv_poly(uv_rect(0, k / n, 1, v1))), c))
    return out


def plain(c, shade):
    return cloth([path(d_of(uv_poly(uv_rect(0, 0, 1, 1))), c)], shade)


def chequered():
    cells = [path(d_of(uv_poly(uv_rect(0, 0, 1, 1))), '#f4f4f0')]
    nu, nv = 6, 4
    for i in range(nu):
        for j in range(nv):
            if (i + j) % 2 == 0:
                cells.append(path(d_of(uv_poly(uv_rect(i / nu, j / nv, (i + 1) / nu, (j + 1) / nv), 8)), '#2b2d33'))
    return cloth(cells, '#1c1d22')


def pirate():
    out = plain('#2e3038', '#17181d')[:-3]
    cx, cy = 72, 40
    for a in (35, -35):
        out.append(rect(cx - 25, cy + 8, 50, 6, 3, WH, rotate=(a, cx, cy + 11)))
        for side in (-1, 1):
            px, py = cx + side * 24 * math.cos(math.radians(a)), cy + 11 + side * 24 * math.sin(math.radians(a))
            ox, oy = -math.sin(math.radians(a)) * 2.6, math.cos(math.radians(a)) * 2.6
            out += [circle(px + ox, py + oy, 3.3, WH), circle(px - ox, py - oy, 3.3, WH)]
    out += [circle(cx, cy - 4, 14, WH), rect(cx - 8.5, cy + 4, 17, 11, 4, WH),
            ellipse(cx - 5.5, cy - 3, 4, 4.6, '#2e3038'), ellipse(cx + 5.5, cy - 3, 4, 4.6, '#2e3038'),
            path(f'M{cx} {cy + 2}L{cx + 2.4} {cy + 6.5}H{cx - 2.4}Z', '#2e3038'),
            rect(cx - 4.5, cy + 10, 2, 5, 1, '#2e3038'), rect(cx - 1, cy + 10, 2, 5, 1, '#2e3038'), rect(cx + 2.5, cy + 10, 2, 5, 1, '#2e3038')]
    folds = plain('#2e3038', '#17181d')[-3:]
    return out + folds


def pennant():
    pts = []
    for k in range(13):
        t = k / 12
        pts.append((27 + 86 * t, 14 + 22 * t + 3 * math.sin(math.pi * t * 2)))
    for k in range(12, -1, -1):
        t = k / 12
        pts.append((27 + 86 * t, 62 - 26 * t + 3 * math.sin(math.pi * t * 2)))
    rim = [(x + 2.5, y + 3) for x, y in pts]
    return pole() + [path(d_of(rim), '#b8213a'), path(d_of(pts), '#f2445f'),
                     ellipse(46, 26, 12, 3.6, WHITE, .5, 14)]


def small_flag():
    """A Japanese flag on a pole, upright, pole along x=0 (for the crossed flags)."""
    return (rect(-3, -4, 6, 104, 3, POLE[1]) + rect(-3.5, -4, 5, 103, 2.5, POLE[0]) + circle(0, -6, 5, '#d9961c')
            + circle(-.6, -6.6, 4.2, '#ffc83a')
            + rect(4, 2, 52, 38, 5, '#c9ccd2') + rect(3, 0, 51, 37, 5, '#f6f6f2') + circle(28.5, 18.5, 9.5, '#bc002d')
            + ellipse(16, 7, 9, 3, WHITE, .6, -10))


def crossed():
    left = f'<g transform="translate(82 122) rotate(-22) scale(-.8 .8) translate(0 -100)">{small_flag()}</g>'
    right = f'<g transform="translate(46 122) rotate(22) scale(.8) translate(0 -100)">{small_flag()}</g>'
    return [left, right]


SYMBOLS = {
    '1f3c1': chequered,
    '1f6a9': pennant,
    '1f38c': crossed,
    '1f3f4': lambda: plain('#2e3038', '#17181d'),
    '1f3f3': lambda: plain('#f4f4f0', '#c3c7ce'),
    '1f3f3-200d-1f308': lambda: cloth(stripes(['#e8403b', '#f5902a', '#fbd13b', '#3cae4f', '#2f73d0', '#7a46b0']), '#5a2f86'),
    '1f3f3-200d-26a7': lambda: cloth(stripes(['#5bcefa', '#f5a9b8', '#ffffff', '#f5a9b8', '#5bcefa']), '#3a9fd0'),
    '1f3f4-200d-2620': pirate,
}
