"""SavEmojis Color — objects: lock, tool."""

import math

from _objects_kit import *  # noqa: F401,F403

BRONZE = ('#c48a3a', '#8f5e1c')


# ---------------------------------------------------------------- lock

def lock_body(x=22, y=56, w=84, h=64, open_=False):
    cx = x + w / 2
    if open_:
        out = sband(cx + 20, y - 24, 22, 12, 180, 360, METAL) + sline([(cx + 42, y - 24), (cx + 42, y + 4)], 12, METAL) + \
            sline([(cx - 2, y - 24), (cx - 2, y - 14)], 12, METAL)
    else:
        out = sband(cx, y - 2, 26, 12, 180, 360, METAL) + sline([(cx - 26, y - 2), (cx - 26, y + 6)], 12, METAL) + \
            sline([(cx + 26, y - 2), (cx + 26, y + 6)], 12, METAL)
    out += sr(x, y, w, h, 12, GOLD) + [rect(x, y, w, 10, 5, '#ffe07a')]
    out += [circle(cx, y + h * .44, 8, '#7a4a0a'), path(f'M{cx - 4} {y + h * .48}H{cx + 4}L{cx + 6} {y + h * .78}H{cx - 6}Z', '#7a4a0a'),
            shine(x + 12, y + 20, 4, 10, 0, .45)]
    return out


def locked():
    return lock_body()


def unlocked():
    return lock_body(open_=True)


def key_shape(c=GOLD):
    out = sr(58, 40, 12, 84, 5, c) + sr(70, 92, 16, 9, 3, c) + sr(70, 108, 12, 9, 3, c)
    out += [band(66, 26, 18, 13, 0, 359.9, c[1])]
    out += [band(64, 24, 18, 13, 0, 359.9, c[0]), band(64, 24, 18, 4, 200, 260, WHITE, .5)]
    return out


def key():
    return tilted(45, key_shape)


def lock_with(extra):
    return [g(lock_body(), 'translate(-6 -2) scale(.9)')] + extra


def locked_key():
    return lock_with([g(tilted(45, key_shape), 'translate(56 50) scale(.62)')])


def locked_pen():
    def pen():
        out = sp('M52 80H76L72 100Q64 124 64 124Q64 124 56 100Z', GOLD) + [rect(63, 96, 2, 26, 1, '#9a5c08')]
        out += sr(50, 4, 28, 78, 12, ('#3d6fd6', '#1c3a80')) + [rect(48, 64, 32, 10, 3, GOLD[0]), rect(70, 8, 4, 40, 2, GOLD[0])]
        return out
    return lock_with([g(tilted(-140, pen), 'translate(58 44) scale(.62)')])


def old_key():
    def b():
        c = BRONZE
        out = sr(59, 44, 10, 80, 5, c) + sr(69, 98, 18, 8, 2, c) + sr(69, 110, 12, 8, 2, c) + sr(52, 44, 24, 8, 4, c)
        for dx, dy in ((-12, 22), (12, 22), (0, 8)):
            out += [band(64 + dx + 1.5, 24 + dy - 10 + 1.5, 10, 7, 0, 359.9, c[1]), band(64 + dx, 24 + dy - 10, 10, 7, 0, 359.9, c[0])]
        out += [circle(64, 28, 5, c[0])]
        return out
    return tilted(45, b)


# ---------------------------------------------------------------- tool

def net():
    out = sline([(74, 74), (116, 118)], 10, WOOD)
    out += [circle(48, 48, 34, '#ffffff', .45)]
    for k in range(-24, 25, 12):
        h = math.sqrt(34 ** 2 - k ** 2)
        out += [seg(48 + k, 48 - h, 48 + k, 48 + h, 2, '#6f7a8a'), seg(48 - h, 48 + k, 48 + h, 48 + k, 2, '#6f7a8a')]
    out += [band(50, 50, 34, 7, 0, 359.9, ORANGE[1]), band(48, 48, 34, 7, 0, 359.9, ORANGE[0]), shine(28, 30, 6, 3, -40, .5)]
    return out


