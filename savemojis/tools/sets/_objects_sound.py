"""SavEmojis Color — objects: sound, music, musical instruments."""

from _objects_kit import *  # noqa: F401,F403

WAVE = ('#4fb3f0', '#2c8fd6')
BRASS = ('#ffcb45', '#e0961c')


def speaker(waves=0, muted=False):
    out = sr(12, 46, 24, 36, 6, DARK) + spoly([(32, 48), (66, 18), (66, 110), (32, 80)], 6, METAL)
    out += [shine(48, 40, 4, 8, 40, .5)]
    if muted:
        out += [seg(82, 46, 114, 82, 9, RED[1]), seg(114, 46, 82, 82, 9, RED[1]),
                seg(80, 44, 112, 80, 9, RED[0]), seg(112, 44, 80, 80, 9, RED[0])]
    for i in range(waves):
        out += sband(70, 64, 14 + i * 16, 8, -42, 42, WAVE)
    return out


def loudspeaker():
    def b():
        out = sp('M20 52L96 20Q104 18 104 26V102Q104 110 96 108L20 76Z', METAL) + [ellipse(100, 64, 10, 42, '#9aa5b4'),
                                                                                    ellipse(100, 64, 6, 34, '#6f7a8a')]
        out += sr(6, 50, 20, 28, 6, DARK) + sr(26, 74, 12, 36, 4, DARK) + [shine(50, 42, 12, 4, -22, .5)]
        return out
    return tilted(-18, b)


def megaphone():
    def b():
        out = sp('M28 54L94 22Q104 18 104 30V98Q104 110 94 106L28 74Z', RED) + [ellipse(100, 64, 10, 42, '#ff8a9a'),
                                                                                 ellipse(100, 64, 6, 34, '#8f1d32')]
        out += sr(12, 50, 22, 28, 8, WHITEISH) + sr(44, 72, 12, 32, 5, DARK)
        out += [path('M48 48L72 37V91L48 80Z', WHITE, .9), shine(56, 40, 10, 3.5, -25, .5)]
        return out
    return tilted(-20, b)


def postal_horn():
    out = [band(68, 66, 34, 10, 0, 359.9, BRASS[1]), band(64, 62, 34, 10, 0, 359.9, BRASS[0]),
           band(64, 62, 20, 6, 0, 359.9, BRASS[1])]
    out += sp('M88 40L112 18Q120 12 122 22L120 56Q118 64 110 58L92 48Z', BRASS) + [ellipse(117, 38, 4, 18, '#c97d10', rotate=12)]
    out += sline([(36, 82), (14, 100)], 7, BRASS) + [rect(4, 96, 14, 10, 4, '#c97d10'),
                                                     band(64, 62, 34, 4, 200, 250, WHITE, .5)]
    out += [rect(40, 92, 10, 14, 3, '#f2445f'), path('M36 106H54L60 124H30Z', '#f2445f')]
    return out


def bell(slashed=False):
    d = 'M64 14C88 14 98 34 98 58C98 78 104 88 114 96Q118 102 112 104H16Q10 102 14 96C24 88 30 78 30 58C30 34 40 14 64 14Z'
    out = sc(64, 12, 7, BRASS) + sp(d, BRASS) + sc(64, 108, 10, ('#c97d10', '#9a5c08'))
    out += [rect(14, 96, 100, 8, 4, '#e0961c'), shine(44, 40, 7, 16, 20, .5)]
    if slashed:
        out += slash()
    return out


def score():
    out = sp('M18 10H98L112 24V118H18Z', PAPER) + [path('M98 10V24H112Z', '#d9cfbb')]
    for y0 in (30, 74):
        for i in range(5):
            out.append(rect(26, y0 + i * 7, 78, 2.2, 1, '#8a96a8'))
    out += music_note(42, 54, INK, .55) + music_note(64, 47, INK, .55) + music_note(88, 50, INK, .55, False)
    out += music_note(40, 98, INK, .55, False) + music_note(62, 92, INK, .55) + music_note(84, 101, INK, .55)
    return out


