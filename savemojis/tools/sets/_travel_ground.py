"""SavEmojis Color — road vehicles, bikes and road things (see travel.py). Side views face right."""

from ._travel_kit import *  # noqa: F401,F403

WY = 98      # wheel centre line of the side views


# ---------------------------------------------------------------- cars (side)

SEDAN = 'M8 86C8 74 14 70 26 68L40 65C46 50 56 42 70 42H84C96 42 102 52 107 63L114 65C121 67 122 73 122 80V88C122 94 119 97 113 97H16C10 97 8 93 8 86Z'


def sedan(c, extra=()):
    out = sp(SEDAN, c)
    out += window(46, 49, 26, 16, 5) + window(77, 49, 24, 16, 5)
    out += [rect(74, 48, 3, 40, 1.5, c[1]), rect(56, 72, 10, 3.5, 1.75, c[1]), rect(88, 72, 10, 3.5, 1.75, c[1]),
            rect(112, 70, 10, 8, 4, '#fff3a8'), rect(6, 72, 7, 8, 3.5, '#ff6b6b'), rect(8, 84, 114, 5, 2.5, '#000000', .12),
            gloss(66, 46, 14, 3, 0, .5), gloss(28, 70, 8, 2.5, -8, .45)]
    out += list(extra)
    out += wheel(32, WY, 13) + wheel(98, WY, 13)
    return out


def taxi():
    sign = [rect(62, 30, 22, 13, 4, '#d48c12'), rect(62, 30, 20, 11, 4, '#ffe066'), rect(66, 34, 12, 3, 1.5, '#7a5a10')]
    checker = [rect(14 + i * 10, 78, 5, 5, 1, '#2b2f3a') for i in range(11)]
    return sign + sedan(YELLOW, checker)


def police_car():
    lights = [rect(60, 32, 13, 11, 4, '#2f67cf'), rect(73, 32, 13, 11, 4, '#e0303f'), rect(62, 34, 4, 3, 1.5, WHITE, .7),
              rect(75, 34, 4, 3, 1.5, WHITE, .7)]
    band_ = [path('M9 76H121V86H9Z', '#2f67cf')]
    return lights + sedan(PAPER, band_)


def suv():
    body = 'M8 88V60C8 53 12 50 18 50L30 34C33 30 37 28 43 28H90C97 28 101 32 104 38L111 54C118 56 122 60 122 68V88C122 94 119 97 113 97H16C10 97 8 94 8 88Z'
    out = sp(body, TEAL)
    out += window(32, 34, 20, 18, 4) + window(56, 34, 20, 18, 4) + window(80, 34, 22, 18, 4)
    out += [rect(32, 22, 64, 6, 3, '#3a4252'), rect(112, 62, 10, 9, 4, '#fff3a8'), rect(6, 62, 6, 10, 3, '#ff6b6b'),
            rect(8, 82, 114, 6, 3, '#000000', .14), rect(76, 54, 3, 34, 1.5, TEAL[1]), rect(52, 54, 3, 34, 1.5, TEAL[1]),
            gloss(40, 31, 12, 2.5, 0, .5)]
    return out + wheel(32, WY, 14) + wheel(98, WY, 14)


def pickup():
    body = 'M8 66H62V40C62 33 66 30 72 30H88C95 30 99 34 102 41L109 55C117 57 122 61 122 69V88C122 94 119 97 113 97H16C10 97 8 94 8 88Z'
    out = sp(body, ORANGE)
    out += window(70, 36, 28, 18, 4)
    out += [rect(8, 60, 54, 8, 3, '#c25e10'), rect(112, 64, 10, 9, 4, '#fff3a8'), rect(6, 70, 6, 10, 3, '#ff6b6b'),
            rect(8, 82, 114, 6, 3, '#000000', .14), gloss(28, 63, 12, 2, 0, .45), gloss(78, 34, 8, 2, 0, .5)]
    return out + wheel(32, WY, 14) + wheel(98, WY, 14)


