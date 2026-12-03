"""SavEmojis Color — maps, geography, buildings, religious and other places, scenes (see travel.py)."""

import math

from ._travel_kit import *  # noqa: F401,F403

LAND = ('#6fd06a', '#45a84a')
OCEAN = ('#4fb3f0', '#2c8fd6')


# ---------------------------------------------------------------- shared bits

def windows_grid(x, y, cols, rows, w, h, gx, gy, c=GLASS, simple=False):
    out = []
    for r in range(rows):
        for k in range(cols):
            wx, wy = x + k * (w + gx), y + r * (h + gy)
            if simple:
                out.append(rect(wx, wy, w, h, min(w, h) * .25, c if isinstance(c, str) else c[0]))
            else:
                out += window(wx, wy, w, h, 3, c)
    return out


def door(x, y, w, h, c='#8c5326'):
    return [rect(x, y, w, h, w * .3, '#6a3d1c'), rect(x, y, w - 2, h - 1, w * .3, c), circle(x + w * .72, y + h * .55, 2, '#ffd23f')]


def pine(x, base, h, c=DKGREEN):
    w = h * .55
    out = [rect(x - 3, base - h * .2, 6, h * .22, 2, '#7a4a26')]
    for i, (yy, ww) in enumerate(((.25, 1), (.55, .8), (.85, .58))):
        top = base - h
        out.append(rpoly([(x, top + h * (yy - .25)), (x + w * ww / 2, base - h * .18 - (.85 - yy) * h * .7), (x - w * ww / 2, base - h * .18 - (.85 - yy) * h * .7)],
                         2.5, c[0] if i % 2 == 0 else c[1]))
    return out


def tree_round(x, base, r, c=GREEN):
    return [rect(x - 3.5, base - r * 1.2, 7, r * 1.2, 3, '#7a4a26'), circle(x + 2, base - r * 1.5 + 2.5, r, c[1]),
            circle(x, base - r * 1.5, r, c[0]), circle(x - r * .35, base - r * 1.85, r * .3, WHITE, .35)]


def palm(x, base, h):
    out = [path(f'M{x - 4} {base}C{x - 4} {base - h * .5} {x + 2} {base - h * .8} {x + 10} {base - h}L{x + 16} {base - h + 4}'
                f'C{x + 8} {base - h * .78} {x + 4} {base - h * .5} {x + 5} {base}Z', '#a8743f')]
    cx, cy = x + 13, base - h
    for a, l in ((-160, 30), (-120, 26), (-60, 28), (-20, 30), (160, 24), (30, 22)):
        p = polar(cx, cy, l, a)
        out.append(path(f'M{num(cx)} {num(cy)}Q{num((cx + p[0]) / 2 + 6)} {num((cy + p[1]) / 2 - 8)} {num(p[0])} {num(p[1])}'
                        f'Q{num((cx + p[0]) / 2)} {num((cy + p[1]) / 2 + 2)} {num(cx)} {num(cy)}Z', '#3fae55'))
    out += [circle(cx - 3, cy + 4, 4, '#8c5a2b'), circle(cx + 3, cy + 5, 4, '#8c5a2b')]
    return out


