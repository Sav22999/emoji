"""SavEmojis Color — events and award medals."""

from sets._food_kit import *  # noqa: F401,F403

NIGHT = ('#2a3570', '#1a2250')
CONFETTI = ('#ff6f9a', '#4fb3f0', '#5cc24a', '#ffc83a', '#7b55e0', '#ff9a2e')


def jack_o_lantern():
    out = [rect(58, 6, 12, 22, 4, '#5a7a2a', rotate=(12, 64, 18))]
    for cx, rx in ((40, 34), (88, 34), (64, 36)):
        out += E(cx, 70, rx, 48, ORANGE, 0, 3.5)
    out += [ellipse(64, 70, 10, 44, '#ffb24a', .5)]
    face = '#5a2a0a'
    out += [path(rounded_polygon([(30, 62), (52, 62), (41, 44)], 3), face), path(rounded_polygon([(76, 62), (98, 62), (87, 44)], 3), face),
            path('M24 78L36 84L44 76L54 86L64 78L74 86L84 76L92 84L104 78C100 98 84 108 64 108C44 108 28 98 24 78Z', face),
            path('M44 92L54 86L64 94L74 86L84 92C78 100 50 100 44 92Z', '#ffb02e', .7), shine(28, 46, 6, 12, 25, .45)]
    return out


def christmas_tree():
    out = R(56, 100, 16, 22, 4, BROWN, 2.5)
    for top, bot, half in ((50, 104, 52), (30, 78, 40), (10, 52, 28)):
        out += RP([(64, top - 10), (64 + half, bot), (64 - half, bot)], 8, DKGREEN, 3.5)
    for x, y, c in ((44, 92, '#e8403c'), (84, 88, '#4fb3f0'), (64, 72, '#ffc83a'), (52, 58, '#4fb3f0'), (76, 46, '#e8403c'), (98, 98, '#ffc83a'),
                    (30, 98, '#ff6f9a')):
        out += [circle(x, y, 5, c), circle(x - 1.5, y - 1.5, 1.6, WHITE, .7)]
    out += star(64, 12, 14, 6, GOLD, 5, 2, -90, 1.5)
    return out


def burst(cx, cy, r, color, n=10, t=4, dot=True):
    out = []
    for i in range(n):
        a = i * 360 / n
        x0, y0 = polar(cx, cy, r * .35, a)
        x1, y1 = polar(cx, cy, r * .8, a)
        out.append(line(x0, y0, x1, y1, t, color))
        if dot:
            x2, y2 = polar(cx, cy, r, a)
            out.append(circle(x2, y2, t * .7, color))
    return out


def fireworks():
    out = R(6, 6, 116, 116, 22, NIGHT, 3.5)
    out += burst(48, 50, 34, '#ff6f9a', 12) + burst(48, 50, 16, '#ffc83a', 8, 3, False)
    out += burst(92, 82, 26, '#4fb3f0', 10, 3.5) + burst(92, 82, 11, '#ffffff', 6, 2.5, False)
    out += [circle(26, 100, 2, WHITE, .8), circle(100, 26, 2.5, WHITE, .8), circle(110, 44, 1.5, WHITE, .7), shine(22, 20, 9, 3, -40, .25)]
    return out


def sparkler():
    out = [line(18, 116, 70, 58, 5, '#7a6a5a'), line(24, 110, 64, 64, 4, '#3a3f4b')]
    for i in range(12):
        a = i * 30 + 10
        x1, y1 = polar(78, 50, 40 if i % 2 else 28, a)
        out.append(line(78, 50, x1, y1, 3, '#ffcf3a' if i % 3 else '#ff9a2e'))
    out += [circle(78, 50, 12, '#fff4b0'), circle(78, 50, 6, WHITE), sparkle(110, 18, 8, '#ffcf3a'), sparkle(34, 30, 6, '#ff9a2e'),
            sparkle(112, 88, 5, '#ffcf3a')]
    return out


