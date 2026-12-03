"""SavEmojis Color — prepared food and asian food."""

from sets._food_kit import *  # noqa: F401,F403

SESAME = '#fff4d6'
NORI = ('#2f4a3a', '#1c3026')
RICE = ('#ffffff', '#dfe4ec')
SAUCE = ('#d8452e', '#a82a1a')


def bowl(y, colors=('#f2f4f8', '#c8d0dc'), inside='#c8d0dc', food=(), deco=None):
    """A round bowl seen from the side; `food` is drawn between its inside and its front."""
    out = [ellipse(64, y, 54, 11, inside)] + list(food)
    front = f'M10 {y}A54 11 0 0 0 118 {y}C118 {y + 40} 96 {y + 60} 64 {y + 60}C32 {y + 60} 10 {y + 40} 10 {y}Z'
    out += P(front, colors, 3.5)
    out.append(rect(44, y + 56, 40, 8, 4, colors[1]))
    if deco:
        out += deco
    out.append(shine(28, y + 22, 5, 12, 30, .5))
    return out


def plate(cx=64, cy=86, rx=58, ry=22, colors=SNOW, inner='#eef1f6'):
    return E(cx, cy, rx, ry, colors, 0, 3, RIM) + [ellipse(cx, cy - 1, rx * .72, ry * .62, inner)]


# ---------------------------------------------------------------- bread & co.

def bread():
    d = 'M14 66C8 42 30 26 64 26C98 26 120 42 114 66C112 72 108 74 106 76V106C106 112 102 116 96 116H32C26 116 22 112 22 106V76C20 74 16 72 14 66Z'
    out = P(d, CRUST, 4)
    out += [path('M30 76H98V104C98 108 96 110 92 110H36C32 110 30 108 30 104Z', '#ffe2a8')]
    for x in (42, 64, 86):
        out.append(rect(x - 3, 36, 6, 22, 3, '#ffd28a', .8, rotate=(20, x, 46)))
    out.append(shine(28, 46, 6, 12, 40, .4))
    return out


def croissant():
    out = []
    segs = ((22, 84, 12, 18, 60), (38, 64, 16, 24, 40), (64, 54, 20, 30, 0), (90, 64, 16, 24, -40), (106, 84, 12, 18, -60))
    for i in (0, 4, 1, 3, 2):
        x, y, rx, ry, a = segs[i]
        out += E(x, y, ry, rx, CRUST, a + 90, 3)
        out.append(ellipse(x - 2, y - rx * .45, ry * .55, rx * .25, WHITE, .35, a + 90 - 10))
    return out


def baguette():
    parts = R(50, 4, 28, 120, 14, CRUST, 4)
    for y in (22, 46, 70, 94):
        parts.append(rect(56, y, 16, 6, 3, '#ffd690', rotate=(-30, 64, y + 3)))
    parts.append(shine(56, 30, 3, 12, 0, .4))
    return [rot(parts, 45)]


def flatbread():
    out = E(64, 70, 56, 40, ('#f2d08a', '#cfa35a'), -10, 4)
    for x, y, r in ((40, 56, 6), (74, 48, 5), (88, 76, 7), (54, 86, 5), (66, 66, 4), (30, 78, 4)):
        out.append(ellipse(x, y, r, r * .7, '#b8742e', .75))
    out.append(shine(36, 46, 12, 5, -25, .4))
    return out


def pretzel():
    c = '#b8642a'
    sh = '#86421a'
    out = []
    for col, dx in ((sh, 3), (c, 0)):
        out += [band(42 + dx, 54 + dx, 25, 15, 0, 359.5, col), band(86 + dx, 54 + dx, 25, 15, 0, 359.5, col),
                curve((22 + dx, 66 + dx), (106 + dx, 66 + dx), -40, 15, col)]
    for x, y in ((30, 40), (52, 32), (78, 34), (98, 40), (36, 92), (64, 102), (92, 92), (22, 74), (104, 72)):
        out.append(rect(x, y, 4, 4, 1, SESAME, rotate=(30, x + 2, y + 2)))
    out.append(shine(30, 38, 5, 3, -30, .5))
    return out


def bagel():
    out = [ellipse(67, 77, 54, 40, '#a8622a'), ellipse(64, 72, 54, 40, '#d8954a'), ellipse(64, 64, 50, 32, '#e8ae62')]
    out += [ellipse(64, 66, 16, 10, '#a8622a'), ellipse(64, 68, 14, 7, '#fff8ec', 1)]
    out[-1] = ellipse(64, 68, 13, 6.5, '#7a4420')
    for x, y, a in ((34, 56, 30), (48, 44, -20), (80, 44, 20), (96, 58, -30), (92, 80, 10), (36, 80, -10), (64, 88, 0), (62, 46, 80)):
        out.append(ellipse(x, y, 3, 1.6, SESAME, rotate=a))
    out.append(shine(36, 52, 10, 5, -25, .45))
    return out


