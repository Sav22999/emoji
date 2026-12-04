"""SavEmojis Color — sweets, drinks and dishware."""

import math

from sets._food_kit import *  # noqa: F401,F403

CONE = ('#e8a552', '#bd7a30')
GLASSY = '#cfeaff'
SPRINKLES = ('#4fb3f0', '#ffcf3a', '#5cc24a', '#ffffff', '#7b55e0')


def waffle_cone(x0, x1, ytop, tip):
    mid = (x0 + x1) / 2
    out = P(f'M{x0} {ytop}H{x1}L{mid + 3} {tip - 4}Q{mid} {tip + 2} {mid - 3} {tip - 4}Z', CONE, 3)
    for i in range(1, 4):
        f = i / 4
        out.append(line(x0 + (mid - x0) * f * .3 + 4, ytop + 4, mid + (x1 - mid) * (f - .5) * .4, tip - 8, 2.5, '#c8823a', .7))
        out.append(line(x1 - (x1 - mid) * f * .3 - 4, ytop + 4, mid - (mid - x0) * (f - .5) * .4, tip - 8, 2.5, '#c8823a', .7))
    return out


def soft_ice_cream():
    out = waffle_cone(38, 90, 70, 124)
    cream = ('#fffaf0', '#e6d6bc')
    out += E(64, 66, 34, 11, cream, 0, 3, '#efe4d0') + E(62, 52, 28, 10, cream, 0, 3, '#efe4d0') + E(62, 38, 21, 9, cream, 0, 3, '#efe4d0')
    out += P('M50 32C52 18 62 10 72 4C72 14 76 24 74 32Z', cream, 3)
    out += [shine(46, 48, 8, 3, -15, .8), shine(50, 34, 5, 2.5, -15, .8)]
    return out


def shaved_ice():
    out = [path('M30 42C30 14 46 6 64 6C82 6 98 14 98 42Z', '#ffffff')]
    out += P('M24 50C22 22 42 10 64 10C86 10 106 22 104 50Z', ('#ffffff', '#c8d8e8'), 3, RIM)
    out += [path('M40 22C52 14 72 12 88 20C94 30 92 40 84 46C70 38 52 36 40 46C34 38 34 28 40 22Z', '#ff6a8a', .9),
            line(80, 34, 116, 6, 5, '#a3aebd')]
    out += P('M12 50H116C116 60 108 64 96 66L86 104H42L32 66C20 64 12 60 12 50Z', BLUE, 3.5)
    out += [rect(38, 100, 52, 10, 4, '#2c8fd6'), rect(30, 112, 68, 10, 5, '#4fb3f0'), shine(28, 56, 8, 3, -10, .5)]
    return out


def ice_cream():
    out = []
    for x, y, c in ((44, 50, ('#ff9ab8', '#e0688a')), (84, 50, ('#8a4a24', '#5f2f14')), (64, 30, ('#fff0c8', '#e6cc96'))):
        out += C(x, y, 22, c, 3) + [ellipse(x - 8, y - 9, 7, 4, WHITE, .45, -35)]
    out += [circle(64, 12, 7, '#e8303c'), circle(62, 10, 2, WHITE, .6), line(66, 8, 74, 0, 2.5, '#5a7a2a')]
    out += P('M12 62H116C116 92 92 104 64 104C36 104 12 92 12 62Z', ('#f2f4f8', '#c8d0dc'), 3.5, RIM)
    out += [rect(42, 100, 44, 10, 4, '#c8d0dc'), rect(34, 110, 60, 10, 5, '#e6ebf1'), rect(12, 68, 104, 6, 3, '#ff8ab0'),
            shine(28, 82, 6, 10, 30, .5)]
    return out


def doughnut():
    hole = (f'M{64 - 15} 64A15 15 0 1 0 {64 + 15} 64A15 15 0 1 0 {64 - 15} 64Z')
    glaze = ('M64 16C92 16 112 36 112 62C112 72 104 72 102 80C100 88 92 86 88 92C84 98 76 96 72 102C66 108 58 100 52 102'
             'C44 104 40 96 34 94C26 90 26 84 22 80C16 74 16 70 16 62C16 36 36 16 64 16Z')
    out = [eo(ring_d(67, 67, 54, 15), '#b8742e'), eo(ring_d(64, 64, 54, 15), '#e8a552'), eo(glaze + hole, '#ff7aa6'),
           band(64, 64, 17, 4, 180, 360, '#c8607e')]
    for i, (x, y, a) in enumerate(((40, 34, 30), (58, 26, -20), (82, 30, 60), (98, 46, 10), (100, 66, -40), (30, 54, 80), (28, 72, 20),
                                   (44, 88, -30), (68, 92, 40), (86, 84, -10), (44, 52, 0), (86, 54, 70))):
        out.append(rect(x - 4, y - 1.6, 8, 3.2, 1.6, SPRINKLES[i % 5], rotate=(a, x, y)))
    out.append(shine(36, 32, 12, 5, -40, .45))
    return out


