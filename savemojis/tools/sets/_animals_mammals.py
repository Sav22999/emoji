"""SavEmojis Color — full-body mammals. Four-legged animals face left: the body from the side, often with the face
turned to us."""

from sets._animals_kit import *  # noqa: F401,F403
from sets._animals_faces import solid, whiskers, monkey_face


def inside_stripes(cx, cy, rx, ry, xs, color, w=3.4, depth=.6, angle=0):
    """Stripes that hang from the top of an ellipse body and stay inside it (no clipping in our SVG subset)."""
    out = []
    for x in xs:
        k = 1 - ((x - cx) / rx) ** 2
        if k <= 0:
            continue
        h = ry * math.sqrt(k) * .94
        out.append(ellipse(x, cy - h + h * depth, w, h * depth, color, rotate=angle))
    return out


# ---------------------------------------------------------------- primates

def monkey():
    B, S, skin = '#a8693a', '#82491f', '#f6cf9f'
    out = [band(98, 86, 18, 7, -200, 70, S)]
    out += solid(lambda c: [ellipse(64, 92, 26, 24, c), rect(36, 100, 18, 18, 9, c), rect(74, 100, 18, 18, 9, c),
                            seg(44, 80, 30, 104, 11, c), seg(84, 80, 98, 104, 11, c)], B, S)
    out += [ellipse(64, 96, 15, 15, skin), ellipse(45, 116, 10, 5, skin), ellipse(83, 116, 10, 5, skin)]
    out += [g(monkey_face(), 'translate(26 0) scale(.6)')]
    return out


def gorilla():
    B, S, F, C = '#45414d', '#2b2831', '#867880', '#5c5763'
    out = solid(lambda c: [path('M30 60C30 40 46 34 64 34C82 34 98 40 98 60L102 96C102 108 92 114 64 114C36 114 26 108 26 96Z', c),
                           seg(30, 58, 16, 106, 18, c), seg(98, 58, 112, 106, 18, c), circle(64, 32, 22, c)], B, S)
    out += [ellipse(64, 76, 22, 20, C), ellipse(16, 112, 11, 6, F), ellipse(112, 112, 11, 6, F)]
    out += [path('M48 28C48 20 56 18 64 22C72 18 80 20 80 28C84 36 80 50 64 50C48 50 44 36 48 28Z', F),
            rect(46, 24, 36, 6, 3, '#2b2831')]
    out += eye(56, 33, 3.5, 4.5) + eye(72, 33, 3.5, 4.5)
    out += [ellipse(60, 42, 2.4, 1.8, INK), ellipse(68, 42, 2.4, 1.8, INK), band(64, 44, 5, 2.6, 40, 140, INK)]
    out += [gloss(46, 52, 9, 5, -30, .3)]
    return out


def orangutan():
    B, S, F, P = '#d2602a', '#a8441a', '#e8a97f', '#c9845a'
    out = solid(lambda c: [ellipse(64, 86, 30, 28, c), seg(40, 72, 14, 116, 13, c), seg(88, 72, 114, 116, 13, c),
                           circle(64, 40, 24, c), rect(40, 104, 18, 14, 7, c), rect(70, 104, 18, 14, 7, c)], B, S)
    for x, y in ((40, 26), (46, 16), (56, 12), (72, 12), (82, 16), (88, 26)):
        out.append(circle(x, y, 7, B))
    out += [ellipse(64, 46, 30, 16, P), ellipse(64, 44, 15, 17, F), ellipse(64, 90, 16, 16, '#e57a3e')]
    out += eye(58, 40, 3.5, 4.5) + eye(70, 40, 3.5, 4.5)
    out += [ellipse(61, 49, 1.8, 1.4, INK), ellipse(67, 49, 1.8, 1.4, INK), band(64, 52, 6, 2.6, 40, 140, INK)]
    out += [ellipse(14, 116, 8, 4.5, F), ellipse(114, 116, 8, 4.5, F), gloss(48, 28, 7, 4, -30, .45)]
    return out


# ---------------------------------------------------------------- dogs and cats

EAR_D = 'M40 22C52 20 56 32 54 46C52 56 44 58 42 50C40 40 38 30 40 22Z'


def dog(base='#e9ac62', shade='#c7853b', ear='#8f5428', gear=()):
    out = [rect(54, 70, 11, 42, 5.5, shade), rect(100, 68, 11, 44, 5.5, shade)]
    out += solid(lambda c: [ellipse(74, 66, 36, 19, c), rect(26, 36, 28, 38, 13, c), circle(34, 38, 19, c),
                            ellipse(20, 48, 15, 10, c), rect(40, 68, 12, 44, 6, c), rect(88, 66, 12, 46, 6, c),
                            seg(104, 58, 116, 34, 9, c)], base, shade)
    out += [ellipse(74, 76, 24, 7, WHITE, .25)]
    out += list(gear)
    out += [path(EAR_D, ear)] + eye(30, 33, 4.5, 6) + nose(9, 44, 5.5, 4.5)
    out += [band(17, 50, 7, 3, 50, 120, INK), gloss(28, 24, 6, 3.5, -30, .5), gloss(64, 54, 12, 4.5, -12, .45)]
    return out


def guide_dog():
    strap = '#3d4656'
    gear = [rect(41, 46, 10, 34, 5, strap), rect(44, 56, 46, 8, 4, strap, rotate=(-4, 44, 60)),
            seg(50, 48, 62, 18, 5.5, strap), seg(62, 18, 82, 18, 5.5, strap), seg(82, 18, 80, 50, 5.5, strap),
            rect(46, 52, 8, 8, 2, '#ffd23f')]
    return dog('#f1c674', '#d29d44', '#c9883a', gear)


def service_dog():
    vest = 'M46 48C58 42 88 42 100 50L98 78C86 82 60 82 48 78Z'
    gear = [path(vest, '#e8463c'), rect(48, 58, 50, 7, 3.5, WHITE, .9), rect(40, 50, 10, 30, 5, '#b8302a')]
    return dog('#c98b55', '#a66b37', '#6e3f1e', gear)


