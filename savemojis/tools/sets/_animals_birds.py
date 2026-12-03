"""SavEmojis Color — birds (facing left unless they look at us)."""

from sets._animals_kit import *  # noqa: F401,F403
from sets._animals_faces import solid

BEAK = ('#ffa62b', '#e07f12')
LEG = '#f08a24'


def bird_legs(xs, top=92, bottom=114, color=LEG):
    out = []
    for x in xs:
        out += [seg(x, top, x - 2, bottom, 4.5, color), seg(x - 2, bottom, x - 12, bottom, 4.5, color),
                seg(x - 2, bottom, x + 6, bottom - 2, 4.5, color)]
    return out


def songbird(B='#2fb8a6', S='#1f8f80', belly='#bff0e4', wing='#1b7f72', eye_light=True):
    out = [path('M88 66L122 50L118 64L124 72L92 84Z', wing)]
    out += bird_legs((58, 72), 90, 112)
    out += solid(lambda c: [ellipse(62, 70, 34, 26, c), circle(42, 46, 21, c)], B, S)
    out += [path('M34 76C40 92 58 98 74 94C62 90 48 84 34 76Z', belly)]
    out += [path('M56 60C74 52 96 60 102 80C88 86 68 84 56 72Z', wing)]
    out += sp('M24 40L6 48L24 54Z', *BEAK)
    out += eye(36, 42, 4.5, 6)
    out += [gloss(40, 32, 8, 4.5, -30, .5), gloss(60, 52, 6, 3, -30, .35)]
    return out


def hen():
    W, WS, R = '#fbf8f2', '#dcd2c4', '#e8403c'
    out = bird_legs((58, 76), 96, 114)
    out += [path('M84 60C88 34 108 24 120 30C116 40 112 52 104 66Z', WS)]
    out += solid(lambda c: [path('M30 50C30 34 40 26 50 28C62 30 62 46 64 56C76 52 98 54 106 66C114 82 100 102 72 102C46 102 32 88 32 70Z', c)], W, WS)
    out += [path('M38 30C36 20 42 14 46 20C48 12 56 14 54 22C60 20 62 28 56 32Z', R), ellipse(30, 58, 4.5, 7, R)]
    out += sp('M32 42L18 48L32 52Z', *BEAK)
    out += [path('M62 70C76 64 96 70 100 84C86 90 70 88 62 80Z', '#ebe3d6')]
    out += eye(42, 42, 4.2, 5.5)
    out += [gloss(48, 60, 6, 3.5, -30, .5)]
    return out


def rooster():
    R, RS, G, T1, T2 = '#d9582a', '#b23e1a', '#f6b84b', '#2b6f8f', '#3b9a63'
    out = bird_legs((58, 76), 96, 114, '#f5c242')
    out += [path('M86 70C82 40 96 14 122 12C110 24 104 40 106 62Z', T1), path('M92 74C96 50 110 36 124 36C114 46 112 60 112 76Z', T2),
            path('M96 82C104 70 116 64 124 66C116 72 112 80 108 90Z', T1)]
    out += solid(lambda c: [path('M30 50C30 34 40 26 50 28C62 30 62 46 64 56C76 52 98 54 104 66C112 82 98 102 72 102C46 102 32 88 32 70Z', c)], R, RS)
    out += [path('M34 34C44 28 58 36 62 54C64 66 54 74 42 72C34 64 32 48 34 34Z', G)]
    out += [path('M36 30C30 18 38 8 44 16C46 6 56 6 56 16C62 10 70 18 62 26C58 30 46 32 36 30Z', '#e8203c'),
            ellipse(30, 60, 5, 9, '#e8203c')]
    out += sp('M32 42L16 48L32 52Z', *BEAK)
    out += [path('M62 70C76 64 96 70 100 84C86 90 70 88 62 80Z', '#8a3216')]
    out += eye(42, 42, 4.2, 5.5)
    out += [gloss(46, 42, 4, 2.5, -30, .45)]
    return out


