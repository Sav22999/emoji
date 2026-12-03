"""SavEmojis Color — objects: book & paper, money, mail."""

from _objects_kit import *  # noqa: F401,F403

MONEY = ('#7fcf6a', '#4f9e44')
TEXT = '#b5bfcc'


def book(c, label=True, deco=None):
    out = [rect(30, 18, 82, 104, 8, '#c9b896'), rect(28, 16, 80, 100, 8, PAPER[0])]
    out += sr(16, 8, 84, 104, 8, c) + [rect(16, 8, 14, 104, 7, c[1]), rect(28, 8, 3, 104, 1.5, '#000000', .12)]
    if label:
        out += [rect(42, 26, 44, 22, 4, '#fff8ec'), rect(48, 32, 32, 3.5, 1.75, TEXT), rect(48, 40, 22, 3.5, 1.75, TEXT)]
    if deco:
        out += deco
    out += [shine(48, 70, 4, 18, 8, .3)]
    return out


def notebook_deco():
    c = ('#f06292', '#c83f6c')
    deco = [rect(36, 18, 56, 84, 6, '#ffd84d'), rect(40, 22, 48, 76, 4, c[0])]
    deco += [star(64, 60, 16, 7, '#ffd84d', 6, 2), circle(64, 60, 5, '#fff8ec')]
    for x, y in ((46, 30), (82, 30), (46, 90), (82, 90)):
        deco.append(circle(x, y, 4, '#ffd84d'))
    return book(c, False, deco)


def open_book():
    out = sp('M6 30Q34 18 64 32Q94 18 122 30V114Q94 104 64 116Q34 104 6 114Z', NAVY)
    out += [path('M12 24Q38 14 62 26V108Q38 98 12 106Z', PAPER[0]), path('M116 24Q90 14 66 26V108Q90 98 116 106Z', '#efe8d6')]
    for i in range(5):
        y = 38 + i * 12
        out += [path(f'M20 {y + 1}Q38 {y - 6} 54 {y + 2}V{y + 5}Q38 {y - 3} 20 {y + 4}Z', TEXT),
                path(f'M74 {y + 2}Q90 {y - 6} 108 {y + 1}V{y + 4}Q90 {y - 3} 74 {y + 5}Z', TEXT)]
    out += [rect(62, 26, 4, 84, 2, '#d9cfbb'), shine(26, 28, 8, 3, -18, .5)]
    return out


def books():
    out = []
    for y, c, x, w in ((86, RED, 12, 100), (56, BLUE, 20, 90), (26, GREEN, 8, 96)):
        out += sr(x, y, w, 28, 6, c) + [rect(x + w - 12, y + 4, 10, 20, 3, PAPER[0]), rect(x + 10, y + 10, w * .5, 4, 2, '#ffffff', .55),
                                        rect(x + 10, y + 17, w * .3, 4, 2, '#ffffff', .35)]
    return out


def composition():
    out = book(BLACK, False)
    for x, y, r in ((50, 30, 9), (76, 46, 7), (58, 80, 10), (86, 90, 6), (40, 60, 5), (88, 20, 5)):
        out.append(ellipse(x, y, r, r * .7, '#59616f', rotate=30))
    out += [rect(40, 40, 50, 26, 4, WHITE), rect(46, 48, 38, 3.5, 1.75, TEXT), rect(46, 56, 26, 3.5, 1.75, TEXT)]
    return out


def ledger():
    c = ('#ffc83a', '#e0961c')
    out = book(c, True)
    for y in range(18, 108, 12):
        out += [rect(10, y, 16, 6, 3, '#6f7a8a'), circle(25, y + 3, 2.5, '#2f3540')]
    return out


