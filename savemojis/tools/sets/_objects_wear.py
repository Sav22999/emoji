"""SavEmojis Color — objects: clothing, bags, shoes, hats, jewels."""

from _objects_kit import *  # noqa: F401,F403


def glasses():
    out = []
    for x in (36, 92):
        out += sc(x, 64, 26, NAVY) + [circle(x, 64, 19, GLASS), circle(x, 64, 19, WHITE, .35),
                                      ellipse(x - 7, 56, 7, 4, WHITE, .7, -35)]
    out += sband(64, 66, 10, 7, 205, 335, NAVY) + [rect(2, 52, 10, 7, 3.5, NAVY[1]), rect(116, 52, 10, 7, 3.5, NAVY[1])]
    return out


def sunglasses():
    lens = 'M8 48H56Q60 48 58 58C56 78 46 88 32 88C18 88 8 76 8 58Q8 48 8 48Z'
    out = sr(4, 40, 120, 10, 5, BLACK)
    for dx, sx in ((0, 1), (128, -1)):
        tr = f'translate({dx} 0) scale({sx} 1)'
        out += [path(lens, BLACK[1], transform=f'translate({dx + 3 * sx} 3) scale({sx} 1)'), path(lens, '#3a4152', transform=tr),
                path('M14 54H50Q52 54 50 60C46 74 38 80 30 80C20 80 14 72 14 60Z', '#4d5670', transform=tr)]
    out += [ellipse(24, 58, 8, 3.5, WHITE, .5, -28), ellipse(80, 58, 8, 3.5, WHITE, .5, -28)]
    return out


def goggles():
    out = sr(4, 54, 120, 18, 9, ORANGE) + [rect(4, 58, 120, 4, 2, '#ffc06a')]
    out += sr(12, 36, 104, 56, 26, DARK)
    for x in (20, 68):
        out += [rect(x, 44, 40, 40, 18, '#5cc8f5'), rect(x, 44, 40, 20, 18, '#8ad9fa'),
                ellipse(x + 12, 54, 8, 4, WHITE, .65, -32)]
    out += [rect(58, 58, 12, 12, 4, DARK[0])]
    return out


COAT = 'M44 10H84L110 24Q116 28 116 36V96Q116 100 112 100H102V112Q102 116 98 116H30Q26 116 26 112V100H16Q12 100 12 96V36Q12 28 18 24Z'


def coat(c, inner, lapel, buttons=None, pockets=False):
    out = sp(COAT, c) + [seg(27, 44, 27, 96, 3, c[1]), seg(101, 44, 101, 96, 3, c[1])]
    out += [path('M44 10H84L64 54Z', inner[0]), path('M54 10H74L64 30Z', inner[1])]
    out += [path('M44 10L64 54L52 62L38 30Z', lapel), path('M84 10L64 54L76 62L90 30Z', lapel),
            seg(64, 56, 64, 114, 3, c[1])]
    if pockets:
        out += [rect(32, 82, 22, 6, 3, c[1]), rect(74, 82, 22, 6, 3, c[1]), rect(78, 66, 14, 4, 2, c[1]),
                rect(84, 58, 4, 10, 2, '#4fb3f0')]
    for y in (66, 82, 98) if buttons else ():
        out += [circle(70, y, 3.5, buttons)]
    out.append(shine(34, 34, 10, 5, -40, .45))
    return out


def lab_coat():
    return coat(WHITEISH, BLUE, '#e2e8f0', '#9aa5b4', True)


def coat_brown():
    return coat(('#b8763c', '#8f5424'), ('#f2445f', '#c72a43'), '#9a5f2c', '#4a2e1a')


def safety_vest():
    d = 'M38 10H52L64 46L76 10H90L98 26Q106 32 106 42V110Q106 116 100 116H28Q22 116 22 110V42Q22 32 30 26Z'
    out = sp(d, ('#ff8a1f', '#d9611a'))
    out += [rect(22, 74, 84, 10, 2, '#f4f86a'), rect(22, 94, 84, 10, 2, '#f4f86a'),
            seg(42, 18, 50, 70, 8, '#f4f86a'), seg(86, 18, 78, 70, 8, '#f4f86a'),
            seg(64, 50, 64, 114, 3, '#d9611a'), shine(34, 40, 6, 12, 15, .4)]
    return out


