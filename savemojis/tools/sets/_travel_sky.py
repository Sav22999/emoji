"""SavEmojis Color — sky, weather and time (see travel.py)."""

from ._travel_kit import *  # noqa: F401,F403


# ---------------------------------------------------------------- moon

def lit_path(cx, cy, r, k, side):
    """The lit part of a moon disk. k in [-1, 1]: <0 crescent, 0 half, >0 gibbous; side 'R' (waxing) or 'L'."""
    rx = max(abs(k) * r, .01)
    s1 = 1 if side == 'R' else 0
    if k < 0:
        s2 = 0 if side == 'R' else 1
    else:
        s2 = 1 if side == 'R' else 0
    return (f'M{num(cx)} {num(cy - r)}A{num(r)} {num(r)} 0 0 {s1} {num(cx)} {num(cy + r)}'
            f'A{num(rx)} {num(r)} 0 0 {s2} {num(cx)} {num(cy - r)}Z')


CRATERS = [(46, 44, 8), (76, 82, 10), (82, 38, 5), (40, 84, 5), (62, 64, 4)]


def moon_phase(k, side):
    out = [circle(64, 64, 57, MOON_DARK[1]), circle(61, 60.5, 53, MOON_DARK[0])]
    if k is not None:
        if k >= 1:
            out += [circle(64, 64, 57, MOON[1]), circle(61, 60.5, 53, MOON[0])]
        else:
            out += [path(lit_path(64, 64, 57, k, side), MOON[1]), path(lit_path(61, 60.5, 53, k, side), MOON[0])]
    for x, y, r in CRATERS:
        out.append(circle(x, y, r, '#000000', .12))
    out += [gloss(40, 30, 16, 8, -32, .4), circle(24, 50, 3.5, WHITE, .35)]
    return out


def full_moon_face():
    out = [circle(64, 64, 57, MOON[1]), circle(61, 60.5, 53, MOON[0])]
    for x, y, r in ((32, 82, 7), (92, 34, 6), (100, 80, 5)):
        out.append(circle(x, y, r, '#000000', .1))
    out += [band(44, 52, 8, 6, 20, 160, INK), band(80, 52, 8, 6, 20, 160, INK)]   # calm, half-closed eyes
    out += [band(62, 70, 18, 6, 35, 145, INK), ellipse(32, 72, 8, 5, BLUSH, .4), ellipse(92, 72, 8, 5, BLUSH, .4),
            gloss(40, 30, 16, 8, -32, .5)]
    return out


def new_moon_face():
    out = [circle(64, 64, 57, MOON_DARK[1]), circle(61, 60.5, 53, MOON_DARK[0])]
    for x, y, r in ((34, 84, 7), (92, 32, 6), (98, 82, 5)):
        out.append(circle(x, y, r, '#000000', .15))
    eye = '#1f2235'
    for x in (50, 86):
        out += [ellipse(x, 54, 6.5, 9, eye), circle(x + 3, 50, 2.6, WHITE, .9)]
    out += [band(76, 66, 18, 6, 60, 150, eye), gloss(40, 30, 16, 8, -32, .3)]   # sly sideways smile
    return out


def quarter_moon_face(side):
    """A thick crescent with a face on its inner edge; side 'R' = lit on the right (first quarter)."""
    parts = [path(crescent_path(64, 64, 57, -34, 0, 50), MOON[1], transform=SH),
             path(crescent_path(64, 64, 57, -34, 0, 50), MOON[0]),
             ellipse(88, 50, 5.5, 7.5, INK), circle(90, 47, 2.2, WHITE, .9),
             band(86, 70, 10, 5.5, 30, 140, INK), ellipse(102, 70, 6, 4, BLUSH, .45),
             gloss(84, 22, 10, 5, -10, .5)]
    if side == 'R':
        return parts
    return [g(parts, 'translate(128 0) scale(-1 1)')]


