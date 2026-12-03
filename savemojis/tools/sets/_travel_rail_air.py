"""SavEmojis Color — trains, boats, aircraft and the things around them (see travel.py). Side views face right."""

from ._travel_kit import *  # noqa: F401,F403

LOCO = ('#3d4a5c', '#28323f')


def rails(y=116):
    return [rect(4, y, 120, 5, 2.5, '#8792a2'), rect(4, y, 120, 2, 1, '#c9d2de')]


def bogie(x, y=100, r=7.5):
    return wheel(x - 9, y, r) + wheel(x + 9, y, r)


# ---------------------------------------------------------------- trains (side)

def locomotive():
    out = [circle(74, 12, 8, '#dfe6ee'), circle(88, 8, 7, '#dfe6ee'), circle(62, 16, 6, '#dfe6ee'),
           rect(86, 20, 17, 7, 3, LOCO[1]), rect(88, 24, 12, 26, 3, LOCO[0])]
    out += sr(40, 46, 68, 42, 16, LOCO)
    out += [rect(56, 46, 5, 42, 2, '#ffc83a'), rect(78, 46, 5, 42, 2, '#ffc83a'), ellipse(68, 46, 9, 6, '#ffc83a'),
            rect(102, 44, 12, 46, 6, '#28323f'), circle(110, 56, 5, '#fff3a8')]
    out += sr(8, 28, 38, 62, 6, ('#e0403b', '#b12a2f')) + [rect(4, 22, 46, 8, 4, LOCO[1])]
    out += window(14, 36, 24, 20, 4)
    out += [rect(6, 86, 112, 7, 3, '#28323f'), poly([(108, 88), (124, 106), (108, 106)], '#e0403b'),
            gloss(60, 52, 14, 3, 0, .35)]
    out += wheel(30, 100, 15, ('#e0403b', '#b12a2f')) + wheel(66, 100, 15, ('#e0403b', '#b12a2f')) + wheel(98, 104, 10, ('#e0403b', '#b12a2f'))
    out += [bar(30, 104, 66, 104, 4.5, '#c9d2de')]
    return out


def railway_car():
    c = ('#3dbb73', '#26905a')
    out = [rect(8, 20, 112, 12, 6, c[1])]
    out += sr(4, 26, 120, 64, 10, c)
    for i in range(4):
        out += window(12 + i * 27, 36, 20, 22, 4)
    out += [rect(4, 64, 120, 6, 0, '#fff1dc'), rect(10, 86, 108, 6, 3, '#3a4252'), gloss(30, 30, 18, 2.5, 0, .45)]
    return out + bogie(30) + bogie(98)


def hs_train():
    body = 'M4 40H76C100 40 116 58 124 82C125 87 123 90 118 90H4Z'
    out = sp(body, PAPER)
    out += [path('M4 70H117L121 80H4Z', '#2f67cf'), path('M4 66H115L116 69H4Z', '#f2445f'),
            path('M84 45C99 48 109 57 115 68H92C88 60 86 52 84 45Z', '#3a4252'), path('M90 48C98 52 104 57 108 63H96Z', '#8fb8d8')]
    for i in range(5):
        out += window(8 + i * 15, 48, 11, 12, 3)
    out += [rect(4, 88, 116, 5, 2.5, '#3a4252'), gloss(40, 43, 22, 2.5, 0, .5)]
    return out + bogie(26, 100, 6.5) + bogie(92, 100, 6.5)


def bullet_front():
    body = 'M14 112V72C14 36 36 14 64 14C92 14 114 36 114 72V112Z'
    out = sp(body, PAPER)
    out += [path('M26 60C30 38 46 26 64 26C82 26 98 38 102 60C90 54 78 52 64 52C50 52 38 54 26 60Z', '#3a4252'),
            path('M34 50C38 38 50 32 60 32L46 52C42 52 38 52 34 54Z', '#8fb8d8'),
            path('M14 84C40 78 88 78 114 84V96C88 90 40 90 14 96Z', '#2f67cf'),
            ellipse(36, 74, 7, 4.5, '#fff3a8'), ellipse(92, 74, 7, 4.5, '#fff3a8'),
            rect(50, 100, 28, 8, 4, '#8792a2'), gloss(44, 22, 12, 4, -20, .5)]
    return out + rails(116)


