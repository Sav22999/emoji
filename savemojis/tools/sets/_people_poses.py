"""SavEmojis Color — people: activities, sports and resting (the small full-body figure in poses).

SINGLE maps an emoji code (or the role code after 🧑/👨/👩) to draw(tone, gender) -> elements, facing left; the
dispatcher in people.py mirrors them for the ➡️ variants.
"""

from kit import *  # noqa: F401,F403
from sets._people_engine import *  # noqa: F401,F403

SINGLE = {}


def reg(*keys):
    def deco(fn):
        for k in keys:
            SINGLE[k] = fn
        return fn
    return deco


def role(fn):
    return lambda tone, gender: fn(tone, gender or 'n')


def fixed(gender):
    return lambda fn: (lambda tone, _g: fn(tone, gender))


def pose(base, **changes):
    P = dict(POSES[base])
    P.update(changes)
    return P


GREY = ('#5d6573', '#3a404b')
SNOW = ('#eef6ff', '#bcd3ea')


def shade_pair(parts_fn, d=2.5):
    """parts_fn(k) -> list with colour index k: a shade pass then the base pass."""
    return [g(f'translate({d} {d})', parts_fn(1))] + parts_fn(0)


def scene_shadow(cx=64, cy=120, rx=30):
    return [ellipse(cx, cy, rx, 4.5, '#000000', .12)]


# ---------------------------------------------------------------- caps and helmets (head coordinates)

def swim_cap(col):
    c = C(col)
    return sh(lambda k: [path('M30 52C28 28 44 14 64 14C84 14 100 28 98 52Q64 44 30 52Z', k)], c) + [gloss(48, 26, 9, 4, -30, .5)]


def goggles(col='#3a3f4c', lens='#7cc6f2'):
    return [rect(28, 50, 72, 6, 3, col), ellipse(52, 56, 10, 8, col), ellipse(76, 56, 10, 8, col),
            ellipse(52, 56, 7, 5.5, lens), ellipse(76, 56, 7, 5.5, lens), ellipse(49, 54, 2.5, 1.6, WHITE, .8),
            ellipse(73, 54, 2.5, 1.6, WHITE, .8)]


def beanie(col='red'):
    c = C(col)
    return sh(lambda k: [path('M30 44C28 20 44 8 64 8C84 8 100 20 98 44Z', k), circle(64, 6, 8, k)], c) + [rect(28, 36, 72, 10, 5, c[1])]


def bike_helmet(col='orange'):
    c = C(col)
    return sh(lambda k: [path('M26 46C24 18 44 6 66 8C88 10 104 24 102 46Q64 34 26 46Z', k)], c) + [
        rect(44, 16, 8, 16, 4, c[1], rotate=(-20, 48, 24)), rect(62, 13, 8, 18, 4, c[1]), rect(80, 16, 8, 16, 4, c[1], rotate=(20, 84, 24))]


def jockey_cap(col='yellow'):
    c = C(col)
    return sh(lambda k: [path('M30 46C28 20 44 10 64 10C84 10 100 20 98 46Z', k), path('M24 44H60V50H24Q18 50 24 44Z', k)], c) + [
        path('M64 10C76 10 86 16 92 26L64 26Z', '#f2445f')]


def fencing_mask():
    k = ('#4a5060', '#2c3039')
    out = sh(lambda c: [ellipse(64, 54, 32, 34, c)], k)
    for x in range(42, 90, 8):
        out.append(rect(x, 30, 2.5, 46, 1.2, '#7d8796'))
    out += [rect(34, 82, 60, 14, 6, WHITE), gloss(46, 32, 8, 4, -35, .35)]
    return out


# ---------------------------------------------------------------- props

def ball(cx, cy, r, base, seam, shade=None):
    sd = shade or seam
    return [circle(cx + 1.5, cy + 1.5, r, sd), circle(cx, cy, r, base), band(cx - r * 1.2, cy, r * 1.25, r * .16, -50, 50, seam),
            rect(cx - r, cy - r * .08, r * 2, r * .16, r * .08, seam), ellipse(cx - r * .4, cy - r * .45, r * .3, r * .18, WHITE, .5, -35)]


def basketball(cx, cy, r):
    return ball(cx, cy, r, '#ff8a2b', '#a8480f', '#d6661a')