def crescent_moon():
    d = crescent_path(64, 64, 54, -26, -20, 46)
    return [path(d, MOON[1], transform='translate(4 4)'), path(d, MOON[0]), gloss(70, 104, 10, 5, 30, .45),
            circle(36, 108, 3, WHITE, .3)]


# ---------------------------------------------------------------- sun, stars, planets

def sun_symbol():
    return sun(64, 64, 30)


def sun_face():
    out = sun(64, 64, 33)
    out += [band(52, 64, 6, 5, 200, 340, INK), band(76, 64, 6, 5, 200, 340, INK),
            band(64, 70, 12, 5.5, 25, 155, INK), ellipse(46, 74, 5, 3.5, BLUSH, .5), ellipse(82, 74, 5, 3.5, BLUSH, .5)]
    return out


def glowing_star():
    out = [circle(64, 66, 54, '#ffe27a', .3), circle(64, 66, 42, '#ffe27a', .35)]
    out += star(64, 68, 44)
    out += [sparkle(18, 22, 10, '#ffb22e'), sparkle(110, 24, 8, '#ffb22e'), sparkle(112, 106, 9, '#ffb22e'),
            sparkle(16, 104, 7, '#ffb22e')]
    return out


def shooting_star():
    out = []
    for w, col, op in ((26, '#ff9a2e', .55), (16, '#ffd84d', .8)):
        out.append(path(f'M{40 - w * .7} {86 - w * .7}L118 6L{40 + w * .7} {86 + w * .7}Z', col, op))
    out += [path('M112 12L118 6L114 14Z', '#ffd84d')]
    out += star(40, 88, 30, rot=-10)
    out += [sparkle(100, 64, 6, '#ffb22e'), sparkle(70, 22, 5, '#ffb22e')]
    return out


def milky_way():
    out = card(NIGHT)
    out += [path('M5 68C40 54 80 32 119 20V56C84 64 46 86 5 102Z', '#6b5fc7', .6),
            path('M5 80C44 64 82 42 119 33V45C84 53 46 74 5 90Z', '#c8b8ff', .6)]
    for x, y, r in ((22, 22, 6), (92, 18, 4), (104, 94, 6), (40, 54, 4), (70, 70, 3.5), (58, 96, 3), (86, 50, 3),
                    (28, 76, 2.5), (100, 70, 2.5), (60, 30, 2.5)):
        out.append(sparkle(x, y, r * 1.4, WHITE))
    out += card_shine()
    return out


def ringed_planet():
    rot = -22
    back = ering(64, 64, 60, 18, 46, 10, '#c98bf0', rotate=rot)
    front = (f'M4 64A60 18 0 0 0 124 64H110A46 10 0 0 1 18 64Z')
    return [back, circle(66, 66, 36, '#e0703a'), circle(63, 62.5, 33, '#ff9a4c'),
            path('M32 54Q64 46 95 56L96 62Q64 52 31 60Z', '#ffc27a'), path('M32 74Q64 82 95 72L93 78Q64 88 34 80Z', '#e8743c'),
            gloss(50, 44, 10, 5, -32, .5),
            path(front, '#a965dc', transform=f'rotate({rot} 64 64)'),
            path('M8 64A56 14 0 0 0 120 64H114A50 10 0 0 1 14 64Z', '#c98bf0', transform=f'rotate({rot} 64 64)')]


def comet():
    out = [path('M14 96L104 6Q122 6 122 24L32 114Z', '#7fd8ff', .35),
           path('M22 98L100 14Q112 14 112 26L30 106Z', '#b4ecff', .6),
           path('M30 98L96 26L102 32L30 100Z', '#ffffff', .8)]
    out += [circle(36, 96, 20, '#59b8ea'), circle(33.5, 92.5, 17.5, '#dff6ff'), circle(28, 87, 5, WHITE, .9)]
    return out