def train_front(c, top=(), arch=False):
    out = []
    if arch:
        out += [path('M4 124V58C4 26 30 4 64 4C98 4 124 26 124 58V124Z', '#4a5266'),
                path('M10 124V60C10 32 34 12 64 12C94 12 118 32 118 60V124Z', '#2b303b')]
    out += list(top)
    out += sr(22, 26, 84, 86, 16, c)
    out += [rect(32, 32, 64, 9, 4, '#3a4252'), rect(40, 34.5, 48, 4, 2, '#ffb22e')]
    out += window(30, 46, 32, 30, 5) + window(66, 46, 32, 30, 5)
    out += light(38, 92, 6) + light(88, 92, 6)
    out += [rect(52, 88, 22, 10, 3, '#3a4252'), rect(22, 102, 84, 10, 4, '#3a4252'), gloss(36, 30, 6, 2, 0, .4)]
    return out + rails(116)


def tram_front():
    c = ('#ff9a2e', '#df7316')
    out = [rect(0, 4, 128, 3, 1.5, '#5f6978'), bar(64, 22, 46, 6, 3.5, '#3a4252')]
    out += sr(20, 20, 88, 92, 26, c)
    out += [rect(20, 72, 85, 18, 0, '#fff1dc')]
    out += window(30, 34, 20, 28, 5) + window(54, 34, 20, 28, 5) + window(78, 34, 20, 28, 5)
    out += light(62, 82, 6) + [rect(22, 102, 82, 10, 4, '#3a4252'), gloss(40, 26, 10, 3, -10, .45)]
    return out + rails(116)


def light_rail_front():
    c = TEAL
    out = [rect(0, 4, 128, 3, 1.5, '#5f6978'), path('M48 22L64 8L80 22H74L64 13L54 22Z', '#3a4252'), rect(56, 7, 16, 3, 1.5, '#3a4252')]
    body = 'M20 112V42C20 30 30 22 42 22H86C98 22 108 30 108 42V112Z'
    out += sp(body, c)
    out += [path('M28 70V44C28 36 34 30 42 30H86C94 30 100 36 100 44V70Z', '#3a4252'),
            path('M32 66V46C32 39 37 34 44 34H58L40 66Z', '#8fb8d8'), rect(20, 82, 85, 6, 0, WHITE, .8)]
    out += light(36, 96, 6) + light(90, 96, 6) + [rect(50, 94, 26, 6, 3, '#3a4252')]
    return out + rails(116)


def station():
    out = [rect(4, 104, 120, 18, 5, '#8792a2'), rect(4, 104, 118, 14, 5, '#b8c1cd'), rect(4, 104, 118, 3, 1.5, '#ffd23f')]
    out += [rect(18, 36, 8, 70, 3, '#636d7c'), rect(102, 36, 8, 70, 3, '#636d7c')]
    out += sr(26, 62, 76, 32, 8, BLUE)
    out += window(32, 68, 18, 14, 3) + window(55, 68, 18, 14, 3) + window(78, 68, 18, 14, 3)
    roof = 'M4 42L64 10L124 42Z'
    out += [path(roof, ROOF[1], transform=SH), path(roof, ROOF[0]), rect(4, 40, 120, 8, 3, '#8c3a2a')]
    out += [rect(62, 46, 4, 6, 1, '#636d7c')] + [circle(64, 58, 9, '#3a4252'), circle(64, 58, 7, WHITE),
                                                  bar(64, 58, 64, 53, 2, '#2b2f3a'), bar(64, 58, 68, 58, 2, '#2b2f3a')]
    return out