def turkey():
    F = [('#8a4a24', 52), ('#c97a3a', 44), ('#f2c46a', 36), ('#a35a2a', 28)]
    out = []
    for color, r in F:
        for i in range(9):
            a = 180 + 22.5 * i
            x, y = polar(64, 76, r, a)
            out.append(ellipse(x, y, 10 if r > 40 else 8, r * .38, color, rotate=a + 90))
    out += solid(lambda c: [ellipse(64, 86, 26, 28, c)], '#7a4422', '#5a2e14')
    out += [ellipse(64, 94, 16, 16, '#9a5a30')]
    out += bird_legs((56, 76), 108, 120)
    out += solid(lambda c: [ellipse(64, 54, 12, 16, c)], '#8fb4e8', '#6a8fc8')
    out += eye(58, 50, 3.4, 4.4) + eye(70, 50, 3.4, 4.4)
    out += [path('M58 56L70 56L64 64Z', BEAK[0]), path('M62 60C58 66 60 74 64 76C68 74 68 66 66 60Z', '#e8203c')]
    out += [gloss(52, 74, 6, 4, -30, .35)]
    return out


def chick_parts(c):
    return [ellipse(64, 76, 34, 30, c), circle(44, 50, 22, c)]


def baby_chick():
    Y, YS = '#ffd23f', '#f0a81c'
    out = bird_legs((60, 74), 98, 114)
    out += solid(lambda c: [ellipse(66, 76, 34, 28, c), circle(44, 50, 22, c), path('M94 66L114 56L104 76Z', c)], Y, YS)
    out += [path('M62 70C76 64 92 70 94 84C82 90 68 88 62 80Z', '#f5b41c')]
    out += sp('M24 48L8 54L24 60Z', *BEAK)
    out += eye(38, 46, 4.5, 6) + [ellipse(40, 62, 6, 4, BLUSH, .45)]
    out += [path('M44 28C42 20 48 16 50 22C54 16 60 20 56 28Z', Y)]
    out += [gloss(40, 36, 8, 4.5, -30, .55), gloss(54, 64, 6, 3, -30, .35)]
    return out


def front_chick():
    Y, YS = '#ffd23f', '#f0a81c'
    out = bird_legs((54, 82), 104, 118)
    out += solid(lambda c: [ellipse(22, 70, 14, 9, c, rotate=-30), ellipse(106, 70, 14, 9, c, rotate=30),
                            circle(64, 66, 42, c), path('M58 26C56 16 62 10 66 18C70 10 78 14 72 26Z', c)], Y, YS)
    out += eyes(58, 16, rx=5.5, ry=7.5)
    out += sp('M54 70L74 70L64 84Z', *BEAK)
    out += [ellipse(36, 76, 7, 4.5, BLUSH, .45), ellipse(92, 76, 7, 4.5, BLUSH, .45)]
    out += [gloss(44, 40, 11, 6, -30, .55), circle(28, 54, 3, WHITE, .4)]
    return out


def hatching_chick():
    E, ES = '#fbf3e4', '#dccbb0'
    out = solid(lambda c: [circle(64, 50, 26, c)], '#ffd23f', '#f0a81c')
    out += eyes(46, 10, rx=4.5, ry=6) + sp('M56 54L72 54L64 64Z', *BEAK)
    out += [ellipse(48, 58, 5, 3.4, BLUSH, .45), ellipse(80, 58, 5, 3.4, BLUSH, .45)]
    out += solid(lambda c: [path('M44 28C46 14 56 6 66 6C76 6 84 14 86 24L78 20L72 28L64 18L56 28L50 22Z', c)], E, ES)
    zig = 'M20 72L32 64L42 74L54 64L64 74L74 64L86 74L96 64L108 72C110 104 92 122 64 122C36 122 18 104 20 72Z'
    out += sp(zig, E, ES)
    out += [gloss(36, 88, 6, 12, 15, .5), gloss(54, 14, 6, 3, -30, .5)]
    return out


def penguin():
    K, KS, W = '#2f3340', '#1c1f28', '#fbfbfb'
    out = [ellipse(46, 114, 14, 6, LEG), ellipse(82, 114, 14, 6, LEG)]
    out += solid(lambda c: [ellipse(64, 66, 38, 50, c), ellipse(24, 76, 9, 26, c, rotate=18), ellipse(104, 76, 9, 26, c, rotate=-18)], K, KS)
    out += [path('M64 44C84 36 92 56 92 76C92 98 80 110 64 110C48 110 36 98 36 76C36 56 44 36 64 44Z', W)]
    out += [ellipse(50, 40, 10, 12, W), ellipse(78, 40, 10, 12, W)]
    out += eye(50, 40, 4.2, 5.5) + eye(78, 40, 4.2, 5.5)
    out += sp('M56 50L72 50L64 60Z', *BEAK)
    out += [ellipse(46, 54, 5, 3.4, BLUSH, .45), ellipse(82, 54, 5, 3.4, BLUSH, .45)]
    out += [gloss(49, 27, 8, 4.5, -30, .4)]        # on the head, inside the outline
    return out


