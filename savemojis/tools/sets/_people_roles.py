"""SavEmojis Color — people: persons, gestures, roles and fantasy (all drawn on the bust).

SINGLE maps a key (the emoji code point, or the role code after 🧑/👨/👩) to draw(tone, gender) -> elements;
gender is 'n', 'm', 'w' or None (the emoji's own default).
"""

import re

from kit import *  # noqa: F401,F403
from sets._people_engine import *  # noqa: F401,F403
from sets._people_hands import sleeve, arm_hand, open_hand, index_up, covering, wrist_at, hand_skin, palm_hand

SINGLE = {}


def reg(*keys):
    def deco(fn):
        for k in keys:
            SINGLE[k] = fn
        return fn
    return deco


def G(gender, default='n'):
    return gender or default


# ---------------------------------------------------------------- person

@reg('1f476')
def baby(tone, gender):
    return bust(tone, 'n', age='baby', cloth='sky', collar='round')


@reg('1f9d2')
def child(tone, gender):
    return bust(tone, 'n', age='child', cloth='green', collar='round')


@reg('1f466')
def boy(tone, gender):
    return bust(tone, 'm', age='child', cloth='blue', collar='round')


@reg('1f467')
def girl(tone, gender):
    return bust(tone, 'w', age='child', cloth='pink', collar='round')


SINGLE['1f468'] = lambda t, g: bust(t, 'm')
SINGLE['1f469'] = lambda t, g: bust(t, 'w')
SINGLE['1f9d1'] = lambda t, g: bust(t, 'n')


@reg('1f471')
def blond(tone, gender):
    return bust(tone, G(gender), color='blond')


@reg('1f9d4')
def bearded(tone, gender):
    gd = G(gender)
    return bust(tone, gd, beard=True, hair={'n': 'mid', 'm': 'short', 'w': 'long'}[gd])


HAIR_ROLE = {'1f9b0': ('red', None), '1f9b1': (None, 'curly'), '1f9b3': ('white', None), '1f9b2': (None, 'none')}


def hair_component(code):
    """The hair components alone (🦰 🦱 🦳 🦲)."""
    if code == '1f9b2':
        sk = ('#ffc83a', '#ef9a1c')
        return (sh(lambda c: [path('M14 104C14 50 36 18 64 18C92 18 114 50 114 104Z', c)], sk)
                + [gloss(44, 42, 16, 8, -35, .55), circle(30, 64, 4, WHITE, .4)])
    col = {'1f9b0': HAIRC['red'], '1f9b1': HAIRC['dark'], '1f9b3': HAIRC['white']}[code]
    if code == '1f9b1':
        parts = place(_curls(col), -3, -6, 1.05)
    else:
        parts = place(hair_parts('long', col)[0] + hair_parts('part', col)[1], -10, -6, 1.15)
    return parts + [gloss(42, 26, 12, 6, -35, .5)]


def _curls(col):
    return hair_parts('curlylong', col)[0] + hair_parts('curly', col)[1]


def hair_role(code):
    def draw(tone, gender):
        if gender is None:
            return hair_component(code)
        color, style = HAIR_ROLE[code]
        if style == 'curly' and gender == 'w':
            style = 'curlylong'
        return bust(tone, gender, color=color, hair=style)
    return draw


for _code in HAIR_ROLE:
    SINGLE[_code] = hair_role(_code)


@reg('1f9d3')
def older(tone, gender):
    return bust(tone, 'n', age='older', cloth='lilac', specs=True)


@reg('1f474')
def old_man(tone, gender):
    return bust(tone, 'm', age='older', cloth='brown', moustache=True, specs=True)


@reg('1f475')
def old_woman(tone, gender):
    return bust(tone, 'w', age='older', cloth='pink', specs=True)


# ---------------------------------------------------------------- gestures (bust + simple arms)

def gendered(fn):
    """Registers fn(tone, gender) for the person / man / woman forms (gender None -> 'n')."""
    return lambda tone, gender: fn(tone, gender or 'n')


def _cl(gender, cloth=None):
    return C(cloth or GENDER_CLOTH[gender])


@reg('1f64b')
@gendered
def raising_hand(tone, gd):
    cl = _cl(gd)
    return bust(tone, gd, face='grin', front=arm_hand([(102, 104), (114, 72), (110, 44)], cl, tone, open_hand(True), .34, 4))


@reg('1f646')
@gendered
def gesture_ok(tone, gd):
    """🙆 the arms make a ring over the head, the fingertips meeting on top."""
    cl = _cl(gd)
    h = covering()
    arms = (arm_hand([(26, 104), (12, 66), (20, 34), (38, 19)], cl, tone, h, .25, 70, True, 13)
            + arm_hand([(102, 104), (116, 66), (108, 34), (90, 19)], cl, tone, h, .25, -70, False, 13))
    return bust(tone, gd, face='grin', front=arms)


@reg('1f645')
@gendered
def gesture_no(tone, gd):
    """🙅 the forearms crossed in an X under the chin, the hands open, palms out."""
    cl = _cl(gd)
    h = palm_hand(a={'i': -4, 'm': 0, 'r': 4, 'l': 9}, thumb='side')
    arms = (arm_hand([(24, 128), (82, 96)], cl, tone, h, .27, 34, False)
            + arm_hand([(104, 128), (46, 96)], cl, tone, h, .27, -34, True))
    return bust(tone, gd, face='frown', front=arms)


@reg('1f937')
@gendered
def shrugging(tone, gd):
    """🤷 the elbows bent, both hands open beside the shoulders, palms up."""
    cl = _cl(gd)
    h = open_hand(True, 'wide')
    arms = (arm_hand([(28, 104), (14, 120), (18, 102)], cl, tone, h, .28, -66, True, 13, sy=.62)
            + arm_hand([(100, 104), (114, 120), (110, 102)], cl, tone, h, .28, 66, False, 13, sy=.62))
    return bust(tone, gd, face='shrug', front=arms)


