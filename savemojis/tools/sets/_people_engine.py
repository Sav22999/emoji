"""SavEmojis Color — people: the parametric engine.

Two building blocks, both drawn on the 128 grid:

- head(): a head with ears, hair, face, beard, glasses, hats (head centre 64,54, radius 32). It is the same head for
  every person: busts use it as it is, small figures scale it down with at_head();
- bust(): head + neck + shoulders (clothes colour, collar, slots for extras behind/over the body and in front);
- figure(): a small full-body figure from a pose (joint coordinates), facing left; mirror() makes the ➡️ variants.

Colours come in (base, shade) pairs; sh() draws the shade copy 3.5 units down-right under a part, so a darker rim shows
at the bottom right (STYLE.md).
"""

import math

from kit import *  # noqa: F401,F403

D = 3.5

# ---------------------------------------------------------------- palette

HAIRC = {
    'dark': ('#6b4226', '#4a2c16'),
    'black': ('#2c2320', '#191311'),
    'blond': ('#fbe08a', '#dfb24a'),
    'red': ('#e0602e', '#b2421a'),
    'white': ('#eef0f4', '#c3c8d2'),
    'grey': ('#b9bec8', '#8e95a2'),
}
CLOTH = {
    'teal': ('#33b39a', '#22856f'),
    'blue': ('#4a87e6', '#2f63bf'),
    'purple': ('#9a6be0', '#7348ba'),
    'red': ('#ef4a5b', '#c22f3f'),
    'white': ('#f5f7fa', '#c9d0da'),
    'black': ('#3a3f4c', '#22262f'),
    'navy': ('#2f4b86', '#1d305e'),
    'green': ('#57b847', '#3c8f30'),
    'darkgreen': ('#3d8a4a', '#2a6534'),
    'orange': ('#ff8a2b', '#d6661a'),
    'grey': ('#98a2b0', '#717b89'),
    'brown': ('#a46e3e', '#7d5129'),
    'yellow': ('#ffd23f', '#e7a71b'),
    'pink': ('#ff79a6', '#de4f7e'),
    'denim': ('#4e77b8', '#36588f'),
    'tan': ('#dcaa68', '#b88543'),
    'gold': ('#ffc83a', '#e0951a'),
    'sky': ('#7cc6f2', '#4a9fd6'),
    'lilac': ('#c49bf0', '#9a71cc'),
}
GENDER_CLOTH = {'n': 'teal', 'm': 'blue', 'w': 'purple'}
SHOE = ('#3a3f4c', '#22262f')


def C(name):
    return CLOTH[name] if isinstance(name, str) else name


def skin_of(tone):
    return TONES[tone]


def hair_default(tone):
    return HAIRC['black' if tone in ('1f3fe', '1f3ff') else 'dark']


# ---------------------------------------------------------------- helpers

def g(transform, parts):
    return f'<g transform="{transform}">' + ''.join(parts) + '</g>'


def place(parts, x=0, y=0, s=1, rot=0):
    t = f'translate({num(x)} {num(y)})'
    if rot:
        t += f' rotate({num(rot)})'
    if s != 1:
        t += f' scale({num(s)})'
    return [g(t, parts)]


def mirror(parts):
    return [g('translate(128 0) scale(-1 1)', parts)]


def sh(fn, pair, d=D):
    """A part with its shade copy (fn(colour) -> list of elements)."""
    return [g(f'translate({num(d)} {num(d)})', fn(pair[1]))] + list(fn(pair[0]))


def seg(a, b, t, fill, opacity=None):
    """A capsule (thick segment with round ends) from a to b."""
    length = math.hypot(b[0] - a[0], b[1] - a[1])
    angle = math.degrees(math.atan2(b[1] - a[1], b[0] - a[0]))
    return rect(a[0] - t / 2, a[1] - t / 2, length + t, t, t / 2, fill, opacity, rotate=(angle, a[0], a[1]))