def leaf_shape(x0, y0, x1, y1, w=.4):
    dx, dy = x1 - x0, y1 - y0
    nx, ny = -dy * w, dx * w
    return (f'M{num(x0)} {num(y0)}Q{num(x0 + dx * .5 + nx)} {num(y0 + dy * .5 + ny)} {num(x1)} {num(y1)}'
            f'Q{num(x0 + dx * .5 - nx)} {num(y0 + dy * .5 - ny)} {num(x0)} {num(y0)}Z')


def dove():
    W, WS, G = '#fbfcff', '#b6c3d6', '#5cb34a'
    out = [path(leaf_shape(66, 62, 120, 22, .32), '#d0d9e7')]
    out += solid(lambda c: [ellipse(62, 70, 38, 17, c, rotate=-8), circle(30, 54, 15, c),
                            path('M90 66L124 56L118 74L124 90L92 80Z', c)], W, WS)
    out += solid(lambda c: [path(leaf_shape(52, 66, 104, 6, .36), c)], W, WS)
    out += sp('M18 50L4 55L18 59Z', '#ffa62b', '#e07f12')
    out += [seg(8, 57, 6, 78, 2.6, '#6b8e3a')]
    for y, sd in ((64, -1), (70, 1), (76, -1)):
        out.append(ellipse(7 + sd * 5, y, 5.5, 2.8, G, rotate=-35 * sd))
    out += eye(28, 50, 3.6, 4.6) + [gloss(68, 32, 4, 10, 40, .6), gloss(50, 64, 8, 3, -10, .5)]
    return out


def eagle():
    B, BS, W = '#7a4a28', '#5a3218', '#fbfbfb'
    wing = 'M60 60C48 40 26 24 4 22C10 30 12 36 10 42C16 42 20 46 20 50C26 50 30 54 30 58C38 58 46 62 50 70Z'
    out = sp(wing, B, BS) + [g(sp(wing, B, BS), 'matrix(-1 0 0 1 128 0)')]
    out += [path('M50 100L64 120L78 100Z', W)]
    out += solid(lambda c: [ellipse(64, 76, 18, 28, c)], B, BS)
    out += solid(lambda c: [circle(64, 44, 18, c)], W, '#d8dde6')
    out += eye(56, 42, 3.6, 4.8) + eye(72, 42, 3.6, 4.8)
    out += [rect(48, 36, 14, 4, 2, '#5a3218', rotate=(15, 55, 38)), rect(66, 36, 14, 4, 2, '#5a3218', rotate=(-15, 73, 38))]
    out += sp('M56 50C58 46 70 46 72 50C72 58 68 64 62 66C64 60 60 56 56 54Z', '#ffc83a', '#e0962e')
    out += [ellipse(56, 104, 5, 4, '#ffc83a'), ellipse(72, 104, 5, 4, '#ffc83a')]
    out += [gloss(56, 34, 6, 3, -30, .45), gloss(22, 28, 8, 3, -20, .3)]
    return out


def duck():
    G, B, BS, Br, W = '#2f8a5a', '#a8adb8', '#858b98', '#8a4e2c', WHITE
    out = [path('M98 66L120 58L114 76Z', '#4a4f5c')]
    out += solid(lambda c: [path('M30 74C30 62 44 58 60 60C82 62 100 58 112 66C116 84 100 102 72 102C46 102 30 90 30 74Z', c)], B, BS)
    out += [path('M30 74C30 64 40 60 52 62C56 74 54 92 46 98C36 92 30 84 30 74Z', Br)]
    out += [path('M62 70C78 64 100 68 108 80C94 88 74 86 62 78Z', '#7c8290'), path('M86 72L100 74L96 80L84 78Z', '#3b6fd6')]
    out += solid(lambda c: [circle(42, 42, 18, c), rect(36, 42, 14, 22, 7, c)], G, '#1f6a40')
    out += [rect(34, 58, 18, 4, 2, W)]
    out += sp('M26 42C18 40 8 42 6 46C8 52 18 52 26 50Z', '#ffc83a', '#e0962e')
    out += eye(40, 38, 3.8, 5) + [gloss(40, 30, 6, 3, -30, .45), gloss(66, 64, 8, 2.5, -10, .4)]
    return out


