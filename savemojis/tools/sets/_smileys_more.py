"""SavEmojis Color — smileys set: costume faces, cat faces, monkeys."""

import re

from kit import *  # noqa: F401,F403
from sets._smileys_kit import *  # noqa: F401,F403
from sets._smileys_hands import *  # noqa: F401,F403

BONE = ('#f3eee4', '#c8bda9')
SOCKET = '#3d3346'
POO = ('#a8693b', '#7a451f')
CLOWN = ('#fbf6ee', '#d8ccbb')
OGRE = ('#e2483a', '#ad2b22')
GHOST = ('#f6f8fc', '#bfc8d8')
ALIEN = ('#9fe0a8', '#5fae6c')
INVADER = ('#8a5cf0', '#5a33bf')
ROBOT = ('#c9d3e1', '#8b9ab0')
SCREEN = '#2f3a4d'
GLOW = '#5fe0ff'
FUR = ('#9c5f34', '#6e3d1b')
MSKIN = ('#f4c99c', '#d29a64')
MHAND = hand_colors('#e9ad74', '#b5763f')
PAW = hand_colors('#ffc46e', '#e2841c')


# ---------------------------------------------------------------- costume

def horns(color=('#5e2fa8', '#3f1d7a')):
    base, shade = color
    left = 'M26 40C14 30 10 14 16 2C22 16 32 22 46 24Z'
    right = 'M102 40C114 30 118 14 112 2C106 16 96 22 82 24Z'
    return [path(left, shade, transform='translate(2 2)'), path(right, shade, transform='translate(2 2)'), path(left, base), path(right, base)]


def evil_grin():
    return [path('M30 76Q64 92 98 76Q92 106 64 106Q36 106 30 76Z', MOUTH), path('M33 78Q64 92 95 78L93 84Q64 96 35 84Z', WHITE)]


def skull(dx=0, dy=0, k=1.0):
    base, shade = BONE
    parts = [circle(67, 55, 48, shade), rect(39, 75, 56, 38, 14, shade),
             circle(64, 52, 47, base), rect(36, 72, 56, 38, 14, base),
             ellipse(44, 60, 13, 14, SOCKET), ellipse(84, 60, 13, 14, SOCKET), circle(47, 56, 3, WHITE, .3), circle(87, 56, 3, WHITE, .3),
             path(rounded_polygon([(64, 74), (70, 86), (58, 86)], 2.5), SOCKET)]
    parts += [rect(x, 94, 4, 14, 2, shade) for x in (48, 58, 68, 78)]
    parts += [gloss(40, 22, 16, 8, -30, .7)]
    if k == 1:
        return parts
    return [g(parts, f'matrix({num(k)} 0 0 {num(k)} {num(dx)} {num(dy)})')]


def crossbones():
    base, shade = BONE
    out = []
    for sx in (1, -1):
        a = 30 * sx
        for fill, o in ((shade, 2.5), (base, 0)):
            out.append(rect(14 + o, 92 + o, 100, 12, 6, fill, rotate=(a, 64 + o, 98 + o)))
            for t in (-1, 1):
                x, y = polar(64 + o, 98 + o, 50, (a if t > 0 else a + 180))
                px, py = polar(0, 0, 6, a + 90)
                out += [circle(x + px, y + py, 7.5, fill), circle(x - px, y - py, 7.5, fill)]
    return out


def poo():
    base, shade = POO
    tiers = [(64, 102, 54, 18), (64, 78, 42, 16), (62, 56, 30, 14)]
    out = []
    for cx, cy, rx, ry in tiers:
        out += [ellipse(cx + 2.5, cy + 3, rx, ry, shade), ellipse(cx, cy, rx, ry, base)]
    tip = 'M50 50Q56 22 74 12Q70 26 80 36Q82 48 70 50Z'
    out += [path(tip, shade, transform='translate(2 2.5)'), path(tip, base)]
    out += [ellipse(46, 46, 9, 4, WHITE, .4, -25), ellipse(36, 72, 10, 4, WHITE, .35, -15)]
    out += eyes_wide(76, 9, 1, 4.5)
    out += [band(64, 86, 20, 6, 30, 150, INK)]
    return out