def hammer_body():
    out = sr(58, 36, 13, 88, 6, WOOD) + [rect(58, 100, 13, 24, 6, '#7a4a1e')]
    out += sp('M28 18Q28 10 36 10H72L100 18Q106 20 102 26L78 40H36Q28 40 28 32Z', STEEL) + [rect(28, 10, 14, 30, 5, '#cfd7e2'),
                                                                                        rect(46, 14, 26, 5, 2.5, WHITE, .4)]
    return out


def hammer():
    return tilted(-40, hammer_body)


def axe_body():
    out = sr(60, 8, 11, 116, 5.5, WOOD)
    out += sp('M64 16H44Q18 18 10 42Q18 66 44 66H64Z', STEEL) + [path('M18 42Q20 26 34 21Q26 32 26 42Q26 54 34 62Q20 58 18 42Z', '#e8edf3')]
    return out


def axe():
    return tilted(-30, axe_body)


def pick_body():
    out = sr(58, 22, 12, 102, 6, WOOD)
    out += sp('M6 46Q64 2 122 46Q64 30 6 46Z', STEEL) + sr(54, 16, 20, 24, 5, DARK)
    out += [path('M16 40Q64 12 112 40Q64 22 16 40Z', '#cfd7e2', .6)]
    return out


def pick():
    return tilted(-35, pick_body)


def hammer_and_pick():
    return [g(tilted(35, pick_body), 'translate(64 64) scale(.92) translate(-64 -64)'),
            g(tilted(-40, hammer_body), 'translate(64 64) scale(.92) translate(-64 -64)')]


def wrench_body(c=STEEL):
    out = sr(56, 42, 16, 68, 8, c)
    out += sp('M38 10L52 24V34H76V24L90 10Q100 30 86 48L74 58H54L42 48Q28 30 38 10Z', c)
    out += sc(64, 110, 14, c) + [circle(64, 110, 6, c[1]), rect(60, 46, 4, 56, 2, WHITE, .35)]
    return out


def wrench():
    return tilted(45, wrench_body)


def hammer_and_wrench():
    return [g(tilted(40, wrench_body), 'translate(64 64) scale(.92) translate(-64 -64)'),
            g(tilted(-40, hammer_body), 'translate(64 64) scale(.92) translate(-64 -64)')]


def sword_body(blade_len=88, grip=RED):
    top = 96 - blade_len
    out = sp(f'M55 96V{top + 14}L64 {top}L73 {top + 14}V96Z', METAL) + [path(f'M64 {top}L73 {top + 14}V96H64Z', '#9aa5b4')]
    out += sr(38, 90, 52, 11, 5.5, GOLD) + sr(58, 100, 12, 20, 4, grip) + sc(64, 121, 7, GOLD, .6)
    return out


def dagger():
    return tilted(45, lambda: sword_body(76, ('#7b55e0', '#5a3cb0')))


def crossed_swords():
    return [g(tilted(-45, sword_body), 'translate(64 64) scale(.95) translate(-64 -64)'),
            g(tilted(45, sword_body), 'translate(64 64) scale(.95) translate(-64 -64)')]


def bomb():
    out = sc(58, 74, 46, BLACK) + sr(64, 20, 26, 20, 5, DARK, .6)
    out += [band(96, 26, 14, 4, 180, 300, '#c98a4b')]
    out += [star(100, 12, 14, 5, '#ff9a2e', 8, 1.5), star(100, 12, 8, 3, '#ffd84d', 8, 1)]
    out += [ellipse(38, 54, 12, 7, WHITE, .4, -40), circle(28, 70, 3.5, WHITE, .3)]
    return out


