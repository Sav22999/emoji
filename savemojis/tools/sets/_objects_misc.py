"""SavEmojis Color — objects: science, medical, household, other objects."""

import math

from _objects_kit import *  # noqa: F401,F403

GLASSY = '#dff3ff'
TEXT = '#b5bfcc'


# ---------------------------------------------------------------- science

def alembic():
    out = sline([(56, 46), (64, 14), (100, 22), (114, 60)], 9, ('#cfe9f8', '#9cc6e0')) + [rect(108, 58, 12, 10, 3, '#9cc6e0')]
    out += sr(16, 112, 80, 10, 5, DARK) + [rect(28, 100, 6, 14, 2, DARK[0]), rect(78, 100, 6, 14, 2, DARK[0])]
    out += [circle(58, 74, 38, '#9cc6e0'), circle(55, 71, 37, GLASSY), path('M18 71H92A37 37 0 0 1 18 71Z', '#9b6be0'), rect(48, 26, 14, 14, 4, GLASSY),
            circle(44, 86, 4, '#c3a8ff'), circle(62, 94, 3, '#c3a8ff'), shine(38, 52, 9, 6, -35, .7)]
    return out


def test_tube():
    def b():
        out = sp('M50 10H78V100Q78 120 64 120Q50 120 50 100Z', ('#e8f6ff', '#9cc6e0'))
        out += [path('M52 60H76V100Q76 118 64 118Q52 118 52 100Z', '#5cc46a'), rect(52, 60, 24, 6, 3, '#8be09a'),
                rect(46, 6, 36, 10, 5, '#cfe9f8'), rect(55, 20, 5, 70, 2.5, WHITE, .8), circle(64, 88, 4, '#8be09a'), circle(68, 104, 3, '#8be09a')]
        return out
    return tilted(30, b)


def petri():
    out = se(64, 76, 58, 30, ('#cfe9f8', '#9cc6e0')) + [ellipse(64, 72, 52, 24, '#f6e7a8')]
    for x, y, r, c in ((44, 70, 8, '#f2445f'), (76, 66, 6, '#5cc46a'), (64, 82, 7, '#9b6be0'), (90, 80, 5, '#ff9a2e'), (36, 84, 4, '#5cc46a')):
        out += [circle(x, y, r, c), circle(x - r * .3, y - r * .3, r * .3, WHITE, .5)]
    out += [gloss(40, 52, 12, 2.6, -12, .6)]        # the light on the glass rim (an arc of a circle stood above it)
    return out


def dna():
    def b():
        out = []
        n = 18
        s1 = [(64 + 26 * math.sin(i / n * math.pi * 3), 8 + i / n * 112) for i in range(n + 1)]
        s2 = [(64 - 26 * math.sin(i / n * math.pi * 3), 8 + i / n * 112) for i in range(n + 1)]
        for i in range(1, n, 2):
            out.append(seg(s1[i][0], s1[i][1], s2[i][0], s2[i][1], 5, ('#ffd84d', '#5cc46a', '#ff8fb3')[i % 3]))
        out += line(s1, 9, BLUE[0]) + line(s2, 9, RED[0])
        return out
    return tilted(-30, b)


def microscope():
    out = sr(20, 108, 88, 14, 6, DARK) + sp('M76 104Q100 90 98 60Q96 40 80 36L74 46Q86 50 86 62Q86 84 66 96Z', DARK)
    out += sr(36, 82, 44, 8, 3, METAL)
    def tube():
        return sr(52, 10, 22, 64, 6, WHITEISH) + sr(48, 4, 30, 12, 4, DARK) + sr(56, 72, 14, 12, 3, DARK)
    out += tilted(-28, tube, 64, 60)
    out += [rect(56, 60, 8, 6, 2, '#2f3540'), circle(82, 64, 6, '#9aa5b4'), shine(46, 28, 3, 12, -28, .5)]
    return out