def beach_ball(cx, cy, r):
    return [circle(cx + 1.5, cy + 1.5, r, '#d6a01a'), circle(cx, cy, r, '#ffd23f'), band(cx, cy - r * 1.6, r * 1.7, r * .2, 60, 120, '#4a87e6'),
            band(cx, cy + r * 1.6, r * 1.7, r * .2, 240, 300, '#4a87e6'), ellipse(cx - r * .4, cy - r * .45, r * .3, r * .18, WHITE, .6, -35)]


def cane(a, b):
    return [seg((a[0] + 1.5, a[1] + 1.5), (b[0] + 1.5, b[1] + 1.5), 4.5, '#9aa3b0'), seg(a, b, 4.5, '#f5f7fa'),
            seg((b[0] + (a[0] - b[0]) * .16, b[1] + (a[1] - b[1]) * .16), b, 4.5, '#f2445f')]


def bicycle(frame='#e2483d', tires='#3a3f4c', r=19, thick=5):
    out = wheel(28, 100, r, thick, tires) + wheel(100, 100, r, thick, tires)
    for a, b in (((100, 100), (66, 100)), ((66, 100), (82, 66)), ((82, 66), (100, 100)), ((66, 100), (44, 66)),
                 ((44, 66), (82, 66)), ((44, 66), (28, 100))):
        out.append(seg(a, b, 4.5, frame))
    out += [seg((78, 62), (90, 62), 5, '#3a3f4c'), seg((44, 66), (40, 56), 4, frame), seg((34, 56), (46, 56), 4.5, '#3a3f4c'),
            circle(66, 100, 5, '#9aa3b0')]
    return out


# ---------------------------------------------------------------- activities

@reg('1f6b6')
@role
def walking(t, gd):
    return figure(t, gd, 'walk') + scene_shadow(64, 118, 26)


@reg('1f9cd')
@role
def standing(t, gd):
    return figure(t, gd, 'stand', foot_dir=0) + scene_shadow(64, 118, 22)


@reg('1f9ce')
@role
def kneeling(t, gd):
    return figure(t, gd, 'kneel') + scene_shadow(68, 118, 28)


@reg('1f3c3')
@role
def running(t, gd):
    lines = [rect(100, 30, 18, 4, 2, '#9aa3b0', .6), rect(106, 42, 14, 4, 2, '#9aa3b0', .6)]
    return lines + figure(t, gd, 'run') + scene_shadow(72, 118, 24)


@reg('1f9af')
@role
def white_cane(t, gd):
    P = pose('walk', e1=(52, 62), h1=(42, 74))
    return figure(t, gd, P) + cane((42, 74), (22, 118)) + scene_shadow(64, 118, 26)


def chair_figure(t, gd, P):
    return figure(t, gd, P, foot_dir=-1)


@reg('1f9bd')
@role
def manual_wheelchair(t, gd):
    P = pose('sit', head=(60, 20), s=(63, 44), h=(70, 72), e1=(60, 60), h1=(62, 78), e2=(70, 60), h2=(70, 78),
             k1=(46, 74), f1=(42, 98), k2=(50, 76), f2=(46, 100))
    frame = '#3a3f4c'
    back = [seg((86, 40), (86, 80), 6, frame), seg((86, 40), (96, 36), 5, frame), seg((44, 80), (88, 80), 6, frame),
            seg((44, 80), (40, 106), 4, frame), seg((32, 104), (48, 104), 5, frame)] + wheel(40, 112, 6, 4, frame, '#9aa3b0', False)
    front = wheel(74, 94, 25, 6, frame) + [ring(74, 94, 19, 2.5, '#9aa3b0')]
    return back + figure(t, gd, P) + front


@reg('1f9bc')
@role
def motor_wheelchair(t, gd):
    P = pose('sit', head=(62, 18), s=(65, 42), h=(71, 68), e1=(58, 58), h1=(46, 64), e2=(72, 58), h2=(64, 66),
             k1=(46, 70), f1=(42, 94), k2=(50, 72), f2=(46, 96))
    navy = CLOTH['navy']
    back = (sh(lambda c: [rect(76, 34, 16, 44, 6, c)], navy, 2) + sh(lambda c: [rect(40, 78, 62, 18, 7, c)], GREY, 2)
            + [seg((52, 62), (82, 62), 5, '#3a3f4c'), seg((46, 70), (46, 58), 3.5, '#3a3f4c'), circle(46, 56, 4, '#f2445f')]
            + [seg((36, 98), (52, 98), 5, '#3a3f4c')])
    front = (wheel(84, 104, 15, 9, '#2c3039', '#c9d0da', False) + wheel(44, 110, 9, 7, '#2c3039', '#c9d0da', False))
    return back + figure(t, gd, P) + front