def van(c, windows=True):
    body = 'M8 88V44C8 36 13 32 21 32H88C96 32 101 36 105 43L119 66C121 70 122 72 122 76V88C122 94 119 97 113 97H16C10 97 8 94 8 88Z'
    out = sp(body, c)
    if windows:
        out += window(16, 40, 22, 18, 4) + window(44, 40, 22, 18, 4)
    out += window(72, 40, 26, 22, 4)
    out += [path('M100 44L114 66H100Z', GLASS[0]), rect(112, 72, 10, 9, 4, '#fff3a8'), rect(6, 70, 6, 10, 3, '#ff6b6b'),
            rect(8, 84, 114, 5, 2.5, '#000000', .14), rect(68, 38, 3, 52, 1.5, c[1]), gloss(40, 35, 18, 2.5, 0, .55)]
    return out


def minibus():
    return van(('#8fe0c8', '#4fb89a')) + [rect(8, 64, 114, 7, 0, '#ffffff', .7)] + wheel(30, WY, 13) + wheel(100, WY, 13)


def ambulance():
    out = van(PAPER, windows=False)
    out += [rect(8, 72, 114, 7, 0, '#f2445f'), rect(28, 40, 10, 30, 2, '#f2445f'), rect(18, 50, 30, 10, 2, '#f2445f'),
            rect(40, 22, 16, 11, 4, '#e0303f'), rect(42, 24, 5, 3, 1.5, WHITE, .7)]
    return out + wheel(30, WY, 13) + wheel(100, WY, 13)


def delivery_truck():
    out = sr(4, 22, 80, 68, 6, PAPER)
    cab = 'M84 92V44C84 39 87 36 92 36H102C107 36 110 39 112 44L121 64C122 66 122 68 122 70V88C122 92 120 95 116 95H84Z'
    out += sp(cab, BLUE)
    out += window(91, 42, 18, 20, 4)
    out += [rect(4, 84, 118, 8, 3, '#3a4252'), rect(114, 70, 8, 8, 4, '#fff3a8'), rect(12, 34, 62, 26, 6, BLUE[0], .25),
            path('M24 44H62V50H24Z', BLUE[1], .7), gloss(24, 28, 14, 3, 0, .5)]
    return out + wheel(26, WY, 13) + wheel(102, WY, 13)


def lorry():
    out = sr(2, 30, 84, 56, 6, ('#9a72ee', '#7350cc'))
    cab = 'M86 92V40C86 35 89 32 94 32H106C111 32 114 35 116 40L122 58V88C122 92 120 95 116 95H86Z'
    out += sp(cab, RED)
    out += window(93, 38, 18, 18, 4)
    out += [rect(2, 84, 122, 7, 3, '#3a4252'), rect(10, 40, 66, 4, 2, WHITE, .35), rect(115, 66, 7, 8, 3.5, '#fff3a8'),
            rect(80, 50, 8, 34, 2, '#636d7c')]
    for x in (16, 36, 66, 108):
        out += wheel(x, 100, 10)
    return out


def fire_engine():
    body = 'M4 90V44C4 40 7 37 11 37H86V30C86 26 89 24 93 24H104C109 24 112 27 114 32L122 56V90C122 94 120 96 116 96H10C6 96 4 94 4 90Z'
    out = sp(body, RED)
    out += window(92, 30, 18, 22, 4)
    out += [rect(4, 70, 118, 5, 0, '#ffd23f'), rect(6, 30, 76, 6, 3, '#a4b0bf'), rect(6, 22, 76, 6, 3, '#a4b0bf')]
    out += [rect(12 + i * 12, 22, 4, 14, 2, '#a4b0bf') for i in range(6)]
    out += [rect(94, 16, 14, 9, 3, '#4f8df5'), rect(12, 48, 22, 16, 4, '#c42f38'), rect(40, 48, 22, 16, 4, '#c42f38'),
            rect(64, 48, 18, 16, 4, '#c42f38'), rect(114, 62, 8, 7, 3.5, '#fff3a8'), gloss(40, 40, 18, 2, 0, .45)]
    return out + wheel(26, WY, 13) + wheel(100, WY, 13)