def poodle():
    B, S = '#f4e2e9', '#d2b4c2'
    out = [rect(56, 70, 7, 36, 3.5, S), rect(96, 70, 7, 36, 3.5, S), circle(60, 108, 7, S), circle(100, 108, 7, S)]
    out += solid(lambda c: [ellipse(78, 66, 28, 13, c), circle(48, 62, 18, c), circle(108, 50, 11, c),
                            rect(44, 70, 7, 36, 3.5, c), rect(86, 70, 7, 36, 3.5, c), circle(48, 108, 7.5, c), circle(90, 108, 7.5, c),
                            seg(100, 60, 106, 52, 5, c), rect(34, 32, 14, 30, 7, c), circle(36, 24, 15, c),
                            ellipse(18, 36, 11, 7, c), circle(46, 40, 11, c)], B, S)
    out += [circle(46, 42, 9, '#ead9e2'), ellipse(46, 46, 7, 9, '#ead9e2')]
    out += eye(30, 26, 3.8, 5) + nose(8, 35, 4.5, 3.8) + [rect(40, 40, 14, 5, 2.5, '#ff6f9a')]
    out += [gloss(30, 14, 6, 3.5, -30, .5), gloss(70, 58, 9, 3.5, -10, .5)]
    return out


def cat(base='#f7a54a', shade='#d97e22', eye_color=None, stripes='#d9741e', nose_c='#f0697e', ear_in='#ff9aa8'):
    out = [rect(56, 74, 9, 38, 4.5, shade), rect(98, 74, 9, 38, 4.5, shade)]
    out += [band(112, 46, 12, 7, -150, 90, shade)]
    out += solid(lambda c: [ellipse(76, 72, 32, 16, c), rect(44, 74, 10, 38, 5, c), rect(88, 74, 10, 38, 5, c),
                            seg(104, 68, 112, 58, 7, c), band(112, 46, 12, 7, -150, 90, c), circle(34, 54, 19, c),
                            path(rounded_polygon([(16, 50), (18, 26), (34, 38)], 4), c),
                            path(rounded_polygon([(34, 38), (50, 26), (52, 50)], 4), c)], base, shade)
    out += [path(rounded_polygon([(21, 42), (22, 32), (29, 38)], 2), ear_in), path(rounded_polygon([(39, 38), (46, 32), (47, 42)], 2), ear_in)]
    if stripes:
        out += inside_stripes(76, 72, 32, 16, (66, 78, 90), stripes, 3)
    if eye_color:
        for x in (27, 42):
            out += [ellipse(x, 53, 4.2, 5.2, eye_color), ellipse(x, 53, 1.6, 4, INK), circle(x + 1.6, 51, 1.2, WHITE, .95)]
    else:
        out += eye(27, 53, 3.8, 5) + eye(42, 53, 3.8, 5)
    out += [ellipse(34.5, 61, 3, 2.2, nose_c)] + wsmile(34.5, 64, 3, 2.2, INK if not eye_color else '#9a92a8')
    out += [gloss(26, 42, 6, 3, -30, .45), gloss(70, 62, 10, 3.5, -10, .4)]
    return out


def big_cat(base, shade, marks, tail_tip=None):
    out = [rect(54, 72, 12, 40, 6, shade), rect(98, 70, 12, 42, 6, shade)]
    out += solid(lambda c: [ellipse(74, 68, 40, 20, c), rect(40, 72, 13, 40, 6.5, c), rect(88, 70, 13, 42, 6.5, c),
                            band(110, 78, 11, 7, -90, 70, c), circle(30, 54, 22, c), circle(16, 36, 8, c), circle(42, 34, 8, c)],
                    base, shade)
    out += marks
    out += [circle(16, 36, 4, '#3a2a20'), circle(42, 34, 4, '#3a2a20'), ellipse(24, 66, 9, 7, '#fff4e4'), ellipse(36, 66, 9, 7, '#fff4e4')]
    out += eye(22, 52, 3.8, 5) + eye(38, 52, 3.8, 5) + nose(30, 60, 4.5, 3.5)
    if tail_tip:
        out += [circle(*polar(110, 78, 11, 70), 4.8, tail_tip)]
    out += [gloss(66, 56, 12, 4, -10, .4), gloss(22, 40, 5, 3, -30, .45)]
    return out


def tiger():
    K = '#2f2420'
    marks = inside_stripes(74, 68, 40, 20, (52, 64, 76, 88, 100), K, 3.6, .55)
    marks += [rect(40, 90, 13, 4, 2, K), rect(88, 92, 13, 4, 2, K), path('M26 34H34L31 44H29Z', K)]
    return big_cat('#f68a28', '#d26812', marks, K)


def leopard():
    K = '#6e3f1c'
    marks = []
    for x, y in ((50, 58), (62, 68), (74, 56), (86, 66), (98, 56), (106, 70), (56, 78), (80, 78), (94, 80), (46, 96), (94, 98),
                 (18, 46), (40, 44)):
        marks += [circle(x, y, 3.6, K)]
    return big_cat('#f4c55a', '#d89f34', marks, K)


# ---------------------------------------------------------------- horses

def horse(base='#b8763e', shade='#935626', mane='#4e2e1a', stripes=None, legmarks=None):
    out = [rect(52, 70, 9, 44, 4.5, shade), rect(98, 68, 9, 46, 4.5, shade)]
    out += solid(lambda c: [ellipse(76, 62, 34, 18, c), path('M40 66L24 30C22 20 38 14 46 22L62 50Z', c),
                            ellipse(20, 38, 18, 10, c, rotate=50), rect(44, 68, 10, 46, 5, c), rect(90, 66, 10, 48, 5, c),
                            path(rounded_polygon([(30, 22), (36, 6), (42, 22)], 3), c)], base, shade)
    out += hooves((44, 90), 114, 10, '#3a2a20') + hooves((52, 98), 114, 9, '#2a1c14')
    out += [path('M106 54C118 56 124 72 120 98C116 86 110 76 104 66Z', mane),
            path('M40 18C50 18 58 30 64 46L56 52C50 40 44 30 36 24Z', mane)]
    if stripes:
        out += stripes
    out += eye(26, 30, 3.6, 4.6) + [ellipse(10, 50, 2.4, 3, '#3a2a20', rotate=50)]
    out += [gloss(68, 52, 12, 4, -12, .45)]
    return out


