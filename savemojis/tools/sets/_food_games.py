"""SavEmojis Color — games, toys, card suits and arts & crafts."""

from sets._food_kit import *  # noqa: F401,F403

INKY = '#2a2e38'
SUIT_BLACK = ('#3a3f4b', '#1e2128')
SUIT_RED = ('#f2445f', '#c72a43')


def bullseye():
    out = C(60, 66, 54, ('#e8403c', '#b8232b'), 4)
    for r, c in ((43, '#ffffff'), (32, '#e8403c'), (21, '#ffffff'), (10, '#e8403c')):
        out.append(circle(60, 66, r, c))
    out += [line(62, 64, 108, 18, 6, '#3a3f4b'), path('M100 10L118 4L112 22L104 26L96 18Z', '#ffc83a'), path('M58 68L66 56L70 62Z', '#9aa6b6'),
            shine(34, 40, 10, 5, -35, .4)]
    return out


def yo_yo():
    out = [curve((64, 4), (60, 50), 10, 3, '#7f8a9a'), circle(64, 4, 4, '#7f8a9a')]
    out += C(64, 80, 42, ('#e8403c', '#b8232b'), 4) + [circle(64, 80, 30, '#ff6a5a'), circle(64, 80, 12, '#ffc83a'), circle(64, 80, 5, '#b8232b'),
                                                     shine(42, 60, 10, 5, -35, .5)]
    return out


def kite():
    out = [curve((64, 112), (40, 126), 10, 3, '#7f8a9a')]
    for x, y, c in ((56, 116, '#ff6f9a'), (46, 122, '#ffc83a')):
        out.append(path(f'M{x} {y}L{x - 6} {y - 6}L{x - 6} {y + 6}ZM{x} {y}L{x + 6} {y - 6}L{x + 6} {y + 6}Z', c))
    out += [path('M64 6L108 52L64 112L20 52Z', '#b8232b', transform=tr(3.5, 3.5))]
    out += [path('M64 6L64 52L20 52Z', '#e8403c'), path('M64 6L108 52L64 52Z', '#ffc83a'), path('M20 52L64 52L64 112Z', '#4fb3f0'),
            path('M108 52L64 52L64 112Z', '#5cc24a'), line(64, 8, 64, 110, 3, '#7a5a3a'), line(22, 52, 106, 52, 3, '#7a5a3a'),
            shine(48, 34, 8, 3, -45, .5)]
    return out


def water_pistol():
    """🔫 a toy water gun pointing right: a chunky green body, a see-through tank on top half full of water, a grip
    raked backwards with finger grooves, a trigger in its guard, an orange nozzle squirting a jet of drops."""
    G = ('#5cc24a', '#3e8f33')
    O = ('#ff9a2e', '#e0701a')
    out = P('M44 66H70L60 114C59 119 55 122 50 122H34C28 122 25 117 27 112Z', G, 3)
    out += [rect(39, 86, 21, 3.5, 1.75, G[1]), rect(36, 96, 21, 3.5, 1.75, G[1]), rect(33, 106, 20, 3.5, 1.75, G[1])]
    out += [band(76, 68, 12, 5, 0, 180, O[0]), path('M70 68H76Q78 74 74 78Q72 74 70 72Z', O[1])]
    out += P('M24 40H96Q104 40 104 48V60Q104 68 96 68H28Q12 68 12 54Q12 40 24 40Z', G, 3.5)
    out += [rect(18, 60, 80, 4, 2, G[1], .6)]
    out += R(100, 46, 14, 16, 4, O, 2) + [rect(112, 48, 4, 12, 2, O[1])]
    # the tank: clear plastic with the water inside
    out += [rect(34, 14, 40, 30, 10, '#9bd4f5'), rect(32, 12, 40, 30, 10, '#d8f0ff'), path('M32 28H72V32Q72 42 62 42H42Q32 42 32 32Z', '#4fb3f0'),
            ellipse(52, 28, 20, 2.4, '#7cc6f2'),
            rect(46, 6, 12, 8, 3, O[0]), rect(38, 16, 6, 10, 3, WHITE, .7)]
    out += [shine(30, 47, 10, 3.5, -5, .55)]
    # the jet
    out += [path('M116 50Q122 50 126 53Q127 56 124 57Q120 57 116 58Z', '#2c8fd6'), path('M116 49Q122 49 126 52Q126 55 123 55Q120 55 116 57Z', '#4fb3f0')]
    for x, y, r in ((121, 64, 2.6), (124.5, 71, 2.2), (119, 74, 1.8)):
        out += [circle(x + .6, y + .8, r, '#2c8fd6'), circle(x, y, r, '#4fb3f0')]
    return out
