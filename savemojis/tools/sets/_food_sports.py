"""SavEmojis Color — sports equipment."""

from sets._food_kit import *  # noqa: F401,F403

BALL_WHITE = ('#ffffff', '#c8d0dc')
INKY = '#2a2e38'


def ball(colors, rim=None, r=56):
    out = [circle(68, 68, r, colors[1])]
    if rim:
        out.append(circle(62.5, 62.5, r, rim))
    return out + [circle(64, 64, r, colors[0])]


def ball_shine(op=.55):
    return [shine(40, 32, 13, 7, -35, op), circle(24, 54, 3.5, WHITE, op * .7)]


def soccer():
    out = ball(BALL_WHITE, RIM)
    for i in range(5):
        a = -90 + i * 72
        x0, y0 = polar(64, 64, 16, a)
        x1, y1 = polar(64, 64, 40, a)
        out.append(line(x0, y0, x1, y1, 3, '#aab4c2'))
    out.append(path(rounded_polygon(star_points(64, 64, 18, 18 * .81, 5, -90)[::2], 3), INKY))
    for i in range(5):
        a = -54 + i * 72
        cx, cy = polar(64, 64, 45, a)
        out.append(path(rounded_polygon([polar(cx, cy, 10, a + 180 + k * 72) for k in range(5)], 2), INKY))
    return out + ball_shine()


def stitched(colors, rim, stitch):
    out = ball(colors, rim)
    for cx, a0, a1, sgn in ((-14, -42, 42, 1), (142, 138, 222, -1)):
        out.append(band(cx, 64, 52, 3.5, a0, a1, stitch))
        for k in range(7):
            a = a0 + (a1 - a0) * (k + .5) / 7
            x, y = polar(cx, 64, 52, a)
            out.append(rect(x - 5, y - 1.6, 10, 3.2, 1.6, stitch, rotate=(a + 30 * sgn, x, y)))
    return out + ball_shine()


def basketball():
    out = ball(('#f2802a', '#c85a14'))
    k = '#5a2a10'
    out += [line(64, 10, 64, 118, 4.5, k), line(10, 64, 118, 64, 4.5, k), band(-6, 64, 54, 4.5, -48, 48, k), band(134, 64, 54, 4.5, 132, 228, k)]
    return out + ball_shine(.4)


def volleyball():
    """🏐 a real volleyball: 18 panels in six groups of three strips (one group per face of a cube blown up into a
    sphere), each group turned across its neighbours; the middle strip of the groups is blue or yellow as on a match
    ball. The panels that face us are filled, the seams drawn in grey, the ball shaded on its lower right."""
    R = 54
    cx = cy = 64
    out = [circle(cx + 4, cy + 4, R + 2, '#b8c2d0'), circle(cx, cy, R + 2, '#d5dce6'), circle(cx, cy, R, WHITE)]
    ax, ay, az = math.radians(28), math.radians(-38), math.radians(12)

    def rot(p):
        x, y, z = p
        y, z = y * math.cos(ax) - z * math.sin(ax), y * math.sin(ax) + z * math.cos(ax)
        x, z = x * math.cos(ay) + z * math.sin(ay), -x * math.sin(ay) + z * math.cos(ay)
        x, y = x * math.cos(az) - y * math.sin(az), x * math.sin(az) + y * math.cos(az)
        return x, y, z

    def on_ball(a, s, u, v):
        b, c = (a + 1) % 3, (a + 2) % 3
        p = [0, 0, 0]
        p[a], p[b], p[c] = s, u, v
        L = math.sqrt(sum(q * q for q in p))
        return rot([q / L for q in p])

    def screen(p):
        x, y, z = p
        if z < 0:                       # behind: pushed out to the rim, so the panel stops at the outline
            k = 1 / math.hypot(x, y)
            x, y = x * k, y * k
        return cx + x * R, cy + y * R

    colours = {0: ('#3d6fd6', '#2c58b8'), 1: ('#ffc83a', '#f0aa1c'), 2: ('#3d6fd6', '#2c58b8')}
    for a in range(3):
        for s in (-1, 1):
            c = colours[(a + (s > 0)) % 3] if (a + (s > 0)) % 3 != 2 else ('#ffc83a', '#f0aa1c')
            ring = ([(-1 / 3, -1 + i / 10) for i in range(21)] + [(-1 / 3 + i / 15, 1) for i in range(1, 10)]
                    + [(1 / 3, 1 - i / 10) for i in range(1, 21)] + [(1 / 3 - i / 15, -1) for i in range(1, 10)])
            pts3 = [on_ball(a, s, u, v) for u, v in ring]
            if max(p[2] for p in pts3) <= 0:
                continue
            d = 'M' + 'L'.join(f'{num(x)} {num(y)}' for x, y in map(screen, pts3)) + 'Z'
            out.append(path(d, c[0]))
    seam = '#8f9bad'
    for a in range(3):
        for s in (-1, 1):
            for u in (-1, -1 / 3, 1 / 3, 1):
                pts = [on_ball(a, s, u, -1 + i / 20) for i in range(41)]
                run = []
                for x, y, z in pts + [(0, 0, -1)]:
                    if z > .03:
                        run.append((cx + x * R, cy + y * R))
                    else:
                        if len(run) > 1:
                            out.append(poly_band(run, 3, seam))
                        run = []
    out += [gloss(40, 32, 13, 7, -35, .55), circle(24, 54, 3.5, WHITE, .4)]
    return out