def meteor():
    flame = 'M30 70Q60 30 116 6Q96 44 76 58Q100 52 112 46Q90 80 54 100Z'
    inner = 'M40 72Q66 44 100 24Q86 48 70 62Q84 60 94 56Q78 78 54 90Z'
    rock = rounded_polygon([(16, 84), (34, 66), (58, 72), (66, 96), (50, 116), (24, 112)], 8)
    return [path(flame, '#f05a2a'), path(inner, '#ffb02e'), path(rock, '#5e4433', transform=SH), path(rock, '#86634a'),
            circle(34, 88, 6, '#5e4433'), circle(52, 102, 4, '#5e4433'), circle(48, 82, 3, '#5e4433'),
            gloss(30, 78, 6, 3, -40, .4)]


# ---------------------------------------------------------------- clouds and weather

RAIN_CLOUD = ('#d6dee9', '#9aa7b8')


def drops(points, s=7):
    out = []
    for x, y in points:
        out += [drop(x + 1, y + 1.5, s, TEAR_SHADE, rotate=15), drop(x, y, s, TEAR, rotate=15)]
    return out


def flakes(points, r=6):
    out = []
    for x, y in points:
        for a in (0, 60, 120):
            p0, p1 = polar(x, y, r, a), polar(x, y, r, a + 180)
            out.append(bar(p0[0], p0[1], p1[0], p1[1], 3, '#6cc4f2'))
    return out


def bolt(x, y, s, c=('#ffd23f', '#f09a1a')):
    d = 'M10-50L-26 6H-2L-12 50L28-12H4L18-50Z'
    t = f'translate({num(x)} {num(y)}) scale({num(s)})'
    t2 = f'translate({num(x + 3)} {num(y + 3.5)}) scale({num(s)})'
    return [path(d, c[1], transform=t2), path(d, c[0], transform=t)]


def cloud_symbol():
    return cloud(62, 64, 1.08)


def sun_behind_cloud():
    return sun(80, 42, 22, n=9) + cloud(54, 80, .92)


def sun_small_cloud():
    return sun(58, 52, 28, n=10) + cloud(86, 96, .52)


def sun_large_cloud():
    return sun(88, 34, 18, n=8) + cloud(58, 78, 1.04)


def sun_rain_cloud():
    return sun(90, 32, 17, n=8) + cloud(56, 62, .92, RAIN_CLOUD) + drops([(34, 104), (58, 112), (82, 104)])


def rain_cloud():
    return cloud(62, 50, 1.0, RAIN_CLOUD) + drops([(30, 100), (52, 112), (76, 100), (98, 112)], 8)


def snow_cloud():
    return cloud(62, 50, 1.0, RAIN_CLOUD) + flakes([(30, 100), (56, 112), (82, 100), (104, 114)], 8)


def lightning_cloud():
    return cloud(62, 50, 1.0, ('#b7c2d2', '#7e8ba0')) + bolt(64, 98, .5)


def storm_cloud():
    return cloud(62, 48, 1.0, ('#b7c2d2', '#7e8ba0')) + drops([(28, 100), (100, 102), (86, 118)], 7) + bolt(58, 98, .48)


def tornado():
    """🌪️ a grey funnel of wind: wide and open at the top, winding down to a thin twisting point on the ground,
    light swirl bands wrapping round it, dust and bits of debris thrown up at the bottom."""
    n = 40
    rows = []
    for i in range(n + 1):
        u = i / n
        y = 20 + u * 84
        w = 50 * (1 - u) ** 1.3 + 4
        cx = 64 + 9 * math.sin(u * 3.4) - 4 * u
        rows.append((cx, y, w))
    body = 'M' + 'L'.join(f'{num(cx - w)} {num(y)}' for cx, y, w in rows)
    body += 'L' + 'L'.join(f'{num(cx + w)} {num(y)}' for cx, y, w in reversed(rows)) + 'Z'
    out = [ellipse(58, 112, 24, 7, '#c9b49a'), circle(42, 108, 7, '#d8c6ae'), circle(76, 108, 6, '#d8c6ae'), circle(58, 106, 8, '#e2d3be')]
    out += [path(body, '#7d899c', transform='translate(3 3)'), path(body, '#a3aebe')]
    out += [ellipse(rows[0][0], rows[0][1], rows[0][2], 11, '#c9d1dc'), ellipse(rows[0][0] + 2, rows[0][1] + 2, rows[0][2] - 8, 6, '#8d99ab')]
    for k, i in enumerate((5, 11, 17, 23, 29, 34)):
        cx, y, w = rows[i]
        cx2, y2, w2 = rows[min(i + 3, n)]
        out.append(qcurve((cx - w + 1.5, y), (cx2 + w2 - 1, y2), 3 + w * .12, 3.6 if w > 10 else 2.6, '#d5dce6'))
    out += [gloss(34, 30, 4, 9, 20, .35)]
    out += [rect(96, 92, 7, 4, 1.5, '#8c6a4a', rotate=(30, 99, 94)), circle(26, 98, 2.6, '#8c6a4a'), rect(92, 72, 5, 3, 1, '#8c6a4a', rotate=(-20, 94, 73))]
    return out