def necktie():
    out = spoly([(26, 6), (60, 14), (56, 44), (18, 36)], 5, WHITEISH) + spoly([(102, 6), (68, 14), (72, 44), (110, 36)], 5, WHITEISH)
    out += spoly([(52, 18), (76, 18), (72, 38), (56, 38)], 4, RED)
    out += spoly([(56, 40), (72, 40), (84, 98), (64, 122), (44, 98)], 5, RED)
    for y in (58, 78, 98):
        out.append(seg(54, y + 8, 74, y - 4, 5, '#ffd84d'))
    out += [shine(60, 24, 4, 2.5, -30, .5)]
    return out


TSHIRT = ('M46 14Q64 30 82 14L116 32Q120 35 118 40L108 60Q106 64 102 62L92 57V110Q92 114 88 114H40Q36 114 36 110V57L26 62'
          'Q22 64 20 60L10 40Q8 35 12 32Z')


def tshirt(c=BLUE, deco=True):
    out = sp(TSHIRT, c) + [path('M46 14Q64 30 82 14Q64 22 46 14Z', c[1]), band(64, 10, 18, 4, 30, 150, c[1])]
    if deco:
        out += [star(64, 74, 16, 7, '#ffd84d', 5, 2)]
    out += [seg(36, 57, 36, 70, 3, c[1]), seg(92, 57, 92, 70, 3, c[1]), shine(30, 34, 10, 5, -35, .45)]
    return out


def jeans():
    d = 'M30 12H98L106 112Q106 116 102 116H76Q72 116 72 112L64 48L56 112Q56 116 52 116H26Q22 116 22 112Z'
    out = sp(d, NAVY) + [rect(30, 12, 68, 10, 3, NAVY[1]), circle(64, 17, 3, '#ffc83a'),
                         seg(64, 24, 64, 44, 2.5, '#6f97ea'), band(42, 22, 10, 3, 0, 90, '#6f97ea'),
                         band(86, 22, 10, 3, 90, 180, '#6f97ea'), shine(34, 46, 4, 18, 8, .35)]
    return out


def scarf():
    """🧣 a knitted red scarf: wound round in a loop at the top, the two ends hanging down with yellow stripes and a
    fringe."""
    c = ('#e9493f', '#b8302a')
    y_ = '#ffd84d'
    out = [ellipse(64, 30, 30, 16, c[1]), ellipse(64, 30, 18, 7, '#7a1e1a')]
    left = 'M40 34Q50 42 60 40L58 108H38Z'
    right = 'M64 40Q74 40 84 34L100 102L82 108Z'
    out += shaded_path(right, c) + shaded_path(left, c)
    out += [path('M40 74H59L58.6 82H39.2Z', y_), path('M39.2 90H58.4L58.2 98H38.8Z', y_),
            path('M70.5 72L91.5 66L93.4 74L72.4 80Z', y_), path('M74.2 88L95.2 82L97.1 90L76.1 96Z', y_)]
    out += [path('M34 32C34 18 48 12 64 12C80 12 94 18 94 32C94 40 82 46 64 46C46 46 34 40 34 32Z', c[0]),
            path('M44 30C44 24 52 20 64 20C76 20 84 24 84 30C80 34 72 36 64 36C56 36 48 34 44 30Z', '#7a1e1a', .55),
            path('M34 32C34 40 46 46 64 46C82 46 94 40 94 32C90 38 80 42 64 42C48 42 38 38 34 32Z', c[1])]
    for i in range(5):
        out.append(rect(38.5 + i * 4.2, 107, 3, 11, 1.5, c[1]))
    for i in range(5):
        x = 83 + i * 3.6; y = 107 - i * 1.25
        out.append(rect(x, y, 3, 11, 1.5, c[1], rotate=(-14, x + 1.5, y)))
    out += [gloss(46, 20, 9, 3, -12, .45), gloss(44, 58, 3, 10, 0, .3)]
    return out
def glove(c):
    out = sr(40, 92, 48, 24, 6, (c[1], c[1])) + [rect(40, 92, 48, 8, 4, '#ffffff', .3)]
    for x, y, h in ((40, 26, 40), (52, 16, 46), (64, 18, 44), (76, 28, 36)):
        out += sr(x, y, 12, h, 6, c)
    out += sr(40, 44, 48, 56, 16, c)
    out += [rect(29, 61, 14, 34, 7, c[1], rotate=(-32, 43, 91)), rect(26, 58, 14, 34, 7, c[0], rotate=(-32, 40, 88)),
            shine(52, 58, 5, 12, 0, .35)]
    return out