def lens(cx, cy, length, width, a):
    L, W = length / 2, width / 2
    return f'M{-L} 0C{-L * .6} {-W * 1.3} {L * .6} {-W * 1.3} {L} 0C{L * .6} {W * 1.3} {-L * .6} {W * 1.3} {-L} 0Z', f'translate({cx} {cy}) rotate({a})'


def american_football():
    d, t = lens(64, 64, 124, 70, -35)
    parts = [path(d, '#6a3418', transform=t + ' translate(3 3)'), path(d, '#9a4f24', transform=t)]
    lace = [rect(-44, -17, 7, 34, 3, WHITE), rect(37, -17, 7, 34, 3, WHITE), rect(-22, -22, 44, 5, 2.5, WHITE)]
    for x in (-15, -5, 5, 15):
        lace.append(rect(x - 2, -28, 4, 16, 2, WHITE))
    parts.append(g(lace, t))
    parts.append(shine(38, 64, 4, 12, 35, .35))
    return parts


def rugby():
    d, t = lens(64, 64, 120, 80, -35)
    parts = [path(d, '#c8d0dc', transform=t + ' translate(3 3)'), path(d, RIM, transform=t + ' translate(-1.5 -1.5)'), path(d, '#f8f6f0', transform=t)]
    parts.append(g([rect(-36, -25, 10, 50, 5, '#e8403c'), rect(26, -25, 10, 50, 5, '#e8403c'), ellipse(0, 0, 14, 30, '#2a4ab0')], t))
    parts.append(shine(42, 52, 5, 13, 35, .5))
    return parts


def tennis():
    out = ball(('#cde83a', '#9ab81a'))
    out += [band(-8, 64, 52, 6, -48, 48, WHITE), band(136, 64, 52, 6, 132, 228, WHITE)]
    return out + ball_shine(.45)


def flying_disc():
    out = E(64, 70, 58, 34, ('#4fb3f0', '#2c8fd6'), -12, 4)
    out += [ellipse(64, 68, 44, 24, '#2c8fd6', rotate=-12), ellipse(62, 64, 44, 24, '#7ccaf6', rotate=-12), ellipse(62, 64, 22, 12, '#4fb3f0', rotate=-12),
            shine(34, 52, 12, 4, -20, .5)]
    return out