def note_single():
    c = ('#7b55e0', '#5a3cb0')
    return [g(music_note(48, 96, c[1], 2.1), 'translate(3.5 3.5)'), music_note(48, 96, c[0], 2.1),
            shine(36, 92, 6, 3.5, -25, .5)]


def notes_double():
    c = ('#4f8ff0', '#2c6cd6')
    def notes(f):
        return [note_head(30, 100, f, 1.6), note_head(92, 88, f, 1.6), rect(36, 30, 8, 72, 4, f), rect(98, 18, 8, 72, 4, f),
                path('M36 30L106 18V34L36 46Z', f)]
    return [g(notes(c[1]), 'translate(3.5 3.5)'), notes(c[0]), shine(24, 96, 6, 3.5, -25, .5), shine(86, 84, 6, 3.5, -25, .5)]


def studio_mic():
    out = sr(36, 116, 56, 8, 4, DARK) + sr(60, 82, 8, 36, 4, STEEL)
    out += sband(64, 56, 32, 7, 20, 160, STEEL)
    out += sr(40, 8, 48, 80, 24, METAL)
    for y in range(20, 80, 10):
        out.append(rect(46, y, 36, 3, 1.5, '#9aa5b4'))
    out += [rect(38, 56, 52, 10, 3, DARK[0]), shine(52, 24, 5, 10, 10, .6)]
    return out


def level_slider():
    out = sr(10, 14, 108, 100, 14, DARK)
    for x, y, c in ((34, 72, ORANGE), (64, 42, GREEN), (94, 84, BLUE)):
        out += [rect(x - 4, 26, 8, 76, 4, BLACK[1])]
        out += sr(x - 13, y - 8, 26, 16, 5, c) + [rect(x - 9, y - 1.5, 18, 3, 1.5, WHITE, .8)]
    out.append(shine(26, 22, 10, 3, -10, .25))
    return out


def control_knobs():
    out = sr(8, 22, 112, 84, 14, DARK)
    for x, y, r, a, c in ((36, 50, 16, -130, ORANGE), (88, 50, 16, -40, GREEN), (36, 86, 11, 30, BLUE), (64, 86, 11, 120, RED),
                          (92, 86, 11, -90, PURPLE)):
        out += sc(x, y, r, c, .7)
        px, py = polar(x, y, r * .62, a)
        out += [circle(px, py, r * .2, WHITE), shine(x - r * .35, y - r * .4, r * .35, r * .2, -30, .5)]
    return out


def microphone():
    def b():
        out = sr(56, 54, 16, 64, 7, BLACK) + [rect(54, 52, 20, 10, 4, STEEL[1])]
        out += sc(64, 32, 26, METAL)
        for i in range(-2, 3):
            out.append(rect(40 + 4 - abs(i) * 2, 31 + i * 9, 48 - 8 + abs(i) * 4, 2.5, 1.2, '#9aa5b4'))
        out += [rect(60, 74, 8, 12, 3, '#f2445f'), shine(54, 20, 8, 5, -30, .6)]
        return out
    return tilted(-35, b, 64, 64)


def headphone():
    out = sband(64, 66, 46, 10, 180, 360, DARK)
    for x in (18, 110):
        out += sr(x - 14, 58, 28, 50, 12, RED) + [rect(x - 10, 62, 20, 42, 9, '#ff6b7e')]
    out += sr(8, 54, 20, 58, 9, DARK) + sr(100, 54, 20, 58, 9, DARK)
    out += [shine(14, 66, 3, 10, 0, .4), shine(106, 66, 3, 10, 0, .4), band(64, 66, 46, 3, 200, 250, WHITE, .4)]
    return out


