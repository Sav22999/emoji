"""SavEmojis Color — smileys set: hearts and emotion symbols."""

from kit import *  # noqa: F401,F403
from sets._smileys_kit import *  # noqa: F401,F403
from sets._smileys_hands import *  # noqa: F401,F403

PINK = ('#ff6fa8', '#d6407f')
HEARTS = {
    '2764': HEART,
    '1fa77': ('#ff9cc8', '#e2679e'),
    '1f9e1': ('#ff9a3c', '#de6c18'),
    '1f49b': ('#ffd23a', '#e5a018'),
    '1f49a': ('#4fcf6a', '#2b9e47'),
    '1f499': ('#3f8ff0', '#2364c6'),
    '1fa75': ('#86d8fa', '#4aaedb'),
    '1f49c': ('#9d6cf0', '#7042c9'),
    '1f90e': ('#a0643a', '#764420'),
    '1f5a4': ('#3a3e4a', '#1c1f26'),
    '1fa76': ('#b3b8c4', '#858b9c'),
    '1f90d': ('#f7f5f1', '#c9c1b5'),
}
BUBBLE = ('#f7f9fc', '#b4bfcf')
LIPS = ('#ec3a56', '#b51f3a')


def heart_full(colors=HEART, cx=62, cy=65, s=54, rotate=0, shine=True):
    base, shade = colors
    k = s / 54
    out = [heart(cx + 4 * k, cy + 4 * k, s * 56 / 54, shade, rotate=rotate), heart(cx, cy, s, base, rotate=rotate)]
    if shine:
        gx, gy = cx - 24 * k, cy - 25 * k
        if rotate:
            import math
            a = math.radians(rotate)
            dx, dy = gx - cx, gy - cy
            gx, gy = cx + dx * math.cos(a) - dy * math.sin(a), cy + dx * math.sin(a) + dy * math.cos(a)
        out += [ellipse(gx, gy, 13 * k, 7 * k, WHITE, .55, -38 + rotate), circle(gx - 12 * k, gy + 16 * k, 3.5 * k, WHITE, .4)]
    return out


HALF_L = 'M0 .95C-.16 .8-1 .26-1-.3C-1-.76-.62-.96-.33-.96C-.15-.96-.04-.86 0-.7L-.14-.38L.1-.1L-.12 .22L.08 .52Z'
HALF_R = 'M0-.7C.04-.86 .15-.96 .33-.96C.62-.96 1-.76 1-.3C1 .26 .16 .8 0 .95L.08 .52L-.12 .22L.1-.1L-.14-.38Z'


def broken_heart():
    base, shade = HEART
    out = []
    for d, dx, a in ((HALF_L, -4, -8), (HALF_R, 4, 8)):
        t = lambda x, y: f'translate({x} {y + 45}) rotate({a}) translate(0 -45) scale(47)'
        out += [path(d, shade, transform=t(64 + dx + 4, 66 + 4)), path(d, base, transform=t(64 + dx, 66))]
    out += [ellipse(32, 42, 11, 6, WHITE, .55, -45), circle(22, 58, 3, WHITE, .4)]
    return out


def arrow_heart():
    shaft, head, feather = ('#ffcf4a', '#c98a10'), ('#aab4c4', '#6f7b8e'), ('#ff6fa8', '#d6407f')
    out = []
    # back half of the shaft, then the heart, then the front half
    out += [segment((96, 32), (64, 64), 7, shaft[1])]
    out += heart_full(HEART, 60, 68, 46)
    out += [segment((12, 116), (44, 84), 7, shaft[1]), segment((10, 114), (42, 82), 6, shaft[0])]
    for o, c in ((2, 1), (0, 0)):
        out += [path(rounded_polygon([(2 + o, 102 + o), (16 + o, 104 + o), (18 + o, 118 + o), (8 + o, 112 + o)], 2), feather[c]),
                path(rounded_polygon([(14 + o, 92 + o), (26 + o, 96 + o), (26 + o, 108 + o), (18 + o, 102 + o)], 2), feather[c])]
    out += [segment((92, 36), (110, 18), 6, shaft[0])]
    out += [path(rounded_polygon([(124, 4), (118, 28), (100, 10)], 2.5), head[1], transform='translate(1.5 2)'),
            path(rounded_polygon([(124, 4), (118, 28), (100, 10)], 2.5), head[0])]
    return out


