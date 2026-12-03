"""SavEmojis Color — reptiles and sea animals (the frog and the dragon face are in _animals_faces)."""

from sets._animals_kit import *  # noqa: F401,F403
from sets._animals_faces import solid


def teeth(xs, y, s=4, down=True, color=WHITE):
    k = 1 if down else -1
    return [path(f'M{x - s / 2} {y}L{x} {y + s * k}L{x + s / 2} {y}Z', color) for x in xs]


# ---------------------------------------------------------------- reptiles

def crocodile():
    B, S, L = '#5aa84a', '#3d8434', '#c4e08a'
    body = ('M4 72C4 64 12 60 26 60L44 58C56 48 82 46 98 52C110 56 118 64 124 76C112 72 102 76 92 82C72 88 50 86 40 82'
            'L26 82C12 82 4 80 4 72Z')
    out = [rect(54, 76, 10, 20, 5, S), rect(90, 74, 10, 18, 5, S)]
    out += sp(body, B, S)
    out += [rect(46, 78, 11, 20, 5.5, B), rect(80, 78, 11, 18, 5.5, B), ellipse(51, 98, 8, 3.5, B), ellipse(85, 96, 8, 3.5, B)]
    out += [path('M6 74C14 76 30 78 44 78C58 80 74 80 92 78C80 86 58 88 40 84L26 84C14 84 6 80 6 74Z', L)]
    out += teeth((10, 16, 22, 28, 34), 72, 4.5)
    out += [seg(6, 71, 40, 71, 2.6, '#2f6a28')]
    for x in range(56, 112, 9):
        out.append(circle(x, 52 + (x - 56) * .12, 3.4, '#3d8434'))
    out += sc(40, 54, 8, B, S) + eye(40, 54, 3.6, 4.6) + [circle(9, 62, 2.6, '#2f6a28')]
    out += [gloss(66, 54, 12, 3, -8, .45)]
    return out


def turtle():
    G, GS, H, HS, P = '#4f9a4a', '#357a32', '#9ad06a', '#74ae48', '#7cc06a'
    out = solid(lambda c: [ellipse(14, 70, 13, 11, c), rect(12, 64, 20, 14, 7, c), ellipse(36, 92, 9, 12, c),
                           ellipse(96, 92, 9, 12, c), path('M110 80L124 86L110 88Z', c)], H, HS)
    out += sp('M24 82C24 50 44 30 68 30C92 30 114 50 114 82Z', G, GS)
    out += [rect(18, 78, 100, 10, 5, '#a8784a')]
    for pts in ([(50, 40), (68, 36), (86, 40), (80, 56), (56, 56)], [(56, 62), (80, 62), (88, 76), (48, 76)],
                [(32, 76), (36, 60), (48, 62), (42, 76)], [(104, 76), (100, 60), (88, 62), (94, 76)]):
        out.append(path(rounded_polygon(pts, 3), P))
    out += eye(10, 66, 3.6, 4.6) + [band(8, 70, 5, 2.4, 50, 120, '#3d6a28')]
    out += [gloss(46, 42, 10, 4, -30, .45)]
    return out


def lizard():
    B, S, L = '#7cc84a', '#58a030', '#c8ec8a'
    out = []
    for x0, y0, x1, y1, x2, y2 in ((52, 44, 34, 52, 26, 66), (66, 38, 82, 26, 96, 30), (66, 80, 50, 92, 46, 106), (80, 74, 98, 82, 106, 96)):
        out += [seg(x0, y0, x1, y1, 7, S), seg(x1, y1, x2, y2, 6, S)]
        for a in (-40, 0, 40):
            ang = math.degrees(math.atan2(y2 - y1, x2 - x1)) + a
            out.append(seg(x2, y2, *polar(x2, y2, 5, ang), 3, S))
    out += solid(lambda c: [ellipse(36, 26, 13, 17, c, rotate=-45), ellipse(64, 60, 15, 30, c, rotate=-45),
                            band(100, 92, 20, 9, -150, 80, c)], B, S)
    out += [ellipse(66, 62, 7, 20, L, rotate=-45)]
    for x, y in ((56, 48), (70, 62), (82, 74)):
        out.append(circle(x - 6, y + 2, 2.6, '#4a8a26'))
    out += eye(28, 26, 3.4, 4.4) + eye(40, 16, 3.4, 4.4)
    out += [gloss(32, 18, 5, 3, -45, .5)]
    return out