def firecracker():
    parts = R(40, 34, 48, 88, 10, RED, 4)
    parts += [rect(40, 42, 48, 8, 0, '#ffc83a'), rect(40, 104, 48, 8, 0, '#ffc83a'), ellipse(64, 34, 24, 7, '#ff6a5a'),
              ellipse(64, 34, 12, 3.5, '#a8182a'), shine(50, 76, 3.5, 18, 0, .45)]
    parts += [curve((64, 34), (78, 12), 8, 4, '#5a4a3a')]
    out = [rot(parts, 20)]
    out += [sparkle(98, 10, 12, '#ffcf3a'), sparkle(98, 10, 6, '#ffffff'), circle(112, 22, 2.5, '#ff9a2e'), circle(84, 6, 2, '#ff9a2e')]
    return out


def sparkles():
    out = []
    for cx, cy, r in ((54, 66, 46), (104, 26, 20), (100, 98, 16)):
        out += [path(sparkle(cx, cy, r, GOLD[1]).split('"')[1], GOLD[1], transform=tr(2.5, 2.5)), sparkle(cx, cy, r, GOLD[0])]
    out.append(shine(44, 54, 3, 9, -40, .55))
    return out


def balloon():
    out = [curve((64, 92), (58, 124), 8, 3, '#7f8a9a')]
    out += P('M64 6C92 6 108 28 108 52C108 78 86 96 64 96C42 96 20 78 20 52C20 28 36 6 64 6Z', RED, 4)
    out += [path('M58 94H70L74 102H54Z', '#b8232b'), shine(42, 34, 9, 17, 30, .5), circle(36, 60, 3.5, WHITE, .4)]
    return out


def confetti_ball():
    out = []
    for i, x in enumerate((30, 44, 58, 72, 86, 98)):
        out.append(curve((x, 66), (x + 6 - (i % 2) * 12, 122), 10 if i % 2 else -10, 5, CONFETTI[i]))
    for i, (x, y) in enumerate(((20, 80), (110, 84), (40, 104), (90, 110), (64, 96), (14, 108), (116, 112))):
        out.append(rect(x - 3, y - 6, 6, 12, 2, CONFETTI[i % 6], rotate=(i * 40, x, y)))
    out += P('M16 60A48 48 0 0 1 112 60Z', GOLD, 3.5)
    out += [rect(12, 56, 104, 10, 5, '#d98a1c'), rect(58, 4, 12, 10, 3, '#d98a1c'), shine(42, 32, 10, 5, -30, .5)]
    return out


def tanabata():
    out = [line(70, 4, 54, 124, 8, '#5aa83a'), rect(56, 40, 12, 3, 1.5, '#3e8f33', rotate=(-8, 62, 41)), rect(52, 84, 12, 3, 1.5, '#3e8f33', rotate=(-8, 58, 85))]
    out += leaf(66, 30, 40, 9, -20, LEAF, False) + leaf(62, 52, 42, 9, -170, LEAF, False) + leaf(58, 76, 40, 9, -10, LEAF, False)
    for x, y, c, a in ((90, 30, '#ff6f9a', 8), (26, 58, '#ffc83a', -8), (96, 80, '#4fb3f0', 6), (30, 98, '#7b55e0', -6)):
        out += [line(x, y - 14, x, y - 6, 2, '#7f8a9a'), rect(x - 8, y - 6, 16, 32, 3, c, rotate=(a, x, y))]
        out.append(rect(x - 4, y, 8, 3, 1.5, WHITE, .7, rotate=(a, x, y)))
    return out