def boomerang():
    d = 'M12 34Q14 18 30 18L64 62L102 24Q116 20 120 34L68 106Q64 112 58 106Z'
    out = sp(d, ('#e2984a', '#b46a28')) + [seg(28, 30, 58, 72, 5, '#f2445f'), seg(104, 34, 72, 72, 5, '#f2445f'),
                                          seg(36, 40, 56, 66, 3, '#ffd84d'), seg(98, 42, 76, 66, 3, '#ffd84d'),
                                          shine(28, 26, 5, 3, 45, .5)]
    return out


def bow_arrow():
    def b():
        out = [rect(63, 10, 2, 108, 1, '#f4ead8')]
        out += sband(-20, 64, 98, 9, -38, 38, WOOD) + [rect(68, 58, 8, 14, 3, '#7a3a1a')]
        return out
    out = tilted(-45, b)
    out += sline([(16, 112), (104, 24)], 5, STEEL) + [poly([(116, 12), (94, 22), (106, 34)], 2, '#6f7a8a'),
                                                      poly([(24, 104), (8, 104), (14, 98), (24, 88), (24, 96)], 1, '#f2445f'),
                                                      poly([(24, 104), (24, 120), (30, 114), (40, 104), (32, 104)], 1, '#f2445f')]
    return out


def shield():
    d = 'M64 6Q86 18 112 16V58Q112 100 64 122Q16 100 16 58V16Q42 18 64 6Z'
    out = sp(d, BLUE) + [path('M64 6Q86 18 112 16V58Q112 100 64 122Z', '#2c8fd6')]
    out += [path('M64 18Q80 26 100 26V58Q100 90 64 108Q28 90 28 58V26Q48 26 64 18Z', '#ffffff', .25)]
    out += [star(64, 62, 22, 10, '#ffd84d'), shine(34, 32, 6, 12, 20, .45)]
    return out


def saw():
    out = sp(f'M14 72Q14 66 20 64L92 42V90' + ''.join(f'L{92 - i * 6} {90 + (i * 6) * .2 + (6 if i % 2 else 0):.1f}' for i in range(14)) + 'L14 108Z', METAL)
    out += [path('M20 70L92 50V58L20 78Z', '#e8edf3')]
    out += sp('M86 36Q86 30 92 30H114Q122 30 122 38V90Q122 98 114 98H92Q86 98 86 92Z', ('#e9493f', '#b8302a'))
    out += [rect(98, 46, 12, 36, 6, '#fff8ec'), circle(92, 48, 3, '#cfd7e2'), circle(92, 80, 3, '#cfd7e2')]
    return out


def screwdriver():
    def b():
        out = sr(60, 4, 8, 70, 3, METAL) + [path('M58 4H70L68 0H60Z', '#6f7a8a')]
        out += sr(50, 70, 28, 54, 12, ('#ffc83a', '#e0961c')) + sr(54, 66, 20, 10, 4, ('#e9493f', '#b8302a'))
        out += [rect(56, 80, 4, 36, 2, '#e0961c'), rect(68, 80, 4, 36, 2, '#e0961c'), rect(53, 78, 4, 30, 2, WHITE, .4)]
        return out
    return tilted(45, b)


def hexagon(cx, cy, r):
    return [polar(cx, cy, r, a) for a in range(0, 360, 60)]


def nut_and_bolt():
    def bolt():
        out = sr(54, 34, 20, 84, 4, STEEL)
        for y in range(44, 116, 8):
            out.append(seg(54, y + 4, 74, y, 3, '#6f7a8a'))
        out += spoly([(38, 16), (90, 16), (90, 36), (38, 36)], 4, METAL) + [rect(42, 18, 30, 4, 2, WHITE, .5)]
        return out
    out = tilted(-30, bolt)
    out += spoly(hexagon(88, 92, 26), 4, METAL) + [circle(88, 92, 11, STEEL[1]), circle(88, 92, 7, '#4a5260'),
                                                  shine(78, 80, 6, 3, -30, .6)]
    return out