def monorail():
    body = 'M6 70C6 46 16 34 34 34H96C112 34 124 48 124 62V72C124 76 122 78 118 78H10C7 78 6 76 6 70Z'
    out = [rect(54, 86, 20, 38, 3, '#8792a2'), rect(54, 86, 18, 36, 3, '#b8c1cd')]
    out += sr(2, 80, 124, 12, 5, STEEL)
    out += sp(body, ('#f2445f', '#c72a43'))
    for i in range(5):
        out += window(14 + i * 19, 42, 14, 16, 4)
    out += [path('M106 40C114 44 118 50 120 58H108Z', '#3a4252'), rect(6, 64, 118, 5, 0, WHITE, .7), gloss(40, 37, 22, 2.5, 0, .5)]
    return out


def mountain_railway():
    out = mountain([(4, 112), (46, 26), (70, 56), (90, 34), (124, 100), (124, 112)], GREEN, [(34, 50), (46, 26), (58, 44), (50, 40), (42, 50)])
    out += [path('M4 118L124 70V80L4 124Z', '#8c6a4a')]
    train = sr(36, 52, 56, 36, 8, ('#e0403b', '#b12a2f')) + window(42, 58, 18, 14, 3) + window(66, 58, 18, 14, 3)
    train += [rect(32, 46, 64, 8, 4, '#8c2a2f')] + bogie(52, 90, 6) + bogie(80, 90, 6)
    out.append(g(train, 'rotate(-22 64 84) translate(0 6)'))
    return out


def tram_car():
    c = ('#ffc83a', '#ef9a1c')
    out = [rect(0, 4, 128, 3, 1.5, '#5f6978'), path('M50 30L64 10L78 30H72L64 18L56 30Z', '#3a4252')]
    out += sr(6, 30, 116, 60, 14, c)
    out += [rect(6, 64, 113, 8, 0, '#e0403b')]
    for i in range(4):
        out += window(14 + i * 26, 38, 20, 22, 5)
    out += [rect(10, 86, 108, 6, 3, '#3a4252'), gloss(36, 34, 18, 2.5, 0, .5)]
    return out + bogie(30) + bogie(98)


def suspension_railway():
    out = sr(4, 8, 120, 16, 6, STEEL) + [bar(40, 22, 44, 44, 5, '#3a4252'), bar(88, 22, 84, 44, 5, '#3a4252'),
                                        rect(34, 16, 16, 12, 4, '#3a4252'), rect(78, 16, 16, 12, 4, '#3a4252')]
    body = 'M8 74C8 56 18 44 34 44H96C112 44 122 56 122 74C122 94 112 108 94 108H34C18 108 8 94 8 74Z'
    out += sp(body, BLUE)
    for i in range(4):
        out += window(18 + i * 24, 56, 18, 22, 5)
    out += [rect(8, 86, 113, 6, 0, WHITE, .7), gloss(40, 48, 18, 3, 0, .5)]
    return out


def gondola(cx, top, c, w=40, h=34, n=2):
    out = [rect(cx - 2.5, top - 18, 5, 20, 2, '#3a4252'), circle(cx, top - 18, 6, '#3a4252')]
    out += sr(cx - w / 2, top, w, h, 8, c)
    ww = (w - 8 - (n - 1) * 4) / n
    for i in range(n):
        out += window(cx - w / 2 + 4 + i * (ww + 4), top + 6, ww, h * .45, 3)
    out += [rect(cx - w / 2, top + h - 10, w - 3, 4, 0, WHITE, .5)]
    return out


def mountain_cableway():
    out = mountain([(4, 120), (36, 70), (54, 88), (82, 52), (124, 110), (124, 120)], ('#6fbf73', '#3f9a4f'),
                   [(70, 66), (82, 52), (94, 66), (86, 62), (78, 68)])
    out += [bar(3, 17.5, 125, 55.5, 3.5, '#3a4252')]
    out += gondola(62, 54, ('#f2445f', '#c72a43'), 34, 30, 2)
    return out


