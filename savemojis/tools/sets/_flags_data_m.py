"""SavEmojis Color — flags M..Z (ISO codes): one spec per flag.

Each spec returns the layers of the field in local coordinates (108 x 76); see _flags_kit.py. CUSTOM holds the
flags that do not use the shared rectangle (Nepal) and return finished elements.
"""

import math

from kit import *  # noqa: F401,F403
from sets._flags_kit import *  # noqa: F401,F403
from sets._flags_data_a import (crest, sh_field, palm, crown, b_ms, b_pn, b_sh, b_ta, b_tc, b_vg)  # noqa: F401

CX, CY = W / 2, H / 2


def ray(cx, cy, ang, spread, c, start=0):
    """A broadening ray from near (cx, cy) to beyond the flag edge, clipped."""
    p0, p1 = polar(cx, cy, start, ang - spread / 3), polar(cx, cy, start, ang + spread / 3)
    q0, q1 = polar(cx, cy, 160, ang - spread), polar(cx, cy, 160, ang + spread)
    return poly([p0, q0, q1, p1], c)


def stars_arc(cx, cy, r, a0, a1, n, size, c, ratio=.382):
    out = []
    for k in range(n):
        a = a0 + (a1 - a0) * k / max(1, n - 1)
        out += star(*polar(cx, cy, r, a), size, c, ratio=ratio)
    return out


def inset(pts, d):
    """Offset a simple polygon inwards by d (edges moved, corners re-intersected)."""
    n = len(pts)
    sign = 1 if sum(pts[i - 1][0] * pts[i][1] - pts[i][0] * pts[i - 1][1] for i in range(n)) > 0 else -1
    lines = []
    for i in range(n):
        a, b = pts[i], pts[(i + 1) % n]
        L = math.hypot(b[0] - a[0], b[1] - a[1])
        nx, ny = -(b[1] - a[1]) / L * sign, (b[0] - a[0]) / L * sign
        lines.append(((a[0] + nx * d, a[1] + ny * d), (b[0] - a[0], b[1] - a[1])))
    out = []
    for i in range(n):
        (p, r), (q, s) = lines[i - 1], lines[i]
        den = r[0] * s[1] - r[1] * s[0]
        t = ((q[0] - p[0]) * s[1] - (q[1] - p[1]) * s[0]) / den
        out.append((p[0] + r[0] * t, p[1] + r[1] * t))
    return out


def nepal():
    outline = [(24, 10), (100, 62), (54, 62), (106, 116), (24, 116)]
    inner = inset(outline, 4.5)
    sh = [(x, y + 3) for x, y in outline]
    moon = crescent(44, 46, 10, WH, .42, .82, -90) + star(44, 43, 5.5, WH, 8, .5)
    sun_ = sun(44, 94, 6.5, 11, WH, 12)
    glass = shape([(30, 17), (38, 17), (78, 44), (72, 48)], WHITE, .3)
    return shape(sh, '#000000', .14) + shape(outline, '#003893') + shape(inner, '#dc143c') + moon + sun_ + glass


CUSTOM = {'NP': nepal}


def mk_rays():
    out = []
    for a in (0, 90, 180, 270):
        out += ray(CX, CY, a, 7, '#ffe600')
    for dx, dy in ((54, 38), (-54, 38), (54, -38), (-54, -38)):
        out += ray(CX, CY, math.degrees(math.atan2(dy, dx)), 5.5, '#ffe600')
    return out


def soyombo(x, c):
    out = shape([(x, 6), (x + 3, 12), (x - 3, 12)], c) + disc(x, 17.5, 3.6, c)
    out += crescent(x, 22, 5.2, c, .45, .85, -90)
    out += shape([(x - 5, 30), (x + 5, 30), (x, 35)], c) + [rect(x - 5, 37, 10, 2.6, .6, c)]
    out += disc(x, 46, 5, c) + shape(circle_pts(x, 46, 3.6, 18, -90, 90), '#c4272f') + [rect(x - 5, 53, 10, 2.6, .6, c)]
    out += shape([(x - 5, 57), (x + 5, 57), (x, 62)], c) + [rect(x - 9, 30, 2.8, 33, .6, c), rect(x + 6.2, 30, 2.8, 33, .6, c)]
    return out


def us_stars(c=WH):
    out = []
    for i in range(9):
        cols = 6 if i % 2 == 0 else 5
        for j in range(cols):
            x = 3.6 + 7.2 * j + (3.6 if i % 2 else 0)
            out += star(x, 2.6 + 4.45 * i, 1.75, c)
    return out


def keys(cx, cy, s):
    out = []
    for side, c in ((-1, '#f2c12e'), (1, '#c9ced6')):
        x0, y0, x1, y1 = cx - side * .6 * s, cy + .7 * s, cx + side * .55 * s, cy - .65 * s
        out += seg(x0, y0, x1, y1, .13 * s, c) + ring(x0, y0, .2 * s, .1 * s, c)
        out += seg(x1, y1, x1 + side * .14 * s, y1 + .14 * s, .16 * s, c)
    return out


