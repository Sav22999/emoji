"""SavEmojis Color — body parts (see hands.py): arms, legs, ear, nose, brain, organs, teeth, eyes, mouth."""

import math

from kit import *  # noqa: F401,F403
from sets._hands_engine import I, R, S, T, chain, place, mix, render, skin, band_d, SHADE_OFF, FLIP_X
from sets._hands_closed import side_fist

SH = f'translate({SHADE_OFF[0]} {SHADE_OFF[1]})'
METAL = ('#b9c4d3', '#8896ab', '#dfe6ef', '#7a879c')
METAL_DARK = ('#6f7d93', '#55617a')
BRAIN = ('#f7a3b7', '#df7792')
ORGAN = ('#e2475a', '#b32c42')
VEIN = ('#5a8fe2', '#3d6cc2')
LUNG = ('#f58da2', '#d8647e')
TRACHEA = ('#f7d9de', '#dfb2bc')
IVORY = ('#fbf9f3', '#d6d9e2')
BONE = ('#f4ead6', '#d5c3a2')
LIPS = ('#ec4a5f', '#c22f46')
TONGUE_C = ('#f26b80', '#cf4660')
IRIS = ('#6a4120', '#4a2b12')


def sp(d, colors, opacity=None):
    """A path with its shade copy under it."""
    return [path(d, colors[1], transform=SH), path(d, colors[0], opacity)]


def scap(x0, y0, x1, y1, w, colors, shade=True):
    """A capsule from (x0, y0) to (x1, y1)."""
    L = math.hypot(x1 - x0, y1 - y0)
    ang = math.degrees(math.atan2(y1 - y0, x1 - x0))
    out = []
    if shade:
        out.append(rect(x0 - w / 2 + SHADE_OFF[0], y0 - w / 2 + SHADE_OFF[1], L + w, w, w / 2, colors[1],
                        rotate=(ang, x0 + SHADE_OFF[0], y0 + SHADE_OFF[1])))
    out.append(rect(x0 - w / 2, y0 - w / 2, L + w, w, w / 2, colors[0], rotate=(ang, x0, y0)))
    return out


def sc(cx, cy, r, colors):
    return [circle(cx + SHADE_OFF[0], cy + SHADE_OFF[1], r, colors[1]), circle(cx, cy, r, colors[0])]


def se(cx, cy, rx, ry, colors, rot=0):
    return [ellipse(cx + SHADE_OFF[0], cy + SHADE_OFF[1], rx, ry, colors[1], rotate=rot), ellipse(cx, cy, rx, ry, colors[0], rotate=rot)]


def fist(colors, box):
    """The side fist (fingers towards the left, thumb folded over them), fitted in box."""
    h = side_fist('fold')
    return render(h, place(h, I, box), colors)


# ---------------------------------------------------------------- arms and legs

ARM_D = 'M4 98C16 96 26 72 50 70C68 68 80 78 86 88L108 100C118 108 112 123 98 123H4Z'


def biceps(tone='', metal=False):
    c = METAL if metal else skin(tone)
    out = scap(100, 108, 88, 48, 30, c) + sp(ARM_D, c)
    if metal:
        out += [path(band_d(54, 108, 30, 4, 205, 300), METAL_DARK[0]), rect(78, 70, 28, 6, 3, METAL_DARK[0], rotate=(-78, 92, 73))]
        out += sc(100, 102, 9, METAL_DARK) + [circle(97.5, 99.5, 3, WHITE, .5)]
    else:
        out += [path(band_d(52, 104, 22, 5, 215, 290), c[1], .7)]
    out += [gloss(40, 80, 12, 5, -25, .5), gloss(84, 70, 3.5, 9, 10, .4)]
    out += fist(c, (60, 4, 118, 54))
    if metal:
        out += [circle(66, 110, 3, METAL_DARK[1]), circle(26, 112, 3, METAL_DARK[1])]
    return out


def leg(tone=''):
    c = skin(tone)
    out = scap(42, 10, 74, 62, 36, c) + scap(74, 62, 54, 102, 30, c)
    foot = 'M38 92C44 88 58 88 66 94L104 104C116 107 118 120 106 121L44 121C34 121 32 100 38 92Z'
    out += sp(foot, c)
    out += [gloss(46, 24, 6, 12, -30, .45), gloss(52, 104, 6, 3, -15, .35)]
    return out