def aerial_tramway():
    out = [bar(3, 15, 125, 33, 3, '#3a4252'), bar(3, 23, 125, 41, 3, '#3a4252')]
    out += gondola(64, 50, ('#ffc83a', '#ef9a1c'), 76, 54, 3)
    out += [rect(26, 98, 76, 6, 3, '#3a4252')]
    return out


# ---------------------------------------------------------------- water

def waves(y=104, c=WATER):
    top = f'M4 {y}Q14 {y - 8} 24 {y}T44 {y}T64 {y}T84 {y}T104 {y}T124 {y}'
    d = top + f'V{118}Q124 124 118 124H10Q4 124 4 118Z'
    return [path(d, c[1]), path(top + f'V{y + 8}H4Z', c[0]), rect(18, y + 10, 20, 3, 1.5, WHITE, .5), rect(78, y + 12, 24, 3, 1.5, WHITE, .5)]


def sailboat():
    out = [rect(61, 8, 6, 82, 3, '#6a4632')]
    out += srpoly([(58, 14), (58, 82), (16, 82)], 4, ('#fff1d0', '#dcbf86'))
    out += srpoly([(70, 22), (70, 82), (108, 82)], 4, ('#ffb22e', '#e0861a'))
    out += [rect(62, 4, 16, 10, 2, '#f2445f')]
    out += sp('M10 86H118L104 106H26Z', ('#e0403b', '#b12a2f')) + [path('M10 86H118L116 89H12Z', '#fff1dc')]
    return out + waves(104)


def canoe():
    out = [bar(30, 18, 100, 92, 6, '#8c5326'), rpoly([(92, 82), (104, 72), (120, 92), (110, 102)], 6, '#b0733a')]
    body = 'M4 62Q16 76 30 82Q64 96 98 82Q112 76 124 62Q96 74 64 74Q32 74 4 62Z'
    out += sp(body, WOOD) + [path('M4 62Q32 74 64 74Q96 74 124 62Q96 78 64 78Q32 78 4 62Z', '#8c5326')]
    out += [rect(30, 78, 68, 4, 2, '#fff1dc', .5)]
    return out + waves(98)


def speedboat():
    out = [circle(12, 94, 6, WHITE), circle(20, 88, 7, '#dff3ff'), circle(8, 84, 4, '#dff3ff')]
    out += [path('M50 62L66 44H76L70 62Z', '#3a4252'), path('M54 60L67 47H72L66 60Z', '#8fd0f5')]
    body = 'M12 62H96C108 62 118 66 124 72L110 92H22Z'
    out += sp(body, PAPER) + [path('M16 74H118L114 80H18Z', '#f2445f'), gloss(40, 66, 18, 2.5, 0, .5)]
    return out + waves(98)


def passenger_ship():
    out = []
    for x in (54, 76):
        out += [rect(x, 18, 14, 30, 4, '#c72a43'), rect(x, 18, 12, 28, 4, '#f2445f'), rect(x, 18, 12, 7, 3, '#2b2f3a')]
    out += sr(26, 42, 74, 18, 5, PAPER) + sr(14, 56, 100, 20, 5, PAPER)
    out += [rect(30 + i * 9, 47, 5, 6, 2, '#4f8df5') for i in range(7)]
    out += [rect(20 + i * 10, 62, 6, 7, 2, '#4f8df5') for i in range(9)]
    out += sp('M4 74H124L112 102H16Z', ('#2f67cf', '#1f4ea8')) + [path('M4 74H124L122 79H6Z', WHITE, .9)]
    out += [circle(30 + i * 16, 88, 3, '#ffd23f') for i in range(5)]
    return out + waves(102)


def ferry():
    out = [rect(64, 24, 12, 18, 3, '#2f67cf'), rect(64, 24, 12, 5, 2, '#2b2f3a')]
    out += sr(28, 38, 72, 20, 6, PAPER) + window(34, 43, 60, 9, 3)
    out += sr(10, 56, 108, 16, 4, PAPER)
    out += sp('M4 70H124L114 102H14Z', ('#4fb3f0', '#2c8fd6'))
    out += [path('M4 70H124L122 76H6Z', WHITE), rect(18, 80, 16, 14, 3, '#2b303b'), rect(40, 80, 16, 14, 3, '#2b303b'),
            rect(62, 80, 16, 14, 3, '#2b303b'), rect(84, 80, 16, 14, 3, '#2b303b')]
    out += [rect(16 + i * 10, 61, 6, 6, 2, '#4f8df5') for i in range(10)]
    return out + waves(102)