def fog():
    out = []
    for i, (x0, x1) in enumerate(((22, 106), (8, 92), (30, 120), (14, 98))):
        y = 26 + i * 22
        out += [rect(x0 + 3, y + 3.5, x1 - x0, 14, 7, '#9aa6b7'), rect(x0, y, x1 - x0, 14, 7, '#c7d0dc')]
    out.append(gloss(40, 30, 12, 3, 0, .6))
    return out


def wind_face():
    c = ('#dde7f3', '#a9b8cc')
    out = cloud(44, 64, .78, c, shine_it=False)
    out += [ellipse(30, 58, 4.5, 6, INK), ellipse(52, 58, 4.5, 6, INK), circle(31.5, 55.5, 1.8, WHITE, .9),
            circle(53.5, 55.5, 1.8, WHITE, .9), ellipse(66, 74, 6, 5, MOUTH), ellipse(22, 72, 6, 4, BLUSH, .45),
            ellipse(52, 74, 5, 3.5, BLUSH, .45), gloss(30, 44, 10, 4, -20, .55)]
    for y, x1, curl in ((52, 116, 1), (74, 122, 0), (94, 110, 1)):
        out.append(bar(80, y, x1, y, 6, '#7fc8f0'))
        if curl:
            out.append(band(x1, y - 7, 7, 6, -90, 90, '#7fc8f0'))
    return out


def cyclone():
    c = ('#5cb8f2', '#2f8fd2')
    arcs = []
    cy = 62
    for r, cx, a0, a1 in ((7, 64, 180, 360), (14, 57, 0, 180), (21, 64, 180, 360), (28, 57, 0, 180), (35, 64, 180, 360),
                          (42, 57, 0, 180), (49, 64, 180, 330)):
        arcs.append((cx, r, a0, a1))
    sh = [band(cx, cy, r, 8, a0, a1, c[1]) for cx, r, a0, a1 in arcs]
    base = [band(cx, cy, r, 8, a0, a1, c[0]) for cx, r, a0, a1 in arcs]
    return [g(sh, SH)] + base + [gloss(34, 30, 8, 3.5, -40, .55)]


def rainbow():
    cols = ['#f2445f', '#ff9a2e', '#ffd23f', '#5ccb6a', '#4fa8f5', '#9a72ee']
    out = []
    for i, col in enumerate(cols):
        r = 54 - i * 8
        out.append(band(64, 90, r, 8.6, 180, 360, col))
    out += cloud(22, 92, .36) + cloud(106, 92, .36)
    out.append(gloss(28, 50, 4, 9, 30, .35))
    return out


# ---------------------------------------------------------------- umbrellas

UMB = ('#9a72ee', '#7350cc')


def canopy(colors=UMB, stripe='#c3a8ff'):
    d = 'M8 66Q10 16 64 12Q118 16 120 66Q107 56 93 66Q79 56 64 66Q49 56 35 66Q21 56 8 66Z'
    mid = 'M64 12Q46 24 35 66Q49 56 64 66Q79 56 93 66Q82 24 64 12Z'
    return [path(d, colors[1], transform=SH), path(d, colors[0]), path(mid, stripe), gloss(38, 30, 14, 6, -30, .45),
            circle(64, 10, 5, '#5a3fa8')]