def mech_leg():
    c = METAL
    out = scap(42, 8, 72, 58, 32, c) + scap(72, 62, 56, 100, 18, METAL_DARK)
    foot = 'M40 98C46 94 58 94 66 98L104 104C116 106 118 120 106 121L44 121C34 121 34 104 40 98Z'
    out += sp(foot, c)
    out += sc(72, 60, 14, METAL_DARK) + sc(72, 60, 7, c)
    out += [rect(40, 18, 26, 5, 2.5, METAL_DARK[0], rotate=(58, 53, 20.5)), circle(48, 112, 3, METAL_DARK[1]),
            circle(96, 112, 3, METAL_DARK[1]), gloss(46, 20, 5, 12, -32, .5), circle(69, 57, 2.5, WHITE, .6)]
    return out


def foot(tone=''):
    """A foot seen from above: heel at the bottom, five toes at the top."""
    c = skin(tone)
    sole = 'M40 52C40 34 58 30 72 32C90 34 98 46 96 66C94 84 86 96 84 108C82 120 70 124 60 122C48 120 44 108 44 96C44 82 40 70 40 52Z'
    out = sp(sole, c)
    for x, y, r in ((47, 26, 11), (66, 18, 8.5), (80, 20, 7.5), (91, 27, 6.8), (99, 37, 6)):
        out += [circle(x + 2.5, y + 3, r, c[1]), circle(x, y, r, c[0]), ellipse(x, y - r * .25, r * .55, r * .45, c[2], .9)]
    out += [gloss(54, 58, 7, 16, 10, .45)]
    return out


# ---------------------------------------------------------------- head parts

EAR_D = ('M58 10C88 8 106 30 104 56C102 76 88 84 82 96C76 110 68 120 54 120C40 120 32 110 32 100C32 92 40 90 42 84'
         'C44 76 34 70 32 56C28 30 38 12 58 10Z')


def ear(tone='', aid=False):
    c = skin(tone)
    inner = 'M58 30C76 28 88 42 86 58C84 70 74 74 70 84C66 92 60 96 54 94C62 86 64 78 58 72C52 66 48 58 52 48C54 40 52 32 58 30Z'
    fold = 'M54 46C62 42 72 48 70 58C69 64 62 66 60 62C64 58 62 52 56 52C52 52 50 48 54 46Z'
    out = sp(EAR_D, c) + [path(inner, c[1]), path(fold, mix(c[1], '#000000', .12)), gloss(48, 26, 10, 5, -35, .5)]
    if aid:
        out += [path('M92 22C112 26 120 48 112 70L100 70C106 52 104 36 92 32Z', '#7d8ba3', transform=SH),
                path('M92 22C112 26 120 48 112 70L100 70C106 52 104 36 92 32Z', '#a8b6cc'),
                path(band_d(84, 72, 22, 5, 20, 120), '#7d8ba3'), circle(72, 90, 6, '#4f5d78'), circle(70.5, 88.5, 2, WHITE, .6),
                ellipse(104, 34, 3, 6, WHITE, .5, -20)]
    return out


def nose(tone=''):
    c = skin(tone)
    d = ('M57 10C61 6 67 6 71 10C75 32 80 52 88 66C104 76 108 100 92 106C84 114 72 114 64 110C56 114 44 114 36 106'
         'C20 100 24 76 40 66C48 52 53 32 57 10Z')
    hole = mix(c[1], '#3a1a08', .45)
    out = sp(d, c)
    out += [ellipse(51, 101, 7, 4.5, hole, rotate=-12), ellipse(77, 101, 7, 4.5, hole, rotate=12),
            path(band_d(42, 92, 13, 4.5, 190, 285), c[1]), path(band_d(86, 92, 13, 4.5, 255, 350), c[1]),
            gloss(60, 30, 3.5, 13, 10, .5), ellipse(62, 82, 9, 6, WHITE, .3, -20)]
    return out