def motor_boat():
    out = [rect(4, 70, 10, 26, 4, '#3a4252'), rect(2, 66, 16, 10, 4, '#636d7c')]
    out += [rect(58, 18, 4, 30, 2, '#6a4632'), poly([(62, 20), (82, 26), (62, 32)], '#f2445f')]
    out += sr(44, 44, 46, 26, 8, PAPER) + window(52, 50, 14, 12, 3) + window(70, 50, 14, 12, 3)
    out += sp('M12 68H104C114 68 120 72 124 78L110 98H22Z', TEAL) + [path('M12 68H104C110 68 114 70 117 72H12Z', WHITE, .9)]
    return out + waves(100)


def ship():
    out = [circle(76, 12, 9, '#c9d2de'), circle(92, 8, 7, '#c9d2de'), circle(62, 16, 6, '#c9d2de')]
    out += [path('M60 26H84L80 54H62Z', '#c72a43'), path('M60 26H82L78 52H62Z', '#f2445f'), path('M60 26H82L81 34H61Z', '#2b2f3a')]
    out += sr(22, 50, 84, 22, 5, PAPER) + [rect(28 + i * 11, 56, 6, 7, 2, '#4f8df5') for i in range(7)]
    out += sp('M4 70H124L110 104H18Z', ('#2b303b', '#16191f'))
    out += [path('M12 92H116L110 104H18Z', '#e0403b'), circle(108, 80, 3, WHITE, .6), circle(98, 80, 3, WHITE, .6)]
    return out + waves(104)


# ---------------------------------------------------------------- air

def airplane():
    c = ('#eef3f9', '#aebdd0')
    def plane(col, tail):
        return [path('M60 46L6 74V86L60 72Z', col), path('M68 46L122 74V86L68 72Z', col),
                path('M60 98L38 112V120L60 114Z', tail), path('M68 98L90 112V120L68 114Z', tail),
                rect(54, 4, 20, 120, 10, col)]
    parts = [g(plane(c[1], '#2f67cf'), 'translate(3 3.5)')] + plane(c[0], '#4f8df5')
    parts += [rect(28, 70, 8, 16, 4, '#8792a2'), rect(92, 70, 8, 16, 4, '#8792a2'), path('M58 18C58 10 70 10 70 18L68 24H60Z', '#3a4252'),
              rect(58, 30, 4, 60, 2, WHITE, .7)]
    return [g(parts, 'rotate(45 64 64) translate(64 64) scale(.94) translate(-64 -64)')]


def small_airplane():
    body = 'M8 54C8 50 10 48 14 48L24 52H92C106 52 114 58 116 64C114 72 106 76 92 76H34C22 76 10 64 8 54Z'
    out = [path('M10 52L4 28H16L30 52Z', '#c72a43'), path('M10 52L6 30H14L26 52Z', '#f2445f')]
    out += sp(body, PAPER) + [path('M24 62H114L112 68H28Z', '#f2445f')]
    out += [path('M76 54C82 54 90 56 94 60H72Z', '#3a4252'), path('M78 55C82 55 86 56 89 59H77Z', '#8fd0f5')]
    out += [rect(40, 38, 64, 9, 4.5, '#c72a43'), rect(40, 38, 62, 7, 3.5, '#f2445f'), bar(60, 46, 64, 52, 3, '#3a4252'), bar(86, 46, 80, 52, 3, '#3a4252')]
    out += [rect(116, 58, 6, 12, 3, '#636d7c'), ellipse(122, 64, 4, 22, '#8792a2', .5)]
    out += [bar(70, 76, 66, 90, 3.5, '#3a4252'), bar(96, 74, 100, 90, 3.5, '#3a4252')] + wheel(66, 92, 6) + wheel(100, 92, 6)
    return out


