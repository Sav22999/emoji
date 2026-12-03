"""SavEmojis Color — animal faces (front view): monkey, dog, wolf, raccoon, cat, lion, tiger, horse, moose, donkey,
cow, pig, mouse, hamster, rabbit, bears, koala, panda, frog, dragon."""

from sets._animals_kit import *  # noqa: F401,F403


def solid(fn, base, shade, dx=3, dy=3.5):
    """fn(colour) -> shapes; the shapes in the shade colour, moved, then the same shapes in the base colour."""
    return [g(fn(shade), f'translate({dx} {dy})')] + fn(base)


def whiskers(y, color='#8a7a6e', x0=30, x1=6):
    out = []
    for dy, a in ((-4, -6), (4, 6)):
        out.append(seg(x0, y + dy, x1, y + dy + a, 2.6, color, .8))
        out.append(seg(128 - x0, y + dy, 128 - x1, y + dy + a, 2.6, color, .8))
    return out


def monkey_face():
    B, S = '#a8693a', '#82491f'
    skin = '#f6cf9f'
    out = sc(17, 66, 15, B, S) + sc(107, 66, 15, B, S) + [circle(17, 66, 8, skin), circle(107, 66, 8, skin)]
    out += sc(62, 62, 46, B, S)
    out += [path('M50 20C56 10 66 10 70 16C64 16 58 18 54 24Z', B)]
    out += [circle(47, 60, 17, skin), circle(77, 60, 17, skin), ellipse(62, 88, 31, 21, skin)]
    out += eye(47, 61, 5.5, 7.5) + eye(77, 61, 5.5, 7.5)
    out += [ellipse(57, 80, 2.6, 2, MOUTH), ellipse(67, 80, 2.6, 2, MOUTH)] + smile(62, 86, 13, 4.5)
    out += [gloss(36, 30, 12, 6, -35, .45)]
    return out


def dog_face():
    B, S = '#f2c27e', '#d39a52'
    E, ES = '#9a5a2c', '#764120'
    out = solid(lambda c: [ellipse(64, 66, 46, 44, c)], B, S)
    out += [ellipse(84, 56, 14, 15, E)]                                       # patch around one eye
    out += [ellipse(64, 90, 25, 19, '#fff4e4')]
    ear = 'M34 24C18 22 6 40 6 62C6 82 16 92 26 86C34 80 36 62 44 32Z'
    out += [path(ear, ES, transform=SH), path(ear, E), g([path(ear, ES, transform=SH), path(ear, E)], 'matrix(-1 0 0 1 128 0)')]
    out += eyes(58, 19, rx=5.5, ry=7.5)
    out += [ellipse(64, 104, 7, 8, TONGUE), rect(62.5, 100, 3, 8, 1.5, '#c94458')]
    out += nose(64, 80, 10, 7) + wsmile(64, 89, 7, 4)
    out += [gloss(46, 32, 11, 5, -30, .5)]
    return out


def wolf_face():
    B, S, L, D = '#8f99a8', '#6c7585', '#eef1f5', '#4c5462'
    head = ('M64 118C46 114 28 102 20 82L8 72L18 64C16 48 18 30 26 10L50 32C59 29 69 29 78 32L102 10C110 30 112 48 110 64'
            'L120 72L108 82C100 102 82 114 64 118Z')
    out = sp(head, B, S)
    out += [path('M30 22L46 36L34 46Z', D), path('M98 22L82 36L94 46Z', D)]
    out += [path('M64 118C52 114 40 106 36 92C42 80 52 72 64 72C76 72 86 80 92 92C88 106 76 114 64 118Z', L),
            path('M58 36H70L66 70H62Z', L), path('M20 66C30 74 36 84 36 92L22 82Z', L), path('M108 66C98 74 92 84 92 92L106 82Z', L)]
    out += [ellipse(46, 58, 5.5, 7, INK, rotate=-20), circle(48, 55, 2.2, WHITE, .95),
            ellipse(82, 58, 5.5, 7, INK, rotate=20), circle(84, 55, 2.2, WHITE, .95)]
    out += nose(64, 88, 9, 6.5) + wsmile(64, 97, 5.5, 3.6)
    out += [gloss(40, 36, 10, 5, -35, .45)]
    return out