def swan():
    W, WS = '#fbfbfb', '#d6dce6'
    out = solid(lambda c: [path('M30 84C30 70 46 66 62 70C76 72 86 60 92 46C104 50 118 70 116 86C112 104 90 110 66 110C44 110 30 100 30 84Z', c),
                           path('M40 80C30 60 20 40 30 26C38 14 54 14 58 26C62 38 48 40 46 32C44 26 38 30 40 38C44 50 54 64 56 76Z', c)], W, WS)
    out += [path('M60 82C76 74 96 76 108 90C92 100 72 98 60 90Z', '#e6ebf2')]
    out += sp('M30 28C22 30 14 36 12 42C20 42 28 38 34 34Z', '#ff8a2b', '#e06a12') + [ellipse(30, 28, 4.5, 4, '#2f3340')]
    out += eye(42, 24, 3.2, 4.2)
    out += [gloss(45, 21, 4, 2.4, -30, .5), gloss(70, 80, 8, 3, -10, .4)]
    return out


def owl():
    B, BS, F, L = '#8a5a34', '#6a3e1e', '#f2dcbc', '#c9965e'
    out = solid(lambda c: [ellipse(64, 72, 42, 46, c), path(rounded_polygon([(26, 44), (24, 12), (50, 30)], 5), c),
                           path(rounded_polygon([(102, 44), (104, 12), (78, 30)], 5), c)], B, BS)
    out += [ellipse(24, 82, 10, 24, BS, rotate=10), ellipse(104, 82, 10, 24, BS, rotate=-10)]
    out += [ellipse(64, 90, 24, 22, L)]
    for x, y in ((56, 84), (72, 84), (64, 94), (56, 102), (72, 102)):
        out.append(band(x, y - 3, 4, 2.6, 30, 150, '#8a5a34'))
    out += [circle(46, 54, 17, F), circle(82, 54, 17, F)]
    out += [circle(46, 54, 10, '#ffb31f'), circle(82, 54, 10, '#ffb31f')] + eye(46, 54, 6, 6.5) + eye(82, 54, 6, 6.5)
    out += sp('M58 64L70 64L64 76Z', '#ffa62b', '#e07f12')
    out += [ellipse(46, 116, 6, 4, '#ffa62b'), ellipse(82, 116, 6, 4, '#ffa62b'), gloss(40, 34, 8, 4, -30, .4)]
    return out


def dodo():
    B, BS, BK = '#8a96ae', '#6a7590', ('#f2dca0', '#d4b670')
    out = bird_legs((62, 80), 98, 116, '#f5c242')
    out += [path('M98 64C108 52 120 54 124 62C116 64 112 70 108 76Z', '#f6f2e8')]
    out += solid(lambda c: [ellipse(72, 76, 34, 28, c), circle(42, 48, 20, c), rect(36, 48, 20, 30, 10, c)], B, BS)
    out += [path('M64 68C76 62 92 66 96 80C84 86 72 84 64 76Z', '#6f7a92')]
    out += sp('M28 42C16 40 4 46 4 56C4 62 10 62 12 58C14 54 20 54 28 56Z', *BK) + [path('M4 56C4 62 10 62 12 58C10 58 6 58 4 56Z', '#c08a3a')]
    out += eye(42, 42, 4, 5.5) + [gloss(40, 34, 6, 3, -30, .45), gloss(66, 60, 8, 3, -15, .4)]
    return out


def feather():
    A, B, C = '#4fb3f0', '#2c8fd6', '#ffd23f'
    vane = 'M104 14C120 30 108 62 84 84C70 96 52 104 40 100C40 84 50 64 66 46C80 30 94 18 104 14Z'
    out = sp(vane, A, B)
    out += [path('M104 14C110 34 98 64 76 86C66 94 52 102 40 100C54 92 68 80 78 64C90 46 100 28 104 14Z', '#3aa2e4')]
    out += [path('M58 82L48 92L52 80Z', '#fff8ec'), path('M88 42L80 50L82 38Z', '#fff8ec')]
    out += [path('M106 12C96 40 70 76 20 118L14 116C62 74 92 40 106 12Z', '#e8f2fa')]
    out += [circle(76, 50, 6, C), gloss(80, 30, 5, 10, 40, .45)]
    return out


