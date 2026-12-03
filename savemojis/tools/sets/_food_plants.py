"""SavEmojis Color — fruit and vegetables."""

from sets._food_kit import *  # noqa: F401,F403

APPLE_D = 'M64 40C52 30 22 30 18 62C14 94 38 122 54 120C60 119 62 116 64 116C66 116 68 119 74 120C90 122 114 94 110 62C106 30 76 30 64 40Z'


def apple(colors):
    return (P(APPLE_D, colors, 3.5) + [rect(60, 12, 7, 28, 3.5, '#6b4220', rotate=(12, 63, 26))]
            + leaf(68, 30, 36, 11, -28, LEAF) + [shine(38, 56, 8, 16, 20, .5)])


def grapes():
    out = [line(64, 34, 70, 14, 6, '#6b4220')] + leaf(70, 22, 34, 11, -20, LEAF)
    for y, xs in ((48, (34, 64, 94)), (73, (49, 79)), (98, (64,))):
        for x in xs:
            out += C(x, y, 16, ('#8b4fc9', '#5f2f96'), 3) + [ellipse(x - 6, y - 6, 4.5, 3, WHITE, .5, -35)]
    return out


def melon():
    out = [ellipse(66, 72, 52, 48, '#94b444'), ellipse(62, 68, 52, 48, '#e6f2b4')]
    for row, y in enumerate(range(26, 116, 11)):
        for x in range(14 + (row % 2) * 6, 116, 12):
            if (x - 62) ** 2 / 47 ** 2 + (y - 68) ** 2 / 43 ** 2 < 1:
                out.append(path(rounded_polygon([(x - 6, y - 4.5), (x + 4.5, y - 6), (x + 6, y + 4), (x - 4, y + 5.5)], 2.5), '#b4d062'))
    out += [rect(58, 12, 8, 14, 4, '#7a6a2a'), shine(36, 44, 9, 16, 30, .45)]
    return out


def watermelon():
    out = P('M8 44H120A56 56 0 0 1 8 44Z', ('#3f9a45', '#2a7431'), 4)
    out += [path('M15 44H113A49 49 0 0 1 15 44Z', '#eaf7c8'), path('M20 44H108A44 44 0 0 1 20 44Z', '#f24a5a')]
    out.append(rect(20, 40, 88, 6, 3, '#ff8090', .8))
    for x, y in ((40, 60), (58, 70), (76, 70), (92, 58), (66, 52), (50, 82), (80, 84), (64, 92)):
        out += [ellipse(x, y, 2.8, 4.5, '#3a2418'), circle(x - .8, y - 1.6, 1, WHITE, .6)]
    out.append(shine(26, 54, 4, 10, 40, .4))
    return out


def citrus(colors, dot):
    out = C(62, 68, 50, colors, 4)
    for x, y in ((40, 70), (52, 92), (78, 96), (90, 72), (70, 50), (46, 50), (84, 52), (64, 78)):
        out.append(circle(x, y, 1.6, dot, .5))
    out += [ellipse(64, 20, 5, 3.5, '#5a7a2a')] + leaf(64, 20, 34, 11, -30, LEAF)
    out.append(shine(40, 46, 10, 18, 35, .5))
    return out


def lemon(colors):
    d = 'M14 66C14 56 22 50 30 44C46 28 82 26 100 42C108 50 114 56 114 64C114 74 106 80 98 88C80 104 46 104 28 88C22 82 14 76 14 66Z'
    out = [g(P(d, colors, 4) + [shine(40, 52, 8, 16, 55, .5)], 'rotate(-28 64 64)')]
    out += leaf(84, 30, 30, 10, -40, LEAF)
    return out


def banana():
    d = 'M22 22C12 72 44 116 106 112C116 111 117 100 108 96C72 88 54 62 50 24C49 12 24 10 22 22Z'
    inner = 'M50 36C54 64 70 84 100 96C72 98 46 80 38 52Z'
    return (P(d, ('#ffd84d', '#e3a91c'), 4) + [path(inner, '#e3a91c', .55), rect(26, 6, 14, 18, 4, '#8a6a2a', rotate=(-6, 33, 15)),
            ellipse(110, 104, 5, 5, '#6b4a1a'), shine(28, 54, 5, 18, -6, .55)])