@reg('1f926')
@gendered
def facepalm(tone, gd):
    """🤦 the palm over the eyes and forehead, fingers up to the left, the arm coming up from the right."""
    cl = _cl(gd)
    palm = arm_hand([(104, 132), (94, 102), (80, 84)], cl, tone, covering(), .42, -42)
    return bust(tone, gd, face='frown', front=palm)


@reg('1f647')
@gendered
def bowing(tone, gd):
    sk, cl = skin_of(tone), _cl(gd)
    hp = head(tone, gd, face='none', mid=eyes('closed', 70) + [ellipse(64, 80, 4, 2.4, INK)])
    h = covering()
    arms = (arm_hand([(28, 104), (36, 122)], cl, tone, h, .2, 150, True, 13)
            + arm_hand([(100, 104), (92, 122)], cl, tone, h, .2, -150, False, 13))
    return bust(tone, gd, head_parts=[g('translate(0 10)', hp)], front=arms)


@reg('1f481')
@gendered
def tipping_hand(tone, gd):
    """💁 a hand held palm up beside the shoulder, as if carrying a tray."""
    cl = _cl(gd)
    tray = arm_hand([(102, 104), (112, 118), (104, 94)], cl, tone, open_hand(False, 'wide'), .27, 56, True, 13, sy=.66)
    return bust(tone, gd, face='smile', front=tray)


@reg('1f64e')
@gendered
def pouting(tone, gd):
    return bust(tone, gd, face='pout')


@reg('1f64d')
@gendered
def frowning(tone, gd):
    return bust(tone, gd, face='frown')


@reg('1f9cf')
@gendered
def deaf(tone, gd):
    """🧏 the index finger points at the ear."""
    cl = _cl(gd)
    point = arm_hand([(102, 104), (118, 96), (114, 80)], cl, tone, index_up(), .3, -28, True, 13)
    return bust(tone, gd, face='neutral', front=point)


# ---------------------------------------------------------------- hats and props (head coordinates)

def mortarboard():
    k = ('#2f333d', '#1b1e25')
    return (sh(lambda c: [rect(40, 12, 48, 18, 5, c)], k) + sh(lambda c: [poly([(64, 0), (114, 13), (64, 26), (14, 13)], c, 3)], k)
            + [seg((64, 13), (104, 17), 3, '#ffc83a'), seg((104, 17), (106, 36), 3, '#ffc83a'), ellipse(106, 40, 4, 6, '#ffc83a')])


def chef_hat():
    w = CLOTH['white']
    return sh(lambda c: [circle(46, 16, 14, c), circle(82, 16, 14, c), circle(64, 9, 16, c), rect(38, 16, 52, 20, 6, c)], w) + [
        rect(38, 28, 52, 8, 4, '#dfe4ea')]


def straw_hat():
    s = ('#f2c45e', '#c99536')
    return (sh(lambda c: [ellipse(64, 30, 54, 11, c)], s) + sh(lambda c: [path('M38 30C38 12 49 4 64 4C79 4 90 12 90 30Z', c)], s)
            + [rect(38, 20, 52, 8, 3, '#e2483d'), gloss(50, 12, 8, 3.5, -20, .45)])


def cap(top, visor, badge=None, band=None):
    out = sh(lambda c: [path('M30 32C28 14 100 14 98 32L95 38H33Z', c)], C(top))
    if band:
        out.append(rect(33, 30, 62, 7, 2, band))
    out += sh(lambda c: [path('M30 36H98Q100 44 92 44H36Q28 44 30 36Z', c)], C(visor), 2)
    if badge:
        out += badge
    return out


def hard_hat(col='yellow'):
    y = C(col)
    return (sh(lambda c: [path('M30 38C30 14 46 4 64 4C82 4 98 14 98 38Z', c)], y)
            + sh(lambda c: [rect(22, 34, 84, 9, 4.5, c)], y, 2) + [rect(58, 4, 12, 32, 5, y[1]), gloss(44, 16, 8, 4, -35, .5)])


def fire_helmet():
    r = CLOTH['red']
    return (sh(lambda c: [path('M16 42Q64 30 112 42Q114 50 106 50H22Q14 50 16 42Z', c)], r, 2)
            + sh(lambda c: [path('M30 40C30 14 46 4 64 4C82 4 98 14 98 40Z', c)], r)
            + sh(lambda c: [path('M54 10H74V24Q74 32 64 34Q54 32 54 24Z', c)], C('gold'), 2) + [gloss(42, 18, 7, 4, -35, .5)])


def fedora(col='brown'):
    b = C(col)
    return (sh(lambda c: [ellipse(64, 32, 50, 9, c)], b, 2) + sh(lambda c: [path('M38 32C36 12 46 6 56 10Q64 14 72 10C82 6 92 12 90 32Z', c)], b)
            + [rect(37, 22, 54, 8, 2, '#3a3f4c')])


def bearskin(hy=64):
    """The tall black fur cap of a guard, pulled down to the brows: furry tufts, a fringe of fur at the brim, a gold
    chin strap round the face."""
    k = ('#2b2e36', '#15171c')
    fur = '#3d424e'
    bot = hy - 12
    out = sh(lambda c: [path(f'M34 {bot}V24C34 8 46 2 64 2C82 2 94 8 94 24V{bot}Q64 {bot + 6} 34 {bot}Z', c)], k)
    out += [circle(38 + 7.5 * i, bot + 1 + (1.6 if i % 2 else 0) - abs(i - 3.4) * .5, 4.2, k[0]) for i in range(8)]
    tufts = ((44, 14, 12), (58, 9, 4), (74, 10, -6), (86, 18, -14), (50, 26, 8), (66, 23, 0), (80, 30, -10),
             (42, 38, 10), (58, 40, 4), (72, 42, -4), (86, 44, -12))
    out += [rect(x - 1.4, y - 5, 2.8, 10, 1.4, fur, rotate=(r, x, y)) for x, y, r in tufts]
    out += [gloss(44, 16, 5, 11, -10, .2)]
    strap = [band(64, hy, 32, 3.2, 0, 180, '#d99a1c'), rect(94.4, bot - 4, 3.2, hy - bot + 4, 1.6, '#d99a1c'),
             rect(30.4, bot - 4, 3.2, hy - bot + 4, 1.6, '#d99a1c')]
    return out, strap