def radio():
    out = sline([(40, 38), (100, 6)], 5, STEEL) + [circle(100, 6, 4, DARK[0])]
    out += sband(64, 40, 20, 6, 180, 360, DARK)
    out += sr(8, 38, 112, 78, 14, ORANGE) + [rect(8, 38, 112, 10, 5, '#ffb75e')]
    out += sc(42, 80, 24, DARK, .5)
    for r in (18, 11, 4):
        out.append(circle(42, 80, r, '#3d4452' if r != 11 else '#59616f'))
    out += sr(74, 58, 36, 22, 5, CREAM) + [rect(80, 66, 2.5, 10, 1, '#c97d10'), rect(88, 66, 2.5, 10, 1, '#c97d10'),
                                           rect(96, 66, 2.5, 10, 1, '#c97d10'), rect(91, 62, 3, 16, 1.5, RED[0])]
    out += sc(82, 98, 7, DARK, .5) + sc(102, 98, 7, DARK, .5) + [shine(22, 48, 8, 3, -20, .5)]
    return out


def saxophone():
    out = sline([(70, 10), (86, 24)], 6, DARK) + sline([(86, 24), (82, 40)], 9, BRASS)
    out += sp('M74 36H92L90 92C90 112 74 122 58 118C42 114 34 100 38 86L46 92C46 104 54 110 62 110C72 110 76 100 76 90Z', BRASS)
    out += sp('M22 66L52 76Q58 80 54 88L46 98Q40 102 36 96L18 76Q14 68 22 66Z', BRASS) + [ellipse(34, 72, 16, 5, '#c97d10', rotate=22)]
    for y in (48, 60, 72, 84):
        out += [circle(84, y, 4.5, '#c97d10'), circle(83, y - 1, 3, '#ffe39a')]
    out.append(shine(80, 50, 2.5, 10, 0, .5))
    return out


def trumpet():
    out = sp('M78 50L118 30Q124 28 124 34V82Q124 88 118 86L78 66Z', BRASS) + [ellipse(121, 58, 5, 27, '#c97d10')]
    out += sr(16, 52, 66, 12, 6, BRASS) + sr(30, 66, 48, 26, 13, BRASS) + [rect(38, 72, 32, 14, 7, '#ffe8a3')]
    out += sr(4, 52, 16, 12, 4, ('#c97d10', '#9a5c08'))
    for x in (40, 52, 64):
        out += sr(x - 4, 30, 8, 26, 3, BRASS) + [rect(x - 6, 26, 12, 6, 3, '#e0961c')]
    out += [shine(40, 55, 14, 2.5, 0, .5)]
    return out


def trombone():
    out = sr(10, 74, 72, 9, 4.5, BRASS) + sr(10, 96, 72, 9, 4.5, BRASS) + sband(82, 89.5, 11, 9, -90, 90, BRASS)
    out += sr(16, 46, 70, 9, 4.5, BRASS) + sr(14, 52, 8, 50, 4, BRASS)
    out += sp('M84 42L118 22Q124 20 124 26V74Q124 80 118 78L84 58Z', BRASS) + [ellipse(121, 50, 5, 25, '#c97d10')]
    out += [rect(4, 72, 12, 12, 3, '#c97d10'), shine(40, 48, 14, 2, 0, .55), rect(40, 74, 6, 31, 3, '#e0961c')]
    return out


def accordion():
    out = []
    for i in range(7):
        x = 36 + i * 8
        out += [path(f'M{x} 22L{x + 8} 30V98L{x} 106Z', '#d6455d' if i % 2 else '#f26a5a'),
                path(f'M{x + 8} 30L{x + 16} 22V106L{x + 8} 98Z', '#a82f45' if i % 2 else '#c83f52')]
    out += sr(8, 14, 32, 100, 8, ('#3d4452', '#262b35')) + sr(88, 14, 32, 100, 8, ('#3d4452', '#262b35'))
    for y in range(26, 106, 14):
        out.append(rect(92, y, 24, 11, 2, WHITE))
        out.append(rect(92, y + 9, 14, 6, 1.5, '#1c2027'))
    for r in range(5):
        for c in range(2):
            out.append(circle(18 + c * 12, 30 + r * 16 + c * 8, 4, '#ffd84d'))
    out.append(shine(18, 22, 4, 3, -20, .4))
    return out