def bowling():
    pin = P('M84 8C94 8 98 18 96 30C94 40 88 44 90 52C96 66 106 82 104 100C102 114 96 122 84 122C72 122 66 114 64 100C62 82 72 66 78 52C80 44 74 40 72 30C70 18 74 8 84 8Z',
            ('#ffffff', '#c8d0dc'), 3, RIM)
    pin += [rect(74, 36, 22, 5, 2.5, '#e8403c'), rect(73, 44, 23, 5, 2.5, '#e8403c'), shine(78, 22, 3, 7, 20, .6)]
    out = pin + C(44, 84, 36, ('#3a4bb0', '#22307a'), 3.5)
    out += [circle(38, 70, 5, '#152060'), circle(54, 68, 5, '#152060'), circle(48, 82, 5, '#152060'), shine(26, 70, 6, 10, 30, .4)]
    return out


def cricket():
    parts = R(54, 6, 20, 38, 8, ('#3a3f4b', '#22262f'), 2)
    parts += [rect(55, 12, 18, 3, 1.5, '#5a606e'), rect(55, 22, 18, 3, 1.5, '#5a606e'), rect(55, 32, 18, 3, 1.5, '#5a606e')]
    parts += P('M46 44H82V112C82 118 76 122 70 122H58C52 122 46 118 46 112Z', ('#f2d090', '#c8a060'), 3)
    parts += [rect(52, 50, 6, 64, 3, '#ffffff', .45)]
    out = [rot(parts, 40)]
    out += C(30, 100, 15, ('#d8303c', '#a01a28'), 2.5) + [band(30, 100, 15, 2.5, 200, 340, '#ffffff', .8), circle(24, 94, 3, WHITE, .5)]
    return out


def field_hockey():
    out = [line(46, 6, 70, 96, 9, '#2a4ab0'), line(44, 4, 68, 94, 9, '#4a6fd8'), rect(42, 4, 12, 30, 5, '#2a2e38', rotate=(-15, 48, 19))]
    out += P('M64 90C66 108 74 118 86 118C100 118 104 104 94 100C88 104 82 104 78 96C76 92 74 88 72 84Z', ('#4a6fd8', '#2a4ab0'), 2.5)
    out += C(102, 70, 10, ('#ff9a2e', '#d8701a'), 2) + [circle(99, 67, 3, WHITE, .5)]
    return out


def ice_hockey():
    out = [line(30, 8, 74, 94, 9, '#9c6330'), line(28, 6, 72, 92, 9, '#c98a4b'), rect(26, 4, 12, 30, 5, '#2a2e38', rotate=(-27, 32, 19))]
    out += P('M66 86L76 104C78 110 82 114 90 114H118C122 114 122 102 116 102H92C88 102 86 98 82 90Z', ('#c98a4b', '#9c6330'), 2.5)
    out += [rect(78, 104, 26, 6, 2, '#2a2e38', .8)]
    out += [ellipse(36, 108, 20, 8, '#111318'), ellipse(36, 102, 20, 8, '#2a2e38'), rect(16, 102, 40, 6, 0, '#2a2e38'), ellipse(36, 100, 20, 8, '#3a3f4b'),
            shine(28, 98, 6, 2, -10, .4)]
    return out


def lacrosse():
    parts = [line(64, 52, 64, 126, 8, '#2a2e38')]
    head = 'M64 52C44 50 34 34 38 18C42 6 54 2 64 2C74 2 86 6 90 18C94 34 84 50 64 52Z'
    parts += [path(head, '#e8edf3', .9), eo(head + 'M64 46C50 44 42 32 45 20C48 11 56 8 64 8C72 8 80 11 83 20C86 32 78 44 64 46Z', '#e8403c')]
    for k in range(-2, 3):
        parts += [line(64 + k * 8, 10, 64 + k * 8, 44 - abs(k) * 3, 2, '#9aa6b6'), line(46, 20 + (k + 2) * 6, 82, 20 + (k + 2) * 6, 2, '#9aa6b6')]
    out = [rot(parts, 35)]
    out += [circle(34.5, 100.5, 13, '#c8d0dc'), circle(30.5, 96.5, 13, RIM), circle(32, 98, 13, '#ffffff'), circle(28, 94, 3, '#e8edf3')]
    return out