@reg('1fa70')
@role
def ballet(t, gd):
    P = dict(head=(64, 30), s=(64, 52), h=(64, 72), sh1=(54, 52), e1=(42, 36), h1=(56, 15), sh2=(74, 52), e2=(86, 36), h2=(72, 15),
             hp1=(60, 74), k1=(59, 96), f1=(60, 118), hp2=(68, 74), k2=(84, 88), f2=(62, 96))
    pink = ('#ff9bbd', '#e06f97')
    tights = ('#ffd0de', '#efa9bf')
    tutu = lambda k: path('M34 74Q64 62 94 74Q100 80 92 82Q64 88 36 82Q28 80 34 74Z', pink[k])
    return figure(t, gd, P, cloth=pink, pants=tights, shoes=pink, dress=tutu, foot_dir=0) + scene_shadow(62, 120, 16)


@reg('1f483')
@fixed('w')
def woman_dancing(t, gd):
    P = dict(head=(58, 20), s=(61, 43), h=(64, 62), e1=(46, 28), h1=(38, 12), e2=(80, 54), h2=(72, 64),
             k1=(56, 92), f1=(52, 114), k2=(74, 92), f2=(88, 106))
    red = CLOTH['red']
    dress = lambda k: path('M52 56H74L96 96Q88 104 78 98Q70 106 60 100Q50 106 40 98Q30 102 28 96Z', red[k])
    return figure(t, 'w', P, cloth='red', pants=skin_of(t), shoes=red, dress=dress, head_kw={'hair': 'ponytail'}) + scene_shadow(64, 118, 24)


@reg('1f57a')
@fixed('m')
def man_dancing(t, gd):
    P = dict(head=(62, 22), s=(64, 45), h=(66, 72), e1=(48, 32), h1=(40, 12), e2=(82, 60), h2=(92, 74),
             k1=(54, 94), f1=(44, 114), k2=(76, 94), f2=(86, 114))
    shirt = lambda k: path('M58 36L64 50L70 36Z', '#3a3f4c')
    return figure(t, 'm', P, cloth='white', pants='white', extra_near=[shirt]) + scene_shadow(64, 118, 26) + [
        sparkle(20, 40, 7), sparkle(108, 26, 6, '#ff79a6')]


@reg('1f574')
@fixed('m')
def levitating(t, gd):
    P = {k: (x, y - 8) for k, (x, y) in POSES['stand'].items()}
    collar = lambda k: path('M60 30L64 42L68 30Z', WHITE)
    # smaller and lower, so the top of the hat is not cut
    return fit(figure(t, 'm', P, cloth='black', pants='black', foot_dir=0, extra_near=[collar],
                      head_kw={'hat': [g('translate(0 -4)', _fedora_black())]}) + [ellipse(64, 120, 22, 4.5, '#000000', .2)], .86, 0, 5)


def _fedora_black():
    from sets._people_roles import fedora
    return fedora(('#2c3039', '#15171c'))


def bunny_figure(t, gd, k=0):
    from sets._people_roles import bunny_ears
    P = dict(POSES['stand'])
    P.update(e1=(42, 38), h1=(38, 22), e2=(82, 60), h2=(74, 70), k2=(78, 92), f2=(82, 112))
    legs = skin_of(t) if gd == 'w' else 'black'
    return figure(t, gd, P, cloth='black', pants=legs, foot_dir=0, head_kw={'hat': bunny_ears()})


def bunny_pair(t1, t2, g1, g2):
    left = place(bunny_figure(t1, g1), -15, 18, .8)
    right = place(mirror(bunny_figure(t2, g2)), 40, 18, .8)
    return left + right


@reg('1f46f')
def bunny(t, gender):
    gd = gender or 'n'
    return bunny_pair(t, t, gd, gd)