def gloves():
    return [g(glove(('#3a9a4a', '#2a7438')), 'translate(78 10) rotate(14) scale(.85) translate(-64 0)'),
            g(glove(GREEN), 'translate(48 14) rotate(-10) scale(.88) translate(-64 0)')]


def sock(c, stripe):
    d = 'M46 14H82V72Q82 80 76 88L58 110Q48 122 34 112Q22 102 32 90L46 74Z'
    out = sp(d, c) + [path('M58 110Q48 122 34 112Q24 104 30 94L46 108Z', c[1]),
                      rect(44, 8, 40, 16, 6, WHITE), rect(46, 34, 36, 7, 2, stripe), rect(46, 48, 36, 7, 2, stripe)]
    return out


def socks():
    return [g(sock(('#d6455d', '#a82f45'), '#ffd84d'), 'translate(24 2) scale(.9)'), g(sock(RED, '#ffd84d'), 'translate(-8 6) scale(.92)'),
            shine(42, 40, 4, 10, 0, .35)]


def dress():
    d = 'M46 8H54Q64 22 74 8H82L86 38Q82 46 78 48L106 110Q108 116 100 116H28Q20 116 22 110L50 48Q46 46 42 38Z'
    out = sp(d, TEAL) + [rect(46, 44, 36, 8, 4, '#ffd84d'), circle(64, 48, 5, '#ff8fb3'),
                         path('M60 56L50 112H58Z', TEAL[1]), path('M70 56L80 112H72Z', TEAL[1]), shine(52, 24, 4, 9, 10, .45)]
    return out


def kimono():
    d = 'M38 12H90L122 28V76Q122 80 118 80H96V112Q96 116 92 116H36Q32 116 32 112V80H10Q6 80 6 76V28Z'
    c = ('#f06292', '#c83f6c')
    out = sp(d, c) + [seg(32, 30, 32, 78, 3, c[1]), seg(96, 30, 96, 78, 3, c[1]),
                      seg(76, 12, 56, 112, 6, c[1]), seg(52, 12, 72, 60, 9, WHITE), seg(78, 12, 60, 54, 9, '#ffe0ea')]
    out += sr(32, 58, 64, 20, 4, ('#7b55e0', '#5a3cb0')) + [rect(32, 66, 64, 4, 2, '#ffd84d')]
    for x, y in ((18, 44), (110, 46), (46, 94), (84, 100)):
        out += [circle(x, y, 5, WHITE, .85), circle(x, y, 2, '#ffd84d')]
    out.append(shine(22, 36, 9, 4, -25, .4))
    return out


def sari():
    """🥻 a sari shown as worn: a short-sleeved purple blouse, the green skirt in pleats with a gold hem, and the
    long end (the pallu) thrown from one shoulder across the body and down the side, edged in gold."""
    blouse = ('#7b55e0', '#5a3cb0')
    skirt = ('#22a884', '#14805f')
    pallu = ('#ff7a45', '#d9572a')
    gold = '#ffc83a'
    out = shaded_path('M44 10H84L102 24L96 36L86 32V44H42V32L32 36L26 24Z', blouse)
    out += shaded_path('M42 44H86L104 112Q104 118 98 118H30Q24 118 24 112Z', skirt)
    for x0, x1 in ((54, 50), (62, 60), (70, 70)):
        out.append(thick((x0, 52), (x1, 114), 2.6, skirt[1]))
    out += [path('M25 108H103L104 112Q104 118 98 118H30Q24 118 24 112Z', gold)]
    d = 'M40 10L58 10L104 58L106 108Q106 114 100 114L90 114L88 66L38 26Z'
    out += shaded_path(d, pallu)
    out += [path('M40 10L46 10L94 62L94 114L90 114L88 66L38 26Z', gold), path('M100 58L104 58L106 108Q106 114 100 114Z', gold)]
    for x, y in ((62, 30), (72, 42), (82, 54), (97, 74), (98, 92)):
        out.append(path(f'M{x} {y - 3}L{x + 3} {y}L{x} {y + 3}L{x - 3} {y}Z', gold))
    out += [gloss(56, 18, 4, 2.5, 0, .5), gloss(36, 70, 3, 12, 14, .3)]
    return out