def ping_pong():
    parts = R(56, 74, 16, 50, 6, ('#c98a4b', '#9c6330'), 2.5)
    parts += C(64, 46, 40, ('#e8403c', '#b8232b'), 3.5) + [shine(46, 28, 10, 5, -35, .45)]
    out = [rot(parts, -35)]
    out += [circle(104, 104, 13, '#c8d0dc'), circle(99.5, 99.5, 13, RIM), circle(101, 101, 13, '#ffffff'), circle(97, 97, 3.5, '#e8edf3')]
    return out


def badminton():
    racket = [line(64, 70, 64, 124, 6, '#3a3f4b'), rect(60, 104, 8, 20, 4, '#e8403c')]
    racket += [eo('M64 4C84 4 96 20 96 40C96 60 82 72 64 72C46 72 32 60 32 40C32 20 44 4 64 4ZM64 10C48 10 38 22 38 40C38 56 50 66 64 66C78 66 90 56 90 40C90 22 80 10 64 10Z', '#3a64d8')]
    for k in range(-3, 4):
        racket += [rect(63 + k * 7, 10, 1.6, 56, .8, '#9aa6b6'), rect(38, 39 + k * 7, 52, 1.6, .8, '#9aa6b6')]
    out = [rot(racket, -30)]
    sh = [path('M-14 -40L14 -40L8 0H-8Z', '#ffffff', .95), path('M-14 -40L-6 -40L-4 0H-8Z', '#e3e8ef'), rect(-12, -22, 24, 3, 1.5, '#c8d0dc')]
    sh += [path('M-9 0H9V6C9 14 4 18 0 18C-4 18 -9 14 -9 6Z', '#ffcf3a'), rect(-9, 0, 18, 3, 1, '#e8403c')]
    out.append(g(sh, 'translate(98 84) rotate(30)'))
    return out


def boxing_glove():
    out = P('M30 92C18 76 16 44 30 26C42 10 70 6 88 14C106 22 114 42 108 62C104 76 94 86 82 92Z', ('#e8303c', '#a8182a'), 4)
    out += P('M20 60C12 52 14 40 24 38C32 36 38 44 40 54C42 64 30 70 20 60Z', ('#e8303c', '#a8182a'), 2.5)
    out += [curve((40, 54), (72, 48), -10, 4, '#a8182a', .7)]
    out += R(28, 90, 58, 30, 8, ('#ffffff', '#c8d0dc'), 3) + [rect(28, 98, 58, 6, 0, '#e8403c')]
    out.append(shine(52, 26, 12, 6, -20, .45))
    return out


def martial_arts():
    gi = ('#ffffff', '#c8d0dc')
    out = P('M42 10L22 18L6 54L22 62L32 44V118H96V44L106 62L122 54L106 18L86 10C80 22 72 30 64 34C56 30 48 22 42 10Z', gi, 3.5, RIM)
    out += [path('M42 10C48 22 56 30 64 34L60 70L48 26Z', '#e3e8ef'), path('M86 10C80 22 72 30 64 34L68 70L80 26Z', '#f2f4f8'),
            curve((44, 12), (66, 70), 8, 5, '#c8d0dc')]
    out += R(30, 70, 68, 12, 3, ('#2a2e38', '#111318'), 2)
    out += [rect(56, 66, 16, 20, 4, '#2a2e38'), rect(52, 84, 8, 24, 3, '#2a2e38', rotate=(14, 56, 84)), rect(68, 84, 8, 24, 3, '#2a2e38', rotate=(-14, 72, 84)),
            shine(40, 96, 3, 12, 0, .5)]
    return out