def page(curl=False):
    if curl:
        out = sp('M22 8H106V96Q106 110 92 116Q80 120 66 112L22 120Z', PAPER)
        out += [path('M66 112Q80 120 92 116Q106 110 106 96Q96 104 80 100Q70 98 66 112Z', '#e2d8c3')]
    else:
        out = sp('M22 8H86L106 28V120H22Z', PAPER) + [path('M86 8V28H106Z', '#d9cfbb')]
    for i, w in enumerate((48, 64, 58, 64, 40, 56)):
        out.append(rect(34, 36 + i * 11, w if (i or curl) else 40, 4.5, 2.25, TEXT))
    out.append(shine(34, 20, 8, 3, -20, .5))
    return out


def scroll():
    c = ('#f4dfae', '#d9b876')
    out = sp('M26 22H102V106H26Z', c)
    for i, w in enumerate((56, 48, 60, 40, 52)):
        out.append(rect(36, 34 + i * 12, w, 4.5, 2.25, '#c19a5a'))
    out += sr(14, 12, 100, 20, 10, c) + [circle(20, 22, 6, '#c19a5a'), circle(108, 22, 6, '#c19a5a')]
    out += sr(14, 98, 100, 20, 10, c) + [circle(20, 108, 6, '#c19a5a'), circle(108, 108, 6, '#c19a5a'),
                                         rect(26, 16, 80, 4, 2, WHITE, .5), rect(26, 102, 80, 4, 2, WHITE, .5)]
    return out


def newspaper():
    out = sp('M12 14H116V112Q116 118 110 118H18Q12 118 12 112Z', WHITEISH)
    out += [rect(20, 22, 88, 14, 3, '#2f3540'), rect(20, 44, 40, 30, 3, '#9fd2f5'), circle(32, 54, 5, '#ffd84d'),
            path('M20 74L34 60L44 68L60 56V74Z', '#5cc46a')]
    for i in range(4):
        out.append(rect(66, 46 + i * 8, 42, 4, 2, TEXT))
    for i in range(4):
        out += [rect(20, 82 + i * 8, 40, 4, 2, TEXT), rect(66, 82 + i * 8, 42, 4, 2, TEXT)]
    out.append(shine(26, 26, 6, 2, -10, .3))
    return out


def rolled_newspaper():
    def b():
        out = sr(18, 34, 92, 60, 30, WHITEISH)
        for i in range(4):
            out.append(rect(32, 46 + i * 9, 50, 4, 2, TEXT))
        out += [ellipse(102, 64, 12, 30, '#e2e8f0'), ellipse(102, 64, 7, 19, '#c9d2de'), ellipse(102, 64, 3, 8, '#9aa5b4')]
        out += [rect(56, 32, 12, 64, 3, '#f2445f'), shine(36, 40, 12, 3, -5, .5)]
        return out
    return tilted(-30, b)


def bookmark_tabs():
    out = []
    for y, c in ((20, RED), (42, ORANGE), (64, GREEN), (86, BLUE)):
        out += sr(84, y, 30, 16, 5, c)
    out += page()
    return out


def bookmark():
    out = sp('M34 8H94V116Q94 120 90 118L64 96L38 118Q34 120 34 116Z', RED)
    out += [rect(34, 8, 60, 12, 0, '#a8233c'), star(64, 54, 15, 7, '#ffd84d'), shine(46, 34, 3, 12, 0, .4)]
    return out


def label():
    def b():
        out = spoly([(30, 28), (96, 28), (120, 64), (96, 100), (30, 100)], 8, ('#ffc83a', '#e0961c'))
        out += [circle(96, 64, 7, '#fff8ec'), rect(40, 50, 40, 6, 3, '#c97d10'), rect(40, 64, 30, 6, 3, '#c97d10'),
                rect(40, 78, 36, 6, 3, '#c97d10'), shine(42, 38, 10, 3, -10, .5)]
        return out
    return tilted(-35, b) + line([(78, 52), (98, 22), (118, 12)], 3, '#c72a43')


def coin():
    out = sc(64, 64, 54, GOLD) + [circle(64, 64, 42, '#f5b92a'), circle(62, 62, 41, '#ffd84d')]
    out += [path(rounded_polygon(star_points(63, 63, 26, 11), 3), '#f0a91c'), shine(40, 38, 12, 6, -35, .55)]
    return out