def pancakes():
    out = plate(64, 104, 58, 16)
    for i, y in enumerate((92, 78, 64, 50)):
        out += [ellipse(66, y + 6, 46, 13, '#b8742e'), ellipse(64, y + 2, 46, 13, '#e8a552'), ellipse(64, y - 1, 44, 11, '#f6c674')]
    out += [path('M28 46C40 36 88 36 100 46C100 54 96 58 94 66C92 70 88 70 88 64C86 56 70 58 60 58C50 58 40 58 36 66C34 70 30 70 30 64C30 56 28 52 28 46Z',
                 '#c8601a', .9)]
    out += R(54, 34, 22, 12, 3, ('#ffe27a', '#e8b83a'), 2) + [shine(36, 46, 8, 3, -10, .5)]
    return out


def waffle():
    parts = R(16, 16, 96, 96, 20, CRUST, 4)
    parts.append(rect(22, 22, 84, 84, 16, '#f2bd68'))
    for i in range(4):
        for j in range(4):
            parts.append(rect(27 + i * 19.5, 27 + j * 19.5, 14, 14, 3.5, '#c97e30'))
    parts.append(shine(30, 30, 9, 4, -35, .5))
    return [rot(parts, -12)]


def cheese():
    out = P('M12 64L92 24L116 60V102C116 108 112 112 106 112H22C16 112 12 108 12 102Z', ('#ffcf3a', '#e0a01a'), 4)
    out += [path('M12 64L92 24L116 60Z', '#ffe07a')]
    for x, y, r in ((36, 84, 8), (70, 92, 6), (96, 80, 7), (54, 74, 4), (86, 100, 4), (66, 50, 5), (82, 38, 3)):
        out += [circle(x, y, r, '#e0a01a'), circle(x + r * .25, y + r * .25, r * .7, '#c8860e')]
    out.append(shine(40, 56, 10, 3, -26, .55))
    return out


def meat_on_bone():
    out = []
    for x, y in ((20, 34), (36, 22), (92, 106), (108, 94)):
        out += C(x, y, 11, SNOW, 2.5)
    out += [line(28, 28, 100, 100, 14, '#f4f6fa')]
    out += P('M30 60C26 40 44 26 64 28C88 30 104 48 100 72C98 92 82 104 62 100C40 96 34 80 30 60Z', ('#b85a2a', '#86361a'), 4)
    out += [path('M44 52C50 40 70 38 80 46', '#e88a4a', .0)]
    out[-1] = curve((42, 54), (82, 44), 10, 5, '#e8884a', .8)
    out.append(shine(46, 50, 8, 5, -35, .45))
    return out


def poultry_leg():
    out = C(28, 104, 10, SNOW, 2.5) + C(16, 94, 10, SNOW, 2.5) + [line(24, 100, 50, 76, 12, '#f4f6fa')]
    out += P('M44 64C40 40 58 18 84 18C106 18 118 38 112 60C106 82 84 90 66 86C56 84 48 76 44 64Z', ('#d8862e', '#a85a18'), 4)
    out += [curve((64, 34), (98, 30), 8, 5, '#f6b45a', .8), shine(68, 32, 10, 5, -30, .4)]
    return out


def cut_of_meat():
    d = 'M20 54C18 30 44 16 70 22C98 28 116 44 112 70C108 96 84 112 56 108C32 104 22 80 20 54Z'
    out = P(d, ('#fff0e0', '#e0c4a8'), 4)
    out += [path('M28 56C28 36 48 26 70 30C92 34 106 48 102 68C98 88 80 100 58 98C38 96 28 78 28 56Z', '#e0485a')]
    out += [curve((40, 52), (72, 40), 6, 3, '#ff9aa6', .8), curve((50, 78), (90, 66), -6, 3, '#ff9aa6', .8),
            curve((70, 56), (86, 82), 4, 2.5, '#ff9aa6', .7)]
    out += C(82, 52, 8, ('#fff0e0', '#e0c4a8'), 1.5) + [shine(42, 40, 9, 4, -30, .45)]
    return out


def strip(y, amp, t, colors, x0=6, x1=122, n=3):
    """A wavy strip from x0 to x1 (bacon, ribbons, lettuce)."""
    w = (x1 - x0) / n
    top = f'M{x0} {y}' + ''.join(f'Q{num(x0 + w * (i + .5))} {num(y + (amp if i % 2 else -amp))} {num(x0 + w * (i + 1))} {y}' for i in range(n))
    bot = ''.join(f'Q{num(x1 - w * (i + .5))} {num(y + t + (amp if (n - 1 - i) % 2 else -amp))} {num(x1 - w * (i + 1))} {y + t}' for i in range(n))
    return P(top + f'L{x1} {y + t}' + bot + 'Z', colors, 3)