def goal_net():
    out = [path('M18 30L110 30L120 116H8Z', '#e8edf3', .5)]
    for k in range(9):
        x = 18 + k * 11.5
        out.append(line(x, 30, 8 + k * 14, 116, 2, '#9aa6b6'))
    for k in range(6):
        y = 44 + k * 14
        f = (y - 30) / 86
        out.append(line(18 - 10 * f, y, 110 + 10 * f, y, 2, '#9aa6b6'))
    out += [rect(8, 16, 112, 10, 5, '#c8d0dc'), rect(6, 14, 112, 10, 5, '#ffffff'), rect(6, 14, 10, 106, 5, '#ffffff'), rect(112, 14, 10, 106, 5, '#e8edf3')]
    out += [rect(6, 112, 116, 10, 5, '#6cc24a')]
    return out


def flag_in_hole():
    out = E(64, 104, 58, 18, ('#6cc24a', '#469a2e'), 0, 3)
    out += [ellipse(72, 104, 14, 5, '#2a3a1e'), rect(68, 10, 6, 96, 3, '#ffffff'), rect(70, 10, 2, 96, 1, '#c8d0dc')]
    out += P('M74 10L118 26L74 44Z', ('#e8403c', '#b8232b'), 2.5)
    out += [circle(40, 98, 7, '#c8d0dc'), circle(38.5, 96.5, 7, '#ffffff'), circle(36, 94, 2, '#e8edf3'), shine(30, 96, 9, 3, -10, .4)]
    return out


def ice_skate():
    out = [rect(14, 108, 102, 6, 3, '#9aa6b6'), path('M10 104C10 116 18 116 24 116H112C120 116 122 108 116 108Z', '#c8d0dc')]
    out += [rect(30, 96, 6, 14, 2, '#9aa6b6'), rect(90, 96, 6, 14, 2, '#9aa6b6')]
    out += P('M30 10H70C74 10 76 14 76 18V54C96 58 116 66 116 86C116 94 110 98 102 98H30C24 98 20 94 20 88V20C20 14 24 10 30 10Z', ('#ffffff', '#c8d0dc'), 3, RIM)
    out += [rect(20, 86, 96, 12, 4, '#4fb3f0')]
    for y in (30, 42, 54, 66):
        out.append(line(62, y, 82 + (y - 30) * .35, y + 6, 4, '#ff6f9a'))
    out.append(shine(32, 40, 4, 16, 0, .5))
    return out


def fishing_pole():
    out = [curve((12, 120), (100, 10), 22, 6, '#3a3f4b'), line(12, 120, 30, 96, 9, '#c98a4b'), circle(30, 104, 6, '#9aa6b6')]
    out += [line(100, 10, 104, 72, 2, '#7f8a9a')]
    fish = P('M-22 0C-12 -14 12 -14 22 0C12 14 -12 14 -22 0Z', ('#4fb3f0', '#2c8fd6'), 2) + P('M20 0L34 -12V12Z', ('#4fb3f0', '#2c8fd6'), 2)
    fish += [circle(-12, -2, 3.5, WHITE), circle(-12, -2, 1.8, INK), band(4, 0, 7, 3, -60, 60, '#2c8fd6'), shine(-6, -6, 6, 2.5, -10, .5)]
    out.append(g(fish, 'translate(104 92) rotate(-90)'))
    return out


def diving_mask():
    out = [rect(98, 6, 12, 80, 6, '#ffcf3a'), rect(96, 80, 12, 30, 6, '#ffcf3a', rotate=(30, 102, 80)), rect(98, 6, 4, 80, 2, '#e8a81c')]
    out += P('M10 60C10 40 20 34 40 34H88C108 34 118 40 118 60C118 84 104 94 88 94C76 94 70 84 64 84C58 84 52 94 40 94C24 94 10 84 10 60Z', ('#ff6f9a', '#d84a74'), 3.5)
    out += [path('M18 60C18 46 26 42 40 42H58C60 50 60 70 58 78C54 84 48 86 40 86C28 86 18 78 18 60Z', '#7ccaf6'),
            path('M110 60C110 46 102 42 88 42H70C68 50 68 70 70 78C74 84 80 86 88 86C100 86 110 78 110 60Z', '#7ccaf6'),
            shine(32, 52, 8, 4, -30, .7), shine(84, 52, 8, 4, -30, .7)]
    return out