def cookie():
    pts = [polar(64, 64, 54 + (3 if i % 3 == 0 else 0), i * 24) for i in range(15)]
    out = RP(pts, 10, ('#d8954a', '#a8622a'), 4)
    for x, y, r in ((40, 44, 8), (74, 36, 7), (92, 62, 8), (58, 66, 7), (40, 82, 7), (76, 88, 8), (98, 88, 5), (28, 62, 5)):
        out += [circle(x + 1, y + 1, r, '#3a1a0a'), circle(x, y, r, '#5a2f16')]
    out.append(shine(40, 30, 10, 4, -35, .4))
    return out


def candles(xs, y, h=18):
    out = []
    for i, x in enumerate(xs):
        out += [rect(x - 3.5, y - h, 7, h, 3, ('#4fb3f0', '#ff7aa6', '#ffcf3a')[i % 3]), rect(x - 3.5, y - h + 6, 7, 3, 1, WHITE, .7),
                drop(x, y - h - 8, 6, '#ff9a2e'), drop(x, y - h - 6.5, 3.5, '#ffe04a')]
    return out


def birthday_cake():
    out = candles((42, 64, 86), 40)
    out += E(64, 108, 58, 12, ('#ffffff', '#c8d0dc'), 0, 3, RIM)
    out += P('M14 72H114V104C114 110 92 114 64 114C36 114 14 110 14 104Z', ('#ff8ab0', '#e0608a'), 3)
    out += [ellipse(64, 72, 50, 10, '#ffffff')]
    out += P('M26 46H102V70C102 74 86 78 64 78C42 78 26 74 26 70Z', ('#fff0d0', '#e6cc96'), 3)
    out += [ellipse(64, 46, 38, 8, '#fff8ec'),
            path('M26 46C26 56 32 58 34 52C36 60 44 60 46 52C50 60 58 60 60 52C62 60 72 60 74 52C78 60 86 60 88 52C90 58 102 58 102 46C96 54 32 54 26 46Z', '#ff7aa6')]
    for x in (26, 46, 66, 86, 104):
        out.append(circle(x, 90, 4, '#ffffff'))
    out.append(shine(22, 86, 3, 8, 0, .5))
    return out


def shortcake():
    A, B, Cc, h = (10, 66), (96, 30), (118, 62), 46
    front = poly([A, Cc, (Cc[0], Cc[1] + h), (A[0], A[1] + h)])
    top = poly([A, B, Cc])
    out = [path(front, '#d4b47a', transform=tr(3, 3)), path(top, '#e6cc96', transform=tr(-1.5, -1.5)), path(front, '#fff0d0'), path(top, '#fff6e2')]
    for y0, col in ((14, '#ff6a8a'), (28, '#ffffff')):
        out.append(path(poly([(A[0], A[1] + y0), (Cc[0], Cc[1] + y0), (Cc[0], Cc[1] + y0 + 7), (A[0], A[1] + y0 + 7)]), col))
    out.append(path(poly([(A[0], A[1] + h - 8), (Cc[0], Cc[1] + h - 8), (Cc[0], Cc[1] + h), (A[0], A[1] + h)]), '#e8b86a'))
    out += P('M78 54C66 50 64 34 76 28C78 18 90 16 94 26C106 28 106 46 94 52C90 56 84 56 78 54Z', ('#e8303c', '#a8182a'), 2.5)
    out += [circle(82, 38, 1.5, '#ffe08a'), circle(89, 44, 1.5, '#ffe08a'), circle(78, 46, 1.5, '#ffe08a'),
            path('M80 28C80 18 90 14 94 22C90 22 84 24 80 28Z', '#5cc24a'), shine(36, 84, 9, 3, 15, .6)]
    return out


def cupcake():
    out = P('M24 66H104L94 118C93 121 90 122 88 122H40C38 122 35 121 34 118Z', ('#4fb3f0', '#2c8fd6'), 3)
    for x in (38, 54, 72, 88):
        out.append(rect(x, 70, 5, 48, 2.5, '#2c8fd6', .5))
    cream = ('#ff9ac0', '#e0688e')
    out += E(64, 64, 46, 14, cream, 0, 3) + E(64, 50, 36, 12, cream, 0, 3) + E(64, 36, 24, 10, cream, 0, 3)
    out += [circle(64, 18, 9, '#e8303c'), circle(61, 15, 2.5, WHITE, .6), line(66, 10, 74, 2, 2.5, '#5a7a2a')]
    for i, (x, y) in enumerate(((40, 60), (56, 46), (80, 50), (88, 64), (64, 66), (48, 34))):
        out.append(rect(x - 3.5, y - 1.5, 7, 3, 1.5, SPRINKLES[i % 5], rotate=(i * 50, x, y)))
    out.append(shine(40, 52, 8, 3, -20, .5))
    return out