def raccoon_face():
    B, S, D, W = '#a3a8b2', '#7c8190', '#3a3b44', '#fbfbfc'
    out = []
    for x, s in ((30, 1), (98, -1)):
        tri = rounded_polygon([(x - 16 * s, 44), (x - 8 * s, 10), (x + 16 * s, 34)], 6)
        out += sp(tri, B, S)
        out += [path(rounded_polygon([(x - 9 * s, 38), (x - 5 * s, 20), (x + 8 * s, 34)], 3), D)]
    out += solid(lambda c: [ellipse(64, 70, 52, 42, c)], B, S)
    out += [ellipse(44, 46, 13, 6, W, rotate=-12), ellipse(84, 46, 13, 6, W, rotate=12)]
    out += [ellipse(43, 64, 21, 12, D, rotate=14), ellipse(85, 64, 21, 12, D, rotate=-14), rect(54, 58, 20, 10, 5, D)]
    out += [path('M64 112C48 112 38 102 38 92C38 82 50 76 64 76C78 76 90 82 90 92C90 102 80 112 64 112Z', W)]
    for x in (44, 84):
        out += [circle(x, 63, 8, '#6e7280')] + eye(x, 63, 5, 6.5)
    out += nose(64, 86, 8, 5.5) + wsmile(64, 94, 5.5, 3.6)
    out += [gloss(36, 44, 9, 4.5, -30, .45)]
    return out


def cat_face():
    B, S, W, P = '#f7a54a', '#d97e22', '#fff6ea', '#ff9aa8'
    out = []
    for x, s in ((30, 1), (98, -1)):
        out += sp(rounded_polygon([(x - 20 * s, 56), (x - 14 * s, 6), (x + 20 * s, 36)], 7), B, S)
        out += [path(rounded_polygon([(x - 11 * s, 44), (x - 9 * s, 18), (x + 10 * s, 36)], 4), P)]
    out += solid(lambda c: [ellipse(64, 72, 50, 42, c)], B, S)
    for dx, h in ((-11, 14), (0, 18), (11, 14)):
        out.append(rect(64 + dx - 3, 30, 6, h, 3, '#d9741e'))
    out += [ellipse(52, 92, 16, 13, W), ellipse(76, 92, 16, 13, W)]
    out += eyes(66, 19, rx=5.5, ry=8)
    out += [path(rounded_polygon([(57, 81), (71, 81), (64, 89)], 3), '#f0697e')] + wsmile(64, 92, 6, 3.6)
    out += whiskers(90, '#b98a60', 36, 8)
    out += [gloss(42, 42, 11, 5, -30, .45)]
    return out


def lion_face():
    M, MS = '#c8641f', '#a04910'
    B, S = '#f7bd52', '#e0962e'
    out = [circle(66, 68, 56, MS), circle(63, 64.5, 53, M)]
    for i in range(12):
        x, y = polar(63, 64.5, 46, i * 30 + 15)
        out.append(circle(x, y, 13, M))
    out += sc(40, 38, 10, B, S) + sc(86, 38, 10, B, S) + [circle(40, 38, 5, '#e88a3a'), circle(86, 38, 5, '#e88a3a')]
    out += sc(63, 68, 35, B, S)
    out += [circle(55, 86, 11, '#fff0d6'), circle(71, 86, 11, '#fff0d6')]
    out += eye(50, 62, 5, 7) + eye(76, 62, 5, 7)
    out += nose(63, 78, 8, 6) + wsmile(63, 86, 5.5, 3.4)
    out += [gloss(30, 30, 11, 5, -40, .45)]
    return out