def bus_side(c, poles=False):
    body = 'M6 90V32C6 26 10 22 16 22H106C113 22 117 26 119 32L122 46V90C122 94 120 96 116 96H12C8 96 6 94 6 90Z'
    out = []
    if poles:
        out += [rect(0, 4, 128, 3, 1.5, '#5f6978'), bar(36, 22, 18, 6, 3.5, '#3a4252'), bar(50, 22, 32, 6, 3.5, '#3a4252')]
    out += sp(body, c)
    for i in range(4):
        out += window(12 + i * 22, 30, 18, 22, 4)
    out += window(100, 30, 18, 30, 4)
    out += [rect(6, 62, 116, 6, 0, WHITE, .6), rect(100, 64, 14, 26, 3, c[1]), rect(114, 76, 8, 8, 4, '#fff3a8'),
            rect(6, 86, 116, 6, 3, '#000000', .14), gloss(40, 26, 24, 2.5, 0, .5)]
    return out + wheel(28, WY, 12) + wheel(96, WY, 12)


def racing_car():
    body = 'M4 88C4 78 10 74 18 72L46 66C52 60 58 58 66 60L88 64C104 66 116 72 124 82V90C124 93 122 95 118 95H10C6 95 4 93 4 88Z'
    out = [rect(4, 50, 22, 8, 3, '#2f67cf'), rect(10, 56, 6, 18, 2, '#3a4252')]
    out += sp(body, BLUE)
    out += [circle(62, 58, 10, '#ffd23f'), path('M54 58A9 9 0 0 1 72 58Z', '#3a4252'), rect(56, 54, 14, 4, 2, GLASS[0]),
            circle(40, 80, 9, WHITE), rect(36, 76, 8, 8, 2, '#2f67cf'), rect(96, 72, 26, 5, 2.5, WHITE, .7),
            gloss(84, 68, 12, 2.5, 6, .5)]
    return out + wheel(28, 96, 16) + wheel(104, 98, 13)


def motorcycle():
    out = wheel(24, 96, 20) + wheel(104, 96, 20)
    out += [bar(104, 96, 90, 52, 6, '#8792a2'), bar(90, 52, 82, 40, 5, '#3a4252'), rect(76, 36, 16, 6, 3, '#3a4252'),
            bar(24, 96, 52, 80, 6, '#8792a2')]
    body = 'M30 72C34 60 44 56 56 58L88 56C94 56 96 62 92 68L80 82H44C36 82 30 78 30 72Z'
    out += sp(body, RED)
    out += [rect(44, 76, 30, 20, 5, '#636d7c'), rect(46, 78, 26, 4, 2, '#a4b0bf'), path('M20 64C24 56 34 54 48 56L46 64H22Z', '#3a4252'),
            rect(96, 54, 10, 8, 4, '#fff3a8'), bar(52, 90, 20, 92, 6, '#a4b0bf'), gloss(66, 60, 10, 3, -5, .55)]
    return out


def scooter():
    out = wheel(26, 102, 14) + wheel(102, 102, 14)
    body = 'M10 92C10 70 22 58 44 58C54 58 56 66 56 78H82L90 32H98L98 38L108 90C108 95 104 98 98 98H16C12 98 10 96 10 92Z'
    out += sp(body, ('#5fd3b8', '#2fa98c'))
    out += [rect(24, 50, 32, 9, 4.5, '#6a4632'), bar(92, 30, 84, 22, 5, '#3a4252'), rect(78, 18, 22, 6, 3, '#3a4252'),
            rect(96, 38, 10, 8, 4, '#fff3a8'), gloss(30, 66, 10, 4, -30, .5), rect(58, 78, 26, 5, 2.5, '#2fa98c')]
    return out


def tuk_tuk():
    out = []
    roof = 'M18 22C18 18 21 16 25 16H98C104 16 108 20 108 26V36H18Z'
    out += sp(roof, DKGREEN)
    body = 'M12 96V52C12 46 16 42 22 42H46V68H76L80 44C81 39 84 36 89 36H104C110 36 114 42 116 48L122 76V90C122 94 120 96 116 96Z'
    out += [rect(22, 34, 5, 12, 2, '#3a4252'), rect(100, 34, 5, 12, 2, '#3a4252')]
    out += sp(body, YELLOW)
    out += window(86, 42, 18, 22, 4)
    out += [rect(12, 76, 110, 6, 0, DKGREEN[0]), rect(48, 52, 26, 18, 5, '#3a4252', .25), rect(112, 64, 10, 8, 4, '#fff3a8'),
            gloss(40, 20, 16, 2.5, 0, .5)]
    return out + wheel(32, WY, 13) + wheel(100, WY, 13)