def snake():
    B, S, D = '#6cc04a', '#4a9a2e', '#3f8a28'
    out = solid(lambda c: [ellipse(64, 102, 50, 16, c)], B, S)
    out += solid(lambda c: [ellipse(66, 82, 38, 13, c)], B, S)
    out += solid(lambda c: [ellipse(68, 64, 26, 10, c), seg(84, 62, 84, 40, 14, c), ellipse(70, 30, 20, 14, c)], B, S)
    for x, y in ((40, 102), (64, 106), (88, 102), (48, 82), (72, 84), (60, 64)):
        out.append(path(rounded_polygon([(x - 6, y), (x, y - 4), (x + 6, y), (x, y + 4)], 1.5), D))
    out += [rect(36, 35, 16, 3, 1.5, '#e8403c'), seg(38, 36, 32, 32, 2.6, '#e8403c'), seg(38, 36, 32, 40, 2.6, '#e8403c')]
    out += eye(64, 26, 4, 5.5) + eye(80, 26, 4, 5.5)
    out += [gloss(62, 22, 7, 3.5, -30, .5), gloss(36, 96, 10, 3, -15, .4)]
    return out


def dragon():
    B, S, L, Y = '#4cb45a', '#2f8a40', '#a6e08a', '#f2c94a'
    out = [rect(56, 84, 11, 28, 5.5, S), rect(90, 84, 11, 28, 5.5, S)]
    wing = 'M66 58C64 34 74 14 96 6C94 18 100 22 108 22C100 30 104 38 112 40C100 46 92 54 86 62Z'
    out += sp(wing, '#7fd08a', '#4fa65e')
    for i in range(7):
        x = 46 + i * 10
        out.append(path(f'M{x - 5} 64L{x} {54 - (3 if i < 3 else 0)}L{x + 5} 64Z', Y))
    out += solid(lambda c: [ellipse(74, 76, 32, 18, c), path('M48 74C40 60 34 46 30 36L46 30C50 44 56 56 62 64Z', c),
                            path('M102 78C116 82 122 96 112 108C106 112 98 110 100 104C110 100 110 92 98 90Z', c),
                            rect(44, 84, 12, 28, 6, c), rect(80, 84, 12, 28, 6, c), ellipse(30, 30, 20, 14, c, rotate=-10)], B, S)
    out += [path('M100 104L112 106L106 116Z', Y)]
    out += [ellipse(76, 84, 22, 8, L), ellipse(18, 36, 12, 7, L, rotate=-10)]
    out += sp('M38 20C40 12 46 6 54 4C50 10 48 16 46 22Z', '#fff0c4', '#e0c47e')
    out += eye(32, 24, 4, 5.5) + [ellipse(12, 30, 2.4, 2, '#2a5e2a'), band(18, 36, 8, 2.6, 60, 130, '#2a5e2a')]
    out += [gloss(68, 66, 10, 3.5, -10, .4), gloss(28, 20, 5, 3, -20, .5)]
    return out