def bacon():
    out = []
    for y in (26, 66):
        out += strip(y, 12, 34, ('#c8402e', '#8a2418'))
        out += strip(y + 9, 12, 7, ('#ffd8c0', '#ffd8c0'))[1:]
        out += strip(y + 22, 12, 5, ('#ff8a70', '#ff8a70'))[1:]
    out.append(shine(26, 36, 8, 3, -30, .4))
    return out


def hamburger():
    out = P('M12 96H116C116 108 108 116 98 116H30C20 116 12 108 12 96Z', BREAD, 3)
    out += P('M10 76H118C122 76 122 92 116 92H12C6 92 6 76 10 76Z', ('#7a3a1c', '#55240e'), 3)
    out += [path('M18 74L110 74L112 82L94 96L86 80L74 80Z', '#ffcf3a')]
    out += strip(66, 4, 10, ('#5cc24a', '#3a9430'), 10, 118, 6)
    out += P('M12 64C12 30 36 14 64 14C92 14 116 30 116 64C116 70 112 72 106 72H22C16 72 12 70 12 64Z', BREAD, 3.5)
    for x, y, a in ((40, 36, -30), (58, 28, 10), (78, 32, -10), (94, 44, 30), (66, 46, 0), (48, 52, 20), (84, 56, -20)):
        out.append(ellipse(x, y, 3.5, 2, SESAME, rotate=a))
    out.append(shine(32, 36, 10, 5, -35, .45))
    return out


def fries():
    out = []
    for x, a in ((40, -14), (52, -6), (64, 0), (76, 6), (88, 14), (46, -10), (70, 4), (82, 10), (58, -3)):
        out += R(x - 5, 14 + abs(a), 10, 70, 3, ('#ffd24d', '#e8a81c'), 2, rotate=(a, x, 80))
    out += P('M18 56H110L98 116C97 120 94 122 90 122H38C34 122 31 120 30 116Z', ('#e8403c', '#b8232b'), 3.5)
    out += [path('M18 56H110L108 66C90 76 38 76 20 66Z', '#ff6a5a'), path('M46 84C52 96 76 96 82 84C80 106 48 106 46 84Z', '#ffd24d'),
            shine(30, 76, 4, 14, 15, .45)]
    return out


def hot_dog():
    parts = R(8, 50, 112, 44, 22, BREAD, 3)
    parts += R(4, 52, 120, 22, 11, ('#c8502e', '#8a2a18'), 2.5)
    for i in range(6):
        x = 18 + i * 17
        parts.append(line(x, 58, x + 8, 66, 4.5, '#ffd31a'))
        if i < 5:
            parts.append(line(x + 8, 66, x + 17, 58, 4.5, '#ffd31a'))
    parts += [path('M10 76C10 92 30 98 64 98C98 98 118 92 118 76C118 84 100 88 64 88C28 88 10 84 10 76Z', '#f6d080'),
              shine(24, 56, 7, 3, -10, .4)]
    return [rot(parts, -30)]


def sandwich():
    out = P('M14 106L64 24L114 106Z', ('#f0c070', '#c88a3a'), 3.5)
    out += [path(rounded_polygon([(26, 100), (64, 38), (102, 100)], 6), '#fff4dc')]
    out += P('M10 106H118L114 116H14Z', ('#5cc24a', '#3a9430'), 0)[1:]
    out += [path('M8 100Q20 94 30 102Q42 94 54 102Q66 94 78 102Q90 94 102 102Q112 94 120 100L118 110H10Z', '#5cc24a'),
            rect(12, 106, 104, 8, 3, '#e8403c'), rect(14, 112, 100, 8, 3, '#ffcf3a'),
            path('M12 118H116L114 124H14Z', '#f0c070'), shine(44, 58, 4, 16, 30, .45)]
    return out


def taco():
    out = []
    for x, y, c in ((22, 46, '#5cc24a'), (40, 40, '#e8403c'), (58, 36, '#5cc24a'), (76, 36, '#ffcf3a'), (94, 40, '#e8403c'),
                    (108, 48, '#5cc24a'), (32, 50, '#b85a2a'), (50, 46, '#ffcf3a'), (68, 44, '#b85a2a'), (86, 46, '#5cc24a'),
                    (102, 52, '#b85a2a')):
        out.append(circle(x, y, 11, c))
    out += P('M8 50C14 58 26 60 34 56C42 62 54 62 64 58C74 62 86 62 94 56C102 60 114 58 120 50C120 88 96 116 64 116C32 116 8 88 8 50Z',
             ('#f2c45a', '#c88e2a'), 4)
    for x, y in ((30, 78), (52, 90), (76, 92), (98, 80), (64, 72), (42, 102), (86, 104)):
        out.append(circle(x, y, 2.5, '#d8a03a'))
    out.append(shine(24, 76, 4, 13, 20, .45))
    return out