def swimsuit():
    d = 'M38 8H50Q54 34 64 34Q74 34 78 8H90Q88 44 98 70Q86 86 74 100V112Q74 116 70 116H58Q54 116 54 112V100Q42 86 30 70Q40 44 38 8Z'
    out = sp(d, NAVY) + [path('M34 56Q64 70 94 56L96 66Q64 80 32 66Z', '#ffd84d'), shine(42, 30, 3.5, 10, 0, .45)]
    return out


def briefs():
    d = 'M12 30H116V48Q92 56 80 92Q78 98 72 98H56Q50 98 48 92Q36 56 12 48Z'
    out = sp(d, ('#3d6fd6', '#2a50a8')) + [rect(12, 30, 104, 12, 4, '#ffffff', .85), rect(12, 34, 104, 3, 1.5, '#9aa5b4'),
                                          shine(30, 50, 8, 4, -20, .4)]
    return out


def shorts():
    d = 'M22 24H106L114 96Q114 100 110 100H74Q70 100 70 96L64 56L56 96Q56 100 52 100H18Q14 100 14 96Z'
    out = sp(d, ORANGE) + [rect(22, 24, 84, 12, 4, ORANGE[1]), seg(58, 36, 52, 52, 3, WHITE), seg(70, 36, 76, 52, 3, WHITE),
                           seg(64, 38, 64, 56, 3, ORANGE[1]), rect(16, 86, 40, 6, 3, WHITE, .8), rect(72, 86, 40, 6, 3, WHITE, .8),
                           shine(32, 48, 4, 12, 6, .4)]
    return out


def bikini():
    c = ('#ffc83a', '#ef9a1c')
    out = line([(14, 18), (44, 20), (64, 46), (84, 20), (114, 18)], 3, c[1]) + [rect(10, 48, 108, 4, 2, c[1])]
    for x in (44, 84):
        out += spoly([(x - 20, 54), (x + 18, 54), (x, 18)], 6, c) + [circle(x - 4, 44, 3, '#f2445f'), circle(x + 4, 38, 2.5, '#f2445f')]
    out += sp('M28 70H100V78Q82 82 74 112H54Q46 82 28 78Z', c) + [circle(56, 84, 3, '#f2445f'), circle(72, 90, 3, '#f2445f')]
    return out


def blouse():
    d = ('M44 12Q64 24 84 12L112 26Q118 30 118 38L120 100Q120 106 114 106H104Q98 106 98 100L94 58V110Q94 116 88 116H40Q34 116 34 110'
         'V58L30 100Q30 106 24 106H14Q8 106 8 100L10 38Q10 30 16 26Z')
    c = ('#ff8fb3', '#e0608a')
    out = sp(d, c) + [path('M44 12Q54 34 64 26Q74 34 84 12Q64 24 44 12Z', WHITE), path('M44 12Q54 34 64 26L60 18Z', '#ffe0ea'),
                      seg(64, 30, 64, 114, 2.5, c[1])]
    for y in (44, 64, 84):
        out.append(circle(64, y, 3.5, WHITE))
    out += [rect(98, 92, 22, 6, 3, '#ffe0ea'), rect(8, 92, 22, 6, 3, '#ffe0ea'), shine(28, 38, 9, 4, -30, .45)]
    return out


def fan():
    """🪭 a folding fan, open over 120 degrees (so it stays inside the grid), the sticks meeting at the pivot."""
    cx, cy, r, a0, a1, n = 64, 104, 68, 210, 330, 12
    step = (a1 - a0) / n
    out = [path(arc_path(cx, cy, r, a0, a1), '#b8302a', transform='translate(3 3)')]
    for i in range(n):
        out.append(path(arc_path(cx, cy, r, a0 + i * step, a0 + (i + 1) * step), '#e9493f' if i % 2 else '#f26a5a'))
    out += [band(cx, cy, r * .82, 9, a0 + 2, a1 - 2, '#ffd84d'), band(cx, cy, r * .52, 4, a0 + 6, a1 - 6, '#ffd84d', .7)]
    for i in range(n + 1):
        x, y = polar(cx, cy, r * .44, a0 + i * step)
        out.append(seg(cx, cy, x, y, 3.5, '#7a3a1a'))
    out += [circle(cx, cy, 8, '#ffd84d'), circle(cx, cy, 3, '#b8302a'), shine(40, 52, 11, 5, -30, .4)]
    return out