def sauropod():
    B, S, L = '#4f9fb0', '#357a8c', '#a8dce4'
    out = [rect(54, 76, 12, 36, 6, S), rect(92, 76, 12, 36, 6, S)]
    out += solid(lambda c: [ellipse(76, 70, 34, 22, c), path('M50 66C40 48 30 30 26 18L40 12C44 26 54 44 64 58Z', c),
                            ellipse(28, 16, 14, 9, c, rotate=-15), path('M104 64C116 72 124 88 122 108C118 96 110 86 98 80Z', c),
                            rect(44, 76, 13, 36, 6.5, c), rect(82, 76, 13, 36, 6.5, c)], B, S)
    out += [ellipse(78, 82, 24, 7, L)]
    for x, y in ((64, 58), (78, 54), (92, 58)):
        out.append(circle(x, y, 3.6, '#357a8c'))
    out += eye(26, 13, 3.2, 4.2) + [band(20, 18, 6, 2.2, 60, 130, '#24606e')]
    out += [gloss(64, 56, 10, 4, -10, .4), gloss(26, 8, 5, 2.5, -15, .5)]
    return out


def t_rex():
    B, S, L = '#62b04a', '#44902e', '#c8ec8a'
    out = [path('M70 82L76 114H88L84 82Z', S), rect(68, 108, 22, 7, 3.5, S)]
    out += solid(lambda c: [path('M44 40C58 40 66 50 70 60C80 60 100 66 112 80C118 88 124 100 124 108C112 98 100 96 88 94C80 100 66 100 58 92C48 82 44 66 44 56Z', c),
                            path('M20 18C34 10 54 14 58 26C62 38 56 50 46 52H34C26 52 20 48 18 42C14 34 12 24 20 18Z', c),
                            rect(54, 86, 13, 28, 6.5, c), rect(48, 108, 24, 7, 3.5, c)], B, S)
    out += [path('M18 40C28 42 40 42 52 40C50 48 44 52 36 52H32C26 52 20 48 18 40Z', L)]
    out += [path('M44 60C52 72 60 84 70 90C64 92 56 88 50 80Z', L)]
    out += teeth((22, 28, 34, 40, 46), 40, 4.5)
    out += [seg(58, 66, 50, 74, 4, S), seg(50, 74, 46, 72, 3, S)]
    for x, y in ((70, 64), (84, 66), (98, 72)):
        out.append(circle(x, y - 6, 3.2, '#44902e'))
    out += eye(42, 26, 4, 5.5) + [rect(32, 18, 16, 4, 2, '#3a7a28', rotate=(10, 40, 20)), circle(20, 26, 2.4, '#2f6a1e')]
    out += [gloss(30, 18, 7, 3.5, -20, .5)]
    return out


# ---------------------------------------------------------------- sea

def whale_body(B, S, L):
    body = 'M8 66C8 42 32 30 60 32C88 34 104 52 108 72L122 56C126 62 124 76 116 84C104 98 80 104 56 104C28 104 8 90 8 66Z'
    out = sp(body, B, S)
    out += [path('M10 74C18 92 40 100 64 98C86 96 100 90 108 80C96 84 70 86 48 84C30 82 18 80 10 74Z', L)]
    for y in (86, 92):
        out.append(rect(20, y, 36, 2.5, 1.25, '#ffffff', .55))
    out += [path('M58 82C66 82 74 88 74 96C68 94 62 90 58 82Z', S)]
    return out


def spouting_whale():
    B, S, L = '#4f8fe0', '#2f6ac0', '#c9e4fa'
    out = whale_body(B, S, L)
    out += eye(30, 64, 4.5, 6) + [band(30, 72, 10, 3.4, 40, 140, '#1f4a8a'), ellipse(42, 74, 6, 4, BLUSH, .45)]
    for x, a in ((44, -30), (52, 0), (60, 30)):
        out.append(drop(*polar(52, 24, 14, -90 + a), 7, TEAR, rotate=a))
    out += [rect(48, 14, 8, 18, 4, '#7fcaf5'), gloss(34, 42, 10, 5, -25, .5)]
    return out