def pineapple():
    out = []
    for a, L in ((-50, 32), (-130, 32), (-70, 44), (-110, 44), (-90, 50)):
        out += leaf(64, 52, L, 10, a, DKGREEN, False)
    out += E(64, 86, 38, 38, ('#ffbe3a', '#df8a1a'), 0, 4)
    for row, y in enumerate(range(60, 120, 12)):
        for x in range(32 + (row % 2) * 7, 100, 14):
            if (x - 64) ** 2 / 38 ** 2 + (y - 86) ** 2 / 38 ** 2 < .78:
                out.append(path(f'M{x} {y - 4}L{x + 4} {y}L{x} {y + 4}L{x - 4} {y}Z', '#c46a12', .6))
    out.append(shine(48, 70, 6, 14, 20, .5))
    return out


def mango():
    d = 'M24 54C30 24 74 12 100 32C122 50 120 92 92 112C66 128 26 112 20 84C18 74 20 64 24 54Z'
    out = P(d, ('#ffb52e', '#e57e18'), 4)
    out += [path('M100 32C122 50 120 92 92 112C100 88 98 56 76 26C84 24 92 26 100 32Z', '#f2564a', .55)]
    out += [rect(86, 14, 7, 16, 3.5, '#6b4220', rotate=(30, 89, 22))] + leaf(90, 22, 32, 10, -150, LEAF)
    out.append(shine(42, 50, 9, 17, 30, .5))
    return out


def pear():
    d = 'M64 22C76 22 80 34 82 46C84 58 104 70 104 92C104 112 86 122 64 122C42 122 24 112 24 92C24 70 44 58 46 46C48 34 52 22 64 22Z'
    return (P(d, ('#c9da4c', '#9fb030'), 4) + [rect(61, 8, 7, 18, 3.5, '#6b4220', rotate=(10, 64, 16))]
            + leaf(66, 16, 30, 10, -20, LEAF) + [shine(46, 82, 8, 15, 20, .45), circle(58, 50, 2, '#7a8a2a', .4)])


def peach():
    d = 'M64 34C80 22 112 30 114 64C116 100 90 120 64 120C38 120 12 100 14 64C16 30 48 22 64 34Z'
    out = P(d, ('#ffa36b', '#ec7448'), 4)
    out += [path('M64 34C80 22 112 30 114 64C116 90 100 108 84 116C100 90 96 50 64 34Z', '#ff6a6a', .5),
            curve((64, 36), (60, 110), 12, 4, '#e0603a', .6)]
    out += leaf(64, 32, 34, 12, -40, LEAF) + leaf(62, 32, 28, 10, -150, DKGREEN) + [shine(36, 60, 9, 16, 25, .5)]
    return out


def cherries():
    stem = '#5f7a2a'
    out = [curve((38, 78), (74, 18), 14, 5, stem), curve((88, 84), (74, 18), -10, 5, stem)]
    out += leaf(74, 18, 30, 10, 10, LEAF)
    for x, y in ((38, 94), (88, 98)):
        out += C(x, y, 22, ('#e8303c', '#a8182a'), 3.5) + [ellipse(x - 8, y - 8, 6, 4, WHITE, .5, -35)]
    return out


def strawberry():
    d = 'M64 120C30 104 14 70 18 46C22 26 44 24 64 30C84 24 106 26 110 46C114 70 98 104 64 120Z'
    out = P(d, ('#ee3c48', '#b8222e'), 4)
    for x, y in ((40, 50), (64, 52), (88, 50), (30, 68), (52, 68), (76, 68), (98, 68), (42, 86), (64, 86), (86, 86), (54, 102), (74, 102)):
        out += [ellipse(x, y, 2.2, 3.4, '#ffe08a')]
    for a in (-160, -120, -60, -20, -90):
        out += leaf(64, 30, 24, 8, a, LEAF, False)
    out.append(shine(36, 56, 6, 12, 25, .45))
    return out


def blueberries():
    out = []
    for x, y, r in ((44, 48, 26), (88, 62, 24), (54, 94, 26)):
        out += C(x, y, r, ('#4a6fd8', '#2f4fae'), 3.5)
        out.append(path(rounded_polygon(star_points(x + 2, y - 2, 8, 3.6), 1.5), '#22357a'))
        out.append(ellipse(x - r * .45, y - r * .45, r * .2, r * .13, WHITE, .5, -35))
    return out