def ring(cx, cy, r, t, fill, opacity=None):
    ro, ri = r + t / 2, r - t / 2
    d = (f'M{num(cx - ro)} {num(cy)}A{num(ro)} {num(ro)} 0 1 0 {num(cx + ro)} {num(cy)}A{num(ro)} {num(ro)} 0 1 0 {num(cx - ro)} {num(cy)}Z'
         f'M{num(cx - ri)} {num(cy)}A{num(ri)} {num(ri)} 0 1 1 {num(cx + ri)} {num(cy)}A{num(ri)} {num(ri)} 0 1 1 {num(cx - ri)} {num(cy)}Z')
    return path(d, fill, opacity)


def poly(pts, fill, r=0, opacity=None):
    if r:
        return path(rounded_polygon(pts, r), fill, opacity)
    return path('M' + 'L'.join(f'{num(x)} {num(y)}' for x, y in pts) + 'Z', fill, opacity)


def sparkle(cx, cy, s, fill='#ffd84d'):
    d = f'M0-1Q.12-.12 1 0Q.12 .12 0 1Q-.12 .12-1 0Q-.12-.12 0-1Z'
    return path(d, fill, transform=f'translate({num(cx)} {num(cy)}) scale({num(s)})')


def star(cx, cy, r, fill, inner=.45, rot=-90):
    return path(rounded_polygon(star_points(cx, cy, r, r * inner, 5, rot), r * .12), fill)


# ---------------------------------------------------------------- faces (head coordinates)

EY = 58
EXS = (52, 76)


def eyes(kind='open', y=EY, color=INK):
    out = []
    for x in EXS:
        if kind == 'open':
            out += [ellipse(x, y, 4.6, 6, color), circle(x + 1.6, y - 2.4, 1.9, WHITE, .95)]
        elif kind == 'big':
            out += [ellipse(x, y, 5.2, 6.8, color), circle(x + 1.8, y - 2.6, 2.2, WHITE, .95)]
        elif kind == 'happy':      # closed, smiling arcs
            out.append(band(x, y + 3, 5, 4, 200, 340, color))
        elif kind == 'closed':     # closed, relaxed (cup shape)
            out.append(band(x, y - 3, 5, 4, 25, 155, color))
        elif kind == 'x':
            out += [seg((x - 4, y - 4), (x + 4, y + 4), 3.6, color), seg((x - 4, y + 4), (x + 4, y - 4), 3.6, color)]
        elif kind == 'dot':
            out.append(circle(x, y, 4, color))
    return out


def brows(kind, y=44, color=INK):
    if kind == 'sad':
        return [rect(44, y, 14, 4.2, 2.1, color, rotate=(-14, 51, y + 2)), rect(70, y, 14, 4.2, 2.1, color, rotate=(14, 77, y + 2))]
    if kind == 'angry':
        return [rect(43, y + 2, 15, 4.6, 2.3, color, rotate=(20, 50, y + 4)), rect(70, y + 2, 15, 4.6, 2.3, color, rotate=(-20, 78, y + 4))]
    if kind == 'up':
        return [band(52, y + 6, 7, 3.8, 215, 325, color), band(76, y + 6, 7, 3.8, 215, 325, color)]
    return []