def money_bag():
    c = ('#d9a35a', '#a8743a')
    out = sp('M64 30C100 30 116 72 114 92C112 112 96 120 64 120C32 120 16 112 14 92C12 72 28 30 64 30Z', c)
    out += sp('M44 8Q54 14 64 10Q74 14 84 8L76 34H52Z', c) + [rect(46, 30, 36, 8, 4, '#7a4a1e')]
    out += glyph_dollar(64, 82, 22, '#7a4a1e', 7) + [shine(36, 64, 7, 14, 25, .45)]
    return out


def treasure_chest():
    c = ('#b8763c', '#8f5424')
    out = sp('M14 50Q14 22 40 22H88Q114 22 114 50V58H14Z', c)
    out += sr(14, 58, 100, 58, 6, c) + [rect(14, 58, 100, 7, 3, '#7a4a1e')]
    for x in (26, 94):
        out += [rect(x, 24, 8, 92, 3, '#ffc83a')]
    out += [rect(14, 52, 100, 8, 3, '#ffc83a'), rect(14, 104, 100, 8, 3, '#ffc83a')]
    out += sr(54, 52, 20, 24, 5, GOLD) + [circle(64, 62, 3.5, '#45290c'), rect(62.5, 62, 3, 8, 1.5, '#45290c'),
                                          star(102, 40, 9, 4, WHITE), shine(40, 32, 10, 4, -15, .4)]
    return out


def banknote(glyph, c=MONEY, x=10, y=28):
    lt, dk = mix(c[0], '#ffffff', .4), mix(c[1], '#000000', .3)
    out = sr(x, y, 108, 68, 8, c) + [rect(x + 6, y + 6, 96, 56, 5, lt), rect(x + 10, y + 10, 88, 48, 4, c[0])]
    out += [circle(x + 54, y + 34, 20, lt)] + glyph(x + 54, y + 34, 13, dk)
    out += [circle(x + 22, y + 34, 5, lt), circle(x + 86, y + 34, 5, lt), shine(x + 18, y + 14, 8, 3, -10, .4)]
    return out


def banknote_stack(glyph, c):
    return [g(banknote(glyph, c), 'translate(4 14) rotate(-10 64 64)')] + banknote(glyph, c, 10, 30)


def money_wings():
    out = []
    for sx in (1, -1):
        wing = 'M50 62C38 28 16 14 4 16C10 22 10 28 6 32C14 32 18 38 14 44C22 44 26 50 22 56C32 56 38 62 38 70Z'
        tr = '' if sx == 1 else 'translate(128 0) scale(-1 1)'
        out += [path(wing, '#9aa5b4', transform=(tr + ' ' if tr else '') + 'translate(3 3)'),
                path(wing, '#eef2f7', transform=tr or None),
                path('M44 60C36 38 22 26 12 22C24 30 32 42 36 64Z', '#c9d2de', transform=tr or None)]
    out += [g(banknote(glyph_dollar), 'translate(64 74) scale(.78) rotate(-10) translate(-64 -62)')]
    return out


def credit_card():
    out = sr(6, 26, 116, 76, 10, NAVY) + [rect(6, 40, 116, 14, 0, '#1c3a80')]
    out += [rect(18, 62, 22, 16, 4, '#ffc83a'), rect(18, 69, 22, 2, 1, '#e0961c'), rect(28, 62, 2, 16, 1, '#e0961c')]
    out += [rect(18, 86, 56, 5, 2.5, '#a9c4f0'), circle(94, 82, 9, '#f2445f', .9), circle(106, 82, 9, '#ffc83a', .9),
            shine(26, 32, 12, 3, -8, .35)]
    return out


def receipt():
    zig = ''.join(f'L{106 - i * 8} {118 if i % 2 == 0 else 112}' for i in range(11))
    out = sp(f'M22 8H106V116{zig}L22 116Z', WHITEISH)
    for i, w in enumerate((40, 56, 48, 56, 36)):
        out += [rect(32, 20 + i * 11, w, 4.5, 2.25, TEXT), rect(88, 20 + i * 11, 10, 4.5, 2.25, TEXT)]
    out += [rect(32, 82, 66, 3, 1.5, '#6f7a8a'), rect(32, 92, 30, 6, 3, '#45290c'), rect(78, 92, 20, 6, 3, '#45290c')]
    return out