def clown():
    """🤡 curly orange hair at both sides (inside the grid), white face, blue diamonds over the eyes, a big red nose
    and a wide red smile; rosy cheeks."""
    hair = ('#ff6a3d', '#d8462a')
    puffs = [(18, 40, 12), (11, 58, 13), (14, 77, 12), (24, 30, 9)]
    out = []
    for fill, o in ((hair[1], (2, 2.5)), (hair[0], (0, 0))):
        for x, y, r in puffs:
            out += [circle(x + o[0], y + o[1], r, fill), circle(128 - x + o[0], y + o[1], r, fill)]
    f = face(CLOWN)
    for x in (44, 84):
        f += [path(rounded_polygon([(x, 32), (x + 8, 52), (x, 74), (x - 8, 52)], 4), '#5b96f0', .9)]
    f += eyes(52, 6.5, 8.5)
    f += [ellipse(26, 76, 9, 6, '#ff8fa0', .55), ellipse(102, 76, 9, 6, '#ff8fa0', .55)]
    f += [path('M24 78Q64 100 104 78Q100 116 64 116Q28 116 24 78Z', '#e8344f'),
          path('M34 84Q64 98 94 84Q90 108 64 108Q38 108 34 84Z', MOUTH),
          path('M36 85Q64 98 92 85L90 90Q64 100 38 90Z', WHITE), ellipse(64, 102, 14, 5, '#f46a7f')]
    f += [circle(66.5, 72.5, 14, '#c72a43'), circle(64, 70, 14, '#f2445f'), ellipse(58.5, 64, 4.6, 2.8, WHITE, .75, -35)]
    return out + fit(f, .86, 0, 4)


def ogre():
    hornc = ('#f3e6c8', '#c9b48a')
    out = []
    for d in ('M24 34Q14 18 22 4Q30 18 42 24Z', 'M104 34Q114 18 106 4Q98 18 86 24Z'):
        out += [path(d, hornc[1], transform='translate(2 2)'), path(d, hornc[0])]
    out += face(OGRE)
    out += [path('M24 36L54 46L52 54L22 46Z', '#3a1a12'), path('M104 36L74 46L76 54L106 46Z', '#3a1a12')]
    for x in (42, 86):
        out += [ellipse(x, 60, 10, 8, '#ffd23a'), circle(x, 61, 4.5, INK)]
    out += [path('M26 82Q64 72 102 82Q98 108 64 108Q30 108 26 82Z', '#5c1a12'),
            path('M30 82L40 82L35 96Z', WHITE), path('M88 82L98 82L93 96Z', WHITE),
            path('M44 108L50 96L56 108Z', WHITE), path('M72 108L78 96L84 108Z', WHITE)]
    return out


def goblin():
    """👺 the red tengu mask: thick white brows sloping down to the middle, fierce yellow eyes, the long nose
    pointing up and out from under the eyes, a white moustache over a mouth with two fangs."""
    out = face(OGRE)
    out += [path('M16 36Q34 16 60 34Q62 40 56 44Q38 30 20 44Q12 42 16 36Z', WHITE),
            path('M112 36Q94 16 68 34Q66 40 72 44Q90 30 108 44Q116 42 112 36Z', WHITE)]
    for x, s in ((40, 1), (86, -1)):
        out += [ellipse(x, 54, 10, 7.5, '#ffd23a'), circle(x + 1.5 * s, 55, 4.3, INK), circle(x + 3 * s, 52.5, 1.4, WHITE),
                path(f'M{x - 11} 49L{x + 11} 49L{x + 11} 46L{x - 11} 46Z', OGRE[0])]
    nose = ('#ff6a55', '#a8241b')
    for fill, o in ((nose[1], 3), (nose[0], 0)):
        out += [path(f'M{50 + o} {86 + o}C{48 + o} {74 + o} {62 + o} {70 + o} {78 + o} {66 + o}L{104 + o} {58 + o}'
                     f'C{116 + o} {55 + o} {120 + o} {68 + o} {108 + o} {72 + o}L{84 + o} {82 + o}C{74 + o} {88 + o} {62 + o} {96 + o} {50 + o} {86 + o}Z', fill)]
    out += [ellipse(106, 60, 5, 2.2, WHITE, .5, -15), ellipse(56, 78, 4, 2.4, WHITE, .4, -40)]
    out += [path('M42 104Q64 96 86 104L84 113Q64 106 44 113Z', MOUTH),
            path('M46 104.5L50 112L54 102.5Z', WHITE), path('M82 104.5L78 112L74 102.5Z', WHITE)]
    out += [path('M24 98Q40 86 58 94Q64 90 70 94Q88 86 104 98Q88 96 66 101Q42 96 24 98Z', WHITE)]
    return out