def zebra():
    K = '#2c2b33'
    st = inside_stripes(76, 62, 34, 18, (54, 64, 74, 84, 94, 104), K, 3, .6)
    st += [rect(44, 84, 10, 4, 2, K), rect(44, 96, 10, 4, 2, K), rect(90, 84, 10, 4, 2, K), rect(90, 96, 10, 4, 2, K)]
    st += [rect(30, 34, 6, 22, 3, K, rotate=(-28, 33, 45)), rect(40, 40, 6, 20, 3, K, rotate=(-28, 43, 50)), rect(18, 34, 10, 4, 2, K, rotate=(40, 23, 36))]
    return horse('#fafafc', '#d4d4dc', K, st)


def unicorn():
    W, WS = '#fbf7fb', '#ddd0e6'
    head = ('M114 124C114 96 106 70 92 50C82 36 70 28 58 28C46 28 38 34 32 44L14 70C10 80 14 90 24 90C32 90 38 86 44 82'
            'C52 78 58 80 62 88C68 100 70 112 70 124Z')
    out = [path(rounded_polygon([(62, 34), (72, 8), (82, 38)], 4), WS)]
    out += sp(head, W, WS)
    out += [path(rounded_polygon([(66, 32), (72, 16), (77, 36)], 2), '#f6b6cf')]
    out += sp('M50 32L34 2L60 28Z', '#f6c04f', '#d9962a')
    out += [rect(40, 12, 12, 3, 1.5, '#d9962a', rotate=(25, 46, 13)), rect(45, 21, 12, 3, 1.5, '#d9962a', rotate=(25, 51, 22))]
    mane = ['#ff7aa8', '#ffb547', '#ffe066', '#6fd6a8', '#59b8f0', '#a07cf0']
    for (x, y), c in zip(((80, 28), (94, 40), (103, 55), (108, 71), (111, 87), (112, 104)), mane):
        out.append(circle(x, y, 11.5, c))
    out += eye(50, 50, 4.4, 5.8) + [ellipse(20, 78, 3, 2.2, '#9a7f9a'), band(28, 82, 7, 2.6, 60, 130, '#9a7f9a')]
    out += [gloss(46, 38, 8, 4, -25, .55), ellipse(40, 66, 7, 4.5, '#ff9ab8', .4)]
    return out


# ---------------------------------------------------------------- deer, cattle

def deer():
    B, S, A = '#c98a4e', '#a56a34', '#7a4b26'
    out = [rect(56, 70, 8, 44, 4, S), rect(98, 68, 8, 46, 4, S)]
    out += solid(lambda c: [ellipse(76, 64, 32, 16, c), path('M42 66L30 40C28 32 40 28 46 34L58 54Z', c),
                            ellipse(28, 40, 15, 10, c, rotate=30), rect(46, 68, 8, 46, 4, c), rect(90, 66, 8, 48, 4, c),
                            ellipse(40, 28, 7, 4, c, rotate=-30)], B, S)
    out += [ellipse(108, 56, 6, 4, WHITE), ellipse(76, 74, 22, 5, '#f2dcc0')]
    for x, y in ((64, 56), (76, 52), (88, 56), (100, 58), (70, 64), (84, 62)):
        out.append(circle(x, y, 2.6, '#fff4e4'))
    for p in ((34, 26, 30, 4), (32, 14, 22, 8), (32, 14, 40, 6), (40, 24, 46, 6), (44, 14, 50, 12)):
        out.append(seg(*p, 4.5, A))
    out += eye(28, 36, 3.5, 4.5) + nose(15, 46, 3.5, 3)
    out += [gloss(68, 54, 10, 3.5, -10, .45)]
    return out


def bison():
    B, S, F, H = '#7d5234', '#5e3b22', '#4a2d1a', '#e8dcc4'
    out = [rect(56, 80, 11, 32, 5.5, S), rect(100, 76, 11, 36, 5.5, S)]
    out += solid(lambda c: [ellipse(82, 70, 32, 18, c), rect(44, 80, 12, 32, 6, c), rect(90, 76, 12, 36, 6, c),
                            seg(112, 64, 118, 92, 3.5, c)], B, S)
    out += solid(lambda c: [circle(50, 58, 30, c), ellipse(24, 76, 18, 20, c), ellipse(30, 96, 10, 10, c)], F, '#33200f')
    for x, y in ((30, 40), (42, 30), (56, 28), (70, 34)):
        out.append(circle(x, y, 9, F))
    out += [path('M10 66C4 60 6 50 12 48C12 54 14 58 18 60Z', H), path('M34 64C40 58 40 50 36 46C34 52 32 56 28 58Z', H)]
    out += eye(18, 72, 3.5, 4.5) + eye(32, 72, 3.5, 4.5) + [ellipse(20, 88, 2.2, 1.8, '#1f140c'), ellipse(28, 88, 2.2, 1.8, '#1f140c')]
    out += [ellipse(118, 94, 4, 6, F), gloss(40, 40, 10, 5, -30, .3), gloss(84, 60, 10, 3.5, -10, .35)]
    return out


def bovine(base, shade, horns, head=None, muzzle='#e8c49a', patches=(), udder=None, tail='#4a3a30'):
    head = head or (base, shade)
    out = [rect(56, 76, 11, 36, 5.5, shade), rect(98, 76, 11, 36, 5.5, shade)]
    out += solid(lambda c: [rect(36, 46, 80, 40, 20, c), rect(42, 76, 12, 36, 6, c), rect(86, 76, 12, 36, 6, c),
                            seg(114, 56, 118, 90, 3.5, c)], base, shade)
    out += list(patches)
    if udder:
        out += [ellipse(80, 88, 9, 7, udder), rect(74, 90, 3, 7, 1.5, udder), rect(83, 90, 3, 7, 1.5, udder)]
    out += hooves((42, 86), 112, 12, '#3a2a20')
    out += [ellipse(118, 92, 4, 6, tail)]
    out += list(horns)
    out += [ellipse(14, 48, 10, 5, head[1], rotate=20), ellipse(52, 48, 10, 5, head[1], rotate=-20)]
    out += solid(lambda c: [rect(14, 34, 38, 50, 18, c)], *head)
    out += [rect(14, 66, 38, 22, 11, muzzle), ellipse(25, 77, 3.5, 4, '#5a3a2a'), ellipse(41, 77, 3.5, 4, '#5a3a2a')]
    out += eye(24, 52, 3.8, 5) + eye(42, 52, 3.8, 5)
    out += [gloss(24, 40, 6, 3, -30, .45), gloss(64, 54, 12, 4, -10, .4)]
    return out