def brain():
    c = BRAIN
    d = ('M30 40C30 22 48 14 60 20C68 10 88 12 92 24C108 22 120 36 116 52C124 62 120 80 108 84C108 98 94 106 82 102'
         'C76 112 58 112 52 104C40 108 26 100 26 88C12 82 10 62 20 54C16 46 22 40 30 40Z')
    out = sp(d, c)
    k = c[1]
    for cx, cy, r, a0, a1 in ((44, 44, 12, 160, 320), (82, 40, 12, 200, 350), (40, 76, 12, 110, 270), (90, 74, 13, 270, 420),
                              (64, 92, 10, 20, 160), (100, 56, 8, 240, 380)):
        out.append(path(band_d(cx, cy, r, 5, a0, a1), k))
    out += [rect(61, 22, 6, 80, 3, k), gloss(44, 30, 12, 6, -30, .5)]
    return out


def anatomical_heart():
    out = scap(52, 34, 46, 8, 14, VEIN) + scap(74, 34, 80, 12, 16, ORGAN) + scap(80, 12, 102, 14, 14, ORGAN)
    d = ('M44 30C58 26 72 30 82 34C104 30 118 50 110 72C102 96 80 112 66 122C60 118 48 108 40 94C28 78 24 58 30 44'
         'C32 36 38 32 44 30Z')
    out += sp(d, ORGAN)
    out += scap(40, 30, 26, 18, 12, VEIN)
    out += [path(band_d(96, 92, 34, 5, 190, 240), ORGAN[1]), path(band_d(30, 70, 30, 5, -30, 20), ORGAN[1]),
            gloss(52, 48, 13, 7, -35, .5)]
    return out


def lungs():
    out = scap(64, 6, 64, 50, 12, TRACHEA) + scap(64, 48, 48, 62, 10, TRACHEA) + scap(64, 48, 80, 62, 10, TRACHEA)
    left = 'M50 34C30 30 14 56 14 86C14 108 24 120 38 118C50 116 56 106 56 92L56 48C56 40 54 35 50 34Z'
    right = 'M78 34C98 30 114 56 114 86C114 108 104 120 90 118C78 116 72 106 72 92L72 48C72 40 74 35 78 34Z'
    out = sp(left, LUNG) + sp(right, LUNG) + out
    out += [path(band_d(30, 92, 16, 4, 300, 360), LUNG[1]), path(band_d(98, 92, 16, 4, 180, 240), LUNG[1]),
            gloss(30, 54, 6, 12, 25, .5), gloss(94, 54, 5, 10, 25, .4)]
    return out


def tooth():
    d = ('M30 22C42 12 54 16 64 22C74 16 86 12 98 22C112 34 108 62 98 78C94 100 92 118 82 118C74 118 72 104 70 92'
         'C68 84 60 84 58 92C56 104 54 118 46 118C36 118 34 100 30 78C20 62 16 34 30 22Z')
    return sp(d, IVORY) + [gloss(40, 36, 10, 6, -30, .9), path(band_d(64, 8, 20, 4, 60, 120), IVORY[1], .8)]


def bone():
    out = []
    for c in (BONE[1], BONE[0]):
        o = SHADE_OFF if c == BONE[1] else (0, 0)
        g = lambda x, y: (x + o[0], y + o[1])
        out.append(rect(*g(30, 52), 68, 24, 12, c, rotate=(-38, 64 + o[0], 64 + o[1])))
        for x, y in ((26, 90), (40, 104), (88, 24), (102, 38)):
            out.append(circle(*g(x, y), 15, c))
    out += [gloss(82, 26, 9, 5, -40, .6), gloss(32, 88, 6, 3.5, -40, .45)]
    return out


def eyeball(cx, cy, look=(5, 0), rx=21, ry=28):
    return se(cx, cy, rx, ry, IVORY) + [ellipse(cx + look[0], cy + look[1], 11, 13, IRIS[0]), ellipse(cx + look[0], cy + look[1], 6, 7, '#1e130a'),
                                        circle(cx + look[0] + 4, cy + look[1] - 5, 3.4, WHITE, .95), ellipse(cx - 9, cy - 13, 6, 3.5, WHITE, .8, -35)]


def eyes():
    return eyeball(40, 64, (7, 2)) + eyeball(88, 64, (7, 2))