def whale():
    B, S, L = '#3a6fc0', '#24509a', '#b4d2f2'
    body = 'M4 60C4 46 22 40 50 42C78 44 100 52 112 62L124 48C126 56 124 70 118 78C108 90 84 96 56 94C24 92 4 78 4 60Z'
    out = sp(body, B, S)
    out += [path('M6 66C14 82 36 90 60 88C84 86 100 80 112 72C96 76 70 78 48 76C28 74 14 72 6 66Z', L)]
    for y in (78, 83):
        out.append(rect(14, y, 40, 2.4, 1.2, '#ffffff', .55))
    out += [path('M50 76C60 76 70 84 72 94C64 92 56 86 50 76Z', S)]
    out += eye(24, 60, 3.6, 4.8) + [gloss(40, 48, 12, 4, -10, .45)]
    return out


def dolphin():
    B, S, L = '#6aa8d8', '#4a86b8', '#e4f2fb'
    body = 'M10 70C14 48 40 30 68 32C88 34 104 46 110 64L124 60C122 70 118 76 112 80L122 92C114 94 106 90 102 84C94 92 80 96 66 92C50 88 40 80 26 78C20 78 14 76 10 70Z'
    out = [path('M64 34L76 12L84 38Z', S)]
    out += sp(body, B, S)
    out += [path('M12 72C22 74 34 76 48 82C60 88 76 90 90 86C78 80 60 76 44 72C30 70 18 70 12 72Z', L)]
    out += [path('M56 74C62 78 64 86 60 94C54 88 52 80 56 74Z', S)]
    out += eye(34, 56, 4, 5.5) + [band(22, 64, 9, 2.6, 30, 110, '#2f5f8a')]
    out += [gloss(52, 42, 10, 4, -20, .5)]
    return out


def orca():
    K, KS, W = '#2b2f3a', '#16181f', '#fbfbfb'
    body = 'M6 66C6 48 28 38 56 40C82 42 100 52 110 64L124 50C126 58 124 72 118 80C108 92 84 98 56 96C26 94 6 84 6 66Z'
    out = [path('M56 42C58 24 62 10 70 4C72 20 72 32 76 44Z', KS)]
    out += sp(body, K, KS)
    out += [path('M8 72C18 88 40 94 64 92C80 90 92 84 98 78C84 80 60 80 44 78C28 76 16 74 8 72Z', W)]
    out += [ellipse(38, 56, 10, 5, W, rotate=-10), ellipse(82, 58, 12, 5, '#9aa0ae', rotate=-6)]
    out += [path('M50 80C58 80 66 88 66 96C58 94 52 88 50 80Z', KS)]
    out += eye(26, 60, 3.4, 4.4)[0:1] + [circle(27.5, 58.5, 1.4, WHITE, .9)]
    out += [gloss(42, 46, 10, 3.5, -10, .35)]
    return out


def seal():
    B, S, L = '#9aa3b0', '#78818f', '#d6dce4'
    body = 'M18 62C18 46 28 36 42 36C56 36 62 50 66 64C78 78 98 86 114 88C122 90 122 100 114 102C90 108 60 108 40 100C26 94 18 80 18 62Z'
    out = sp('M108 92C116 82 124 82 126 88C124 94 118 98 110 100Z', B, S)
    out += sp(body, B, S) + sc(40, 44, 24, B, S)
    out += [path('M24 76C36 80 54 92 70 102C56 104 40 100 30 94C24 88 22 82 24 76Z', L)]
    out += [ellipse(54, 102, 14, 5, S, rotate=-15)]
    out += eye(30, 40, 4.5, 6) + eye(50, 40, 4.5, 6)
    out += [ellipse(40, 54, 10, 7, L)] + nose(40, 51, 4, 3) + wsmile(40, 56, 3.6, 2.4)
    out += [seg(32, 55, 14, 50, 2, '#5a6270', .7), seg(32, 58, 14, 62, 2, '#5a6270', .7), seg(48, 55, 66, 50, 2, '#5a6270', .7),
            seg(48, 58, 66, 62, 2, '#5a6270', .7)]
    out += [gloss(30, 28, 8, 4, -30, .5), gloss(80, 84, 10, 3, 20, .35)]
    return out


