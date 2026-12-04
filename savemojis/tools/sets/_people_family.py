"""SavEmojis Color — people: couples, families, people holding hands and the person symbols.

pair_or_family(units) draws every multi-person sequence ([(code, tone)...] from people.units_of) or the single-code
group emojis (💏 💑 👫 👪 👤 ...); it returns None for anything else.
"""

from kit import *  # noqa: F401,F403
from sets._people_engine import *  # noqa: F401,F403

GENDER = {'1f9d1': 'n', '1f468': 'm', '1f469': 'w', '1f9d2': 'cn', '1f466': 'cm', '1f467': 'cw'}
SECOND_CLOTH = {'n': 'orange', 'm': 'green', 'w': 'red'}


# ---------------------------------------------------------------- couples

def couple_bust(tone, gd, face='smile', cloth=None):
    return bust(tone, gd, face=face, cloth=cloth, long=True)


def heart_at(x, y, s):
    return [heart(x + 2, y + 2, s, HEART[1]), heart(x, y, s, HEART[0]), ellipse(x - s * .4, y - s * .45, s * .22, s * .13, WHITE, .6, -35)]


def couple(t1, t2, g1, g2):
    c2 = SECOND_CLOTH[g2] if g1 == g2 else None
    s = .62
    left = place(couple_bust(t1, g1), 38 - 64 * s, 40, s)
    right = place(couple_bust(t2, g2, cloth=c2), 90 - 64 * s, 40, s)
    return heart_at(64, 22, 17) + left + right


def kiss(t1, t2, g1, g2):
    c2 = SECOND_CLOTH[g2] if g1 == g2 else None
    s = .62
    left = [g('rotate(14 40 100)', place(couple_bust(t1, g1, 'kiss'), 40 - 64 * s, 40, s))]
    right = [g('rotate(-14 88 100)', place(mirror(couple_bust(t2, g2, 'kiss', c2)), 88 - 64 * s, 40, s))]
    return heart_at(64, 20, 14) + right + left


def hands_figure(t, gd, cloth=None):
    P = dict(POSES['stand'])
    P.update(e2=(84, 62), h2=(92, 72))
    return figure(t, gd, P, cloth=cloth, foot_dir=0)


def holding_hands(t1, t2, g1, g2):
    c2 = SECOND_CLOTH[g2] if g1 == g2 else None
    s = .86
    left = place(hands_figure(t1, g1), 38 - 64 * s, 14, s)
    right = place(mirror(hands_figure(t2, g2, c2)), 90 - 64 * s, 14, s)
    return right + left + [ellipse(64, 117, 48, 4.5, '#000000', .12)]


# ---------------------------------------------------------------- families

def family(members, tone=''):
    """members: genders, adults ('n', 'm', 'w') then children ('cn', 'cm', 'cw')."""
    adults = [m for m in members if not m.startswith('c')]
    kids = [m[1] for m in members if m.startswith('c')]
    kid_cloth = {'n': 'green', 'm': 'blue', 'w': 'pink'}
    out = []
    sa, sk = .6, .5
    if len(adults) == 2:
        ax = (38, 90)
        kx = {1: (64,), 2: (42, 86)}.get(len(kids), ())
    else:
        ax = (64,) if len(kids) == 2 else (44,)
        kx = {1: (92,), 2: (24, 104)}.get(len(kids), ())
    seen = set()
    for x, gd in zip(ax, adults):
        cloth = SECOND_CLOTH[gd] if gd in seen else None
        seen.add(gd)
        out += place(bust(tone, gd, cloth=cloth, long=True), x - 64 * sa, 6, sa)
    for i, (x, gd) in enumerate(zip(kx, kids)):
        cloth = kid_cloth[gd] if i == 0 or kids[0] != gd else {'n': 'yellow', 'm': 'teal', 'w': 'lilac'}[gd]
        out += place(bust(tone, gd, age='child', cloth=cloth, collar='round', long=True), x - 64 * sk, 62, sk)
    return out


# ---------------------------------------------------------------- person symbols

SIL = ('#8796ad', '#64738b')


def silhouette(col=SIL):
    return (sh(lambda c: [path('M10 132V118C10 100 30 88 50 86H78C98 88 118 100 118 118V132Z', c)], col)
            + sh(lambda c: [circle(64, 50, 30, c)], col) + [gloss(48, 32, 10, 5, -35, .4), gloss(30, 102, 9, 4, -25, .3)])


def busts():
    back = ('#a6b2c4', '#7f8ca1')
    return place(silhouette(back), 34, -6, .75) + place(silhouette(), -6, 22, .82)