def telescope():
    out = line([(64, 74), (34, 122)], 6, DARK[0]) + line([(64, 74), (94, 122)], 6, DARK[0]) + line([(64, 74), (66, 124)], 6, DARK[1])

    def tube():
        out = sr(24, 50, 70, 26, 10, NAVY) + sr(90, 44, 22, 38, 8, NAVY) + sr(8, 56, 18, 14, 4, METAL)
        out += [rect(40, 50, 8, 26, 2, '#ffd84d'), rect(30, 54, 50, 5, 2.5, WHITE, .3)]
        return out
    out += tilted(-30, tube)
    out += [circle(64, 72, 6, METAL[0])]
    return out


def satellite_dish():
    """📡 a dish antenna on a stand, turned to the sky: the bowl with its rim, the feed held out in front of it on
    three struts, waves of signal coming in."""
    out = [path('M30 106H74L80 120H24Z', '#2f3540'), rect(26, 104, 52, 8, 3, '#4a5260'), rect(46, 72, 12, 36, 4, '#6f7a8a'),
           rect(46, 72, 5, 36, 2.5, '#9aa5b4')]
    out += [ellipse(56, 58, 46, 26, '#6f7a8a', rotate=40), ellipse(52.5, 54.5, 46, 26, '#e8edf3', rotate=40),
            ellipse(55, 57, 38, 20, '#c3ccd9', rotate=40), ellipse(52, 54, 30, 14, '#d5dce6', rotate=40)]
    tip = (88, 22)
    for p in ((20, 30), (52, 56), (78, 84)):
        out.append(thick(p if p != (52, 56) else (54, 58), tip, 3 if p == (52, 56) else 2.2, '#7d899c'))
    out += [circle(54, 58, 5, '#7d899c'), circle(tip[0], tip[1], 6, '#f2445f'), circle(tip[0] - 1.6, tip[1] - 1.6, 2, WHITE, .6)]
    for r in (11, 20):
        out.append(band(tip[0], tip[1], r, 3.6, -60, 30, '#4fb3f0'))
    out += [gloss(30, 30, 8, 3, 40, .55)]
    return out
# ---------------------------------------------------------------- medical

def syringe():
    def b():
        out = sr(50, 2, 28, 8, 4, DARK) + sr(60, 8, 8, 26, 3, STEEL)
        out += sr(46, 30, 36, 8, 4, DARK)
        out += sr(50, 36, 28, 60, 4, ('#e8f6ff', '#9cc6e0')) + [rect(52, 62, 24, 32, 2, '#f2445f', .8)]
        for y in (46, 56, 66, 76, 86):
            out.append(rect(66, y, 10, 2.5, 1, '#6f7a8a'))
        out += sr(56, 94, 16, 8, 3, DARK) + [rect(62.5, 100, 3, 26, 1.5, '#9aa5b4'), rect(53, 40, 4, 50, 2, WHITE, .8)]
        return out
    return tilted(45, b)


def blood():
    return [drop(68, 70, 54, HEART[1]), drop(64, 66, 52, '#e8364f'), ellipse(46, 74, 7, 14, WHITE, .5, 20)]


def pill():
    def b():
        out = sp('M40 64V36Q40 12 64 12Q88 12 88 36V64Z', RED) + sp('M40 64H88V92Q88 116 64 116Q40 116 40 92Z', WHITEISH)
        out += [rect(44, 24, 7, 30, 3.5, WHITE, .5), rect(40, 62, 48, 4, 2, '#000000', .15)]
        return out
    return tilted(40, b)


def bandage():
    def b():
        c = ('#f2c38f', '#d89a5e')
        out = sr(42, 4, 44, 120, 20, c) + [rect(48, 44, 32, 40, 6, '#fbe3c4')]
        for x, y in ((54, 18), (74, 18), (64, 28), (54, 100), (74, 100), (64, 110)):
            out.append(circle(x, y, 2.5, '#d89a5e'))
        out += [rect(46, 12, 5, 30, 2.5, WHITE, .4)]
        return out
    return tilted(45, b)


