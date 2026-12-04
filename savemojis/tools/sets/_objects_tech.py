"""SavEmojis Color — objects: phone, computer, light & video."""

from _objects_kit import *  # noqa: F401,F403

FLAME = [('M0-1C.3-.5 .62-.1 .62 .32C.62 .72 .34 1 0 1C-.34 1-.62 .72-.62 .32C-.62-.1-.3-.5 0-1Z')]


def flame(cx, cy, s):
    d = FLAME[0]
    return [path(d, '#ff9a2e', transform=f'translate({num(cx)} {num(cy)}) scale({num(s)})'),
            path(d, '#ffd84d', transform=f'translate({num(cx)} {num(cy + s * .3)}) scale({num(s * .6)})'),
            path(d, '#fff6c0', transform=f'translate({num(cx)} {num(cy + s * .5)}) scale({num(s * .3)})')]


def phone_body(x=34, y=6, w=60, h=116):
    out = sr(x, y, w, h, 14, BLACK) + [rect(x + 5, y + 10, w - 10, h - 22, 6, '#4fa3e8'), rect(x + 5, y + 10, w - 10, (h - 22) * .45, 6, '#7cc2f5')]
    for i in range(6):
        cx = x + 13 + (i % 3) * 17
        cy = y + 22 + (i // 3) * 17
        out.append(rect(cx - 5, cy - 5, 11, 11, 3, ('#ffd84d', '#ff8fb3', '#9be07a', '#ffffff', '#ff9a2e', '#c3a8ff')[i]))
    out += [rect(x + w / 2 - 8, y + 3.5, 16, 3, 1.5, '#59616f'), rect(x + w / 2 - 9, y + h - 8, 18, 3.5, 1.75, '#59616f'),
            shine(x + 14, y + 66, 4, 14, 20, .25)]
    return out


def mobile():
    return phone_body()


def mobile_arrow():
    return phone_body(52, 6, 60, 116) + arrow(6, 66, 48, 66, 10, '#2c8fd6', 13) + arrow(4, 64, 46, 64, 10, BLUE[0], 13)


def telephone():
    c = RED
    out = sp('M30 56Q34 44 48 44H80Q94 44 98 56L114 108Q116 116 108 116H20Q12 116 14 108Z', c)
    out += sc(64, 84, 22, WHITEISH, .6)
    for i in range(8):
        x, y = polar(64, 84, 14, -60 + i * 36)
        out.append(circle(x, y, 3.4, '#9aa5b4'))
    out += [circle(64, 84, 6, '#e9493f')]
    out += sp('M10 36C10 20 24 14 40 14H88C104 14 118 20 118 36Q118 44 108 44H94Q86 44 86 36V30H42V36Q42 44 34 44H20Q10 44 10 36Z', c)
    out += [shine(30, 22, 10, 3, -10, .5), shine(36, 64, 3, 8, 20, .4)]
    return out


def receiver():
    d = 'M14 34C14 18 26 10 40 14L52 20Q58 24 54 32L46 44Q40 52 48 62L66 80Q76 88 84 82L96 74Q104 70 108 76L114 88C118 102 110 114 94 114C50 112 14 78 14 34Z'
    return sp(d, RED) + [shine(30, 26, 8, 4, -50, .5), shine(100, 92, 6, 3, -50, .3)]


def pager():
    out = sr(14, 30, 100, 70, 14, BLACK) + [rect(24, 40, 80, 32, 5, '#9be07a'), rect(24, 40, 80, 14, 5, '#b9f09a')]
    for i, w in enumerate((40, 56, 28)):
        out.append(rect(30, 46 + i * 8, w, 4, 2, '#3a6a2a'))
    out += sr(24, 80, 22, 10, 5, ('#59616f', '#262b35')) + sr(52, 80, 22, 10, 5, ('#59616f', '#262b35')) + sr(82, 80, 22, 10, 5, RED)
    out += [shine(26, 36, 8, 2.5, -10, .4)]
    return out


def fax():
    out = sp('M34 8H86V40H34Z', PAPER) + [rect(40, 16, 30, 3, 1.5, '#9aa5b4'), rect(40, 24, 38, 3, 1.5, '#9aa5b4')]
    out += sr(8, 36, 112, 78, 12, METAL) + [rect(26, 36, 70, 8, 3, DARK[1])]
    out += sr(14, 50, 30, 56, 12, DARK) + [rect(20, 58, 18, 40, 8, '#59616f')]
    out += [rect(54, 52, 56, 18, 4, '#9be07a')]
    for r in range(3):
        for c in range(4):
            out.append(rect(56 + c * 14, 76 + r * 11, 10, 7, 2.5, '#6f7a8a'))
    out += [shine(24, 44, 8, 3, -10, .5)]
    return out


def battery(level, c):
    out = sr(8, 36, 104, 56, 12, DARK) + sr(112, 52, 10, 24, 4, DARK) + [rect(16, 44, 88, 40, 6, '#262b35')]
    out += [rect(20, 48, 80 * level, 32, 4, c[0]), rect(20, 48, 80 * level, 12, 4, '#ffffff', .3), shine(22, 42, 10, 3, -5, .3)]
    return out


def plug():
    out = sline([(64, 96), (64, 112), (40, 124)], 9, DARK)
    out += sr(56, 8, 6, 30, 3, METAL) + sr(68, 8, 6, 30, 3, METAL)
    out += sp('M34 32H94V64Q94 90 72 96H56Q34 90 34 64Z', DARK) + [rect(40, 40, 6, 36, 3, WHITE, .2)]
    return out


def laptop():
    out = sr(20, 14, 88, 66, 8, DARK) + [rect(27, 21, 74, 52, 4, '#4fa3e8'), path('M27 21H70L40 73H27Z', '#7cc2f5')]
    out += sp('M18 80H110L124 106Q124 112 118 112H10Q4 112 4 106Z', METAL)
    out += [path('M28 86H100L106 98H22Z', '#9aa5b4'), rect(50, 102, 28, 6, 3, '#9aa5b4'), shine(34, 32, 8, 3, -30, .4)]
    return out


def desktop():
    out = sr(52, 84, 24, 24, 4, STEEL) + sr(32, 104, 64, 12, 6, METAL)
    out += sr(8, 12, 112, 76, 10, METAL) + [rect(16, 20, 96, 60, 5, '#4fa3e8'), path('M16 20H70L40 80H16Z', '#7cc2f5'),
                                             circle(64, 84, 2, '#6f7a8a'), shine(28, 32, 10, 3, -30, .45)]
    return out


def printer():
    out = sp('M34 6H94V44H34Z', PAPER)
    out += sr(8, 38, 112, 54, 12, DARK) + [rect(8, 38, 112, 10, 5, '#5c6574')]
    out += sp('M26 80H102L98 122H30Z', PAPER) + [rect(36, 92, 50, 4, 2, '#9aa5b4'), rect(36, 102, 38, 4, 2, '#9aa5b4'),
                                                rect(26, 78, 76, 6, 3, '#262b35'), circle(102, 58, 4, GREEN[0]), shine(22, 46, 8, 3, -10, .4)]
    return out


def keyboard():
    out = sp('M14 36H114L124 96Q124 104 116 104H12Q4 104 4 96Z', METAL) + [path('M14 36H114L116 46H12Z', WHITEISH[0])]
    rows = ((18, 48, 11), (16, 62, 11), (14, 76, 11))
    for x0, y, n in rows:
        w = (100 - (y - 48) * -0.14 * 2) / n
        for i in range(n):
            out.append(rect(x0 + i * (96 + (y - 48) * .14) / n, y, (96 + (y - 48) * .14) / n - 2.5, 10, 2.5, '#6f7a8a'))
    out += [rect(34, 90, 60, 9, 2.5, '#6f7a8a'), shine(26, 40, 10, 2, 0, .5)]
    return out


def mouse():
    out = sline([(64, 22), (64, 6), (90, 2)], 4, DARK)
    out += se(64, 70, 34, 48, METAL) + [path('M30 64Q30 22 62 22V64Z', WHITEISH[0]), path('M66 22Q98 22 98 64H66Z', '#e2e8f0'),
                                       rect(60, 32, 8, 18, 4, DARK[0]), rect(30, 62, 68, 3, 1.5, '#9aa5b4'), shine(44, 36, 7, 4, -40, .6)]
    return out


def trackball():
    out = sp('M10 76Q10 50 40 50H88Q118 50 118 76V96Q118 110 104 110H24Q10 110 10 96Z', DARK)
    out += sc(58, 56, 34, ('#f2445f', '#a82f45')) + [shine(46, 40, 10, 6, -35, .6)]
    out += sr(98, 66, 14, 22, 5, METAL)
    return out


def minidisc():
    out = sr(10, 10, 108, 108, 10, ('#4a5260', '#2f3540')) + [path('M10 20Q10 10 20 10H118V30Q100 20 80 20H10Z', '#5c6574')]
    out += [circle(64, 66, 34, '#262b35'), circle(64, 66, 32, '#c9d2de'), circle(64, 66, 10, '#6f7a8a'), circle(64, 66, 4, '#262b35')]
    out += [rect(20, 96, 40, 14, 3, '#f2445f'), band(64, 66, 22, 6, 200, 250, WHITE, .6)]
    return out


def floppy():
    out = sr(10, 10, 108, 108, 10, NAVY)
    out += sr(36, 10, 54, 36, 3, METAL) + [rect(70, 16, 12, 24, 2, '#6f7a8a')]
    out += sr(24, 62, 80, 50, 6, PAPER) + [rect(32, 74, 64, 4, 2, '#9aa5b4'), rect(32, 86, 50, 4, 2, '#9aa5b4'),
                                          rect(32, 98, 58, 4, 2, '#f2445f'), shine(22, 22, 6, 3, -30, .4)]
    return out


def disc(c, sheen):
    out = sc(64, 64, 56, c) + [arc_path_shape(64, 64, 54, 200, 250, sheen[0]), arc_path_shape(64, 64, 54, 20, 70, sheen[1])]
    out += [circle(64, 64, 18, '#ffffff', .6), circle(64, 64, 15, '#e8edf3'), circle(64, 64, 8, '#fff8ec'),
            band(64, 64, 44, 5, 210, 250, WHITE, .7)]
    return out


def arc_path_shape(cx, cy, r, a0, a1, fill):
    return path(arc_path(cx, cy, r, a0, a1), fill, .6)


def cd():
    return disc(('#d8e0ea', '#9aa5b4'), ('#a9e4ff', '#ffb3e6'))


def dvd():
    return disc(('#ffd36b', '#e0961c'), ('#fff0b0', '#ffb35c'))


def abacus():
    out = sr(10, 10, 108, 108, 10, WOOD) + [rect(20, 20, 88, 88, 4, '#fff1d6'), rect(20, 46, 88, 6, 2, WOOD[0])]
    cols = (RED, ORANGE, GREEN, BLUE, PURPLE)
    for i, c in enumerate(cols):
        x = 30 + i * 17
        out.append(rect(x - 1.5, 20, 3, 88, 1.5, '#9a6230'))
        out += [ellipse(x, 34 if i % 2 else 28, 7.5, 5, c[0])]
        for j in range(4):
            y = (64 if i % 2 == 0 else 72) + j * 10
            out.append(ellipse(x, y, 7.5, 5, c[0]))
            out.append(ellipse(x - 2, y - 2, 3, 1.5, WHITE, .5))
    out.append(shine(18, 18, 6, 2, -30, .4))
    return out


def movie_camera():
    out = sc(40, 32, 20, DARK) + sc(84, 30, 22, DARK)
    for cx, cy, r in ((40, 32, 20), (84, 30, 22)):
        out += [circle(cx, cy, r * .55, '#6f7a8a'), circle(cx, cy, r * .2, '#262b35')]
    out += sr(14, 52, 84, 52, 10, BLACK) + sp('M96 66L122 52V104L96 90Z', DARK)
    out += [rect(24, 62, 26, 12, 3, '#f2445f'), circle(84, 92, 5, '#9be07a'), shine(26, 58, 8, 2.5, -10, .35),
            rect(40, 104, 10, 18, 3, DARK[1]), rect(66, 104, 10, 18, 3, DARK[1])]
    return out


def film_frames():
    def b():
        out = sr(28, 0, 72, 128, 4, BLACK)
        for y in range(4, 124, 12):
            out += [rect(32, y, 7, 7, 2, '#fff8ec'), rect(89, y, 7, 7, 2, '#fff8ec')]
        for y, c in ((8, '#ffb35c'), (46, '#7cc2f5'), (84, '#9be07a')):
            out += [rect(44, y, 40, 34, 3, c), circle(56, y + 12, 5, '#ffffff', .7), path(f'M44 {y + 34}L60 {y + 18}L72 {y + 28}L84 {y + 20}V{y + 34}Z', '#000000', .2)]
        return out
    return tilted(-30, b)


def projector():
    out = sc(42, 30, 20, DARK) + sc(86, 32, 18, DARK)
    for cx, cy, r in ((42, 30, 20), (86, 32, 18)):
        out += [circle(cx, cy, r * .55, '#6f7a8a'), circle(cx, cy, r * .2, '#262b35')]
    out += [path('M106 76L128 58V110L106 92Z', '#fff6c0', .7)]
    out += sr(16, 54, 82, 50, 10, METAL) + sr(96, 70, 14, 28, 4, DARK) + [rect(16, 54, 82, 10, 5, '#e2e8f0')]
    out += [circle(36, 82, 9, '#6f7a8a'), circle(36, 82, 4, '#262b35'), rect(56, 76, 30, 5, 2.5, '#9aa5b4'),
            rect(56, 86, 22, 5, 2.5, '#9aa5b4'), sr(22, 104, 12, 14, 3, DARK)[1], sr(80, 104, 12, 14, 3, DARK)[1]]
    return out


def clapper():
    stripes = lambda y, h: [path(f'M{x} {y}H{x + 10}L{x + 2} {y + h}H{x - 8}Z', WHITE) for x in range(22, 112, 20)]
    out = sr(10, 46, 108, 70, 6, BLACK)
    out += [rect(10, 46, 108, 18, 4, '#3f4756')] + stripes(46, 18)
    out += [rect(20, 74, 88, 3, 1.5, '#9aa5b4'), rect(20, 88, 88, 3, 1.5, '#9aa5b4'), rect(64, 74, 3, 34, 1.5, '#9aa5b4')]

    def top():
        return sr(10, 22, 108, 18, 4, BLACK) + stripes(22, 18)
    out += [g(top(), 'rotate(-14 12 40)'), circle(16, 42, 5, '#9aa5b4')]
    return out


def tv():
    out = sline([(64, 30), (42, 6)], 4, DARK) + sline([(64, 30), (90, 4)], 4, DARK)
    out += sr(8, 28, 112, 82, 14, ('#c98a4b', '#9a6230')) + [rect(16, 36, 72, 66, 10, '#26324a'), rect(20, 40, 64, 58, 8, '#4fa3e8'),
                                                            path('M20 48Q20 40 28 40H60L30 98H28Q20 98 20 90Z', '#7cc2f5')]
    out += sc(104, 52, 7, DARK, .5) + sc(104, 74, 7, DARK, .5)
    out += [rect(94, 88, 20, 3, 1.5, '#7a4a1e'), rect(94, 94, 20, 3, 1.5, '#7a4a1e'), rect(20, 110, 12, 10, 3, DARK[1]),
            rect(96, 110, 12, 10, 3, DARK[1]), shine(30, 50, 7, 3, -30, .5)]
    return out


def camera(flash=False):
    out = sr(22, 22, 30, 16, 5, DARK) + sr(8, 34, 112, 76, 14, DARK) + [rect(8, 56, 112, 34, 0, '#3f4756')]
    out += sc(64, 72, 28, ('#cfd7e2', '#9aa5b4'), .6) + [circle(64, 72, 21, '#262b35'), circle(64, 72, 14, '#3d6fd6'),
                                                         circle(64, 72, 7, '#1c2027'), circle(57, 65, 5, WHITE, .7)]
    out += [rect(92, 42, 18, 9, 3, '#fff6c0'), circle(24, 48, 4, '#f2445f'), shine(22, 42, 8, 2.5, -10, .4)]
    if flash:
        out += [star(104, 22, 22, 9, '#ffd84d', 8, 2), circle(104, 22, 8, '#fff6c0')]
    return out


def video_camera():
    out = sp('M4 50L32 60V94L4 104Z', DARK) + [ellipse(8, 77, 4, 24, '#6f7a8a')]
    out += sr(28, 46, 76, 58, 12, BLACK) + sr(52, 24, 44, 22, 6, DARK) + sr(96, 52, 22, 40, 6, DARK)
    out += [rect(56, 28, 24, 14, 3, '#4fa3e8'), circle(88, 35, 3, '#f2445f'), rect(36, 56, 20, 8, 4, '#f2445f'),
            circle(80, 80, 10, '#3f4756'), shine(40, 52, 8, 2.5, -10, .35)]
    return out


def videocassette():
    out = sr(6, 26, 116, 76, 8, BLACK) + [rect(22, 34, 84, 26, 4, '#fbf7ee'), rect(22, 34, 84, 8, 3, '#f2445f')]
    out += [rect(28, 64, 72, 28, 8, '#4a5260')]
    for cx in (44, 84):
        out += [circle(cx, 78, 11, '#262b35'), circle(cx, 78, 5, '#e8edf3')]
    out += [rect(30, 48, 50, 3, 1.5, '#9aa5b4'), shine(18, 32, 6, 2.5, -10, .35)]
    return out


def magnifier(mirror):
    out = sline([(82, 82), (114, 114)], 16, DARK) + sline([(76, 76), (88, 88)], 12, STEEL)
    out += [circle(52, 52, 40, '#2a50a8'), circle(49, 49, 40, NAVY[0]), circle(49, 49, 31, '#bfe6ff'), circle(49, 49, 31, WHITE, .3),
            ellipse(36, 36, 11, 6, WHITE, .75, -40)]
    return [g(out, 'translate(128 0) scale(-1 1)')] if mirror else out


def candle():
    out = sp('M42 46Q42 42 46 42H82Q86 42 86 46V108H42Z', ('#fdf6e8', '#e3cfa6')) + [ellipse(64, 45, 20, 4, '#fffdf6'), path('M76 44H84V64Q84 70 80 70Q76 70 76 64Z', '#fffdf6')]
    out += sp('M18 106H110Q114 106 112 112L106 118Q104 122 98 122H30Q24 122 22 118L16 112Q14 106 18 106Z', BRASS_C)
    out += [rect(62, 38, 4, 10, 2, '#45290c')] + flame(64, 22, 18) + [shine(52, 72, 3, 12, 0, .5)]
    return out


BRASS_C = ('#ffcb45', '#e0961c')


def flashlight():
    def b():
        out = [path('M48 52L28 19H100L80 52Z', '#fff6c0', .6)]     # the beam ends inside the grid
        out += sr(46, 50, 36, 28, 8, DARK) + [rect(50, 46, 28, 8, 4, '#bfe6ff')]
        out += sr(52, 74, 24, 50, 8, ('#e9493f', '#b8302a')) + [rect(56, 86, 16, 10, 3, DARK[1]),
                                                                rect(56, 78, 4, 40, 2, WHITE, .35)]
        return out
    return tilted(40, b)


def lantern():
    out = sr(52, 4, 24, 8, 3, GOLD) + [rect(62, 0, 4, 8, 2, '#45290c')]
    out += sr(40, 10, 48, 12, 5, GOLD) + se(64, 62, 54, 44, RED)
    for rx in (18, 36):
        out.append(path(f'M64 18C{64 - rx} 32 {64 - rx} 92 64 106C{64 - rx * 1.25} 92 {64 - rx * 1.25} 32 64 18Z', RED[1]))
        out.append(path(f'M64 18C{64 + rx} 32 {64 + rx} 92 64 106C{64 + rx * 1.25} 92 {64 + rx * 1.25} 32 64 18Z', RED[1]))
    out += sr(40, 100, 48, 12, 5, GOLD) + [rect(60, 110, 8, 8, 3, '#ffcb45'), path('M58 116H70L74 128H54Z', '#e9493f'),
                                           shine(30, 46, 7, 13, 20, .45)]
    return out


def diya():
    out = flame(76, 30, 22)
    out += sp('M8 70Q30 66 56 70Q80 74 104 64Q120 58 122 68Q122 84 108 98Q92 114 64 114Q30 114 16 94Q6 80 8 70Z', ('#d9783a', '#a85424'))
    out += [path('M14 74Q40 72 64 76Q88 78 112 68Q104 80 64 84Q30 84 14 74Z', '#8a3e18'),
            ellipse(76, 62, 3, 8, '#45290c', rotate=20)]
    for x in (30, 52, 74, 94):
        out += [circle(x, 98, 3.5, '#ffd84d')]
    out += [shine(30, 90, 8, 3, -10, .35)]
    return out


DRAW = {
    '1f4f1': mobile, '1f4f2': mobile_arrow, '260e': telephone, '1f4de': receiver, '1f4df': pager, '1f4e0': fax,
    '1f50b': lambda: battery(.86, GREEN), '1faab': lambda: battery(.18, RED), '1f50c': plug, '1f4bb': laptop,
    '1f5a5': desktop, '1f5a8': printer, '2328': keyboard, '1f5b1': mouse, '1f5b2': trackball, '1f4bd': minidisc,
    '1f4be': floppy, '1f4bf': cd, '1f4c0': dvd, '1f9ee': abacus, '1f3a5': movie_camera, '1f39e': lambda: fit(film_frames(), .81, 0, -1.5),
    '1f4fd': projector, '1f3ac': clapper, '1f4fa': tv, '1f4f7': camera, '1f4f8': lambda: camera(True),
    '1f4f9': video_camera, '1f4fc': videocassette, '1f50d': lambda: magnifier(False), '1f50e': lambda: magnifier(True),
    '1f56f': candle, '1f526': flashlight, '1f3ee': lantern, '1fa94': diya,
}