def tiger_face():
    B, S, W, K = '#f68a28', '#d26812', '#fff6ec', '#2f2420'
    out = []
    for x in (26, 102):
        out += sc(x, 30, 15, B, S) + [circle(x, 30, 8, W)]
    out += solid(lambda c: [ellipse(64, 70, 52, 44, c)], B, S)
    out += [path('M14 76C20 100 40 114 64 114C88 114 108 100 114 76C98 86 82 80 64 88C46 80 30 86 14 76Z', W),
            ellipse(42, 52, 10, 6, W, rotate=-10), ellipse(86, 52, 10, 6, W, rotate=10)]
    out += [path('M56 26H72L66 46H62Z', K), path('M44 30L52 30L54 40Z', K), path('M84 30L76 30L74 40Z', K)]
    for s in (1, -1):
        for y, l in ((60, 15), (74, 13)):
            pts = [(64 - 47 * s, y - 4), (64 - (47 - l) * s, y), (64 - 47 * s, y + 4)]
            out.append(path(rounded_polygon(pts, 2), K))
    out += [circle(54, 90, 11, W), circle(74, 90, 11, W)]
    out += eyes(62, 20, rx=5.5, ry=7.5)
    out += nose(64, 81, 9, 6.5) + wsmile(64, 89, 6, 3.6)
    out += [gloss(40, 38, 11, 5, -30, .45)]
    return out


def horse_face():
    B, S, M, L = '#b8763e', '#935626', '#4e2e1a', '#e2b083'
    out = []
    for x, s in ((44, 1), (84, -1)):
        out += sp(rounded_polygon([(x - 8 * s, 34), (x - 6 * s, 4), (x + 10 * s, 26)], 5), B, S)
    head = 'M64 122C46 122 36 112 36 98L32 52C30 30 44 18 64 18C84 18 98 30 96 52L92 98C92 112 82 122 64 122Z'
    out += sp(head, B, S)
    out += [path('M48 22C54 12 70 10 78 18C84 26 78 38 70 42C70 32 62 26 52 30C52 26 50 24 48 22Z', M)]
    out += [path('M60 40H68L70 84H58Z', WHITE, .9)]
    out += [ellipse(64, 104, 25, 17, L), ellipse(54, 106, 4, 5.5, M), ellipse(74, 106, 4, 5.5, M)]
    out += eye(42, 58, 5.5, 7.5) + eye(86, 58, 5.5, 7.5)
    out += [gloss(44, 34, 7, 4, -40, .45)]
    return out


def moose_face():
    B, S = '#7d4c2b', '#5b331b'
    A, AS = '#dcbc8c', '#b9935f'
    out = []
    antler = 'M44 40C30 44 12 40 6 24C4 16 8 8 12 14C14 20 16 22 18 22C18 14 20 6 25 8C28 12 26 20 28 24C30 16 32 8 37 10C40 14 36 22 38 28C42 26 46 30 44 40Z'
    out += sp(antler, A, AS) + [g(sp(antler, A, AS), 'matrix(-1 0 0 1 128 0)')]
    for x, s in ((32, 1), (96, -1)):
        out += sp(f'M{x + 10 * s} 46C{x - 4 * s} 40 {x - 18 * s} 46 {x - 22 * s} 54C{x - 10 * s} 60 {x} 58 {x + 10 * s} 54Z', B, S)
    head = 'M64 32C82 32 90 42 90 58L92 80C100 88 100 108 88 116C78 122 50 122 40 116C28 108 28 88 36 80L38 58C38 42 46 32 64 32Z'
    out += sp(head, B, S)
    out += [path('M64 84C80 84 92 92 92 104C92 114 82 120 64 120C46 120 36 114 36 104C36 92 48 84 64 84Z', '#9a6440'),
            ellipse(52, 104, 5, 6.5, '#3a2112'), ellipse(76, 104, 5, 6.5, '#3a2112')]
    out += eye(48, 62, 5, 7) + eye(80, 62, 5, 7)
    out += [gloss(50, 44, 8, 4, -30, .4)]
    return out