def kiwi():
    out = E(44, 52, 36, 32, ('#a0703a', '#7a5226'), -20, 4)
    out += C(76, 78, 40, ('#8a5f30', '#6a4520'), 3.5)
    out += [circle(76, 78, 34, '#8ccf3a'), circle(76, 78, 13, '#eef6c8')]
    for i in range(12):
        x, y = polar(76, 78, 21, i * 30)
        out.append(ellipse(x, y, 1.8, 3.4, '#2a2418', rotate=i * 30 + 90))
    out += [shine(30, 40, 8, 4, -30, .4), shine(58, 60, 9, 5, -40, .45)]
    return out


def tomato():
    out = E(62, 70, 54, 48, TOMATO, 0, 4)
    for a in (-170, -130, -90, -50, -10):
        out += leaf(62, 30, 22, 7, a, LEAF, False)
    out += [rect(59, 14, 7, 18, 3.5, '#3e8f33'), shine(36, 54, 10, 16, 35, .5)]
    return out


def olive():
    out = [curve((14, 30), (112, 22), 14, 5, '#7a5a2a')]
    out += leaf(36, 26, 34, 8, -35, ('#7aa04a', '#557a30')) + leaf(84, 18, 30, 8, -20, ('#7aa04a', '#557a30'))
    for x, y, a in ((46, 76, -20), (86, 70, 15)):
        out += [line(x - 2, 30, x, y - 22, 4, '#7a5a2a')]
        out += E(x, y, 22, 30, ('#7f9c2c', '#5a7418'), a, 3.5) + [ellipse(x - 8, y - 12, 5, 9, WHITE, .45, a + 20)]
    return out


def coconut():
    out = P('M8 58H120C120 92 96 120 64 120C32 120 8 92 8 58Z', ('#8a5530', '#62381c'), 4)
    for x, y in ((24, 80), (40, 98), (60, 108), (82, 104), (100, 86), (34, 70), (78, 80), (54, 86)):
        out.append(line(x, y, x + 6, y + 3, 3, '#5a3418', .6))
    out += [ellipse(64, 58, 56, 20, '#f8f4ea'), ellipse(64, 60, 46, 14, '#e6dcc4'), ellipse(64, 62, 40, 10, '#f0e8d6', .7)]
    out.append(shine(34, 50, 10, 3.5, -10, .6))
    return out


def avocado():
    d = 'M64 8C80 8 86 26 90 42C96 62 112 74 112 94C112 112 92 124 64 124C36 124 16 112 16 94C16 74 32 62 38 42C42 26 48 8 64 8Z'
    inner = 'M64 18C76 18 79 32 82 44C86 62 102 74 102 93C102 108 86 116 64 116C42 116 26 108 26 93C26 74 42 62 46 44C49 32 52 18 64 18Z'
    out = P(d, ('#3f7a2a', '#28561a'), 4) + [path(inner, '#d6ea7a')]
    out += C(64, 86, 20, ('#9a5a2a', '#6a3a18'), 3) + [ellipse(58, 79, 6, 4, WHITE, .45, -35), shine(42, 64, 4, 12, 20, .4)]
    return out


def eggplant():
    d = 'M86 34C108 52 104 78 86 98C66 118 34 124 20 108C8 94 22 80 40 70C56 60 60 44 68 34C72 30 80 30 86 34Z'
    out = P(d, ('#7a3fb0', '#53247e'), 4)
    out += [path('M66 30C76 22 92 22 104 30C96 32 92 38 92 46C84 40 74 36 66 30Z', '#4faa3a'),
            rect(88, 10, 8, 22, 4, '#3e8f33', rotate=(30, 92, 20)), shine(36, 92, 5, 14, 50, .45)]
    return out


def potato():
    d = 'M20 58C22 34 52 26 78 30C104 34 116 54 112 78C108 102 80 112 54 108C30 104 18 84 20 58Z'
    out = P(d, ('#c99a5a', '#a0733a'), 4)
    for x, y in ((42, 50), (78, 46), (92, 78), (58, 84), (34, 82)):
        out += [ellipse(x, y, 3.5, 2.4, '#8a5f2c', .8)]
    out.append(shine(40, 44, 10, 5, -25, .45))
    return out


def carrot():
    body = 'M36 42C48 30 66 34 78 44C88 54 92 72 84 80C66 98 36 112 18 116C14 116 12 114 12 110C16 92 28 52 36 42Z'
    out = []
    for a, L in ((-80, 34), (-50, 40), (-20, 34)):
        out += leaf(80, 46, L, 9, a, LEAF, False)
    out += P(body, ORANGE, 4)
    for x, y, a in ((40, 60, 45), (62, 72, 45), (32, 88, 45)):
        out.append(rect(x, y, 14, 3.5, 1.75, '#c85a12', .7, rotate=(a, x, y)))
    out.append(shine(40, 56, 4, 12, 40, .45))
    return out