def ox():
    H = ('#f3dfb4', '#cdb27c')
    horns = sp('M22 40C12 38 4 28 4 14C10 22 16 28 26 30Z', *H) + sp('M44 40C54 38 62 28 62 14C56 22 50 28 40 30Z', *H)
    return bovine('#a86a3a', '#84492a', horns, muzzle='#d8a57a')


def water_buffalo():
    H = ('#c9c1b6', '#9e958a')
    horns = sp('M22 36C8 40 -2 30 6 16C8 24 14 28 22 28Z', *H) + sp('M44 36C58 40 68 30 60 16C58 24 52 28 44 28Z', *H)
    return bovine('#5f5a66', '#45414b', horns, muzzle='#8a8492', tail='#2e2b33')


def cow():
    K = '#3a3236'
    patches = [ellipse(64, 58, 12, 9, K), ellipse(98, 66, 10, 12, K), ellipse(84, 52, 7, 5, K)]
    horns = sp('M22 38C16 34 14 28 16 22C20 26 22 30 26 32Z', '#f3dfb4', '#cdb27c') + sp('M44 38C50 34 52 28 50 22C46 26 44 30 40 32Z', '#f3dfb4', '#cdb27c')
    out = bovine('#fbf8f4', '#d8cfc6', horns, muzzle='#f6a8b4', patches=patches, udder='#f6a8b4', tail=K)
    out += [ellipse(40, 42, 8, 6, K)]
    return out


# ---------------------------------------------------------------- pigs, sheep, goats

def pig(base='#f9aebd', shade='#e2829a', snout='#f28aa1', dark='#b8506a', boar=False):
    out = [rect(50, 82, 11, 28, 5.5, shade), rect(94, 82, 11, 28, 5.5, shade)]
    if not boar:
        out += [band(116, 58, 7, 4, -200, 60, shade)]
    out += solid(lambda c: [ellipse(70, 68, 44, 28, c), rect(40, 84, 12, 26, 6, c), rect(84, 84, 12, 26, 6, c)], base, shade)
    if boar:
        for i in range(6):
            x = 50 + i * 10
            out.append(path(f'M{x - 7} 46L{x} 30L{x + 7} 46Z', '#4e3322'))
        out += [seg(112, 62, 120, 74, 3.5, base), ellipse(121, 76, 3, 5, '#4e3322')]
        out += hooves((40, 84), 110, 12, '#3a2a20')
    out += se(24, 68, 9, 13, snout, dark) + [ellipse(22, 64, 2.2, 3.2, dark), ellipse(22, 73, 2.2, 3.2, dark)]
    if boar:
        out += [path('M30 78C26 86 22 90 16 90C20 84 24 80 26 76Z', '#fbf6ea')]
    out += [path(rounded_polygon([(42, 44), (48, 28), (58, 46)], 4), dark if boar else snout)]
    out += eye(38, 58, 4, 5.5)
    if not boar:
        out += [band(116, 58, 7, 4, -200, 60, base), ellipse(42, 74, 6, 4, '#ff6f8f', .4)]
    out += [gloss(60, 50, 14, 5, -15, .45)]
    return out


def wool(cx, cy, base, shade):
    pts = [(cx - 30, cy - 4), (cx - 18, cy - 14), (cx, cy - 18), (cx + 18, cy - 14), (cx + 30, cy - 4), (cx + 28, cy + 12),
           (cx + 12, cy + 18), (cx - 8, cy + 18), (cx - 24, cy + 12)]
    return solid(lambda c: [ellipse(cx, cy, 34, 20, c)] + [circle(x, y, 12, c) for x, y in pts], base, shade)


def sheep(ram):
    W, WS, F, L = '#f6efe1', '#d8cbb2', '#5c4a40', '#3e312a'
    out = [rect(58, 80, 8, 32, 4, L), rect(98, 80, 8, 32, 4, L), rect(48, 80, 8, 32, 4, F), rect(88, 80, 8, 32, 4, F)]
    out += wool(76, 62, W, WS)
    out += [ellipse(18, 52, 10, 5, F, rotate=-25)] if not ram else []
    out += solid(lambda c: [ellipse(30, 58, 15, 20, c, rotate=25)], F, L)
    out += [circle(36, 40, 9, W), circle(44, 44, 7, W)]
    if ram:
        out += [band(44, 56, 11, 7, -230, 100, '#caa36a'), circle(44, 56, 5, '#a8834a'), circle(42.5, 54.5, 1.6, WHITE, .5)]
    else:
        out += [ellipse(46, 52, 10, 5, F, rotate=25), ellipse(46, 52, 6, 2.5, '#e8a2a2', rotate=25)]
    out += eye(28, 54, 3.5, 4.5) + [ellipse(20, 72, 2.2, 1.6, '#2a1f19')]
    out += [gloss(62, 50, 10, 4, -15, .5)]
    return out


def goat():
    B, S, H = '#efe9e2', '#cdc3b8', '#8f7f6a'
    out = [rect(56, 70, 8, 42, 4, S), rect(98, 68, 8, 44, 4, S)]
    out += [band(52, 40, 18, 5.5, 180, 260, H)]
    out += solid(lambda c: [ellipse(76, 62, 32, 17, c), path('M42 64L30 40C28 32 40 28 46 34L58 54Z', c),
                            ellipse(26, 44, 15, 11, c, rotate=40), rect(46, 66, 8, 46, 4, c), rect(90, 64, 8, 48, 4, c),
                            seg(106, 54, 112, 44, 6, c)], B, S)
    out += [path('M18 56C18 66 20 74 24 78C28 72 28 64 26 56Z', '#cfc4b6'), ellipse(42, 36, 9, 4.5, S, rotate=-30)]
    out += hooves((46, 90), 112, 8, '#4a3d33')
    out += eye(28, 40, 3.5, 4.5) + [ellipse(14, 50, 2.2, 1.6, '#4a3d33')]
    out += [gloss(68, 52, 10, 3.5, -10, .45)]
    return out