def mouth(kind='smile', color=INK):
    if kind == 'smile':
        return [band(64, 63, 10, 4.6, 32, 148, color)]
    if kind == 'small':
        return [band(64, 66, 7, 4.2, 35, 145, color)]
    if kind == 'grin':
        return [path('M53 66H75C75 74 70 79 64 79C58 79 53 74 53 66Z', MOUTH), path('M55 66H73C73 69 72 70 71 70H57C56 70 55 69 55 66Z', WHITE),
                ellipse(64, 75.5, 5, 2.6, TONGUE)]
    if kind == 'frown':
        return [band(64, 79, 8.5, 4.6, 215, 325, color)]
    if kind == 'pout':
        return [band(64, 78, 6, 4.4, 220, 320, color), ellipse(64, 72, 3, 2, color)]
    if kind == 'neutral':
        return [rect(57, 69, 14, 4.6, 2.3, color)]
    if kind == 'o':
        return [ellipse(64, 72, 4.5, 5.5, MOUTH)]
    if kind == 'kiss':
        return [ellipse(64, 70, 4.5, 3.6, '#d9435a'), ellipse(64, 70, 1.6, 1, MOUTH)]
    if kind == 'fangs':
        return [path('M53 66H75C75 73 70 77 64 77C58 77 53 73 53 66Z', MOUTH), path('M56 66L58.5 72L61 66Z', WHITE),
                path('M67 66L69.5 72L72 66Z', WHITE)]
    if kind == 'zombie':
        return [path('M52 68Q58 64 64 68Q70 72 76 68L76 72Q70 76 64 72Q58 68 52 72Z', MOUTH)]
    if kind == 'none':
        return []
    return []


def blush():
    return [ellipse(43, 70, 5.5, 3.2, BLUSH, .45), ellipse(85, 70, 5.5, 3.2, BLUSH, .45)]


FACES = {
    'smile': lambda: eyes() + mouth('smile'),
    'grin': lambda: eyes() + mouth('grin'),
    'happy': lambda: eyes('happy') + mouth('grin'),
    'calm': lambda: eyes('closed') + mouth('small'),
    'serene': lambda: eyes('closed') + mouth('smile'),
    'frown': lambda: brows('sad') + eyes() + mouth('frown'),
    'pout': lambda: brows('angry') + eyes() + mouth('pout'),
    'angry': lambda: brows('angry') + eyes() + mouth('frown'),
    'neutral': lambda: eyes() + mouth('neutral'),
    'shrug': lambda: brows('up', 40) + eyes() + mouth('neutral'),
    'o': lambda: brows('up', 40) + eyes() + mouth('o'),
    'kiss': lambda: eyes('closed') + mouth('kiss'),
    'baby': lambda: eyes('big', 60) + mouth('small') + blush(),
    'fangs': lambda: brows('angry') + eyes() + mouth('fangs'),
    'zombie': lambda: eyes('dot') + mouth('zombie'),
    'sweat': lambda: eyes('closed') + mouth('neutral'),
    'none': lambda: [],
}


# ---------------------------------------------------------------- hair (head coordinates)

def _curly_cap(c, n=9, r=10.5, rad=30, a0=180, a1=360, cy=50):
    def f(col):
        out = [path('M30 60C27 34 42 16 64 16C86 16 101 34 98 60L94 60C92 50 88 44 80 42C70 46 56 46 46 42C38 46 35 52 34 60Z', col)]
        for i in range(n):
            a = a0 + (a1 - a0) * i / (n - 1)
            x, y = polar(64, cy, rad, a)
            out.append(circle(x, y, r, col))
        return out
    return sh(f, c)


def _curly_back(c):
    def f(col):
        out = [path('M30 52C30 26 46 16 64 16C82 16 98 26 98 52L100 96C100 102 94 104 88 104H40C34 104 28 102 28 96Z', col)]
        for x, y in ((28, 50), (24, 66), (24, 82), (28, 98), (100, 50), (104, 66), (104, 82), (100, 98), (42, 104), (64, 106), (86, 104)):
            out.append(circle(x, y, 10, col))
        return out
    return sh(f, c)