def eye():
    lid = 'M8 64C26 34 48 24 64 24C80 24 102 34 120 64C102 94 80 104 64 104C48 104 26 94 8 64Z'
    out = sp(lid, IVORY)
    out += [circle(64, 64, 26, '#4f8fd8'), circle(64, 64, 26, '#3b72b8', .4), circle(66, 66, 21, '#5aa0e6'), circle(64, 64, 12, '#152030'),
            circle(72, 54, 5.5, WHITE, .95), circle(56, 74, 2.5, WHITE, .6),
            path(band_d(64, 100, 78, 6, 237, 303), INK)]
    return out


def tongue():
    d = 'M24 22H104C110 22 112 28 110 36C106 70 100 102 74 114C68 117 60 117 54 114C28 102 22 70 18 36C16 28 18 22 24 22Z'
    return sp(d, TONGUE_C) + [rect(60, 30, 7, 50, 3.5, TONGUE_C[1]), gloss(40, 42, 8, 14, 10, .45), rect(14, 14, 100, 12, 6, '#c03a52')]


def mouth():
    top = 'M10 64C24 50 38 34 52 36C58 37 62 42 64 42C66 42 70 37 76 36C90 34 104 50 118 64C96 66 80 62 64 66C48 62 32 66 10 64Z'
    bottom = 'M10 66C32 68 48 66 64 70C80 66 96 68 118 66C108 88 86 102 64 102C42 102 20 88 10 66Z'
    return (sp(bottom, LIPS) + sp(top, LIPS) + [rect(14, 63, 100, 5, 2.5, '#8a1e33'), gloss(40, 82, 12, 5, -10, .45),
                                               gloss(38, 46, 7, 3.5, -25, .4)])


def biting_lip():
    """🫦 full lips, the upper front teeth biting down into the lower lip a little to one side: the lip is pressed in
    under them, the corners of the mouth stay closed."""
    upper = 'M8 58C22 44 36 30 50 32C56 33 60 38 64 38C68 38 72 33 78 32C92 30 106 44 120 58C104 60 92 56 80 58C72 54 56 54 48 58C36 56 24 60 8 58Z'
    lower = 'M10 60C30 64 40 64 48 62C58 66 76 66 82 62C92 64 104 64 118 60C110 86 90 104 64 104C38 104 18 86 10 60Z'
    gap = 'M10 59C26 61 38 60 48 58L50 62C38 64 26 63 10 61Z'
    gap2 = 'M118 59C102 61 92 60 82 58L80 62C92 64 104 63 118 61Z'
    teeth = 'M44 54C56 52 74 52 84 54L83 66C80 72 74 74 68 72C66 74 62 74 60 72C54 74 48 72 46 66Z'
    out = sp(lower, LIPS)
    # the lower lip pressed in where the teeth sink into it
    out += [path('M40 64C50 80 78 80 88 64C86 76 74 84 64 84C54 84 42 76 40 64Z', '#c22f46'), path('M44 66C54 76 74 76 84 66C80 72 72 76 64 76C56 76 48 72 44 66Z', '#9e2238'),
            path(gap, '#8a1e33'), path(gap2, '#8a1e33')]
    out += [path(teeth, IVORY[1], transform='translate(0 1.5)'), path(teeth, IVORY[0]),
            rect(63, 55, 2.2, 16, 1.1, IVORY[1]), rect(52.5, 56, 1.8, 12, .9, IVORY[1]), rect(73.8, 56, 1.8, 12, .9, IVORY[1])]
    out += sp(upper, LIPS)
    out += [gloss(36, 88, 12, 5, -12, .45), gloss(90, 86, 7, 3, 14, .3), gloss(38, 42, 7, 3.2, -25, .4)]
    return out
TONED = {
    '1f4aa': biceps,
    '1f9b5': lambda t: fit(leg(t), .9, 0, 4),
    '1f9b6': foot,
    '1f442': ear,
    '1f9bb': lambda t: ear(t, aid=True),
    '1f443': nose,
}

PLAIN = {
    '1f9be': lambda: biceps(metal=True),
    '1f9bf': lambda: fit(mech_leg(), .9, 0, 4),
    '1f9e0': brain,
    '1fac0': anatomical_heart,
    '1fac1': lungs,
    '1f9b7': tooth,
    '1f9b4': bone,
    '1f440': eyes,
    '1f441': eye,
    '1f445': tongue,
    '1f444': mouth,
    '1fae6': biting_lip,
}