def fish(B='#5b8def', S='#3a68c8', F='#ffb547', L='#cfe0fb'):
    body = 'M8 64C20 40 44 30 66 32C84 34 96 46 102 56L122 38C126 54 126 74 122 90L102 72C96 84 84 94 66 96C44 98 20 88 8 64Z'
    out = [path('M44 34C52 20 70 16 80 22C74 28 70 32 70 36Z', F), path('M52 92C58 102 70 106 78 104C72 98 70 94 68 90Z', F)]
    out += sp(body, B, S)
    out += [path('M10 66C24 84 46 92 66 90C80 88 92 80 98 72C82 78 60 80 42 76C28 74 18 70 10 66Z', L)]
    out += [band(50, 64, 16, 3.6, -60, 60, S)]
    out += eye(26, 58, 5, 6.5) + [band(14, 66, 6, 2.4, 20, 90, '#24448a')]
    out += [gloss(44, 44, 12, 4, -20, .5)]
    return out


def tropical_fish():
    Y, YS, B, O = '#ffd23f', '#f0a81c', '#3b6fd6', '#ff7a3a'
    out = [path('M44 30C50 14 68 6 82 10C76 18 72 26 72 34Z', O), path('M44 98C50 112 66 118 78 116C72 108 70 102 70 96Z', O),
           path('M96 64L122 44C126 56 126 72 122 84Z', O)]
    out += solid(lambda c: [path('M10 64C20 40 44 26 64 28C84 30 98 46 100 64C98 82 84 98 64 100C44 102 20 88 10 64Z', c)], Y, YS)
    out += [path('M34 38C40 34 46 32 50 32C54 50 54 78 50 96C46 96 40 94 34 90C38 74 38 54 34 38Z', B),
            path('M70 30C76 32 80 34 84 38C88 54 88 74 84 90C80 94 76 96 70 98C74 76 74 52 70 30Z', B)]
    out += eye(24, 58, 4.5, 6) + [band(16, 68, 5, 2.4, 20, 90, '#8a5a10')]
    out += [gloss(52, 40, 4, 8, 10, .4)]
    return out


def blowfish():
    B, S, L = '#f2c46a', '#d29f40', '#fff1d0'
    out = []
    for i in range(14):
        a = i * 360 / 14
        x0, y0 = polar(62, 64, 40, a - 6)
        x1, y1 = polar(62, 64, 52, a)
        x2, y2 = polar(62, 64, 40, a + 6)
        out.append(path(f'M{num(x0)} {num(y0)}L{num(x1)} {num(y1)}L{num(x2)} {num(y2)}Z', '#c9853a'))
    out += [path('M96 64L122 48C124 58 124 70 122 80Z', '#ff9a2e')]
    out += solid(lambda c: [circle(62, 64, 42, c)], B, S)
    out += [ellipse(60, 84, 32, 18, L)]
    for x, y in ((44, 40), (62, 34), (80, 40), (88, 58), (36, 60)):
        out.append(circle(x, y, 2.4, '#b8782a'))
    out += eye(42, 56, 5, 6.5) + eye(66, 56, 5, 6.5)
    out += [ellipse(28, 72, 6, 7, '#e8605e'), ellipse(28, 72, 3, 4, '#a83a3a')]
    out += [ellipse(80, 76, 10, 6, '#ff9a2e', rotate=-30), gloss(42, 34, 10, 5, -30, .5)]
    return out