HAIR_FRONT = {
    'short': 'M30 60C27 34 42 15 66 15C88 15 101 31 98 58L94 60C92 50 88 43 82 40C70 44 52 43 40 36C36 44 34 52 34 60Z',
    'mid': 'M28 68C23 34 40 13 66 13C90 13 105 32 100 68L95 68C94 56 91 47 85 42C72 48 50 47 40 38C37 47 35 57 34 68Z',
    'part': 'M30 64C27 32 44 15 64 15C84 15 101 32 98 64C95 53 89 45 79 40C72 37 67 32 64 27C61 32 56 37 49 40C39 45 33 53 30 64Z',
    'tight': 'M31 56C30 32 44 17 64 17C84 17 98 32 97 56C94 46 86 38 76 36C70 35 66 32 64 29C62 32 58 35 52 36C42 38 34 46 31 56Z',
    'slick': 'M30 60C27 34 42 15 64 15C86 15 101 34 98 60L94 60C92 48 86 41 77 39L64 47L51 39C42 41 36 48 34 60Z',
    'spiky': 'M30 62C28 44 30 30 36 22L40 30L46 12L54 24L64 8L72 24L82 12L88 30L94 22C100 32 100 46 98 62L94 62C92 52 88 44 82 42C70 46 56 46 46 42C38 46 35 54 34 62Z',
}
LONG_BACK = 'M28 52C28 24 44 13 64 13C84 13 100 24 100 52L104 98C104 105 98 108 92 107L36 107C30 108 24 105 24 98Z'
BOB_BACK = 'M28 52C28 24 44 13 64 13C84 13 100 24 100 52L101 82C101 88 96 90 90 89L38 89C32 90 27 88 27 82Z'
BEARD = 'M31 52L36 52C37 66 42 74 50 76C56 78 72 78 78 76C86 74 91 66 92 52L97 52C98 84 82 99 64 99C46 99 30 84 31 52Z'
MOUSTACHE = 'M64 66C58 62 50 63 47 69C53 68 58 70 64 69C70 70 75 68 81 69C78 63 70 62 64 66Z'


def hair_parts(style, c):
    """(behind the head, over the head) for a hair style in colour pair c."""
    back, front = [], []
    p = lambda d: (lambda col: [path(d, col)])
    if style in HAIR_FRONT:
        front = sh(p(HAIR_FRONT[style]), c)
    elif style == 'long':
        back = sh(p(LONG_BACK), c)
        front = sh(p(HAIR_FRONT['part']), c)
    elif style == 'bob':
        back = sh(p(BOB_BACK), c)
        front = sh(p(HAIR_FRONT['part']), c)
    elif style == 'ponytail':
        back = sh(lambda col: [path('M86 30C104 30 112 50 108 72C106 84 98 92 94 88C100 74 98 56 86 46Z', col)], c)
        front = sh(p(HAIR_FRONT['part']), c)
    elif style == 'bun':
        back = sh(lambda col: [circle(64, 14, 12, col)], c)
        front = sh(p(HAIR_FRONT['tight']), c)
    elif style == 'pigtails':
        back = sh(lambda col: [circle(25, 70, 12, col), circle(103, 70, 12, col)], c)
        front = sh(p(HAIR_FRONT['part']), c) + [circle(31, 62, 4, '#ff6f9a'), circle(97, 62, 4, '#ff6f9a')]
    elif style == 'curly':
        front = _curly_cap(c)
    elif style == 'curlylong':
        back = _curly_back(c)
        front = _curly_cap(c)
    elif style == 'curl':
        front = sh(lambda col: [band(68, 24, 6.5, 5, 150, 440, col), circle(58, 22, 4, col)], c)
    elif style == 'balding':
        front = sh(lambda col: [ellipse(33, 52, 7, 12, col, rotate=10), ellipse(95, 52, 7, 12, col, rotate=-10)], c)
    return back, front


def auto_hair(gender, age):
    if age == 'baby':
        return 'curl'
    if age == 'child':
        return {'n': 'mid', 'm': 'short', 'w': 'pigtails'}[gender]
    if age == 'older':
        return {'n': 'mid', 'm': 'balding', 'w': 'bun'}[gender]
    return {'n': 'mid', 'm': 'short', 'w': 'long'}[gender]