def flamingo():
    P, PS, D = '#ff8fb0', '#e8638e', '#d64a7a'
    out = [seg(70, 82, 70, 120, 3.5, D), seg(70, 104, 84, 96, 3.5, D), seg(84, 96, 76, 90, 3.5, D)]
    out += solid(lambda c: [path('M50 72C50 58 64 52 80 54C100 56 116 64 118 70C112 82 98 90 80 90C62 90 50 84 50 72Z', c),
                            path('M54 70C40 52 32 34 38 20C44 8 62 8 64 20C66 30 54 32 52 24C50 18 46 22 46 30C46 44 56 56 62 66Z', c)], P, PS)
    out += [path('M72 62C88 56 106 62 114 70C100 78 84 78 72 70Z', D)]
    out += sp('M40 22C32 24 26 30 26 38C26 42 30 42 32 38C34 34 38 32 42 30Z', '#fbf0e4', '#d8c6b4') + [path('M26 38C26 42 30 42 32 38L28 34Z', '#2f3340')]
    out += eye(52, 18, 3.2, 4.2) + [gloss(48, 12, 4, 2.5, -30, .5), gloss(66, 60, 8, 3, -15, .45)]
    return out


def peacock():
    G, GS, B, BS = '#2f9a6a', '#1f7a50', '#3b6fd6', '#2a50a8'
    out = solid(lambda c: [path('M64 104C30 104 6 76 8 46C10 22 30 6 64 6C98 6 118 22 120 46C122 76 98 104 64 104Z', c)], G, GS)
    for r, n, s in ((48, 9, 7), (30, 6, 6)):
        for i in range(n):
            a = 180 + (i + .5) * 180 / n - 0
            x, y = polar(64, 66, r, a + 0)
            if y > 92:
                continue
            out += [ellipse(x, y, s + 2, s + 4, '#ffd23f', rotate=a + 90), ellipse(x, y, s - 1, s + 1, B, rotate=a + 90),
                    circle(x, y + 1, s * .45, '#1c2f6a')]
    out += [seg(64, 94, 56, 120, 3.5, LEG), seg(64, 94, 72, 120, 3.5, LEG)]
    out += solid(lambda c: [ellipse(64, 86, 13, 20, c), circle(64, 58, 11, c)], B, BS)
    for x in (58, 64, 70):
        out += [seg(64, 48, x, 38, 2, B), circle(x, 37, 2.8, B)]
    out += eye(60, 56, 2.8, 3.6) + [path('M64 60L56 62L64 65Z', '#f2c46a'), ellipse(62, 54, 3, 2, WHITE, .7)]
    out += [gloss(30, 30, 10, 5, -35, .4)]
    return out


def parrot():
    R, RS, Y, B = '#e8403c', '#bb2a28', '#ffd23f', '#3b6fd6'
    out = sr(6, 98, 116, 10, 5, '#8a5a32', '#6a4020')
    out += [path('M78 84L100 124L108 120L90 82Z', B), path('M82 84L114 112L118 106L90 80Z', R)]
    out += solid(lambda c: [ellipse(66, 66, 26, 34, c, rotate=-20), circle(52, 34, 20, c)], R, RS)
    out += [path('M60 62C74 52 92 58 96 80C84 92 70 90 62 78Z', Y), path('M66 74C78 68 92 74 96 84C86 94 74 92 66 84Z', B)]
    out += [ellipse(46, 36, 10, 9, WHITE)] + eye(46, 34, 3.6, 4.6)
    out += sp('M36 30C26 28 18 36 20 48C22 54 28 52 28 48C28 42 32 40 36 42Z', '#2f3340', '#1c1f28')
    out += [seg(60, 96, 56, 102, 4.5, '#5a5e6c'), seg(70, 96, 70, 102, 4.5, '#5a5e6c')]
    out += [gloss(50, 22, 6, 3.5, -30, .5)]
    return out