def guitar():
    def b():
        body = 'M64 50C80 50 84 62 82 70C80 76 92 82 92 98C92 114 80 124 64 124C48 124 36 114 36 98C36 82 48 76 46 70C44 62 48 50 64 50Z'
        out = sp(body, ('#f0953a', '#c86a1c')) + [path(body, '#ffb35c', transform='translate(64 90) scale(.84) translate(-64 -90)')]
        out += sr(58, 4, 12, 76, 4, BROWN) + sr(54, 0, 20, 18, 5, BROWN)
        out += [circle(64, 86, 10, '#3a2210'), rect(52, 104, 24, 6, 3, '#3a2210')]
        for x in (60, 63, 66, 69):
            out.append(rect(x - .6, 10, 1.4, 96, .7, '#e8e8e8'))
        out += [circle(52, 6, 3, '#cfd7e2'), circle(76, 6, 3, '#cfd7e2'), circle(52, 13, 3, '#cfd7e2'), circle(76, 13, 3, '#cfd7e2'),
                shine(50, 70, 4, 8, 20, .5)]
        return out
    return tilted(38, b)


def piano_keys():
    out = sr(4, 24, 120, 84, 10, BLACK) + [rect(4, 24, 120, 22, 10, '#c72a43'), rect(4, 38, 120, 8, 0, '#c72a43')]
    for i in range(8):
        out.append(rect(10 + i * 13.6, 48, 12.4, 54, 3, WHITE))
    for i in (0, 1, 3, 4, 5, 7):
        if i < 7:
            out.append(rect(10 + i * 13.6 + 8.6, 48, 7.5, 32, 2, BLACK[0]))
    out += [rect(14, 30, 30, 3, 1.5, WHITE, .5), shine(20, 30, 8, 2, -5, .3)]
    return out


def violin():
    def b():
        body = 'M64 46C80 46 84 56 82 64C80 70 90 76 90 94C90 112 78 122 64 122C50 122 38 112 38 94C38 76 48 70 46 64C44 56 48 46 64 46Z'
        out = sp(body, ('#b8601f', '#8a4210')) + [path(body, '#d47a30', transform='translate(64 86) scale(.86) translate(-64 -86)')]
        out += sr(59, 6, 10, 70, 4, BLACK) + sc(64, 8, 7, ('#8a4210', '#5a2a08'))
        out += [band(54, 86, 8, 3, 120, 240, '#3a1c06'), band(74, 86, 8, 3, -60, 60, '#3a1c06'), rect(56, 104, 16, 5, 2.5, '#3a1c06')]
        for x in (61, 63.5, 66):
            out.append(rect(x - .5, 14, 1.2, 92, .6, '#f0e0c0'))
        out.append(shine(50, 64, 4, 7, 20, .5))
        return out
    return tilted(-30, b) + [seg(26, 112, 110, 28, 4, '#6b4220'), seg(24, 108, 104, 28, 2, '#f4ead8')]


def banjo():
    def b():
        out = sr(58, 2, 12, 66, 4, BROWN) + sr(54, 0, 20, 14, 5, BROWN)
        out += sc(64, 90, 32, ('#8a96a8', '#5f6978')) + [circle(64, 90, 27, '#fbf7ee'), rect(54, 104, 20, 5, 2.5, '#6b4220')]
        for x in (60, 63, 66, 69):
            out.append(rect(x - .6, 6, 1.3, 100, .6, '#9aa5b4'))
        out += [shine(52, 76, 6, 4, -30, .6)]
        return out
    return tilted(36, b)


def drum():
    out = sline([(30, 8), (64, 44)], 6, LWOOD) + sline([(98, 8), (64, 44)], 6, LWOOD)
    out += sp('M14 50H114V100Q114 118 64 118Q14 118 14 100Z', RED)
    out += line([(18, 62), (34, 104), (50, 62), (66, 108), (82, 62), (98, 104), (110, 62)], 3.5, '#ffd84d')
    out += [ellipse(64, 50, 50, 14, '#e8edf3'), ellipse(64, 48, 48, 11, WHITEISH[0]), path('M14 96Q64 114 114 96V104Q64 122 14 104Z', '#ffd84d'),
            shine(26, 76, 4, 12, 10, .4)]
    return out