def glasses(color='#3a3f4c'):
    return [ring(52, 58, 9, 3.4, color), ring(76, 58, 9, 3.4, color), rect(60, 56, 8, 3.4, 1.7, color),
            ellipse(50, 55, 3.5, 2, WHITE, .5, -30), ellipse(74, 55, 3.5, 2, WHITE, .5, -30)]


def head(tone='', gender='n', hair=None, color=None, age='adult', face=None, beard=False, moustache=False,
         specs=False, back=(), front=(), skin=None, ears=True, shape='round', mid=(), gloss_on=True, hat=()):
    """The head unit (centre 64,54 r 32). back: drawn behind everything; mid: after the face (masks, beards);
    front: after the hair (hats, glasses...)."""
    sk = skin or skin_of(tone)
    style = hair or auto_hair(gender, age)
    col = color or (HAIRC['white'] if age == 'older' else hair_default(tone))
    if isinstance(col, str):
        col = HAIRC[col]
    hb, hf = hair_parts(style, col)
    out = list(back) + hb
    if shape == 'round':
        if ears:
            out += sh(lambda c: [circle(32, 60, 7, c), circle(96, 60, 7, c)], sk)
        out += sh(lambda c: [circle(64, 54, 32, c)], sk)
    elif shape == 'oval':
        out += sh(lambda c: [ellipse(64, 58, 23, 27, c)], sk)
    out += FACES[face or ('baby' if age == 'baby' else 'smile')]()
    if beard:
        out += sh(lambda c: [path(BEARD, c)], col, 2.5)
    if moustache:
        out += sh(lambda c: [path(MOUSTACHE, c)], col, 2)
    out += list(mid)
    out += hf
    out += list(hat)
    if specs:
        out += glasses()
    out += list(front)
    if gloss_on:
        out.append(gloss(47, 30, 9, 4.5, -35, .45))
    return out


def at_head(parts, x, y, r):
    """Moves a head unit to centre (x, y) with radius r."""
    s = r / 32
    return [g(f'translate({num(x - 64 * s)} {num(y - 54 * s)}) scale({num(s)})', parts)]


# ---------------------------------------------------------------- busts

BODY = {
    'adult': 'M12 132L12 116C12 98 30 90 46 88L82 88C98 90 116 98 116 116L116 132Z',
    'child': 'M22 132L22 118C22 105 36 97 50 96L78 96C92 97 106 105 106 118L106 132Z',
    'baby': 'M30 132C30 112 44 104 64 104C84 104 98 112 98 132Z',
    'adult-long': 'M12 240L12 116C12 98 30 90 46 88L82 88C98 90 116 98 116 116L116 240Z',
    'child-long': 'M22 240L22 118C22 105 36 97 50 96L78 96C92 97 106 105 106 118L106 240Z',
}
HEAD_POS = {'adult': (64, 54, 32), 'older': (64, 54, 32), 'child': (64, 56, 33), 'baby': (64, 60, 38)}


def bust(tone='', gender='n', age='adult', cloth=None, collar='v', behind=(), over_body=(), front=(), headx=0, heady=0,
         head_parts=None, long=False, **head_kw):
    """Head + neck + shoulders. collar: 'v', 'round', 'none'. long: the body goes far down (for groups)."""
    sk = skin_of(tone) if 'skin' not in head_kw else head_kw['skin']
    cl = C(cloth or GENDER_CLOTH[gender])
    hx, hy, hr = HEAD_POS[age]
    hx, hy = hx + headx, hy + heady
    kind = age if age in BODY else 'adult'
    out = list(behind)
    out += sh(lambda c: [rect(53, 74 + hy - 54, 22, 22, 8, c)], (sk[1], sk[1]))
    out += sh(lambda c: [path(BODY[kind + ('-long' if long else '')], c)], cl)
    top = {'adult': 88, 'child': 96, 'baby': 104}[kind]
    if collar == 'v':
        out.append(path(f'M54 {top - 1}L64 {top + 11}L74 {top - 1}Z', sk[1]))
    elif collar == 'round':
        out.append(path(f'M53 {top - 1}C54 {top + 6} 74 {top + 6} 75 {top - 1}Z', sk[1]))
    # the shine sits on the shoulder, which is narrower for a child or a baby (it must stay on the body)
    out.append(gloss({'adult': 30, 'child': 38, 'baby': 47}[kind], top + 14, 9, 4, -25, .3))
    out += list(over_body)
    hp = head_parts if head_parts is not None else head(tone, gender, age=age, **head_kw)
    out += at_head(hp, hx, hy, hr) if (hx, hy, hr) != (64, 54, 32) else hp
    out += list(front)
    return out