def tiara(cx, cy, s, c):
    out = shape(xf([(-.45, .4), (-.4, -.3), (-.2, -.6), (0, -.7), (.2, -.6), (.4, -.3), (.45, .4)], cx, cy, s), c)
    out += [rect(cx - .5 * s, cy + (k * .3 - .25) * s, s, .08 * s, .04 * s, '#c79a1c') for k in range(3)]
    out += disc(cx, cy - .78 * s, .1 * s, c)
    return out


def gul(cx, cy, c1, c2):
    return shape([(cx, cy - 5.5), (cx + 7, cy), (cx, cy + 5.5), (cx - 7, cy)], c1) + \
        shape([(cx, cy - 3), (cx + 3.8, cy), (cx, cy + 3), (cx - 3.8, cy)], c2) + disc(cx, cy, 1.2, c1)


def canoe(cx, cy, s, c):
    pts = [(-1, -.22), (-.8, 0), (-.4, .08), (.4, .08), (.8, 0), (1, -.22), (.86, .1), (.45, .26), (-.45, .26), (-.86, .1)]
    return shape(xf(pts, cx, cy, s), c)


def pm_flag():
    out = bg('#3d86d9') + wave_band(-2, W + 2, 64, 1.6, 5, WH, 3) + wave_band(-2, W + 2, 72, 1.6, 4, WH, 3)
    out += shape([(44, 52), (92, 52), (86, 60), (50, 60)], '#f7c62f')
    out += shape([(66, 14), (66, 50), (84, 50)], '#f7c62f') + shape([(62, 18), (62, 50), (48, 50)], '#f7c62f')
    out += [rect(63.5, 10, 2, 42, 1, '#c88a14')]
    basque = rect_pts(0, 0, 27, 25.4)
    out += box(0, 0, 27, 25.4, '#d52b1e') + bar(0, 0, 27, 25.4, 3.6, '#009b48', basque, 4) \
        + bar(27, 0, 0, 25.4, 3.6, '#009b48', basque, 4) + box(11.9, 0, 3.2, 25.4, WH) + box(0, 11.1, 27, 3.2, WH)
    out += box(0, 25.4, 27, 25.4, WH) + sum((disc(x, y, 1.4, BLACK) for x in (6, 13.5, 21) for y in (31, 38, 45)), [])
    out += box(0, 50.8, 27, 25.2, '#d52b1e') + [rect(6, 56, 15, 4, 2, '#f7c62f'), rect(6, 65, 15, 4, 2, '#f7c62f')]
    return out


def slovenia():
    return (hs(WH, '#0000ff', '#ff0000') + shield(29, 25, 15, 18, '#ff0000') + shield(29, 24.6, 12, 15, '#0000ff')
            + shape([(23, 29), (27, 21), (29, 24), (31, 21), (35, 29)], WH) + seg(24.5, 31, 33.5, 31, 1.2, WH)
            + star(26, 18, 1.4, '#ffdd00') + star(32, 18, 1.4, '#ffdd00') + star(29, 16, 1.4, '#ffdd00'))


def kosovo_map():
    """The outline of Kosovo, from its borders (longitude, latitude), in the unit design space of xf."""
    lonlat = [(20.80, 43.27), (20.95, 43.20), (21.10, 43.12), (21.30, 43.08), (21.45, 42.95), (21.60, 42.88), (21.78, 42.70),
              (21.70, 42.55), (21.58, 42.40), (21.55, 42.25), (21.38, 42.22), (21.20, 42.15), (21.05, 42.12), (20.90, 42.00),
              (20.75, 41.90), (20.60, 41.86), (20.55, 42.05), (20.50, 42.20), (20.30, 42.30), (20.10, 42.45), (20.05, 42.58),
              (20.20, 42.72), (20.35, 42.85), (20.50, 42.95), (20.60, 43.12), (20.72, 43.22)]
    return [((lon - 20.92) * .737 / .705, -(lat - 42.565) / .705) for lon, lat in lonlat]