def crutch():
    def b():
        c = METAL
        out = sline([(46, 30), (54, 112)], 7, c) + sline([(82, 30), (74, 112)], 7, c) + sline([(64, 106), (64, 124)], 8, c)
        out += sr(36, 16, 56, 16, 8, ('#4a5260', '#2f3540')) + sr(46, 62, 36, 12, 5, ('#4a5260', '#2f3540'))
        out += [rect(58, 120, 12, 6, 3, '#2f3540')]
        return out
    return tilted(-18, b)


def stethoscope():
    out = sline([(34, 10), (32, 44)], 5, STEEL) + sline([(70, 10), (72, 44)], 5, STEEL)
    out += [circle(34, 10, 5, DARK[0]), circle(70, 10, 5, DARK[0])]
    out += sband(52, 44, 20, 7, 0, 180, DARK) + sline([(52, 64), (52, 84)], 7, DARK)
    out += sband(78, 84, 26, 7, 90, 180, DARK) + sline([(78, 110), (96, 110)], 7, DARK)
    out += sc(100, 92, 18, METAL) + [circle(100, 92, 11, '#6f7a8a'), circle(96, 88, 4, WHITE, .6)]
    out += sband(78, 84, 26, 7, 0, 90, DARK)
    return out


def xray():
    out = sr(10, 8, 108, 112, 10, ('#26324a', '#141c2c')) + [rect(16, 14, 96, 100, 6, '#3b4a63')]
    out += [rect(60, 18, 8, 92, 4, '#e8f0f8')]
    for i in range(5):
        y = 32 + i * 14
        out += [band(64, y + 18, 24, 5, 200, 255, '#e8f0f8'), band(64, y + 18, 24, 5, 285, 340, '#e8f0f8')]
    out += [ellipse(36, 22, 14, 5, '#e8f0f8', rotate=-10), ellipse(92, 22, 14, 5, '#e8f0f8', rotate=10),
            path('M36 104Q64 92 92 104L88 112H40Z', '#e8f0f8'), shine(22, 18, 6, 2, -10, .3)]
    return out


# ---------------------------------------------------------------- household

def door():
    out = sr(20, 4, 88, 120, 6, ('#8a5a33', '#66401f')) + sr(28, 12, 72, 112, 4, ('#c98a4b', '#9a6230'))
    out += [rect(36, 22, 56, 36, 4, '#b8783e'), rect(36, 66, 56, 48, 4, '#b8783e'), rect(40, 26, 48, 4, 2, '#e2b07a')]
    out += sc(88, 66, 6, GOLD, .5) + [shine(40, 36, 3, 10, 0, .35)]
    return out


def elevator():
    out = sr(10, 8, 108, 112, 8, STEEL) + [rect(18, 16, 72, 104, 2, '#cfd7e2'), rect(53, 16, 2, 104, 1, '#6f7a8a')]
    out += [rect(22, 20, 4, 96, 2, WHITE, .5), rect(58, 20, 4, 96, 2, WHITE, .5)]
    out += sr(96, 46, 16, 36, 4, DARK) + [poly([(104, 52), (110, 61), (98, 61)], 1.5, '#9be07a'), poly([(104, 76), (110, 67), (98, 67)], 1.5, '#ffd84d')]
    return out


def mirror():
    out = se(64, 58, 46, 54, GOLD) + [ellipse(64, 58, 37, 45, '#bfe6ff'), path('M40 30Q30 50 34 74L46 70Q42 52 52 32Z', WHITE, .6),
                                     path('M80 82Q88 70 90 56L94 60Q92 76 84 86Z', WHITE, .5)]
    out += sr(50, 108, 28, 14, 6, GOLD) + [rect(60, 104, 8, 8, 2, GOLD[1])]
    return out


def window():
    out = sr(12, 8, 104, 112, 8, WHITEISH) + [rect(20, 16, 88, 96, 3, '#7cc2f5'), rect(20, 16, 88, 40, 3, '#a6d9fa')]
    out += [circle(84, 36, 10, '#fff6c0'), path('M20 112V96Q40 80 60 94Q80 82 108 98V112Z', '#9be07a')]
    out += [rect(60, 16, 8, 96, 2, WHITEISH[0]), rect(20, 60, 88, 8, 2, WHITEISH[0]), path('M28 24L44 24L28 48Z', WHITE, .5),
            rect(8, 108, 112, 10, 4, '#c9d2de')]
    return out