def chart_yen():
    out = sr(8, 8, 112, 112, 12, WHITEISH)
    for i in range(1, 4):
        out.append(rect(16, 16 + i * 24, 96, 2, 1, '#dde3ea'))
    out += line([(18, 100), (42, 80), (60, 88), (80, 58), (104, 34)], 8, GREEN[1]) + line([(16, 98), (40, 78), (58, 86), (78, 56), (102, 32)], 8, GREEN[0])
    out += glyph_yen(36, 40, 18, '#3a9a4a', 7)
    return out


def envelope(c=WHITEISH, tr=None):
    out = sr(8, 28, 112, 76, 8, c) + [path('M10 100L56 64Q64 58 72 64L118 100Z', '#e2e8f0'),
                                      path('M8 34Q8 28 16 30L58 64Q64 69 70 64L112 30Q120 28 120 34V36L72 72Q64 78 56 72L8 36Z', c[1]),
                                      path('M10 30L58 62Q64 66 70 62L118 30Z', WHITE), shine(22, 40, 8, 3, -20, .5)]
    return out


def email():
    out = envelope()
    cx, cy = 90, 90
    out += [circle(cx + 2, cy + 2, 25, BLUE[1]), circle(cx, cy, 25, BLUE[0]), band(cx, cy, 15, 5, 60, 380, WHITE),
            band(cx, cy, 6, 5, 0, 359.9, WHITE), seg(cx + 8.5, cy - 7, cx + 8.5, cy + 3, 5, WHITE), seg(cx + 8.5, cy + 3, cx + 13.5, cy + 5, 5, WHITE)]
    return out


def incoming():
    out = [g(envelope(), 'translate(70 68) rotate(-14) scale(.78) translate(-64 -64)')]
    for y, w in ((30, 22), (50, 30), (70, 24)):
        out.append(seg(12, y + 30, 12 + w, y + 30 - w * .25, 6, '#4fb3f0'))
    out += [seg(104, 10, 94, 20, 5, '#ffc83a'), seg(116, 18, 104, 24, 5, '#ffc83a'), seg(98, 2, 92, 14, 5, '#ffc83a')]
    return out


def envelope_arrow():
    out = [g(envelope(), 'translate(64 82) scale(.86) translate(-64 -64)')]
    out += sp('M50 4H78V26H92L64 54L36 26H50Z', RED)
    return out


def tray(up):
    out = []
    out += sp('M34 30H94V82H34Z', PAPER) + [rect(42, 40, 36, 4, 2, TEXT), rect(42, 50, 44, 4, 2, TEXT)]
    out += sp('M8 72H34L40 84H88L94 72H120V112Q120 118 114 118H14Q8 118 8 112Z', BLUE)
    out += [shine(18, 84, 3, 8, 0, .4)]
    if up:
        out += sp('M54 64V36H40L64 6L88 36H74V64Z', GREEN)
    else:
        out += sp('M54 2V30H40L64 62L88 30H74V2Z', GREEN)
    return out


def package():
    c = ('#e2a868', '#b97a3c')
    out = sp('M64 10L118 32V94L64 118L10 94V32Z', c)
    out += [path('M10 32L64 54V118L10 94Z', '#d39250'), path('M64 54L118 32V94L64 118Z', '#b97a3c'),
            path('M10 32L64 10L118 32L64 54Z', '#f0c088')]
    out += [path('M37 21L91 43L91 56L84 59L84 46L30 24Z', '#f6dcaa')]
    out += [path('M24 70L40 76V92L24 86Z', WHITE, .7), shine(40, 26, 10, 3, 20, .4)]
    return out