def pine_decoration():
    out = []
    for x, top, cut in ((44, 24, 10), (64, 10, 10), (84, 30, 10)):
        out += R(x - 9, top, 18, 96 - top, 4, ('#7ac04a', '#4f9030'), 2.5)
        out += [ellipse(x, top + 3, 9, 4, '#e6f2c4'), rect(x - 9, top + 30, 18, 3, 1.5, '#4f9030')]
    for x in (24, 104):
        out += [circle(x, 82, 14, '#2f7a3a'), circle(x + 6, 74, 10, '#3e9a45')]
    out += R(20, 88, 88, 34, 6, ('#c98a4b', '#9c6330'), 3)
    out += [rect(20, 98, 88, 5, 0, '#8a5224'), rect(20, 110, 88, 5, 0, '#8a5224')]
    return out


def doll(cx, robe, crown):
    parts = P(f'M{cx} 50C{cx + 20} 50 {cx + 30} 70 {cx + 32} 118H{cx - 32}C{cx - 30} 70 {cx - 20} 50 {cx} 50Z', robe, 3)
    parts += [path(f'M{cx} 54L{cx + 10} 118H{cx - 10}Z', '#ffffff', .85), path(f'M{cx} 56L{cx + 5} 118H{cx - 5}Z', robe[1])]
    parts += [circle(cx, 36, 18, '#1e1a22'), circle(cx, 40, 14, '#fbe6d8'), ellipse(cx, 26, 15, 8, '#1e1a22')]
    parts += [ellipse(cx - 5, 41, 2, 2.5, INK), ellipse(cx + 5, 41, 2, 2.5, INK), circle(cx, 48, 1.8, '#e8403c')]
    parts += crown
    return parts


def japanese_dolls():
    out = doll(36, ('#2a4ab0', '#1a3080'), [rect(30, 10, 12, 10, 2, '#1e1a22')])
    out += doll(92, ('#e8403c', '#b8232b'), [path('M80 22L84 12L92 18L100 12L104 22Z', '#ffc83a')])
    return out


def carp(cx, cy, colors, s=1):
    parts = P('M-36 -14C-10 -18 20 -16 34 0C20 16 -10 18 -36 14L-46 22L-44 0L-46 -22Z', colors, 2.5)
    parts += [circle(22, -2, 6, WHITE), circle(23, -2, 3.2, INK), path('M34 0C30 -8 28 -10 26 -14', colors[1])]
    for x in (-20, -6, 8):
        parts.append(band(x, 0, 8, 3, -60, 60, colors[1]))
    return g(parts, f'translate({cx} {cy}) scale({s})')


def carp_streamer():
    out = [rect(12, 6, 6, 118, 3, '#a8703a'), circle(15, 6, 5, '#ffc83a')]
    out += [carp(66, 34, ('#3a64d8', '#2440a0')), carp(62, 72, ('#f04a4a', '#b82424'), .9), carp(56, 106, ('#ff8ab0', '#e0608a'), .75)]
    return out


def wind_chime():
    out = [line(64, 2, 64, 18, 3, '#7f8a9a')]
    out += [path('M33 57C33 33 47 19 67 19C87 19 101 33 101 57Z', '#9fcbea', .6), path('M30 54C30 30 44 16 64 16C84 16 98 30 98 54Z', '#dff2ff', .8)]
    out += [rect(26, 50, 76, 8, 4, '#9fcbea'), path('M48 32C52 26 60 24 66 26', '#ff6f9a'), circle(52, 36, 5, '#ff6f9a'), circle(76, 30, 4, '#4fb3f0'),
            line(64, 58, 64, 74, 2.5, '#7f8a9a'), circle(64, 60, 4, '#7f8a9a')]
    out += R(52, 74, 24, 46, 3, ('#ff6f9a', '#d84a74'), 2, rotate=(8, 64, 74)) + [shine(40, 34, 4, 9, 30, .7)]
    return out