@reg('1f9d7')
@role
def climbing(t, gd):
    wall = ('#c79a6b', '#a37850')
    holds = [circle(x, y, 5, c) for x, y, c in ((28, 14, '#f2445f'), (30, 60, '#4a87e6'), (22, 96, '#57b847'), (26, 36, '#ffd23f'),
                                                   (30, 116, '#9a6be0'))]
    back = sh(lambda c: [rect(-6, -4, 40, 136, 6, c)], wall) + holds
    P = dict(head=(58, 34), s=(62, 55), h=(70, 80), e1=(46, 30), h1=(32, 16), e2=(50, 62), h2=(34, 60),
             k1=(52, 96), f1=(36, 98), k2=(84, 100), f2=(74, 118))
    rope = [seg((76, 70), (112, -4), 3, '#ff8a2b')]
    return back + rope + figure(t, gd, P)


# ---------------------------------------------------------------- sports

@reg('1f93a')
def fencing(t, gender):
    P = dict(head=(44, 30), s=(52, 50), h=(68, 72), e1=(38, 54), h1=(26, 54), e2=(78, 44), h2=(88, 32),
             k1=(48, 90), f1=(44, 114), k2=(86, 96), f2=(104, 114))
    foil = [seg((26, 54), (2, 46), 3, '#9aa3b0'), ellipse(28, 54, 3, 7, '#9aa3b0')]
    return figure('', 'n', P, cloth='white', pants='white', shoes=CLOTH['white'], head_parts=fencing_mask()) + foil + scene_shadow(70, 118, 34)


def horse():
    """A racehorse at full gallop, facing left: the neck stretched forward, the front legs reaching out and the hind
    legs pushing back, the tail flying."""
    b = ('#b8763e', '#8c5527')
    mane = '#4a2c16'
    hoof = '#3a2a1e'
    far = lambda c: [seg((50, 80), (40, 94), 8.5, c), seg((40, 94), (28, 104), 6.5, c), seg((90, 80), (96, 96), 9, c), seg((96, 96), (84, 108), 6.5, c)]
    near = lambda c: [seg((46, 78), (30, 84), 9.5, c), seg((30, 84), (12, 80), 7, c), seg((96, 78), (108, 90), 11, c), seg((108, 90), (119, 97), 7, c)]
    body = lambda c: [ellipse(70, 72, 31, 14.5, c, rotate=-6), path('M38 74C34 62 30 52 24 42L36 34C44 46 52 56 58 64Z', c),
                      ellipse(28, 38, 9, 8, c), path('M24 32C18 36 12 42 8 50C7 54 10 57 14 56C20 54 28 50 34 44Z', c), ellipse(94, 76, 12, 11, c)]
    out = sh(far, ('#8c5527', '#6a3e1c'), 2) + [circle(28, 104, 3.6, hoof), circle(84, 108, 3.6, hoof)]
    out += [path('M98 64C110 60 118 64 124 74C118 72 112 72 106 76C104 72 102 70 98 70Z', mane)]
    out += sh(lambda c: body(c) + near(c), b)
    out += [circle(12, 80, 3.8, hoof), circle(119, 97, 3.8, hoof)]
    # the mane along the neck, the ear, the eye and the nostril
    out += [path('M33 30C42 38 50 52 58 62L54 64C46 54 38 44 30 36Z', mane), path('M28 32L30 21L37 30Z', b[1]),
            circle(25, 37, 2.4, INK), ellipse(11, 50, 2, 1.4, '#5a3418', None, -30), ellipse(66, 66, 16, 5, WHITE, .25, -8)]
    # a number cloth under the saddle
    out += [path('M62 58H86Q88 72 82 76H64Q60 70 62 58Z', WHITE), rect(68, 62, 10, 9, 2, '#e2483d')]
    return out
@reg('1f3c7')
def horse_racing(t, gender):
    """🏇 a jockey crouched forward on a galloping racehorse."""
    P = dict(head=(54, 28), s=(62, 42), h=(76, 56), e1=(48, 48), h1=(34, 50), e2=(54, 50), h2=(36, 52),
             k1=(64, 60), f1=(76, 68), k2=(66, 60), f2=(78, 68))
    rider = figure(t, 'n', P, cloth='yellow', pants='white', head_r=12, arm_t=8, leg_t=9.5, torso_t=18,
                   head_kw={'hair': 'none', 'hat': jockey_cap('red')})
    reins = [seg((34, 50), (24, 44), 2, '#3a3f4c')]
    return horse() + reins + rider

