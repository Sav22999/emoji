"""SavEmojis Color — objects: writing, office."""

from _objects_kit import *  # noqa: F401,F403

TEXT = '#b5bfcc'
MANILA = ('#ffcf5c', '#e8a531')


def pencil_body():
    out = sr(52, 18, 24, 74, 3, ('#ffc83a', '#e0961c')) + [rect(52, 18, 8, 74, 2, '#ffe07a'), rect(68, 18, 8, 74, 2, '#f0a91c')]
    out += sr(52, 4, 24, 14, 5, PINK) + sr(51, 14, 26, 10, 2, METAL)
    out += [path('M52 92H76L64 122Z', '#f4d2a0'), path('M60 110H68L64 122Z', '#45290c')]
    return out


def pencil():
    return tilted(45, pencil_body)


def nib_shape():
    d = 'M44 8H84V40Q96 56 90 76L64 124L38 76Q32 56 44 40Z'
    return d


def black_nib():
    def b():
        out = sp(nib_shape(), BLACK) + [rect(44, 8, 40, 14, 4, '#59616f'), circle(64, 66, 6, '#9aa5b4'),
                                         rect(62.5, 70, 3, 52, 1.5, '#9aa5b4'), shine(52, 46, 3, 12, 10, .3)]
        return out
    return tilted(45, b)


def fountain_pen():
    def b():
        out = sp('M52 80H76L72 100Q64 124 64 124Q64 124 56 100Z', GOLD) + [rect(63, 96, 2, 26, 1, '#9a5c08'), circle(64, 94, 3, '#9a5c08')]
        out += sr(50, 4, 28, 78, 12, ('#3d6fd6', '#1c3a80')) + [rect(48, 64, 32, 10, 3, GOLD[0]), rect(70, 8, 4, 40, 2, GOLD[0]),
                                                                rect(54, 10, 5, 50, 2.5, WHITE, .3)]
        return out
    return tilted(45, b)


def ballpen():
    def b():
        out = [path('M56 96H72L66 118H62Z', '#9aa5b4'), circle(64, 120, 2.5, DARK[0])]
        out += sr(52, 6, 24, 92, 10, BLUE) + [rect(52, 82, 24, 16, 3, '#2a6ca8'), rect(52, 6, 24, 16, 8, '#2a6ca8'),
                                              rect(70, 14, 5, 40, 2.5, '#cfd7e2'), rect(56, 24, 5, 54, 2.5, WHITE, .35)]
        return out
    return tilted(45, b)


def paintbrush():
    def b():
        out = sr(56, 2, 16, 70, 8, ('#e9493f', '#b8302a')) + sr(52, 66, 24, 18, 3, METAL)
        out += sp('M52 84H76Q80 104 64 126Q48 104 52 84Z', ('#a8642e', '#7f4519'))
        out += [path('M52 98Q58 104 76 98Q78 110 64 126Q50 110 52 98Z', '#3d6fd6'), rect(59, 8, 4, 56, 2, WHITE, .35)]
        return out
    return tilted(45, b)


def crayon():
    def b():
        c = ('#f2445f', '#c72a43')
        out = sp('M54 30H74L70 10Q64 2 58 10Z', c) + sr(50, 28, 28, 94, 6, c)
        out += [rect(50, 46, 28, 60, 2, '#ffd2da'), rect(50, 52, 28, 4, 1, c[0]), rect(50, 96, 28, 4, 1, c[0]),
                rect(56, 64, 16, 18, 3, c[1]), rect(54, 32, 5, 86, 2.5, WHITE, .3)]
        return out
    return tilted(40, b)


def memo():
    out = sp('M14 14H96V118H14Z', PAPER)
    for i in range(7):
        out.append(rect(14, 28 + i * 12, 82, 1.6, .8, '#9fd2f5'))
    out += [rect(28, 14, 2, 104, 1, '#ff9aa8')]
    out += line([(36, 40), (44, 34), (52, 42), (60, 34), (68, 40)], 3, '#3d6fd6') + line([(36, 64), (46, 58), (54, 64), (64, 58)], 3, '#3d6fd6')
    out += [g(pencil_body(), 'translate(98 68) rotate(40) scale(.6) translate(-64 -64)')]
    return out


def eraser():
    out = sp('M8 64L44 34H118L82 64Z', ('#ffb3cb', '#e88aa8'))
    out += sp('M8 64H82V100H8Z', PINK) + sp('M82 64L118 34V70L82 100Z', ('#e0608a', '#b8406a'))
    out += [path('M30 64L66 34H96L60 64Z', '#4fb3f0'), path('M30 64H60V100H30Z', '#2c8fd6'), path('M60 64L96 34V70L60 100Z', '#1c6ab0'),
            shine(20, 72, 6, 3, -10, .5)]
    return out