def corn():
    parts = P('M64 6C80 6 86 30 86 62C86 94 78 116 64 116C50 116 42 94 42 62C42 30 48 6 64 6Z', YELLOW, 3)
    for y in range(18, 108, 9):
        for x in (52, 60, 68, 76):
            if abs(x - 64) < 18 - max(0, abs(y - 60) - 40) * .4:
                parts.append(ellipse(x, y, 3.2, 3.8, '#e8a81c', .55))
    parts += P('M64 116C40 104 26 80 30 46C42 62 52 80 62 116Z', LEAF, 2.5)
    parts += P('M64 116C88 104 102 80 98 46C86 62 76 80 66 116Z', GREEN, 2.5)
    parts.append(shine(56, 28, 3.5, 12, 0, .5))
    return [rot(parts, 40)]


def hot_pepper():
    d = 'M88 30C100 34 104 48 98 62C88 88 60 112 22 118C14 120 12 114 18 110C48 96 68 70 74 44C76 34 80 28 88 30Z'
    out = P(d, ('#e8302c', '#a8161a'), 4)
    out += [path('M78 34C86 24 98 24 106 32C100 34 96 38 94 42C90 38 84 36 78 34Z', '#3e9a35'),
            curve((94, 30), (110, 8), -8, 6, '#3e8f33'), shine(80, 48, 4, 13, 25, .5)]
    return out


def bell_pepper():
    d = ('M30 40C42 30 54 36 64 36C74 36 86 30 98 40C112 52 112 82 104 102C98 118 84 120 76 114C70 120 58 120 52 114'
         'C44 120 30 118 24 102C16 82 16 52 30 40Z')
    out = P(d, ('#4fb33e', '#2f8a28'), 4)
    out += [path('M52 40C58 60 58 96 54 114C62 104 64 66 60 40Z', '#2f8a28', .55),
            path('M76 40C80 66 78 100 74 114C82 104 84 66 82 40Z', '#2f8a28', .55),
            path('M50 38C56 30 72 30 78 38C70 42 58 42 50 38Z', '#2a7431'), rect(60, 12, 8, 24, 4, '#3e7a2a', rotate=(12, 64, 24)),
            shine(36, 62, 6, 16, 15, .5)]
    return out


def cucumber():
    parts = R(44, 10, 40, 108, 20, ('#3f9a45', '#287030'), 4)
    for y in range(24, 110, 14):
        parts += [circle(54, y, 2.2, '#a8e07a', .8), circle(74, y + 7, 2.2, '#a8e07a', .8)]
    parts += [ellipse(64, 108, 20, 10, '#d4f0a0'), ellipse(64, 108, 13, 6, '#eef8d0')]
    parts.append(shine(52, 34, 4, 16, 0, .45))
    return [rot(parts, 40)]


def pickle():
    d = 'M50 14C64 10 74 20 74 34C74 46 82 56 82 74C82 98 72 116 58 116C42 116 40 100 42 84C44 70 38 58 38 40C38 26 42 16 50 14Z'
    parts = P(d, ('#8ea83a', '#667e22'), 4)
    for x, y in ((50, 30), (62, 44), (52, 60), (66, 74), (54, 88), (66, 100), (46, 46), (72, 58)):
        parts += [circle(x, y, 3.2, '#667e22', .7), circle(x - .8, y - .8, 1.6, '#c8dc78', .9)]
    parts.append(shine(46, 40, 3.5, 12, 0, .5))
    return [rot(parts, 30)]


def leafy_green():
    out = []
    for a, cx in ((-24, 52), (24, 76), (0, 64)):
        d = 'M64 122C56 122 54 112 52 96C42 90 30 70 32 44C34 20 50 8 64 8C78 8 94 20 96 44C98 70 86 90 76 96C74 112 72 122 64 122Z'
        out.append(g(P(d, ('#5cbf4a', '#3a9430'), 3.5)
                     + [path('M58 120C56 100 58 70 64 30C70 70 72 100 70 120Z', '#eaf8d4'), ellipse(50, 40, 5, 12, WHITE, .4, 20)],
                     f'translate({cx - 64} 0) rotate({a} 64 120) translate(64 122) scale(.78) translate(-64 -122)'))
    return out