@reg('26f7')
def skier(t, gender):
    P = dict(head=(54, 34), s=(60, 54), h=(74, 72), e1=(52, 66), h1=(40, 68), e2=(66, 66), h2=(50, 72),
             k1=(56, 84), f1=(54, 104), k2=(68, 86), f2=(66, 104))
    skis = [seg((10, 106), (100, 112), 5, '#e2483d'), seg((12, 102), (6, 98), 5, '#e2483d'), seg((20, 110), (104, 116), 5, '#c22f3f')]
    poles = [seg((40, 68), (70, 118), 3, '#3a3f4c'), seg((50, 72), (82, 116), 3, '#3a3f4c')]
    spray = [circle(112, 104, 6, SNOW[0]), circle(120, 96, 4, SNOW[0]), circle(118, 112, 5, SNOW[0])]
    return spray + figure('', 'n', P, cloth='blue', pants='navy', head_kw={'hair': 'none', 'hat': beanie('red') + goggles()}) + poles + skis


@reg('1f3c2')
def snowboarder(t, gender):
    P = dict(head=(62, 26), s=(62, 48), h=(64, 72), sh1=(52, 48), e1=(38, 54), h1=(26, 48), sh2=(74, 48), e2=(90, 54), h2=(102, 46),
             hp1=(58, 74), k1=(44, 88), f1=(42, 106), hp2=(70, 74), k2=(84, 88), f2=(88, 104))
    board = sh(lambda c: [seg((18, 112), (110, 104), 9, c)], ('#ff8a2b', '#d6661a'), 2)
    spray = [circle(116, 100, 5, SNOW[0]), circle(122, 92, 3.5, SNOW[0])]
    return spray + figure(t, 'n', P, cloth='green', pants='navy', foot_dir=0, head_kw={'hair': 'none', 'hat': beanie('blue') + goggles()}) + board


@reg('1f3cc')
@role
def golfing(t, gd):
    P = dict(head=(56, 28), s=(60, 50), h=(66, 74), e1=(72, 46), h1=(84, 32), e2=(76, 54), h2=(84, 34),
             k1=(58, 96), f1=(54, 116), k2=(74, 96), f2=(78, 116))
    club = [seg((84, 32), (104, 6), 3.5, '#9aa3b0'), seg((104, 6), (112, 10), 6, '#3a3f4c')]
    ball_ = [circle(27, 113, 5, '#c9d0da'), circle(26, 112, 5, WHITE), rect(24, 116, 4, 4, 1, '#ffd23f')]
    return club + figure(t, gd, P, head_kw={'face': 'calm'}) + ball_ + scene_shadow(66, 119, 26)


@reg('1f3c4')
@role
def surfing(t, gd):
    P = dict(head=(60, 26), s=(62, 48), h=(66, 70), sh1=(54, 48), e1=(42, 52), h1=(28, 48), sh2=(70, 48), e2=(84, 50), h2=(96, 44),
             hp1=(62, 72), k1=(50, 84), f1=(46, 98), hp2=(70, 72), k2=(82, 84), f2=(86, 96))
    wave = [path('M70 128C70 90 92 62 120 58C132 58 136 70 128 76C118 70 106 76 104 92L104 128Z', '#2c8fd6'),
            path('M104 92C106 78 116 70 126 74C118 66 106 70 100 82Z', WHITE, .8)]
    board = sh(lambda c: [ellipse(64, 102, 50, 7, c, rotate=-5)], ('#ffd23f', '#e7a71b'), 2) + [ellipse(64, 102, 46, 2, '#f2445f', rotate=-5)]
    return wave + water(110, amp=4) + figure(t, gd, P, foot_dir=0, pants='teal') + board


@reg('1f6a3')
@role
def rowing(t, gd):
    hull = ('#e2483d', '#b8303f')
    oar = [seg((44, 74), (10, 116), 4, '#a46e3e'), ellipse(10, 116, 5, 10, '#a46e3e', rotate=35)]
    P = dict(head=(62, 38), s=(64, 60), h=(68, 86), e1=(54, 76), h1=(44, 74), e2=(60, 76), h2=(48, 72),
             k1=(52, 90), f1=(44, 96), k2=(52, 90), f2=(44, 96))
    boat = sh(lambda c: [path('M4 88H124Q120 112 98 112H30Q8 112 4 88Z', c)], hull) + [rect(4, 86, 120, 6, 3, '#ffd23f')]
    return figure(t, gd, P, cloth='orange', legs=False) + oar + boat + water(108, amp=3)