def burrito():
    parts = R(30, 8, 68, 112, 30, ('#f6dca0', '#d4b070'), 4)
    parts += [ellipse(64, 30, 26, 16, '#ffeec4'), circle(56, 28, 6, '#b85a2a'), circle(70, 26, 5, '#5cc24a'), circle(64, 34, 4, '#e8403c'),
              path('M30 70H98V96C98 112 84 120 64 120C44 120 30 112 30 96Z', '#c8d0dc'),
              path('M30 70H98L94 78L84 72L74 80L64 72L54 80L44 72L34 80Z', '#e8edf3'), shine(40, 56, 4, 12, 0, .4)]
    return [rot(parts, 40)]


def tamale():
    out = P('M64 6C82 22 102 50 104 82C106 104 88 120 64 120C40 120 22 104 24 82C26 50 46 22 64 6Z', ('#d8c070', '#a89040'), 4)
    out += [path('M64 30C78 44 88 62 88 82C88 98 78 106 64 106C50 106 40 98 40 82C40 62 50 44 64 30Z', '#ffd86a'),
            curve((64, 10), (40, 110), 18, 3, '#a89040', .7), curve((64, 10), (88, 110), -18, 3, '#a89040', .7),
            path('M52 60C58 52 70 52 76 60', '#ffd86a'), shine(50, 70, 4, 14, 15, .5)]
    return out


def stuffed_flatbread():
    out = []
    for x, y, c in ((34, 44, '#5cc24a'), (56, 34, '#e8403c'), (78, 34, '#5cc24a'), (98, 44, '#b85a2a'), (46, 36, '#b85a2a'), (88, 38, '#ffcf3a')):
        out.append(circle(x, y, 13, c))
    out += P('M12 52C30 62 98 62 116 52C118 94 96 120 64 120C32 120 10 94 12 52Z', ('#f4d698', '#cfa860'), 4)
    out += [path('M12 52C30 62 98 62 116 52C110 66 18 66 12 52Z', '#e6be72')]
    for x, y in ((34, 84), (56, 100), (82, 94), (98, 76), (64, 78)):
        out.append(ellipse(x, y, 4, 3, '#c08840', .7))
    out.append(shine(28, 76, 4, 12, 20, .45))
    return out


def falafel():
    out = plate(64, 98, 58, 18)
    for x, y in ((38, 74), (90, 74), (64, 80), (52, 50), (78, 50)):
        out += C(x, y, 20, ('#9a5a24', '#6a3a14'), 3)
        for dx, dy in ((-6, -4), (5, 3), (-2, 8), (8, -6)):
            out.append(circle(x + dx, y + dy, 1.8, '#7aa040', .9))
        out.append(ellipse(x - 7, y - 8, 5, 3, WHITE, .35, -35))
    return out


def egg():
    d = 'M64 8C88 8 108 46 108 76C108 104 88 122 64 122C40 122 20 104 20 76C20 46 40 8 64 8Z'
    return P(d, ('#fbf2e2', '#dccbb0'), 4, '#e6dccb') + [shine(44, 42, 9, 18, 25, .6), circle(36, 70, 3.5, WHITE, .5)]


def fried_egg(cx, cy, s=1):
    d = 'M-30 -8C-34 -26 -14 -34 0 -28C14 -36 34 -26 32 -8C40 4 30 26 10 26C-6 34 -30 26 -30 10C-40 4 -36 -4 -30 -8Z'
    parts = [path(d, WHITE), circle(2, 0, 13, '#ffb21a'), circle(0, -2, 12, '#ffc83a'), ellipse(-5, -7, 4, 2.5, WHITE, .6, -35)]
    return g(parts, f'translate({cx} {cy}) scale({s})')


def cooking():
    out = [line(86, 86, 122, 118, 13, '#3a3f4b')]
    out += C(54, 60, 48, ('#4a505e', '#2a2e38'), 4) + [circle(54, 60, 40, '#353a46')]
    out.append(fried_egg(54, 60, 1.1))
    out.append(shine(30, 32, 10, 4, -40, .3))
    return out