def purse():
    d = 'M24 50H104Q114 50 112 62L106 104Q104 116 92 116H36Q24 116 22 104L16 62Q14 50 24 50Z'
    out = sp(d, PINK) + sr(18, 44, 92, 12, 6, GOLD) + sc(57, 36, 7, GOLD) + sc(71, 36, 7, GOLD)
    out += [circle(64, 84, 9, '#ffd2e1'), circle(64, 84, 4, '#e0608a'), shine(34, 66, 8, 5, -30, .45)]
    return out


def handbag():
    out = sband(64, 50, 28, 8, 180, 360, LEATHER)
    out += sp('M28 50H100L114 106Q116 116 106 116H22Q12 116 14 106Z', ('#e8813a', '#c0602a'))
    out += [path('M26 56H102L98 74Q64 86 30 74Z', '#c0602a'), rect(58, 70, 12, 12, 3, GOLD[0]), rect(62, 74, 4, 4, 1, GOLD[1]),
            shine(34, 92, 5, 10, 15, .4)]
    return out


def clutch():
    out = sr(10, 42, 108, 64, 12, PURPLE)
    out += [path('M10 54Q10 42 22 42H106Q118 42 118 54L68 86Q64 89 60 86Z', '#b48ef0'), circle(64, 80, 7, GOLD[1]),
            circle(63, 79, 6, GOLD[0]), shine(28, 52, 9, 4, -15, .5)]
    return out


def bag(x, y, w, h, c, handle):
    out = sband(x + w / 2, y + 2, w * .26, 5, 180, 360, (handle, handle))
    out += sr(x, y, w, h, 6, c) + [rect(x, y, w, 8, 4, c[1])]
    return out


def shopping_bags():
    return (bag(46, 34, 66, 80, BLUE, '#2a6ca8') + bag(14, 50, 58, 66, PINK, '#b8406a')
            + [heart(43, 86, 13, WHITE, .9), shine(24, 66, 4, 8, 10, .45)])


def backpack():
    c = ('#e9493f', '#b8302a')
    out = sband(64, 24, 13, 7, 180, 360, DARK) + sr(22, 22, 84, 96, 28, c)
    out += sr(34, 70, 60, 40, 12, ('#ff6b5e', '#b8302a')) + [rect(42, 78, 44, 4, 2, '#ffd84d'), rect(60, 80, 8, 8, 3, '#ffd84d')]
    out += [path('M30 46Q64 34 98 46V56Q64 44 30 56Z', c[1]), shine(38, 38, 9, 5, -30, .45)]
    return out


def thong_sandal():
    def b():
        sole = 'M64 6C88 6 98 26 96 50C94 68 88 76 90 96C92 116 80 124 64 124C48 124 36 116 38 96C40 76 34 68 32 50C30 26 40 6 64 6Z'
        out = sp(sole, ('#ffc83a', '#d98a1c')) + [path(sole, '#ff9a2e', transform='translate(64 64) scale(.82) translate(-64 -66)')]
        out += line([(42, 66), (62, 28), (86, 66)], 8, BLUE[1]) + line([(42, 64), (62, 26), (86, 64)], 6, BLUE[0])
        out += [circle(62, 27, 5, '#2a6ca8'), shine(50, 30, 8, 4, -50, .45)]
        return out
    return tilted(28, b)


def shoe_sole(y, x0=6, x1=120, c=('#4a2e1a', '#2f1d10')):
    return sr(x0, y, x1 - x0, 10, 5, c)


def mens_shoe():
    d = 'M8 92C8 76 22 70 38 66L58 58Q64 46 78 46H106Q120 46 120 60V96Q120 104 112 104H16Q8 104 8 96Z'
    out = sp(d, LEATHER) + shoe_sole(98) + [rect(100, 98, 20, 18, 4, '#2f1d10')]
    out += [path('M58 58Q64 46 78 46H92Q80 52 72 66Z', '#3a2210')]
    for i in range(3):
        out.append(seg(56 + i * 8, 62 - i * 3, 64 + i * 8, 68 - i * 3, 3, '#f0d8b0'))
    out += [band(46, 86, 30, 3, 220, 300, '#c88a52'), shine(24, 80, 10, 4, -20, .5)]
    return out