def long_drum():
    out = sp('M34 26H94Q98 26 98 30L86 118Q86 122 82 122H46Q42 122 42 118L30 30Q30 26 34 26Z', WOOD)
    for i in range(6):
        x0 = 34 + i * 12
        out.append(seg(x0, 32, x0 + (6 if i % 2 == 0 else -6) * 1, 60, 3, '#f4ead8'))
    out += line([(36, 32), (46, 62), (58, 32), (70, 62), (82, 32), (92, 62)], 3, '#f4ead8')
    out += [rect(32, 60, 64, 6, 3, '#7a3a1a'), ellipse(64, 26, 32, 9, '#f4ead8'), ellipse(64, 25, 29, 6.5, '#fffaf0'),
            path('M44 96H84L82 108H46Z', '#ffd84d'), shine(46, 80, 4, 14, -6, .35)]
    return out


def maraca(c):
    out = sr(60, 60, 9, 60, 4.5, LWOOD) + se(64, 40, 26, 32, c)
    out += [rect(38, 36, 52, 8, 4, '#ffd84d'), circle(54, 24, 3, WHITE), circle(72, 56, 3, WHITE), shine(52, 24, 6, 9, -30, .5)]
    return out


def maracas():
    return [g(maraca(GREEN), 'translate(80 66) rotate(28) scale(.86) translate(-64 -64)'),
            g(maraca(RED), 'translate(46 62) rotate(-24) scale(.86) translate(-64 -64)')]


def flute():
    def b():
        out = sr(56, 2, 16, 124, 8, WOOD) + [rect(56, 2, 16, 14, 7, '#7a3a1a'), rect(56, 112, 16, 14, 7, '#7a3a1a'),
                                              rect(60, 22, 8, 3, 1.5, '#4a2a10')]
        for y in (44, 56, 68, 80, 92):
            out.append(circle(64, y, 3.5, '#4a2a10'))
        out += [rect(58, 18, 3, 90, 1.5, WHITE, .35)]
        return out
    return tilted(45, b)


def harp():
    c = ('#ffcb45', '#e0961c')
    out = []
    for x in range(44, 106, 8):
        top = 26 + (x - 36) * .42 + (x > 84) * (x - 84) * .5
        out.append(rect(x - 1, top, 2.2, 104 - (x - 34) * .615 - top, 1, '#f4ead8'))
    out += sline([(34, 112), (34, 22)], 10, c)
    out += sp('M30 16Q60 6 80 30Q96 48 110 46Q118 46 118 54Q112 62 102 60Q84 58 70 38Q56 22 36 28Z', c)
    out += [seg(38, 108, 112, 58, 16, WOOD[1]), seg(35, 105, 109, 55, 16, WOOD[0]), seg(40, 100, 100, 60, 3, '#e2b07a'),
            rect(24, 110, 22, 10, 4, c[1]), shine(32, 40, 2.5, 14, 0, .5)]
    return out


DRAW = {
    '1f507': lambda: speaker(0, True), '1f508': lambda: speaker(1), '1f509': lambda: speaker(2), '1f50a': lambda: speaker(3),
    '1f4e2': loudspeaker, '1f4e3': megaphone, '1f4ef': postal_horn, '1f514': bell, '1f515': lambda: bell(True),
    '1f3bc': score, '1f3b5': note_single, '1f3b6': notes_double, '1f399': studio_mic, '1f39a': level_slider,
    '1f39b': control_knobs, '1f3a4': microphone, '1f3a7': headphone, '1f4fb': radio, '1f3b7': saxophone, '1f3ba': trumpet,
    '1fa8a': trombone, '1fa97': accordion, '1f3b8': guitar, '1f3b9': piano_keys, '1f3bb': violin, '1fa95': banjo,
    '1f941': drum, '1fa98': long_drum, '1fa87': maracas, '1fa88': flute, '1fa89': harp,
}