def umbrella_symbol():
    return [rect(61, 60, 7, 48, 3.5, '#6a5040'), band(53, 106, 8, 7, 0, 180, '#6a5040')] + canopy()


def umbrella_rain():
    parts = [rect(61, 60, 7, 48, 3.5, '#6a5040'), band(53, 106, 8, 7, 0, 180, '#6a5040')] + canopy()
    out = [g(parts, 'translate(64 70) scale(.88) translate(-64 -64)')]
    out += drops([(14, 14), (40, 6), (92, 6), (116, 18), (14, 110), (112, 104)], 7)
    return out


def closed_umbrella():
    body = 'M64 6C70 30 76 56 76 92L70 100H58L52 92C52 56 58 30 64 6Z'
    parts = [rect(61, 96, 7, 16, 3.5, '#6a5040'), band(53, 112, 8, 7, 0, 180, '#6a5040'),
             path(body, UMB[1], transform='translate(2.5 2)'), path(body, UMB[0]), path('M64 6C66 34 68 62 66 98L62 98C60 62 62 34 64 6Z', '#c3a8ff'),
             path('M56 66L74 72L74 78L54 72Z', '#5a3fa8'), gloss(60, 40, 2.5, 12, 8, .5)]
    return [g(parts, 'rotate(35 64 64)')]


def beach_umbrella():
    d = 'M8 66Q10 16 64 12Q118 16 120 66Q107 56 93 66Q79 56 64 66Q49 56 35 66Q21 56 8 66Z'
    stripes = ['M64 12Q46 24 35 66Q49 56 64 66Z', 'M64 12Q100 22 120 66Q107 56 93 66Q82 24 64 12Z']
    can = [path(d, '#d42f45', transform=SH), path(d, '#f2445f')] + [path(s, WHITE) for s in stripes] + [gloss(40, 30, 12, 5, -30, .4)]
    out = [path('M10 116Q64 92 118 116Q118 122 112 122H16Q10 122 10 116Z', SAND[1]),
           path('M10 114Q64 92 118 114Q110 118 100 118H24Q14 118 10 114Z', SAND[0]),
           g([rect(61, 50, 6, 66, 3, '#8c6a4a')] + can, 'rotate(-18 64 108) translate(0 6)')]
    return out


# ---------------------------------------------------------------- symbols of weather

def high_voltage():
    return bolt(64, 64, 1.12) + [gloss(56, 38, 4, 10, 30, .5)]


def snowflake():
    c = ('#7fd0f7', '#3f9fdc')
    def flake(col):
        out = []
        for a in range(-90, 270, 60):
            p = polar(64, 64, 52, a)
            out.append(bar(64, 64, p[0], p[1], 8, col))
            for t, l in ((.55, 15), (.82, 9)):
                q = polar(64, 64, 52 * t, a)
                for da in (-45, 45):
                    e = polar(q[0], q[1], l, a + da)
                    out.append(bar(q[0], q[1], e[0], e[1], 6.5, col))
        out.append(circle(64, 64, 9, col))
        return out
    return [g(flake(c[1]), 'translate(2.5 3)')] + flake(c[0]) + [circle(60, 60, 3, WHITE, .6)]