def skyline(c, lit, y_ground=106, blocks=None):
    blocks = blocks or [(10, 58, 22), (30, 38, 20), (48, 64, 18), (64, 28, 22), (84, 50, 18), (100, 70, 18)]
    out = []
    for x, top, w in blocks:
        out.append(rect(x, top, w, y_ground - top + 2, 2, c))
        for r in range(int((y_ground - top - 6) // 10)):
            for k in range(int((w - 4) // 7)):
                if (r * 3 + k + x) % 4:
                    out.append(rect(x + 3 + k * 7, top + 5 + r * 10, 4, 5, 1, lit))
    return out


def gable_house(x, y, w, h, wall, roof, door_c='#8c5326', chimney=True):
    """A front view house: walls at (x, y, w, h), a pitched roof on top."""
    out = []
    if chimney:
        out += [rect(x + w * .66, y - h * .55, w * .14, h * .5, 2, '#8c3a2a')]
    out += sr(x, y, w, h, 4, wall)
    rp = [(x - w * .12, y + 6), (x + w / 2, y - h * .7), (x + w * 1.12, y + 6)]
    out += srpoly(rp, 6, roof)
    dw = w * .26
    out += door(x + w / 2 - dw / 2, y + h - h * .55, dw, h * .55 - 3, door_c)
    ww = w * .22
    out += window(x + w * .08, y + h * .2, ww, ww * .9, 3) + window(x + w * .92 - ww - 3, y + h * .2, ww, ww * .9, 3)
    return out


# ---------------------------------------------------------------- maps and geography

def globe(lands):
    out = sc(64, 64, 58, OCEAN)
    for d in lands:
        out.append(path(d, LAND[0]))
    out += [gloss(40, 30, 16, 8, -32, .45), circle(24, 50, 3.5, WHITE, .35)]
    return out


EUROPE_AFRICA = ['M46 20C56 14 76 14 86 22C84 30 76 34 70 32C66 40 58 40 52 36C46 34 42 26 46 20Z',
                 'M42 48C52 42 70 44 78 48C88 50 96 56 92 64C88 70 84 74 84 82C82 94 72 106 64 108C58 106 56 96 54 86C50 78 40 74 38 64C36 56 38 50 42 48Z',
                 'M98 86C102 84 104 90 102 96C98 98 96 92 98 86Z']
AMERICAS = ['M18 34C26 20 46 12 66 16C76 20 72 30 62 34C58 40 56 48 50 54C44 58 40 52 34 48C28 44 20 44 18 34Z',
            'M50 56C54 58 56 62 60 64C70 64 82 70 84 80C82 92 74 100 70 112C66 112 62 104 62 94C60 84 56 76 52 70C50 66 48 60 50 56Z',
            'M74 16C80 12 88 14 88 20C84 24 76 22 74 16Z']
ASIA = ['M22 34C30 18 56 10 80 14C98 16 112 28 112 42C110 52 100 52 94 58C88 64 80 60 76 66C70 70 62 64 56 58C48 54 40 56 32 52C24 48 20 42 22 34Z',
        'M70 82C78 76 94 76 100 84C104 92 98 100 88 100C80 100 72 96 70 90C69 87 69 84 70 82Z',
        'M88 64C92 62 96 66 92 70C88 70 86 66 88 64Z', 'M104 60C108 58 110 64 106 66C102 66 102 62 104 60Z']


def globe_meridians():
    out = sc(64, 64, 58, OCEAN)
    lc = '#bfe6ff'
    cx, cy, r = 61.5, 61, 55.5
    out += [ering(cx, cy, 22, r, 17, r - 1, lc, rotate=0), ering(cx, cy, 44, r, 39, r - 1, lc), rect(cx - 2.5, cy - r, 5, 2 * r, 2.5, lc)]
    for dy in (-30, 0, 30):
        hw = math.sqrt(r * r - dy * dy) - 2
        out.append(rect(cx - hw, cy + dy - 2.5, hw * 2, 5, 2.5, lc))
    out += [ring(cx, cy, r, r - 4, lc), gloss(40, 30, 16, 8, -32, .45)]
    return out


def world_map():
    panels = [[(6, 26), (36, 16), (36, 104), (6, 114)], [(36, 16), (64, 26), (64, 114), (36, 104)],
              [(64, 26), (92, 16), (92, 104), (64, 114)], [(92, 16), (122, 26), (122, 114), (92, 104)]]
    out = []
    for i, p in enumerate(panels):
        out.append(poly([(x + 2, y + 3) for x, y in p], '#2c8fd6'))
    for i, p in enumerate(panels):
        out.append(poly(p, '#6cc4f5' if i % 2 == 0 else '#4fb3f0'))
    out += [path('M12 40C18 32 30 30 34 36C34 46 28 52 22 60C16 60 10 50 12 40Z', LAND[0]),
            path('M40 34C48 28 60 32 62 40C60 48 52 50 46 58C40 54 38 42 40 34Z', LAND[0]),
            path('M44 70C52 66 62 70 62 80C60 92 54 98 48 96C44 88 42 78 44 70Z', LAND[0]),
            path('M66 40C76 32 90 34 90 44C88 54 78 56 70 54C66 50 64 46 66 40Z', LAND[0]),
            path('M96 60C104 56 116 60 118 68C116 78 106 80 100 76C96 72 94 66 96 60Z', LAND[0])]
    for x, y in ((24, 74), (34, 82), (46, 84), (58, 80), (70, 74), (82, 70)):
        out.append(circle(x, y, 2.6, '#f2445f'))
    out += [path('M88 66L96 62L94 70Z', '#f2445f'), gloss(22, 24, 10, 3, -18, .45)]
    return out


def map_japan():
    out = card(OCEAN)
    land = [
        'M88 18C96 14 106 18 106 26C104 34 96 36 90 32C86 28 84 22 88 18Z',
        'M92 40C98 42 98 50 94 56C88 66 80 72 70 78C60 84 52 84 46 82C44 76 52 72 60 70C70 66 80 58 86 48C88 44 88 40 92 40Z',
        'M54 88C60 86 66 88 66 92C62 96 56 96 52 94Z',
        'M30 86C38 82 46 86 44 94C40 104 32 108 26 104C24 96 26 90 30 86Z',
        'M30 112C32 110 34 112 33 114C31 115 29 114 30 112Z']
    for d in land:
        out += [path(d, LAND[1], transform='translate(2 2.5)'), path(d, LAND[0])]
    out += [circle(76, 66, 3.5, '#f2445f')] + card_shine()
    return out


def compass():
    out = sc(64, 66, 56, ('#ffc83a', '#c9861a'))
    out += [rect(56, 2, 16, 12, 6, '#c9861a'), circle(61.5, 63, 44, '#c9861a'), circle(61.5, 63, 42, '#fffaf0')]
    for i in range(8):
        p0, p1 = polar(61.5, 63, 38, i * 45), polar(61.5, 63, 32 if i % 2 == 0 else 35, i * 45)
        out.append(bar(p0[0], p0[1], p1[0], p1[1], 3, '#8792a2'))
    rot = 'rotate(30 61.5 63)'
    out += [path('M61.5 25L71 63H52Z', '#f2445f', transform=rot), path('M61.5 101L71 63H52Z', '#9aa5b4', transform=rot),
            path('M61.5 25L61.5 63H52Z', '#c72a43', transform=rot), circle(61.5, 63, 5, '#45516a'), gloss(36, 30, 12, 5, -35, .5)]
    return out


def snowy_mountain():
    out = mountain([(2, 116), (40, 36), (60, 62), (86, 14), (126, 116)], ('#7a8fb0', '#55688a'),
                   [(67, 47), (86, 14), (101, 52), (94, 47), (86, 56), (78, 46)])
    out += [rpoly([(30, 57), (40, 36), (55, 56), (48, 52), (42, 58), (36, 52)], 3, '#c4d8ee'),
            rpoly([(32, 56), (40, 39), (52, 55), (47, 52), (42, 57), (36, 51)], 3, WHITE)]
    out += [gloss(76, 34, 5, 10, 30, .35)]
    return out


def plain_mountain():
    out = mountain([(4, 116), (58, 14), (124, 116)], ('#a9876a', '#7d5f47'))
    out += [path('M58 14L76 48L66 44L60 56L52 44L42 46Z', '#c9a685'), path('M10 112C30 96 50 92 64 96C84 92 104 98 120 112Z', LAND[0])]
    out += [gloss(46, 44, 4, 12, 28, .35)]
    return out


def landslide():
    out = sp('M4 118V96L58 30C70 18 86 16 98 22L124 36V118Z', ('#b88456', '#8c5f39'))
    out += [path('M58 30C70 18 86 16 98 22L124 36V46C104 38 86 36 72 44Z', LAND[0]),
            path('M30 70L62 44C72 52 70 70 54 80C46 84 36 80 30 70Z', '#8c5f39')]
    for x, y, r in ((22, 92, 9), (40, 104, 7), (16, 110, 6), (52, 92, 5), (8, 82, 4)):
        out += [circle(x + 2, y + 2.5, r, '#5f6978'), circle(x, y, r, '#a4adba'), circle(x - r * .3, y - r * .3, r * .3, WHITE, .4)]
    out += [circle(34, 60, 10, '#e9dccb', .7), circle(46, 52, 8, '#e9dccb', .7), circle(24, 74, 7, '#e9dccb', .6)]
    return out


def volcano():
    out = [circle(52, 22, 12, '#9aa5b4', .8), circle(70, 14, 10, '#9aa5b4', .8), circle(84, 24, 9, '#9aa5b4', .8),
           path('M48 46C46 32 54 22 58 30C62 16 72 18 72 30C78 24 84 32 80 46Z', '#f05a2a'),
           path('M54 46C54 36 60 32 62 38C64 30 70 32 70 40C74 38 76 42 74 46Z', '#ffd84d')]
    out += sp('M4 118L44 50C48 44 52 42 56 42H72C76 42 80 44 84 50L124 118Z', ('#8c5f45', '#664330'))
    out += [path('M48 46H80L88 62C80 58 76 64 72 74C68 64 64 60 58 72C54 62 48 60 42 64Z', '#f05a2a'),
            path('M58 72C60 80 58 92 52 104C60 98 66 88 72 74C70 70 62 68 58 72Z', '#f05a2a'),
            gloss(40, 82, 4, 14, 30, .25)]
    return out


def mount_fuji():
    out = card(('#7fd4fa', '#4fb0e6'))
    out += [card_fill('M5 108L46 40C50 34 54 32 58 32H70C74 32 78 34 82 40L119 100', '#5a6fc4')]
    out += [path('M46 40C50 34 54 32 58 32H70C74 32 78 34 82 40L92 56L84 52L78 60L70 52L62 60L54 50L44 58L36 54Z', WHITE)]
    out += [card_band(104, '#4fae4a')]
    out += cloud(28, 22, .22) + [sun(98, 22, 8, False)[1], sun(98, 22, 8, False)[0]] + card_shine()
    return out


# ---------------------------------------------------------------- landscapes on cards

def camping():
    out = card(('#4a5aa8', '#323f80'))
    out += [circle(96, 26, 9, MOON[0]), circle(100, 23, 8, '#4a5aa8')]
    for x, y in ((22, 22), (52, 16), (74, 34), (36, 40)):
        out.append(sparkle(x, y, 4, WHITE))
    out += [card_fill('M5 78C30 70 70 68 119 76', '#3f9a4f')]
    out += pine(98, 98, 52, ('#2f8f4f', '#226e3c'))
    out += srpoly([(18, 100), (46, 50), (74, 100)], 4, ('#ff9a2e', '#df7316'))
    out += [path('M46 50L56 100H36Z', '#c25e10'), path('M46 62L52 98H40Z', '#3a2a20')]
    out += [path('M88 108L96 102L104 108Z', '#f05a2a'), rect(84, 106, 24, 4, 2, '#7a4a26')]
    out += [path('M96 108C90 104 92 98 96 94C100 98 102 104 96 108Z', '#ffb02e')] + card_shine()
    return out


def beach():
    out = card(('#7fd4fa', '#4fb0e6'))
    out += cloud(32, 28, .24)
    out += [card_band(54, '#4fb3f0'), rect(10, 62, 30, 3, 1.5, WHITE, .5), rect(76, 58, 26, 3, 1.5, WHITE, .5),
            card_fill('M5 80C40 70 80 74 119 82', SAND[0])]
    can = 'M40 70Q42 44 70 42Q98 44 100 70Q92 64 84 70Q77 64 70 70Q63 64 56 70Q48 64 40 70Z'
    out += [bar(70, 44, 64, 108, 4, '#8c6a4a'), path(can, '#c72a43', transform='translate(1.5 2)'), path(can, '#f2445f'),
            path('M70 42Q62 50 56 70Q63 64 70 70Z', WHITE)]
    out += [circle(32, 100, 8, '#ffd23f'), path('M24 100A8 8 0 0 1 40 100Z', '#f2445f'), circle(29, 97, 2, WHITE, .7)] + card_shine()
    return out


def desert():
    out = card(('#ffd9a0', '#f0b46a'))
    out += sun(84, 34, 14, False)
    out += [card_fill('M5 78C30 66 56 70 76 80C92 72 106 70 119 74', '#f2c06a'),
            card_fill('M5 96C36 86 70 88 119 98', '#e8a64e')]
    c = ('#4fbf63', '#2f9a4a')
    out += [rect(38, 44, 14, 62, 7, c[1]), rect(38, 44, 12, 60, 6, c[0]), rect(24, 60, 10, 24, 5, c[0]), rect(24, 78, 20, 9, 4.5, c[0]),
            rect(52, 52, 10, 22, 5, c[0]), rect(44, 70, 18, 9, 4.5, c[0]), rect(41, 48, 3, 40, 1.5, WHITE, .35)]
    out += card_shine()
    return out


def desert_island():
    out = card(('#7fd4fa', '#4fb0e6'))
    out += sun(98, 24, 9, False)
    out += [card_band(70, '#4fb3f0'), card_band(96, '#2c8fd6')]
    out += [path('M18 96C26 80 46 76 64 76C82 76 102 80 110 96Z', SAND[0]), path('M30 96C40 88 54 86 68 86C82 86 94 90 100 96Z', SAND[1], .6)]
    out += palm(56, 84, 56)
    out += [rect(16, 104, 22, 3, 1.5, WHITE, .5), rect(80, 108, 26, 3, 1.5, WHITE, .5)] + card_shine()
    return out


def national_park():
    out = card(('#7fd4fa', '#4fb0e6'))
    out += [path('M5 70L36 30L58 56L82 22L119 66V76H5Z', '#7d93c6'),
            path('M28 40L36 30L44 40L40 38L36 44L32 38Z', WHITE), path('M74 32L82 22L90 32L86 30L82 36L78 30Z', WHITE)]
    out += [card_band(66, '#5cc96b'), path('M30 84C40 76 86 76 100 84C104 92 90 98 64 98C38 98 24 92 30 84Z', '#4fb3f0'),
            rect(46, 84, 22, 3, 1.5, WHITE, .5)]
    out += pine(18, 98, 40) + pine(110, 96, 44) + pine(98, 108, 30)
    out += card_shine()
    return out


def foggy():
    out = card(('#c9d6e6', '#9fb0c6'))
    out += [path('M5 76H119V86H5Z', '#8c9ab0'), rect(28, 30, 8, 50, 2, '#8c9ab0'), rect(90, 30, 8, 50, 2, '#8c9ab0'),
            band(63, 92, 44, 4, 205, 335, '#8c9ab0')]
    out += [path('M5 50Q20 40 32 30Q46 52 63 56Q80 52 94 30Q106 40 119 50V54Q106 46 94 36Q80 58 63 60Q46 58 32 36Q20 46 5 54Z', '#8c9ab0')]
    for i, (x0, x1) in enumerate(((10, 80), (40, 114), (5, 70), (50, 119))):
        y = 40 + i * 18
        out.append(rect(x0, y, x1 - x0, 10, 5, WHITE, .75))
    out += [card_band(100, '#aebdcf')] + card_shine()
    return out


def night_stars():
    out = card(NIGHT)
    for x, y, r in ((20, 22, 5), (44, 34, 3.5), (62, 16, 4), (90, 38, 3), (106, 20, 4.5), (78, 54, 3), (30, 52, 3)):
        out.append(sparkle(x, y, r * 1.4, '#fff1a8'))
    out += [path(crescent_path(92, 22, 10, -5, -3, 9), MOON[0])]
    out += skyline('#1e2347', '#ffd84d', 106, [(10, 68, 20), (28, 54, 18), (44, 74, 16), (60, 60, 20), (80, 70, 16), (94, 56, 22)])
    out += [card_band(104, '#1e2347')] + card_shine()
    return out


def cityscape():
    out = []
    blocks = [((8, 46, 26, 74), ('#8fb4e8', '#6a92cc')), ((30, 22, 28, 98), ('#5c86d6', '#3f66b4')),
              ((56, 56, 24, 64), ('#f2a65a', '#d07f30')), ((78, 12, 26, 108), ('#7fd0c8', '#4fa8a0')),
              ((100, 40, 22, 80), ('#b49aec', '#8b70cc'))]
    for (x, y, w, h), c in blocks:
        out += sr(x, y, w, h, 3, c)
        cols = int((w - 6) // 7)
        for k in range(cols):
            out.append(rect(x + 4 + k * 7, y + 6, 4, h - 16, 2, '#e8f6ff', .9))
    out += [rect(89, 4, 3, 10, 1.5, '#636d7c'), rect(4, 116, 120, 8, 4, '#636d7c')]
    return out


def sunrise_mountains():
    out = card(('#ffb98a', '#e98f5c'))
    out += card_sky_bands(['#ffcf9a', '#ffe2a8'], 34, 16)
    out += [circle(64, 66, 22, '#ffd23f'), circle(64, 66, 30, '#fff3b0', .4)]
    out += [card_fill('M5 92L36 52L58 80L84 46L119 88', '#7a6fc0'), card_fill('M5 104L30 82L56 100L92 74L119 98', '#5a4fa0')]
    out += card_shine()
    return out


def sunrise_sea():
    out = card(('#ff9a8a', '#e06b5c'))
    out += card_sky_bands(['#ffb48a', '#ffd29a'], 30, 18)
    out += [circle(64, 74, 26, '#ffd23f'), circle(64, 74, 34, '#fff3b0', .35)]
    out += [card_band(74, '#3f9ee8'), card_band(96, '#2c80cc')]
    for y, w in ((80, 40), (88, 28), (96, 18), (104, 10)):
        out.append(rect(64 - w / 2, y, w, 3.5, 1.75, '#ffd23f', .8))
    out += card_shine()
    return out


def city_dusk():
    out = card(('#6a4fb8', '#4a3590'))
    out += card_sky_bands(['#b85fb0', '#f08a7a', '#ffb87a'], 34, 16)
    out += skyline('#3a2f6a', '#ffd84d', 106)
    out += [card_band(104, '#3a2f6a')] + card_shine()
    return out


def sunset_city():
    out = card(('#ffb46a', '#e08a3c'))
    out += card_sky_bands(['#ff9a5a', '#ff7a5a'], 40, 20)
    out += [circle(64, 76, 30, '#ffd23f'), circle(64, 76, 38, '#fff0a0', .3)]
    out += skyline('#a8433f', '#ffcf6a', 106, [(8, 70, 20), (26, 58, 16), (90, 62, 18), (106, 74, 14), (40, 80, 14), (74, 78, 16)])
    out += [card_band(104, '#a8433f')] + card_shine()
    return out


def bridge_night():
    out = card(NIGHT)
    for x, y in ((18, 20), (46, 14), (100, 18), (74, 28)):
        out.append(sparkle(x, y, 4, '#fff1a8'))
    out += [card_band(88, '#2a3f8c')]
    out += [rect(28, 26, 7, 64, 2, '#e0503b'), rect(92, 26, 7, 64, 2, '#e0503b')]
    out += [band(63.5, 120, 66, 3, 238, 302, '#ff9a5a'), path('M5 60Q18 50 31 28L33 30Q20 54 5 64Z', '#ff9a5a'),
            path('M119 60Q108 50 97 28L95 30Q108 54 119 64Z', '#ff9a5a')]
    for x in range(40, 92, 8):
        out.append(rect(x, 54 + abs(x - 63.5) * .35 - 12 + 12, 1.6, 22 - abs(x - 63.5) * .35, 0.8, '#ff9a5a', .8))
    out += [rect(5, 74, 114, 7, 2, '#3a4252')]
    for x in range(12, 118, 12):
        out.append(circle(x, 74, 2, '#ffe27a'))
    for x, w in ((24, 18), (60, 26), (96, 16)):
        out.append(rect(x, 96, w, 3, 1.5, '#ffe27a', .5))
    out += card_shine()
    return out


# ---------------------------------------------------------------- buildings

def classical(c=STONE):
    out = srpoly([(8, 40), (64, 8), (120, 40)], 4, c)
    out += [rect(10, 38, 108, 8, 3, c[1]), rect(10, 38, 105, 6, 3, '#d8d2cd')]
    for i in range(6):
        x = 16 + i * 18
        out += [rect(x, 48, 11, 54, 3, c[1]), rect(x, 48, 9, 54, 3, '#e4dfdb'), rect(x + 2, 50, 2.5, 48, 1.2, WHITE, .5)]
    out += sr(6, 100, 116, 10, 3, c) + sr(2, 110, 124, 12, 4, c)
    out += [circle(64, 28, 6, '#a59c96')]
    return out


def construction_site():
    out = []
    frame = '#ff9a2e'
    for y in (44, 66, 88, 110):
        out.append(rect(14, y, 64, 6, 2, frame))
    for x in (14, 34, 54, 72):
        out.append(rect(x, 40, 6, 76, 2, '#df7316'))
    out += [bar(20, 50, 52, 86, 3, '#df7316', .8), bar(20, 94, 52, 60, 3, '#df7316', .8)]
    out += [rect(90, 16, 10, 106, 2, '#ffc83a'), rect(90, 16, 8, 104, 2, '#ffd84d')]
    for y in range(22, 116, 12):
        out.append(bar(91, y, 99, y + 10, 2, '#e0a01c'))
    out += [rect(24, 10, 104, 8, 2, '#ffc83a'), rect(98, 4, 6, 8, 2, '#3a4252'), rect(110, 18, 12, 10, 2, '#636d7c'),
            rect(40, 18, 2.5, 34, 1, '#3a4252'), path('M37 52H45L45 58Q41 62 37 58Z', '#636d7c')]
    out += [rect(2, 116, 124, 8, 4, '#a98463')]
    return out


def brick():
    c = ('#e0603f', '#b23f26')
    out = sr(4, 18, 120, 94, 6, ('#d8c7b4', '#a8957f'))
    rows = 4
    for r in range(rows):
        y = 22 + r * 22
        offs = 0 if r % 2 == 0 else -18
        x = 8 + offs
        while x < 118:
            x0, x1 = max(x, 8), min(x + 34, 118)
            if x1 - x0 > 6:
                out += [rect(x0, y, x1 - x0, 18, 3, c[1]), rect(x0, y, x1 - x0 - 2, 16, 3, c[0]), rect(x0 + 3, y + 3, (x1 - x0) * .4, 3, 1.5, WHITE, .3)]
            x += 36
    return out


def rock():
    d = rounded_polygon([(10, 100), (24, 52), (52, 28), (88, 34), (114, 64), (120, 104), (96, 118), (34, 118)], 14)
    return [path(d, '#7c7f88', transform=SH), path(d, '#a6aab4'), path('M24 52L52 28L88 34L70 56L40 62Z', '#c4c8d0'),
            path('M70 56L88 34L114 64L96 76Z', '#8e929c'), circle(46, 92, 5, '#8e929c'), circle(84, 98, 3.5, '#8e929c'),
            gloss(48, 42, 10, 4, -25, .4)]


def wood():
    out = [path('M18 34H100C110 34 116 52 116 74C116 96 110 114 100 114H18Z', '#6a3d1c', transform=SH),
           path('M18 34H100C110 34 116 52 116 74C116 96 110 114 100 114H18Z', '#9a5f30'),
           rect(30, 50, 60, 4, 2, '#7a4a26'), rect(40, 72, 54, 4, 2, '#7a4a26'), rect(26, 94, 50, 4, 2, '#7a4a26'),
           path('M70 34C78 22 86 18 94 20C90 26 84 32 80 34Z', '#5cb34a')]
    out += [ellipse(20, 74, 18, 40, '#b0733a'), ellipse(20, 74, 15, 36, '#f2c98f'), ering(20, 74, 11, 27, 8.5, 22, '#d9a066'),
            ering(20, 74, 5.5, 14, 3.5, 9, '#d9a066'), circle(20, 74, 2, '#b0733a'), gloss(54, 42, 18, 3, 0, .35)]
    return out


def hut():
    out = sr(24, 64, 80, 54, 10, ('#c98a5a', '#9a6238'))
    out += [path('M52 118V96C52 88 58 84 64 84C70 84 76 88 76 96V118Z', '#5a3418')]
    roof = 'M8 72C30 44 46 18 64 8C82 18 98 44 120 72C100 78 28 78 8 72Z'
    out += [path(roof, '#b88a2a', transform=SH), path(roof, '#e8b84a')]
    for x in (24, 40, 56, 72, 88, 104):
        out.append(path(f'M{x} 74L{x + 2} 64L{x + 5} 75Z', '#b88a2a'))
    out += [rect(34, 86, 10, 12, 3, '#5a3418'), rect(84, 86, 10, 12, 3, '#5a3418'), gloss(44, 38, 10, 4, -50, .4)]
    return out


def house():
    out = gable_house(22, 58, 84, 58, WALL, ROOF)
    return out + [rect(6, 114, 116, 8, 4, LAND[0])]


def house_garden():
    out = [rect(4, 112, 120, 10, 5, LAND[1]), rect(4, 112, 120, 7, 4, LAND[0])]
    out += tree_round(102, 114, 18)
    out += gable_house(14, 62, 68, 50, ('#fff1dc', '#e6cba6'), ('#4f8df5', '#2f67cf'))
    for x in list(range(8, 40, 10)) + list(range(58, 124, 10)):
        out.append(rect(x, 104, 5, 13, 2, '#f3e2c8'))
    out += [rect(4, 107, 34, 4, 2, '#f3e2c8'), rect(56, 107, 68, 4, 2, '#f3e2c8'), circle(30, 116, 3, '#ff6f9a'), circle(46, 117, 3, '#ffd23f'), circle(90, 117, 3, '#ff6f9a')]
    return out


def houses():
    out = gable_house(56, 60, 62, 52, ('#cfe8ff', '#9fc4e6'), ('#9a72ee', '#7350cc'), chimney=False)
    out += gable_house(10, 70, 56, 46, WALL, ROOF)
    out += [rect(4, 114, 120, 8, 4, LAND[0])]
    return out


def derelict():
    wall = ('#c2b39e', '#988870')
    out = sr(22, 58, 84, 58, 4, wall)
    out += [path('M10 64L64 18L74 26L70 34L80 32L118 64Z', '#6a5a4c', transform=SH), path('M10 64L64 18L74 26L70 34L80 32L118 64Z', '#8a7766'),
            path('M58 40L68 36L72 46L62 50Z', '#3a3028')]
    out += [rect(30, 72, 20, 18, 2, '#3a3028'), rect(78, 72, 20, 18, 2, '#3a3028'),
            bar(28, 74, 52, 88, 4, '#a8743f'), bar(28, 88, 52, 74, 4, '#a8743f'), bar(76, 80, 100, 80, 4, '#a8743f'),
            rect(54, 86, 20, 30, 2, '#3a3028'), path('M54 86L72 90L70 118L54 116Z', '#7a5a3a'),
            bar(88, 96, 92, 104, 2, '#6a5a4c'), bar(92, 104, 88, 112, 2, '#6a5a4c'),
            rect(6, 114, 116, 8, 4, '#a8a070')]
    out += [path('M14 114L18 104L22 114Z', '#7a8a4a'), path('M104 114L108 102L112 114Z', '#7a8a4a')]
    return out


def tower_block(x, y, w, h, c, cols, rows, win=GLASS, roof=None):
    out = sr(x, y, w, h, 4, c)
    ww = (w - 10 - (cols - 1) * 5) / cols
    wh = (h - 14 - (rows - 1) * 6) / rows
    out += windows_grid(x + 5, y + 7, cols, rows, ww, wh, 5, 6, win[0], simple=True)
    out += [path(f'M{x + 6} {y + h * .55}L{x + w * .55} {y + 6}H{x + w * .75}L{x + 6} {y + h * .8}Z', WHITE, .22)]
    return out


def office():
    out = tower_block(26, 10, 76, 110, ('#7fb0e8', '#5788c6'), 4, 8, ('#d8f1ff', '#a6d4f2'))
    out += [rect(52, 100, 24, 20, 3, '#3a4252'), rect(54, 102, 9, 18, 1, '#8fd0f5'), rect(65, 102, 9, 18, 1, '#8fd0f5'),
            rect(20, 116, 88, 6, 3, '#8792a2')]
    return out


def sign_building(sign, c=PAPER, roof=('#3a4252', '#272c37')):
    out = sr(12, 40, 104, 80, 5, c)
    out += [rect(8, 34, 112, 10, 4, roof[0])]
    out += windows_grid(22, 52, 4, 2, 16, 14, 8, 10)
    out += door(52, 94, 24, 26, '#5f6978')
    out += sign
    return out


def jp_post():
    sign = sc(64, 18, 16, ('#f2445f', '#c72a43')) + [rect(53, 9, 19, 4, 2, WHITE), rect(53, 15, 19, 4, 2, WHITE), rect(60.5, 15, 4, 14, 2, WHITE)]
    out = sign_building([], PAPER, ('#f2445f', '#c72a43'))
    return out + [rect(12, 72, 101, 6, 0, '#f2445f')] + sign


def post_office():
    sign = sr(42, 6, 44, 30, 5, ('#4f8df5', '#2f67cf')) + [rect(48, 11, 30, 19, 3, WHITE), path('M48 12L63 23L78 12V15L63 26L48 15Z', '#4f8df5')]
    out = sign_building([], WALL, ('#4f8df5', '#2f67cf'))
    return out + sign


def hospital():
    out = sr(10, 34, 108, 86, 5, PAPER)
    out += windows_grid(18, 66, 5, 2, 14, 12, 6, 8)
    out += [rect(52, 98, 24, 22, 3, '#8fd0f5'), rect(63, 98, 2, 22, 0, '#5f6978')]
    out += sc(64, 34, 22, ('#f2445f', '#c72a43')) + [rect(57.5, 18, 9, 26, 3, WHITE), rect(49, 26.5, 26, 9, 3, WHITE)]
    return out


def bank():
    c = ('#f3e3c4', '#d1b98e')
    out = srpoly([(6, 44), (64, 12), (122, 44)], 4, c)
    out += [rect(8, 42, 112, 8, 3, '#c9a86a')]
    out += sc(64, 32, 11, ('#ffc83a', '#d4901c')) + [rect(60, 24, 6, 12, 2, '#a8691a'), rect(57, 27, 12, 2.5, 1.2, '#a8691a'), rect(57, 32, 12, 2.5, 1.2, '#a8691a')]
    for i in range(5):
        x = 16 + i * 22
        out += [rect(x, 52, 12, 52, 3, '#d1b98e'), rect(x, 52, 10, 52, 3, '#fff6e2')]
    out += sr(6, 102, 116, 10, 3, ('#d1b98e', '#a8905e')) + sr(2, 110, 124, 12, 4, ('#d1b98e', '#a8905e'))
    return out


def hotel(c=('#4f8df5', '#2f67cf'), sign=None, win=GLASS):
    out = tower_block(24, 26, 80, 94, c, 4, 5, win)
    out += [rect(52, 102, 24, 18, 3, '#3a4252'), rect(54, 104, 20, 16, 2, '#ffe27a', .8)]
    if sign is None:
        out += sr(40, 4, 48, 26, 6, ('#ffc83a', '#d4901c')) + [rect(52, 9, 6, 16, 2, WHITE), rect(70, 9, 6, 16, 2, WHITE), rect(52, 14.5, 24, 5, 2, WHITE)]
    else:
        out += sign
    return out


def love_hotel():
    sign = sr(40, 4, 48, 26, 6, ('#ffffff', '#e0b8cc')) + [heart(64, 17, 9, '#f2445f')]
    return hotel(('#ff7eb0', '#e0558c'), sign, ('#ffe0ee', '#f4a8c8'))


def convenience_store():
    out = sr(8, 44, 112, 76, 5, PAPER)
    out += [rect(8, 30, 112, 16, 5, '#2f9e57'), rect(8, 30, 110, 13, 5, '#3dbb73'), rect(14, 34, 40, 5, 2.5, WHITE, .6)]
    for i in range(7):
        x = 8 + i * 16
        out.append(path(f'M{x} 46H{x + 16}L{x + 16} 54Q{x + 8} 60 {x} 54Z', '#f2445f' if i % 2 == 0 else WHITE))
    out += window(16, 64, 44, 44, 4) + window(68, 64, 22, 52, 4) + window(94, 64, 20, 44, 4)
    out += [circle(98, 18, 12, '#ff9a2e'), circle(97, 17, 9, WHITE), bar(97, 17, 97, 11, 2.5, '#3a4252'), bar(97, 17, 102, 17, 2.5, '#3a4252')]
    return out


def school():
    brick = ('#e2735a', '#b84e38')
    out = [rect(55, 8, 18, 12, 3, '#c9a86a'), path('M51 10L64 1L77 10Z', '#3a4252')]
    out += srpoly([(36, 40), (64, 14), (92, 40)], 4, ('#4a5266', '#323849'))
    out += sr(8, 40, 112, 80, 5, brick)
    out += [rect(8, 40, 109, 6, 0, '#fff1dc')]
    out += [circle(64, 32, 8, '#ffffff'), bar(64, 32, 64, 27, 2, '#2b2f3a'), bar(64, 32, 68, 32, 2, '#2b2f3a')]
    out += windows_grid(16, 54, 2, 2, 14, 16, 8, 8) + windows_grid(82, 54, 2, 2, 14, 16, 8, 8)
    out += door(52, 88, 24, 32, '#5a3418')
    return out


def department_store():
    out = sr(6, 28, 116, 92, 5, ('#ffd884', '#e0ac4a'))
    out += [rect(6, 22, 116, 12, 4, '#c9861a')]
    for i in range(3):
        out += window(14 + i * 36, 40, 30, 22, 4) + window(14 + i * 36, 68, 30, 22, 4)
    out += [rect(50, 96, 28, 24, 3, '#8fd0f5'), rect(63, 96, 2, 24, 0, '#5f6978')]
    for x, c in ((14, '#f2445f'), (34, '#4f8df5'), (90, '#3dbb73'), (110, '#9a72ee')):
        out += [rect(x - 1, 4, 3, 22, 1.5, '#636d7c'), path(f'M{x + 2} 5H{x + 14}L{x + 10} 10L{x + 14} 15H{x + 2}Z', c)]
    out += [rect(10, 96, 34, 18, 3, '#f2445f'), rect(84, 96, 34, 18, 3, '#4f8df5'), rect(14, 100, 18, 3, 1.5, WHITE, .6)]
    return out


def factory():
    c = ('#b8c1cd', '#8792a2')
    out = [circle(30, 16, 8, '#c9d2de'), circle(42, 10, 7, '#c9d2de'), circle(20, 8, 5, '#c9d2de'),
           rect(22, 18, 14, 56, 3, '#a8433f'), rect(22, 18, 12, 54, 3, '#d0574f'), rect(22, 28, 12, 5, 0, WHITE, .7)]
    roof = 'M8 66L36 46V66L64 46V66L92 46V66L120 46V120H8Z'
    out += sp(roof, c)
    out += windows_grid(18, 76, 4, 1, 18, 16, 8, 0, ('#ffe27a', '#e0b84a'))
    out += [rect(48, 98, 32, 22, 3, '#5f6978'), rect(50, 100, 28, 3, 1, '#8792a2'), rect(50, 106, 28, 3, 1, '#8792a2'),
            rect(50, 112, 28, 3, 1, '#8792a2')]
    return out


def jp_castle():
    wall = PAPER
    roof = ('#3c6e74', '#285055')
    out = srpoly([(14, 120), (24, 92), (104, 92), (114, 120)], 4, ('#a6aab4', '#7c7f88'))
    for x in range(22, 110, 14):
        out.append(rect(x, 98 + (x % 3), 10, 6, 2, '#8e929c'))
    out += sr(28, 70, 72, 24, 3, wall) + windows_grid(36, 76, 4, 1, 10, 10, 8, 0, ('#3a4252', '#272c37'), simple=True)
    out += [path('M14 74Q40 62 64 58Q88 62 114 74L106 66Q86 56 64 52Q42 56 22 66Z', roof[0]), rect(20, 66, 88, 6, 3, roof[1])]
    out += sr(38, 44, 52, 20, 3, wall) + [rect(48, 50, 8, 8, 2, '#3a4252'), rect(72, 50, 8, 8, 2, '#3a4252')]
    out += [path('M26 48Q46 38 64 34Q82 38 102 48L94 40Q80 32 64 28Q48 32 34 40Z', roof[0]), rect(30, 40, 68, 6, 3, roof[1])]
    out += sr(48, 20, 32, 16, 3, wall)
    out += [path('M36 24Q52 14 64 10Q76 14 92 24L84 16Q74 10 64 6Q54 10 44 16Z', roof[0]), rect(40, 16, 48, 6, 3, roof[1]),
            circle(42, 14, 3.5, '#ffc83a'), circle(86, 14, 3.5, '#ffc83a')]
    return out


def castle():
    c = ('#c9cfd8', '#959eac')
    out = []
    for x in (6, 94):
        out += [path(f'M{x - 2} 40L{x + 14} 6L{x + 30} 40Z', '#c72a43'), path(f'M{x} 40L{x + 14} 10L{x + 26} 40Z', '#f2445f')]
        out += sr(x, 38, 28, 82, 4, c)
        out += [rect(x + 9, 54, 9, 14, 4.5, '#3a4252')]
    out += [rect(18, 2, 2.5, 10, 1, '#636d7c'), path('M20 2H30L27 5L30 8H20Z', '#4f8df5'),
            rect(106, 2, 2.5, 10, 1, '#636d7c'), path('M108 2H118L115 5L118 8H108Z', '#4f8df5')]
    out += sr(32, 52, 64, 68, 3, c)
    for x in range(32, 96, 13):
        out += [rect(x, 44, 9, 10, 2, c[1]), rect(x, 44, 8, 9, 2, c[0])]
    out += [path('M50 120V96C50 88 56 82 64 82C72 82 78 88 78 96V120Z', '#6a3d1c'), rect(52, 88, 24, 2.5, 1, '#3a2510', .6),
            rect(52, 96, 24, 2.5, 1, '#3a2510', .6), rect(56, 62, 16, 12, 6, '#3a4252')]
    return out


def wedding():
    c = PAPER
    out = [heart(64, 12, 11, '#f2445f'), rect(62, 18, 4, 12, 2, '#d4901c')]
    out += srpoly([(42, 46), (64, 24), (86, 46)], 4, ('#ff8ab8', '#e0558c'))
    out += sr(46, 44, 36, 30, 3, c) + [circle(64, 56, 7, '#ffd23f')]
    out += srpoly([(8, 78), (40, 50), (88, 50), (120, 78)], 4, ('#ff8ab8', '#e0558c'))
    out += sr(16, 76, 96, 44, 4, c)
    out += [path('M52 120V100C52 93 57 88 64 88C71 88 76 93 76 100V120Z', '#c9861a'), rect(63, 90, 2, 30, 0, '#a8691a')]
    out += window(24, 86, 16, 18, 8, ('#ffd0e4', '#f4a8c8')) + window(88, 86, 16, 18, 8, ('#ffd0e4', '#f4a8c8'))
    return out


def tokyo_tower():
    red, white = ('#f2445f', '#c72a43'), '#ffffff'
    out = [rect(62, 2, 4, 16, 2, '#c72a43')]
    legs = 'M56 18H72L82 60L104 122H90L76 96H52L38 122H24L46 60Z'
    out += sp(legs, red)
    out += [path('M52 52H76L78 60H50Z', white), path('M44 86H84L88 96H40Z', white), path('M58 26H70L71 32H57Z', white)]
    out += [rect(46, 62, 36, 10, 4, '#636d7c'), rect(48, 64, 32, 4, 2, '#8fd0f5'), rect(54, 36, 20, 8, 3, '#636d7c'), rect(56, 38, 16, 3, 1.5, '#8fd0f5')]
    for y in range(76, 96, 6):
        out.append(rect(54 - (y - 76) * .15, y, 20 + (y - 76) * .3, 1.5, .5, '#c72a43'))
    return out


def liberty():
    g1 = ('#5fc0a0', '#3d9a7d')
    out = sr(36, 104, 56, 20, 3, ('#c9b89a', '#a08c6c'))
    out += [bar(78, 46, 94, 14, 9, g1[1]), bar(77, 44, 93, 12, 8, g1[0]), rect(86, 4, 16, 9, 3, '#3d9a7d'),
            path('M94 6C86 2 88 -8 93 -6C96 -10 103 -4 99 4Z', '#ffc83a'), path('M94 5C91 2 92 -3 94 -2C96 -4 99 0 97 4Z', '#ffe27a')]
    robe = 'M48 104C46 84 48 60 52 44C56 38 72 38 76 44C82 60 84 84 82 104Z'
    out += sp(robe, g1) + [path('M54 50C62 60 64 80 62 104H56C56 82 54 62 54 50Z', '#3d9a7d', .5)]
    out += [rect(40, 58, 16, 22, 3, g1[1], rotate=(-12, 48, 69)), rect(40, 58, 14, 20, 3, '#7fd8ba', rotate=(-12, 48, 69))]
    for a in (-160, -125, -90, -55, -20):
        p0, p1 = polar(64, 28, 10, a), polar(64, 28, 21, a)
        out.append(bar(p0[0], p0[1], p1[0], p1[1], 4.5, g1[0]))
    out += [circle(65, 31, 11, g1[1]), circle(63.5, 29.5, 10, g1[0]), rect(53, 22, 21, 5, 2.5, '#3d9a7d'),
            ellipse(59.5, 31, 2, 2.5, '#2f7a62'), ellipse(67.5, 31, 2, 2.5, '#2f7a62')]
    return [g(out, 'translate(64 68) scale(.9) translate(-64 -64)')]


def church():
    c = PAPER
    out = [rect(80, 4, 5, 22, 2, '#d4901c'), rect(74, 10, 17, 5, 2, '#d4901c')]
    out += srpoly([(68, 48), (82, 18), (96, 48)], 3, ('#4f6a8f', '#33496a'))
    out += sr(70, 46, 24, 74, 3, c) + [path('M76 70V62C76 58 79 56 82 56C85 56 88 58 88 62V70Z', '#3a4252')]
    out += srpoly([(4, 74), (38, 40), (72, 74)], 4, ('#4f6a8f', '#33496a'))
    out += sr(10, 72, 60, 48, 3, c)
    out += [path('M30 120V102C30 96 34 92 40 92C46 92 50 96 50 102V120Z', '#8c5326'), circle(40, 82, 6, '#8fd0f5')]
    out += window(16, 92, 8, 14, 4) + window(56, 92, 8, 14, 4)
    return out


def mosque():
    dome = ('#3dbb9a', '#26907a')
    out = []
    for x in (10, 106):
        out += [rect(x, 30, 12, 90, 4, '#d1b98e'), rect(x, 30, 10, 88, 4, '#fff1dc'), path(f'M{x - 1} 32L{x + 6} 14L{x + 13} 32Z', dome[0]),
                rect(x - 2, 52, 16, 5, 2, '#d1b98e')]
    out += [path('M64 2L66 8H62Z', '#ffc83a'), rect(62.5, 6, 3, 14, 1.5, '#ffc83a'),
            path(crescent_path(64, 4, 5, -2, -2.5, 4.4), '#ffc83a')]
    out += [path('M30 64C30 40 46 30 64 18C82 30 98 40 98 64Z', dome[1], transform=SH), path('M30 64C30 40 46 30 64 18C82 30 98 40 98 64Z', dome[0]),
            gloss(48, 42, 6, 12, 30, .4)]
    out += sr(24, 62, 80, 58, 3, ('#fff1dc', '#e6cba6'))
    out += [path('M54 120V96C54 88 58 84 64 82C70 84 74 88 74 96V120Z', '#26907a')]
    for x in (32, 84):
        out.append(path(f'M{x} 96V84C{x} 80 {x + 3} 78 {x + 6} 76C{x + 9} 78 {x + 12} 80 {x + 12} 84V96Z', '#3a4252'))
    return out


def hindu_temple():
    c = ('#ff9a4a', '#d4702a')
    out = [rect(62, 2, 3, 18, 1.5, '#8c5326'), path('M65 3L80 8L65 13Z', '#f2445f')]
    out += [circle(64, 22, 5, '#ffc83a')]
    tower = 'M64 24C72 30 78 40 82 52C86 64 90 76 94 88H34C38 76 42 64 46 52C50 40 56 30 64 24Z'
    out += sp(tower, c)
    for y in (40, 54, 68, 80):
        hw = (y - 24) * .5 + 2
        out.append(rect(64 - hw, y, hw * 2, 4, 2, c[1]))
    out += sr(14, 86, 100, 34, 3, ('#ffcf8a', '#e0a04a'))
    for x in (20, 40, 80, 100):
        out.append(rect(x, 94, 7, 26, 2, '#e0a04a'))
    out += [path('M52 120V104C52 97 57 92 64 92C71 92 76 97 76 104V120Z', '#8c3a2a')]
    out += [rect(10, 82, 108, 6, 3, '#d4702a')]
    return out


def synagogue():
    c = ('#cfe0f5', '#9fb6d6')
    out = [path('M18 56C18 30 40 16 64 16C88 16 110 30 110 56Z', '#4f6a8f', transform=SH), path('M18 56C18 30 40 16 64 16C88 16 110 30 110 56Z', '#5f84b8')]
    out += sr(14, 54, 100, 66, 4, ('#fff1dc', '#e6cba6'))
    out += [circle(64, 38, 15, WHITE)]
    t1 = [polar(64, 38, 12, -90 + i * 120) for i in range(3)]
    t2 = [polar(64, 38, 12, 90 + i * 120) for i in range(3)]
    out += [poly(t1, '#2f67cf'), poly(t2, '#2f67cf'), poly([polar(64, 38, 5.5, -90 + i * 60) for i in range(6)], WHITE)]
    out += [path('M52 120V94C52 87 57 82 64 82C71 82 76 87 76 94V120Z', '#8c5326')]
    for x in (24, 92):
        out += window(x, 70, 12, 22, 6)
    return out


def torii():
    red = ('#f2445f', '#c72a43')
    out = [rect(28, 34, 12, 88, 4, red[1]), rect(28, 34, 10, 86, 4, red[0]), rect(88, 34, 12, 88, 4, red[1]), rect(88, 34, 10, 86, 4, red[0]),
           rect(24, 112, 20, 10, 3, '#2b2f3a'), rect(84, 112, 20, 10, 3, '#2b2f3a')]
    out += sr(14, 42, 100, 10, 4, red)
    out += [path('M2 14Q64 28 126 14L122 26Q64 36 6 26Z', '#2b2f3a'), path('M8 24Q64 34 120 24L118 32Q64 40 10 32Z', red[0]),
            rect(58, 30, 12, 14, 2, red[1])]
    return out


def kaaba():
    out = [path('M14 40L64 22L114 40V104L64 122L14 104Z', '#16191f')]
    out += [path('M14 40L64 56V122L14 104Z', '#2b2f3a'), path('M64 56L114 40V104L64 122Z', '#1f232b'), path('M14 40L64 22L114 40L64 56Z', '#3a3f4c')]
    out += [path('M14 52L64 68V76L14 60Z', '#ffc83a'), path('M64 68L114 52V60L64 76Z', '#d4a020')]
    out += [path('M78 82L94 77V104L78 109Z', '#ffc83a'), path('M80 85L92 81V102L80 106Z', '#d4a020')]
    return out


def fountain():
    water = ('#7fd0f7', '#4fb3f0')
    out = []
    out += [band(42, 44, 22, 6, 200, 360, water[0]), band(86, 44, 22, 6, 180, 340, water[0]), rect(61, 12, 6, 36, 3, water[0]),
            circle(64, 12, 5, water[0])]
    out += [band(30, 82, 20, 5, 200, 330, water[1]), band(98, 82, 20, 5, 210, 340, water[1])]
    out += sr(52, 46, 24, 10, 4, STONE) + [rect(58, 54, 12, 24, 3, '#8e8580')]
    out += [path('M30 76H98L92 84H36Z', '#8e8580'), rect(26, 72, 76, 6, 3, '#bcb5b0')]
    out += sr(10, 96, 108, 26, 8, STONE) + [rect(16, 98, 96, 8, 4, water[0]), rect(24, 99, 20, 3, 1.5, WHITE, .6)]
    return out


def tent():
    c = ('#ff9a2e', '#df7316')
    out = [bar(64, 14, 64, 4, 3, '#6a4632'), path('M66 6L80 10L66 14Z', '#f2445f')]
    out += srpoly([(6, 114), (64, 14), (122, 114)], 5, c)
    out += [path('M64 14L84 114H44Z', '#c25e10'), path('M64 40L76 112H52Z', '#3a2a20'), path('M64 40L52 112H62Z', '#df7316')]
    out += [bar(6, 114, 2, 122, 3, '#6a4632'), bar(122, 114, 126, 122, 3, '#6a4632'), gloss(40, 66, 4, 18, 30, .35)]
    return out


def stadium():
    out = [ellipse(66, 76, 60, 34, '#5f6978'), ellipse(63, 72, 60, 34, '#8792a2'), ellipse(63, 72, 52, 27, '#c9d2de')]
    for i in range(1, 3):
        out.append(ering(63, 72, 52 - i * 8, 27 - i * 4, 51 - i * 8, 26 - i * 4, '#a4b0bf'))
    out += [ellipse(63, 74, 30, 13, '#4fae4a'), ellipse(63, 74, 30, 13, '#5ccb6a'), rect(62, 61, 2, 26, 1, WHITE, .8),
            ering(63, 74, 6, 4, 4.5, 2.8, WHITE, .8)]
    for x in (14, 112):
        out += [rect(x - 1.5, 10, 3, 46, 1.5, '#636d7c'), rect(x - 8, 6, 16, 9, 3, '#3a4252'), rect(x - 6, 8, 12, 5, 2, '#fff3a8')]
    out += [path('M3 74V88C3 104 30 112 63 112C96 112 123 104 123 88V74C123 92 96 106 63 106C30 106 3 92 3 74Z', '#636d7c')]
    for x, c in ((40, '#f2445f'), (63, '#ffc83a'), (86, '#4f8df5')):
        out += [rect(x - 1, 26, 2, 16, 1, '#636d7c'), path(f'M{x + 1} 26H{x + 12}L{x + 9} 30L{x + 12} 34H{x + 1}Z', c)]
    return out


def hot_springs():
    red = ('#f2445f', '#c72a43')
    basin = ('M10 82C10 70 30 64 40 66V76C26 76 20 80 20 84C20 94 40 102 64 102C88 102 108 94 108 84C108 80 102 76 88 76V66'
             'C98 64 118 70 118 82C118 102 94 114 64 114C34 114 10 102 10 82Z')
    out = sp(basin, red)
    for x in (42, 64, 86):
        n = 28
        left, right = [], []
        for i in range(n + 1):
            y = 86 - i * 70 / n
            dx = 6 * math.sin(i / n * 2.6 * math.pi)
            left.append((x + dx - 4.5, y))
            right.append((x + dx + 4.5, y))
        d = 'M' + 'L'.join(f'{num(a)} {num(b)}' for a, b in left) + 'L' + 'L'.join(f'{num(a)} {num(b)}' for a, b in reversed(right)) + 'Z'
        top, bot = left[-1], left[0]
        out += [path(d, red[1], transform='translate(2 2)'), path(d, red[0]), circle(top[0] + 4.5, top[1], 4.5, red[0]),
                circle(bot[0] + 4.5, bot[1], 4.5, red[0])]
    return out


def carousel_horse():
    gold = ('#ffc83a', '#d4901c')
    horse = ('#fbf3ea', '#cfb79a')
    mane = '#9a72ee'
    out = [rect(60, 2, 8, 124, 4, gold[1]), rect(60, 2, 6, 124, 3, gold[0])]
    out += [path('M30 54C16 52 8 64 10 82C16 74 22 70 32 66Z', mane)]                       # tail
    legs = [((84, 72), (100, 82), (96, 98)), ((74, 76), (80, 102), None), ((40, 74), (28, 92), (34, 104)), ((50, 76), (48, 106), None)]
    for a, b, c in legs:
        out.append(bar(a[0], a[1], b[0], b[1], 8, horse[1]))
        if c:
            out.append(bar(b[0], b[1], c[0], c[1], 8, horse[1]))
        end = c or b
        out.append(circle(end[0], end[1] + 2, 5, '#6a4632'))
    body = 'M26 60C26 48 38 44 52 44H82C94 44 100 52 100 62C100 72 92 78 80 78H46C34 78 26 72 26 60Z'
    neck = 'M78 56L88 22C90 14 96 10 104 12C110 14 112 20 110 26L98 62Z'
    head = 'M92 14C98 8 108 10 116 18L122 28C124 34 118 38 112 34L98 28Z'
    out += sp(neck, horse) + sp(body, horse) + sp(head, horse)
    out += [path('M88 18C82 28 80 40 78 54L86 58C88 44 90 32 96 24Z', mane), path('M94 12L98 0L104 12Z', horse[1]),
            circle(106, 20, 3, INK), circle(119, 30, 1.8, '#6a4632'),
            path('M50 44H76L74 62H52Z', '#f2445f'), rect(48, 60, 30, 5, 2.5, gold[0]), circle(62, 72, 3, gold[0]),
            rect(60, 2, 6, 42, 3, gold[0]), rect(60, 78, 6, 46, 3, gold[0]), gloss(44, 50, 8, 3, -10, .6)]
    return out


def slide():
    frame = ('#4f8df5', '#2f67cf')
    out = [rect(14, 22, 7, 100, 3, frame[1]), rect(36, 22, 7, 100, 3, frame[1])]
    for y in range(36, 118, 16):
        out.append(rect(16, y, 24, 5, 2.5, frame[0]))
    out += [rect(10, 20, 40, 8, 4, frame[1]), rect(10, 20, 38, 6, 3, frame[0])]
    s = 'M44 20H56C76 20 82 50 92 80C98 98 108 106 124 106V120C100 120 88 108 80 88C70 62 66 34 52 34H44Z'
    out += sp(s, ('#ffc83a', '#e0961a'))
    out += [path('M48 24H56C70 24 76 44 82 62L78 64C72 46 68 28 56 28H48Z', WHITE, .5)]
    return out


def ferris_wheel():
    cols = ['#f2445f', '#ffc83a', '#4f8df5', '#3dbb73', '#9a72ee', '#ff9a2e', '#ff7eb0', '#2ec4b6']
    out = [bar(64, 56, 32, 122, 7, '#636d7c'), bar(64, 56, 96, 122, 7, '#636d7c'), rect(22, 116, 84, 8, 4, '#3a4252')]
    out += [ring(64, 56, 46, 41, '#8792a2'), ring(64, 56, 30, 27, '#a4b0bf')]
    for i in range(8):
        p = polar(64, 56, 44, i * 45)
        out.append(bar(64, 56, p[0], p[1], 2.5, '#a4b0bf'))
    for i in range(8):
        p = polar(64, 56, 46, i * 45 + 22.5)
        out += [rect(p[0] - 1, p[1], 2, 6, 1, '#3a4252'), rect(p[0] - 8, p[1] + 4, 16, 12, 4, cols[i]), rect(p[0] - 6, p[1] + 6, 5, 4, 1.5, WHITE, .6)]
    out += [circle(64, 56, 7, '#3a4252'), circle(63, 55, 3, '#c9d2de')]
    return out


def roller_coaster():
    out = []
    for x, y0 in ((14, 96), (30, 78), (46, 60), (94, 90), (112, 100)):
        out.append(rect(x - 2, y0, 4, 122 - y0, 2, '#8792a2'))
    out += [rect(4, 118, 120, 6, 3, '#636d7c')]
    track = 'M2 104C20 100 34 70 50 50C60 40 70 40 74 50L90 92C96 104 108 106 126 106V112C106 112 92 110 84 96L68 54C66 48 62 48 56 56C42 74 28 104 2 112Z'
    out += sp(track, ('#f2445f', '#c72a43'))
    out += [ring(84, 58, 26, 20, '#c72a43'), ring(82, 55, 25, 20, '#f2445f')]
    cart = [rect(-14, -8, 28, 14, 5, '#4f8df5'), rect(-12, -6, 10, 5, 2, WHITE, .5), circle(-8, 8, 4, '#3a4252'), circle(8, 8, 4, '#3a4252'),
            circle(-6, -12, 4.5, '#ffc83a'), circle(6, -12, 4.5, '#ffc83a')]
    out.append(g(cart, 'translate(36 66) rotate(-52)'))
    return out


def barber_pole():
    out = [rect(40, 4, 48, 12, 6, '#c9d2de'), rect(40, 4, 46, 10, 5, '#eef2f7'), circle(64, 4, 6, '#a4b0bf'),
           rect(40, 112, 48, 12, 6, '#c9d2de'), rect(40, 112, 46, 10, 5, '#eef2f7')]
    out += [rect(46, 16, 36, 96, 4, '#c9d2de'), rect(46, 16, 34, 96, 4, WHITE)]
    cols = ['#f2445f', '#4f8df5']
    for i, y in enumerate(range(24, 112, 14)):
        y1 = min(y + 8, 112)
        top = max(y - 12, 16)
        out.append(path(f'M46 {y}L80 {max(y - 14, 16)}V{max(y - 6, 16)}L46 {y1}Z', cols[i % 2]))
    out += [rect(50, 18, 6, 92, 3, WHITE, .5)]
    return out


def circus_tent():
    out = [rect(62, 2, 3, 16, 1.5, '#6a4632'), path('M65 3L80 7L65 12Z', '#ffc83a')]
    walls = 'M14 64H114V116C114 119 112 120 110 120H18C16 120 14 119 14 116Z'
    out += sp(walls, ('#ffffff', '#cdd8e4'))
    for i in range(5):
        x = 14 + i * 20
        out.append(rect(x, 64, 10, 56, 0, '#f2445f'))
    out += [path('M50 120V96C50 88 56 82 64 82C72 82 78 88 78 96V120Z', '#3a2a20'), path('M50 120V96C50 90 52 86 56 84L60 120Z', '#c72a43'),
            path('M78 120V96C78 90 76 86 72 84L68 120Z', '#c72a43')]
    roof = 'M6 70L64 16L122 70Z'
    out += [path(roof, '#c72a43', transform=SH), path(roof, '#f2445f')]
    for k in range(-2, 3):
        x0 = 64 + k * 23.2
        out.append(path(f'M64 16L{num(x0 - 5.8)} 70H{num(x0 + 5.8)}Z', WHITE))
    for i in range(6):
        x = 6 + i * 19.33
        out.append(path(f'M{num(x)} 70H{num(x + 19.33)}Q{num(x + 9.66)} 84 {num(x)} 70Z', '#ffc83a' if i % 2 == 0 else '#4f8df5'))
    return out


def drawings():
    out = {}
    out['1f30d'] = globe(EUROPE_AFRICA)
    out['1f30e'] = globe(AMERICAS)
    out['1f30f'] = globe(ASIA)
    out['1f310'] = globe_meridians()
    out['1f5fa'] = world_map()
    out['1f5fe'] = map_japan()
    out['1f9ed'] = compass()
    out['1f3d4'] = snowy_mountain()
    out['26f0'] = plain_mountain()
    out['1f6d8'] = landslide()
    out['1f30b'] = volcano()
    out['1f5fb'] = mount_fuji()
    out['1f3d5'] = camping()
    out['1f3d6'] = beach()
    out['1f3dc'] = desert()
    out['1f3dd'] = desert_island()
    out['1f3de'] = national_park()
    out['1f3df'] = stadium()
    out['1f3db'] = classical()
    out['1f3d7'] = construction_site()
    out['1f9f1'] = brick()
    out['1faa8'] = rock()
    out['1fab5'] = wood()
    out['1f6d6'] = hut()
    out['1f3d8'] = houses()
    out['1f3da'] = derelict()
    out['1f3e0'] = house()
    out['1f3e1'] = house_garden()
    out['1f3e2'] = office()
    out['1f3e3'] = jp_post()
    out['1f3e4'] = post_office()
    out['1f3e5'] = hospital()
    out['1f3e6'] = bank()
    out['1f3e8'] = hotel()
    out['1f3e9'] = love_hotel()
    out['1f3ea'] = convenience_store()
    out['1f3eb'] = school()
    out['1f3ec'] = department_store()
    out['1f3ed'] = factory()
    out['1f3ef'] = jp_castle()
    out['1f3f0'] = castle()
    out['1f492'] = wedding()
    out['1f5fc'] = tokyo_tower()
    out['1f5fd'] = liberty()
    out['26ea'] = church()
    out['1f54c'] = mosque()
    out['1f6d5'] = hindu_temple()
    out['1f54d'] = synagogue()
    out['26e9'] = torii()
    out['1f54b'] = kaaba()
    out['26f2'] = fountain()
    out['26fa'] = tent()
    out['1f301'] = foggy()
    out['1f303'] = night_stars()
    out['1f3d9'] = cityscape()
    out['1f304'] = sunrise_mountains()
    out['1f305'] = sunrise_sea()
    out['1f306'] = city_dusk()
    out['1f307'] = sunset_city()
    out['1f309'] = bridge_night()
    out['2668'] = hot_springs()
    out['1f3a0'] = carousel_horse()
    out['1f6dd'] = slide()
    out['1f3a1'] = ferris_wheel()
    out['1f3a2'] = roller_coaster()
    out['1f488'] = barber_pole()
    out['1f3aa'] = circus_tent()
    return out