def tractor():
    out = []
    out += [rect(84, 24, 7, 30, 3, '#3a4252'), rect(82, 20, 11, 6, 3, '#3a4252')]
    cab = 'M24 70V26C24 22 27 20 31 20H62C66 20 68 22 68 26V70Z'
    out += sp(cab, ('#e8553f', '#bb3a2b'))
    out += window(30, 26, 32, 26, 4)
    hood = 'M60 54H112C118 54 122 58 122 64V86C122 90 120 92 116 92H60Z'
    out += sp(hood, GREEN)
    out += [rect(62, 60, 54, 4, 2, WHITE, .4), rect(116, 66, 6, 8, 3, '#fff3a8')]
    out += [circle(36, 92, 30, '#1d2028'), circle(34, 90, 30, TIRE)]
    out += [circle(34, 90, 14, '#c99a1c'), circle(33, 89, 11, '#ffd23f'), circle(33, 89, 4, '#c99a1c')]
    out += wheel(104, 104, 15, ('#ffd23f', '#c99a1c'))
    return out


def bicycle():
    frame = RED[0]
    out = []
    for x in (28, 100):
        out += [ring(x + 1.5, 92 + 1.5, 24, 17, '#1d2028'), ring(x, 92, 24, 17, TIRE), circle(x, 92, 4, '#8792a2')]
        for a in range(0, 180, 45):
            p, q = polar(x, 92, 17, a), polar(x, 92, 17, a + 180)
            out.append(bar(p[0], p[1], q[0], q[1], 1.6, '#a4b0bf'))
    R, B, S, H, F = (28, 92), (62, 92), (52, 54), (92, 56), (100, 92)
    for a, b in ((R, S), (R, B), (B, S), (S, H), (B, H), (H, F)):
        out.append(bar(a[0], a[1], b[0], b[1], 6.5, frame))
    out += [bar(52, 54, 48, 44, 5, '#3a4252'), rect(36, 38, 24, 8, 4, '#3a4252'), bar(92, 56, 88, 38, 5, '#3a4252'),
            bar(88, 38, 102, 34, 6, '#3a4252'), circle(62, 92, 7, '#636d7c'), bar(62, 92, 70, 104, 4, '#636d7c'),
            rect(66, 102, 12, 5, 2.5, '#3a4252')]
    return out


def kick_scooter():
    out = [bar(98, 104, 88, 18, 7, '#4f8df5'), bar(76, 16, 104, 14, 7, '#3a4252'), rect(18, 92, 84, 12, 6, '#2f67cf'),
           rect(18, 92, 82, 9, 5, '#4f8df5'), rect(24, 94, 30, 3, 1.5, WHITE, .5)]
    out += wheel(24, 106, 11, ('#ff9a2e', '#df7316')) + wheel(98, 106, 11, ('#ff9a2e', '#df7316'))
    return out


def skateboard():
    deck = 'M6 52C6 44 12 44 18 50L24 56H104L110 50C116 44 122 44 122 52C122 60 116 66 106 66H22C12 66 6 60 6 52Z'
    out = [g(sp(deck, ('#ff7eb0', '#e0558c')) + [rect(24, 56, 80, 4, 2, '#2b2f3a', .8), rect(30, 66, 12, 8, 2, '#8792a2'),
                                                    rect(86, 66, 12, 8, 2, '#8792a2')]
             + wheel(30, 80, 9, ('#ffd23f', '#c99a1c')) + wheel(96, 80, 9, ('#ffd23f', '#c99a1c')),
             'rotate(-14 64 64) translate(0 8)')]
    out.append(sparkle(108, 22, 7, '#ffb22e'))
    return out