def crown(scale=1, y=0, gems=True):
    gd = C('gold')
    pts = [(36, 30), (34, 6), (49, 18), (64, 2), (79, 18), (94, 6), (92, 30)]
    out = sh(lambda c: [poly(pts, c, 2.5)], gd, 2)
    if gems:
        out += [circle(64, 23, 4, '#f2445f'), circle(48, 25, 3, '#4fb3f0'), circle(80, 25, 3, '#4fb3f0')]
    out += [circle(34, 6, 3, gd[0]), circle(64, 2, 3.5, gd[0]), circle(94, 6, 3, gd[0])]
    if scale != 1 or y:
        return place(out, 64 - 64 * scale, y + 16 - 16 * scale, scale)
    return out


def tiara():
    gd = C('gold')
    return sh(lambda c: [path('M38 30Q64 18 90 30L84 22L74 24L64 12L54 24L44 22Z', c)], gd, 2) + [circle(64, 20, 3.5, '#ff6f9a')]


def turban(col='orange'):
    t = C(col)
    return (sh(lambda c: [path('M26 46C24 18 44 4 64 4C84 4 104 18 102 46C92 36 80 32 64 34C48 32 36 36 26 46Z', c)], t)
            + [path('M30 38C40 24 58 18 76 22C66 22 50 28 38 40Z', t[1]), path('M50 14C66 10 84 16 96 30C84 22 70 18 56 20Z', t[1]),
               circle(64, 30, 5, '#4fb3f0'), circle(64, 30, 2.5, WHITE, .6)])


def skullcap():
    r = CLOTH['red']
    return (sh(lambda c: [path('M32 38C32 18 46 10 64 10C82 10 96 18 96 38Z', c)], r)
            + [rect(30, 34, 68, 7, 3.5, r[1]), circle(64, 9, 5, '#ffc83a'), path('M64 10V38', r[1]), rect(62, 12, 4, 24, 2, r[1])])


def beret():
    r = CLOTH['red']
    return sh(lambda c: [ellipse(58, 22, 36, 13, c, rotate=-10)], r) + [rect(55, 4, 6, 9, 3, r[1]), gloss(46, 16, 9, 3.5, -15, .4)]


def santa_hat():
    r, w = CLOTH['red'], CLOTH['white']
    return (sh(lambda c: [path('M30 34C30 10 50 0 72 4C92 8 106 22 112 44L100 46C96 32 90 24 82 22C86 26 94 30 96 38Z', c)], r)
            + sh(lambda c: [rect(26, 28, 76, 13, 6.5, c), circle(108, 50, 9, c)], w, 2))


def wizard_hat(col='purple'):
    p = C(col)
    return (sh(lambda c: [ellipse(64, 30, 50, 9, c)], p, 2) + sh(lambda c: [path('M36 30L70 1Q76 -3 79 4L94 30Z', c)], p)
            + [star(60, 18, 6, '#ffd84d'), star(77, 12, 4, '#ffd84d'), rect(37, 24, 56, 6, 3, '#ffd84d')])


def mask(col='#3a3f4c'):
    return [path('M30 58C30 46 44 46 52 49Q64 52 76 49C84 46 98 46 98 58C98 68 86 68 78 64Q70 60 64 62Q58 60 50 64C42 68 30 68 30 58Z', col),
            ellipse(52, 57, 5, 4.5, WHITE), ellipse(76, 57, 5, 4.5, WHITE), circle(53, 57, 3, INK), circle(77, 57, 3, INK)]


def goggles_up():
    return ([rect(30, 30, 68, 7, 3, '#3a3f4c')] + sh(lambda c: [circle(50, 30, 9, c), circle(78, 30, 9, c)], ('#7cc6f2', '#3a3f4c'), 2)
            + [circle(47, 27, 3, WHITE, .7), circle(75, 27, 3, WHITE, .7)])


def welding_mask():
    k = ('#5d6573', '#3a404b')
    return sh(lambda c: [path('M28 42C28 16 46 4 64 4C82 4 100 16 100 42Z', c)], k) + [rect(42, 14, 44, 14, 5, '#22262f'),
                                                                                     rect(46, 17, 14, 4, 2, '#7cc6f2', .8)]


def bunny_ears():
    k = ('#3a3f4c', '#22262f')
    return (sh(lambda c: [ellipse(46, 4, 9, 22, c, rotate=-14), ellipse(82, 4, 9, 22, c, rotate=14)], k, 2)
            + [ellipse(46, 6, 4, 14, '#ff9bbd', rotate=-14), ellipse(82, 6, 4, 14, '#ff9bbd', rotate=14), rect(30, 20, 68, 6, 3, k[0])])


def towel_head():
    w = ('#f6f7fa', '#c9d0da')
    return sh(lambda c: [path('M28 44C24 18 44 4 64 4C84 4 104 18 100 44C90 34 78 30 64 32C50 30 38 34 28 44Z', c),
                         circle(64, 6, 12, c)], w) + [path('M40 30C50 22 64 20 78 24C66 24 54 28 46 34Z', '#dfe4ea')]


def halo():
    return [g('translate(64 16) scale(1 .32)', [ring(1.5, 4, 24, 13, '#e0951a'), ring(0, 0, 24, 12, '#ffd84d')])]