def shallow_pan():
    out = [line(6, 64, 22, 64, 12, '#3a3f4b'), line(106, 64, 122, 64, 12, '#3a3f4b')]
    out += E(64, 68, 50, 34, ('#4a505e', '#2a2e38'), 0, 4) + [ellipse(64, 66, 44, 28, '#f2b42a')]
    for x, y in ((40, 58), (58, 50), (80, 54), (86, 74), (48, 78), (66, 70)):
        out.append(circle(x, y, 3.5, '#5cc24a'))
    for x, y, a in ((50, 62, 30), (76, 64, -20), (62, 82, 10)):
        out.append(band(x, y, 7, 5, 200, 470, '#ff7a4a'))
    out += [path(rounded_polygon([(84, 44), (100, 56), (88, 60)], 3), '#ffe04a'), shine(34, 52, 8, 4, -30, .35)]
    return out


def pot_of_food():
    out = steam((48, 64, 80), 4, 26)
    out += [line(4, 54, 20, 54, 10, '#4a505e'), line(108, 54, 124, 54, 10, '#4a505e')]
    out += [ellipse(64, 46, 52, 13, '#3a3f4b'), ellipse(64, 48, 48, 10, '#e8803a')]
    for x, y, c in ((40, 46, '#ffcf3a'), (58, 50, '#5cc24a'), (76, 45, '#e8403c'), (90, 50, '#ffe0a0'), (50, 44, '#b85a2a')):
        out.append(ellipse(x, y, 6, 3.5, c))
    out += P('M12 46A52 13 0 0 0 116 46V96C116 112 100 120 82 120H46C28 120 12 112 12 96Z', ('#5a6070', '#3a3f4b'), 3.5)
    out.append(shine(24, 70, 4, 16, 10, .35))
    return out


def fondue():
    out = [line(70, 70, 112, 8, 4, '#a3aebd'), rect(104, 6, 12, 8, 3, '#7a4524', rotate=(-56, 110, 10))]
    out += [ellipse(64, 52, 46, 12, '#e8b02a'), ellipse(64, 54, 40, 8, '#ffd24d')]
    out += C(70, 58, 9, BREAD, 2)
    out += P('M18 52A46 12 0 0 0 110 52C110 82 92 98 64 98C36 98 18 82 18 52Z', ('#d8452e', '#a82a1a'), 3.5)
    out += [rect(34, 98, 6, 18, 3, '#4a505e'), rect(88, 98, 6, 18, 3, '#4a505e'), rect(24, 112, 80, 8, 4, '#4a505e'),
            path('M52 116C52 108 58 102 64 100C70 102 76 108 76 116Z', '#ff9a2e'), shine(30, 66, 4, 10, 20, .45)]
    return out


def bowl_with_spoon():
    food = [ellipse(64, 50, 48, 8, '#fff8ec')] + [circle(x, 48 + (i % 2) * 2, 4.5, '#e8a552') for i, x in enumerate(range(30, 100, 10))]
    out = [line(70, 50, 108, 6, 7, '#a3aebd'), ellipse(110, 8, 9, 6, '#c8d0dc', rotate=-50)]
    return out + bowl(50, ('#4fb3f0', '#2c8fd6'), '#2c8fd6', food)


def green_salad():
    food = []
    for x, y, a in ((30, 40, -40), (50, 30, -10), (78, 30, 10), (98, 40, 40), (64, 34, 0)):
        food += leaf(x, y + 14, 26, 11, a - 90, ('#6cc24a', '#469a2e'), False)
    food += [circle(44, 44, 8, '#e8403c'), circle(84, 42, 7, '#e8403c'), circle(64, 46, 6, '#ffcf3a'),
             ellipse(100, 48, 7, 4, '#c8e8a0')]
    return bowl(52, ('#f6c050', '#d48e22'), '#d48e22', food)


def popcorn():
    out = []
    for x, y in ((34, 40), (54, 30), (76, 32), (96, 42), (44, 22), (66, 18), (86, 24), (30, 52), (100, 54), (64, 40)):
        out += [circle(x + 1.5, y + 1.5, 10, '#e8c890'), circle(x, y, 10, '#fff8e4'), circle(x + 3, y - 2, 4, '#ffe08a', .8)]
    out += P('M18 48H110L100 118C99 122 96 124 92 124H36C32 124 29 122 28 118Z', ('#f2f4f8', '#c8d0dc'), 3.5)
    for x0, x1 in ((22, 33), (48, 56), (72, 80), (96, 106)):
        out.append(path(f'M{x0} 48H{x1}L{x1 - 3 + (x1 - 64) * .1} 124H{x0 + 3 + (x0 - 64) * .1}Z', '#e8403c'))
    out.append(shine(30, 70, 4, 14, 10, .4))
    return out