def bed():
    out = sr(8, 30, 16, 92, 6, WOOD) + sr(104, 64, 16, 58, 6, WOOD)
    out += sr(20, 70, 90, 30, 8, WHITEISH) + sr(28, 52, 30, 20, 10, ('#ffffff', '#c9d2de'))
    out += sp('M50 62H104Q110 62 110 68V96Q110 102 104 102H50Q44 82 50 62Z', BLUE) + [path('M50 62H104V72H48Z', '#7cc8f5')]
    out += [rect(18, 98, 96, 8, 3, WOOD[1])]
    return out


def couch_lamp():
    out = sr(100, 34, 6, 86, 3, DARK) + sr(88, 116, 30, 6, 3, DARK) + sp('M86 8H120L126 36H80Z', YELLOW)
    out += sr(10, 52, 76, 36, 12, ORANGE) + sr(2, 64, 18, 48, 8, ORANGE) + sr(76, 64, 18, 48, 8, ORANGE)
    out += sr(16, 80, 64, 24, 6, ('#ffb75e', '#d9701a')) + [rect(46, 82, 4, 22, 2, '#d9701a')]
    out += [rect(12, 104, 8, 12, 3, BROWN[0]), rect(76, 104, 8, 12, 3, BROWN[0]), shine(22, 60, 8, 3, -10, .4)]
    return out


def chair():
    c = WOOD
    out = sline([(40, 70), (32, 122)], 7, c) + sline([(92, 70), (98, 122)], 7, c) + sline([(52, 76), (54, 112)], 6, c) + sline([(80, 76), (80, 112)], 6, c)
    out += sline([(42, 10), (40, 72)], 8, c) + sline([(86, 10), (88, 72)], 8, c)
    out += sr(40, 12, 48, 12, 5, c) + sr(42, 32, 44, 8, 4, c)
    out += sp('M34 64H96L104 80H26Z', ('#e2b07a', '#b97a3c'))
    return out


def toilet():
    out = sr(66, 14, 46, 54, 8, WHITEISH) + [rect(70, 20, 14, 5, 2.5, '#9aa5b4')]
    out += sp('M14 62H112V72Q112 98 84 104L88 120H40L44 104Q14 96 14 72Z', WHITEISH)
    out += [rect(12, 58, 102, 10, 5, '#e2e8f0'), path('M22 70H102Q98 88 62 90Q28 88 22 70Z', '#c9d2de'), shine(24, 80, 5, 3, -20, .5)]
    return out


def plunger():
    out = sr(58, 4, 12, 80, 6, WOOD)
    out += sp('M24 112Q24 74 64 74Q104 74 104 112Q104 120 96 120H32Q24 120 24 112Z', RED) + [rect(20, 112, 88, 10, 5, '#c72a43'),
                                                                                         shine(42, 90, 6, 4, -30, .45)]
    return out


def shower():
    out = sline([(108, 124), (108, 18), (64, 18), (64, 30)], 8, METAL)
    out += sp('M36 44Q36 28 64 28Q92 28 92 44Z', METAL) + [rect(32, 42, 64, 8, 4, '#9aa5b4')]
    for i, x in enumerate(range(40, 92, 10)):
        for j in range(3):
            out += [drop(x + (j - 1) * 2, 64 + j * 20 + (i % 2) * 8, 5, '#4fb3f0')]
    return out


def bathtub():
    out = sline([(102, 52), (102, 26), (88, 20)], 7, METAL)
    out += [circle(42, 50, 10, WHITE), circle(58, 44, 12, WHITE), circle(76, 50, 9, WHITE), circle(30, 56, 7, WHITE)]
    out += [circle(42, 50, 10, '#bfe6ff', .5), circle(58, 44, 12, '#bfe6ff', .4)]
    out += sp('M8 56H120V72Q120 104 94 106H34Q8 104 8 72Z', WHITEISH) + [rect(4, 52, 120, 10, 5, '#e2e8f0')]
    out += [rect(24, 104, 10, 16, 4, GOLD[0]), rect(94, 104, 10, 16, 4, GOLD[0]), shine(24, 76, 8, 4, -10, .5)]
    return out