def moon_viewing():
    out = R(6, 6, 116, 116, 22, NIGHT, 3.5)
    out += [circle(84, 42, 24, '#fff2b0'), circle(80, 38, 22, '#ffe68a'), circle(72, 34, 4, '#f2d070', .8), circle(88, 50, 3, '#f2d070', .8)]
    for x, a in ((22, -12), (32, -4), (42, 6)):
        out += [curve((x, 118), (x + 14 + a, 36), 6, 3, '#e6d090')] + [ellipse(x + 14 + a, 40, 4, 14, '#f2e0a8', rotate=a)]
    out += [rect(62, 98, 50, 8, 3, '#e8edf3'), rect(80, 106, 14, 12, 2, '#c8d0dc')]
    for x, y in ((72, 90), (102, 90), (87, 90), (80, 78), (94, 78), (87, 66)):
        out += [circle(x, y, 7, '#fbf4e6'), circle(x - 2, y - 2, 2, WHITE)]
    return out


def red_envelope():
    out = R(22, 10, 84, 110, 10, ('#e8303c', '#a8182a'), 4)
    out += [path('M22 20C22 14 26 10 32 10H96C102 10 106 14 106 20V40C90 56 38 56 22 40Z', '#c8202e')]
    out += C(64, 50, 14, GOLD, 2) + [rect(58, 44, 12, 12, 2, '#e8303c'), rect(42, 82, 44, 6, 3, '#ffc83a', .9), rect(48, 94, 32, 6, 3, '#ffc83a', .9),
                                     shine(32, 70, 3.5, 16, 0, .4)]
    return out


def bow(cx, cy, s, colors):
    parts = P('M0 0C-14 -22 -44 -30 -48 -12C-52 6 -26 14 0 0Z', colors, 3) + P('M0 0C14 -22 44 -30 48 -12C52 6 26 14 0 0Z', colors, 3)
    parts += P('M-4 2L-22 40L-12 38L-6 46L4 6Z', colors, 2.5) + P('M4 2L22 40L12 38L6 46L-4 6Z', colors, 2.5)
    parts += C(0, 0, 9, colors, 2) + [ellipse(-30, -16, 8, 3.5, WHITE, .45, -20), ellipse(28, -18, 6, 3, WHITE, .35, 20)]
    return g(parts, f'translate({cx} {cy}) scale({s})')


def wrapped_gift():
    out = R(16, 54, 96, 66, 8, ('#4fb3f0', '#2c8fd6'), 3.5)
    out += R(10, 38, 108, 22, 6, ('#6cc4f6', '#2c8fd6'), 3)
    out += [rect(56, 38, 16, 82, 0, '#ff6f9a'), rect(56, 60, 16, 4, 0, '#d84a74'), shine(26, 46, 9, 3, -10, .5)]
    out.append(bow(64, 34, .62, ('#ff6f9a', '#d84a74')))
    return out


def reminder_ribbon():
    c = ('#ffc83a', '#e09a1c')
    out = P('M60 64L30 118L46 116L54 124L76 76Z', c, 3) + P('M68 64L98 118L82 116L74 124L52 76Z', ('#ffd84d', '#e09a1c'), 3)
    out += [band(64, 38, 20, 14, 115, 425, c[1]), band(62, 36, 20, 14, 115, 425, c[0])]
    out += [path('M48 54L60 64L54 72Z', c[1]), shine(50, 22, 6, 3, -30, .5)]
    return out


def ticket_shape(colors, stub):
    d = 'M0 0H76V18C70 18 66 22 66 28C66 34 70 38 76 38V56H0V38C6 38 10 34 10 28C10 22 6 18 0 18Z'
    parts = P(d, colors, 3)
    for y in range(4, 54, 8):
        parts.append(rect(54, y, 3, 4, 1.5, colors[1]))
    parts += [rect(14, 14, 32, 6, 3, stub), rect(14, 26, 24, 5, 2.5, stub, .7), rect(14, 37, 30, 5, 2.5, stub, .7)]
    return parts


def admission_tickets():
    return [g(ticket_shape(('#ffc83a', '#e09a1c'), '#e0701a'), 'translate(30 18) rotate(18)'),
            g(ticket_shape(('#ff6f7f', '#d84a5a'), '#ffffff'), 'translate(10 60) rotate(-12)')]