def pie():
    """🥧 a whole cherry pie seen from the side and above: a tin, a golden crimped crust, and a lattice of pastry
    over the red filling."""
    cx, cy, rx, ry = 64, 66, 56, 28
    out = [path('M8 68L16 104Q18 114 30 114H98Q110 114 112 104L120 68Z', '#8792a2'),
           path('M8 68L15 99Q17 107 28 107H100Q111 107 113 99L120 68Z', '#aeb8c6'), rect(16, 84, 96, 3, 1.5, '#c9d0da')]
    out += [ellipse(cx, cy + 3, rx + 2, ry + 2, '#b8742e'), ellipse(cx, cy, rx, ry, '#e8a552')]
    ix, iy = 45, 19
    out += [ellipse(cx, cy + 1, ix, iy, '#8a1e1e'), ellipse(cx, cy, ix, iy, '#c0302a')]
    for x, y, r in ((44, 64, 3.5), (58, 74, 3.5), (80, 60, 3.5), (70, 70, 3), (90, 72, 3)):
        out.append(circle(x, y, r, '#8a1e1e'))
    strip = '#f6ca7a'
    for x in (38, 51, 64, 77, 90):
        h = iy * math.sqrt(max(0, 1 - ((x - cx) / ix) ** 2)) - 1
        out += [rect(x - 3.5 + 1, cy - h + 1.5, 7, 2 * h, 3.5, '#c98a3e'), rect(x - 3.5, cy - h, 7, 2 * h, 3.5, strip)]
    for j, y in enumerate((57, 66, 75)):
        w = ix * math.sqrt(max(0, 1 - ((y - cy) / iy) ** 2)) - 1
        out += [rect(cx - w + 1, y - 2.5 + 1.5, 2 * w, 5.5, 2.75, '#c98a3e'), rect(cx - w, y - 2.75, 2 * w, 5.5, 2.75, '#f8d48c')]
    # woven: every other crossing the upright strip passes over again
    for i, x in enumerate((38, 51, 64, 77, 90)):
        for j, y in enumerate((57, 66, 75)):
            if (i + j) % 2 == 0 and abs(x - cx) / ix < .95:
                out.append(rect(x - 3.5, y - 4.5, 7, 9, 3.5, strip))
    # crimped edge
    for i in range(24):
        a = math.radians(i * 15)
        x, y = cx + (rx - 4) * math.cos(a), cy + (ry - 2.5) * math.sin(a)
        out.append(circle(x, y, 4.6, '#f2b866'))
    out += [gloss(30, 62, 7, 2.5, -20, .55)]
    # steam
    out += [qcurve((50, 30), (54, 8), 4, 4, '#d5dce6'), qcurve((74, 30), (78, 10), 4, 4, '#d5dce6')]
    return out
def chocolate_bar():
    parts = R(28, 8, 72, 112, 8, CHOC, 4)
    for i in range(2):
        for j in range(3):
            parts += [rect(34 + i * 32, 14 + j * 26, 28, 22, 4, '#8f5430'), rect(36 + i * 32, 16 + j * 26, 22, 4, 2, '#a86a40', .8)]
    parts += [path('M24 86L104 72V118C104 122 100 124 96 124H32C28 124 24 122 24 118Z', '#e8403c'),
              path('M24 86L104 72L102 80L26 94Z', '#c0c8d4'), rect(36, 100, 56, 6, 3, '#ffcf3a'), shine(34, 30, 3, 10, 0, .4)]
    return [rot(parts, 20)]


def candy():
    out = P('M8 40L36 54L36 74L8 88C2 76 2 52 8 40Z', ('#ff7aa6', '#e0507e'), 3)
    out += P('M120 40L92 54L92 74L120 88C126 76 126 52 120 40Z', ('#ff7aa6', '#e0507e'), 3)
    out += E(64, 64, 32, 28, ('#ff4a7a', '#c8285a'), 0, 3.5)
    for x in (52, 68, 82):
        out.append(curve((x - 6, 38), (x - 2, 90), -8, 6, WHITE, .85))
    out.append(shine(50, 48, 10, 5, -30, .55))
    return out


def lollipop():
    out = [line(64, 70, 64, 124, 8, '#f2f4f8'), rect(62, 70, 4, 54, 2, '#c8d0dc')]
    out += C(64, 50, 42, ('#ff4a6a', '#c8284a'), 3.5)
    cols = ('#ffffff', '#ffcf3a')
    for i, r in enumerate((34, 24, 14)):
        out.append(band(64, 50, r, 6, 20 + i * 70, 290 + i * 70, cols[i % 2]))
    out.append(shine(42, 28, 10, 5, -35, .5))
    return out