def pool_ball():
    out = [circle(68, 68, 56, '#0e1014'), circle(64, 64, 56, '#2a2e38'), circle(64, 60, 26, '#ffffff')]
    out += glyph(8, 64 - 26 * .31, 45, 30, INKY)
    out += [shine(36, 30, 13, 6, -35, .45), circle(22, 52, 3.5, WHITE, .35)]
    return out


def crystal_ball():
    out = P('M30 104H98L106 120H22Z', ('#8a5224', '#5f3416'), 2.5)
    out += C(64, 58, 50, ('#9a6ae8', '#6a40c0'), 3.5)
    out += [circle(72, 66, 30, '#c8a8ff', .5), circle(80, 74, 14, '#f2e8ff', .55), sparkle(46, 72, 8, WHITE, .9), sparkle(86, 40, 5, WHITE, .8),
            shine(42, 32, 14, 7, -35, .6), circle(26, 54, 4, WHITE, .5)]
    return out


def magic_wand():
    out = [line(20, 108, 82, 46, 12, '#1e2128'), line(18, 106, 80, 44, 12, '#3a3f4b'), line(68, 56, 82, 42, 12, '#ffffff')]
    out += star(96, 30, 22, 9, GOLD, 5, 3, -90, 2.5)
    out += [sparkle(50, 30, 9, '#ffc83a'), sparkle(110, 70, 8, '#ff6f9a'), sparkle(30, 70, 5, '#4fb3f0'), circle(80, 92, 3, '#ffc83a')]
    return out


def video_game():
    d = 'M30 34H98C116 34 124 54 124 78C124 100 116 110 106 110C96 110 90 100 82 92H46C38 100 32 110 22 110C12 110 4 100 4 78C4 54 12 34 30 34Z'
    out = P(d, ('#4a505e', '#2a2e38'), 4)
    out += [rect(22, 62, 30, 10, 3, '#1e2128'), rect(32, 52, 10, 30, 3, '#1e2128')]
    for (x, y), c in zip(((94, 54), (106, 66), (82, 66), (94, 78)), ('#ffc83a', '#e8403c', '#4fb3f0', '#5cc24a')):
        out += [circle(x, y, 6, c), circle(x - 1.5, y - 1.5, 2, WHITE, .5)]
    out += [rect(54, 50, 8, 4, 2, '#9aa6b6'), rect(66, 50, 8, 4, 2, '#9aa6b6'), shine(26, 46, 10, 4, -15, .4)]
    return out


def joystick():
    out = P('M14 92C14 82 22 78 30 78H98C106 78 114 82 114 92V108C114 116 108 120 100 120H28C20 120 14 116 14 108Z', ('#3a3f4b', '#1e2128'), 3.5)
    out += [ellipse(64, 80, 22, 6, '#1e2128'), rect(58, 30, 12, 52, 6, '#9aa6b6'), rect(60, 30, 4, 50, 2, '#d4dbe5')]
    out += C(64, 28, 20, ('#e8403c', '#b8232b'), 3) + [shine(56, 20, 6, 4, -35, .6)]
    out += [circle(96, 96, 8, '#ffc83a'), circle(94, 94, 2.5, WHITE, .5), shine(26, 88, 8, 3, -10, .35)]
    return out


def seven(x, y, h, fill):
    t = h * .22
    return [line(x + t / 2, y + t / 2, x + h * .6, y + t / 2, t, fill), line(x + h * .6, y + t / 2, x + h * .22, y + h - t / 2, t, fill)]


def slot_machine():
    out = [line(116, 66, 116, 34, 5, '#9aa6b6'), circle(116, 30, 8, '#e8403c')]
    out += R(10, 24, 100, 96, 14, ('#e8403c', '#b8232b'), 3.5)
    out += [path('M18 24C18 12 30 6 60 6C90 6 102 12 102 24Z', '#ffc83a'), rect(110, 70, 10, 12, 3, '#9aa6b6')]
    out += [rect(18, 40, 84, 44, 8, '#2a2e38')]
    for x in (22, 48, 74):
        out.append(rect(x, 44, 24, 36, 5, '#ffffff'))
        out += seven(x + 6, 52, 20, '#e8403c')
    out += [rect(28, 92, 64, 14, 7, '#2a2e38'), rect(34, 96, 52, 6, 3, '#ffc83a'), shine(20, 32, 6, 2.5, -10, .5)]
    return out