def airliner(c=('#eef3f9', '#aebdd0')):
    body = 'M8 60C8 52 14 50 22 50H96C110 50 120 56 124 64C120 70 112 72 100 72H22C14 72 8 68 8 60Z'
    out = [path('M14 52L6 24H20L36 52Z', '#2f67cf'), path('M14 52L8 26H18L32 52Z', '#4f8df5')]
    out += sp(body, c)
    out += [path('M104 54C112 55 118 58 120 62H104Z', '#3a4252')]
    out += [circle(34 + i * 9, 59, 2.6, '#4f8df5') for i in range(8)]
    out += [path('M48 66H76L58 94H48Z', '#8f9db0'), rect(50, 72, 22, 10, 5, '#636d7c'), rect(50, 72, 20, 8, 4, '#8792a2'),
            gloss(60, 53, 26, 2, 0, .6), rect(10, 62, 112, 3, 1.5, '#4f8df5', .7)]
    return out


def departure():
    out = [rect(6, 112, 116, 10, 5, '#5f6978')] + [rect(14 + i * 22, 116, 12, 2.5, 1.25, WHITE) for i in range(5)]
    out.append(g(airliner(), 'translate(64 60) rotate(-22) scale(.86) translate(-64 -64)'))
    return out


def arrival():
    out = [rect(6, 112, 116, 10, 5, '#5f6978')] + [rect(14 + i * 22, 116, 12, 2.5, 1.25, WHITE) for i in range(5)]
    out.append(g(airliner(), 'translate(64 56) rotate(16) scale(.86) translate(-64 -64)'))
    return out


def parachute():
    canopy = 'M6 58C6 28 32 6 64 6C96 6 122 28 122 58C112 52 98 52 88 58C80 52 48 52 40 58C30 52 16 52 6 58Z'
    out = []
    for x in (8, 40, 88, 120):
        out.append(bar(x, 56, 64, 94, 2, '#636d7c'))
    out += [path(canopy, '#c72a43', transform=SH), path(canopy, '#f2445f'),
            path('M64 6C52 14 42 34 40 58C48 52 80 52 88 58C86 34 76 14 64 6Z', '#ffd23f'),
            gloss(34, 24, 12, 5, -30, .45)]
    out += [circle(64, 96, 7, '#ffc83a'), rect(56, 102, 16, 18, 6, '#4f8df5'), bar(58, 118, 54, 124, 4, '#2f67cf'),
            bar(70, 118, 74, 124, 4, '#2f67cf'), bar(57, 106, 52, 96, 4, '#4f8df5'), bar(71, 106, 76, 96, 4, '#4f8df5')]
    return out


def seat():
    c = ('#4f8df5', '#2f67cf')
    out = [rect(44, 100, 8, 22, 3, '#636d7c'), rect(84, 100, 8, 22, 3, '#636d7c'), rect(36, 116, 64, 6, 3, '#636d7c')]
    back = 'M30 92L20 22C19 12 24 6 34 6H46C54 6 58 10 59 18L68 88Z'
    out += sp(back, c) + [path('M24 24C23 14 27 10 34 10H46C52 10 55 14 56 20L57 30H25Z', WHITE, .9)]
    out += sr(26, 82, 82, 22, 10, c) + [rect(66, 70, 40, 9, 4.5, '#2f67cf'), rect(66, 70, 38, 7, 3.5, '#6ea2ff')]
    out += [gloss(36, 50, 4, 14, -8, .4)]
    return out