def briefcase():
    c = ('#9a5a2a', '#70401c')
    out = sband(64, 34, 16, 8, 180, 360, ('#5a3418', '#3a200c'))
    out += sr(6, 32, 116, 82, 12, c) + [rect(6, 56, 116, 6, 0, '#70401c'), rect(14, 40, 100, 4, 2, '#b8763c')]
    out += sr(26, 50, 14, 18, 4, GOLD) + sr(88, 50, 14, 18, 4, GOLD) + [shine(22, 76, 4, 14, 0, .3)]
    return out


def folder():
    out = sp('M8 30Q8 22 16 22H46L56 32H112Q120 32 120 40V106Q120 114 112 114H16Q8 114 8 106Z', MANILA)
    out += [path('M8 44Q8 38 14 38H114Q120 38 120 44V106Q120 114 112 114H16Q8 114 8 106Z', '#ffdc7e'), shine(22, 52, 8, 3, -15, .5)]
    return out


def open_folder():
    out = sp('M8 30Q8 22 16 22H46L56 32H104Q112 32 112 40V60H8Z', MANILA)
    out += sp('M22 18H96V68H22Z', PAPER) + [rect(32, 30, 50, 4, 2, TEXT), rect(32, 40, 40, 4, 2, TEXT)]
    out += sp('M20 52H120Q126 52 124 58L110 110Q108 114 104 114H14Q8 114 8 108V64Q8 52 20 52Z', ('#ffdc7e', '#e8a531'))
    out += [shine(26, 66, 8, 3, -15, .5)]
    return out


def dividers():
    out = []
    for i, c in enumerate((RED, ORANGE, GREEN, BLUE)):
        x = 14 + i * 22
        y = 18 + i * 8
        out += sr(x, y, 26, 20, 5, c)
        out += sr(10, y + 12, 108, 70, 6, (mix(c[0], '#ffffff', .6), mix(c[0], '#ffffff', .3)))
    out += sp('M4 82H124L116 122H12Z', ('#9a6230', '#6b4220')) + [rect(4, 82, 120, 8, 3, '#b8763c')]
    return out


def cal_rings(y=8):
    out = []
    for x in (36, 64, 92):
        out += [rect(x - 4, y, 8, 18, 4, '#6f7a8a'), rect(x - 2, y + 2, 3, 12, 1.5, '#cfd7e2')]
    return out


def calendar_page(grid=True, x=10, w=108, top=16):
    out = sr(x, top, w, 120 - top - 6, 10, WHITEISH) + [rect(x, top, w, 26, 10, RED[0]), rect(x, top + 16, w, 10, 0, RED[0])]
    if grid:
        for r in range(4):
            for c in range(5):
                hl = (r, c) == (1, 3)
                out.append(rect(x + 10 + c * (w - 16) / 5, top + 36 + r * 16, (w - 16) / 5 - 5, 11, 3, RED[0] if hl else '#dde3ea'))
    return out


def calendar():
    return calendar_page() + cal_rings(8) + [shine(24, 26, 8, 2.5, -10, .4)]


def tear_off():
    out = calendar_page(False) + cal_rings(8)
    out += [seg(48, 58, 48, 96, 10, '#2f3540'), seg(48, 58, 40, 64, 8, '#2f3540'), seg(64, 58, 88, 58, 10, '#2f3540'), seg(88, 58, 72, 96, 10, '#2f3540')]
    out += [path('M118 92V110Q118 114 114 114H96Q104 106 102 92Z', '#d9cfbb'), path('M96 114Q104 106 102 92Q110 100 118 92Z', '#eef2f7'),
            shine(24, 26, 8, 2.5, -10, .4)]
    return out


def spiral_top(x0=16, x1=112, y=8):
    out = []
    for x in range(x0, x1 + 1, 12):
        out += [rect(x - 2.5, y, 5, 18, 2.5, '#6f7a8a'), rect(x - 1, y + 2, 2, 8, 1, '#cfd7e2')]
    return out


def spiral_notepad():
    out = sr(10, 16, 108, 104, 8, PAPER)
    for i in range(6):
        out.append(rect(20, 40 + i * 12, 88, 2.4, 1.2, '#9fd2f5'))
    out += spiral_top() + [shine(26, 32, 8, 3, -10, .4)]
    return out


def spiral_calendar():
    out = calendar_page(True, 10, 108, 16) + spiral_top() + [shine(24, 26, 8, 2.5, -10, .4)]
    return out