def running_shoe():
    d = 'M8 88C8 72 24 68 40 64L60 52Q68 40 82 42L106 46Q120 48 120 62V94Q120 100 114 100H14Q8 100 8 94Z'
    out = sp(d, BLUE) + sr(4, 92, 118, 16, 8, WHITEISH) + [rect(4, 100, 118, 4, 2, '#ff9a2e')]
    out += [path('M30 82Q64 92 108 60L112 70Q70 100 30 92Z', '#ff9a2e')]
    out += [path('M62 52Q70 42 82 44L94 46Q84 50 76 62Z', '#26324a')]
    for i in range(3):
        out.append(seg(58 + i * 8, 58 - i * 3, 66 + i * 8, 64 - i * 3, 3.5, WHITE))
    out += [rect(104, 50, 14, 20, 6, '#26324a', .5), shine(24, 76, 10, 4, -20, .5)]
    return out


def hiking_boot():
    d = 'M10 92C10 80 22 74 36 70L50 64V22Q50 12 60 12H96Q106 12 106 22V60L118 72V100Q118 106 112 106H16Q10 106 10 100Z'
    out = sp(d, ('#b8763c', '#8f5424')) + sr(6, 98, 116, 16, 6, DARK)
    for x in range(14, 120, 14):
        out.append(rect(x, 110, 8, 6, 2, DARK[1]))
    out += [rect(48, 10, 60, 14, 7, '#5a3a20'), path('M50 64L36 70Q24 74 18 84H40Q52 80 56 70Z', '#8f5424')]
    for y in (34, 48, 62):
        out += line([(52, y), (62, y + 6)], 3.5, '#f2445f') + [circle(52, y, 3, '#cfd7e2')]
    out += [shine(64, 34, 4, 12, 0, .4)]
    return out


def flat_shoe():
    d = 'M8 94Q8 76 28 72Q52 70 70 78Q84 82 98 74Q112 68 118 80V100Q118 106 112 106H14Q8 106 8 100Z'
    out = sp(d, NAVY) + [path('M44 76Q70 80 84 80Q100 76 110 72Q114 74 114 82Q90 90 60 86Q48 84 44 76Z', '#26324a')]
    out += shoe_sole(100, 6, 120, ('#2a50a8', '#1c3a80'))
    out += [ellipse(32, 76, 8, 5, '#ff8fb3', rotate=-20), ellipse(46, 76, 8, 5, '#ff8fb3', rotate=20), circle(39, 76, 4, '#e0608a'),
            shine(20, 86, 6, 3, -20, .5)]
    return out


def high_heel():
    body = 'M6 104Q4 90 20 86Q40 82 58 92Q70 98 82 86L102 58Q108 50 114 52Q122 56 120 66L112 100Q110 106 104 106H12Q6 106 6 104Z'
    out = sp('M98 100L112 100L108 124H102Z', RED) + sp(body, RED)
    out += [path('M58 92Q70 98 82 86L102 58Q106 54 110 56Q102 80 96 90Q84 104 66 100Q60 98 58 92Z', '#8f1d32'),
            rect(6, 102, 104, 5, 2.5, '#8f1d32'), shine(22, 92, 8, 3, -15, .55)]
    return out


def sandal():
    c = ('#e8813a', '#c0602a')
    out = sp('M98 98L110 96L106 124H100Z', c) + sp('M6 108Q4 100 16 100Q48 100 76 90L102 64Q112 56 118 64Q122 70 118 80L110 100Q100 108 70 110H12Q6 110 6 108Z', c)
    out += sband(30, 106, 16, 8, 200, 340, ('#ffc83a', '#d98a1c')) + sband(66, 104, 18, 7, 210, 330, ('#ffc83a', '#d98a1c'))
    out += sband(102, 70, 14, 7, 160, 360, ('#ffc83a', '#d98a1c')) + [circle(30, 88, 5, '#f2445f')]
    return out


def ballet_slipper(c):
    out = sp('M64 8C84 8 92 30 90 62C88 96 80 120 64 120C48 120 40 96 38 62C36 30 44 8 64 8Z', c)
    out += [ellipse(64, 76, 16, 30, '#e0608a'), ellipse(64, 70, 13, 24, '#c84a74'), ellipse(52, 26, 4, 8, WHITE, .5, 10)]
    return out


def ballet_shoes():
    c = ('#ffb3cb', '#e88aa8')
    out = [g(ballet_slipper(c), 'translate(84 64) rotate(18) scale(.8) translate(-64 -64)'),
           g(ballet_slipper(c), 'translate(46 62) rotate(-14) scale(.8) translate(-64 -64)')]
    out += [path('M60 86C70 100 90 104 100 120L94 122C84 110 68 104 58 92Z', '#ff8fb3'),
            path('M66 86C56 104 36 110 28 124L22 120C32 106 50 98 60 84Z', '#ff8fb3')]
    return out