def helicopter():
    out = [rect(14, 20, 100, 7, 3.5, '#3a4252'), rect(60, 24, 8, 14, 3, '#3a4252')]
    out += [bar(46, 60, 12, 50, 9, '#df7316'), bar(46, 58, 12, 48, 6, '#ff9a2e'), poly([(6, 34), (16, 34), (20, 52), (10, 52)], '#df7316'),
            circle(12, 50, 9, '#8792a2', .5), circle(12, 50, 3, '#3a4252')]
    body = 'M38 64C38 46 52 36 72 36H82C104 36 120 52 120 68C120 80 110 86 96 86H54C44 86 38 78 38 70Z'
    out += sp(body, ORANGE)
    out += [path('M84 42C100 44 112 54 116 66H86Z', '#3a4252'), path('M88 45C99 48 107 54 110 61H90Z', '#8fd0f5'),
            rect(56, 46, 18, 14, 4, GLASS[0]), gloss(56, 42, 10, 3, -10, .5)]
    out += [bar(56, 86, 52, 98, 4, '#3a4252'), bar(96, 86, 100, 98, 4, '#3a4252'), rect(34, 96, 84, 6, 3, '#3a4252')]
    return out


def satellite():
    panel = ('#3f74d9', '#2a52a8')
    def panel_at(x):
        p = sr(x, 50, 44, 28, 3, panel)
        for i in (1, 2, 3):
            p.append(rect(x + i * 11 - 1, 50, 2, 25, 0, '#8fb8ff', .6))
        p.append(rect(x, 62, 41, 2, 0, '#8fb8ff', .6))
        return p
    parts = panel_at(2) + panel_at(82) + [rect(44, 61, 8, 6, 0, '#8792a2'), rect(76, 61, 8, 6, 0, '#8792a2')]
    parts += sr(50, 42, 28, 44, 6, ('#ffc83a', '#d4901c')) + [rect(54, 48, 6, 30, 3, WHITE, .35)]
    parts += [rect(62, 26, 4, 18, 2, '#636d7c'), path('M48 28A16 10 0 0 0 80 28Z', '#c9d2de'), circle(64, 18, 4, '#f2445f')]
    return [g(parts, 'rotate(-30 64 64)')]


def flying_saucer():
    out = [path('M44 74L18 122H110L84 74Z', '#ffe27a', .45)]
    out += [ellipse(64, 46, 26, 24, '#5fc8a8'), ellipse(64, 46, 26, 24, '#bdf3e2', .85), ellipse(56, 38, 8, 5, WHITE, .7, -25)]
    out += se(64, 64, 60, 18, ('#c9d2de', '#8792a2'))
    out += [ellipse(64, 74, 30, 7, '#636d7c')]
    for x in (20, 42, 64, 86, 108):
        out.append(circle(x, 66, 4.5, '#ffd23f'))
    out += [gloss(36, 56, 14, 3, -8, .6)]
    return out


# ---------------------------------------------------------------- around ships and hotels

def lighthouse():
    out = []
    out += [path('M64 30L4 14V46Z', '#ffe27a', .55), path('M64 30L124 14V46Z', '#ffe27a', .55)]
    out += [path('M40 22C40 12 50 6 64 6C78 6 88 12 88 22Z', '#c72a43'), rect(48, 20, 32, 20, 4, '#3a4252'),
            rect(52, 23, 24, 14, 3, '#ffe27a'), circle(64, 30, 5, WHITE), rect(40, 38, 48, 7, 3, '#3a4252')]
    tower = 'M48 46H80L90 112H38Z'
    out += sp(tower, PAPER)
    out += [path('M46.4 58H81.6L83.4 72H44.6Z', '#f2445f'), path('M43.6 86H84.4L86.2 100H41.8Z', '#f2445f'),
            rect(58, 104, 12, 10, 5, '#6a4632')]
    out += [path('M10 124V114C24 106 40 108 52 112L76 110C90 106 106 106 118 114V124Z', '#8792a2')]
    out += waves(114)[:2]
    return out


def anchor():
    c = ('#4f6a8f', '#33496a')
    def a(col):
        return [ring(64, 18, 12, 6, col), rect(59.5, 28, 9, 82, 4.5, col), rect(36, 36, 56, 9, 4.5, col),
                band(64, 72, 40, 9, 20, 160, col), poly([(102, 82), (112, 66), (90, 72)], col), poly([(26, 82), (16, 66), (38, 72)], col)]
    return [g(a(c[1]), 'translate(3 3.5)')] + a(c[0]) + [rect(61, 34, 3, 60, 1.5, WHITE, .3)]