def card_index():
    out = sr(28, 104, 72, 14, 5, DARK) + [rect(40, 88, 6, 20, 3, '#6f7a8a'), rect(82, 88, 6, 20, 3, '#6f7a8a')]
    for i, dy in enumerate((0, 6, 12)):
        out += sr(12 + i * 4, 14 + dy, 100 - i * 8, 76, 6, PAPER if i < 2 else WHITEISH)
    out += [rect(22, 30, 64, 4, 2, TEXT), rect(22, 40, 50, 4, 2, TEXT), rect(30, 50, 66, 4, 2, TEXT), rect(30, 60, 52, 4, 2, TEXT),
            rect(30, 70, 60, 4, 2, TEXT), rect(76, 8, 20, 12, 4, '#4fb3f0')]
    return out


def chart_panel():
    out = sr(8, 8, 112, 112, 12, WHITEISH)
    for i in range(1, 5):
        out.append(rect(16, 12 + i * 21, 96, 2, 1, '#dde3ea'))
    return out


def chart_up():
    return chart_panel() + line([(20, 100), (44, 76), (62, 86), (84, 52), (108, 28)], 8, RED[1]) + line([(18, 98), (42, 74), (60, 84), (82, 50), (106, 26)], 8, RED[0])


def chart_down():
    return chart_panel() + line([(20, 30), (44, 54), (62, 44), (84, 80), (108, 102)], 8, BLUE[1]) + line([(18, 28), (42, 52), (60, 42), (82, 78), (106, 100)], 8, BLUE[0])


def bar_chart():
    out = chart_panel()
    for x, h, c in ((20, 40, GREEN), (44, 70, BLUE), (68, 52, ORANGE), (92, 84, RED)):
        out += sr(x, 108 - h, 18, h, 4, c, .6)
    return out


def clipboard():
    out = sr(14, 14, 100, 108, 10, ('#c98a4b', '#9a6230')) + sr(26, 28, 76, 84, 4, PAPER)
    for i, w in enumerate((48, 56, 40, 52)):
        out += [rect(46, 44 + i * 15, w - 10, 4.5, 2.25, TEXT), rect(34, 43 + i * 15, 6, 6, 1.5, '#5cc46a')]
    out += sr(40, 6, 48, 24, 7, METAL) + [rect(56, 2, 16, 10, 5, '#9aa5b4'), rect(46, 22, 36, 3, 1.5, '#9aa5b4')]
    return out


def pushpin():
    def b():
        out = [path('M61 78H67L64 124Z', '#9aa5b4')]
        out += sr(48, 64, 32, 14, 7, RED) + sr(54, 26, 20, 40, 4, RED) + sr(42, 12, 44, 18, 9, RED)
        out += [rect(46, 15, 20, 5, 2.5, WHITE, .5), rect(57, 30, 5, 32, 2.5, WHITE, .35)]
        return out
    return tilted(-35, b)


def round_pushpin():
    out = [path('M60 70H68L64 124Z', '#6f7a8a'), path('M64 70H68L64 124Z', '#9aa5b4')]
    out += sc(64, 44, 34, RED) + [ellipse(52, 30, 10, 6, WHITE, .55, -35)]
    return out


def clip_shape(fill, t=7):
    return [band(62, 40, 8, t, 180, 360, fill), band(69, 96, 15, t, 0, 180, fill), band(64, 32, 20, t, 180, 360, fill),
            seg(70, 40, 70, 78, t, fill), seg(54, 40, 54, 96, t, fill), seg(84, 32, 84, 96, t, fill), seg(44, 32, 44, 104, t, fill)]


def paperclip():
    return tilted(30, lambda: [g(clip_shape(STEEL[1]), f'translate({num(O[0])} {num(O[1])})')] + clip_shape(METAL[0]) +
                  [seg(44, 40, 44, 70, 3, WHITE, .7)])


def linked_paperclips():
    a = tilted(-28, lambda: [g(clip_shape(STEEL[1]), f'translate({num(O[0])} {num(O[1])})')] + clip_shape(METAL[0]))
    b = tilted(28, lambda: [g(clip_shape('#3a8fd6'), f'translate({num(O[0])} {num(O[1])})')] + clip_shape(BLUE[0]))
    return [g(a, 'translate(-14 -2) scale(.86) translate(8 8)'), g(b, 'translate(22 12) scale(.86) translate(8 8)')]


def ruler():
    def b():
        out = sr(48, 0, 32, 128, 5, ('#ffc83a', '#e0961c'))
        for i, y in enumerate(range(8, 124, 8)):
            out.append(rect(48, y, 14 if i % 2 == 0 else 8, 3, 1.5, '#9a5c08'))
        out.append(rect(70, 6, 5, 116, 2.5, WHITE, .3))
        return out
    return tilted(45, b)