def wings(col=('#ffffff', '#c9d0da'), op=None, y=60):
    def f(c):
        return [path(f'M44 {y}C20 {y - 30} 0 {y - 20} 2 {y + 6}C4 {y + 26} 24 {y + 38} 46 {y + 30}Z', c, op),
                path(f'M84 {y}C108 {y - 30} 128 {y - 20} 126 {y + 6}C124 {y + 26} 104 {y + 38} 82 {y + 30}Z', c, op)]
    return sh(f, col)


def _both(d):
    """A path of the left side and its mirror on the right (head coordinates, mirrored about x = 64)."""
    out, xy = [], 0
    for tok in re.findall(r'[A-Za-z]|-?[\d.]+', d):
        if tok.isalpha():
            out.append(tok)
            xy = 0
            continue
        v = float(tok)
        if xy % 2 == 0:
            v = 128 - v
        out.append(num(v))
        xy += 1
    return d, ' '.join(out)


ELF_EAR = 'M37 72C30 76 24 72 22 64C19 52 12 38 4 20C16 26 28 36 37 46Z'
ELF_INNER = 'M33 64C29 64 26 58 24 50C22 44 18 38 15 33C22 38 28 44 33 52Z'
TROLL_EAR = 'M37 48C26 38 10 36 0 42C2 52 10 64 20 72C26 76 33 76 37 70Z'
TROLL_INNER = 'M33 52C26 46 16 44 8 46C11 54 16 62 23 66C28 69 32 68 33 64Z'


def pointed_ears(sk, ear=ELF_EAR, inner=ELF_INNER):
    """Two ears joined to the sides of the head (drawn behind it): skin with a shade rim and a darker hollow."""
    l, r = _both(ear)
    li, ri = _both(inner)
    hollow = mix_hex(sk[1], '#5a2a10', .18)
    return sh(lambda c: [path(l, c), path(r, c)], sk) + [path(li, hollow), path(ri, hollow)]


def mix_hex(c1, c2, k):
    p = [int(c1[i:i + 2], 16) for i in (1, 3, 5)]
    q = [int(c2[i:i + 2], 16) for i in (1, 3, 5)]
    return '#' + ''.join(f'{round(a + (b - a) * k):02x}' for a, b in zip(p, q))


# ---------------------------------------------------------------- clothes (bust coordinates, over the body)

def lapels(col, inner=None):
    out = []
    if inner:
        out.append(path('M50 88L64 120L78 88Z', inner))
    out += [path('M46 88L64 124L52 128L40 96Z', col), path('M82 88L64 124L76 128L88 96Z', col)]
    return out


def tie(col='#e2483d'):
    return [path('M60 92H68L66 98L70 120L64 126L58 120L62 98Z', col)]


def bow_tie(col='#22262f'):
    return [path('M52 92L62 96L52 102Z', col), path('M76 92L66 96L76 102Z', col), circle(64, 97, 3.5, col)]


def badge_star(x, y, r=7):
    return [star(x + 1, y + 1, r, '#e0951a'), star(x, y, r, '#ffd84d')]


def buttons(xs, ys, col='#ffd84d', r=2.6):
    return [circle(x, y, r, col) for x in xs for y in ys]


def stripes(ys, col, h=6):
    return [rect(12, y, 104, h, 0, col) for y in ys]


def pocket_cross(x, y, col='#f2445f'):
    return [rect(x - 2.5, y - 7, 5, 14, 1.5, col), rect(x - 7, y - 2.5, 14, 5, 1.5, col)]


def stethoscope():
    k = '#4a5060'
    return [band(64, 92, 16, 4, 10, 170, k), seg((80, 94), (84, 112), 4, k), circle(84, 114, 5, '#c9d0da'), circle(84, 114, 2.5, '#9aa3b0')]


def spanner():
    """A combination spanner standing up: the open jaw on top, the ring at the bottom (as the 🔧 of the objects)."""
    steel = ('#9aa5b4', '#6f7a8a')
    return (sh(lambda c: [rect(56, 42, 16, 68, 8, c), path('M38 10L52 24V34H76V24L90 10Q100 30 86 48L74 58H54L42 48Q28 30 38 10Z', c),
                          circle(64, 110, 14, c)], steel, 2.5)
            + [circle(64, 110, 6, steel[1]), rect(60, 46, 4, 56, 2, WHITE, .35)])


def wrench(t, x=96, y=98, rot=16, s=.6):
    """A combination spanner held upright in a fist: the open jaw above the hand, the ring end below."""
    sk = skin_of(t)
    tool = g(f'translate({x} {y}) rotate({rot}) scale({s}) translate(-64 -72)', spanner())
    fist = sh(lambda c: [rect(-11, -9, 22, 18, 8, c)], sk, 2)
    knuckles = [rect(-9, -8 + 6 * i, 4, 3, 1.5, sk[1]) for i in range(3)]
    return [tool] + [g(f'translate({x} {y}) rotate({rot})', fist + knuckles)]
def flask(x, y):
    glass = ('#d8f0ff', '#9ccbe8')
    return place(sh(lambda c: [path('M-5-16H5V-4L16 14C18 18 16 20 12 20H-12C-16 20-18 18-16 14L-5-4Z', c)], glass, 2)
                 + [path('M-10 6H10L15 15C16 17 15 18 13 18H-13C-15 18-16 17-15 15Z', '#5ad06a'), circle(-2, 12, 2, WHITE, .7),
                    circle(3, 2, 2.2, '#5ad06a')], x, y)


def laptop():
    s = ('#cfd5de', '#9aa3b0')
    return sh(lambda c: [rect(18, 92, 92, 40, 6, c)], s) + [circle(64, 110, 6, '#33b39a'), gloss(36, 100, 10, 3, -10, .5)]


def microphone(x, y):
    return [seg((x, y), (x + 8, y + 34), 7, '#22262f'), circle(x + 1.5, y + 1.5, 9, '#3a3f4c'), circle(x, y, 9, '#7d8796'),
            circle(x - 3, y - 3, 3, WHITE, .5)]