def ring_buoy():
    out = [ring(66, 67.5, 56, 26, '#c72a43'), ring(63, 64, 54, 27, '#f2445f')]
    for a in (45, 135, 225, 315):
        p0, p1 = polar(63, 64, 30, a), polar(63, 64, 51, a)
        q0, q1 = polar(63, 64, 30, a + 26), polar(63, 64, 51, a + 26)
        out.append(path(f'M{num(p0[0])} {num(p0[1])}L{num(p1[0])} {num(p1[1])}A51 51 0 0 1 {num(q1[0])} {num(q1[1])}'
                        f'L{num(q0[0])} {num(q0[1])}A30 30 0 0 0 {num(p0[0])} {num(p0[1])}Z', WHITE))
    out += [gloss(34, 34, 12, 5, -45, .45)]
    return out


def bellhop_bell():
    out = [rect(14, 96, 100, 20, 8, '#8c5326'), rect(14, 96, 97, 16, 7, '#b0733a')]
    out += [path('M18 98C18 66 38 46 64 46C90 46 110 66 110 98Z', '#d4901c', transform=SH),
            path('M18 98C18 66 38 46 64 46C90 46 110 66 110 98Z', '#ffc83a'),
            rect(58, 30, 12, 18, 3, '#8792a2'), rect(50, 24, 28, 9, 4.5, '#636d7c'),
            gloss(40, 64, 12, 6, -35, .55), rect(16, 94, 96, 6, 3, '#d4901c')]
    return out


def luggage():
    c = ('#e8553f', '#bb3a2b')
    out = [rect(44, 6, 40, 10, 5, '#3a4252'), rect(44, 6, 9, 24, 4, '#3a4252'), rect(75, 6, 9, 24, 4, '#3a4252')]
    out += sr(18, 26, 92, 86, 12, c)
    out += [rect(38, 26, 8, 83, 0, c[1]), rect(80, 26, 8, 83, 0, c[1])]
    out += [rect(54, 50, 22, 16, 4, '#ffd23f', rotate=(-10, 65, 58)), circle(96, 90, 7, '#4fb3f0'), rect(24, 36, 8, 30, 4, WHITE, .3)]
    out += wheel(32, 116, 6) + wheel(96, 116, 6)
    return out


def drawings():
    out = {}
    out['1f682'] = locomotive()
    out['1f683'] = railway_car()
    out['1f684'] = hs_train()
    out['1f685'] = bullet_front()
    out['1f686'] = train_front(('#3dbb73', '#26905a'))
    out['1f687'] = train_front(('#f2445f', '#c72a43'), arch=True)
    out['1f688'] = light_rail_front()
    out['1f689'] = station()
    out['1f68a'] = tram_front()
    out['1f69d'] = monorail()
    out['1f69e'] = mountain_railway()
    out['1f68b'] = tram_car()
    out['1f69f'] = suspension_railway()
    out['1f6a0'] = mountain_cableway()
    out['1f6a1'] = aerial_tramway()
    out['26f5'] = sailboat()
    out['1f6f6'] = canoe()
    out['1f6a4'] = speedboat()
    out['1f6f3'] = passenger_ship()
    out['26f4'] = ferry()
    out['1f6e5'] = motor_boat()
    out['1f6a2'] = ship()
    out['2708'] = airplane()
    out['1f6e9'] = small_airplane()
    out['1f6eb'] = departure()
    out['1f6ec'] = arrival()
    out['1fa82'] = parachute()
    out['1f4ba'] = seat()
    out['1f681'] = helicopter()
    out['1f6f0'] = satellite()
    out['1f6f8'] = flying_saucer()
    out['1f6d9'] = lighthouse()
    out['2693'] = anchor()
    out['1f6df'] = ring_buoy()
    out['1f6ce'] = bellhop_bell()
    out['1f9f3'] = luggage()
    return out