def mouse_trap():
    out = sp('M10 74L84 54L118 74L44 98Z', WOOD) + sp('M10 74L44 98V108L10 84Z', ('#9a6230', '#7a4a1e')) + sp('M44 98L118 74V84L44 108Z', ('#b97a3c', '#9a6230'))
    out += line([(32, 74), (84, 60), (98, 72), (46, 88), (32, 74)], 4, '#9aa5b4')
    out += [path('M72 70L98 62L100 74L76 82Z', '#ffd84d'), circle(86, 70, 2.5, '#e0961c'), circle(80, 74, 2, '#e0961c')]
    return out


def razor():
    def b():
        out = sr(58, 40, 12, 84, 6, ('#3d6fd6', '#2a50a8')) + [rect(58, 60, 12, 4, 2, '#2a50a8'), rect(58, 70, 12, 4, 2, '#2a50a8')]
        out += sr(24, 14, 80, 26, 6, METAL) + [rect(24, 22, 80, 6, 2, '#6f7a8a'), rect(28, 16, 50, 3, 1.5, WHITE, .6)]
        return out
    return tilted(-35, b)


def lotion():
    out = sr(58, 8, 22, 8, 4, DARK) + sr(56, 10, 8, 26, 3, DARK) + sr(50, 30, 28, 14, 4, DARK)
    out += sr(30, 42, 68, 80, 18, ('#ff9fbe', '#e0608a')) + [rect(42, 66, 44, 36, 8, '#fff8ec'), drop(64, 84, 10, '#ff8fb3'),
                                                           rect(36, 52, 6, 50, 3, WHITE, .4)]
    return out


def safety_pin():
    def b():
        c = METAL
        out = sline([(52, 22), (52, 104)], 6, c) + sline([(76, 22), (60, 100)], 5, c)
        out += sband(64, 106, 12, 6, 0, 180, c) + sr(42, 8, 44, 22, 8, ('#ffc83a', '#e0961c'))
        out += [band(64, 106, 5, 3, 0, 359.9, '#9aa5b4')]
        return out
    return tilted(40, b)


def broom():
    def b():
        out = sr(59, 0, 10, 80, 5, ('#e9493f', '#b8302a'))
        out += sp('M44 76H84L100 124H28Z', ('#ffd36b', '#e0a830')) + sr(42, 72, 44, 14, 4, ('#c98a4b', '#9a6230'))
        for x in (44, 56, 68, 80):
            out.append(seg(x + 4, 92, x + (x - 60) * .35 + 4, 120, 2.5, '#d9a030'))
        out.append(rect(44, 92, 40, 4, 2, '#e9493f'))
        return out
    return tilted(-30, b)


def basket():
    c = ('#d9a35a', '#a8743a')
    out = sband(64, 58, 40, 8, 180, 360, c)
    out += sp('M8 54H120L106 116Q104 122 98 122H30Q24 122 22 116Z', c)
    for y in (66, 82, 98):
        out.append(rect(12 + (y - 54) * .2, y, 104 - (y - 54) * .4, 6, 3, '#c08844'))
    for x in range(26, 110, 14):
        out.append(rect(x - 2, 58, 4, 60, 2, '#a8743a', .5))
    out += [rect(4, 50, 120, 10, 5, '#e8b874'), shine(20, 68, 4, 10, 0, .35)]
    return out


def paper_roll():
    out = [path('M40 22H96V102L84 110L74 104L62 112L50 104L40 110Z', '#c9d2de', transform='translate(3 3)'),
           path('M40 22H96V102L84 110L74 104L62 112L50 104L40 110Z', WHITEISH[0])]
    out += [ellipse(40, 50, 28, 30, '#c9d2de'), ellipse(38, 48, 28, 30, '#f4f7fb'), ellipse(38, 48, 12, 13, '#d9cfbb'),
            ellipse(38, 48, 7, 8, '#a8743a'), rect(48, 18, 48, 6, 3, '#e2e8f0')]
    return out