def custard():
    out = E(64, 104, 58, 14, ('#7cc4f2', '#4a98d0'), 0, 3) + [ellipse(64, 102, 44, 9, '#c4e6fb')]
    out += P('M30 50H98L106 98C106 106 88 110 64 110C40 110 22 106 22 98Z', ('#ffd86a', '#e8a82a'), 3.5)
    out += [ellipse(64, 50, 34, 9, '#a8521a'),
            path('M30 50C30 60 36 64 40 58C42 70 48 70 50 60C54 66 60 66 62 58C66 70 74 68 76 58C80 64 88 64 90 56C94 62 98 58 98 50C90 58 38 58 30 50Z',
                 '#a8521a'), circle(64, 38, 7, '#e8303c'), circle(62, 36, 2, WHITE, .6), shine(34, 76, 4, 12, 10, .5)]
    return out


def honey_pot():
    out = [line(84, 40, 116, 8, 6, '#c98a4b')]
    out += P('M24 40H104C116 52 118 70 112 88C106 108 88 120 64 120C40 120 22 108 16 88C10 70 12 52 24 40Z', ('#f2a33a', '#c8761a'), 4)
    out += R(20, 30, 88, 16, 8, ('#c8761a', '#a8581a'), 2)
    out += [path('M22 46H106C108 54 100 56 98 62C96 68 90 66 90 58C88 54 80 56 78 60C76 72 68 72 68 60C66 54 58 54 56 60C54 66 46 66 46 58C44 52 34 54 32 62C30 70 22 66 22 58Z',
                 '#ffcf3a'), rect(36, 74, 56, 24, 10, '#fff4d6'), rect(46, 82, 36, 8, 4, '#f2a33a'), shine(28, 72, 5, 14, 15, .45)]
    return out


# ---------------------------------------------------------------- drinks

def glass_body(d, liquid_d=None, liquid=None, off=3):
    out = [path(d, '#9fcbea', .45, tr(off, off)), path(d, GLASSY, .55)]
    if liquid_d:
        out += P(liquid_d, liquid, 2)
    return out


def baby_bottle():
    parts = [path('M54 20C54 6 74 6 74 20L78 30H50Z', '#ffb84a')]
    parts += R(38, 28, 52, 14, 6, ('#4fb3f0', '#2c8fd6'), 2)
    parts += glass_body('M42 42H86V108C86 116 80 122 72 122H56C48 122 42 116 42 108Z', 'M44 64H84V108C84 115 79 120 72 120H56C49 120 44 115 44 108Z', ('#ffffff', '#dfe4ec'))
    for y in (56, 72, 88, 104):
        parts.append(rect(72, y, 10, 3, 1.5, '#7f8a9a'))
    parts.append(shine(50, 70, 3.5, 18, 0, .7))
    return [rot(parts, 25)]


def glass_of_milk():
    out = glass_body('M28 14H100L92 112C92 118 86 122 80 122H48C42 122 36 118 36 112Z',
                     'M32 36H96L90 112C90 117 85 120 80 120H48C43 120 38 117 38 112Z', ('#ffffff', '#dfe4ec'))
    out += [ellipse(64, 36, 32, 6, '#f2f4f8'), shine(44, 60, 4, 22, 4, .7)]
    return out


def hot_beverage():
    out = steam((46, 64, 82), 4, 30)
    out += [band(104, 78, 15, 9, 270, 450, '#c8402e')]
    out += P('M16 38H104V100C104 112 94 120 82 120H38C26 120 16 112 16 100Z', ('#e8403c', '#b8232b'), 3.5)
    out += [ellipse(60, 38, 44, 9, '#a82a1a'), ellipse(60, 40, 38, 6, '#6a3418'), shine(30, 64, 5, 16, 10, .45)]
    return out


def teapot():
    out = [path('M98 64C112 52 120 40 124 30C126 38 122 58 108 80Z', '#4fb3a8'), band(18, 76, 18, 9, 90, 270, '#2f8f84')]
    out += P('M22 70C22 46 40 36 64 36C88 36 106 46 106 70C106 100 90 118 64 118C38 118 22 100 22 70Z', TEAL, 4)
    out += [rect(30, 40, 68, 10, 5, '#1e9482'), path('M44 40C44 26 52 22 64 22C76 22 84 26 84 40Z', '#2fbfa8'),
            circle(64, 18, 6, '#1e9482'), rect(26, 78, 76, 10, 5, '#ffffff', .8), shine(40, 62, 8, 14, 30, .45)]
    return out


def teacup():
    out = steam((54, 74), 4, 30)
    out += P('M18 44H110C110 86 92 118 64 118C36 118 18 86 18 44Z', ('#8ac850', '#5a9a2a'), 3.5, None)
    out += [ellipse(64, 44, 46, 10, '#5a9a2a'), ellipse(64, 46, 40, 7, '#b8e070'), rect(24, 70, 80, 6, 3, '#ffffff', .6),
            path(rounded_polygon(star_points(64, 92, 9, 4), 1.5), '#ffffff', .6), shine(30, 62, 5, 14, 15, .45)]
    return out