def wing():
    out = []
    rows = (('#d4e3f5', '#94b0d4', 46, 40, 11, (108, 126, 144, 162, 180)),
            ('#e8f0fa', '#a9c0dc', 30, 26, 10, (118, 142, 166)),)
    for base, shade, r, rx, ry, angles in rows:
        parts = lambda c, r=r, rx=rx, ry=ry, angles=angles: [ellipse(*polar(108, 26, r, a), rx, ry, c, rotate=a) for a in angles]
        out += solid(parts, base, shade)
    out += solid(lambda c: [ellipse(90, 30, 28, 15, c, rotate=-10)], '#fbfdff', '#b9cde6')
    out += [gloss(82, 24, 14, 5, -10, .7)]
    return out


def goose():
    W, WS = '#f6f4f0', '#d6d0c8'
    out = bird_legs((62, 80), 98, 116, '#ff8a2b')
    out += [path('M98 68L122 60L114 80Z', WS)]
    out += solid(lambda c: [path('M40 76C40 64 54 60 70 62C90 64 104 62 112 70C116 88 100 104 74 104C52 104 40 92 40 76Z', c),
                            path('M48 76C42 60 38 44 34 34C30 24 38 16 46 20C54 24 52 38 54 50C56 60 60 68 62 74Z', c),
                            circle(36, 28, 13, c)], W, WS)
    out += [path('M64 72C80 66 100 70 108 82C94 90 76 88 64 80Z', '#e2ddd4')]
    out += sp('M26 22L6 14L10 22Z', '#ff8a2b', '#e06a12') + sp('M26 30L8 34L24 36Z', '#ff8a2b', '#e06a12')
    out += [ellipse(16, 25, 5, 3.5, '#c9304a')]
    out += eye(36, 24, 3.4, 4.4) + [gloss(36, 18, 5, 2.5, -30, .5), gloss(70, 68, 8, 2.5, -10, .4)]
    return out


def phoenix():
    R, RS, O, Y = '#f0482a', '#c42e18', '#ff9a2e', '#ffd84d'
    out = []
    for d, c in (('M70 76C78 96 74 112 58 124C88 120 104 100 98 78Z', R), ('M76 78C90 92 104 96 122 92C108 112 86 110 72 92Z', O),
                 ('M66 82C58 100 44 110 24 112C40 122 62 116 72 96Z', O)):
        out.append(path(d, c))
    wing = 'M66 56C56 34 36 20 8 18C18 28 20 36 16 44C26 44 30 48 30 54C40 54 46 60 46 66Z'
    out += sp(wing, O, '#e07a12') + [path('M60 58C52 42 38 32 20 28C30 36 32 42 30 48C38 48 44 54 46 60Z', Y)]
    out += solid(lambda c: [ellipse(72, 70, 16, 22, c, rotate=20), circle(84, 40, 13, c)], R, RS)
    wing2 = 'M76 58C88 36 104 24 124 24C116 34 116 42 118 50C110 50 104 54 102 60C96 60 90 64 88 70Z'
    out += sp(wing2, O, '#e07a12') + [path('M80 60C90 44 102 36 116 32C110 40 110 46 112 52C104 52 98 56 96 62Z', Y)]
    for x, h in ((80, 14), (86, 18), (92, 14)):
        out.append(path(f'M{x - 3} 30C{x - 4} {30 - h * .6} {x} {30 - h} {x} {30 - h}C{x + 2} {30 - h * .5} {x + 3} 26 {x + 3} 30Z', Y))
    out += sp('M94 40L108 44L94 48Z', '#ffd84d', '#e0a81c') + eye(86, 38, 3.2, 4.2)
    out += [gloss(66, 60, 4, 8, 20, .4)]
    return out


def birds():
    return {
        '1f983': turkey(), '1f414': hen(), '1f413': rooster(), '1f423': hatching_chick(), '1f424': baby_chick(),
        '1f425': front_chick(), '1f426': songbird(), '1f427': penguin(), '1f54a': dove(), '1f985': eagle(), '1f986': duck(),
        '1f9a2': swan(), '1f989': owl(), '1f9a4': dodo(), '1fab6': feather(), '1f9a9': flamingo(), '1f99a': peacock(),
        '1f99c': parrot(), '1fabd': wing(), '1f426-200d-2b1b': songbird('#36333e', '#1f1d24', '#5a5664', '#24222a'),
        '1fabf': goose(), '1f426-200d-1f525': phoenix(),
    }