def roller_skate():
    boot = 'M26 14H62C66 14 68 17 68 21V54L96 60C110 63 118 72 118 84V88H20V22C20 17 22 14 26 14Z'
    out = sp(boot, ('#ff7eb0', '#e0558c'))
    out += [rect(20, 84, 100, 10, 5, '#ffffff'), rect(20, 84, 100, 10, 5, '#000000', .08), rect(26, 14, 38, 8, 4, WHITE, .6)]
    for i in range(4):
        out.append(rect(56, 28 + i * 8, 14, 3.5, 1.75, WHITE))
    out += [circle(118, 92, 7, '#c42f38'), gloss(34, 30, 4, 10, 10, .4)]
    for x in (32, 56, 80, 104):
        out += wheel(x, 104, 10, ('#9a72ee', '#7350cc'))
    return out


def wheelchair(motor=False):
    c = BLUE
    out = []
    out += [bar(30, 22, 34, 70, 6, '#3a4252'), bar(30, 22, 18, 22, 6, '#3a4252')]   # backrest frame, push handle
    out += [rect(32, 28, 12, 40, 5, c[1]), rect(32, 28, 10, 38, 5, c[0])]
    out += [rect(34, 64, 52, 12, 5, c[1]), rect(34, 64, 50, 10, 5, c[0]), bar(84, 72, 100, 100, 5, '#3a4252'),
            rect(92, 98, 20, 6, 3, '#3a4252')]
    if motor:
        out += [rect(34, 80, 44, 22, 6, '#4a5266'), rect(36, 82, 18, 6, 3, WHITE, .3), bar(74, 56, 92, 56, 5, '#3a4252'),
                bar(90, 56, 90, 46, 4, '#3a4252'), circle(90, 44, 4.5, '#f2445f'), rect(28, 50, 14, 6, 3, '#3a4252')]
        out += wheel(50, 104, 14) + wheel(102, 112, 8) + wheel(26, 112, 8)
    else:
        out += [ring(50 + 1.5, 86 + 1.5, 32, 25, '#1d2028'), ring(50, 86, 32, 25, TIRE), ring(50, 86, 23, 20, '#a4b0bf')]
        for a in range(0, 180, 30):
            p, q = polar(50, 86, 20, a), polar(50, 86, 20, a + 180)
            out.append(bar(p[0], p[1], q[0], q[1], 1.8, '#a4b0bf'))
        out += [circle(50, 86, 5, '#636d7c')] + wheel(104, 112, 8)
    return out


# ---------------------------------------------------------------- front views

def car_front(c, top=()):
    out = list(top)
    roof = 'M30 58L40 30C42 25 46 22 52 22H76C82 22 86 25 88 30L98 58Z'
    out += sp(roof, c)
    out += [path('M38 56L46 34C47 31 49 30 52 30H76C79 30 81 31 82 34L90 56Z', GLASS[1]),
            path('M40 54L47 34C48 32 50 31 52 31H75C77 31 79 32 80 34L87 54Z', GLASS[0]),
            path('M52 34H62L54 52H46Z', WHITE, .5)]
    out += [rect(16, 98, 18, 20, 6, TIRE), rect(94, 98, 18, 20, 6, TIRE)]
    out += sr(10, 54, 108, 50, 14, c)
    out += [rect(14, 54, 12, 8, 4, c[1]), rect(102, 54, 12, 8, 4, c[1])]
    out += light(28, 74, 9) + light(98, 74, 9)
    out += [rect(46, 70, 34, 14, 5, '#3a4252'), rect(50, 74, 26, 3, 1.5, '#8792a2'), rect(50, 79, 26, 2, 1, '#8792a2'),
            rect(16, 90, 96, 8, 4, '#636d7c'), rect(48, 90, 30, 7, 2, '#ffffff'), gloss(34, 60, 12, 3, -10, .45)]
    return out


def oncoming_car():
    return car_front(RED)


def oncoming_taxi():
    sign = [rect(52, 10, 24, 14, 4, '#d48c12'), rect(52, 10, 22, 12, 4, '#ffe066'), rect(56, 14, 14, 3, 1.5, '#7a5a10')]
    out = car_front(YELLOW, sign)
    return out