def snowman(snow=False):
    body = ('#ffffff', '#bcd0e6')
    out = []
    if snow:
        out.append(path('M6 118Q64 100 122 118Q122 124 116 124H12Q6 124 6 118Z', '#dceaf7'))
    out += [circle(64, 92, 30, body[1]), circle(61, 88.5, 27, body[0]), circle(64, 46, 23, body[1]), circle(61.5, 43, 20.5, body[0])]
    out += [rect(34, 20, 56, 6, 3, '#2b2f3a'), rect(42, 2, 40, 22, 5, '#3a3f4c'), rect(42, 15, 40, 5, 0, '#e0403b'),
            circle(54, 40, 3.6, '#2b2f3a'), circle(70, 40, 3.6, '#2b2f3a'), path('M62 47L82 51L62 53Z', '#ff8a2e'),
            path('M40 60Q62 70 86 60L86 68Q62 78 40 68Z', '#e0403b'), rect(72, 64, 10, 22, 4, '#c42f38', rotate=(-12, 77, 64)),
            circle(62, 84, 3.4, '#2b2f3a'), circle(62, 98, 3.4, '#2b2f3a'),
            bar(32, 82, 12, 66, 4, '#7a5134'), bar(92, 82, 114, 68, 4, '#7a5134')]
    if snow:
        out += flakes([(14, 18), (110, 30), (18, 54), (114, 100), (100, 6)], 5)
    return out


def droplet():
    return [drop(67, 70, 56, TEAR_SHADE), drop(64, 66, 54, TEAR), ellipse(46, 78, 8, 15, WHITE, .5, 15),
            circle(52, 100, 4, WHITE, .4)]


def water_wave():
    body = 'M6 120C6 78 26 38 64 26C92 18 116 30 120 54C110 44 94 44 88 56C82 68 92 80 108 80C92 92 74 98 64 120Z'
    out = [path(body, WATER[1], transform=SH), path(body, WATER[0]),
           path('M64 26C92 18 116 30 120 54C110 44 94 44 88 56C82 68 92 80 108 80C88 82 74 70 76 54C78 40 90 32 104 34C92 26 76 24 64 26Z', '#2c8fd6'),
           path('M64 26C92 18 116 30 120 54C112 46 100 42 92 46C90 40 80 34 64 26Z', WHITE),
           path('M6 120C6 98 12 80 22 66C20 84 24 104 40 120Z', '#7fd0f7', .7),
           gloss(36, 56, 12, 5, -50, .45),
           path('M64 120C70 110 80 104 92 102C100 106 112 108 122 104V120Z', '#2c8fd6'),
           ]
    for x, y, r in ((114, 46, 4), (106, 36, 3), (118, 62, 3)):
        out.append(circle(x, y, r, WHITE))
    return out


def thermometer():
    return [rect(52, 6, 30, 92, 15, '#a9b4c4'), rect(50, 4, 28, 88, 14, '#eef2f7'), rect(58, 34, 12, 62, 6, '#f2445f'),
            circle(67, 98, 24, '#c42f38'), circle(64, 95, 21, '#f2445f'), circle(57, 88, 6, WHITE, .5),
            rect(56, 12, 4, 54, 2, WHITE, .6)] + [rect(80, 24 + i * 12, 12, 4, 2, '#8792a2') for i in range(5)]


# ---------------------------------------------------------------- time

FRAME = ('#c68a4a', '#93602e')


def clock_face(cx, cy, r, h, m, rim=('#4f8df5', '#2f67cf'), face='#ffffff', ticks=True):
    out = [circle(cx, cy, r, rim[1]), circle(cx - 2, cy - 2.5, r - 2.5, rim[0]), circle(cx - 1, cy - 1.5, r * .8, '#dfe7f1'),
           circle(cx - 2, cy - 2.5, r * .78, face)]
    fx, fy, fr = cx - 2, cy - 2.5, r * .78
    if ticks:
        for i in range(12):
            p = polar(fx, fy, fr * .8, i * 30)
            out.append(circle(p[0], p[1], fr * (.085 if i % 3 == 0 else .05), '#8792a2' if i % 3 else '#45516a'))
    ha = (h % 12 + m / 60) * 30 - 90
    ma = m * 6 - 90
    ph = polar(fx, fy, fr * .48, ha)
    pm = polar(fx, fy, fr * .72, ma)
    out += [bar(fx, fy, ph[0], ph[1], fr * .16, '#2b2f3a'), bar(fx, fy, pm[0], pm[1], fr * .11, '#2b2f3a'),
            circle(fx, fy, fr * .11, '#f2445f'), gloss(cx - r * .48, cy - r * .55, r * .3, r * .14, -35, .55)]
    return out