def bucket():
    out = sband(64, 40, 44, 5, 180, 360, DARK)
    out += sp('M18 36H110L98 116Q96 122 90 122H38Q32 122 30 116Z', BLUE) + [ellipse(64, 36, 46, 10, '#2c8fd6'), ellipse(64, 38, 40, 7, '#1c6ab0')]
    out += [rect(24, 64, 80, 6, 3, '#2c8fd6'), rect(28, 96, 72, 6, 3, '#2c8fd6'), shine(32, 58, 4, 14, -6, .4)]
    return out


def soap():
    out = [circle(32, 30, 14, '#bfe6ff', .6), circle(58, 20, 9, '#bfe6ff', .6), circle(96, 30, 11, '#bfe6ff', .6)]
    for x, y, r in ((32, 30, 14), (58, 20, 9), (96, 30, 11)):
        out.append(circle(x - r * .35, y - r * .35, r * .3, WHITE, .9))
    out += sp('M10 60Q10 44 28 44H100Q118 44 118 60V100Q118 116 100 116H28Q10 116 10 100Z', ('#ff9fbe', '#e0608a'))
    out += [path('M22 58Q22 52 30 52H98Q106 52 106 58V70Q64 78 22 70Z', '#ffc4d8'), shine(30, 64, 8, 3, -10, .55)]
    return out


def bubbles():
    out = []
    for x, y, r in ((46, 76, 36), (96, 40, 22), (100, 100, 16), (26, 22, 12)):
        out += [circle(x, y, r, '#bfe6ff', .55), band(x, y, r - 2, 3, 0, 359.9, '#7cc8f5', .8),
                ellipse(x - r * .38, y - r * .4, r * .28, r * .16, WHITE, .9, -35), band(x, y, r * .7, r * .12, 20, 70, '#ffb3e6', .8)]
    return out


def toothbrush():
    def b():
        out = sr(57, 50, 15, 74, 7.5, TEAL) + [rect(61, 58, 4, 58, 2, WHITE, .4)]
        out += sr(55, 14, 19, 44, 6, TEAL)
        for y in range(18, 54, 7):
            out += [rect(37, y + 1.5, 20, 5, 2, '#9cc6e0'), rect(36, y, 20, 5, 2, '#eef8ff')]
        out += [path('M30 18Q34 10 42 16Q48 10 54 18V30Q42 26 30 30Z', '#4fb3f0'), path('M32 20Q38 16 44 20Q50 16 54 20V24Q42 22 32 26Z', WHITE)]
        return out
    return tilted(35, b)


def sponge():
    out = sp('M14 40L40 24H116L90 40Z', ('#ffe36b', '#e0b42a')) + sp('M90 40L116 24V86L90 102Z', ('#e8b830', '#c0901a'))
    out += sr(14, 40, 76, 62, 4, ('#ffd84d', '#e0b42a')) + [rect(14, 86, 76, 16, 3, GREEN[0])]
    for x, y, r in ((28, 54, 4), (50, 50, 3), (72, 58, 5), (38, 72, 5), (62, 76, 3), (80, 46, 2.5)):
        out.append(circle(x, y, r, '#e0b42a'))
    return out


def extinguisher():
    out = sline([(58, 22), (30, 30), (22, 60)], 6, DARK) + [poly([(22, 58), (16, 74), (30, 74)], 2, DARK[0])]
    out += sr(52, 12, 24, 16, 4, DARK) + sr(70, 10, 26, 7, 3.5, DARK)
    out += sr(40, 26, 48, 96, 18, RED) + [rect(44, 62, 40, 30, 4, '#fff8ec'), rect(50, 70, 28, 4, 2, '#f2445f'),
                                          rect(50, 78, 18, 4, 2, '#f2445f'), rect(46, 36, 6, 70, 3, WHITE, .35)]
    return out