def sake():
    out = P('M42 14H62L60 30C78 44 82 70 78 96C76 112 68 120 52 120C36 120 28 112 26 96C22 70 26 44 44 30Z', ('#f6f2ea', '#d4ccbc'), 3.5, '#e2dccf')
    out += [rect(38, 8, 28, 8, 4, '#4a6fd8'), rect(30, 66, 44, 22, 4, '#4a6fd8'), rect(46, 72, 12, 10, 2, '#ffffff')]
    out += P('M80 92H118C118 108 110 118 99 118C88 118 80 108 80 92Z', ('#f6f2ea', '#d4ccbc'), 2.5, '#e2dccf')
    out += [ellipse(99, 92, 19, 5, '#cfe0ef'), shine(34, 60, 4, 16, 10, .55)]
    return out


def bottle_cork():
    parts = [circle(64, 4, 8, '#ffffff', .8), circle(52, 0, 6, '#ffffff', .8), circle(76, 0, 6, '#ffffff', .8)]
    parts += P('M54 0H74V8H54Z', ('#d8a060', '#a8703a'), 2)
    parts += P('M54 22H74V40C90 50 92 62 92 72V118C92 122 88 124 84 124H44C40 124 36 122 36 118V72C36 62 38 50 54 40Z', ('#3a8a3a', '#226a24'), 3.5)
    parts += [rect(52, 18, 24, 18, 4, '#ffcf3a'), rect(36, 80, 56, 26, 0, '#fff4d6'), rect(46, 88, 36, 8, 4, '#e8403c'),
              shine(44, 64, 3.5, 14, 0, .45)]
    out = [rot(parts, 30, 64, 80)]
    for x, y, r in ((96, 10, 7), (110, 26, 5), (88, 26, 4), (118, 8, 3)):
        out.append(circle(x, y, r, '#ffffff'))
    out += [sparkle(30, 16, 9, '#ffcf3a'), sparkle(112, 52, 6, '#ffcf3a')]
    return out


def wine_glass():
    out = [rect(60, 72, 8, 40, 4, '#b8dcf4'), ellipse(64, 114, 28, 8, '#9fcbea'), ellipse(64, 112, 26, 6, '#cfeaff')]
    out += glass_body('M26 10H102C104 50 90 78 64 78C38 78 24 50 26 10Z', 'M27 34H101C100 58 86 76 64 76C42 76 28 58 27 34Z', ('#b8203a', '#7a1024'))
    out += [ellipse(64, 34, 37, 6, '#d8304a'), shine(40, 32, 4, 16, 10, .7)]
    return out


def cocktail():
    out = [rect(60, 64, 8, 46, 4, '#b8dcf4'), ellipse(64, 114, 30, 8, '#9fcbea'), ellipse(64, 112, 28, 6, '#cfeaff')]
    out += glass_body('M8 14H120L64 70Z', 'M18 22H110L64 66Z', ('#6ad0d8', '#3aa8b4'))
    out += [line(40, 6, 84, 44, 3.5, '#c98a4b')] + C(70, 32, 9, ('#7f9c2c', '#5a7418'), 2) + [circle(72, 32, 3, '#e8403c')]
    out.append(shine(30, 22, 10, 3, 0, .6))
    return out


def tropical():
    out = [line(70, 20, 96, 6, 5, '#ff7aa6')]
    out += glass_body('M24 30H104L92 116C91 120 88 122 84 122H44C40 122 37 120 36 116Z',
                      'M28 46H100L90 114C89 118 86 120 83 120H45C42 120 39 118 38 114Z', ('#ff9a2e', '#e0701a'))
    out += [path('M38 100H90L89 114C88 118 86 120 83 120H45C42 120 40 118 39 114Z', '#ff5a4a'), shine(38, 70, 4, 18, 4, .6)]
    out += [path('M60 30A30 30 0 0 1 120 30Z', '#5cc24a'), path('M60 30A30 30 0 0 1 75 4L90 30Z', '#8ad050'),
            path('M90 30L105 4A30 30 0 0 1 120 30Z', '#8ad050'), line(90, 30, 76, 72, 3.5, '#c98a4b')]
    out += [circle(24, 34, 17, '#3e9a35'), circle(24, 34, 14, '#ffe04a'), rect(10, 32, 28, 4, 2, '#3e9a35', .5)]
    return out


def beer_mug(rotate=0, cx=64, cy=64, s=1):
    parts = [band(96, 74, 18, 11, 270, 450, '#cfeaff')]
    parts += glass_body('M20 30H96V108C96 116 90 122 82 122H34C26 122 20 116 20 108Z',
                        'M24 46H92V107C92 113 88 118 82 118H34C28 118 24 113 24 107Z', ('#ffbe2a', '#e08a12'))
    for x in (40, 58, 76):
        parts.append(rect(x - 3, 54, 6, 58, 3, '#ffe08a', .55))
    parts += [path('M16 38C10 26 22 14 34 20C40 8 62 8 66 18C74 8 96 12 96 26C104 30 102 46 92 46C88 52 78 50 76 46C70 54 58 54 54 46C46 52 34 52 30 46C22 50 14 46 16 38Z',
                   '#ffffff'), circle(28, 54, 4, '#ffffff'), shine(30, 76, 3.5, 18, 0, .5)]
    return g(parts, f'translate({cx} {cy}) rotate({rotate}) scale({s}) translate(-64 -64)')