def ribbon_heart():
    gold, dark = '#ffd23a', '#d99a10'
    out = heart_full(PINK)
    out += [rect(56, 30, 13, 84, 4, dark), rect(54, 28, 13, 84, 4, gold), rect(10, 54, 106, 13, 6, dark), rect(8, 52, 106, 13, 6, gold)]
    for a, x in ((-30, 46), (30, 76)):
        out += [ellipse(x + 1.5, 24, 15, 9, dark, rotate=a), ellipse(x, 22, 15, 9, gold, rotate=a)]
    out += [circle(62, 25, 7, dark), circle(61, 24, 6, gold), ellipse(40, 18, 5, 2.5, WHITE, .6, -30)]
    return out


def sparkling_heart():
    out = heart_full(PINK, 60, 68, 46)
    for x, y, r in ((110, 22, 14), (16, 22, 10), (114, 98, 10), (100, 54, 6)):
        out += [sparkle(x + 1, y + 1.5, r, '#e5a018'), sparkle(x, y, r, '#ffd23a')]
    return out


def growing_heart():
    out = heart_full(('#ffb3d3', '#e57aa9'))
    out += [heart(62, 70, 38, '#ff7fb5'), heart(62, 74, 22, '#e8347d')]
    out += [ellipse(38, 40, 13, 7, WHITE, .55, -38)]
    return out


def beating_heart():
    out = heart_full(PINK, 64, 66, 42)
    c = PINK[1]
    out += [band(64, 64, 52, 5.5, 160, 200, c), band(64, 64, 61, 5.5, 165, 195, c, .7),
            band(64, 64, 52, 5.5, -20, 20, c), band(64, 64, 61, 5.5, -15, 15, c, .7)]
    return out


def revolving_hearts():
    c = PINK
    out = [band(64, 64, 48, 6, 200, 300, c[1], .85), band(64, 64, 48, 6, 20, 120, c[1], .85)]
    out += heart_full(c, 84, 44, 30, 15) + heart_full(c, 40, 88, 22, -15)
    return out


def two_hearts():
    return heart_full(PINK, 50, 52, 38, -12) + heart_full(PINK, 96, 96, 24, 14)


def heart_decoration():
    purple = ('#9d6cf0', '#6c3fc4')
    return [rect(13, 13, 108, 108, 26, purple[1]), rect(8, 8, 108, 108, 26, purple[0]), gloss(34, 26, 16, 7, -30, .4),
            heart(62, 66, 36, '#e9defc'), heart(60, 64, 36, WHITE)]


def heart_exclamation():
    return heart_full(HEART, 62, 50, 44) + [circle(66, 112, 11, HEART[1]), circle(63, 109, 11, HEART[0]), circle(59, 105, 3, WHITE, .5)]


def heart_on_fire():
    """❤️‍🔥 a heart in flames: one flame with several tongues rising round it from behind (red outside, then orange,
    yellow inside), all of it inside the grid."""
    out = [path('M22 96C8 80 10 56 24 40C24 52 30 58 36 58C32 40 40 22 56 6C54 24 62 34 70 38C70 26 78 18 90 12'
                'C86 28 92 40 100 46C102 40 106 34 112 30C120 50 122 76 106 96Z', '#e8432e'),
           path('M30 92C20 78 22 62 30 52C32 62 38 66 44 66C42 50 48 36 60 24C60 38 66 46 74 50C74 40 80 32 88 28'
                'C86 40 90 50 96 56C98 52 102 48 104 46C110 62 108 80 98 92Z', '#ff8a2a'),
           path('M40 90C34 80 36 70 42 64C44 70 48 72 52 72C52 62 56 52 64 44C64 54 70 60 76 62C78 56 82 52 86 50'
                'C88 62 90 76 84 90Z', '#ffd23a')]
    out += heart_full(HEART, 64, 88, 38)
    return out


def mending_heart():
    tape, dot = ('#f6d3a8', '#d6a874'), '#d6a874'
    out = heart_full(HEART)
    for a in (35, -35):
        out += [rect(16, 59, 96, 22, 8, tape[1], rotate=(a, 64, 70)), rect(14, 56, 96, 22, 8, tape[0], rotate=(a, 62, 67)),
                rect(48, 58, 28, 18, 3, '#fbe7ce', rotate=(a, 62, 67))]
    out += [circle(54, 64, 1.6, dot), circle(62, 72, 1.6, dot), circle(70, 64, 1.6, dot), circle(62, 58, 1.6, dot)]
    return out


def love_letter():
    paper, shade, flap = '#fdf6ea', '#d8c7ac', '#efe2cc'
    out = [rect(9, 33, 114, 80, 12, shade), rect(6, 30, 114, 80, 12, paper),
           path('M8 38L63 78L118 38Q118 31 110 30L16 30Q8 31 8 38Z', flap), path('M10 106L50 70L56 74L18 108Z', flap),
           path('M116 106L76 70L70 74L108 108Z', flap)]
    out += heart_full(HEART, 63, 74, 18, shine=False) + [ellipse(56, 68, 4, 2, WHITE, .6, -35)]
    return out