def cart():
    out = sline([(6, 20), (22, 22), (40, 92), (104, 92)], 6, STEEL)
    out += sp('M26 34H116L106 74H36Z', ('#4fb3f0', '#2c8fd6'))
    for x in (46, 62, 78, 94):
        out.append(seg(x, 38, x - 2, 70, 3, '#9be0ff'))
    out += [rect(32, 52, 76, 3, 1.5, '#9be0ff')]
    out += sc(46, 108, 9, DARK) + sc(96, 108, 9, DARK) + [circle(46, 108, 3, '#9aa5b4'), circle(96, 108, 3, '#9aa5b4')]
    return out


# ---------------------------------------------------------------- other objects

def cigarette():
    def b():
        out = sr(54, 30, 20, 76, 3, WHITEISH) + sr(54, 92, 20, 30, 3, ORANGE) + [rect(54, 92, 20, 4, 1, '#ffb75e')]
        out += [rect(54, 28, 20, 8, 3, '#6f7a8a'), rect(54, 24, 20, 6, 3, '#f2445f'), rect(57, 24, 8, 3, 1.5, '#ffd84d')]
        return out
    out = tilted(60, b)
    out += [path('M16 50Q6 38 18 28Q30 18 22 6Q36 16 28 30Q20 42 30 50Z', '#c9d2de', .8)]
    return out


def coffin():
    d = 'M44 4H84L104 34L88 124H40L24 34Z'
    out = sp(d, ('#8a5a33', '#66401f')) + [path('M48 12H80L94 36L80 116H48L34 36Z', '#a86e3e')]
    out += [rect(50, 40, 28, 18, 4, '#ffd84d'), rect(55, 46, 18, 3, 1.5, '#c97d10'), rect(58, 51, 12, 3, 1.5, '#c97d10'), shine(40, 30, 3, 10, 30, .35)]
    return out


def headstone():
    out = sp('M26 46Q26 10 64 10Q102 10 102 46V112H26Z', ('#a8b2c0', '#7a8494'))
    out += [rect(46, 40, 36, 6, 3, '#7a8494'), rect(40, 56, 48, 5, 2.5, '#7a8494'), rect(46, 68, 36, 5, 2.5, '#7a8494')]
    out += [path('M8 120Q8 108 22 106Q40 102 64 106Q90 102 106 106Q120 108 120 120Z', GREEN[0]), shine(42, 26, 8, 4, -30, .45)]
    for x in (18, 34, 92, 108):
        out.append(path(f'M{x} 110L{x + 3} 98L{x + 6} 110Z', GREEN[1]))
    return out


def urn():
    c = BRONZE_U
    out = sr(52, 6, 24, 8, 4, c) + sr(44, 12, 40, 10, 5, c)
    out += sp('M48 22H80Q80 34 92 46Q110 66 98 92Q90 106 80 108H48Q38 106 30 92Q18 66 36 46Q48 34 48 22Z', c)
    out += sr(40, 106, 48, 16, 6, c) + [rect(30, 62, 68, 6, 3, '#ffd84d'), rect(32, 80, 64, 4, 2, '#ffd84d'),
                                        shine(40, 58, 4, 12, 20, .45)]
    return out


BRONZE_U = ('#3d6fd6', '#2a50a8')


def nazar():
    out = sc(64, 64, 56, ('#2a5fc8', '#1c3a80')) + [circle(62, 62, 40, WHITE), circle(62, 62, 28, '#6fc8f5'), circle(62, 62, 14, '#1c2027'),
                                                    circle(56, 56, 5, WHITE, .8), shine(36, 30, 14, 7, -35, .45)]
    return out