# ---------------------------------------------------------------- camels, llama, giraffe

def camel(humps):
    B, S = ('#d9a95f', '#b5843e') if humps == 1 else ('#c48d4f', '#9f6c33')
    if humps == 1:
        back = 'M44 70C44 40 60 24 78 26C96 28 108 46 110 70C110 82 100 86 78 86C56 86 44 82 44 70Z'
    else:
        back = 'M44 70C44 50 50 32 62 32C70 32 72 44 78 44C84 44 86 30 96 30C106 30 110 50 110 70C110 82 100 86 78 86C56 86 44 82 44 70Z'
    out = [rect(56, 78, 8, 36, 4, S), rect(98, 78, 8, 36, 4, S)]
    out += solid(lambda c: [path(back, c), path('M50 70C40 66 34 56 30 44C28 36 36 30 42 36C46 48 52 54 58 58Z', c),
                            ellipse(24, 40, 14, 9, c, rotate=10), ellipse(32, 30, 4, 6, c), rect(48, 78, 8, 36, 4, c),
                            rect(90, 78, 8, 36, 4, c), seg(110, 64, 116, 82, 3.5, c)], B, S)
    out += [ellipse(116, 84, 3, 5, '#7a5530')]
    out += eye(24, 36, 3.5, 4.5) + [ellipse(12, 42, 2.2, 1.6, '#5a3a20'), band(16, 44, 5, 2.4, 50, 120, '#5a3a20')]
    out += [gloss(72, 40 if humps == 1 else 42, 9, 4, -25, .45)]
    return out


def llama():
    B, S = '#f1e2c4', '#d3bd93'
    out = [rect(56, 80, 9, 34, 4.5, S), rect(98, 78, 9, 36, 4.5, S)]
    out += solid(lambda c: [ellipse(78, 72, 32, 18, c), rect(30, 26, 22, 56, 11, c), ellipse(30, 30, 18, 12, c),
                            rect(46, 80, 9, 34, 4.5, c), rect(88, 78, 9, 36, 4.5, c), circle(110, 64, 8, c),
                            ellipse(34, 10, 4.5, 10, c, rotate=-10), ellipse(46, 10, 4.5, 10, c, rotate=10)], B, S)
    out += [path('M52 56C66 50 88 50 98 58L96 80C84 84 64 84 54 80Z', '#ff7aa8'), rect(54, 62, 42, 5, 2.5, '#ffd23f'),
            rect(54, 72, 42, 5, 2.5, '#59b8f0')]
    out += [ellipse(34, 12, 2, 6, '#e8a2a2', rotate=-10), ellipse(46, 12, 2, 6, '#e8a2a2', rotate=10)]
    out += eye(32, 28, 3.5, 4.5) + [ellipse(16, 34, 2.2, 1.6, '#6a5236'), band(20, 36, 4, 2.2, 50, 120, '#6a5236')]
    out += [gloss(36, 20, 5, 3, -30, .5)]
    return out


def giraffe():
    B, S, K = '#f5c048', '#d99a26', '#b8642a'
    out = [rect(66, 80, 7, 34, 3.5, S), rect(102, 78, 7, 36, 3.5, S)]
    out += solid(lambda c: [ellipse(86, 72, 26, 15, c), path('M64 72L34 28C30 20 40 14 46 20L80 64Z', c),
                            ellipse(28, 26, 15, 9, c, rotate=30), rect(58, 80, 7, 34, 3.5, c), rect(94, 78, 7, 36, 3.5, c),
                            seg(110, 66, 116, 84, 3, c)], B, S)
    out += [path('M44 16C52 20 66 36 80 60L76 64C64 44 52 28 42 22Z', '#c97c2e')]
    for x, y, r in ((76, 66, 5), (90, 64, 5), (102, 70, 4.5), (84, 76, 4.5), (70, 76, 3.5), (46, 34, 3.5), (54, 46, 4), (64, 58, 4), (40, 26, 3)):
        out.append(path(rounded_polygon([(x - r, y - r * .6), (x, y - r), (x + r, y - r * .4), (x + r * .7, y + r), (x - r * .8, y + r * .8)], 1.5), K))
    for x in (34, 42):
        out += [rect(x - 2, 8, 4, 12, 2, '#a85a24'), circle(x, 8, 3.5, '#7a3e18')]
    out += eye(30, 22, 3.2, 4.2) + [ellipse(16, 32, 2.2, 1.6, '#7a4a20')]
    out += [ellipse(116, 86, 2.5, 4.5, '#7a3e18'), gloss(80, 62, 8, 3, -10, .45)]
    return out


# ---------------------------------------------------------------- big grey ones

def elephant(B='#a3acbe', S='#7f899d', ear='#8e97ab', tusk=None, hair=False):
    out = [rect(58, 82, 15, 30, 7, S), rect(100, 80, 15, 32, 7, S)]
    out += solid(lambda c: [ellipse(80, 66, 38, 26, c), rect(44, 82, 16, 30, 8, c), rect(86, 80, 16, 32, 8, c),
                            circle(36, 50, 24, c), path('M20 52C8 64 10 86 18 98C22 104 30 102 28 96C22 86 22 72 30 62Z', c),
                            seg(116, 58, 120, 80, 3.5, c)], B, S)
    if hair:
        for x in range(50, 116, 10):
            out.append(path(f'M{x - 6} 84Q{x} 100 {x + 6} 84Z', B))
        for x, y in ((28, 28), (40, 24), (52, 30)):
            out.append(circle(x, y, 7, B))
    out += [path('M44 36C66 30 72 54 66 70C62 78 50 78 46 70C42 62 44 50 44 36Z', ear)]
    if tusk:
        out += [path(tusk, '#fbf3e0')]
    out += eye(30, 46, 3.8, 5) + [ellipse(122, 82, 3, 5, '#5c6578')]
    out += [gloss(26, 36, 7, 4, -30, .45), gloss(84, 50, 12, 4, -10, .4)]
    return out