def game_die():
    top = [(64, 8), (114, 34), (64, 60), (14, 34)]
    left = [(14, 34), (64, 60), (64, 120), (14, 94)]
    right = [(64, 60), (114, 34), (114, 94), (64, 120)]
    out = [path(rounded_polygon([(14, 34), (64, 8), (114, 34), (114, 94), (64, 120), (14, 94)], 10), '#c8d0dc', transform=tr(3, 3)),
           path(rounded_polygon([(14, 34), (64, 8), (114, 34), (114, 94), (64, 120), (14, 94)], 10), RIM, transform=tr(-1.5, -1.5))]
    out += [path(rounded_polygon(left, 6), '#f2f4f8'), path(rounded_polygon(right, 6), '#dde3eb'), path(rounded_polygon(top, 6), '#ffffff')]
    out += [ellipse(64, 34, 9, 5, '#e8403c')]
    for x, y in ((30, 56), (48, 90)):
        out.append(ellipse(x, y, 5, 6.5, INKY, rotate=-20))
    out.append(ellipse(39, 73, 5, 6.5, INKY, rotate=-20))
    for x, y in ((78, 66), (100, 56), (78, 98), (100, 88)):
        out.append(ellipse(x, y, 5, 6.5, INKY, rotate=20))
    return out


def puzzle_piece():
    d = ('M20 36H46C42 30 40 26 40 22C40 12 50 6 60 6C70 6 80 12 80 22C80 26 78 30 74 36H100V62C106 58 110 56 114 56C122 56 126 66 126 74'
         'C126 82 122 92 114 92C110 92 106 90 100 86V116H74C78 110 80 106 80 102C80 94 70 88 60 88C50 88 40 94 40 102C40 106 42 110 46 116H20Z')
    return P(d, ('#5cc24a', '#3e8f33'), 4) + [shine(34, 50, 9, 4, -35, .45), shine(56, 16, 6, 3, -35, .45)]


def teddy_bear():
    fur = ('#c88a4a', '#9a6028')
    out = C(28, 26, 16, fur, 3) + C(100, 26, 16, fur, 3) + [circle(28, 26, 8, '#f2c890'), circle(100, 26, 8, '#f2c890')]
    out += E(64, 98, 36, 28, fur, 0, 3) + [ellipse(64, 102, 20, 16, '#f2c890')]
    out += E(28, 112, 14, 12, fur, 0, 2.5) + E(100, 112, 14, 12, fur, 0, 2.5)
    out += C(64, 50, 40, fur, 3.5)
    out += [ellipse(64, 64, 18, 13, '#f2c890'), ellipse(64, 58, 7, 5, INK), rect(62.5, 60, 3, 8, 1.5, INK), band(64, 64, 7, 3, 30, 150, INK)]
    out += [ellipse(48, 44, 4.5, 6, INK), ellipse(80, 44, 4.5, 6, INK), circle(49.5, 41.5, 1.6, WHITE), circle(81.5, 41.5, 1.6, WHITE),
            path('M50 76L64 84L78 76L80 90L64 84L48 90Z', '#e8403c'), shine(42, 24, 10, 5, -30, .4)]
    return out


def pinata():
    cols = ('#ff6f9a', '#ffc83a', '#4fb3f0', '#5cc24a', '#7b55e0')
    out = []
    for x in (30, 46, 78, 94):
        out += R(x - 5, 84, 10, 34, 3, ('#ffc83a', '#e0a01a'), 2)
    out += R(18, 52, 86, 40, 16, ('#ff6f9a', '#d84a74'), 3)
    for i, x in enumerate(range(28, 100, 14)):
        out.append(rect(x, 52, 8, 40, 0, cols[(i + 1) % 5]))
    out += R(80, 14, 22, 50, 8, ('#4fb3f0', '#2c8fd6'), 3)
    out += R(84, 10, 38, 22, 10, ('#4fb3f0', '#2c8fd6'), 3)
    out += [path('M86 12L82 0L94 8Z', '#7b55e0'), path('M98 12L98 0L106 10Z', '#7b55e0'), circle(106, 18, 3, INK),
            rect(80, 34, 22, 6, 0, '#ffc83a'), rect(80, 46, 22, 6, 0, '#5cc24a')]
    for i, y in enumerate((62, 72, 82)):
        out.append(rect(4, y, 18, 6, 3, cols[i], rotate=(20 - i * 15, 20, y + 3)))
    out.append(shine(30, 60, 10, 3, -10, .45))
    return out