def butter():
    out = E(64, 92, 58, 22, ('#4fb3f0', '#2c8fd6'), 0, 3) + [ellipse(64, 90, 46, 15, '#a8dcfa')]
    out += P('M24 80L50 96L104 78L80 64Z', ('#ffd24d', '#e8a81c'), 0)[1:]
    out += [path('M24 80V60L80 44V64Z', '#ffe27a'), path('M80 44L104 58V78L80 64Z', '#f2c23a'),
            path('M24 60L50 76L104 58L80 44Z', '#fff0a0'), path('M50 76V96L24 80V60Z', '#ffe27a'),
            path('M50 76L104 58V78L50 96Z', '#e8b42a'), shine(48, 58, 10, 3, -18, .5)]
    return out


def salt():
    out = R(36, 44, 56, 76, 16, ('#f2f4f8', '#c8d0dc'), 4)
    out += P('M36 50C36 26 46 12 64 12C82 12 92 26 92 50Z', SILVER, 3)
    for x, y in ((54, 26), (64, 22), (74, 26), (58, 36), (70, 36)):
        out.append(circle(x, y, 2.4, '#5a6070'))
    out += [rect(36, 64, 56, 28, 0, '#4fb3f0'), rect(46, 72, 36, 12, 6, WHITE, .7), shine(46, 30, 5, 9, 30, .5),
            shine(44, 100, 3, 8, 0, .5)]
    return out


def canned_food():
    out = R(22, 20, 84, 96, 10, SILVER, 4)
    out += [ellipse(64, 22, 42, 10, '#e6ebf1'), ellipse(64, 22, 34, 6, '#c8d0dc'),
            rect(22, 40, 84, 56, 0, '#e8403c'), rect(22, 40, 84, 6, 0, '#ffcf3a'), rect(22, 90, 84, 6, 0, '#ffcf3a')]
    out += C(64, 68, 14, ('#ff8a3a', '#d8601a'), 1.5) + leaf(64, 56, 14, 5, -60, LEAF, False)
    out += [shine(32, 64, 3.5, 18, 0, .45)]
    return out


# ---------------------------------------------------------------- asian food

def bento():
    out = R(10, 26, 108, 84, 12, ('#c8402e', '#8a2418'), 4)
    out += [rect(16, 32, 96, 72, 8, '#3a1a12')]
    out += [rect(20, 36, 44, 64, 6, WHITE), circle(42, 68, 7, '#e8403c')]
    out += [rect(68, 36, 40, 30, 6, '#ffd24d'), rect(68, 36, 40, 8, 4, '#ffe88a'), rect(68, 70, 40, 30, 6, '#5cc24a')]
    out += [circle(80, 84, 8, '#ff8a3a'), circle(96, 82, 7, '#ff6a8a'), circle(88, 92, 6, '#ffe8c0')]
    out.append(shine(24, 32, 10, 3, -10, .35))
    return out


def rice_cracker():
    out = E(64, 64, 52, 50, ('#c8803a', '#94541c'), 0, 4) + [ellipse(64, 63, 44, 42, '#dc9a4a')]
    out += [rect(10, 74, 108, 30, 4, NORI[0]), path('M14 74H114L116 80H12Z', '#3e6050')]
    for x, y in ((40, 42), (64, 34), (86, 46), (52, 58), (78, 60)):
        out.append(circle(x, y, 2, '#a8682a'))
    out.append(shine(40, 36, 10, 5, -35, .45))
    return out


def rice_ball():
    out = RP([(64, 12), (118, 108), (10, 108)], 22, RICE, 4, RIM)
    out += [rect(42, 76, 44, 36, 6, NORI[0]), rect(46, 76, 36, 4, 2, '#3e6050')]
    out += [circle(54, 48, 1.6, '#c8d0dc'), circle(72, 58, 1.6, '#c8d0dc'), circle(46, 66, 1.6, '#c8d0dc')]
    out.append(shine(48, 46, 5, 12, 30, .6))
    return out


def cooked_rice():
    food = P('M16 52C16 20 40 8 64 8C88 8 112 20 112 52Z', RICE, 2, RIM)
    food += [ellipse(48, 28, 4, 2, '#dfe4ec', rotate=20), ellipse(70, 22, 4, 2, '#dfe4ec', rotate=-20), ellipse(84, 36, 4, 2, '#dfe4ec', rotate=30),
             ellipse(58, 40, 4, 2, '#dfe4ec', rotate=-10), shine(40, 26, 8, 4, -30, .7)]
    return bowl(52, ('#e8403c', '#b8232b'), '#b8232b', food)


def curry_rice():
    out = plate(64, 80, 60, 30, ('#7cc4f2', '#4a98d0'), '#c4e6fb')
    out += P('M20 76C20 56 40 46 62 50C66 66 62 92 52 104C32 100 20 90 20 76Z', RICE, 2)
    out += [path('M60 50C84 46 108 56 108 78C108 94 86 106 52 104C64 90 68 66 60 50Z', '#c8781a'),
            circle(80, 72, 7, '#ff9a2e'), circle(94, 86, 6, '#ffd24d'), rect(70, 88, 10, 10, 3, '#e6c070'), circle(86, 62, 5, '#a85a1a'),
            shine(32, 66, 7, 4, -30, .6)]
    return out