@reg('1f3ca')
@role
def swimming(t, gd):
    sk = skin_of(t)
    cl = C(GENDER_CLOTH[gd])
    hp = head(t, gd, hair='none', hat=swim_cap(cl) + goggles(), face='none', mid=mouth('o'))
    arm_ = arm([(66, 86), (82, 50), (104, 58)], sk, sk, 11, 7)
    drops = [drop(114, 76, 5, TEAR), drop(108, 90, 4, TEAR)]
    return arm_ + at_head(hp, 46, 74, 20) + water(86, amp=4) + drops


@reg('1f93d')
@role
def water_polo(t, gd):
    sk = skin_of(t)
    cl = C(GENDER_CLOTH[gd])
    cap_ = swim_cap(cl) + sh(lambda c: [circle(32, 62, 8, c), circle(96, 62, 8, c)], cl, 1.5)
    hp = head(t, gd, hair='none', hat=cap_, ears=False)
    arm_ = arm([(66, 92), (84, 64), (90, 34)], sk, sk, 11, 7)
    return arm_ + beach_ball(92, 22, 14) + at_head(hp, 52, 72, 20) + water(90, amp=4)


@reg('26f9')
@role
def bouncing_ball(t, gd):
    P = pose('walk', e1=(50, 62), h1=(40, 76), e2=(74, 58), h2=(84, 66))
    return figure(t, gd, P, pants=C(GENDER_CLOTH[gd]), sleeves=skin_of(t)) + basketball(34, 100, 11) + scene_shadow(60, 118, 26)


@reg('1f3cb')
@role
def weights(t, gd):
    P = dict(head=(64, 32), s=(64, 54), h=(64, 76), sh1=(52, 54), e1=(36, 40), h1=(32, 18), sh2=(76, 54), e2=(92, 40), h2=(96, 18),
             hp1=(58, 78), k1=(46, 96), f1=(44, 116), hp2=(70, 78), k2=(82, 96), f2=(84, 116))
    bar = [seg((8, 16), (120, 16), 4.5, '#7d8796')] + sh(lambda c: [rect(6, 2, 10, 30, 3, c), rect(112, 2, 10, 30, 3, c)], GREY, 2)
    return figure(t, gd, P, foot_dir=0, sleeves=skin_of(t)) + bar + scene_shadow(64, 119, 30)


def cyclist(t, gd, helmet='orange'):
    P = dict(head=(54, 26), s=(58, 46), h=(82, 62), e1=(48, 54), h1=(40, 58), e2=(52, 56), h2=(42, 58),
             k1=(64, 76), f1=(64, 100), k2=(76, 80), f2=(70, 104))
    return figure(t, gd, P, head_kw={'hat': bike_helmet(helmet)}, foot_dir=-1)


@reg('1f6b4')
@role
def biking(t, gd):
    return bicycle() + cyclist(t, gd)


@reg('1f6b5')
@role
def mountain_biking(t, gd):
    hill = sh(lambda c: [path('M-4 132V112Q40 104 64 96Q100 84 132 66V132Z', c)], ('#8bc34a', '#689f38'))
    rig = bicycle('#33b39a', '#2c3039', 18, 7) + cyclist(t, gd, 'green')
    return hill + [g('rotate(-14 64 100) translate(0 -6)', rig)]


@reg('1f938')
@role
def cartwheel(t, gd):
    P = dict(head=(64, 24), s=(64, 46), h=(64, 70), sh1=(52, 46), e1=(40, 32), h1=(30, 18), sh2=(76, 46), e2=(88, 32), h2=(98, 18),
             hp1=(58, 72), k1=(46, 92), f1=(36, 110), hp2=(70, 72), k2=(82, 92), f2=(92, 110))
    return [g('rotate(160 64 62)', figure(t, gd, P, foot_dir=0))] + scene_shadow(64, 120, 24)


def wrestler(t, gd, col):
    P = dict(head=(50, 34), s=(57, 52), h=(74, 72), e1=(44, 62), h1=(32, 56), e2=(48, 54), h2=(36, 46),
             k1=(62, 94), f1=(56, 116), k2=(84, 94), f2=(92, 116))
    return figure(t, gd, P, cloth=col, pants=col, sleeves=skin_of(t))


def wrestling_pair(t1, t2, g1, g2):
    return (place(mirror(wrestler(t1, g1, 'red')), -18, 16, .82) + place(wrestler(t2, g2, 'blue'), 22, 16, .82)
            + scene_shadow(64, 118, 44))