def oncoming_police():
    lights = [rect(40, 12, 24, 12, 4, '#2f67cf'), rect(64, 12, 24, 12, 4, '#e0303f'), rect(44, 14, 6, 3, 1.5, WHITE, .7),
              rect(68, 14, 6, 3, 1.5, WHITE, .7)]
    rays = [bar(30, 12, 18, 6, 3.5, '#4f8df5', .7), bar(98, 12, 110, 6, 3.5, '#f2445f', .7)]
    out = car_front(PAPER, lights + rays)
    out += [rect(10, 84, 108, 6, 0, '#2f67cf')]
    return out


def oncoming_bus():
    out = [rect(18, 104, 18, 18, 6, TIRE), rect(92, 104, 18, 18, 6, TIRE)]
    out += sr(14, 8, 100, 102, 14, TEAL)
    out += [rect(22, 14, 84, 12, 5, '#3a4252'), rect(30, 17, 50, 6, 3, '#ffb22e')]
    out += window(22, 32, 82, 40, 6)
    out += [rect(62, 32, 3, 40, 1.5, TEAL[1])]
    out += light(30, 88, 8) + light(96, 88, 8)
    out += [rect(46, 82, 34, 12, 4, '#3a4252'), rect(14, 98, 100, 8, 4, '#636d7c'), rect(8, 34, 8, 18, 3, '#3a4252'),
            rect(112, 34, 8, 18, 3, '#3a4252'), gloss(30, 12, 10, 2.5, 0, .4)]
    return out


# ---------------------------------------------------------------- road things

def bus_stop():
    out = [rect(60, 30, 9, 92, 4, '#636d7c'), rect(60, 30, 7, 90, 3.5, '#8792a2'), rect(40, 116, 48, 8, 4, '#636d7c')]
    out += sc(64, 34, 30, DKGREEN) + [circle(61.5, 31, 22, WHITE)]
    out += [rect(48, 18, 27, 22, 5, '#2f9e57'), rect(51, 21, 21, 9, 2, WHITE), circle(54, 42, 3.5, '#2f9e57'), circle(69, 42, 3.5, '#2f9e57')]
    out += [rect(70, 70, 30, 36, 4, '#2f67cf'), rect(70, 70, 28, 34, 4, '#4f8df5')]
    out += [rect(74, 76 + i * 7, 20, 3, 1.5, WHITE, .8) for i in range(4)]
    out += [gloss(46, 16, 8, 4, -35, .6)]
    return out


def motorway():
    out = card(('#7fd4fa', '#4fb0e6'))
    out += [card_fill('M5 56C30 50 50 52 64 54C80 50 100 48 119 54', GRASS[0]),
            card_fill('M5 80C30 74 60 74 119 82', GRASS[1], .5)]
    out += [path('M54 56H74L104 119H24Z', '#5f6978'), path('M55 56H62L40 119H26Z', '#4f5866')]
    out += [path('M63 60H65L65.6 66H62.4Z', WHITE), path('M62 74H66L66.8 84H61.2Z', WHITE), path('M61 94H67L68 108H60Z', WHITE)]
    out += [path('M55 56H57L31 119H27Z', WHITE, .8), path('M71 56H73L101 119H97Z', WHITE, .8)]
    out += cloud(90, 26, .28) + card_shine()
    return out


def railway_track():
    out = card(('#7fd4fa', '#4fb0e6'))
    out += [card_band(52, GRASS[0]), path('M48 52H80L104 119H24Z', '#c9b8a2')]
    for i, y in enumerate((56, 63, 72, 84, 100)):
        hw = 18 + (y - 52) * .62
        th = 3 + i * 1.6
        out.append(rect(64 - hw, y, hw * 2, th, th / 2, '#8c5326'))
    out += [path('M55 52H59L44 119H35Z', '#636d7c'), path('M69 52H73L93 119H84Z', '#636d7c'),
            path('M56 52H58L41 119H37Z', '#c9d2de'), path('M70 52H72L90 119H86Z', '#c9d2de')]
    out += [path('M5 52C20 44 34 46 44 52Z', DKGREEN[0]), path('M84 52C96 42 110 44 119 50V52Z', DKGREEN[0])] + card_shine()
    return out