def triangle_ruler():
    out = spoly([(10, 116), (10, 12), (118, 116)], 6, ('#4fb3f0', '#2c8fd6')) + [poly([(28, 98), (28, 56), (70, 98)], 4, '#ffffff', .85)]
    for i, y in enumerate(range(20, 112, 8)):
        out.append(rect(10, y, 12 if i % 2 == 0 else 7, 3, 1.5, '#1c5a98'))
    for i, x in enumerate(range(20, 112, 8)):
        out.append(rect(x, 104 if i % 2 == 0 else 109, 3, 12 if i % 2 == 0 else 7, 1.5, '#1c5a98'))
    out.append(shine(18, 40, 3, 12, 0, .4))
    return out


def scissors():
    def b():
        out = []
        for sx in (1, -1):
            tr = '' if sx == 1 else 'translate(128 0) scale(-1 1)'
            blade = 'M60 66L42 10Q40 4 46 6Q54 12 72 64Z'
            parts = sp(blade, METAL) + [path('M46 8Q52 12 66 54L60 58L44 12Z', WHITE, .5)]
            parts += [band(82 if sx == 1 else 82, 96, 15, 8, 0, 359.9, RED[1]), band(80, 94, 15, 8, 0, 359.9, RED[0]),
                      seg(66, 66, 76, 80, 9, RED[0])]
            out.append(g(parts, tr) if tr else g(parts, 'translate(0 0)'))
        out += [circle(64, 64, 5, DARK[0]), circle(63, 63, 2, '#9aa5b4')]
        return out
    return tilted(-30, b)


def card_file_box():
    out = []
    for i, c in enumerate(('#ffffff', '#fff6dc', '#ffffff', '#fff6dc')):
        out += [rect(20 + i * 22, 22 + (i % 2) * 6, 18, 12, 3, ('#4fb3f0', '#ff9a2e', '#5cc46a', '#f2445f')[i])]
    out += [rect(18, 30, 92, 40, 4, '#fff6dc'), rect(22, 34, 84, 40, 4, WHITE)]
    out += sp('M8 50H120V114Q120 120 114 120H14Q8 120 8 114Z', ('#9aa5b4', '#6f7a8a'))
    out += [path('M8 50H120L112 64H16Z', '#6f7a8a'), rect(48, 80, 32, 14, 4, '#e8edf3'), rect(54, 84, 20, 5, 2.5, '#6f7a8a'),
            shine(18, 70, 3, 10, 0, .4)]
    return out


def file_cabinet():
    out = sr(20, 6, 88, 116, 8, ('#9aa5b4', '#6f7a8a'))
    for y in (14, 50, 86):
        out += sr(28, y, 72, 30, 5, ('#c9d2de', '#8a96a8'), .5) + [rect(50, y + 8, 28, 7, 3.5, '#4a5260'), rect(56, y + 18, 16, 6, 2, WHITE)]
    out.append(shine(30, 18, 6, 2.5, -10, .5))
    return out


def wastebasket():
    out = sp('M14 22H114L102 118Q102 122 98 122H30Q26 122 26 118Z', ('#9aa5b4', '#6f7a8a'))
    for i in range(7):
        x0 = 26 + i * 13
        out.append(seg(x0, 34, 34 + i * 10, 110, 4, '#c9d2de'))
    out += [rect(10, 16, 108, 14, 6, '#cfd7e2'), rect(10, 16, 108, 5, 2.5, '#e8edf3'), shine(26, 50, 3, 14, -6, .35)]
    return out


DRAW = {
    '270f': pencil, '2712': black_nib, '1f58b': fountain_pen, '1f58a': ballpen, '1f58c': paintbrush, '1f58d': crayon,
    '1f4dd': memo, '1fa8c': eraser, '1f4bc': briefcase, '1f4c1': folder, '1f4c2': open_folder, '1f5c2': dividers,
    '1f4c5': calendar, '1f4c6': tear_off, '1f5d2': spiral_notepad, '1f5d3': spiral_calendar, '1f4c7': card_index,
    '1f4c8': chart_up, '1f4c9': chart_down, '1f4ca': bar_chart, '1f4cb': clipboard, '1f4cc': pushpin,
    '1f4cd': round_pushpin, '1f4ce': paperclip, '1f587': linked_paperclips, '1f4cf': ruler, '1f4d0': triangle_ruler,
    '2702': scissors, '1f5c3': card_file_box, '1f5c4': file_cabinet, '1f5d1': wastebasket,
}