@reg('1f93c')
def wrestling(t, gender):
    gd = gender or 'n'
    return wrestling_pair(t, t, gd, gd)


@reg('1f93e')
@role
def handball(t, gd):
    P = dict(head=(54, 28), s=(60, 50), h=(68, 72), e1=(76, 36), h1=(84, 18), e2=(46, 56), h2=(34, 50),
             k1=(54, 90), f1=(62, 108), k2=(82, 86), f2=(94, 98))
    return figure(t, gd, P, pants=C(GENDER_CLOTH[gd]), sleeves=skin_of(t)) + beach_ball(90, 12, 10) + scene_shadow(64, 122, 20)


@reg('1f939')
@role
def juggling(t, gd):
    P = pose('stand', sh1=(53, 46), e1=(40, 56), h1=(34, 44), sh2=(75, 46), e2=(88, 56), h2=(94, 44))
    balls = (ball(28, 28, 7, '#f2445f', '#c22f3f') + ball(64, 7, 7, '#ffd23f', '#e7a71b') + ball(100, 28, 7, '#4a87e6', '#2f63bf'))
    return place(figure(t, gd, P, foot_dir=0), 7.7, 14, .88) + balls + scene_shadow(64, 120, 22)


# ---------------------------------------------------------------- resting

@reg('1f9d8')
@role
def lotus(t, gd):
    cl = C(GENDER_CLOTH[gd])
    pt = C('denim' if gd != 'w' else 'navy')
    P = dict(head=(64, 30), s=(64, 54), h=(64, 82), sh1=(52, 54), e1=(38, 72), h1=(30, 92), sh2=(76, 54), e2=(90, 72), h2=(98, 92),
             k1=(0, 0), f1=(0, 0), k2=(0, 0), f2=(0, 0))
    legs = lambda k: ''.join([seg((60, 92), (24, 100), 14, pt[k]), seg((68, 92), (104, 100), 14, pt[k]),
                              seg((36, 106), (88, 100), 13, pt[1]), seg((92, 106), (40, 100), 13, pt[k])])
    return figure(t, gd, P, legs=False, extra_far=[legs], head_kw={'face': 'serene'}) + scene_shadow(64, 118, 40)


@reg('1f6c0')
def bath(t, gender):
    tub = CLOTH['white']
    hp = head(t, 'n', face='serene')
    bubbles = [circle(x, y, r, WHITE, .95) for x, y, r in ((60, 72, 9), (74, 68, 11), (90, 72, 9), (104, 70, 8), (48, 76, 7))]
    tub_ = (sh(lambda c: [path('M6 72H122V84Q122 110 98 110H30Q6 110 6 84Z', c)], tub) + [rect(2, 68, 124, 9, 4.5, '#dfe4ea')]
            + [seg((26, 108), (20, 120), 6, '#ffc83a'), seg((102, 108), (108, 120), 6, '#ffc83a')])
    shower = [seg((112, 6), (112, 30), 4, '#9aa3b0'), seg((112, 6), (92, 6), 4, '#9aa3b0'), path('M80 14H102Q102 6 91 6Q80 6 80 14Z', '#9aa3b0')]
    return shower + at_head(hp, 40, 52, 22) + [path('M8 70H120V74H8Z', '#7cc6f2')] + bubbles + tub_


@reg('1f6cc')
def bed(t, gender):
    wood = ('#a46e3e', '#7d5129')
    blanket = ('#4a87e6', '#2f63bf')
    hp = head(t, 'n', face='calm')
    frame = sh(lambda c: [rect(4, 52, 12, 68, 5, c), rect(112, 72, 12, 48, 5, c), rect(4, 92, 120, 14, 4, c)], wood, 2)
    pillow = sh(lambda c: [ellipse(34, 80, 22, 10, c)], CLOTH['white'], 2)
    cover = sh(lambda c: [path('M44 74C64 64 96 66 116 76V96H44Z', c)], blanket) + [rect(44, 76, 18, 20, 4, '#7cb0f2')]
    zz = [path('M86 22H100L88 34H100V38H82L94 26H86Z', '#7d8796'), path('M104 6H114L106 14H114V17H100L108 9H104Z', '#7d8796')]
    return frame + pillow + at_head(hp, 36, 64, 16) + cover + zz