def mammoth():
    tusk = 'M36 64C28 80 26 98 38 108C48 114 58 110 62 102C52 104 42 102 38 92C34 84 36 74 42 66Z'
    return elephant('#8e5c36', '#6c4224', '#7a4a28', tusk, True)


def rhino():
    B, S = '#a7a3ad', '#85808c'
    out = [rect(56, 82, 14, 30, 7, S), rect(98, 80, 14, 32, 7, S)]
    out += solid(lambda c: [ellipse(78, 66, 38, 24, c), rect(44, 82, 15, 30, 7.5, c), rect(86, 80, 15, 32, 7.5, c),
                            path('M48 50C34 48 20 56 12 70C8 78 12 86 22 86C36 86 48 82 56 76Z', c),
                            seg(114, 58, 120, 78, 3.5, c), ellipse(46, 46, 5, 8, c, rotate=-20)], B, S)
    out += [path('M16 70C10 60 8 48 10 34C16 46 22 56 26 66Z', '#ede6d8'), path('M30 60C28 54 28 48 30 42C34 48 36 54 36 58Z', '#ede6d8')]
    out += eye(36, 64, 3.5, 4.5) + [ellipse(14, 78, 2.2, 1.6, '#4a4650')]
    out += [ellipse(120, 80, 2.5, 4.5, '#5d5964'), gloss(80, 50, 12, 4, -10, .45)]
    return out


def hippo():
    B, S, P = '#a495b6', '#7f6f94', '#e8a9b8'
    out = [rect(58, 86, 14, 24, 7, S), rect(100, 84, 14, 26, 7, S)]
    out += solid(lambda c: [ellipse(80, 70, 38, 26, c), rect(46, 86, 15, 24, 7.5, c), rect(88, 84, 15, 26, 7.5, c),
                            ellipse(40, 54, 24, 18, c), rect(6, 54, 40, 34, 16, c), circle(36, 36, 6, c), circle(52, 38, 6, c)], B, S)
    out += [circle(36, 36, 3, P), circle(52, 38, 3, P), ellipse(16, 58, 3, 2, '#5a4a6e'), ellipse(28, 58, 3, 2, '#5a4a6e')]
    out += [band(26, 66, 16, 3.6, 40, 140, '#5a4a6e'), ellipse(14, 72, 7, 4, '#ff8fa8', .45)]
    out += eye(40, 46, 3.8, 5)
    out += [gloss(32, 42, 7, 3.5, -30, .45), gloss(82, 54, 12, 4, -10, .4)]
    return out


# ---------------------------------------------------------------- small mammals

def mouse(rat=False):
    B, S = ('#b5b8c3', '#8f93a0') if not rat else ('#8f8378', '#6d6258')
    P = '#f7a9b6'
    tail = 'M100 84C112 90 122 82 120 70C118 62 110 62 112 70C114 76 108 80 100 76Z' if not rat else \
        'M100 84C116 94 126 80 122 64C120 56 112 58 114 66C118 78 110 86 100 76Z'
    out = [path(tail, P)]
    if rat:
        body = 'M10 70C14 56 30 46 52 46C82 46 106 58 106 76C106 86 96 90 80 90H30C18 90 10 82 10 70Z'
    else:
        body = 'M14 72C18 54 36 40 60 40C86 40 104 56 104 76C104 86 96 92 80 92H34C22 92 14 84 14 72Z'
    out += sp(body, B, S)
    ear = (44, 40, 14) if not rat else (42, 46, 9)
    out += sc(*ear, B, S) + [circle(ear[0], ear[1] + 1, ear[2] * .6, P)]
    out += [ellipse(40, 94, 8, 4, P), ellipse(78, 94, 8, 4, P)]
    out += eye(30 if not rat else 26, 62, 3.8, 5) + [circle(14 if not rat else 10, 70, 4, '#f0697e')]
    out += [seg(22, 74, 6, 72, 1.8, '#5a5e6c', .7), seg(22, 77, 8, 82, 1.8, '#5a5e6c', .7)]
    out += [gloss(56, 52, 12, 5, -15, .5)]
    return out


def rabbit():
    B, S, P = '#d6b08a', '#b38a62', '#f7a9b6'
    out = [ellipse(78, 46, 7, 22, S, rotate=40)]
    out += solid(lambda c: [ellipse(76, 80, 32, 26, c), circle(42, 60, 20, c), ellipse(72, 38, 8, 26, c, rotate=50),
                            ellipse(88, 104, 18, 8, c), ellipse(50, 106, 8, 6, c)], B, S)
    out += [ellipse(72, 38, 4, 18, P, rotate=50), circle(108, 74, 9, WHITE), ellipse(70, 92, 14, 12, '#f1dcc4')]
    out += eye(36, 56, 4, 5.5) + [ellipse(23, 64, 3, 2.4, '#f0697e')]
    out += [gloss(66, 66, 10, 5, -20, .45)]
    return out


def chipmunk():
    B, S, W, K = '#c97f40', '#a35f28', '#fbe9d2', '#4a2e1a'
    tail = 'M80 108C104 108 120 90 118 64C116 40 98 28 86 36C96 44 102 58 96 72C90 86 80 92 74 96Z'
    out = sp(tail, '#b06c32', '#8a4e20')
    out += solid(lambda c: [ellipse(64, 84, 22, 28, c), circle(56, 46, 20, c), circle(48, 28, 6, c), circle(66, 28, 6, c),
                            ellipse(56, 112, 14, 5, c)], B, S)
    out += [ellipse(58, 88, 12, 18, W), ellipse(44, 54, 10, 8, W)]
    out += [rect(68, 64, 4, 34, 2, K, rotate=(-10, 70, 81)), rect(76, 66, 3, 28, 1.5, W, rotate=(-10, 77, 80))]
    out += [ellipse(50, 66, 8, 6, '#a35f28'), rect(42, 70, 16, 5, 2.5, B)]
    out += [ellipse(48, 74, 7, 8, '#8a5a30'), path('M41 72C42 64 54 64 55 72Z', '#5a3a1e')]
    out += eye(52, 44, 4, 5.5) + [rect(40, 38, 22, 3.5, 1.75, K, rotate=(-10, 51, 40))] + [circle(38, 52, 3, INK)]
    out += [gloss(48, 34, 6, 3.5, -30, .5)]
    return out