def gear_points(cx, cy, r_out, r_in, n):
    pts = []
    step = 360 / n
    for i in range(n):
        a = i * step
        pts += [polar(cx, cy, r_in, a - step * .32), polar(cx, cy, r_out, a - step * .18), polar(cx, cy, r_out, a + step * .18),
                polar(cx, cy, r_in, a + step * .32)]
    return pts


def gear():
    out = spoly(gear_points(64, 64, 56, 42, 9), 3, STEEL) + [circle(64, 64, 32, '#b5bfcc'), circle(64, 64, 16, '#4a5260'),
                                                           band(64, 64, 32, 4, 200, 260, WHITE, .5)]
    return out


def clamp():
    c = ('#3d6fd6', '#2a50a8')
    out = sp('M30 14H94Q102 14 102 22V36H42V92H102V106Q102 114 94 114H30Q22 114 22 106V22Q22 14 30 14Z', c)
    out += sr(82, 30, 10, 76, 3, STEEL) + sr(72, 76, 30, 12, 4, METAL) + sr(68, 104, 38, 10, 5, DARK)
    for y in range(40, 74, 7):
        out.append(rect(82, y, 10, 2.5, 1, '#6f7a8a'))
    out.append(shine(30, 30, 3, 10, 0, .4))
    return out


def balance_scale():
    out = sr(60, 18, 8, 88, 4, GOLD) + sr(34, 104, 60, 14, 6, GOLD)
    out += sr(10, 26, 108, 8, 4, GOLD) + sc(64, 22, 8, GOLD)
    for x in (22, 106):
        out += line([(x, 32), (x - 16, 76)], 2.5, '#c97d10') + line([(x, 32), (x + 16, 76)], 2.5, '#c97d10')
        out += sp(f'M{x - 22} 76H{x + 22}Q{x + 20} 94 {x} 94Q{x - 20} 94 {x - 22} 76Z', GOLD)
    out.append(shine(62, 40, 1.5, 10, 0, .5))
    return out


def white_cane():
    def b():
        out = sband(76, 22, 14, 10, 180, 360, WHITEISH)
        out += sr(57, 22, 10, 94, 5, WHITEISH) + [rect(57, 84, 10, 32, 5, RED[0]), rect(57, 84, 10, 6, 0, RED[1])]
        return out
    return tilted(-20, b)


def stadium(cx, cy, L, r, t, fill, angle=0):
    parts = [seg(cx - L / 2, cy - r, cx + L / 2, cy - r, t, fill), seg(cx - L / 2, cy + r, cx + L / 2, cy + r, t, fill),
             band(cx - L / 2, cy, r, t, 90, 270, fill), band(cx + L / 2, cy, r, t, -90, 90, fill)]
    return [g(parts, f'rotate({num(angle)} {num(cx)} {num(cy)})')]


def link():
    out = stadium(46, 66, 40, 18, 12, NAVY[1], -45) + stadium(42, 62, 40, 18, 12, BLUE[0], -45)
    out += stadium(86, 66, 40, 18, 12, NAVY[1], -45) + stadium(82, 62, 40, 18, 12, BLUE[0], -45)
    out += [seg(50, 52, 58, 44, 12, BLUE[0])]
    return out


def chain_links(pts, c, k=1.0):
    out = []
    for i, (x, y) in enumerate(pts):
        if i % 2 == 0:
            out += stadium(x + 2.5, y + 2.5, 18 * k, 12 * k, 8 * k, c[1], -45) + stadium(x, y, 18 * k, 12 * k, 8 * k, c[0], -45)
        else:
            out += [seg(x - 14 * k + 2.5, y + 14 * k + 2.5, x + 14 * k + 2.5, y - 14 * k + 2.5, 11 * k, c[1]),
                    seg(x - 14 * k, y + 14 * k, x + 14 * k, y - 14 * k, 11 * k, c[0])]
    return out