def shark():
    B, S, L = '#8f9aab', '#6c788c', '#f2f4f7'
    body = 'M4 66C10 50 32 42 56 42C80 42 100 50 110 60L124 42C124 58 124 74 122 92L108 74C96 84 76 90 56 90C30 90 10 80 4 66Z'
    out = [path('M50 44C54 30 62 16 72 10C74 24 74 36 78 46Z', S), path('M70 86L80 102L84 86Z', S)]
    out += sp(body, B, S)
    out += [path('M6 68C14 80 34 86 56 86C76 86 92 80 104 72C86 76 66 76 46 74C28 72 14 70 6 68Z', L)]
    out += [path('M10 70C18 72 28 72 36 70C30 76 18 76 10 70Z', '#5a2a3a')] + teeth((16, 22, 28), 70.5, 3.5)
    for x in (40, 46, 52):
        out.append(rect(x, 56, 2.6, 12, 1.3, S))
    out += eye(22, 56, 3.6, 4.8) + [gloss(52, 48, 12, 3.5, -8, .45)]
    return out


def octopus():
    B, S, L = '#f2785a', '#d05438', '#ffc2ae'
    out = []
    legs = [(36, 70, 18, 104, 10, 96), (50, 76, 40, 112, 30, 112), (64, 78, 64, 116, 56, 116), (78, 76, 88, 112, 98, 112),
            (92, 70, 110, 104, 118, 96)]
    def tent(c):
        r = []
        for x0, y0, x1, y1, x2, y2 in legs:
            r += [seg(x0, y0, x1, y1, 11, c), seg(x1, y1, x2, y2, 9, c)]
        return r
    out += solid(tent, B, S)
    for x0, y0, x1, y1, x2, y2 in legs:
        for t in (.45, .75):
            out.append(circle(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, 2.2, L))
    out += solid(lambda c: [ellipse(64, 50, 38, 38, c), ellipse(64, 70, 34, 14, c)], B, S)
    out += eyes(54, 15, rx=5.5, ry=7.5) + smile(64, 62, 8, 3.6) + [ellipse(40, 66, 6, 4, BLUSH, .45), ellipse(88, 66, 6, 4, BLUSH, .45)]
    for x, y in ((46, 28), (80, 26), (88, 40)):
        out.append(circle(x, y, 3, L))
    out += [gloss(46, 24, 10, 5, -30, .5)]
    return out


def spiral_shell():
    B, S, L, D = '#f6c9a0', '#d9a070', '#fff0e0', '#c97a4a'
    out = sp('M14 108C8 80 18 48 44 28C70 10 104 16 114 44C122 68 108 92 84 100C60 108 40 110 14 108Z', B, S)
    out += [band(78, 62, 30, 7, 100, 330, D), band(80, 60, 18, 6, 140, 420, D), band(80, 58, 7, 5, 200, 470, D)]
    out += [path('M14 108C26 96 40 92 56 96C44 102 30 106 14 108Z', L)]
    out += [gloss(46, 36, 12, 5, -35, .5)]
    return out


def coral():
    C, CS = '#f26a7a', '#c94a5c'
    def br(c):
        r = [seg(64, 118, 64, 70, 14, c), seg(64, 80, 38, 54, 11, c), seg(38, 54, 30, 24, 10, c), seg(38, 56, 16, 46, 9, c),
             seg(64, 76, 92, 50, 11, c), seg(92, 50, 98, 20, 10, c), seg(92, 52, 114, 44, 9, c), seg(64, 72, 64, 30, 10, c),
             seg(64, 44, 52, 26, 8, c), seg(64, 44, 76, 22, 8, c)]
        return r
    out = solid(br, C, CS)
    for x, y in ((30, 24), (16, 46), (98, 20), (114, 44), (52, 26), (76, 22), (64, 30)):
        out.append(circle(x, y, 3, '#ffd0d6'))
    for x, y in ((50, 70), (76, 66), (64, 96)):
        out.append(circle(x, y, 2.2, '#ffd0d6'))
    out += [gloss(58, 60, 2.5, 12, 0, .4)]
    return out