def ticket():
    return [g(ticket_shape(('#ff8a3a', '#d8601a'), '#ffffff'), 'translate(10 38) rotate(-12) scale(1.32)')]


# ---------------------------------------------------------------- medals

def medal(ribbon, metal, digit=None, ribbon2=None):
    out = P('M30 4H54L76 56H52Z', ribbon, 2.5) + P('M98 4H74L52 56H76Z', (ribbon2 or ribbon), 2.5)
    out += [path('M38 4H46L64 46L60 56Z', WHITE, .45), path('M90 4H82L64 46L68 56Z', WHITE, .3)]
    out += [circle(64, 84, 36, metal[1]), circle(61, 81, 34, metal[0]), circle(61, 81, 26, metal[1], .45), circle(60, 80, 25, metal[0])]
    if digit:
        out += [g(glyph(digit, 0, 0, 30, metal[2]), f'translate({60 - 30 * .31} {65})')]
    else:
        out += star(61, 81, 18, 8, (metal[0], metal[1]), 5, 2, -90, 2)
    out.append(shine(44, 66, 8, 4, -40, .55))
    return out


GOLD_M = ('#ffc83a', '#df8a12', '#b86a0a')
SILVER_M = ('#dfe5ec', '#9aa6b6', '#6a7688')
BRONZE_M = ('#e89a5a', '#b0602a', '#8a4418')


def military_medal():
    out = R(30, 4, 68, 44, 4, ('#3a64d8', '#2440a0'), 2.5)
    out += [rect(46, 4, 8, 44, 0, '#ffffff'), rect(74, 4, 8, 44, 0, '#ffffff'), rect(58, 4, 12, 44, 0, '#e8403c'), rect(56, 48, 16, 12, 3, '#df8a12')]
    out += star(64, 88, 36, 15, GOLD, 5, 4, -90, 3) + [circle(64, 88, 11, '#df8a12'), circle(63, 87, 8, '#ffd84d'), shine(48, 74, 6, 3, -35, .5)]
    return out


def trophy():
    out = [band(26, 40, 16, 8, 90, 270, '#df8a12'), band(102, 40, 16, 8, -90, 90, '#df8a12')]
    out += P('M24 12H104V40C104 66 86 82 64 82C42 82 24 66 24 40Z', GOLD, 3.5)
    out += P('M56 80H72V98H56Z', GOLD, 2) + R(34, 96, 60, 24, 6, ('#8a5224', '#5f3416'), 3)
    out += [rect(48, 102, 32, 10, 3, '#ffc83a'), path(rounded_polygon(star_points(64, 42, 15, 6.5), 2), '#fff0a0'),
            shine(38, 30, 5, 14, 15, .5)]
    return out


def drawings():
    return {
        '1f383': jack_o_lantern(), '1f384': christmas_tree(), '1f386': fireworks(), '1f387': sparkler(), '1f9e8': firecracker(),
        '2728': sparkles(), '1f388': balloon(), '1f38a': confetti_ball(), '1f38b': tanabata(), '1f38d': pine_decoration(),
        '1f38e': japanese_dolls(), '1f38f': carp_streamer(), '1f390': wind_chime(), '1f391': moon_viewing(), '1f9e7': red_envelope(),
        '1f380': [bow(64, 60, 1.2, ('#ff6f9a', '#d84a74'))], '1f381': wrapped_gift(), '1f397': reminder_ribbon(),
        '1f39f': admission_tickets(), '1f3ab': ticket(),
        '1f396': military_medal(), '1f3c6': trophy(), '1f3c5': medal(('#3a64d8', '#2440a0'), GOLD_M, None, ('#e8403c', '#b8232b')),
        '1f947': medal(('#e8403c', '#b8232b'), GOLD_M, 1), '1f948': medal(('#3a64d8', '#2440a0'), SILVER_M, 2),
        '1f949': medal(('#5cb34a', '#3e8f33'), BRONZE_M, 3),
    }