def chains():
    pts = [(28 + i * 18, 100 - i * 18) for i in range(5)]
    return chain_links(pts, STEEL) + [shine(30, 90, 4, 2, -45, .5)]


def broken_chain():
    out = chain_links([(26, 102), (44, 84)], STEEL) + chain_links([(84, 44), (102, 26)], STEEL)
    out += [star(64, 64, 26, 11, '#ff9a2e', 8, 2), star(64, 64, 14, 6, '#ffd84d', 8, 1.5)]
    
    return out


def hook():
    out = sband(52, 82, 26, 12, 0, 200, STEEL) + sline([(78, 82), (78, 30)], 12, STEEL)
    out += [poly([(22, 76), (34, 62), (40, 82)], 2, STEEL[0])]
    out += [band(80, 22, 11, 8, 0, 359.9, STEEL[1]), band(78, 20, 11, 8, 0, 359.9, METAL[0]), seg(76, 40, 76, 80, 3, WHITE, .4)]
    return out


def toolbox():
    out = sband(64, 40, 20, 9, 180, 360, DARK) + [rect(40, 36, 9, 10, 2, DARK[0]), rect(79, 36, 9, 10, 2, DARK[0])]
    out += sp('M14 50H114L120 64H8Z', RED) + sr(8, 62, 112, 56, 8, RED)
    out += [rect(8, 62, 112, 8, 4, '#c72a43'), rect(54, 70, 20, 14, 3, METAL[0]), rect(60, 76, 8, 4, 2, STEEL[1]),
            shine(20, 82, 4, 12, 0, .35)]
    return out


def magnet():
    def b():
        out = sband(64, 56, 30, 22, 180, 360, RED) + sr(23, 54, 22, 34, 0, RED) + sr(83, 54, 22, 34, 0, RED)
        out += sr(23, 86, 22, 22, 4, METAL) + sr(83, 86, 22, 22, 4, METAL) + [band(64, 56, 30, 6, 200, 250, WHITE, .4)]
        return out
    return tilted(-30, b)


def ladder():
    c = ('#e2a868', '#b97a3c')
    out = sline([(34, 122), (44, 6)], 9, c) + sline([(94, 122), (84, 6)], 9, c)
    for i in range(6):
        y = 18 + i * 19
        dx = (122 - y) / 116 * 10
        out += sr(34 + dx - 2, y, 64 - 2 * dx + 4, 8, 3, c)
    return out


def shovel():
    def b():
        out = sr(59, 14, 10, 74, 5, WOOD) + sband(64, 14, 10, 7, 180, 360, DARK) + [rect(50, 12, 28, 7, 3.5, DARK[0])]
        out += sr(56, 80, 16, 14, 4, STEEL)
        out += sp('M40 92H88V106Q88 122 64 126Q40 122 40 106Z', STEEL) + [path('M44 96H60V112Q52 116 46 110Z', '#cfd7e2')]
        return out
    return tilted(-35, b)


DRAW = {
    '1f512': locked, '1f513': unlocked, '1f50f': locked_pen, '1f510': locked_key, '1f511': key, '1f5dd': old_key,
    '1fa8d': net, '1f528': hammer, '1fa93': axe, '26cf': pick, '2692': hammer_and_pick, '1f6e0': hammer_and_wrench,
    '1f5e1': dagger, '2694': crossed_swords, '1f4a3': bomb, '1fa83': boomerang, '1f3f9': bow_arrow, '1f6e1': shield,
    '1fa9a': saw, '1f527': wrench, '1fa9b': screwdriver, '1f529': nut_and_bolt, '2699': gear, '1f5dc': clamp,
    '2696': balance_scale, '1f9af': white_cane, '1f517': link, '26d3-200d-1f4a5': broken_chain, '26d3': chains,
    '1fa9d': hook, '1f9f0': toolbox, '1f9f2': magnet, '1fa9c': ladder, '1fa8f': shovel,
}