def broccoli():
    out = P('M50 72L56 116C58 122 70 122 72 116L78 72Z', ('#a8d870', '#7ab048'), 3)
    out += [path('M58 80L44 66L50 62L62 76Z', '#a8d870'), path('M70 80L84 66L78 62L66 76Z', '#a8d870')]
    for x, y, r in ((40, 56, 22), (88, 56, 22), (64, 38, 26), (64, 66, 18), (28, 34, 14), (100, 34, 14)):
        out += C(x, y, r, ('#3f9a45', '#2a7431'), 3)
    for x, y in ((56, 26), (76, 30), (34, 48), (92, 46), (62, 50)):
        out.append(circle(x, y, 4, '#6cc24a', .7))
    out.append(shine(48, 24, 8, 4, -30, .45))
    return out


def garlic():
    d = 'M64 10C70 22 78 30 92 40C110 52 116 72 108 92C100 110 84 116 64 116C44 116 28 110 20 92C12 72 18 52 36 40C50 30 58 22 64 10Z'
    out = P(d, ('#f6f0e6', '#d8ccb8'), 4, '#e2d8c6')
    out += [curve((64, 20), (52, 114), 18, 3.5, '#d8ccb8', .8), curve((64, 20), (76, 114), -18, 3.5, '#d8ccb8', .8),
            path('M64 10C67 16 70 20 72 24C68 26 60 26 56 24C58 20 61 16 64 10Z', '#c8b8a0')]
    for x in (52, 60, 68, 76):
        out.append(line(x, 116, x + (x - 64) * .3, 124, 3, '#c8b090'))
    out.append(shine(36, 64, 7, 18, 20, .6))
    return out


def onion():
    d = 'M64 8C66 22 74 30 90 38C110 50 118 70 112 90C104 112 86 120 64 120C42 120 24 112 16 90C10 70 18 50 38 38C54 30 62 22 64 8Z'
    out = P(d, ('#d98a3a', '#b0602a'), 4)
    out += [curve((62, 24), (44, 116), 22, 3, '#ffd09a', .6), curve((66, 24), (84, 116), -22, 3, '#ffd09a', .6),
            curve((64, 24), (64, 118), 0, 3, '#ffd09a', .5)]
    for x in (54, 64, 74):
        out.append(line(x, 118, x + (x - 64) * .4, 126, 3, '#a8784a'))
    out.append(shine(36, 64, 7, 18, 20, .5))
    return out


def peanut(cx, cy, a):
    d = 'M0 -40C14 -40 20 -30 18 -18C16 -8 12 -4 14 6C18 20 20 40 0 42C-20 40 -18 20 -14 6C-12 -4 -16 -8 -18 -18C-20 -30 -14 -40 0 -40Z'
    parts = P(d, ('#e0b070', '#b8844a'), 3)
    for x, y in ((-6, -28), (6, -20), (-6, -10), (6, 8), (-6, 18), (6, 28), (-4, 34)):
        parts.append(circle(x, y, 2, '#b8844a', .6))
    parts.append(ellipse(-8, -26, 3.5, 7, WHITE, .4, 10))
    return g(parts, f'translate({cx} {cy}) rotate({a})')


def bean(cx, cy, a, s=1):
    d = 'M-30 -4C-30 -18 -16 -22 -4 -16C2 -13 6 -13 12 -16C24 -22 34 -14 32 0C30 16 14 22 0 22C-18 22 -30 12 -30 -4Z'
    parts = P(d, ('#c0473a', '#8a2a22'), 3) + [ellipse(-14, -6, 8, 3.5, WHITE, .45, -20), ellipse(2, -10, 4, 1.8, '#f0e0c0', .9)]
    return g(parts, f'translate({cx} {cy}) rotate({a}) scale({s})')


def chestnut():
    d = 'M64 10C74 10 86 20 98 36C110 52 116 70 112 90C108 108 88 118 64 118C40 118 20 108 16 90C12 70 18 52 30 36C42 20 54 10 64 10Z'
    out = P(d, ('#8a4a24', '#5f2f14'), 4)
    out += [path('M18 84C30 76 98 76 110 84C112 100 96 116 64 116C34 116 16 102 18 84Z', '#d8b07a'),
            path('M60 10C62 4 68 4 68 10L66 16Z', '#5f2f14'), shine(40, 44, 8, 16, 30, .5)]
    for x, y in ((40, 96), (56, 102), (74, 100), (90, 94)):
        out.append(circle(x, y, 1.8, '#a07a4a'))
    return out