def hamsa():
    d = ('M30 108Q14 96 16 72L18 46Q18 38 25 38Q32 38 32 46V60L34 22Q34 14 42 14Q50 14 50 22L52 54V14Q52 6 64 6Q76 6 76 14V54L78 22'
         'Q78 14 86 14Q94 14 94 22L96 60V46Q96 38 103 38Q110 38 110 46L112 72Q114 96 98 108Q82 122 64 122Q46 122 30 108Z')
    out = sp(d, ('#4f8ff0', '#2c6cd6'))
    out += [path('M38 88Q64 64 90 88Q64 112 38 88Z', WHITE), circle(64, 88, 11, '#3d6fd6'), circle(64, 88, 5, '#1c2027'),
            circle(60, 84, 2.5, WHITE)]
    out += [shine(40, 34, 3, 10, -5, .45)]
    for x, y in ((64, 40), (42, 58), (86, 58)):
        out.append(circle(x, y, 3.5, '#ffd84d'))
    return out


def moai():
    c = ('#a39282', '#7c6b5c')
    d = 'M34 20Q34 6 60 6Q94 6 96 22L100 96Q100 122 74 122H44Q30 122 30 100Z'
    out = sp(d, c)
    out += [rect(34, 36, 62, 12, 6, '#7c6b5c'), path('M60 46H72L80 80Q76 88 66 88Q58 86 60 80Z', '#8f7e6e'),
            rect(44, 54, 14, 6, 3, '#5c4d40'), rect(76, 54, 14, 6, 3, '#5c4d40'), rect(50, 96, 34, 7, 3.5, '#5c4d40'),
            path('M30 100Q30 122 44 122H74Q60 116 56 108Q44 108 36 96Z', '#8f7e6e'), shine(46, 18, 10, 4, -15, .4)]
    return out


def placard():
    out = sr(58, 60, 12, 64, 5, WOOD)
    out += sr(10, 12, 108, 62, 8, WHITEISH) + [rect(18, 20, 92, 46, 4, '#fff8ec')]
    out += [rect(28, 30, 72, 7, 3.5, '#f2445f'), rect(28, 44, 56, 6, 3, TEXT), rect(28, 54, 64, 6, 3, TEXT), shine(22, 18, 8, 2.5, -10, .4)]
    return out


def id_card():
    out = sr(6, 24, 116, 80, 10, ('#4fb3f0', '#2c8fd6')) + [rect(6, 24, 116, 18, 10, '#2c8fd6'), rect(6, 34, 116, 8, 0, '#2c8fd6')]
    out += sr(16, 50, 36, 44, 6, ('#fff8ec', '#d9cfbb'), .4) + [circle(34, 66, 8, '#9aa5b4'), path('M20 94Q20 78 34 78Q48 78 48 94Z', '#9aa5b4')]
    out += [rect(60, 54, 50, 6, 3, WHITE), rect(60, 68, 40, 6, 3, '#d6ecfb'), rect(60, 82, 46, 6, 3, '#d6ecfb'),
            rect(46, 30, 36, 4, 2, '#d6ecfb')]
    return out


DRAW = {
    '2697': alembic, '1f9ea': test_tube, '1f9eb': petri, '1f9ec': dna, '1f52c': microscope, '1f52d': telescope,
    '1f4e1': satellite_dish, '1f489': syringe, '1fa78': blood, '1f48a': pill, '1fa79': bandage, '1fa7c': crutch,
    '1fa7a': stethoscope, '1fa7b': xray, '1f6aa': door, '1f6d7': elevator, '1fa9e': mirror, '1fa9f': window, '1f6cf': bed,
    '1f6cb': couch_lamp, '1fa91': chair, '1f6bd': toilet, '1faa0': plunger, '1f6bf': shower, '1f6c1': bathtub,
    '1faa4': mouse_trap, '1fa92': razor, '1f9f4': lotion, '1f9f7': safety_pin, '1f9f9': broom, '1f9fa': basket,
    '1f9fb': paper_roll, '1faa3': bucket, '1f9fc': soap, '1fae7': bubbles, '1faa5': toothbrush, '1f9fd': sponge,
    '1f9ef': extinguisher, '1f6d2': cart, '1f6ac': cigarette, '26b0': coffin, '1faa6': headstone, '26b1': urn,
    '1f9ff': nazar, '1faac': hamsa, '1f5ff': moai, '1faa7': placard, '1faaa': id_card,
}