# ---------------------------------------------------------------- emotion symbols

def kiss_mark():
    base, shade = LIPS
    up = 'M8 64Q26 34 48 42Q58 46 64 52Q70 46 80 42Q102 34 120 64Q64 72 8 64Z'
    low = 'M8 66Q64 76 120 66Q104 104 64 104Q24 104 8 66Z'
    parts = [path(up, shade, transform='translate(2 3)'), path(low, shade, transform='translate(2 3)'), path(up, base), path(low, base),
             path('M8 64Q64 72 120 64Q64 78 8 64Z', '#8f1229'), ellipse(40, 50, 10, 4, WHITE, .5, -15), ellipse(56, 86, 12, 4, WHITE, .4)]
    return [g(parts, 'rotate(-12 64 70)')]


def hundred():
    base, shade = '#f2445f', '#b8243d'
    def digits(fill, o):
        return [rect(14 + o, 26 + o, 12, 58, 6, fill), rect(6 + o, 26 + o, 18, 11, 5.5, fill, rotate=(-30, 20 + o, 32 + o)),
                ring(55 + o, 55 + o, 18, 29, 11, fill), ring(98 + o, 55 + o, 18, 29, 11, fill),
                rect(6 + o, 94 + o, 112, 10, 5, fill), rect(18 + o, 110 + o, 96, 10, 5, fill)]
    return [g(digits(shade, 2.5) + digits(base, 0) + [ellipse(52, 34, 6, 3, WHITE, .5, -30)], 'rotate(-8 64 64)')]


def anger():
    base, shade = '#f2445f', '#b8243d'
    out = []
    for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
        import math
        cx, cy = 64 + sx * 40, 64 + sy * 40
        a = math.degrees(math.atan2(-sy, -sx))
        out += [band(cx + 2, cy + 2.5, 30, 13, a - 42, a + 42, shade), band(cx, cy, 30, 13, a - 42, a + 42, base)]
    return out


def fight_cloud():
    cloud, shade = '#eef1f6', '#a9b3c3'
    circles = [(30, 70, 22), (52, 50, 24), (80, 48, 24), (100, 70, 22), (76, 86, 22), (46, 88, 22), (64, 66, 26)]
    fist = HC.side_fist('fold', 'right')          # the fist of 🤛, the forearm disappearing into the cloud
    out = put(fist, 102, 34, .5, -35, True) + put(fist, 26, 98, .5, -35)
    out += [circle(x + 2.5, y + 3, r, shade) for x, y, r in circles] + [circle(x, y, r, cloud) for x, y, r in circles]
    out += [ellipse(44, 40, 9, 4, WHITE, .8, -25)]
    for x, y, r in ((40, 70, 10), (84, 76, 8), (66, 54, 6)):
        out += [path(rounded_polygon(star_points(x + 1, y + 1.5, r, r * .45), 1.5), '#d99a10'),
                path(rounded_polygon(star_points(x, y, r, r * .45), 1.5), '#ffd23a')]
    out += polyline([(6, 26), (22, 34)], 5, '#8a95a8') + polyline([(14, 12), (26, 26)], 5, '#8a95a8') + polyline([(120, 110), (106, 104)], 5, '#8a95a8')
    return out


def collision():
    import math
    radii = [58, 30, 50, 28, 60, 32, 46, 26, 56, 30, 52, 27]
    pts = [polar(64, 64, r, -90 + i * 30) for i, r in enumerate(radii)]
    inner = [polar(64, 64, r * .55, -90 + i * 30) for i, r in enumerate(radii)]
    return [path(rounded_polygon([(x + 3, y + 3) for x, y in pts], 3), '#c8361f'), path(rounded_polygon(pts, 3), '#ff5a2a'),
            path(rounded_polygon(inner, 2.5), '#ffd23a'), ellipse(50, 44, 8, 4, WHITE, .5, -30)]


def dizzy():
    trail = '#e5a018'
    out = [band(62, 66, 36, 8, -25, 60, trail), band(62, 66, 36, 6, 60, 125, trail, .8), band(62, 66, 36, 4, 125, 170, trail, .55)]
    out += [path(rounded_polygon(star_points(90, 40, 30, 13, 5, -80), 4), '#d99a10', transform='translate(3 3)'),
            path(rounded_polygon(star_points(90, 40, 30, 13, 5, -80), 4), '#ffd23a'), ellipse(83, 31, 6, 3, WHITE, .6, -30)]
    return out