def palette(x, y):
    w = ('#e5b57d', '#c48b52')
    return sh(lambda c: [ellipse(x, y, 22, 15, c, rotate=-15)], w, 2) + [
        circle(x - 10, y - 2, 4, '#f2445f'), circle(x - 2, y - 8, 4, '#ffd23f'), circle(x + 8, y - 8, 4, '#4a87e6'),
        circle(x + 13, y + 1, 4, '#57b847'), ellipse(x - 2, y + 7, 4, 3, w[1]),
        seg((x - 22, y + 18), (x - 4, y - 2), 3.5, '#a46e3e'), circle(x - 4, y - 2, 3, '#9a6be0')]


def magnifier(x, y):
    return [seg((x + 8, y + 8), (x + 22, y + 24), 6, '#6b4226'), circle(x, y, 13, '#bfe4ff', .55), ring(x, y, 13, 4.5, '#3a3f4c'),
            ellipse(x - 4, y - 5, 4, 2.5, WHITE, .7, -35)]


def gavel(x, y):
    b = ('#a46e3e', '#7d5129')
    return place(sh(lambda c: [rect(-3, -4, 6, 30, 3, c), rect(-13, -12, 26, 12, 4, c)], b, 2), x, y, 1, 35)


def scissors(x, y):
    m = '#b9c1cc'
    return place([path('M-3 0L22-14L24-11L1 3Z', m), path('M-3 0L22 14L24 11L1-3Z', '#9aa3b0'), ring(-8, -6, 5, 3.5, '#f2445f'),
                  ring(-8, 6, 5, 3.5, '#f2445f')], x, y, 1, -30)


def chalkboard():
    return (sh(lambda c: [rect(0, 4, 62, 46, 5, c)], ('#a46e3e', '#7d5129'), 2) + [rect(4, 8, 54, 38, 3, '#2f7a52')]
            + [rect(10, 16, 22, 4, 2, WHITE, .85), rect(10, 26, 30, 4, 2, WHITE, .85), rect(10, 36, 16, 4, 2, WHITE, .85)])


def wheat(x, y):
    gd = '#e7a71b'
    out = [seg((x, y + 40), (x + 4, y), 3.5, '#8a9a3a')]
    for i in range(4):
        out += [ellipse(x - 1 + i * 1, y + 4 + i * 7, 3, 5.5, gd, rotate=-30), ellipse(x + 7 + i * 1, y + 3 + i * 7, 3, 5.5, gd, rotate=30)]
    return out


def baby_in_arms(tone, x=48, y=104, bottle=False):
    sk = skin_of(tone)
    blanket = ('#bfe4ff', '#8cc4ea')
    out = sh(lambda c: [ellipse(x + 8, y + 12, 36, 18, c, rotate=-12)], blanket)
    out += at_head(head(tone, 'n', age='baby', face='calm', gloss_on=False), x - 8, y - 4, 18)
    if bottle:
        out += place(sh(lambda c: [rect(-6, -12, 12, 26, 4, c)], ('#f5f7fa', '#c9d0da'), 1.5)
                     + [rect(-6, -2, 12, 16, 4, '#ffdfa0'), rect(-4, -20, 8, 10, 4, '#ff9bbd')], x + 18, y + 2, 1, -115)
    return out


# ---------------------------------------------------------------- roles

def role(fn):
    return lambda tone, gender: fn(tone, gender or 'n')


def hair_for(gd):
    return {'n': 'mid', 'm': 'short', 'w': 'long'}[gd]


def coat(inner, extra=()):
    w = CLOTH['white']
    return lapels(w[1], inner) + list(extra)


ROLES = {
    # code: lambda tone, gender -> elements
    '2695': lambda t, gd: bust(t, gd, cloth='white', collar='none', over_body=coat('#33b39a', stethoscope() + pocket_cross(38, 114))),
    '1f3eb': lambda t, gd: bust(t, gd, cloth='darkgreen', specs=True, behind=chalkboard()),
    '2696': lambda t, gd: bust(t, gd, cloth='black', collar='none', over_body=[path('M54 88H74L68 104H60Z', WHITE), rect(62, 100, 4, 14, 2, WHITE)],
                              front=gavel(104, 98)),
    '1f33e': lambda t, gd: bust(t, gd, cloth='red', over_body=[rect(40, 100, 48, 32, 6, CLOTH['denim'][0]), seg((44, 102), (34, 90), 6, CLOTH['denim'][0]),
                                                               seg((84, 102), (94, 90), 6, CLOTH['denim'][0]), circle(46, 106, 2.5, '#ffd84d'),
                                                               circle(82, 106, 2.5, '#ffd84d')], **_hat(straw_hat())),
    '1f373': lambda t, gd: bust(t, gd, cloth='white', collar='none', over_body=[path('M52 88L64 102L76 88Z', '#e2483d')] + buttons((52, 76), (108, 120), '#9aa3b0'),
                                **_hat(chef_hat())),
    '1f527': lambda t, gd: bust(t, gd, cloth='denim', over_body=[rect(26, 108, 14, 12, 3, '#e2483d'), rect(28, 104, 4, 6, 2, '#e2483d')],
                                front=wrench(t), **_hat(cap('blue', 'navy'))),
    '1f3ed': lambda t, gd: bust(t, gd, cloth='orange', over_body=stripes((112,), '#ffe07a', 5), **_hat(welding_mask())),
    '1f4bc': lambda t, gd: bust(t, gd, cloth='black', collar='none', over_body=[path('M50 88L64 122L78 88Z', WHITE)] + tie() + lapels('#2a2e38')),
    '1f52c': lambda t, gd: bust(t, gd, cloth='white', collar='none', over_body=coat('#7cc6f2'), front=flask(106, 104), **_hat(goggles_up())),
    '1f4bb': lambda t, gd: bust(t, gd, cloth='teal', front=laptop()),
    '1f3a4': lambda t, gd: bust(t, gd, cloth='purple', hair={'n': 'spiky', 'm': 'spiky', 'w': 'long'}[gd], face='grin',
                                over_body=[star(36, 112, 6, '#ffd84d'), star(92, 116, 5, '#ffd84d')], front=microphone(84, 84)),
    '1f3a8': lambda t, gd: bust(t, gd, cloth='blue', front=palette(100, 108), **_hat(beret())),
    '2708': lambda t, gd: bust(t, gd, cloth='navy', collar='none', over_body=[path('M52 88L64 112L76 88Z', WHITE)] + tie('#22262f')
                               + [rect(14, 98, 22, 5, 2, '#ffd84d'), rect(92, 98, 22, 5, 2, '#ffd84d')],
                               **_hat(cap('white', 'black', [ellipse(64, 26, 8, 4, '#ffd84d'), circle(64, 26, 3, '#e0951a')], '#2f4b86'))),
    '1f692': lambda t, gd: bust(t, gd, cloth='tan', over_body=stripes((106, 116), '#ffe07a', 5), **_hat(fire_helmet())),
}