def oil_drum():
    c = ('#3f8ef0', '#2a66c4')
    out = sr(22, 10, 84, 110, 12, c)
    for y in (36, 62, 88):
        out += [rect(20, y, 88, 7, 3.5, '#2a66c4'), rect(20, y, 86, 4, 2, '#7fb5ff')]
    out += [rect(26, 10, 76, 10, 5, '#2a66c4'), circle(84, 16, 3.5, '#9aa5b4'), gloss(36, 26, 4, 10, 0, .5), rect(32, 44, 6, 40, 3, WHITE, .3)]
    return out


def fuel_pump():
    out = [band(98, 66, 14, 5, -90, 90, '#3a4252'), rect(108, 66, 6, 30, 3, '#3a4252'), path('M104 92H118L114 106H108Z', '#636d7c')]
    out += sr(18, 10, 74, 112, 12, RED)
    out += [rect(28, 22, 50, 32, 5, '#3a4252'), rect(32, 26, 42, 14, 3, '#7fe0a0'), rect(34, 44, 20, 5, 2.5, '#8792a2'),
            rect(12, 112, 86, 12, 5, '#636d7c'), rect(90, 40, 12, 22, 4, '#636d7c'), circle(46, 80, 10, '#ffd23f'),
            circle(46, 80, 5, '#e09a1c'), gloss(30, 18, 10, 3, -10, .5)]
    return out


def tyre_wheel():
    out = [circle(66, 66, 58, '#1d2028'), circle(63, 62.5, 56, TIRE)]
    for i in range(16):
        a = i * 22.5
        p0, p1 = polar(63, 62.5, 54, a), polar(63, 62.5, 46, a)
        out.append(bar(p0[0], p0[1], p1[0], p1[1], 5, '#454b58'))
    out += [circle(64, 64, 34, '#8792a2'), circle(62, 61.5, 32, '#c9d2de'), circle(62, 61.5, 14, '#8792a2')]
    for i in range(5):
        p = polar(62, 61.5, 22, i * 72 - 90)
        out.append(circle(p[0], p[1], 4, '#636d7c'))
    out += [circle(62, 61.5, 7, '#636d7c'), gloss(40, 30, 14, 6, -32, .25), gloss(50, 48, 8, 4, -35, .6)]
    return out


def police_light():
    out = []
    for a in (-160, -130, -50, -20):
        p0, p1 = polar(64, 66, 50, a), polar(64, 66, 62, a)
        out.append(bar(p0[0], p0[1], p1[0], p1[1], 6, '#ff6b6b'))
    out += [path('M26 96V70C26 48 42 32 64 32C86 32 102 48 102 70V96Z', '#c42f38', transform=SH),
            path('M26 96V70C26 48 42 32 64 32C86 32 102 48 102 70V96Z', '#f2445f', .95),
            path('M54 40C62 38 70 40 74 44V92H54Z', '#ff8b8b'), gloss(42, 54, 6, 14, 15, .55)]
    out += sr(14, 92, 100, 28, 8, DARK) + [rect(22, 100, 80, 4, 2, WHITE, .25)]
    return out


def traffic_light(horizontal):
    cols = ['#f2445f', '#ffc83a', '#5ccb6a']
    out = []
    if horizontal:
        out += sr(6, 34, 116, 56, 18, DARK)
        for i, col in enumerate(cols):
            x = 26 + i * 37
            out += [circle(x, 61, 14, '#1d2028'), circle(x, 61, 12, col, 1 if i == 2 else .35)]
        out += [circle(96, 56, 4, WHITE, .6), gloss(28, 40, 12, 2.5, 0, .35)]
    else:
        out += sr(36, 4, 56, 120, 18, DARK)
        for i, col in enumerate(cols):
            y = 26 + i * 37
            out += [circle(63, y, 14, '#1d2028'), circle(63, y, 12, col, 1 if i == 0 else .35)]
        out += [circle(58, 21, 4, WHITE, .6), gloss(48, 10, 8, 2.5, 0, .35)]
    return out