def speaking_head():
    k = ('#5d6a80', '#3e4859')
    head_ = sh(lambda c: [path('M86 14C60 12 42 28 42 52L34 66Q32 70 38 72H42V80Q42 88 50 88H58L60 112H100L102 86C116 76 120 60 118 46C116 28 104 14 86 14Z', c)], k)
    waves = [band(36, 66, 10, 5, 150, 210, '#4fb3f0'), band(36, 66, 20, 5, 145, 215, '#4fb3f0'), band(36, 66, 30, 5, 140, 220, '#4fb3f0')]
    return head_ + [gloss(72, 30, 10, 5, -35, .35)] + waves


def hugging():
    a = ('#5b8ee6', '#3c6bc0')
    b = ('#ff9a4a', '#dd7426')
    back = sh(lambda c: [path('M60 132V108C60 92 72 82 86 80H96C112 82 124 92 124 108V132Z', c), circle(88, 50, 24, c)], b)
    front = sh(lambda c: [path('M4 132V108C4 92 16 82 30 80H42C58 82 70 92 70 108V132Z', c), circle(42, 50, 24, c)], a)
    arm_b = sh(lambda c: [seg((92, 98), (54, 96), 13, c), circle(52, 96, 7.5, c)], b)
    arm_a = sh(lambda c: [seg((30, 100), (82, 92), 13, c), circle(86, 92, 7.5, c)], a)
    return back + front + arm_b + arm_a + [gloss(34, 36, 8, 4, -35, .4), gloss(96, 36, 8, 4, -35, .4)]


def footprints():
    """👣 two bare footprints, one ahead of the other: the wide ball of the foot, the narrow arch, the round heel and
    five toes getting smaller towards the outside."""
    col = ('#8d6e63', '#6d4c41')
    sole = 'M0 -22C11 -23 15 -12 12 -2C10 6 7 12 8 21C9 31 4 37 -3 37C-11 37 -13 29 -11 21C-9 12 -14 4 -14 -6C-14 -17 -9 -22 0 -22Z'
    toes = ((-7.5, -30, 5.6), (1, -33.5, 4.3), (7.5, -32, 3.7), (12.5, -28, 3.2), (15.5, -22.5, 2.8))
    def foot(cx, cy, rot, mirror, c, off=0):
        s = -1 if mirror else 1
        tr = f'translate({cx + off} {cy + off}) rotate({rot}) scale({s} 1)'
        return [f'<g transform="{tr}">' + path(sole, c) + ''.join(circle(x, y, r, c) for x, y, r in toes) + '</g>']
    out = []
    for cx, cy, rot, m in ((42, 74, -12, True), (86, 52, 10, False)):
        out += foot(cx, cy, rot, m, col[1], 2.5) + foot(cx, cy, rot, m, col[0])
    return out


def fingerprint():
    col = '#5b8ee6'
    out = [ellipse(64, 66, 46, 56, '#e8f0fc')]
    for i, r in enumerate((8, 16, 24, 32, 40)):
        a0, a1 = (200 - i * 6, 520 - i * 10) if i % 2 == 0 else (160, 470)
        out.append(band(64, 70, r, 5, a0, min(a1, a0 + 340), col))
    return out + [gloss(42, 30, 10, 5, -35, .5)]


# ---------------------------------------------------------------- dispatch

SINGLES = {
    '1f48f': lambda t: kiss(t, t, 'n', 'n'),
    '1f491': lambda t: couple(t, t, 'n', 'n'),
    '1f46d': lambda t: holding_hands(t, t, 'w', 'w'),
    '1f46b': lambda t: holding_hands(t, t, 'w', 'm'),
    '1f46c': lambda t: holding_hands(t, t, 'm', 'm'),
    '1f46a': lambda t: family(['m', 'w', 'cn']),
    '1f464': lambda t: silhouette(),
    '1f465': lambda t: busts(),
    '1f5e3': lambda t: speaking_head(),
    '1fac2': lambda t: hugging(),
    '1f463': lambda t: footprints(),
    '1fac6': lambda t: fingerprint(),
}


def pair_or_family(units):
    codes = [u[0] for u in units]
    if len(units) == 1:
        f = SINGLES.get(codes[0])
        return f(units[0][1]) if f else None
    persons = [u for u in units if u[0] in GENDER]
    links = [c for c in codes if c not in GENDER]
    if len(persons) == 2 and links and persons[0] == units[0] and persons[1] == units[-1]:
        (c1, t1), (c2, t2) = persons
        g1, g2 = GENDER[c1], GENDER[c2]
        if links == ['2764', '1f48b']:
            return kiss(t1, t2, g1, g2)
        if links == ['2764']:
            return couple(t1, t2, g1, g2)
        if links == ['1f91d']:
            return holding_hands(t1, t2, g1, g2)
        if links == ['1f430']:
            from sets._people_poses import bunny_pair
            return bunny_pair(t1, t2, g1, g2)
        if links == ['1faef']:
            from sets._people_poses import wrestling_pair
            return wrestling_pair(t1, t2, g1, g2)
    if not links and len(units) >= 2 and all(not t for _, t in units):
        return family([GENDER[c] for c in codes])
    return None