SPECS = {
    'MA': lambda: bg('#c1272d') + pentagram(CX, 39, 15, 2.6, '#006233'),
    'MC': lambda: hs('#ce1126', WH),
    'MD': lambda: vs('#0046ae', '#ffd200', '#cc092f') + eagle(CX, 36, 15, '#b07c3c', 1, '#f0c040')
        + crest(CX, 41, [sh_field(CX, 41, '#cc092f', 8, 10), (rect_pts(CX - 5, 41, 10, 6), '#0046ae')], 8, 10, '#b07c3c'),
    'ME': lambda: bg('#d3ae3b') + [rect(4, 4, W - 8, H - 8, 8, '#c40308')] + eagle(CX, 38, 22, '#d3ae3b', 2, '#d3ae3b')
        + crest(CX, 42, [sh_field(CX, 42, '#1d5e91', 8, 9), (rect_pts(CX - 5, 44, 10, 4), '#3d9a46')], 8, 9, '#d3ae3b')
        + crown(CX, 20, 4.5, '#d3ae3b'),
    'MG': lambda: hs('#fc3d32', '#007e3a', area=(36, 0, 72, H)) + box(0, 0, 36.4, H, WH),
    'MH': lambda: bg('#003893') + poly([(0, H - 2), (W, 0), (W, 14)], '#dd7500') + poly([(0, H - 2), (W, 14), (W, 28)], WH)
        + star(24, 22, 10, WH, 24, .6) + star(24, 22, 17, WH, 4, .14),
    'MK': lambda: bg('#d20000') + mk_rays() + disc(CX, CY, 12, '#d20000') + disc(CX, CY, 9.8, '#ffe600'),
    'ML': lambda: vs('#14b53a', '#fcd116', '#ce1126'),
    'MM': lambda: hs('#fecb00', '#34b233', '#ea2839') + star(CX, 40, 21, WH),
    'MN': lambda: vs('#c4272f', '#015197', '#c4272f') + soyombo(18, '#f9cf02'),
    'MO': lambda: bg('#00785e') + leaf(CX, 46, 18, 8, WH, -90) + leaf(CX - 1, 47, 15, 7, WH, -135) + leaf(CX + 1, 47, 15, 7, WH, -45)
        + arc(CX, 72, 22, 3, 235, 305, WH) + seg(37, 55, 71, 55, 2.4, WH)
        + sum((seg(CX - w, y, CX + w, y, 2, WH) for w, y in ((14, 59), (11, 63), (8, 67))), [])
        + star(CX, 15, 5, '#fbd116') + sum((star(*polar(CX, 46, 32, a), 3, '#fbd116') for a in (-122, -106, -74, -58)), []),
    'MP': lambda: bg('#0071bc') + sum((leaf(*polar(CX, CY, 21, a), 6, 3.4, '#3d9a46', a + 90) for a in range(0, 360, 20)), [])
        + sum((disc(*polar(CX, CY, 21, a + 10), 1.8, '#f15a29' if a % 40 else '#ffd200') for a in range(0, 360, 20)), [])
        + shape([(48, 58), (60, 58), (58, 30), (50, 30)], '#a7afba') + shape(ellipse_pts(CX, 28, 10, 4), '#a7afba')
        + star(CX, 38, 9, WH),
    'MQ': lambda: hs('#00a650', BLACK) + hoist_tri('#e4262a', 54),
    'MR': lambda: bg('#00a95c') + box(0, 0, W, 14, '#d01c1f') + box(0, 62, W, 14, '#d01c1f')
        + crescent(CX, 36, 16, '#ffd700', .38, .85, -90) + star(CX, 30, 6.5, '#ffd700'),
    'MS': lambda: ensign(badge=b_ms),
    'MT': lambda: vs(WH, '#cf142b') + greek_cross(15, 15, 17, 6.5, '#cf142b') + greek_cross(15, 15, 14.5, 4, '#b5bcc6')
        + disc(15, 15, 2.4, '#b5bcc6'),
    'MU': lambda: hs('#eb2336', '#141a6a', '#ffd500', '#00a551'),
    'MV': lambda: bg('#d21034') + box(18, 13, 72, 50, '#007e3a') + crescent(57, CY, 14, WH, .4, .85, 0),
    'MW': lambda: hs(BLACK, '#ce1126', '#339e35') + poly(star_points(CX, 27, 19, 11, 31), '#ce1126', rect_pts(0, 0, W, 25.3))
        + poly(circle_pts(CX, 27, 11.5, 40), '#ce1126', rect_pts(0, 0, W, 25.3)),
    'MX': lambda: vs('#006847', WH, '#ce1126') + arc(CX, 36, 13, 2.4, 25, 155, '#3d8c3a')
        + shape(ellipse_pts(CX, 45, 7, 3.2), '#3d9a46') + shape(ellipse_pts(CX - 4, 41, 2.4, 4), '#3d9a46')
        + shape(ellipse_pts(CX + 4, 41, 2.4, 4), '#3d9a46') + eagle(CX, 33, 10, '#8a5a2b', 1, '#f0c040')
        + seg(CX + 3, 27, CX + 10, 25, 1.4, '#3d9a46'),
    'MY': lambda: hs(*(['#cc0001', WH] * 7)) + box(0, 0, 54, 43.4, '#010066') + crescent(21, 21.7, 13, '#ffcc00', .32, .82, 0)
        + star(37, 21.7, 9.5, '#ffcc00', 14, .45),
    'MZ': lambda: hs('#007168', WH, BLACK, WH, '#fce100', r=[6, 1, 6, 1, 6]) + hoist_tri('#d21034', 52)
        + star(17, 40, 12, '#fce100') + [rect(11, 39, 12, 6, 1, WH)] + seg(10, 32, 24, 46, 2, BLACK) + seg(24, 32, 10, 46, 2, BLACK),
    'NA': lambda: poly([(0, 0), (W, 0), (0, H)], '#003580') + poly([(W, 0), (W, H), (0, H)], '#009543')
        + bar(0, H, W, 0, 27, WH, ext=20) + bar(0, H, W, 0, 19, '#d21034', ext=20)
        + sun(19, 17, 6, 12, '#ffce00', 12) + disc(19, 17, 5.5, '#003580') + disc(19, 17, 4.4, '#ffce00'),
    'NC': lambda: hs('#0035ad', '#ed4135', '#009543') + disc(40, CY, 21, '#fae600') + ring(40, CY, 21, 19.5, BLACK)
        + [rect(38.6, 22, 2.8, 32, 1, BLACK)] + shape([(40, 14), (44, 22), (40, 26), (36, 22)], BLACK)
        + shape([(30, 34), (50, 34), (46, 40), (34, 40)], BLACK) + shape([(33, 46), (47, 46), (44, 51), (36, 51)], BLACK),
    'NE': lambda: hs('#e05206', WH, '#0db02b') + disc(CX, CY, 8.5, '#e05206'),
    'NF': lambda: vs('#007934', WH, '#007934', r=[7, 9, 7]) + sum((shape([(CX, y - 7), (CX + w, y + 3), (CX - w, y + 3)], '#007934')
                                                                   for w, y in ((4, 14), (6, 22), (8, 31), (9.5, 40), (11, 49))), [])
        + [rect(52.5, 50, 3, 14, 1, '#007934')],
    'NG': lambda: vs('#008751', WH, '#008751'),
    'NI': lambda: hs('#0067c6', WH, '#0067c6') + shape([(CX, 26), (66, 47), (42, 47)], '#e8b923')
        + shape([(CX, 29.5), (63.2, 45.4), (44.8, 45.4)], '#6fc0f0')
        + poly(rect_pts(42, 41, 24, 5), '#3d9a46', [[(CX, 29.5), (63.2, 45.4), (44.8, 45.4)]], edge=False),
    'NL': lambda: hs('#ae1c28', WH, '#21468b'),
    'NO': lambda: bg('#ba0c2f') + nordic2(WH, '#00205b', 19, 9),
    'NR': lambda: bg('#002b7f') + box(0, 35.5, W, 5, '#ffc61e') + star(27, 56, 9.5, WH, 12, .5),
    'NU': lambda: bg('#fed000') + union_jack() + disc(27, 19, 6.5, '#012169') + star(27, 19, 5.6, '#fed000')
        + sum((star(x, y, 2.8, '#fed000') for x, y in ((27, 6), (27, 32), (9, 19), (45, 19))), []),
    'NZ': lambda: ensign() + sum((star(x, y, 6.6, WH) + star(x, y, 4.6, '#cc142b') for x, y in
                                  ((81, 63), (67, 34), (81, 13), (94, 29))), []),
    'OM': lambda: hs(WH, '#db161b', '#008000') + box(0, 0, 30, H, '#db161b') + seg(8, 8, 22, 22, 2.2, WH)
        + seg(22, 8, 8, 22, 2.2, WH) + [rect(13.4, 6, 3.2, 14, 1.5, WH)] + arc(15, 20, 4, 2.6, 0, 180, WH),
    'PA': lambda: bg(WH) + box(54, 0, 54, 38, '#d21034') + box(0, 38, 54, 38, '#005aa7') + star(27, 19, 7.5, '#005aa7')
        + star(81, 57, 7.5, '#d21034'),
    'PE': lambda: vs('#d91023', WH, '#d91023'),
    'PF': lambda: hs('#ce1126', WH, '#ce1126', r=[1, 2, 1]) + poly(star_points(CX, 37, 13, 8, 12), '#f6c200', rect_pts(30, 0, 50, 37))
        + poly(circle_pts(CX, 37, 8.5, 36), '#f6c200', rect_pts(30, 0, 50, 37))
        + poly(rect_pts(40, 37, 28, 13), '#2a6ab8', [circle_pts(CX, 37, 13, 40)], edge=False)
        + poly(rect_pts(40, 41, 28, 2.4), WH, [circle_pts(CX, 37, 13, 40)], edge=False)
        + poly(rect_pts(40, 46, 28, 2.4), WH, [circle_pts(CX, 37, 13, 40)], edge=False)
        + canoe(CX, 35, 11, '#ce1126'),
    'PG': lambda: poly([(0, 0), (W, 0), (W, H)], '#ce1126') + poly([(0, 0), (W, H), (0, H)], BLACK)
        + star(22, 62, 4.8, WH) + star(12, 45, 4.4, WH) + star(22, 30, 4.4, WH) + star(32, 43, 4.4, WH) + star(25, 49, 2.6, WH)
        + shape([(62, 26), (72, 18), (86, 14), (80, 22), (96, 22), (82, 28), (76, 34), (88, 46), (72, 36), (66, 32)], '#fcd116'),
    'PH': lambda: hs('#0038a8', '#ce1126') + hoist_tri(WH, 66) + sun(22, CY, 6, 12, '#fcd116', 8, rot=-90)
        + sun(22, CY, 6, 10, '#fcd116', 8, rot=-67.5) + star(7.5, 9, 3.8, '#fcd116') + star(7.5, 67, 3.8, '#fcd116')
        + star(56, CY, 3.8, '#fcd116'),
    'PK': lambda: box(27, 0, 81, H, '#01411c') + box(0, 0, 27.4, H, WH) + crescent(66, 40, 18, WH, .3, .85, -40)
        + star(76, 30, 6.5, WH, rot=-90 + 50),
    'PL': lambda: hs(WH, '#dc143c'),
    'PM': pm_flag,
    'PN': lambda: ensign(badge=b_pn),
    'PR': lambda: hs('#ed0000', WH, '#ed0000', WH, '#ed0000') + hoist_tri('#0050f0', 60) + star(20, CY, 8.5, WH),
    'PS': lambda: hs(BLACK, WH, '#009736') + hoist_tri('#ee2a35', 46),
    'PT': lambda: vs('#046a38', '#da291c', r=[2, 3]) + ring(43.2, CY, 14.5, 12, '#ffe000')
        + arc(43.2, CY + 12, 18, 2.2, 230, 310, '#ffe000') + arc(43.2, CY - 12, 18, 2.2, 50, 130, '#ffe000')
        + crest(43.2, CY, [sh_field(43.2, CY, WH, 11, 13)] + [(rect_pts(41.4 + dx, CY - 1.8 + dy, 3.6, 3.6), '#002b7f')
                                                             for dx, dy in ((0, -4.5), (-4.2, 0), (0, 0), (4.2, 0), (0, 4.5))],
                  11, 13, '#da291c'),
    'PW': lambda: bg('#4aadd6') + disc(46, CY, 19, '#ffde00'),
    'PY': lambda: hs('#d52b1e', WH, '#0038a8') + ring(CX, CY, 11, 9.4, '#d52b1e') + wreath_pair(CX, CY, 7.2, '#3d8c3a', 5, 3.6, 30)
        + star(CX, CY, 4, '#fedf00'),
    'QA': lambda: bg('#8a1538') + poly([(0, 0), (27, 0)] + [(39 if k % 2 else 27, 76 / 18 * k) for k in range(1, 19)] + [(0, H)], WH),
    'RO': lambda: vs('#002b7f', '#fcd116', '#ce1126'),
    'RS': lambda: hs('#c6363c', '#0c4076', WH) + crest(36, 39, [sh_field(36, 39, '#c6363c', 14, 17)], 14, 17, '#e5b84a')
        + eagle(36, 39, 10, WH, 2, WH) + crown(36, 26.5, 5, '#e5b84a'),
    'RU': lambda: hs(WH, '#0039a6', '#d52b1e'),
    'RW': lambda: hs('#00a1de', '#fad201', '#20603d', r=[2, 1, 1]) + sun(88, 17, 5, 10, '#e5be01', 24)
        + ring(88, 17, 5, 3.9, '#00a1de'),
    'SA': lambda: bg('#006c35') + seg(28, 33, 80, 33, 2.6, WH) + sum((seg(x, h, x, 33, 2.4, WH) for x, h in
                                                                       ((31, 20), (37, 24), (44, 20), (51, 26), (58, 20), (63, 24), (70, 20), (77, 25))), [])
        + arc(47, 29, 3, 2.2, 0, 180, WH) + arc(66, 29, 3, 2.2, 0, 180, WH)
        + seg(30, 50, 78, 50, 3, WH) + seg(78, 45, 78, 55, 2.6, WH) + seg(78, 50, 84, 50, 2.6, WH) + arc(32, 46, 4, 2.4, 90, 200, WH),
    'SB': lambda: poly([(0, 0), (W, 0), (0, H)], '#0051ba') + poly([(W, 0), (W, H), (0, H)], '#215b33')
        + bar(0, H, W, 0, 7, '#fcd116', ext=20)
        + sum((star(x, y, 4.2, WH) for x, y in ((10, 9), (28, 9), (19, 18), (10, 27), (28, 27))), []),
    'SC': lambda: poly([(0, H), (0, 0), (36, 0)], '#003f87') + poly([(0, H), (36, 0), (72, 0)], '#fcd856')
        + poly([(0, H), (72, 0), (W, 0), (W, 25.3)], '#d62828') + poly([(0, H), (W, 25.3), (W, 50.7)], WH)
        + poly([(0, H), (W, 50.7), (W, H)], '#007a3d'),
    'SD': lambda: hs('#d21034', WH, BLACK) + hoist_tri('#007229', 38),
    'SE': lambda: bg('#006aa7') + nordic('#fecc00', 12),
    'SG': lambda: hs('#ee2536', WH) + crescent(20, 19, 11.5, WH, .4, .85, 0)
        + sum((star(*polar(31, 19.5, 6.5, -90 + 72 * k), 2.4, WH) for k in range(5)), []),
    'SH': lambda: ensign(badge=b_sh),
    'SI': slovenia,
    'SK': lambda: hs(WH, '#0b4ea2', '#ee1c25') + crest(37, 39, [sh_field(37, 39, '#ee1c25', 17, 21),
                                                               (circle_pts(37, 56, 8, 24), '#0b4ea2'),
                                                               (circle_pts(29, 57, 7, 24), '#0b4ea2'), (circle_pts(45, 57, 7, 24), '#0b4ea2')], 17, 21)
        + seg(37, 26, 37, 44, 2.6, WH) + seg(31, 31, 43, 31, 2.4, WH) + seg(32.5, 37, 41.5, 37, 2.4, WH),
    'SL': lambda: hs('#1eb53a', WH, '#0072c6'),
    'SM': lambda: hs(WH, '#5eb6e4') + crest(CX, 41, [sh_field(CX, 41, '#5eb6e4', 13, 16), (circle_pts(CX, 52, 8, 24), '#3d9a46')], 13, 16, '#e8b923')
        + [rect(CX - 5.5, 36, 3, 8, .6, WH), rect(CX - 1.5, 34, 3, 10, .6, WH), rect(CX + 2.5, 36, 3, 8, .6, WH)]
        + crown(CX, 28, 5, '#e8b923') + wreath_pair(CX, 41, 13, '#3d8c3a', 5, 4.5, 40),
    'SN': lambda: vs('#00853f', '#fdef42', '#e31b23') + star(CX, CY, 10.5, '#00853f'),
    'SO': lambda: bg('#4189dd') + star(CX, CY, 15, WH),
    'SR': lambda: hs('#377e3f', WH, '#b40a2d', WH, '#377e3f', r=[2, 1, 4, 1, 2]) + star(CX, CY, 11, '#ecc81d'),
    'SS': lambda: hs(BLACK, WH, '#da121a', WH, '#078930', r=[6, 1, 6, 1, 6]) + hoist_tri('#0f47af', 46) + star(15, CY, 7, '#fcdd09'),
    'ST': lambda: hs('#12ad2b', '#ffce00', '#12ad2b', r=[2, 3, 2]) + hoist_tri('#d21034', 30) + star(54, CY, 7, BLACK)
        + star(78, CY, 7, BLACK),
    'SV': lambda: hs('#0047ab', WH, '#0047ab') + wreath_pair(CX, CY, 12, '#3d8c3a', 6, 4.6, 25)
        + shape([(CX, 29), (62, 43), (46, 43)], '#e8b923') + shape([(CX, 31.5), (60, 41.6), (48, 41.6)], '#6fc0f0')
        + poly(rect_pts(46, 39, 16, 3), '#3d9a46', [[(CX, 31.5), (60, 41.6), (48, 41.6)]], edge=False),
    'SX': lambda: hs('#ed2939', '#002395') + hoist_tri(WH, 54) + crest(19, 40, [sh_field(19, 40, '#f4e4c1', 11, 13),
                                                                               (rect_pts(13, 44, 12, 6), '#3d86d9')], 11, 13, '#002395')
        + disc(19, 28, 3.2, '#f9c80e'),
    'SY': lambda: hs('#007a3d', WH, BLACK) + star(34, CY, 5.6, '#ce1126') + star(CX, CY, 5.6, '#ce1126') + star(74, CY, 5.6, '#ce1126'),
    'SZ': lambda: hs('#3e5eb9', '#ffd900', '#b10c0c', '#ffd900', '#3e5eb9', r=[3, 1, 6, 1, 3])
        + seg(18, CY, 90, CY, 2.2, '#ffd900') + sum((shape(ellipse_pts(x, CY - 4, 1.4, 3), '#3e5eb9') for x in (24, 30, 78, 84)), [])
        + shape(ellipse_pts(CX, CY, 20, 10), WH) + poly(rect_pts(30, 20, 24, 36), BLACK, [ellipse_pts(CX, CY, 20, 10)], edge=False)
        + sum((shape(ellipse_pts(x, y, 1.6, 1.2), BLACK if x > CX else WH) for x, y in
               ((44, 34), (44, 42), (64, 34), (64, 42), (40, 38), (68, 38))), []),
    'TA': lambda: ensign(badge=b_ta),
    'TC': lambda: ensign(badge=b_tc),
    'TD': lambda: vs('#002664', '#fecb00', '#c60c30'),
    'TF': lambda: bg('#002395') + box(0, 0, 41.5, 29.5, WH) + vs('#002395', WH, '#ed2939', area=(0, 0, 39, 27))
        + stars_arc(76, 46, 20, 40, 140, 5, 3.4, WH)
        + seg(76, 30, 76, 52, 2.6, WH) + seg(68, 36, 84, 36, 2.6, WH) + arc(76, 44, 9, 2.6, 20, 160, WH),
    'TG': lambda: hs('#006a4e', '#ffce00', '#006a4e', '#ffce00', '#006a4e') + box(0, 0, 45.6, 45.6, '#d21034') + star(22.8, 22.8, 11, WH),
    'TH': lambda: hs('#a51931', WH, '#2d2a4a', WH, '#a51931', r=[1, 1, 2, 1, 1]),
    'TJ': lambda: hs('#cc0000', WH, '#006600', r=[2, 3, 2]) + crown(CX, 41, 6, '#f8c300') + stars_arc(CX, 45, 13, 205, 335, 7, 2.2, '#f8c300'),
    'TK': lambda: bg('#00247d') + canoe(52, 58, 34, '#fed100') + star(18, 46, 4, WH) + star(11, 32, 4, WH) + star(18, 14, 4, WH)
        + star(26, 28, 4, WH),
    'TL': lambda: bg('#dc241f') + hoist_tri('#ffc726', 56) + hoist_tri(BLACK, 37) + star(12, CY, 7.5, WH, rot=-90 - 30),
    'TM': lambda: bg('#00843d') + box(14, 0, 20, H, '#d22630')
        + sum((gul(24, y, '#f5a623', WH) for y in (9, 23.5, 38, 52.5, 67)), [])
        + crescent(48, 18, 9, WH, .4, .8, 0) + sum((star(x, y, 2.4, WH) for x, y in ((56, 9), (63, 13), (56, 17), (63, 21), (56, 25))), []),
    'TN': lambda: bg('#e70013') + disc(CX, CY, 19, WH) + crescent(CX + 1, CY, 14, '#e70013', .32, .8, 0) + star(58.5, CY, 8, '#e70013'),
    'TO': lambda: bg('#c10000') + box(0, 0, 44, 38, WH) + greek_cross(22, 19, 24, 7.5, '#c10000'),
    'TR': lambda: bg('#e30a17') + crescent(41, CY, 19, WH, .25, .8, 0) + star(61, CY, 8.5, WH, rot=180),
    'TT': lambda: bg('#da1a35') + bar(0, 0, W, H, 30, WH, ext=20) + bar(0, 0, W, H, 22, BLACK, ext=20),
    'TV': lambda: ensign('#2fa5d8') + sum((star(x, y, 3.4, '#ffce00') for x, y in
                                           ((62, 50), (68, 62), (74, 48), (80, 40), (84, 58), (90, 30), (96, 46), (98, 16), (100, 68))), []),
    'TW': lambda: bg('#fe0000') + box(0, 0, 54, 38, '#000095') + sun(27, 19, 6.5, 12, WH, 12) + disc(27, 19, 6.5, '#000095')
        + disc(27, 19, 5.5, WH),
    'TZ': lambda: poly([(0, 0), (W, 0), (0, H)], '#1eb53a') + poly([(W, 0), (W, H), (0, H)], '#00a3dd')
        + bar(0, H, W, 0, 27, '#fcd116', ext=20) + bar(0, H, W, 0, 19, BLACK, ext=20),
    'UA': lambda: hs('#0057b7', '#ffd700'),
    'UG': lambda: hs(BLACK, '#fcdc04', '#d90000', BLACK, '#fcdc04', '#d90000') + disc(CX, CY, 13, WH)
        + shape(ellipse_pts(56, 40, 6, 4.2, 24, -20), '#9ea4ab') + seg(54, 37, 50, 30, 2, '#9ea4ab') + disc(50, 29, 2.4, BLACK)
        + star(49.5, 26, 2.6, '#fcdc04', 8, .5) + seg(55, 44, 54, 50, 1.2, BLACK) + seg(58, 44, 60, 50, 1.2, BLACK)
        + shape(ellipse_pts(58, 41, 3, 2, 24, -20), '#d90000'),
    'UN': lambda: bg('#4b92db') + ring(CX, 36, 12.5, 11, WH) + ring(CX, 36, 8, 6.8, WH) + disc(CX, 36, 3, WH)
        + seg(CX, 24, CX, 48, 1.2, WH) + seg(42, 36, 66, 36, 1.2, WH) + wreath_pair(CX, 37, 16.5, WH, 7, 5.5, 20),
    'US': lambda: hs(*(['#b22234', WH] * 6 + ['#b22234'])) + box(0, 0, 43.2, 40.9, '#3c3b6e') + us_stars(),
    'UY': lambda: hs(*([WH, '#0038a8'] * 4 + [WH])) + box(0, 0, 42.2, 42.2, WH) + sun(21.1, 21.1, 6, 12, '#fcd116', 16)
        + disc(21.1, 21.1, 4.6, '#f7b500'),
    'UZ': lambda: hs('#0099b5', '#ce1126', WH, '#ce1126', '#1eb53a', r=[10, 1, 9, 1, 10]) + crescent(17, 12.5, 8, WH, .38, .82, 0)
        + sum((star(x, y, 1.9, WH) for x, y in [(42, 6)] + [(36 + 6 * k, 12.5) for k in range(2)]
               + [(30 + 6 * k, 19) for k in range(3)] + [(48, 6), (48, 12.5), (48, 19), (54, 6), (54, 12.5), (54, 19)]), []),
    'VA': lambda: vs('#ffe000', WH) + keys(81, 46, 14) + tiara(81, 25, 13, '#f2c12e'),
    'VC': lambda: vs('#002674', '#fcd116', '#009e60', r=[1, 2, 1]) + sum((shape([(x, y - 8), (x + 5, y), (x, y + 8), (x - 5, y)], '#009e60')
                                                                         for x, y in ((45, 30), (63, 30), (54, 46))), []),
    'VE': lambda: hs('#ffcc00', '#00247d', '#cf142b') + stars_arc(CX, 52, 21, 200, 340, 8, 2.8, WH),
    'VG': lambda: ensign(badge=b_vg),
    'VI': lambda: bg(WH) + eagle(CX, 38, 21, '#f4c430', 1, '#f4c430') + shield(CX, 40, 10, 12, '#2a5bbf')
        + poly(rect_pts(CX - 5, 40, 10, 12), '#d22b3c', [shield_pts(CX, 40, 10, 12)], edge=False)
        + seg(18, 30, 23, 46, 3, '#2a5bbf') + seg(28, 30, 23, 46, 3, '#2a5bbf') + seg(88, 30, 88, 46, 3, '#2a5bbf'),
    'VN': lambda: bg('#da251d') + star(CX, CY, 19, '#ffff00'),
    'VU': lambda: hs('#d21034', '#009543') + bar(0, 0, 46, CY, 13, '#fdce12', ext=10) + bar(0, H, 46, CY, 13, '#fdce12', ext=10)
        + box(44, CY - 7, 64, 14, '#fdce12') + box(44, CY - 4, 64, 8, BLACK) + poly([(0, 5), (44, CY), (0, H - 5)], BLACK)
        + arc(15, CY, 7, 2.6, -60, 230, '#fdce12') + seg(11, 33, 19, 43, 1.8, '#fdce12') + seg(19, 33, 11, 43, 1.8, '#fdce12'),
    'WF': lambda: bg('#ed2939') + box(0, 0, 42, 29, WH) + vs('#002395', WH, '#ed2939', area=(0, 0, 39.5, 26.5))
        + sum((shape([polar(73, 45, 1.5, a), polar(73, 45, 14, a - 16), polar(73, 45, 14, a + 16)], WH)
               for a in (45, 135, 225, 315)), []),
    'WS': lambda: bg('#ce1126') + box(0, 0, 54, 38, '#002b7f') + star(27, 30, 4.6, WH) + star(17, 17, 4.2, WH) + star(27, 7.5, 4.2, WH)
        + star(36, 15, 3.6, WH) + star(32, 22, 2.4, WH),
    'XK': lambda: bg('#244aa5') + shape(xf(kosovo_map(), CX, 46, 19), '#d0a650') + stars_arc(CX, 52, 33, 238, 302, 6, 3.4, WH),
    'YE': lambda: hs('#ce1126', WH, BLACK),
    'ZA': lambda: hs('#e03c31', '#001489') + bar(0, 0, 38, CY, 25.3, WH, ext=12) + bar(0, H, 38, CY, 25.3, WH, ext=12)
        + box(36, CY - 12.65, 72, 25.3, WH) + bar(0, 0, 38, CY, 15.2, '#007749', ext=12) + bar(0, H, 38, CY, 15.2, '#007749', ext=12)
        + box(36, CY - 7.6, 72, 15.2, '#007749') + poly([(0, 7), (31, CY), (0, H - 7)], '#ffb81c')
        + poly([(0, 13), (25, CY), (0, H - 13)], BLACK),
    'ZM': lambda: bg('#198a00') + vs('#de2010', BLACK, '#ef7d00', area=(72, 32, 36, 44)) + eagle(90, 19, 11, '#ef7d00', 1, '#ef7d00'),
    'ZW': lambda: hs('#319208', '#ffd200', '#de2010', BLACK, '#de2010', '#ffd200', '#319208') + hoist_tri(BLACK, 46)
        + poly([(0, 3), (41, CY), (0, H - 3)], WH) + star(15, CY, 9, '#de2010')
        + shape([(12, 44), (12, 32), (16, 29), (19, 31), (17, 34), (18, 44)], '#ffd200'),
}