def stop_sign():
    """🛑 a red octagon with a white border on a short post, STOP in thick white letters centred on it."""
    octa = lambda r, cx=64, cy=64: [polar(cx, cy, r, 22.5 + i * 45) for i in range(8)]
    w, t = WHITE, 6.4
    out = [rect(60, 96, 8, 30, 3, '#8792a2'), rpoly(octa(58, 67, 67.5), 6, '#c42f38'), rpoly(octa(58), 6, w),
           rpoly(octa(52), 5, '#f2445f')]
    red = '#f2445f'
    top, bot, lw, gap = 52.5, 75.5, 16, 4      # the centre lines of the strokes
    x0 = 64 - (4 * lw + 3 * gap) / 2
    r = (bot - top) / 4
    # S: two round bowls meeting in the middle
    sx = x0 + lw / 2
    out += [band(sx, top + r, r, t, 90, 330, w), band(sx, bot - r, r, t, -90, 150, w)]
    # T
    tx = x0 + lw + gap
    out += [thick((tx + t / 2 - 1, top), (tx + lw - t / 2 + 1, top), t, w), thick((tx + lw / 2, top), (tx + lw / 2, bot), t, w)]
    # O: a white stadium with a red one inside
    ox = tx + lw + gap
    out += [rect(ox, top - t / 2, lw, bot - top + t, lw / 2, w), rect(ox + t, top + t / 2, lw - 2 * t, bot - top - t, (lw - 2 * t) / 2, red)]
    # P
    px = ox + lw + gap + t / 2
    pr = 6
    bx = px + lw - t - pr
    out += [thick((px, top), (px, bot), t, w), thick((px, top), (bx, top), t, w), thick((px, top + 2 * pr), (bx, top + 2 * pr), t, w),
            band(bx, top + pr, pr, t, -90, 90, w)]
    out += [gloss(42, 28, 14, 5, -25, .4)]
    return out
def construction():
    out = [rect(20, 50, 8, 74, 3, '#8792a2'), rect(100, 50, 8, 74, 3, '#8792a2'), rect(12, 116, 24, 8, 4, '#636d7c'),
           rect(92, 116, 24, 8, 4, '#636d7c')]
    for y in (48, 84):
        out += sr(6, y, 116, 26, 6, ('#ff9a2e', '#d4700f'))
        for i in range(4):
            x = 22 + i * 24
            out.append(path(f'M{x} {y}H{x + 12}L{x + 2} {y + 22.5}H{x - 10}Z', WHITE))
    out += [rect(54, 30, 20, 16, 5, '#3a4252'), circle(64, 30, 12, '#ffb22e'), circle(62, 28, 9, '#ffd84d'),
            circle(60, 25, 3, WHITE, .7)]
    return out


def drawings():
    out = {}
    out['1f697'] = sedan(RED)
    out['1f695'] = taxi()
    out['1f693'] = police_car()
    out['1f699'] = suv()
    out['1f6fb'] = pickup()
    out['1f690'] = minibus()
    out['1f691'] = ambulance()
    out['1f69a'] = delivery_truck()
    out['1f69b'] = lorry()
    out['1f692'] = fire_engine()
    out['1f68c'] = bus_side(('#ffb22e', '#e0861a'))
    out['1f68e'] = bus_side(RED, poles=True)
    out['1f3ce'] = racing_car()
    out['1f3cd'] = motorcycle()
    out['1f6f5'] = scooter()
    out['1f6fa'] = tuk_tuk()
    out['1f69c'] = tractor()
    out['1f6b2'] = bicycle()
    out['1f6f4'] = kick_scooter()
    out['1f6f9'] = skateboard()
    out['1f6fc'] = roller_skate()
    out['1f9bd'] = wheelchair(False)
    out['1f9bc'] = wheelchair(True)
    out['1f698'] = oncoming_car()
    out['1f696'] = oncoming_taxi()
    out['1f694'] = oncoming_police()
    out['1f68d'] = oncoming_bus()
    out['1f68f'] = bus_stop()
    out['1f6e3'] = motorway()
    out['1f6e4'] = railway_track()
    out['1f6e2'] = oil_drum()
    out['26fd'] = fuel_pump()
    out['1f6de'] = tyre_wheel()
    out['1f6a8'] = police_light()
    out['1f6a5'] = traffic_light(True)
    out['1f6a6'] = traffic_light(False)
    out['1f6d1'] = stop_sign()
    out['1f6a7'] = construction()
    return out