def mirror_ball():
    out = [line(64, 0, 64, 10, 3, '#7f8a9a')]
    out += C(64, 66, 54, ('#9aa6b6', '#5a6070'), 3.5)
    for row, y in enumerate(range(20, 116, 12)):
        half = (54 ** 2 - (y + 6 - 66) ** 2) ** .5 if abs(y + 6 - 66) < 54 else 0
        n = int(half * 2 // 12)
        x0 = 64 - n * 6
        for k in range(n):
            c = ('#d4dbe5', '#b0bac8', '#eef2f7', '#c0c9d6')[(row + k * 3) % 4]
            out.append(rect(x0 + k * 12 + 1, y + 1, 10, 10, 2, c))
    out += [sparkle(40, 40, 12, WHITE), sparkle(96, 22, 8, '#ffffff'), sparkle(104, 100, 6, '#ffffff', .9), circle(70, 70, 3, WHITE, .8)]
    return out


def matryoshka(cx, cy, s, colors):
    parts = P('M0 -52C16 -52 24 -40 22 -26C34 -12 40 8 38 30C36 48 24 56 0 56C-24 56 -36 48 -38 30C-40 8 -34 -12 -22 -26C-24 -40 -16 -52 0 -52Z', colors, 3)
    parts += [circle(0, -26, 17, '#fbe6d8'), path('M-17 -30C-14 -42 14 -42 17 -30C10 -36 -10 -36 -17 -30Z', '#ffc83a')]
    parts += [ellipse(-6, -26, 2.2, 3, INK), ellipse(6, -26, 2.2, 3, INK), circle(-10, -19, 3, '#ff8a9a', .7), circle(10, -19, 3, '#ff8a9a', .7),
              ellipse(0, -16, 3, 2, '#e8403c'), ellipse(0, 22, 22, 22, '#fff4dc')]
    for a in range(0, 360, 72):
        x, y = polar(0, 20, 9, a)
        parts.append(circle(x, y, 5, '#e8403c'))
    parts += [circle(0, 20, 4, '#ffc83a'), shine(-20, 0, 3, 10, 15, .45)]
    return g(parts, f'translate({cx} {cy}) scale({s})')


def suit(kind):
    if kind == 'heart':
        return [heart(66, 69, 54, SUIT_RED[1]), heart(63, 65, 54, SUIT_RED[0]), shine(40, 44, 10, 6, -40, .5)]
    if kind == 'diamond':
        d = 'M64 6C76 30 92 50 112 64C92 78 76 98 64 122C52 98 36 78 16 64C36 50 52 30 64 6Z'
        return P(d, SUIT_RED, 3.5) + [shine(48, 46, 5, 12, 40, .5)]
    c = SUIT_BLACK
    stem = P('M64 74C66 96 76 110 92 118H36C52 110 62 96 64 74Z', c, 3)
    if kind == 'spade':
        return stem + [heart(67, 57, 52, c[1], rotate=180), heart(64, 54, 52, c[0], rotate=180), shine(44, 52, 6, 10, 30, .3)]
    return stem + C(64, 36, 24, c, 3) + C(36, 76, 24, c, 3) + C(92, 76, 24, c, 3) + [rect(52, 50, 24, 30, 6, c[0]), shine(54, 24, 7, 4, -35, .3)]


def chess_pawn():
    c = ('#3a3f4b', '#1e2128')
    out = R(18, 102, 92, 20, 8, c, 3) + P('M44 100C48 84 52 72 54 60H74C76 72 80 84 84 100Z', c, 3)
    out += R(38, 54, 52, 12, 6, c, 3) + C(64, 34, 22, c, 3)
    out += [shine(54, 24, 7, 4, -35, .35), shine(54, 84, 3, 10, 10, .25)]
    return out


def joker():
    out = [rect(20, 8, 92, 116, 12, '#c8d0dc'), rect(16.5, 4.5, 92, 116, 12, '#e3e8ef'), rect(18, 6, 92, 116, 12, '#ffffff')]
    star = lambda x, y, r: path(rounded_polygon(star_points(x, y, r, r * .45), 1), '#e8403c')
    out += [star(31, 19, 6.5), star(97, 109, 6.5)]
    # ruffled collar under the chin, two rows of points
    def ruff(y, w, n, c):
        x0 = 64 - w / 2; step = w / n
        d = f'M{x0} {y}' + ''.join(f'L{x0 + step * (i + .5):.1f} {y + 12}L{x0 + step * (i + 1):.1f} {y}' for i in range(n)) + 'Z'
        return path(d, c)
    out += [path('M44 96Q64 102 84 96L80 104Q64 108 48 104Z', '#5a3fb8'), ruff(94, 56, 5, '#7b55e0'), ruff(96, 40, 4, '#9f7cf0')]
    # the head
    out += [circle(64, 74, 22, '#ffd84d'), ellipse(70, 84, 14, 8, '#ffc83a', .55)]
    out += [ellipse(56, 76, 2.8, 3.8, INK), ellipse(72, 76, 2.8, 3.8, INK), band(64, 82, 9, 4, 25, 155, INK),
            circle(51, 85, 3.5, '#ff8fa0', .7), circle(77, 85, 3.5, '#ff8fa0', .7), circle(64, 79, 3.2, '#e8403c')]
    # the hat, pulled down over the head: two floppy points falling to the sides, one standing up
    left = 'M60 56C54 36 38 26 24 30C17 33 15 44 18 58C24 48 32 44 40 46C44 50 44 56 44 62Z'
    right = left.replace('M60', 'M68')
    right = 'M68 56C74 36 90 26 104 30C111 33 113 44 110 58C104 48 96 44 88 46C84 50 84 56 84 62Z'
    mid = 'M46 58C46 40 54 24 64 14C74 24 82 40 82 58Z'
    out += [path(left, '#e8403c'), path('M44 62C44 56 44 50 40 46C32 44 24 48 18 58C26 50 34 50 38 54C40 57 41 60 41 62Z', '#b8232b'),
            path(right, '#4fb3f0'), path('M84 62C84 56 84 50 88 46C96 44 104 48 110 58C102 50 94 50 90 54C88 57 87 60 87 62Z', '#2c8fd6'),
            path(mid, '#ffc83a'), path('M64 14C70 22 76 34 78 50C72 36 68 26 64 14Z', '#f0a020')]
    hat = out[-6:]; del out[-6:]
    # the brim follows the round of the forehead
    out += [path('M38 66C38 56 50 52 64 52C78 52 90 56 90 66C82 60 74 58 64 58C54 58 46 60 38 66Z', '#5cc24a'),
            path('M38 66C46 60 54 58 64 58C74 58 82 60 90 66C88 62 80 60 64 60C48 60 40 62 38 66Z', '#3e9a33')]
    hat += out[-2:]; del out[-2:]
    out.append(g(hat, 'matrix(.86 0 0 1 8.96 0)'))
    for x, y in ((24.4, 61), (103.6, 61), (64, 12)):
        out += [circle(x, y, 6, '#ffd23a'), circle(x + 1.5, y + 1.5, 4.5, '#e0a81a'), circle(x - 1.5, y - 1.5, 2, '#fff3b0')]
    out.append(gloss(54, 32, 3, 8, 20, .35))
    return out
def mahjong():
    out = R(20, 8, 88, 112, 14, ('#fbf6ea', '#d4c8a8'), 4)
    out.insert(1, rect(18.5, 6.5, 88, 112, 14, '#e6dcc4'))
    out += [path('M20 92H108V106C108 114 102 120 94 120H34C26 120 20 114 20 106Z', '#3e9a45')]
    red = '#d8202e'
    out += [rect(36, 36, 56, 32, 6, red), rect(46, 44, 36, 16, 3, '#fbf6ea'), rect(58, 18, 12, 68, 5, red)]
    out.append(shine(32, 22, 8, 3, -20, .5))
    return out


def hanafuda():
    out = [g(R(0, 0, 60, 92, 8, ('#2a2e38', '#111318'), 3) + [rect(5, 5, 50, 82, 5, '#e8403c'), circle(30, 34, 16, '#ffffff'),
                                                          path('M5 64C20 54 40 54 55 64V82C55 85 53 87 50 87H10C7 87 5 85 5 82Z', '#2a2e38')],
             'translate(52 16) rotate(14)')]
    card = R(0, 0, 60, 92, 8, ('#2a2e38', '#111318'), 3) + [rect(5, 5, 50, 82, 5, '#fff4dc')]
    for x, y in ((20, 30), (40, 40), (26, 56)):
        card += [circle(x + dx, y + dy, 6, '#ff6f9a') for dx, dy in ((0, -6), (6, 0), (0, 6), (-6, 0))] + [circle(x, y, 4, '#ffc83a')]
    card += [curve((8, 80), (50, 20), 10, 3, '#5a3a1e')]
    out.append(g(card, 'translate(12 24) rotate(-12)'))
    return out


def performing_arts():
    out = [g(P('M-34 -30C-12 -40 12 -40 34 -30C38 0 26 36 0 42C-26 36 -38 0 -34 -30Z', ('#4fb3f0', '#2c8fd6'), 3)
             + [band(-14, -6, 8, 5, 200, 340, INK), band(14, -6, 8, 5, 200, 340, INK), band(0, 26, 12, 5, 210, 330, INK)],
             'translate(84 70) rotate(14)')]
    out.append(g(P('M-34 -30C-12 -40 12 -40 34 -30C38 0 26 36 0 42C-26 36 -38 0 -34 -30Z', ('#ffc83a', '#df8a12'), 3)
                 + [band(-14, -2, 8, 5, 20, 160, INK), band(14, -2, 8, 5, 20, 160, INK), band(0, 12, 14, 5, 25, 155, INK),
                    shine(-18, -24, 8, 3, -10, .5)], 'translate(44 52) rotate(-14)'))
    return out


def framed_picture():
    out = R(8, 14, 112, 100, 6, ('#d8963c', '#a8682a'), 4)
    out += [rect(18, 24, 92, 80, 2, '#9fd8fa'), circle(88, 44, 9, '#ffd84d')]
    out += [path('M18 88L48 52L72 80L84 68L110 96V104H18Z', '#5cb34a'), path('M48 52L56 62L44 66Z', '#ffffff')]
    out += [rect(18, 96, 92, 8, 0, '#3e8f33'), shine(24, 22, 10, 2.5, 0, .45)]
    return out


def artist_palette():
    """🎨 a wooden palette with its thumb hole, blobs of paint, and a brush: wooden handle, silver ferrule, a
    tuft of bristles dipped in red."""
    d = 'M64 8C96 8 122 30 122 60C122 82 104 86 92 82C82 80 76 86 80 96C84 108 76 120 60 120C30 120 6 96 6 64C6 32 32 8 64 8Z'
    hole = 'M34 86A9 7 0 1 0 52 86A9 7 0 1 0 34 86Z'
    out = [f'<path d="{d}{hole}" fill-rule="evenodd" fill="#bd8a48" transform="translate(4 4)"/>',
           f'<path d="{d}{hole}" fill-rule="evenodd" fill="#e6b876"/>', band(43, 86, 8, 2.4, 190, 350, '#bd8a48')]
    for x, y, c, s in ((34, 40, '#e8403c', '#b8232b'), (60, 24, '#ffc83a', '#df9a12'), (88, 30, '#4fb3f0', '#2c8fd6'),
                       (22, 66, '#5cc24a', '#3e8f33'), (108, 56, '#7b55e0', '#5a3cb0')):
        out += [ellipse(x + 1.5, y + 2, 9, 8, s), ellipse(x, y, 9, 8, c), ellipse(x - 3, y - 3, 3, 2, WHITE, .55, -30)]
    # the brush, across the palette
    out += [thick((118, 122), (84, 84), 9, '#7a4a22'), thick((116, 120), (84, 84), 7, '#a8682a'), thick((112, 116), (92, 94), 2, '#d69a58', .8),
            thick((86, 86), (76, 75), 10, '#aeb8c6'), thick((85, 85), (77, 76), 4, WHITE, .6),
            path('M80 70L71 80Q62 76 56 62Q55 58 58 57Q70 60 80 70Z', '#5a3a1e'), path('M68 65L64 70Q59 66 56 62Q55 58 58 57Q64 59 68 65Z', '#e8403c')]
    out += [gloss(30, 22, 10, 4, -35, .4)]
    return out
def thread():
    out = R(30, 6, 68, 14, 5, WOOD, 2.5) + R(30, 108, 68, 14, 5, WOOD, 2.5)
    out += R(36, 18, 56, 92, 10, ('#e8403c', '#b8232b'), 3)
    for y in range(26, 106, 9):
        out.append(rect(36, y, 56, 2.5, 1.2, '#b8232b', .6))
    out += [curve((92, 90), (118, 120), 10, 3.5, '#e8403c'), shine(46, 40, 4, 16, 0, .4)]
    return out


def sewing_needle():
    out = [curve((86, 30), (20, 118), -40, 3.5, '#4fb3f0'), curve((86, 30), (110, 82), 20, 3.5, '#4fb3f0')]
    parts = [path('M-4 -56C-4 -62 4 -62 4 -56V50L0 62L-4 50Z', '#a3aebd', transform=tr(2, 2)), path('M-4 -56C-4 -62 4 -62 4 -56V50L0 62L-4 50Z', '#d4dbe5'),
             ellipse(0, -46, 1.6, 7, '#ffffff'), rect(-1, -36, 2, 70, 1, '#ffffff', .7)]
    out.append(g(parts, 'translate(64 64) rotate(40)'))
    return out


def yarn():
    out = [curve((24, 104), (6, 124), -10, 4, '#ff6f9a')]
    out += C(64, 64, 50, ('#ff6f9a', '#d84a74'), 4)
    for cx, cy, r, a0, a1 in ((30, 40, 40, -20, 90), (36, 34, 56, -10, 80), (104, 60, 44, 100, 220), (110, 70, 58, 110, 210),
                              (64, 130, 52, 230, 310), (64, 140, 70, 245, 295)):
        out.append(band(cx, cy, r, 3.5, a0, a1, '#ffb0c8'))
    out += [line(86, 20, 122, 6, 5, '#c98a4b'), line(92, 30, 124, 26, 5, '#b5743a'), shine(42, 38, 9, 5, -35, .45)]
    return out


def rope(p0, p1, bend, c=('#d8a860', '#a8783a'), t=14):
    out = [g([curve(p0, p1, bend, t, c[1])], tr(2.5, 2.5)), curve(p0, p1, bend, t, c[0])]
    return out


def knot():
    c = ('#d8a860', '#a8783a')
    out = rope((8, 92), (52, 70), 8) + rope((76, 70), (120, 92), 8)
    out += [band(66.5, 56.5, 22, 14, 0, 359.5, c[1]), band(64, 54, 22, 14, 0, 359.5, c[0])]
    out += rope((42, 78), (86, 34), -4)
    for x, y, a in ((20, 86, -30), (36, 76, -30), (92, 76, 30), (108, 86, 30), (54, 66, -45), (70, 50, -45), (44, 40, 60), (86, 66, 60)):
        out.append(rect(x - 1.5, y - 6, 3, 12, 1.5, c[1], .55, rotate=(a, x, y)))
    out += [circle(8, 92, 8, '#e8c080'), circle(120, 92, 8, '#e8c080'), shine(46, 36, 6, 3, -35, .5)]
    return out


def drawings():
    return {
        '1f3af': bullseye(), '1fa80': yo_yo(), '1fa81': kite(), '1f52b': water_pistol(), '1f3b1': pool_ball(), '1f52e': crystal_ball(),
        '1fa84': magic_wand(), '1f3ae': video_game(), '1f579': joystick(), '1f3b0': slot_machine(), '1f3b2': game_die(),
        '1f9e9': puzzle_piece(), '1f9f8': teddy_bear(), '1fa85': pinata(), '1faa9': mirror_ball(),
        '1fa86': [matryoshka(84, 66, .95, ('#e8403c', '#b8232b')), matryoshka(34, 86, .62, ('#4fb3f0', '#2c8fd6'))],
        '2660': suit('spade'), '2665': suit('heart'), '2666': suit('diamond'), '2663': suit('club'), '265f': chess_pawn(),
        '1f0cf': joker(), '1f004': mahjong(), '1f3b4': hanafuda(),
        '1f3ad': performing_arts(), '1f5bc': framed_picture(), '1f3a8': artist_palette(), '1f9f5': thread(), '1faa1': sewing_needle(),
        '1f9f6': yarn(), '1faa2': knot(),
    }