def steaming_bowl():
    food = [ellipse(64, 50, 48, 8, '#e8a552')]
    for x in range(26, 104, 8):
        food.append(curve((x, 52), (x + 6, 40), 3, 3.5, '#ffe08a'))
    food += [circle(84, 46, 8, WHITE), circle(84, 46, 4, '#ffc83a'), ellipse(42, 46, 10, 4, '#ff8aa6')]
    out = steam((44, 64, 84), 2, 24)
    out += [line(64, 50, 110, 8, 6, '#c98a4b'), line(76, 52, 120, 16, 6, '#b5743a')]
    return out + bowl(50, ('#f2f4f8', '#c8d0dc'), '#c8d0dc', food, [rect(14, 70, 100, 5, 2.5, '#e8403c')])


def spaghetti():
    out = plate(64, 88, 60, 26)
    for i, (x, y) in enumerate(((40, 78), (54, 70), (70, 70), (86, 78), (48, 90), (64, 92), (80, 90), (64, 80))):
        out.append(band(x, y, 9, 4, 0, 359, '#ffd86a'))
    out += [path('M38 66C44 56 84 56 90 66C88 76 40 76 38 66Z', '#d8452e'), circle(52, 62, 6, '#a82a1a'), circle(74, 64, 6, '#a82a1a'),
            line(96, 70, 112, 14, 5, '#a3aebd')]
    for dx in (-5, 0, 5):
        out.append(line(110 + dx, 6, 112 + dx * .4, 18, 2.5, '#a3aebd'))
    out.append(shine(26, 80, 6, 3, -20, .5))
    return out


def sweet_potato():
    d = 'M14 76C10 52 34 30 64 28C94 26 120 42 116 66C112 92 86 108 56 108C30 108 16 94 14 76Z'
    out = P(d, ('#8a3a6a', '#5f2248'), 4)
    out += [path('M28 66C40 50 80 40 104 52C98 72 76 84 52 84C38 84 30 78 28 66Z', '#ffc24a'),
            path('M40 66C52 56 78 52 92 58C86 70 70 74 56 74C48 74 42 72 40 66Z', '#ffd86a'), shine(30, 82, 6, 3, -20, .4)]
    out += steam((56, 72), 2, 20)
    return out


def oden():
    parts = [line(64, 4, 64, 124, 5, '#c98a4b')]
    parts += RP([(64, 10), (90, 44), (38, 44)], 6, ('#e6c070', '#bf9440'), 3)
    parts += C(64, 64, 15, ('#f2f4f8', '#c8d0dc'), 3) + [circle(64, 64, 6, '#ffcf3a')]
    parts += R(48, 84, 32, 28, 6, ('#a8603a', '#7a4022'), 3)
    return [rot(parts, 30)]


def sushi():
    out = P('M22 70C22 58 34 54 64 54C94 54 106 58 106 70V96C106 104 98 108 90 108H38C30 108 22 104 22 96Z', RICE, 4)
    out += P('M14 60C14 40 40 30 64 30C88 30 116 36 116 56C116 66 108 70 96 68C80 66 48 66 32 70C20 72 14 68 14 60Z',
             ('#ff8a4a', '#e0602a'), 3)
    for x in (40, 58, 76, 94):
        out.append(curve((x, 36), (x - 10, 64), -6, 4, '#ffd0b0', .8))
    out += [rect(54, 54, 20, 56, 4, NORI[0]), shine(30, 44, 9, 4, -20, .5)]
    return out


def fried_shrimp():
    parts = [path('M16 22L36 10L40 40Z', '#e8403c'), path('M12 44L40 40L24 20Z', '#ff6a4a')]
    parts += P('M36 34C52 22 72 26 88 42C104 58 116 80 112 104C110 116 98 118 92 108C88 84 74 64 56 56C46 52 34 48 36 34Z',
               ('#f2b03a', '#c87a18'), 4)
    for x, y in ((52, 38), (70, 46), (84, 62), (96, 80), (100, 98), (62, 54), (88, 92)):
        parts.append(circle(x, y, 3, '#ffe08a', .9))
    parts.append(shine(54, 36, 8, 3, 20, .45))
    return parts


def fish_cake():
    pts = []
    for i in range(16):
        r = 56 if i % 2 == 0 else 50
        pts.append(polar(64, 64, r, i * 22.5))
    out = RP(pts, 6, ('#fbf6ee', '#d8ccb8'), 4, '#e6dccb')
    for r, a0, a1 in ((32, 0, 300), (22, 120, 400), (12, 240, 480)):
        out.append(band(64, 64, r, 7, a0, a1, '#ff6a9a'))
    out.append(shine(38, 36, 10, 5, -35, .5))
    return out