def donkey_face():
    B, S, L, D = '#9d928c', '#786d68', '#ece5df', '#4a403c'
    out = []
    for x, rot in ((40, -16), (88, 16)):
        out += se(x, 28, 10, 26, B, S, rot) + [ellipse(x, 30, 5, 17, '#e8b8b4', rotate=rot)]
    out += [ellipse(32, 8, 6, 7, D, rotate=-16), ellipse(96, 8, 6, 7, D, rotate=16)]
    head = 'M64 30C84 30 94 42 92 60L90 92C90 110 80 120 64 120C48 120 38 110 38 92L36 60C34 42 44 30 64 30Z'
    out += sp(head, B, S)
    out += [path('M54 32C58 22 70 22 74 32C70 40 58 40 54 32Z', D)]
    out += [ellipse(64, 100, 26, 20, L), ellipse(55, 100, 3.5, 5, D), ellipse(73, 100, 3.5, 5, D)]
    out += [band(64, 104, 8, 3.4, 40, 140, D)]
    out += eye(46, 62, 5.5, 7.5) + eye(82, 62, 5.5, 7.5)
    out += [gloss(48, 44, 8, 4, -35, .45)]
    return out


def cow_face():
    W, WS, K, P, PD, H = '#fbf8f4', '#d8cfc6', '#3a3236', '#f6a8b4', '#c4606e', ('#f3dfb4', '#cdb27c')
    out = []
    for x, s in ((26, 1), (102, -1)):
        out += sp(f'M{x + 10 * s} 24C{x} 24 {x - 14 * s} 16 {x - 16 * s} 6C{x - 8 * s} 10 {x + 2 * s} 12 {x + 12 * s} 16Z', *H)
        out += se(x - 8 * s, 46, 16, 9, W, WS, 20 * s) + [ellipse(x - 8 * s, 46, 9, 4.5, P, rotate=20 * s)]
    out += solid(lambda c: [rect(24, 16, 80, 104, 38, c)], W, WS)
    out += [path('M30 34C40 20 56 20 60 30C58 44 46 52 34 52C30 46 28 40 30 34Z', K), ellipse(92, 30, 10, 8, K, rotate=20)]
    out += [rect(26, 78, 76, 42, 21, P), ellipse(48, 98, 6, 7.5, PD), ellipse(80, 98, 6, 7.5, PD)]
    out += eye(44, 58, 5.5, 7.5) + eye(84, 58, 5.5, 7.5)
    out += [gloss(76, 26, 9, 4.5, -25, .5)]
    return out


def pig_face():
    B, S, N, D = '#f9aebd', '#e2829a', '#f28aa1', '#b8506a'
    out = []
    for x, s in ((30, 1), (98, -1)):
        out += sp(rounded_polygon([(x - 18 * s, 34), (x - 14 * s, 6), (x + 16 * s, 22)], 6), B, S)
        out += [path(rounded_polygon([(x - 11 * s, 28), (x - 9 * s, 14), (x + 6 * s, 22)], 3), N)]
    out += solid(lambda c: [ellipse(64, 68, 52, 48, c)], B, S)
    out += se(64, 84, 22, 16, N, '#dc6f8a') + [ellipse(56, 84, 4.5, 7, D), ellipse(72, 84, 4.5, 7, D)]
    out += eyes(56, 22, rx=5.5, ry=7.5)
    out += [ellipse(30, 82, 8, 5, '#ff6f8f', .4), ellipse(98, 82, 8, 5, '#ff6f8f', .4)]
    out += [gloss(42, 36, 12, 6, -30, .5)]
    return out


def pig_nose():
    B, S, D = '#f6a0b2', '#dd7a91', '#a8445c'
    out = solid(lambda c: [ellipse(64, 66, 54, 42, c)], B, S)
    out += [ellipse(62, 58, 44, 28, '#fab6c4'), ellipse(44, 66, 10, 15, D), ellipse(82, 66, 10, 15, D),
            gloss(36, 42, 13, 6, -25, .55)]
    return out