def _hat(parts):
    """Keyword arguments putting a hat over the head."""
    return {'hat': parts}


ROLES['1f393'] = lambda t, gd: bust(t, gd, cloth='black', **_hat(mortarboard()))


def astronaut(t, gd):
    w = CLOTH['white']
    back = sh(lambda c: [circle(64, 54, 44, c)], w)
    front = [circle(64, 54, 37, '#9fd8ff', .3), ellipse(44, 34, 10, 6, WHITE, .6, -40), circle(36, 50, 3, WHITE, .5)]
    return bust(t, gd, cloth='white', collar='none', ears=False, back=back, front=front, gloss_on=False,
                over_body=[rect(30, 106, 16, 10, 2, '#4a87e6'), circle(92, 112, 6, '#f2445f')])


ROLES['1f680'] = astronaut

for _code, _fn in ROLES.items():
    SINGLE[_code] = role(_fn)


@reg('1f46e')
@role
def police(t, gd):
    hat = cap('navy', 'black', badge_star(64, 26, 6))
    return bust(t, gd, cloth='navy', collar='v', over_body=badge_star(38, 110, 6), front=hat)


@reg('1f575')
@role
def detective(t, gd):
    return bust(t, gd, cloth='tan', collar='none', over_body=[path('M50 88L64 110L78 88Z', '#3a3f4c'), path('M40 90L64 112L46 120Z', '#b88543'),
                                                               path('M88 90L64 112L82 120Z', '#b88543')],
                front=fedora() + magnifier(100, 100))


@reg('1f482')
@role
def guard(t, gd):
    """💂 a bearskin pulled down to the brows, the gold chin strap round the face, a red tunic with gold buttons,
    collar and epaulettes."""
    hat, strap = bearskin()
    return bust(t, gd, cloth='red', collar='none', heady=10,
                over_body=buttons((64,), (104, 114, 124)) + [rect(48, 92, 32, 5, 2.5, '#ffd84d'), rect(20, 98, 18, 6, 3, '#ffd84d'), rect(90, 98, 18, 6, 3, '#ffd84d')],
                hair='none', front=strap + hat)

@reg('1f977')
def ninja(t, gender):
    k = ('#2f3440', '#1b1e26')
    sk = skin_of(t)
    hp = (sh(lambda c: [circle(64, 54, 32, c)], k) + [path('M94 46L114 36L110 48L118 54L96 54Z', '#e2483d')]
          + sh(lambda c: [rect(36, 46, 56, 22, 11, c)], sk, 2) + eyes('open', 57) + brows('angry', 42, sk[0])
          + [gloss(46, 32, 9, 4.5, -35, .3)])
    return bust(t, 'n', cloth=k, collar='none', head_parts=hp)


@reg('1f477')
@role
def construction(t, gd):
    vest = [rect(14, 100, 30, 32, 4, '#ff8a2b'), rect(84, 100, 30, 32, 4, '#ff8a2b'), rect(14, 112, 30, 5, 0, '#ffe07a'),
            rect(84, 112, 30, 5, 0, '#ffe07a')]
    return bust(t, gd, cloth='blue', over_body=vest, front=hard_hat())


@reg('1fac5')
def person_crown(t, gender):
    ermine = [rect(14, 92, 100, 14, 7, WHITE)] + [circle(x, 99, 2, '#22262f') for x in (26, 44, 84, 102)]
    return bust(t, 'n', cloth='purple', collar='v', over_body=ermine, front=crown())


@reg('1f934')
def prince(t, gender):
    return bust(t, 'm', cloth='blue', collar='v', over_body=[rect(14, 98, 22, 6, 3, '#ffd84d'), rect(92, 98, 22, 6, 3, '#ffd84d')]
                + buttons((64,), (108, 120)), front=crown(.7, 2))


@reg('1f478')
def princess(t, gender):
    return bust(t, 'w', cloth='pink', collar='v', over_body=[circle(64, 100, 3.5, '#ffd84d')], front=tiara())


@reg('1f473')
@role
def turbaned(t, gd):
    extra = {'beard': gd == 'm'}
    earrings = [circle(32, 70, 3, '#ffd84d'), circle(96, 70, 3, '#ffd84d')] if gd == 'w' else []
    return bust(t, gd, cloth={'n': 'teal', 'm': 'blue', 'w': 'purple'}[gd], hair='none', front=turban() + earrings, **extra)


@reg('1f472')
def skullcap_person(t, gender):
    return bust(t, 'm', cloth='red', collar='round', hair='short', front=skullcap())


@reg('1f9d5')
def headscarf(t, gender):
    sc = ('#33b39a', '#22856f')
    back = sh(lambda c: [path('M22 62C20 26 40 10 64 10C88 10 108 26 106 62C106 86 96 104 64 108C32 104 22 86 22 62Z', c)], sc)
    hp = head(t, 'w', hair='none', shape='oval', back=back, ears=False,
              mid=[path('M40 36C48 28 80 28 88 36C80 32 48 32 40 36Z', sc[1])])
    return bust(t, 'w', cloth=sc, collar='none', head_parts=hp)