def arm(points, cl, sk, t=15, hand_r=8.5, hand_at=None):
    """An arm along points (shoulder ... hand) with sleeve colour cl and a round hand."""
    def f(col, hcol):
        out = [seg(points[i], points[i + 1], t, col) for i in range(len(points) - 1)]
        hx, hy = hand_at or points[-1]
        out.append(circle(hx, hy, hand_r, hcol))
        return out
    return [g(f'translate({D} {D})', f(cl[1], sk[1]))] + f(cl[0], sk[0])


def hand(x, y, r, sk, rot=0, fingers=True):
    """A small open hand (palm + thumb)."""
    def f(c):
        out = [ellipse(x, y, r, r * 1.1, c, rotate=rot)]
        if fingers:
            tx, ty = polar(x, y, r * .95, rot + 200)
            out.append(ellipse(tx, ty, r * .38, r * .55, c, rotate=rot + 110))
        return out
    return sh(f, sk, 2.5)


# ---------------------------------------------------------------- small full-body figures

POSES = {
    # head; s / h = top and bottom of the torso; sh1/sh2, hp1/hp2 = shoulders and hips (default s, h);
    # e1/h1 = near elbow and hand, e2/h2 = far arm; k1/f1 = near knee and foot, k2/f2 = far leg. Facing left.
    'stand': dict(head=(64, 21), s=(64, 45), h=(64, 70), sh1=(53, 46), e1=(48, 62), h1=(47, 78), sh2=(75, 46), e2=(80, 62),
                  h2=(81, 78), hp1=(58, 72), k1=(57, 94), f1=(56, 114), hp2=(70, 72), k2=(71, 94), f2=(72, 114)),
    'walk': dict(head=(58, 21), s=(61, 45), h=(64, 72), e1=(54, 61), h1=(45, 73), e2=(70, 60), h2=(79, 71),
                 k1=(56, 94), f1=(47, 114), k2=(71, 94), f2=(80, 112)),
    'run': dict(head=(50, 22), s=(56, 45), h=(66, 71), e1=(45, 56), h1=(36, 46), e2=(70, 58), h2=(84, 62),
                k1=(47, 84), f1=(52, 106), k2=(80, 88), f2=(96, 100)),
    'kneel': dict(head=(58, 38), s=(61, 61), h=(66, 86), e1=(54, 76), h1=(48, 90), e2=(70, 76), h2=(66, 92),
                  k1=(52, 108), f1=(86, 112), k2=(56, 108), f2=(90, 112)),
    'sit': dict(head=(62, 21), s=(64, 45), h=(70, 72), e1=(60, 62), h1=(50, 72), e2=(72, 62), h2=(62, 74),
                k1=(46, 74), f1=(44, 98), k2=(50, 76), f2=(48, 100)),
}