def mouse_face():
    B, S, P = '#bcbfc9', '#9396a3', '#f7a9b6'
    out = []
    for x in (26, 102):
        out += sc(x, 36, 24, B, S) + [circle(x, 37, 15, P)]
    out += solid(lambda c: [ellipse(64, 76, 42, 38, c)], B, S)
    out += eyes(70, 15, rx=5, ry=7)
    out += [ellipse(64, 88, 7, 5.5, '#f0697e'), ellipse(62, 86, 2.5, 1.6, WHITE, .5)] + wsmile(64, 95, 4.5, 3.2)
    out += whiskers(88, '#6f7280', 40, 10)
    out += [gloss(48, 52, 10, 5, -30, .5)]
    return out


def hamster_face():
    B, S, W, P = '#f2b264', '#d48d3c', '#fff4e6', '#f7a9b6'
    out = []
    for x in (30, 98):
        out += sc(x, 30, 13, B, S) + [circle(x, 30, 7, P)]
    out += solid(lambda c: [ellipse(64, 72, 54, 44, c)], B, S)
    out += [path('M10 80C14 104 36 116 64 116C92 116 114 104 118 80C104 66 86 72 64 76C42 72 24 66 10 80Z', W),
            path('M58 34H70L66 52H62Z', W, .8)]
    out += eyes(62, 22, rx=5.5, ry=7.5)
    out += [ellipse(64, 80, 6, 4.5, '#f0697e')] + wsmile(64, 86, 4.5, 3.2)
    out += [ellipse(30, 88, 9, 5.5, BLUSH, .45), ellipse(98, 88, 9, 5.5, BLUSH, .45)]
    out += [gloss(38, 46, 11, 5, -30, .5)]
    return out


def rabbit_face():
    B, S, P = '#f8f5f2', '#d7d0cb', '#f7a9b6'
    out = []
    for x, rot in ((44, -8), (84, 8)):
        out += se(x, 32, 13, 31, B, S, rot) + [ellipse(x, 34, 6.5, 22, P, rotate=rot)]
    out += solid(lambda c: [ellipse(64, 84, 44, 38, c)], B, S)
    out += eyes(78, 18, rx=5.5, ry=7.5)
    out += [ellipse(64, 92, 6, 4.5, '#f0697e')] + wsmile(64, 98, 4.5, 3.2)
    out += [ellipse(34, 96, 8, 5, BLUSH, .45), ellipse(94, 96, 8, 5, BLUSH, .45)]
    out += [gloss(42, 60, 11, 5, -30, .55), gloss(40, 18, 3.5, 8, -8, .5)]
    return out


def bear_face(B='#a8683c', S='#83492a', M='#e8c49a', ear='#d39a6a'):
    out = []
    for x in (24, 104):
        out += sc(x, 30, 17, B, S) + [circle(x, 31, 9, ear)]
    out += solid(lambda c: [ellipse(64, 70, 50, 46, c)], B, S)
    out += [ellipse(64, 90, 23, 18, M)]
    out += eyes(60, 21, rx=5.5, ry=7.5)
    out += nose(64, 83, 10, 7) + wsmile(64, 93, 6, 3.8)
    out += [gloss(40, 38, 12, 6, -30, .45)]
    return out


def koala_face():
    B, S, W = '#a9adb7', '#868a96', '#f2f3f6'
    out = []
    for x in (26, 102):
        out += sc(x, 42, 20, B, S) + [circle(x + (3 if x < 64 else -3), 44, 12, W)]
    out += solid(lambda c: [ellipse(64, 72, 44, 42, c)], B, S)
    out += eyes(64, 22, rx=5, ry=7)
    out += [rect(52, 64, 24, 34, 12, '#3b3540'), ellipse(59, 72, 4, 6, WHITE, .35)]
    out += [band(64, 104, 7, 3.4, 30, 150, INK)]
    out += [gloss(44, 46, 10, 5, -30, .5)]
    return out


def panda_face():
    W, WS, K = '#fbfbfb', '#d9dade', '#2e2c33'
    out = []
    for x in (24, 104):
        out += sc(x, 30, 17, K, '#18171c')
    out += solid(lambda c: [ellipse(64, 70, 52, 46, c)], W, WS)
    out += [ellipse(42, 64, 13, 17, K, rotate=35), ellipse(86, 64, 13, 17, K, rotate=-35)]
    for x in (44, 84):
        out += [circle(x, 63, 4.5, WHITE), circle(x + .5, 63.5, 2.8, INK), circle(x + 1.5, 61.5, 1.1, WHITE)]
    out += nose(64, 84, 9, 6.5, K) + wsmile(64, 93, 5.5, 3.6, K)
    out += [gloss(42, 36, 12, 6, -30, .45)]
    return out