@reg('1f935')
@role
def tuxedo(t, gd):
    return bust(t, gd, cloth='black', collar='none', over_body=[path('M50 88L64 124L78 88Z', WHITE)] + lapels('#22262f') + bow_tie()
                + buttons((64,), (110, 120), '#22262f', 2))


@reg('1f470')
@role
def veil(t, gd):
    v = ('#ffffff', '#dfe4ea')
    back = [path('M30 30C20 50 14 90 10 132H118C114 90 108 50 98 30Z', v[1], .9), path('M34 28C24 50 20 90 18 132H110C108 90 104 50 94 28Z', v[0], .85)]
    flowers = [circle(x, y, 5, c) for x, y, c in ((44, 22, '#ff9bbd'), (56, 16, '#ffd84d'), (72, 16, '#ff9bbd'), (84, 22, '#ffd84d'))]
    return bust(t, gd, cloth='white', collar='v', behind=back, front=flowers)


def pregnant(gd):
    def draw(t, gender):
        cl = C({'n': 'teal', 'm': 'blue', 'w': 'purple'}[gd])
        sk = skin_of(t)
        P = dict(POSES['stand'])
        P.update(e1=(50, 62), h1=(46, 74), e2=(74, 58), h2=(66, 72), head=(66, 22))
        belly = lambda k: ellipse(54, 70, 17, 15, cl[k])
        return figure(t, gd, P, extra_near=[belly], head_r=16)
    return draw


SINGLE['1f930'] = pregnant('w')
SINGLE['1fac3'] = pregnant('m')
SINGLE['1fac4'] = pregnant('n')


@reg('1f931')
def breast_feeding(t, gender):
    sk = skin_of(t)
    return bust(t, 'w', cloth='pink', face='serene', front=baby_in_arms(t, 50, 106) + arm_hand([(104, 106), (94, 122), (72, 120)], CLOTH['pink'], t, covering(), .22, -100, False, 13))


@reg('1f37c')
@role
def feeding_baby(t, gd):
    sk, cl = skin_of(t), _cl(gd)
    return bust(t, gd, front=baby_in_arms(t, 46, 106, True) + arm_hand([(104, 106), (96, 122), (74, 120)], cl, t, covering(), .22, -100, False, 13))


# ---------------------------------------------------------------- fantasy

@reg('1f47c')
def baby_angel(t, gender):
    return bust(t, 'n', age='baby', cloth='white', collar='round', behind=wings(y=78), front=[g('translate(0 6)', halo())])


@reg('1f385')
def santa(t, gender):
    return bust(t, 'm', cloth='red', collar='none', hair='none', color='white', beard=True, moustache=True,
                over_body=[rect(58, 96, 12, 40, 0, WHITE)], front=santa_hat())


@reg('1f936')
def mrs_claus(t, gender):
    return bust(t, 'w', cloth='red', collar='none', hair='bob', color='white', specs=True,
                over_body=[rect(14, 96, 100, 10, 5, WHITE)], front=santa_hat())


@reg('1f384')
def mx_claus(t, gender):
    return bust(t, 'n', cloth='red', collar='none', hair='mid', color='white', over_body=[rect(58, 96, 12, 40, 0, WHITE)], front=santa_hat())


@reg('1f9b8')
@role
def superhero(t, gd):
    cape = sh(lambda c: [path('M24 96C10 108 6 120 4 132H124C122 120 118 108 104 96Z', c)], CLOTH['red'])
    return bust(t, gd, cloth='blue', collar='round', behind=cape, mid=mask('#e2483d'), face='smile',
                over_body=sh(lambda c: [path('M64 100L78 108L64 126L50 108Z', c)], C('gold'), 2))


@reg('1f9b9')
@role
def supervillain(t, gd):
    cape = sh(lambda c: [path('M24 96C10 108 6 120 4 132H124C122 120 118 108 104 96Z', c)], ('#3a3f4c', '#22262f'))
    bolt = [path('M68 98L54 114H63L58 128L74 110H65Z', '#7ee05a')]
    return bust(t, gd, cloth=('#6a3fa0', '#4b2a77'), collar='round', behind=cape, mid=mask('#22262f') + brows('angry', 40),
                face='smile', over_body=bolt)


@reg('1f9d9')
@role
def mage(t, gd):
    kw = {'beard': True, 'color': 'white', 'hair': 'mid'} if gd == 'm' else {}
    return bust(t, gd, cloth='purple', collar='v', front=wizard_hat(), **kw)


@reg('1f9da')
@role
def fairy(t, gd):
    w = (('#bfe4ff', '#8cc4ea'))
    wand = [seg((100, 128), (110, 82), 4, '#a46e3e'), star(112, 76, 10, '#ffd84d'), sparkle(98, 66, 5, WHITE)]
    return bust(t, gd, cloth='pink' if gd == 'w' else 'green', behind=wings(w, .85, 50), front=wand)


@reg('1f9db')
@role
def vampire(t, gd):
    collar = sh(lambda c: [path('M18 70L46 90H82L110 70L104 100H24Z', c)], ('#c22f3f', '#8f1d2a'))
    return bust(t, gd, cloth='black', collar='v', behind=collar, hair='slick' if gd != 'w' else 'long', face='fangs',
                color='black')