def mailbox(open_, flag_up):
    out = sr(56, 76, 14, 48, 4, WOOD)
    if flag_up:
        out += sr(96, 22, 6, 34, 3, RED) + sr(96, 22, 20, 14, 3, RED)
    out += sp('M16 50Q16 26 40 26H82Q106 26 106 50V84H16Z', NAVY) + [path('M16 50Q16 26 40 26Q64 26 64 50V84H16Z', '#5a8be8')]
    if open_:
        out += [path('M20 52Q20 32 40 32Q60 32 60 52V84H20Z', '#1c2f60'), rect(24, 56, 30, 22, 2, '#fbf7ee', ),
                path('M24 56L39 68L54 56Z', '#d9cfbb'), path('M16 84H64L54 112H6Z', '#5a8be8')]
    else:
        out += [ellipse(40, 52, 4, 6, '#2a50a8')]
        out += [rect(30, 60, 20, 4, 2, '#2a50a8')]
    if not flag_up:
        out += sr(96, 50, 30, 8, 3, RED)
    out.append(shine(30, 38, 6, 3, -30, .5))
    return out


def postbox():
    out = sp('M24 40Q24 14 64 14Q104 14 104 40V110H24Z', RED) + sr(16, 106, 96, 14, 5, DARK)
    out += sr(18, 30, 92, 12, 6, ('#d6334f', '#a82f45')) + [rect(42, 52, 44, 8, 4, '#4a1020'), rect(46, 72, 36, 22, 4, '#ffd84d'),
                                                            rect(50, 78, 28, 3, 1.5, '#c97d10'), rect(50, 85, 20, 3, 1.5, '#c97d10'),
                                                            shine(40, 30, 10, 4, -15, .45), shine(32, 70, 3, 14, 0, .35)]
    return out


def ballot_box():
    out = [g(sp('M44 4H84V52H44Z', PAPER) + check(64, 26, 22, GREEN[0], 7), 'rotate(8 64 30)')]
    out += sp('M12 48H116L108 118H20Z', ('#4fb3f0', '#2c8fd6')) + [rect(12, 44, 104, 14, 5, '#2c8fd6'), rect(34, 48, 60, 5, 2.5, '#1c4f80')]
    out += [rect(42, 72, 44, 28, 4, '#ffffff', .85), check(64, 86, 18, '#2c8fd6', 6), shine(24, 66, 4, 12, -5, .4)]
    return out


DRAW = {
    '1f4d4': notebook_deco, '1f4d5': lambda: book(RED), '1f4d6': open_book, '1f4d7': lambda: book(GREEN),
    '1f4d8': lambda: book(BLUE), '1f4d9': lambda: book(ORANGE), '1f4da': books, '1f4d3': composition, '1f4d2': ledger,
    '1f4c3': lambda: page(True), '1f4dc': scroll, '1f4c4': page, '1f4f0': newspaper, '1f5de': rolled_newspaper,
    '1f4d1': bookmark_tabs, '1f516': bookmark, '1f3f7': label, '1fa99': coin, '1f4b0': money_bag,
    '1fa8e': treasure_chest, '1f4b4': lambda: banknote_stack(glyph_yen, ('#f6b4c8', '#d9849e')),
    '1f4b5': lambda: banknote_stack(glyph_dollar, MONEY), '1f4b6': lambda: banknote_stack(glyph_euro, ('#9fc4f5', '#6a95d6')),
    '1f4b7': lambda: banknote_stack(glyph_pound, ('#c3a8f0', '#9478cc')), '1f4b8': money_wings, '1f4b3': credit_card,
    '1f9fe': receipt, '1f4b9': chart_yen, '2709': envelope, '1f4e7': email, '1f4e8': incoming, '1f4e9': envelope_arrow,
    '1f4e4': lambda: tray(True), '1f4e5': lambda: tray(False), '1f4e6': package, '1f4eb': lambda: mailbox(False, True),
    '1f4ea': lambda: mailbox(False, False), '1f4ec': lambda: mailbox(True, True), '1f4ed': lambda: mailbox(True, False),
    '1f4ee': postbox, '1f5f3': ballot_box,
}