def womans_boot():
    d = 'M66 6H106V100L104 122H94L92 106H20Q8 106 8 96Q8 86 24 82L58 74Q66 72 66 62Z'
    c = ('#8a4fd0', '#6436a8')
    out = sp(d, c) + [rect(64, 4, 44, 12, 6, '#b48ef0'), rect(6, 100, 90, 7, 3.5, '#4a2a80'),
                      seg(86, 20, 86, 96, 3, '#ffd84d'), shine(76, 40, 4, 16, 0, .4)]
    return out


def hair_pick():
    out = []
    for x in range(31, 96, 13):
        out += sr(x, 8, 7, 70, 3.5, DARK)
    out += sr(26, 66, 76, 16, 8, ('#e9493f', '#b8302a'))
    out += sr(42, 76, 44, 44, 16, ('#e9493f', '#b8302a')) + [circle(64, 98, 9, '#b8302a'), circle(62, 96, 6, '#ffd84d'),
                                                           shine(52, 88, 5, 3, -30, .45)]
    return out


def crown():
    pts = [(10, 40), (38, 68), (64, 24), (90, 68), (118, 40), (106, 98), (22, 98)]
    out = spoly(pts, 6, GOLD) + sr(18, 92, 92, 22, 7, GOLD)
    out += [path(rounded_polygon([(64, 36), (80, 66), (64, 88), (48, 66)], 3), '#ffe07a'),
            circle(64, 103, 6, '#f2445f'), circle(38, 103, 5, '#4fb3f0'), circle(90, 103, 5, '#5cc46a')]
    for x, y in ((10, 40), (64, 24), (118, 40)):
        out += sc(x, y, 7, ('#f2445f', '#c72a43'), .6)
    out += [shine(30, 70, 6, 10, 30, .45)]
    return out


def womans_hat():
    out = se(64, 86, 60, 22, ('#f6d27a', '#d9aa45'))
    out += sp('M32 82C32 46 44 30 64 30C84 30 96 46 96 82Q64 92 32 82Z', ('#f6d27a', '#d9aa45'))
    out += [path('M32 68Q64 78 96 68L96 80Q64 90 32 80Z', '#f06292'), circle(90, 72, 9, '#ff8fb3'), circle(90, 72, 4, '#ffd84d'),
            circle(80, 76, 6, '#ffb3cb'), shine(46, 46, 6, 10, 20, .45)]
    return out


def top_hat():
    out = se(64, 104, 58, 14, BLACK) + sp('M30 18Q30 12 36 12H92Q98 12 98 18L94 100Q64 110 34 100Z', BLACK)
    out += [ellipse(64, 15, 30, 6, '#454d5c'), path('M33 78Q64 86 95 78L94 94Q64 102 34 94Z', '#f2445f'),
            shine(42, 40, 4, 16, 2, .3)]
    return out


def grad_cap():
    out = sp('M30 62V92Q64 112 98 92V62Z', BLACK)
    out += spoly([(64, 22), (122, 48), (64, 76), (6, 48)], 6, BLACK) + [path(rounded_polygon([(64, 28), (110, 48), (64, 70), (18, 48)], 5), '#3f4756')]
    out += line([(64, 48), (102, 62), (102, 92)], 4, '#ffc83a') + [rect(97, 88, 10, 18, 4, '#ffc83a'), circle(64, 48, 5, '#ffc83a'),
                                                                    shine(40, 44, 10, 4, -20, .3)]
    return out


def billed_cap():
    c = ('#3d6fd6', '#2a50a8')
    out = sp('M2 88Q4 76 30 76H64V92H12Q2 92 2 88Z', ('#2a50a8', '#1c3a80'))
    out += sp('M24 84C24 46 44 26 70 26C96 26 118 46 118 84Q118 92 110 92H32Q24 92 24 84Z', c)
    out += [seg(70, 30, 70, 88, 3, c[1]), seg(96, 40, 104, 88, 3, c[1]), circle(70, 26, 5, '#ffd84d'),
            path('M24 84Q24 74 30 70H64V90Q40 92 24 84Z', '#ffffff', .2), shine(46, 46, 8, 12, 30, .4)]
    return out