def clinking_beers():
    return [beer_mug(-18, 42, 70, .72), g([beer_mug(18, 0, 0, 1)], 'translate(86 70) scale(-.72 .72)'),
            sparkle(64, 12, 9, '#ffcf3a'), sparkle(44, 18, 5, '#ffcf3a'), sparkle(84, 18, 5, '#ffcf3a')]


def flute(cx, cy, a):
    parts = [rect(-3, 20, 6, 30, 3, '#b8dcf4'), ellipse(0, 52, 16, 5, '#9fcbea')]
    parts += glass_body('M-16 -50H16C18 -10 12 20 0 22C-12 20 -18 -10 -16 -50Z', 'M-15 -34H15C16 -6 10 18 0 20C-10 18 -16 -6 -15 -34Z', ('#ffd86a', '#e8b02a'))
    for x, y in ((-4, 8), (5, -6), (-6, -18), (3, -26)):
        parts.append(circle(x, y, 2, '#ffffff', .8))
    parts.append(shine(-8, -20, 2.5, 12, 0, .7))
    return g(parts, f'translate({cx} {cy}) rotate({a})')


def clinking_glasses():
    return [flute(40, 70, -20), flute(88, 70, 20), sparkle(64, 12, 10, '#ffcf3a'), sparkle(42, 14, 5, '#ffcf3a'), sparkle(86, 14, 5, '#ffcf3a')]


def tumbler():
    out = glass_body('M18 30H110L102 112C101 118 96 122 90 122H38C32 122 27 118 26 112Z',
                     'M21 66H107L101 112C100 117 96 120 90 120H38C32 120 28 117 27 112Z', ('#e08a2a', '#b05a12'))
    out += R(34, 52, 28, 28, 5, ('#e6f6ff', '#9fcbea'), 2, rotate=(-15, 48, 66)) + R(64, 58, 26, 26, 5, ('#e6f6ff', '#9fcbea'), 2, rotate=(12, 77, 71))
    out.append(ellipse(64, 66, 43, 5, '#f2a84a', .7))
    out.append(shine(32, 80, 4, 20, 4, .6))
    return out


def pouring_liquid():
    out = [path('M94 46C88 60 86 80 88 120H78C78 82 80 60 88 44Z', '#4fb3f0')]
    parts = glass_body('M24 24H92L86 104C85 110 80 114 74 114H42C36 114 31 110 30 104Z',
                       'M26 50H90L85 103C84 108 80 111 74 111H42C36 111 32 108 31 103Z', ('#4fb3f0', '#2c8fd6'))
    parts.append(shine(38, 64, 3.5, 16, 4, .6))
    out = [rot(parts, 50, 60, 64)] + out
    out += P('M60 120C60 112 80 108 96 110C112 112 118 118 112 122C100 126 66 126 60 120Z', BLUE, 2)
    return out


def cup_with_straw():
    out = [line(70, 30, 96, 2, 7, '#e8403c'), line(70, 30, 74, 22, 7, '#e8403c')]
    out += P('M26 36H102L92 118C91 121 88 122 85 122H43C40 122 37 121 36 118Z', ('#ff5a6a', '#c8303e'), 3.5)
    out += R(18, 26, 92, 14, 7, ('#f2f4f8', '#c8d0dc'), 2)
    out += [rect(32, 62, 64, 26, 6, '#ffffff', .9), path(rounded_polygon(star_points(64, 75, 10, 4.5), 2), '#ffcf3a'),
            shine(36, 58, 3.5, 16, 6, .5)]
    return out


def bubble_tea():
    out = [rect(64, 4, 12, 50, 5, '#ff7aa6', rotate=(15, 70, 30))]
    out += glass_body('M26 32H102L92 118C91 121 88 122 85 122H43C40 122 37 121 36 118Z',
                      'M28 48H100L91 117C90 119 88 120 85 120H43C40 120 38 119 37 117Z', ('#e8c08a', '#c8965a'))
    for x, y in ((44, 108), (58, 112), (72, 112), (86, 108), (50, 98), (66, 100), (80, 98), (42, 92)):
        out += [circle(x, y, 6, '#3a1e12'), circle(x - 2, y - 2, 1.6, WHITE, .5)]
    out += [ellipse(64, 32, 40, 9, '#c8d0dc'), ellipse(64, 30, 40, 9, '#eef2f7'), shine(38, 62, 3.5, 14, 6, .6)]
    return out