def moon_cake():
    pts = [polar(64, 66, 56 if i % 2 == 0 else 50, i * 30) for i in range(12)]
    out = RP(pts, 9, ('#d88a3a', '#a85a1a'), 4) + [circle(64, 66, 38, '#e8a552')]
    out += [band(64, 66, 30, 4, 0, 359, '#c8762a'), circle(64, 66, 12, '#c8762a')]
    for i in range(4):
        x, y = polar(64, 66, 20, i * 90 + 45)
        out.append(circle(x, y, 4, '#c8762a'))
    out.append(shine(42, 40, 10, 5, -35, .45))
    return out


def dango():
    parts = [line(64, 4, 64, 124, 5, '#c98a4b')]
    for y, c in ((26, ('#ff8ab0', '#e0608a')), (60, ('#fbf4e6', '#d8ccb8')), (94, ('#8ad050', '#5aa32a'))):
        parts += C(64, y, 19, c, 3) + [ellipse(56, y - 8, 6, 4, WHITE, .55, -35)]
    return [rot(parts, 30)]


def dumpling():
    out = P('M10 84C10 50 36 30 64 30C92 30 118 50 118 84C118 98 100 104 64 104C28 104 10 98 10 84Z', ('#fbf2de', '#d8c4a0'), 4)
    for x in (34, 50, 64, 78, 94):
        out.append(curve((x, 36 + abs(x - 64) * .3), (x + (x - 64) * .2, 56 + abs(x - 64) * .2), 3, 3.5, '#e0cca6'))
    out += [path('M10 84C10 98 28 104 64 104C100 104 118 98 118 84C112 92 94 96 64 96C34 96 16 92 10 84Z', '#e6b06a'),
            shine(28, 66, 5, 12, 30, .55)]
    return out


def fortune_cookie():
    out = P('M8 74C10 44 36 30 60 40C66 44 70 52 70 62C78 46 100 40 114 56C124 70 114 96 90 104C68 112 44 104 28 96C16 90 8 84 8 74Z',
            ('#f2b84a', '#c8862a'), 4)
    out += [path('M60 40C66 44 70 52 70 62C74 78 72 94 64 104C56 92 58 72 60 40Z', '#d89a3a'),
            rect(52, 44, 44, 12, 1.5, WHITE, rotate=(-28, 74, 50)), rect(62, 46, 22, 3, 1.5, '#e8403c', .7, rotate=(-28, 74, 50)),
            shine(28, 62, 10, 4, -30, .45)]
    return out


def takeout_box():
    out = [curve((34, 40), (94, 40), 30, 4, '#8792a2')]
    out += P('M22 42H106L96 120H32Z', ('#f6f8fb', '#c8d0dc'), 4, RIM)
    out += [path('M22 42L40 28H88L106 42Z', '#e6ebf1'), path('M40 28L64 42L88 28Z', '#d4dbe5'),
            path(rounded_polygon(star_points(64, 80, 16, 7), 2), '#e8403c'), shine(34, 66, 3.5, 14, 8, .5)]
    return out


def drawings():
    return {
        '1f35e': bread(), '1f950': croissant(), '1f956': baguette(), '1fad3': flatbread(), '1f968': pretzel(), '1f96f': bagel(),
        '1f95e': pancakes(), '1f9c7': waffle(), '1f9c0': cheese(), '1f356': meat_on_bone(), '1f357': poultry_leg(),
        '1f969': cut_of_meat(), '1f953': bacon(), '1f354': hamburger(), '1f35f': fries(), '1f32d': hot_dog(), '1f96a': sandwich(),
        '1f32e': taco(), '1f32f': burrito(), '1fad4': tamale(), '1f959': stuffed_flatbread(), '1f9c6': falafel(), '1f95a': egg(),
        '1f373': cooking(), '1f958': shallow_pan(), '1f372': pot_of_food(), '1fad5': fondue(), '1f963': bowl_with_spoon(),
        '1f957': green_salad(), '1f37f': popcorn(), '1f9c8': butter(), '1f9c2': salt(), '1f96b': canned_food(),
        '1f371': bento(), '1f358': rice_cracker(), '1f359': rice_ball(), '1f35a': cooked_rice(), '1f35b': curry_rice(),
        '1f35c': steaming_bowl(), '1f35d': spaghetti(), '1f360': sweet_potato(), '1f362': oden(), '1f363': sushi(),
        '1f364': fried_shrimp(), '1f365': fish_cake(), '1f96e': moon_cake(), '1f361': dango(), '1f95f': dumpling(),
        '1f960': fortune_cookie(), '1f961': takeout_box(),
    }