def jellyfish():
    B, S, L = '#c79af2', '#a072d8', '#ead8ff'
    out = []
    for i, x in enumerate((30, 46, 64, 82, 98)):
        pts = [(x + 6 * math.sin(k * 1.3 + i), 66 + k * 9) for k in range(7)]
        color = '#b98ae8' if i % 2 == 0 else '#dcb4f8'
        for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
            out.append(seg(x0, y0, x1, y1, 6 if i % 2 == 0 else 4.5, color))
    out += solid(lambda c: [path('M14 66C14 34 36 14 64 14C92 14 114 34 114 66C104 72 96 66 89 72C82 66 72 72 64 68C56 72 46 66 39 72C32 66 24 72 14 66Z', c)], B, S, 3, 3)
    out += [path('M24 58C26 38 42 24 64 22C50 30 40 44 38 60Z', L, .8)]
    out += eyes(46, 14, rx=4.5, ry=6) + smile(64, 50, 6, 3)
    out += [gloss(40, 30, 10, 5, -30, .55)]
    return out


def crab():
    R, RS, L = '#e8503c', '#bb3424', '#ff9a86'
    out = []
    for s in (1, -1):
        for i, y in enumerate((70, 82, 94)):
            x0 = 64 - 34 * s
            out += [seg(x0, y, x0 - 18 * s, y + 6, 6, RS), seg(x0 - 18 * s, y + 6, x0 - 24 * s, y + 18, 5, RS)]
    claw = 'M30 20C16 22 8 34 12 46C16 54 26 56 34 52L28 44C24 40 26 34 32 34L38 40C42 32 40 22 30 20Z'
    out += [seg(36, 60, 26, 46, 8, R), seg(92, 60, 102, 46, 8, R)]
    out += sp(claw, R, RS) + [g(sp(claw, R, RS), 'matrix(-1 0 0 1 128 0)')]
    out += [seg(54, 56, 50, 40, 4, R), seg(74, 56, 78, 40, 4, R)]
    out += solid(lambda c: [ellipse(64, 76, 36, 26, c)], R, RS)
    out += [circle(50, 38, 7, WHITE), circle(78, 38, 7, WHITE)] + eye(50, 38, 4, 5) + eye(78, 38, 4, 5)
    out += smile(64, 80, 9, 3.6) + [ellipse(44, 84, 6, 4, '#ff9aa8', .5), ellipse(84, 84, 6, 4, '#ff9aa8', .5)]
    out += [gloss(48, 62, 10, 4.5, -25, .5), gloss(20, 28, 4, 2.5, -30, .5)]
    return out


def lobster():
    R, RS = '#d63a2a', '#a8261a'
    out = [seg(56, 30, 40, 4, 2.4, RS), seg(72, 30, 88, 4, 2.4, RS)]
    for s in (1, -1):
        for y in (52, 62, 72):
            out.append(seg(64 - 12 * s, y, 64 - 28 * s, y + 8, 4, RS))
    claw = 'M44 46C36 40 22 40 14 30C10 22 14 12 22 12C30 12 32 20 28 24C26 28 30 30 34 26C40 22 44 28 40 32C46 34 50 40 48 46Z'
    out += sp(claw, R, RS) + [g(sp(claw, R, RS), 'matrix(-1 0 0 1 128 0)')]
    out += solid(lambda c: [ellipse(64, 44, 15, 18, c)] + [ellipse(64, 68 + i * 11, 13 - i, 7, c) for i in range(4)] +
                 [path('M64 106L46 120C52 124 58 122 64 118C70 122 76 124 82 120Z', c)], R, RS)
    for i in range(4):
        out.append(rect(54 + i, 70 + i * 11, 20 - 2 * i, 2, 1, '#ff8a76', .6))
    out += eye(58, 34, 3, 4) + eye(70, 34, 3, 4)
    out += [gloss(58, 40, 4, 7, 10, .45), gloss(22, 18, 4, 2.5, -30, .5)]
    return out