def military_helmet():
    c = ('#6f8a3a', '#4f6526')
    out = se(64, 90, 60, 16, c) + sp('M16 88C16 48 36 24 64 24C92 24 112 48 112 88Q64 100 16 88Z', c)
    for x, y, r in ((44, 50, 8), (78, 42, 7), (90, 70, 9), (56, 76, 7), (30, 72, 5)):
        out.append(ellipse(x, y, r * 1.3, r, '#4f6526', rotate=-20))
    out += [band(64, 88, 50, 4, 190, 350, '#3d4f1c'), shine(40, 42, 8, 12, 30, .4)]
    return out


def rescue_helmet():
    c = WHITEISH
    out = se(64, 92, 60, 16, c) + sp('M18 90C18 48 38 22 64 22C90 22 110 48 110 90Q64 102 18 90Z', c)
    out += [rect(56, 38, 16, 42, 4, '#f2445f'), rect(43, 51, 42, 16, 4, '#f2445f'), path('M18 90Q64 102 110 90L112 96Q64 108 16 96Z', '#c9d2de'),
            shine(38, 44, 8, 13, 30, .5)]
    return out


def prayer_beads():
    out = []
    for i in range(20):
        a = 110 + i * 16
        x, y = polar(64, 52, 40, a)
        out += [circle(x + 1.5, y + 1.5, 7, '#7f4519'), circle(x, y, 7, '#c98a4b')]
    out += sc(64, 96, 9, ('#c98a4b', '#7f4519'))
    out += sp('M58 104H70L78 124H50Z', ('#f2445f', '#c72a43'))
    return out


def lipstick():
    out = sp('M50 58V30Q50 20 60 16L80 8V58Z', RED) + [path('M70 12L80 8V58H70Z', '#c72a43')]
    out += sr(44, 56, 40, 16, 4, GOLD) + sr(40, 70, 48, 50, 8, BLACK)
    out += [rect(44, 76, 6, 36, 3, WHITE, .2), shine(58, 28, 3, 8, 15, .5)]
    return out


def ring():
    out = [band(66, 82, 34, 12, 0, 359.9, GOLD[1]), band(64, 79, 34, 12, 0, 359.9, GOLD[0])]
    out += spoly([(48, 34), (80, 34), (90, 46), (64, 70), (38, 46)], 3, ('#9fe0ff', '#5ab4e6'))
    out += [path('M48 34H80L90 46H38Z', '#d6f2ff'), path('M64 70L52 46H76Z', '#c3ebff'), shine(56, 40, 5, 2.5, -20, .8),
            band(64, 79, 34, 4, 190, 250, WHITE, .5)]
    return out


def gem():
    pts = [(36, 18), (92, 18), (120, 50), (64, 118), (8, 50)]
    out = spoly(pts, 5, ('#4fc3f7', '#2a8fcf'))
    out += [path('M36 18H92L120 50H8Z', '#8fdcff'), path('M36 18L48 50H80L92 18Z', '#c3ecff'),
            path('M48 50L64 118L80 50Z', '#73d0fa'), path('M8 50L64 118L48 50Z', '#3aa9e6'), path('M120 50L64 118L80 50Z', '#2a8fcf'),
            shine(42, 30, 8, 4, -20, .7)]
    return out


DRAW = {
    '1f453': glasses, '1f576': sunglasses, '1f97d': goggles, '1f97c': lab_coat, '1f9ba': safety_vest, '1f454': necktie,
    '1f455': tshirt, '1f456': jeans, '1f9e3': scarf, '1f9e4': gloves, '1f9e5': coat_brown, '1f9e6': socks, '1f457': dress,
    '1f458': kimono, '1f97b': sari, '1fa71': swimsuit, '1fa72': briefs, '1fa73': shorts, '1f459': bikini, '1f45a': blouse,
    '1faad': fan, '1f45b': purse, '1f45c': handbag, '1f45d': clutch, '1f6cd': shopping_bags, '1f392': backpack,
    '1fa74': thong_sandal, '1f45e': mens_shoe, '1f45f': running_shoe, '1f97e': hiking_boot, '1f97f': flat_shoe,
    '1f460': high_heel, '1f461': sandal, '1fa70': ballet_shoes, '1f462': womans_boot, '1faae': hair_pick, '1f451': crown,
    '1f452': womans_hat, '1f3a9': top_hat, '1f393': grad_cap, '1f9e2': billed_cap, '1fa96': military_helmet,
    '26d1': rescue_helmet, '1f4ff': prayer_beads, '1f484': lipstick, '1f48d': ring, '1f48e': gem,
}