def beaver():
    B, S, T = '#8a5832', '#6a3e1e', ('#4a3a3a', '#2f2424')
    out = solid(lambda c: [ellipse(96, 100, 22, 11, c, rotate=-20)], *T)
    for x in (88, 98, 108):
        out.append(rect(x - 1, 92, 2, 16, 1, '#6a5656', rotate=(-20, x, 100)))
    out += solid(lambda c: [ellipse(62, 82, 28, 32, c), circle(54, 40, 22, c), circle(38, 24, 6, c), circle(68, 22, 6, c),
                            ellipse(50, 114, 12, 5, c), ellipse(78, 114, 12, 5, c)], B, S)
    out += [ellipse(58, 86, 16, 22, '#b07a4c'), ellipse(50, 52, 13, 9, '#c89a6c')]
    out += [rect(44, 56, 5, 8, 1.5, '#ffb547'), rect(50, 56, 5, 8, 1.5, '#ffb547')]
    out += eye(44, 38, 3.8, 5) + eye(62, 38, 3.8, 5) + nose(49, 48, 4.5, 3.4)
    out += [ellipse(42, 74, 7, 5, '#6a3e1e'), ellipse(70, 74, 7, 5, '#6a3e1e')]
    out += [gloss(42, 28, 6, 3.5, -30, .45)]
    return out


def hedgehog():
    B, S, F = '#7a5a3e', '#5a3e26', '#f0d6b0'
    spikes = []
    for i in range(11):
        a = -170 + i * 16
        spikes += [polar(70, 74, 46, a), polar(70, 74, 34, a + 8)]
    d = 'M' + 'L'.join(f'{num(x)} {num(y)}' for x, y in spikes) + 'L116 92L40 92Z'
    out = sp(d, B, S)
    out += [path('M34 60C50 56 58 70 56 86C54 96 40 98 26 96C14 94 6 88 8 82C10 72 20 62 34 60Z', F)]
    out += [ellipse(40, 98, 7, 4, '#d8b88e'), ellipse(80, 96, 7, 4, '#5a3e26')]
    out += eye(30, 74, 3.8, 5) + nose(9, 82, 4, 3.4)
    out += [ellipse(38, 84, 5, 3.4, BLUSH, .4), gloss(52, 46, 10, 4, -30, .3)]
    return out


def bat():
    B, S, W = '#4a3c5e', '#2f2540', ('#6a55a0', '#4a3a7a')
    wing = 'M56 50C40 34 18 30 4 40C10 46 12 54 10 62C18 58 24 62 26 70C32 64 40 66 44 74C48 66 54 66 58 70Z'
    out = sp(wing, *W) + [g(sp(wing, *W), 'matrix(-1 0 0 1 128 0)')]
    out += [rect(20, 44, 3, 22, 1.5, '#3a2c5e', rotate=(30, 21, 55)), rect(36, 44, 3, 26, 1.5, '#3a2c5e', rotate=(10, 37, 57))]
    out += [g([rect(20, 44, 3, 22, 1.5, '#3a2c5e', rotate=(30, 21, 55)), rect(36, 44, 3, 26, 1.5, '#3a2c5e', rotate=(10, 37, 57))], 'matrix(-1 0 0 1 128 0)')]
    out += solid(lambda c: [ellipse(64, 70, 15, 22, c), circle(64, 46, 16, c),
                            path(rounded_polygon([(50, 44), (48, 22), (60, 34)], 3), c),
                            path(rounded_polygon([(78, 44), (80, 22), (68, 34)], 3), c)], B, S)
    out += eye(57, 46, 3.5, 4.5) + eye(71, 46, 3.5, 4.5)
    out += [path('M58 54L60 60L62 54Z', WHITE), path('M66 54L68 60L70 54Z', WHITE), ellipse(64, 74, 8, 12, '#5f4f78')]
    out += [gloss(56, 38, 5, 3, -30, .4), gloss(22, 40, 8, 3, -20, .3)]
    return out


def sloth():
    B, S, F, D = '#b39a7c', '#8f7558', '#efe0c8', '#5a4636'
    out = sr(2, 14, 124, 12, 6, '#8a5a32', '#6a4020') + [ellipse(24, 14, 10, 6, '#6cc04a'), ellipse(108, 12, 9, 5, '#6cc04a')]
    out += solid(lambda c: [seg(46, 70, 36, 22, 13, c), seg(82, 70, 92, 22, 13, c), ellipse(64, 84, 28, 26, c),
                            circle(64, 64, 22, c), seg(52, 100, 46, 114, 11, c), seg(76, 100, 82, 114, 11, c)], B, S)
    out += [ellipse(36, 22, 9, 6, '#d8c4a4'), ellipse(92, 22, 9, 6, '#d8c4a4')]
    out += [ellipse(64, 66, 18, 15, F), ellipse(55, 64, 7, 5, D, rotate=-20), ellipse(73, 64, 7, 5, D, rotate=20)]
    out += [circle(56, 64, 2.8, INK), circle(57, 63, 1, WHITE), circle(72, 64, 2.8, INK), circle(73, 63, 1, WHITE)]
    out += [ellipse(64, 71, 3.5, 2.6, INK), band(64, 72, 6, 2.4, 40, 140, INK)]
    out += [gloss(52, 52, 6, 3, -30, .45)]
    return out


def otter():
    B, S, F = '#8b5a34', '#6b4022', '#ecd2ae'
    out = [band(98, 104, 18, 8, -90, 80, S)]
    out += solid(lambda c: [ellipse(64, 80, 26, 34, c), circle(64, 40, 22, c), circle(46, 24, 6, c), circle(82, 24, 6, c),
                            ellipse(52, 114, 12, 5, c), ellipse(76, 114, 12, 5, c)], B, S)
    out += [ellipse(64, 86, 17, 24, '#b07a4c'), ellipse(64, 50, 15, 11, F)]
    out += eye(56, 38, 3.8, 5) + eye(72, 38, 3.8, 5) + nose(64, 46, 4.5, 3.2) + wsmile(64, 50, 3.5, 2.4)
    out += whiskers(50, '#5a3e26', 48, 30)
    out += [ellipse(56, 72, 7, 5, S), ellipse(72, 72, 7, 5, S), ellipse(64, 70, 7, 6, '#c9a46a')]
    out += [gloss(52, 28, 6, 3.5, -30, .45)]
    return out