def shrimp():
    O, OS, L = '#ff8a5a', '#e0663a', '#ffc6a8'
    out = [seg(30, 34, 10, 12, 2.4, OS), seg(34, 30, 24, 6, 2.4, OS)]
    segs = [(36, 40, 16), (54, 34, 15), (72, 36, 14), (86, 48, 13), (92, 64, 12), (88, 80, 11), (76, 90, 10)]
    for x, y, r in segs[1:]:
        out += [seg(x, y + r * .6, x - 6, y + r + 8, 3, OS)]
    out += solid(lambda c: [circle(x, y, r, c) for x, y, r in segs] + [path('M76 90L58 96L62 106L74 102L76 112L84 100Z', c)], O, OS)
    for x, y, r in segs[1:]:
        out.append(band(x, y, r * .7, 2.2, 200, 320, L))
    out += eye(30, 38, 4, 5.5) + [gloss(48, 26, 8, 4, -20, .5)]
    return out


def squid():
    B, S, L = '#f4a08a', '#d8786a', '#ffd6c8'
    out = []
    legs = [(46, 76, 34, 112), (56, 80, 52, 118), (64, 80, 64, 120), (72, 80, 76, 118), (82, 76, 94, 112)]
    out += solid(lambda c: [seg(x0, y0, x1, y1, 7, c) for x0, y0, x1, y1 in legs] +
                 [seg(50, 78, 18, 100, 5, c), seg(78, 78, 110, 100, 5, c), ellipse(16, 102, 6, 4, c), ellipse(112, 102, 6, 4, c)], B, S)
    out += solid(lambda c: [path('M64 4C80 18 88 40 88 60C88 72 78 82 64 82C50 82 40 72 40 60C40 40 48 18 64 4Z', c),
                            path('M48 20L26 42L44 46Z', c), path('M80 20L102 42L84 46Z', c)], B, S)
    out += eyes(64, 11, rx=4.5, ry=6) + smile(64, 70, 5, 2.8)
    for x, y in ((56, 30), (70, 40), (60, 48)):
        out.append(circle(x, y, 2.4, L))
    out += [gloss(56, 24, 4, 9, 15, .5)]
    return out


def oyster():
    T, TS, B, BS, P = '#9a8f86', '#776c64', '#c4b8ad', '#a0948a', '#f4e8ec'
    out = solid(lambda c: [path('M14 50C20 24 44 12 64 12C84 12 108 24 114 50C100 44 82 42 64 42C46 42 28 44 14 50Z', c)], T, TS)
    for x in (34, 50, 64, 78, 94):
        out.append(path(f'M64 40L{x - 3} 20L{x + 3} 20Z', '#b0a59c', .6))
    out += solid(lambda c: [path('M10 74C10 62 30 54 64 54C98 54 118 62 118 74C118 100 94 116 64 116C34 116 10 100 10 74Z', c)], B, BS)
    out += [ellipse(64, 72, 46, 14, '#f2ccd2')]
    out += sc(64, 68, 13, P, '#cdb8c2') + [circle(59, 63, 4, WHITE, .85)]
    out += [band(64, 74, 46, 3, 30, 150, '#a0948a', .6), gloss(40, 26, 10, 4, -15, .4)]
    return out


def sea():
    return {
        '1f40a': crocodile(), '1f422': turtle(), '1f98e': lizard(), '1f40d': snake(), '1f409': dragon(), '1f995': sauropod(),
        '1f996': t_rex(), '1f433': spouting_whale(), '1f40b': whale(), '1f42c': dolphin(), '1facd': orca(), '1f9ad': seal(),
        '1f41f': fish(), '1f420': tropical_fish(), '1f421': blowfish(), '1f988': shark(), '1f419': octopus(),
        '1f41a': spiral_shell(), '1fab8': coral(), '1fabc': jellyfish(), '1f980': crab(), '1f99e': lobster(),
        '1f990': shrimp(), '1f991': squid(), '1f9aa': oyster(),
    }