def ghost():
    base, shade = GHOST
    d = ('M22 64C22 30 40 10 64 10C88 10 106 30 106 64L106 112Q98 104 90 112Q82 120 76 112Q70 104 64 112'
         'Q58 120 52 112Q46 104 40 112Q32 120 26 112Q22 108 22 96Z')
    arm = 'M24 66Q8 58 6 42Q14 44 26 56Z'
    out = [path(arm, shade, transform='translate(2 2)'), path(arm, base),
           path(d, shade, transform='translate(3 3)'), path(d, base), gloss(42, 28, 13, 7, -35, .9)]
    out += [ellipse(50, 50, 7, 10, INK), ellipse(80, 50, 7, 10, INK), circle(52, 46, 2.8, WHITE), circle(82, 46, 2.8, WHITE)]
    out += [ellipse(66, 78, 9, 12, MOUTH), ellipse(66, 84, 6, 4, TONGUE)]
    return out


def alien():
    base, shade = ALIEN
    d = 'M64 8C96 8 116 30 116 56C116 86 84 120 64 120C44 120 12 86 12 56C12 30 32 8 64 8Z'
    out = [path(d, shade, transform='translate(3 3)'), path(d, base), gloss(40, 28, 16, 8, -32, .55)]
    for x, a in ((42, 32), (86, -32)):
        out += [ellipse(x, 66, 18, 10, '#1d2430', rotate=a), ellipse(x + (5 if a > 0 else -5) - 2, 61, 5, 2.6, WHITE, .8, a)]
    out += [rect(56, 96, 16, 5, 2.5, '#2f6e3a')]
    return out


def invader():
    rows = ['..XX....XX..',
            '...XXXXXX...',
            '..XXXXXXXX..',
            '.XXOXXXXOXX.',
            'XXXXXXXXXXXX',
            'XX.XXXXXX.XX',
            'X..X....X..X',
            '...XX..XX...']
    c, x0, y0 = 9, 10, 28
    base, shade = INVADER
    runs = []  # (x, y, width in cells) of each horizontal run of body cells (eyes count as body)
    for j, row in enumerate(rows):
        for m in re.finditer(r'[XO]+', row):
            runs.append((x0 + m.start() * c, y0 + j * c, len(m.group())))
    eyes_ = [(x0 + i * c, y0 + j * c) for j, row in enumerate(rows) for i, ch in enumerate(row) if ch == 'O']
    out = [rect(x + 2, y + 2.5, n * c + .6, c + .6, 2, shade) for x, y, n in runs]
    out += [rect(x, y, n * c + .6, c + .6, 2, base) for x, y, n in runs]
    out += [rect(x, y, c, c, 2, WHITE) for x, y in eyes_] + [rect(x + 3, y + 3, 4, 4, 1, INK) for x, y in eyes_]
    out += [rect(28, 46, 20, 5, 2.5, WHITE, .4)]
    return out


def robot():
    base, shade = ROBOT
    out = [rect(62, 6, 6, 22, 3, shade), circle(66, 10, 8, '#c72a43'), circle(64, 8, 8, '#f2445f'), circle(61, 5, 2.5, WHITE, .7),
           rect(6, 58, 14, 30, 6, shade), rect(108, 58, 14, 30, 6, shade),
           rect(19, 31, 96, 86, 24, shade), rect(16, 28, 96, 84, 24, base), gloss(36, 40, 14, 7, -30, .6),
           rect(28, 46, 72, 50, 16, SCREEN)]
    out += [circle(48, 66, 8, GLOW), circle(80, 66, 8, GLOW), circle(50, 64, 2.5, WHITE, .8), circle(82, 64, 2.5, WHITE, .8),
            band(64, 70, 16, 5, 40, 140, GLOW)]
    return out


# ---------------------------------------------------------------- cats

def cat(features):
    return cat_head() + features


def weary_paws():
    """🙀 both paws pressed on the cheeks: the hands of the hands set in the cat's fur colour, short fingers."""
    h = covering(k_len=.78)
    return put(h, 20, 106, .44, 12, True, PAW) + put(h, 108, 106, .44, -12, PAW)


def cat_tears():
    return tear(14, 82, 10, -30) + tear(114, 82, 10, 30)