def running_shirt():
    out = P('M36 8H50C52 22 58 30 64 30C70 30 76 22 78 8H92C92 26 98 38 108 46V118C108 122 104 124 100 124H28C24 124 20 122 20 118V46C30 38 36 26 36 8Z', ('#4fb3f0', '#2c8fd6'), 3.5)
    out += [path('M38 30L108 104V118L28 36Z', '#ffcf3a'), rect(46, 70, 36, 26, 4, '#ffffff'), rect(54, 78, 20, 4, 2, '#3a3f4b'), rect(54, 86, 14, 4, 2, '#3a3f4b'),
            shine(30, 62, 3.5, 14, 0, .45)]
    return out


def skis():
    out = []
    for a, c in ((-28, ('#e8403c', '#b8232b')), (28, ('#4fb3f0', '#2c8fd6'))):
        parts = R(56, 14, 16, 108, 6, c, 2.5) + [path('M56 20C56 8 60 2 64 2C68 2 72 8 72 20Z', c[0]), rect(56, 64, 16, 14, 2, '#3a3f4b'), rect(60, 30, 3, 80, 1.5, WHITE, .5)]
        out.append(rot(parts, a))
    for x in (30, 98):
        out += [line(x, 12, x + (64 - x) * .2, 120, 4, '#9aa6b6'), rect(x - 4, 8, 8, 22, 4, '#3a3f4b'), ellipse(x + (64 - x) * .18, 110, 9, 3, '#3a3f4b')]
    return out


def sled():
    out = [path('M10 96H104C116 96 122 88 120 78C118 70 110 70 110 78C110 84 108 86 102 86H10Z', '#e8403c')]
    out += [rect(28, 70, 6, 20, 2, '#a8182a'), rect(84, 70, 6, 20, 2, '#a8182a')]
    out += R(12, 48, 98, 26, 8, WOOD, 3)
    out += [rect(12, 56, 98, 3, 1.5, '#9c6330'), rect(12, 64, 98, 3, 1.5, '#9c6330'), curve((18, 52), (6, 30), 6, 4, '#7f8a9a'), shine(28, 52, 10, 2.5, 0, .45)]
    return out


def curling_stone():
    out = [rect(56, 38, 14, 24, 4, '#b8232b'), line(36, 38, 70, 38, 11, '#e8403c'), rect(40, 34, 20, 3, 1.5, WHITE, .5)]
    out += E(64, 84, 54, 30, ('#9aa6b6', '#6a7688'), 0, 3)
    out += [rect(10, 74, 108, 10, 0, '#e8403c'), ellipse(64, 74, 54, 22, '#c8d0dc'), ellipse(64, 70, 40, 14, '#aab4c2'),
            ellipse(64, 66, 20, 7, '#9aa6b6'), shine(34, 66, 10, 4, -15, .45)]
    for x, y in ((40, 96), (60, 102), (84, 98), (96, 90), (28, 88)):
        out.append(circle(x, y, 1.8, '#5a6070', .7))
    return out


def drawings():
    return {
        '26bd': soccer(), '26be': stitched(BALL_WHITE, RIM, '#e8403c'), '1f94e': stitched(('#f6e04a', '#d8b81a'), None, '#e8403c'),
        '1f3c0': basketball(), '1f3d0': volleyball(), '1f3c8': american_football(), '1f3c9': rugby(), '1f3be': tennis(),
        '1f94f': flying_disc(), '1f3b3': bowling(), '1f3cf': cricket(), '1f3d1': field_hockey(), '1f3d2': ice_hockey(),
        '1f94d': lacrosse(), '1f3d3': ping_pong(), '1f3f8': badminton(), '1f94a': boxing_glove(), '1f94b': martial_arts(),
        '1f945': goal_net(), '26f3': flag_in_hole(), '26f8': ice_skate(), '1f3a3': fishing_pole(), '1f93f': diving_mask(),
        '1f3bd': running_shirt(), '1f3bf': skis(), '1f6f7': sled(), '1f94c': curling_stone(),
    }