def skunk():
    B, S, W = '#2f2d38', '#1c1b22', '#f6f6f8'
    tail = 'M90 84C112 82 124 62 120 40C116 18 96 10 82 18C96 22 104 34 100 48C96 60 86 66 78 72Z'
    out = sp(tail, B, S) + [path('M86 22C98 26 106 38 104 52C102 62 94 70 86 74C92 64 96 56 94 46C92 36 86 28 80 24Z', W)]
    out += [rect(46, 84, 9, 24, 4.5, S), rect(86, 84, 9, 24, 4.5, S)]
    out += solid(lambda c: [ellipse(66, 76, 34, 20, c), circle(30, 72, 18, c), ellipse(14, 80, 10, 7, c),
                            rect(36, 86, 10, 24, 5, c), rect(76, 86, 10, 24, 5, c), circle(34, 56, 6, c)], B, S)
    out += [path('M26 58C36 52 70 52 94 62C70 60 40 62 30 66Z', W), rect(24, 56, 6, 16, 3, W, rotate=(-20, 27, 64))]
    out += eye(24, 70, 3.6, 4.8) + [circle(6, 80, 3.5, '#f0697e')]
    out += [gloss(60, 64, 10, 3.5, -10, .3)]
    return out


def kangaroo():
    B, S, L = '#c98a50', '#a76a34', '#f0cfa4'
    out = [path('M70 96C88 100 108 106 124 116L120 120C100 116 84 112 68 108Z', S)]
    out += solid(lambda c: [path('M50 40C64 40 80 58 82 82C84 100 76 112 62 112C48 112 42 98 42 80C42 62 40 44 50 40Z', c),
                            circle(46, 30, 15, c), ellipse(26, 36, 12, 8, c), ellipse(52, 10, 5, 12, c, rotate=20),
                            path('M70 96C88 100 108 106 124 116L120 120C100 116 84 112 68 108Z', c),
                            ellipse(46, 116, 18, 5, c), seg(52, 60, 38, 70, 6, c), seg(40, 70, 34, 76, 5, c)], B, S)
    out += [ellipse(56, 84, 12, 18, L), band(56, 84, 10, 3, 20, 160, '#b8783e')]
    out += [ellipse(52, 12, 2.4, 7, '#e8a2a2', rotate=20)]
    out += eye(42, 28, 3.6, 4.8) + [ellipse(16, 36, 3, 2.4, INK)]
    out += [gloss(40, 20, 5, 3, -30, .45), gloss(56, 52, 6, 4, -20, .35)]
    return out


def badger():
    B, S, K, W = '#8e8f99', '#6c6d78', '#2e2d35', '#f8f8fa'
    out = [rect(56, 80, 12, 26, 6, K), rect(98, 78, 12, 28, 6, K)]
    out += solid(lambda c: [ellipse(76, 72, 40, 22, c), seg(112, 70, 122, 76, 7, c)], B, S)
    out += [rect(44, 80, 13, 28, 6.5, K), rect(86, 78, 13, 30, 6.5, K), ellipse(76, 88, 30, 6, K, .35)]
    out += solid(lambda c: [path('M48 52C34 50 16 60 8 74C6 80 12 84 20 84C34 84 46 80 54 74Z', c), circle(44, 52, 8, c)], W, '#c9cad2')
    out += [path('M48 54C36 54 24 62 16 72C24 68 36 64 50 64Z', K), circle(44, 52, 4, K)]
    out += eye(30, 66, 3.4, 4.4) + nose(10, 78, 4, 3.2)
    out += [gloss(76, 58, 12, 4, -10, .4)]
    return out


def paw_prints():
    P, PS = '#8a5530', '#6a3d1e'
    out = []
    for cx, cy, s in ((40, 84, .85), (88, 42, .85)):
        parts = lambda c: [ellipse(0, 10, 16, 13, c)] + [ellipse(x, y, 6.5, 8.5, c, rotate=r) for x, y, r in
                                                         ((-18, -8, -25), (-7, -18, -8), (7, -18, 8), (18, -8, 25))]
        out += [g(solid(parts, P, PS, 2, 2.5), f'translate({cx} {cy}) rotate(20) scale({s})')]
    out += [gloss(34, 84, 5, 3, -30, .4), gloss(82, 42, 5, 3, -30, .4)]
    return out


def mammals():
    return {
        '1f412': monkey(), '1f98d': gorilla(), '1f9a7': orangutan(), '1f415': dog(), '1f9ae': guide_dog(),
        '1f415-200d-1f9ba': service_dog(), '1f429': poodle(), '1f408': cat(),
        '1f408-200d-2b1b': cat('#36333e', '#1f1d24', '#ffd23f', None, '#9a92a8', '#6a6478'),
        '1f405': tiger(), '1f406': leopard(), '1f40e': horse(), '1f984': unicorn(), '1f993': zebra(), '1f98c': deer(),
        '1f9ac': bison(), '1f402': ox(), '1f403': water_buffalo(), '1f404': cow(), '1f416': pig(),
        '1f417': pig('#8a5c3c', '#6a4228', '#a87454', '#4e3322', True), '1f40f': sheep(True), '1f411': sheep(False),
        '1f410': goat(), '1f42a': camel(1), '1f42b': camel(2), '1f999': llama(), '1f992': giraffe(), '1f418': elephant(),
        '1f9a3': mammoth(), '1f98f': rhino(), '1f99b': hippo(), '1f401': mouse(), '1f400': mouse(True), '1f407': rabbit(),
        '1f43f': chipmunk(), '1f9ab': beaver(), '1f994': hedgehog(), '1f987': bat(), '1f9a5': sloth(), '1f9a6': otter(),
        '1f9a8': skunk(), '1f998': kangaroo(), '1f9a1': badger(), '1f43e': paw_prints(),
    }