def figure(tone='', gender='n', pose='stand', cloth=None, pants=None, sleeves=None, shoes=SHOE, head_r=16.5, head_kw=None,
           dress=None, behind=(), front=(), arm_t=10.5, leg_t=12.5, torso_t=25, skin=None, head_parts=None, hands=True,
           extra_near=(), extra_far=(), feet=True, legs=True, d=2.5, foot_dir=-1):
    """A small full-body figure facing left. pose: a POSES name or a dict of joints.
    extra_far / extra_near: callables k -> element (k = 0 base colours, 1 shade) drawn before the body / before the
    near arm."""
    P = dict(POSES[pose]) if isinstance(pose, str) else dict(pose)
    for a, b in (('sh1', 's'), ('sh2', 's'), ('hp1', 'h'), ('hp2', 'h')):
        P.setdefault(a, P[b])
    sk = skin or skin_of(tone)
    cl = C(cloth or GENDER_CLOTH[gender])
    pt = C(pants or ('denim' if gender != 'w' else 'navy'))
    sl = C(sleeves) if sleeves else cl

    def shoe(f, k):
        return seg(f, (f[0] + 6 * foot_dir, f[1] + .5), leg_t * .7, shoes[k])

    def parts(k):
        out = [e(k) for e in extra_far]
        out += [seg(P['sh2'], P['e2'], arm_t, sl[1]), seg(P['e2'], P['h2'], arm_t, sl[1])]
        if hands:
            out.append(circle(*P['h2'], arm_t * .6, sk[1]))
        if legs:
            out += [seg(P['hp2'], P['k2'], leg_t, pt[1]), seg(P['k2'], P['f2'], leg_t, pt[1])]
            if feet:
                out.append(shoe(P['f2'], 1))
            out += [seg(P['hp1'], P['k1'], leg_t, pt[k]), seg(P['k1'], P['f1'], leg_t, pt[k])]
            if feet:
                out.append(shoe(P['f1'], k))
        out.append(seg(P['s'], P['h'], torso_t, cl[k]))
        if dress:
            out.append(dress(k))
        out += [e(k) for e in extra_near]
        out += [seg(P['sh1'], P['e1'], arm_t, sl[k]), seg(P['e1'], P['h1'], arm_t, sl[k])]
        if hands:
            out.append(circle(*P['h1'], arm_t * .6, sk[k]))
        return out

    out = list(behind)
    out.append(g(f'translate({d} {d})', parts(1)))
    out += parts(0)
    hk = dict(head_kw or {})
    hp = head_parts if head_parts is not None else head(tone, gender, skin=skin, **hk)
    out += at_head(hp, P['head'][0], P['head'][1], head_r)
    out += list(front)
    return out


def skirt(P, cl, w=15, drop=22, top=8):
    """A dress / skirt drawn from the hips (for figure(dress=...))."""
    hx, hy = P['h']
    return lambda k: poly([(hx - 9, hy - top), (hx + 9, hy - top), (hx + w, hy + drop), (hx - w, hy + drop)], C(cl)[k], 5)


# ---------------------------------------------------------------- misc shapes

def wheel(cx, cy, r, t, tire='#3a3f4c', hub='#c9d0da', spokes=True):
    out = [ring(cx, cy, r, t, tire)]
    if spokes:
        for a in (0, 60, 120):
            p0, p1 = polar(cx, cy, r - t / 2, a), polar(cx, cy, r - t / 2, a + 180)
            out.append(seg(p0, p1, 2, hub))
    out.append(circle(cx, cy, max(2.5, t * .55), hub))
    return out


def water(y=100, color=('#4fb3f0', '#2c8fd6'), amp=5, n=4, bottom=128):
    """A wavy water band from y to the bottom."""
    w = 128 / n
    d = f'M-4 {y}'
    for i in range(n):
        x0 = i * w
        d += f'Q{num(x0 + w / 4)} {num(y - amp)} {num(x0 + w / 2)} {y}T{num(x0 + w)} {y}'
    d += f'L132 {y}V{bottom}H-4Z'
    return [path(d, color[1], transform='translate(0 3)'), path(d, color[0]), ellipse(28, y + 8, 12, 2.5, WHITE, .45)]