def beverage_box():
    out = [line(80, 28, 84, 4, 6, '#a3aebd'), line(78, 26, 82, 2, 5, '#f2f4f8')]
    out += P('M30 30L50 18H98V108L80 120H30Z', ('#ffb52e', '#e08a12'), 3)
    out += [path('M30 30L50 18H98L80 30Z', '#ffcf6a'), path('M80 30L98 18V108L80 120Z', '#e08a12'), rect(30, 30, 50, 90, 0, '#ff9a2e')]
    out += C(55, 78, 15, ('#5cc24a', '#3e8f33'), 2) + [circle(55, 78, 10, '#b8e070')] + leaf(58, 62, 14, 5, -50, LEAF, False)
    out.append(shine(38, 50, 3, 12, 0, .5))
    return out


def mate():
    out = [line(70, 50, 96, 4, 6, '#d4dbe5'), rect(92, 2, 10, 8, 3, '#a3aebd', rotate=(-60, 97, 6))]
    out += P('M28 54C24 42 34 36 64 36C94 36 104 42 100 54C114 70 114 100 96 114C84 124 44 124 32 114C14 100 14 70 28 54Z', ('#8a5a30', '#62381c'), 4)
    out += [ellipse(64, 44, 34, 8, '#5cc24a'), rect(24, 46, 80, 10, 5, '#d8b07a'), rect(20, 80, 88, 6, 3, '#d8b07a', .7),
            shine(34, 74, 6, 14, 15, .4)]
    return out


def ice():
    out = []
    for x, y, s, a in ((34, 54, 40, -12), (64, 40, 44, 8)):
        out += R(x, y, s, s, 10, ('#bfe6ff', '#7cc0ec'), 4, rotate=(a, x + s / 2, y + s / 2))
        out += [rect(x + 6, y + 6, s * .4, s * .18, 4, WHITE, .7, rotate=(a, x + s / 2, y + s / 2))]
    out += [sparkle(104, 28, 8, '#ffffff'), sparkle(22, 40, 5, '#4fb3f0')]
    return out


# ---------------------------------------------------------------- dishware

def fork(x, y, a, s=1, color=STEEL):
    parts = [rect(-4, 0, 8, 54, 4, color[1]), rect(-5, -4, 10, 54, 5, color[0])]
    parts += [path('M-11 -40V-14C-11 -6 -6 -2 0 -2C6 -2 11 -6 11 -14V-40H8V-18H4V-40H1V-18H-1V-40H-4V-18H-8V-40Z', color[0])]
    return g(parts, f'translate({x} {y}) rotate({a}) scale({s})')


def knife(x, y, a, s=1, blade=STEEL, handle=STEEL):
    parts = [rect(-5, 0, 10, 54, 5, handle[0]), rect(-1, 4, 5, 46, 2.5, handle[1], .5)]
    parts += [path('M-5 0V-44C-5 -50 0 -54 4 -50C6 -40 6 -20 5 0Z', blade[0]), path('M2 -2C3 -20 3 -40 1 -50C5 -46 6 -30 5 -2Z', blade[1])]
    return g(parts, f'translate({x} {y}) rotate({a}) scale({s})')


def spoon_shape(x, y, a, s=1):
    parts = [rect(-4, -6, 8, 60, 4, '#a3aebd'), rect(-5, -8, 9, 60, 4.5, '#d4dbe5'),
             ellipse(1.5, -26, 13, 20, '#a3aebd'), ellipse(0, -28, 13, 20, '#d4dbe5'), ellipse(-4, -34, 3.5, 8, WHITE, .7, 10)]
    return g(parts, f'translate({x} {y}) rotate({a}) scale({s})')


def stick(ax, ay, bx, by, wa, wb, c):
    """a tapered stick from A (wide end) to B (tip), round ends"""
    L = math.hypot(bx - ax, by - ay); ux, uy = (bx - ax) / L, (by - ay) / L; nx, ny = -uy, ux
    ra, rb = wa / 2, wb / 2
    p = lambda x, y, r, s: (x + nx * r * s, y + ny * r * s)
    a1, a2, b1, b2 = p(ax, ay, ra, 1), p(ax, ay, ra, -1), p(bx, by, rb, 1), p(bx, by, rb, -1)
    f = lambda q: f'{q[0]:.2f} {q[1]:.2f}'
    return path(f'M{f(a1)}L{f(b1)}A{rb} {rb} 0 0 0 {f(b2)}L{f(a2)}A{ra} {ra} 0 0 0 {f(a1)}Z', c)