def ginger():
    d = ('M14 74C10 60 22 50 34 54C38 40 52 34 62 42C68 28 86 26 92 40C104 36 118 46 112 62C108 74 96 74 92 82C90 98 76 106 64 100'
         'C54 112 36 112 32 98C20 98 16 86 14 74Z')
    out = P(d, ('#e4b46a', '#bf8a40'), 4)
    for x, y, w in ((36, 72, 12), (60, 60, 14), (82, 54, 10), (52, 90, 12), (78, 80, 10)):
        out.append(rect(x, y, w, 3, 1.5, '#b07a34', .7, rotate=(-20, x, y)))
    out.append(shine(30, 62, 6, 3, -30, .5))
    return out


def pea_pod():
    parts = P('M8 70C30 40 90 36 120 52C104 82 40 98 8 70Z', ('#5cbf4a', '#3a9430'), 4)
    parts += [path('M18 66C40 54 86 50 108 56C92 74 46 84 18 66Z', '#a8e07a')]
    for x, y in ((38, 66), (62, 62), (86, 60)):
        parts += C(x, y, 11, ('#6cc24a', '#3e8f33'), 2) + [circle(x - 4, y - 4, 3, WHITE, .5)]
    parts += [path('M8 70C30 74 80 70 120 52C100 92 30 100 8 70Z', '#4faa3e'), curve((104, 46), (122, 30), -6, 5, '#3e8f33')]
    return [rot(parts, -15)]


def mushroom():
    out = P('M50 66H78L82 112C82 120 46 120 46 112Z', ('#f4e6cc', '#d4bd98'), 3)
    out += P('M10 72C10 34 36 12 64 12C92 12 118 34 118 72C118 80 10 80 10 72Z', ('#a8683a', '#7a4422'), 4)
    out += [path('M18 74C40 82 88 82 110 74C100 84 28 84 18 74Z', '#e6d0a8'), shine(38, 34, 12, 7, -35, .45),
            circle(84, 34, 4, '#d8a878', .6), circle(96, 52, 3, '#d8a878', .6)]
    return out


def root_vegetable():
    out = []
    for a, L in ((-115, 40), (-90, 46), (-65, 40)):
        out += leaf(64, 44, L, 10, a, ('#5cbf4a', '#3a9430'))
    out += P('M64 40C92 40 108 58 106 80C104 98 86 108 70 116C66 122 62 122 58 116C42 108 24 98 22 80C20 58 36 40 64 40Z',
             MAGENTA, 4)
    out += [line(64, 116, 66, 126, 4, '#a8205a'), rect(40, 76, 14, 3, 1.5, '#8a1a48', .6), rect(70, 92, 12, 3, 1.5, '#8a1a48', .6), shine(40, 62, 7, 13, 30, .5)]
    return out


def drawings():
    out = {
        '1f34e': apple(RED), '1f34f': apple(('#8ccf3a', '#5ea322')),
        '1f347': grapes(), '1f348': melon(), '1f349': watermelon(),
        '1f34a': citrus(('#ff9a2e', '#e0701a'), '#c85a12'),
        '1f34b': lemon(LEMON), '1f34b-200d-1f7e9': lemon(('#8ad040', '#5aa324')),
        '1f34c': banana(), '1f34d': pineapple(), '1f96d': mango(), '1f350': pear(), '1f351': peach(),
        '1f352': cherries(), '1f353': strawberry(), '1fad0': blueberries(), '1f95d': kiwi(), '1f345': tomato(),
        '1fad2': olive(), '1f965': coconut(),
        '1f951': avocado(), '1f346': eggplant(), '1f954': potato(), '1f955': carrot(), '1f33d': corn(),
        '1f336': hot_pepper(), '1fad1': bell_pepper(), '1f952': cucumber(), '1fadd': pickle(), '1f96c': leafy_green(),
        '1f966': broccoli(), '1f9c4': garlic(), '1f9c5': onion(),
        '1f95c': [peanut(44, 64, -25), peanut(84, 66, 20)],
        '1fad8': [bean(40, 44, -20, .9), bean(86, 56, 25, .9), bean(54, 92, 5, 1)],
        '1f330': chestnut(), '1fada': ginger(), '1fadb': pea_pod(), '1f344-200d-1f7eb': mushroom(), '1fadc': root_vegetable(),
    }
    return out