def sweat_drops():
    out = []
    for x, y, s, a in ((36, 46, 30, -30), (86, 30, 22, 20), (88, 92, 26, 35)):
        out += [drop(x + 2.5, y + 3, s, TEAR_SHADE, rotate=a), drop(x, y, s, TEAR, rotate=a),
                ellipse(x - s * .25, y + s * .1, s * .14, s * .24, WHITE, .65, a)]
    return out


def dashing():
    line = '#b4bfcf'
    out = [rect(4, 52, 40, 7, 3.5, line), rect(10, 70, 32, 7, 3.5, line), rect(2, 88, 34, 7, 3.5, line)]
    out += puff(60, 74, 1.25, circles=[(-14, 4, 10), (-2, -6, 13), (14, -2, 12), (24, 8, 10), (6, 10, 11)])
    out += puff(104, 70, .8, circles=[(-6, 0, 10), (8, -4, 11), (6, 8, 9)])
    return out


def hole():
    return [ellipse(66, 80, 60, 28, '#6f5340'), ellipse(64, 77, 58, 27, '#9a7558'), ellipse(64, 78, 50, 21, '#2a2230'),
            ellipse(66, 83, 38, 13, '#141018'), ellipse(40, 62, 12, 3, WHITE, .3, -8)]


def bubble(tail='left', jag=False, dots=False):
    base, shade = BUBBLE
    if tail == 'left':
        t = 'M26 82L14 118L52 92Z'
    else:
        t = 'M102 82L114 118L76 92Z'
    if jag:
        pts = star_points(64, 56, 58, 44, 13, -90)
        pts = [(x, 56 + (y - 56) * .78) for x, y in pts]
        body = lambda fill, o: [path(rounded_polygon([(x + o, y + o) for x, y in pts], 3), fill)]
    else:
        body = lambda fill, o: [rect(6 + o, 12 + o, 116, 84, 40, fill)]
    tail_ = lambda fill, o: [path(t, fill, transform=f'translate({o} {o})')]
    out = tail_(shade, 3) + body(shade, 3) + tail_(base, 0) + body(base, 0) + [gloss(30, 28, 14, 6, -20, .9)]
    if dots:
        out += [circle(x, 54, 7.5, '#8a95a8') for x in (38, 64, 90)]
    return out


def eye_bubble():
    out = bubble('left')
    out += [path('M26 54Q64 20 102 54Q64 88 26 54Z', '#dfe6ee'), path('M28 54Q64 24 100 54Q64 84 28 54Z', WHITE),
            circle(64, 54, 16, '#3f8ff0'), circle(64, 54, 8, '#1d2430'), circle(69, 49, 3.5, WHITE)]
    return out


def thought():
    base, shade = BUBBLE
    circles = [(30, 50, 22), (52, 32, 24), (82, 30, 24), (104, 50, 20), (84, 70, 22), (50, 70, 22), (66, 52, 28)]
    small = [(30, 96, 9), (16, 114, 6)]
    out = [circle(x + 3, y + 3, r, shade) for x, y, r in circles + small] + [circle(x, y, r, base) for x, y, r in circles + small]
    return out + [gloss(42, 24, 12, 5, -20, .9)]


def zzz_symbol():
    blue, dark = '#7fb4ff', '#3f73d0'
    out = []
    for x, y, s in ((8, 62, 52), (62, 32, 34), (96, 8, 24)):
        out += [zee(x + 2.5, y + 3, s, dark), zee(x, y, s, blue)]
    return out


def drawings():
    out = {name: heart_full(colors) for name, colors in HEARTS.items()}
    out.update({
        '1f48c': love_letter(),
        '1f498': arrow_heart(),
        '1f49d': ribbon_heart(),
        '1f496': sparkling_heart(),
        '1f497': growing_heart(),
        '1f493': beating_heart(),
        '1f49e': revolving_hearts(),
        '1f495': two_hearts(),
        '1f49f': heart_decoration(),
        '2763': heart_exclamation(),
        '1f494': broken_heart(),
        '2764-200d-1f525': heart_on_fire(),
        '2764-200d-1fa79': mending_heart(),
        '1f48b': kiss_mark(),
        '1f4af': hundred(),
        '1f4a2': anger(),
        '1faef': fight_cloud(),
        '1f4a5': collision(),
        '1f4ab': dizzy(),
        '1f4a6': sweat_drops(),
        '1f4a8': dashing(),
        '1f573': hole(),
        '1f4ac': bubble('left', dots=True),
        '1f441-200d-1f5e8': eye_bubble(),
        '1f5e8': bubble('left'),
        '1f5ef': bubble('right', jag=True),
        '1f4ad': thought(),
        '1f4a4': zzz_symbol(),
    })
    return out