def chopsticks():
    out = []
    for (ax, ay, bx, by) in ((96, 10, 20, 104), (116, 26, 30, 114)):
        L = math.hypot(bx - ax, by - ay); ux, uy = (bx - ax) / L, (by - ay) / L
        at = lambda t: (ax + ux * L * t, ay + uy * L * t)
        w = lambda t: 11 - 7 * t
        out += [stick(ax + 1.5, ay + 1.5, bx + 1.5, by + 1.5, 11, 4, '#a86c34'), stick(ax, ay, bx, by, 11, 4, '#d69a58')]
        # lacquered handle with a gold ring, the wood grain light on the tapered part
        h = at(.34); out += [stick(ax, ay, *h, 11, w(.34), '#c22f3f')]
        r0, r1 = at(.34), at(.39); out += [stick(*r0, *r1, w(.34) + .6, w(.39) + .6, '#ffc83a')]
        s0, s1 = at(.45), at(.9); out += [line(s0[0] - uy * 1.6, s0[1] + ux * 1.6, s1[0] - uy * .6, s1[1] + ux * .6, 1.6, '#f2c48a')]
        out += [line(ax + 4 * ux - uy * 2, ay + 4 * uy + ux * 2, h[0] - 4 * ux - uy * 2, h[1] - 4 * uy + ux * 2, 2, '#ff6b6b', )]
    return out

def plate_set():
    out = [fork(14, 64, 0, .95), knife(114, 64, 0, .95)]
    out += [circle(67, 67, 42, '#c8d0dc'), circle(64, 64, 42, '#f6f8fb'), circle(64, 64, 32, '#e3e8ef'), circle(64, 64, 30, '#f6f8fb'),
            shine(46, 40, 10, 4, -35, .6)]
    return out


def kitchen_knife():
    parts = R(-7, 0, 14, 50, 7, ('#3a3f4b', '#22262f'), 2.5)
    parts += [circle(0, 14, 2.5, '#d4dbe5'), circle(0, 34, 2.5, '#d4dbe5'), rect(-9, -6, 18, 8, 3, '#a3aebd')]
    parts += P('M-9 -6V-70C-9 -78 2 -84 9 -70C12 -50 13 -26 9 -6Z', STEEL, 2.5)
    parts += [path('M3 -8C5 -30 5 -56 2 -74C8 -66 11 -40 9 -8Z', '#a3aebd'), shine(-3, -50, 2, 14, 0, .7)]
    return [g(parts, 'translate(70 72) rotate(45)')]


def jar():
    out = R(30, 10, 68, 16, 6, ('#c8a050', '#9a7228'), 3)
    out += glass_body('M34 26H94C104 34 106 44 106 56V108C106 116 100 122 92 122H36C28 122 22 116 22 108V56C22 44 24 34 34 26Z')
    out += [rect(34, 22, 60, 6, 3, '#9fcbea'), shine(34, 60, 4, 22, 0, .7), shine(92, 96, 2.5, 10, 0, .5)]
    return out


def amphora():
    clay = ('#d8763a', '#a8501e')
    out = [band(32, 40, 16, 7, 120, 300, clay[1]), band(96, 40, 16, 7, 240, 420, clay[1])]
    out += P('M48 8H80V20C80 28 108 40 108 70C108 98 86 116 72 122H56C42 116 20 98 20 70C20 40 48 28 48 20Z', clay, 4)
    out += [rect(44, 4, 40, 8, 4, '#a8501e'), rect(24, 58, 80, 6, 3, '#3a2418'), rect(26, 84, 76, 6, 3, '#3a2418')]
    for x in (36, 52, 68, 84):
        out.append(path(f'M{x} 70L{x + 8} 70L{x + 4} 78Z', '#3a2418'))
    out.append(shine(36, 48, 5, 12, 25, .4))
    return out


def drawings():
    return {
        '1f366': soft_ice_cream(), '1f367': shaved_ice(), '1f368': ice_cream(), '1f369': doughnut(), '1f36a': cookie(),
        '1f382': birthday_cake(), '1f370': shortcake(), '1f9c1': cupcake(), '1f967': pie(), '1f36b': chocolate_bar(),
        '1f36c': candy(), '1f36d': lollipop(), '1f36e': custard(), '1f36f': honey_pot(),
        '1f37c': baby_bottle(), '1f95b': glass_of_milk(), '2615': hot_beverage(), '1fad6': teapot(), '1f375': teacup(),
        '1f376': sake(), '1f37e': bottle_cork(), '1f377': wine_glass(), '1f378': cocktail(), '1f379': tropical(),
        '1f37a': [beer_mug()], '1f37b': clinking_beers(), '1f942': clinking_glasses(), '1f943': tumbler(),
        '1fad7': pouring_liquid(), '1f964': cup_with_straw(), '1f9cb': bubble_tea(), '1f9c3': beverage_box(), '1f9c9': mate(),
        '1f9ca': ice(),
        '1f962': chopsticks(), '1f37d': plate_set(), '1f374': [fork(46, 66, -30), knife(82, 66, 30)],
        '1f944': [spoon_shape(64, 70, 40)], '1f52a': kitchen_knife(), '1fad9': jar(),
        '1f3fa': amphora(),
    }