def clock_hour(h, m):
    return clock_face(64, 64, 58, h, m)


def hourglass(done):
    glass = '#bfe6fb'
    top = 'M30 16H98C98 44 74 54 70 64C74 74 98 84 98 112H30C30 84 54 74 58 64C54 54 30 44 30 16Z'
    out = [path(top, '#8cc9ea', transform='translate(2 2)'), path(top, glass, .9)]
    if done:
        out += [path('M34 108C36 90 52 82 64 80C76 82 92 90 94 108Z', '#f5b13a')]
    else:
        out += [path('M38 30H90C88 44 70 52 64 60C58 52 40 44 38 30Z', '#f5b13a'),
                rect(62, 58, 4, 40, 2, '#f5b13a'), path('M42 108C46 98 56 94 64 94C72 94 82 98 86 108Z', '#f5b13a')]
    out += [rect(36, 24, 5, 26, 2.5, WHITE, .6, rotate=(-14, 38, 37)),
            rect(20, 4, 92, 14, 6, FRAME[1]), rect(18, 2, 90, 11, 5.5, FRAME[0]),
            rect(20, 110, 92, 14, 6, FRAME[1]), rect(18, 108, 90, 11, 5.5, FRAME[0]),
            rect(24, 4, 30, 4, 2, WHITE, .35), rect(24, 110, 30, 4, 2, WHITE, .35)]
    return out


def watch():
    strap = ('#4a5266', '#323849')
    out = [rect(42, 2, 44, 40, 10, strap[1]), rect(42, 2, 41, 38, 10, strap[0]), rect(42, 86, 44, 40, 10, strap[1]),
           rect(42, 86, 41, 38, 10, strap[0]), rect(100, 58, 9, 14, 3, '#a4b0bf')]
    out += clock_face(66, 66, 40, 10, 10, METAL)
    return out


def alarm_clock():
    out = [bar(38, 104, 26, 120, 9, '#7a2a35'), bar(90, 104, 102, 120, 9, '#7a2a35'),
           circle(30, 26, 18, '#c99a1c'), circle(28, 23, 15.5, '#ffd23f'), circle(98, 26, 18, '#c99a1c'), circle(96, 23, 15.5, '#ffd23f'),
           rect(58, 8, 12, 14, 3, '#8792a2')]
    out += clock_face(64, 70, 48, 10, 8, RED)
    out += [gloss(24, 18, 5, 3, -35, .6), gloss(92, 18, 5, 3, -35, .6)]
    return out


def stopwatch():
    out = [rect(56, 2, 16, 12, 4, '#8792a2'), rect(52, 10, 24, 10, 4, '#636d7c'), rect(94, 20, 12, 10, 3, '#8792a2', rotate=(40, 100, 25))]
    out += clock_face(64, 72, 52, 0, 0, ORANGE, ticks=True)
    out = out[:-4]
    fx, fy, fr = 62, 69.5, 52 * .78
    p = polar(fx, fy, fr * .76, -40)
    out += [path(f'M{fx} {fy}L{fx} {fy - fr * .7}A{fr * .7} {fr * .7} 0 0 1 {num(polar(fx, fy, fr * .7, -40)[0])} {num(polar(fx, fy, fr * .7, -40)[1])}Z', '#ff9a2e', .35),
            bar(fx, fy, p[0], p[1], 5, '#f2445f'), circle(fx, fy, 6, '#2b2f3a'), gloss(36, 46, 12, 5, -35, .55)]
    return out