def frog_face():
    B, S, L = '#6cc04a', '#4b9a30', '#c4ea8a'
    out = []
    for x in (38, 90):
        out += sc(x, 38, 20, B, S)
    out += solid(lambda c: [ellipse(64, 76, 56, 40, c)], B, S)
    for x in (38, 90):
        out += [circle(x, 38, 19, B), circle(x, 37, 13, WHITE)] + eye(x, 38, 7, 9)
    out += [path('M18 84C30 104 46 112 64 112C82 112 98 104 110 84C96 92 80 96 64 96C48 96 32 92 18 84Z', L)]
    out += [band(64, 52, 40, 5.5, 52, 128, '#2f6a1e')]
    out += [ellipse(58, 66, 2.5, 2, '#2f6a1e'), ellipse(70, 66, 2.5, 2, '#2f6a1e')]
    out += [ellipse(22, 84, 8, 5, BLUSH, .4), ellipse(106, 84, 8, 5, BLUSH, .4)]
    out += [gloss(26, 26, 7, 4, -40, .5), gloss(30, 64, 9, 4.5, -30, .4)]
    return out


def dragon_face():
    B, S, L, H = '#4cb45a', '#2f8a40', '#a6e08a', ('#fff0c4', '#e0c47e')
    out = []
    for s in (1, -1):
        pts = 'M{0} 38C{1} 28 {2} 14 {3} 2C{4} 14 {5} 28 {6} 42Z'.format(*(64 - x * s for x in (24, 30, 36, 46, 30, 24, 16)))
        out += sp(pts, *H)
        fin = f'M{64 - 44 * s} 50C{64 - 56 * s} 40 {64 - 62 * s} 36 {64 - 62 * s} 30C{64 - 54 * s} 34 {64 - 46 * s} 38 {64 - 40 * s} 44Z'
        out += sp(fin, '#f2c94a', '#d9a62a')
    out += solid(lambda c: [ellipse(64, 56, 44, 34, c), ellipse(64, 90, 38, 28, c)], B, S)
    out += [ellipse(64, 96, 30, 20, L)]
    out += [rect(32, 40, 22, 7, 3.5, '#2f8a40', rotate=(14, 43, 43)), rect(74, 40, 22, 7, 3.5, '#2f8a40', rotate=(-14, 85, 43))]
    out += eyes(56, 21, rx=6, ry=8)
    out += [ellipse(54, 84, 4, 3, '#2a5e2a'), ellipse(74, 84, 4, 3, '#2a5e2a')]
    out += [band(64, 92, 16, 4.5, 25, 155, '#2a5e2a'), path('M50 104L54 112L57 105Z', WHITE), path('M78 104L74 112L71 105Z', WHITE)]
    for x in (52, 64, 76):
        out.append(circle(x, 26, 3, '#f2c94a'))
    out += [gloss(42, 36, 10, 5, -30, .45)]
    return out


def faces():
    return {
        '1f435': monkey_face(), '1f436': dog_face(), '1f43a': wolf_face(), '1f99d': raccoon_face(), '1f431': cat_face(),
        '1f981': lion_face(), '1f42f': tiger_face(), '1f434': horse_face(), '1face': moose_face(), '1facf': donkey_face(),
        '1f42e': cow_face(), '1f437': pig_face(), '1f43d': pig_nose(), '1f42d': mouse_face(), '1f439': hamster_face(),
        '1f430': rabbit_face(), '1f43b': bear_face(),
        '1f43b-200d-2744': bear_face('#f8f6f1', '#d7d1c8', '#ffffff', '#e9e2d8'),
        '1f428': koala_face(), '1f43c': panda_face(), '1f438': frog_face(), '1f432': dragon_face(),
    }