CATS = {
    '1f63a': lambda: cat(eyes(62, 6.5, 9) + cat_nose(76) + mouth_grin(84, 106, 22)),
    '1f638': lambda: cat(eyes_happy(66) + cat_nose(76) + mouth_grin(84, 106, 22)),
    '1f639': lambda: cat(eyes_happy(64) + cat_nose(76) + mouth_grin(84, 106, 22) + cat_tears()),
    '1f63b': lambda: cat(eyes_heart(60) + cat_nose(76) + mouth_grin(84, 104, 20, tongue=False)),
    '1f63c': lambda: cat(eyes_side(64, 1) + cat_nose(76) + [band(58, 64, 32, 6, 38, 104, INK)]),
    '1f63d': lambda: cat(eyes_closed(66) + cat_nose(76) + mouth_kiss(92) + [ellipse(30, 86, 8, 5, BLUSH, .55), ellipse(98, 86, 8, 5, BLUSH, .55)]),
    '1f640': lambda: cat(eyes_wide(60, 10, 0, 4.5) + cat_nose(78) + mouth_scream(98, 9, 12) + weary_paws()),
    '1f63f': lambda: cat(brows_sad(42) + eyes(64, 6.5, 8.5) + cat_nose(76) + mouth_small_frown(104, 14) + tear(40, 84, 8)),
    '1f63e': lambda: cat(brows_angry(44) + eyes(64, 6.5, 7.5) + cat_nose(76) + mouth_small_frown(106, 16)),
}


# ---------------------------------------------------------------- monkeys

def monkey_head():
    fur, skin = FUR, MSKIN
    out = []
    for x in (12, 116):
        out += [circle(x + 2, 64, 14, fur[1]), circle(x, 62, 14, fur[0]), circle(x, 62, 8, skin[0])]
    out += [circle(66, 66, 50, fur[1]), circle(63, 62, 47, fur[0]), gloss(40, 28, 14, 7, -32, .4)]
    patch = lambda fill, o: [circle(46 + o, 58 + o, 18, fill), circle(82 + o, 58 + o, 18, fill), ellipse(64 + o, 86 + o, 34, 22, fill)]
    out += patch(skin[1], 2) + patch(skin[0], 0)
    out += [ellipse(58, 76, 2.5, 2, '#8a5a32'), ellipse(70, 76, 2.5, 2, '#8a5a32')]
    return out


def monkey_hand(spread=None):
    return covering(spread=spread)


def see_no_evil():
    """🙈 the two hands flat over the eyes, fingers pointing at each other."""
    h = monkey_hand()
    return (monkey_head() + [band(64, 74, 18, 6, 35, 145, INK)]
            + put(h, 26, 58, .46, 84, False, MHAND) + put(h, 102, 58, .46, -84, True, MHAND))


def hear_no_evil():
    """🙉 the hands pressed over the ears, fingers up."""
    h = monkey_hand()
    return (monkey_head() + eyes(58, 6.5, 8.5) + [ellipse(64, 92, 7, 8, MOUTH)]
            + put(h, 16, 80, .42, 6, True, MHAND) + put(h, 112, 80, .42, -6, False, MHAND))


def speak_no_evil():
    """🙊 the hands crossed over the mouth, fingers pointing to the sides."""
    h = monkey_hand()
    return (monkey_head() + eyes_wide(54, 10, 0, 4.5)
            + put(h, 34, 92, .44, 82, False, MHAND) + put(h, 94, 96, .44, -82, True, MHAND))


MONKEYS = {
    '1f648': see_no_evil,
    '1f649': hear_no_evil,
    '1f64a': speak_no_evil,
}


def drawings():
    out = {
        '1f608': horns() + face(PURPLE_FACE) + brows_angry(40) + eyes_happy(62) + evil_grin(),
        '1f47f': horns() + face(PURPLE_FACE) + brows_angry(36) + eyes(58, 7, 8) + mouth_frown(108, 22),
        '1f480': skull(),
        '2620': crossbones() + skull(17, 0, .74),
        '1f4a9': poo(),
        '1f921': clown(),
        '1f479': ogre(),
        '1f47a': goblin(),
        '1f47b': ghost(),
        '1f47d': alien(),
        '1f47e': invader(),
        '1f916': robot(),
    }
    for table in (CATS, MONKEYS):
        for name, draw in table.items():
            out[name] = draw()
    return out