def timer_clock():
    out = [rect(14, 100, 100, 18, 8, '#8f6a4c'), rect(14, 100, 97, 15, 7, '#b88a62')]
    out += [circle(64, 64, 50, '#c9d2de'), circle(61.5, 61, 47.5, '#eef2f7'), circle(62, 62, 38, '#ffffff')]
    out += [path('M62 62L62 24A38 38 0 0 1 98.1 50.3Z', '#ff9a2e')]
    for i in range(12):
        p0, p1 = polar(62, 62, 34, i * 30), polar(62, 62, 28, i * 30)
        out.append(bar(p0[0], p0[1], p1[0], p1[1], 3.5, '#8792a2'))
    out += [circle(64, 64, 14, '#b65f12'), circle(62, 62, 12, '#ff9a2e'), rect(58, 46, 8, 32, 4, '#b65f12', rotate=(72, 62, 62)),
            gloss(38, 34, 12, 5, -35, .55)]
    return out


def mantel_clock():
    body = 'M14 112V64C14 30 38 12 64 12C90 12 114 30 114 64V112Z'
    out = [path(body, WOOD[1], transform=SH), path(body, WOOD[0]), rect(8, 106, 112, 16, 6, '#8c5326'), rect(8, 106, 108, 13, 5, '#a8693a'),
           circle(64, 14, 7, '#8c5326')]
    out += clock_face(64, 64, 36, 3, 50, ('#ffc83a', '#d4901c'))
    out += [gloss(30, 40, 6, 12, 20, .35)]
    return out


def drawings():
    out = {}
    out['1f311'] = moon_phase(None, 'R')
    out['1f312'] = moon_phase(-.55, 'R')
    out['1f313'] = moon_phase(0, 'R')
    out['1f314'] = moon_phase(.55, 'R')
    out['1f315'] = moon_phase(1, 'R')
    out['1f316'] = moon_phase(.55, 'L')
    out['1f317'] = moon_phase(0, 'L')
    out['1f318'] = moon_phase(-.55, 'L')
    out['1f319'] = crescent_moon()
    out['1f31a'] = new_moon_face()
    out['1f31b'] = quarter_moon_face('R')
    out['1f31c'] = quarter_moon_face('L')
    out['1f31d'] = full_moon_face()
    out['1f31e'] = sun_face()
    out['2600'] = sun_symbol()
    out['1fa90'] = ringed_planet()
    out['1f31f'] = glowing_star()
    out['1f320'] = shooting_star()
    out['1f30c'] = milky_way()
    out['2601'] = cloud_symbol()
    out['26c5'] = sun_behind_cloud()
    out['26c8'] = storm_cloud()
    out['1f324'] = sun_small_cloud()
    out['1f325'] = sun_large_cloud()
    out['1f326'] = sun_rain_cloud()
    out['1f327'] = rain_cloud()
    out['1f328'] = snow_cloud()
    out['1f329'] = lightning_cloud()
    out['1f32a'] = tornado()
    out['1f32b'] = fog()
    out['1f32c'] = wind_face()
    out['1f300'] = cyclone()
    out['1f308'] = rainbow()
    out['1f302'] = closed_umbrella()
    out['2602'] = umbrella_symbol()
    out['2614'] = umbrella_rain()
    out['26f1'] = fit(beach_umbrella(), .95, 5)        # the canopy was cut on the left
    out['26a1'] = high_voltage()
    out['2744'] = snowflake()
    out['2603'] = snowman(True)
    out['26c4'] = snowman(False)
    out['2604'] = comet()
    out['1fa8b'] = meteor()
    out['1f4a7'] = droplet()
    out['1f30a'] = water_wave()
    out['1f321'] = thermometer()
    # time
    out['231b'] = hourglass(True)
    out['23f3'] = hourglass(False)
    out['231a'] = watch()
    out['23f0'] = alarm_clock()
    out['23f1'] = stopwatch()
    out['23f2'] = timer_clock()
    out['1f570'] = mantel_clock()
    for h in range(12):
        hour = h if h else 12
        out[f'{0x1f550 + (hour - 1) % 12:x}'] = clock_hour(hour, 0)
        out[f'{0x1f55c + (hour - 1) % 12:x}'] = clock_hour(hour, 30)
    return out