@reg('1f9dc')
@role
def merperson(t, gd):
    sk = skin_of(t)
    tail = ('#33b39a', '#22856f')
    fin = sh(lambda c: [path('M96 132C100 112 104 96 112 84L100 70L124 74L122 92C116 104 112 118 112 132Z', c)], tail)
    scales = sh(lambda c: [path('M12 132V114Q24 108 36 114Q48 108 60 114Q72 108 84 114Q96 108 108 114Q116 110 116 114V132Z', c)], tail, 2)
    scales += [band(x, 124, 7, 3, 200, 340, tail[1]) for x in (26, 46, 66, 86, 106)]
    top = []
    if gd == 'w':
        top = sh(lambda c: [ellipse(48, 102, 11, 8, c), ellipse(80, 102, 11, 8, c)], ('#ff9bbd', '#de4f7e'), 1.5)
    elif gd == 'm':
        gold = C('gold')
        fin = [seg((118, 132), (118, 40), 4, gold[1])] + sh(lambda c: [path('M106 44V30L110 36L114 22L118 34L122 22L126 36L130 30V44Z', c)], gold, 1.5) + fin
    bubbles = [circle(18, 40, 5, '#bfe4ff', .85), circle(12, 24, 3, '#bfe4ff', .85), circle(22, 12, 2.5, '#bfe4ff', .85)]
    return bust(t, gd, cloth=sk, collar='none', behind=fin, over_body=scales + top, color='red' if gd == 'w' else None) + bubbles


@reg('1f9dd')
@role
def elf(t, gd):
    sk = skin_of(t)
    return bust(t, gd, cloth='green', ears=False, back=pointed_ears(sk))


GENIE = ('#5aa7e8', '#3a82c4')
ZOMBIE = ('#9ccb73', '#74a551')


@reg('1f9de')
@role
def genie(t, gd):
    knot = sh(lambda c: [path('M56 18C52 6 60 -2 70 2C64 4 62 10 66 18Z', c), circle(64, 18, 6, c)], HAIRC['black'])
    smoke = [circle(30, 120, 14, GENIE[1], .6), circle(98, 122, 12, GENIE[1], .6)]
    band_ = [rect(14, 104, 100, 8, 4, '#ffd84d')]
    hair = {'n': 'short', 'm': 'short', 'w': 'long'}[gd]
    return bust('', gd, skin=GENIE, cloth=GENIE, collar='none', hair=hair, color='black', back=knot, behind=smoke, over_body=band_,
                front=[circle(32, 70, 3.5, '#ffd84d'), circle(96, 70, 3.5, '#ffd84d')])


@reg('1f9df')
@role
def zombie(t, gd):
    torn = [path('M12 128L20 118L28 128L36 116L44 128Z', '#7d8796'), path('M84 128L92 116L100 128L108 118L116 128Z', '#7d8796')]
    arms_ = (arm([(26, 104), (30, 120), (40, 128)], ('#7d8796', '#5c6573'), ZOMBIE, 13, 9)
             + arm([(102, 104), (98, 120), (88, 128)], ('#7d8796', '#5c6573'), ZOMBIE, 13, 9))
    return bust('', gd, skin=ZOMBIE, cloth=('#8e98a8', '#6a7383'), face='zombie', color='black', over_body=torn,
                mid=[rect(44, 46, 14, 4, 2, INK, rotate=(10, 51, 48))], front=arms_ + [rect(70, 34, 12, 4, 2, '#5f8f3e', rotate=(-30, 76, 36))])


@reg('1f9cc')
def troll(t, gender):
    sk = ('#a7b86a', '#7f9046')
    tuft = sh(lambda c: [path('M50 26C46 6 58 0 66 8C70 0 84 4 78 26Z', c)], HAIRC['red'])
    nose = sh(lambda c: [ellipse(64, 66, 9, 8, c)], sk, 2)
    return bust('', 'n', skin=sk, cloth='brown', collar='round', hair='none', ears=False, back=pointed_ears(sk, TROLL_EAR, TROLL_INNER), face='grin',
                mid=nose, front=tuft)


@reg('1fac8')
def hairy_creature(t, gender):
    fur = ('#9a6a3e', '#73492a')
    face_ = ('#d9b48a', '#b98f63')

    def shag(c):
        pts = []
        for i in range(25):
            a = 180 + i * 7.5
            r = 50 if i % 2 == 0 else 43
            pts.append(polar(64, 70, r, a))
        pts += [(116, 132), (12, 132)]
        return [path(rounded_polygon(pts, 3), c)]
    hp = sh(lambda c: [ellipse(64, 60, 22, 24, c)], face_) + eyes('open', 56) + [ellipse(64, 66, 5, 3.5, INK)] + mouth('small') + [
        gloss(50, 40, 8, 4, -35, .35)]
    return sh(shag, fur) + hp + [gloss(32, 46, 10, 5, -40, .3)]


# ---------------------------------------------------------------- activities on the bust

@reg('1f486')
@role
def massage(t, gd):
    sk = skin_of(t)
    h = covering()
    hands_ = (sleeve([(-10, 30), (12, 46)], CLOTH['sky'], 12) + sleeve([(138, 30), (116, 46)], CLOTH['sky'], 12)
              + wrist_at(h, (14, 50), .3, 40, True, hand_skin(t)) + wrist_at(h, (114, 50), .3, -40, False, hand_skin(t)))
    return bust(t, gd, face='serene', front=hands_)


@reg('1f487')
@role
def haircut(t, gd):
    comb = [rect(4, 30, 28, 8, 3, '#ff79a6')] + [rect(6 + i * 5, 36, 2.5, 8, 1, '#ff79a6') for i in range(5)]
    return bust(t, gd, face='smile', cloth='white', front=scissors(104, 22) + comb)


@reg('1f9d6')
@role
def steamy(t, gd):
    steam = [path('M18 70C10 60 26 52 18 42C14 36 18 30 22 28C18 36 30 42 24 52C20 60 28 64 22 72Z', '#a9bdd8', .8),
             path('M108 74C100 64 116 56 108 46C104 40 108 34 112 32C108 40 120 46 114 56C110 64 118 68 112 76Z', '#a9bdd8', .8)]
    return bust(t, gd, cloth='white', collar='v', hair='none', face='serene', front=towel_head() + steam)
