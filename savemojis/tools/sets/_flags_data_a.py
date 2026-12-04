"""SavEmojis Color — flags A..L (ISO codes) plus England, Scotland and Wales: one spec per flag.

Each spec returns the layers of the field in local coordinates (108 x 76); see _flags_kit.py.
"""

import math

from kit import *  # noqa: F401,F403
from sets._flags_kit import *  # noqa: F401,F403

CX, CY = W / 2, H / 2


def crest(cx, cy, parts, w=22, h=27, rim=WH):
    """A simplified coat of arms: a shield with a light rim and its divisions clipped inside it."""
    return shield(cx, cy, w + 3.5, h + 3.5, rim) + inshield(cx, cy, w, h, parts)


def sh_field(cx, cy, c, w=22, h=27):
    return (rect_pts(cx - w / 2 - 1, cy - h / 2 - 1, w + 2, h + 2), c)


def waves(cx, cy, w, y0, n, c, t=2.6, gap=5.2):
    """Wavy stripes as (points, colour) parts, for shields."""
    out = []
    for k in range(n):
        y = y0 + k * gap
        top = [(cx - w / 2 + w * i / 12, y + 1.1 * math.sin(math.pi * i / 3)) for i in range(13)]
        out.append((top + [(x, yy + t) for x, yy in reversed(top)], c))
    return out


def bird(cx, cy, s, c):
    """A soaring bird seen from the front: two swept wings."""
    pts = [(-1, -.2), (-.55, -.45), (-.15, -.1), (0, -.25), (.15, -.1), (.55, -.45), (1, -.2), (.4, .05), (.1, .25),
           (0, .45), (-.1, .25), (-.4, .05)]
    return shape(xf(pts, cx, cy, s), c)


def palm(cx, cy, s, trunk='#8d5a2b', leaves='#2f9a3e'):
    out = shape(xf([(-.06, 1), (.06, 1), (.1, 0), (0, -.02)], cx, cy, s), trunk)
    for rot in (-160, -120, -60, -20, -90):
        out += leaf(cx, cy - .02 * s, .62 * s, .2 * s, leaves, rot)
    return out


def star7(cx, cy, r, c):
    return star(cx, cy, r, c, n=7, ratio=.45)


def crown(cx, cy, s, c, jewel=None):
    pts = [(-1, .5), (-1, -.4), (-.6, 0), (-.3, -.6), (0, -.1), (.3, -.6), (.6, 0), (1, -.4), (1, .5)]
    out = shape(xf(pts, cx, cy, s), c)
    if jewel:
        out += disc(cx, cy + .2 * s, .14 * s, jewel)
    return out


# ---------------------------------------------------------------- British overseas territory badges

def b_ac(cx, cy):
    return crest(cx, cy, [sh_field(cx, cy, '#eaf4fb'), ([(cx - 13, cy + 5), (cx - 1, cy - 9), (cx + 13, cy + 5)], '#3d9a46')]
                 + [(rect_pts(cx - 12, cy + 3, 24, 12), '#2f74c8')] + waves(cx, cy, 24, cy + 5, 2, WH, 1.8, 4.5)) \
        + bird(cx, cy - 8.5, 5, BLACK)


def b_ai(cx, cy):
    out = crest(cx, cy, [sh_field(cx, cy, WH), (rect_pts(cx - 12, cy + 5, 24, 10), '#2a9fd8')])
    for k in range(3):
        a = -90 + 120 * k
        px, py = polar(cx, cy - 2.5, 4.6, a)
        out += shape(ellipse_pts(px, py, 3.4, 1.7, 18, a + 90), ORANGE)
    return out


def b_bm(cx, cy):
    return crest(cx, cy, [sh_field(cx, cy, WH), (rect_pts(cx - 12, cy + 5, 24, 10), '#3d9a46')]) \
        + shape(ellipse_pts(cx, cy - 1, 6.5, 4.5), '#d22b3c') + disc(cx - 5, cy - 5, 2.8, '#d22b3c') \
        + shield(cx + 1.5, cy + .5, 5, 6, '#2f74c8')


def b_ky(cx, cy):
    parts = [sh_field(cx, cy, '#2f74c8'), (rect_pts(cx - 12, cy - 15, 24, 10), '#d22b3c')] + waves(cx, cy, 24, cy - 2, 3, WH)
    out = crest(cx, cy, parts)
    out += shape(ellipse_pts(cx, cy - 9.5, 6, 2.2), YEL)
    for dx, dy in ((-5, 2), (5, 2), (0, 8)):
        out += star(cx + dx, cy + dy, 2.6, '#3d9a46')
    return out


def b_vg(cx, cy):
    out = crest(cx, cy, [sh_field(cx, cy, '#00843d')])
    out += shape(ellipse_pts(cx, cy + 1, 3, 8.5), WH) + disc(cx, cy - 8.5, 2.2, '#e7c39a')
    for side in (-1, 1):
        for k in range(3):
            out += disc(cx + side * 7, cy - 6 + k * 6, 1.6, YEL)
    return out


def b_fk(cx, cy):
    parts = [sh_field(cx, cy, '#3f7fd2'), (rect_pts(cx - 12, cy - 3, 24, 4), '#3d9a46')] + waves(cx, cy, 24, cy + 3, 3, WH, 2, 4.2)
    return crest(cx, cy, parts) + shape(ellipse_pts(cx, cy - 6, 6, 3.6), WH) + disc(cx - 5.5, cy - 7, 2.2, WH)


def b_ms(cx, cy):
    out = crest(cx, cy, [sh_field(cx, cy, '#7fc7ec'), (rect_pts(cx - 12, cy + 5, 24, 10), '#a0703c')])
    return out + seg(cx + 5, cy - 9, cx + 5, cy + 7, 1.8, '#6b4423') + seg(cx + 1.5, cy - 5, cx + 8.5, cy - 5, 1.8, '#6b4423') \
        + shape(ellipse_pts(cx - 2, cy + 1, 3.4, 7.5), '#3d9a46') + disc(cx - 2, cy - 7.5, 2, '#e7c39a') \
        + shape(ellipse_pts(cx - 7, cy + 1, 1.8, 3.6), YEL)


def b_pn(cx, cy):
    out = crest(cx, cy, [sh_field(cx, cy, '#3d9a46'), ([(cx - 12, cy - 14), (cx + 12, cy - 14), (cx, cy + 9)], '#5fa8e0')])
    return out + seg(cx, cy - 10, cx, cy + 2, 1.8, YEL) + seg(cx - 3, cy - 7, cx + 3, cy - 7, 1.6, YEL) \
        + arc(cx, cy - 1.5, 3.5, 1.6, 20, 160, YEL)


def b_sh(cx, cy):
    out = crest(cx, cy, [sh_field(cx, cy, '#6fb8e6'), (rect_pts(cx - 12, cy - 15, 24, 9), YEL),
                         (rect_pts(cx - 12, cy + 5, 24, 10), '#2f74c8'), ([(cx - 12, cy + 6), (cx - 12, cy - 4), (cx - 5, cy + 6)], '#8d6e4c')])
    return out + bird(cx, cy - 10.5, 3.6, '#8d5a2b') + shape([(cx - 3, cy + 3), (cx + 9, cy + 3), (cx + 7, cy + 6), (cx - 1, cy + 6)], '#6b4423') \
        + shape([(cx + 2, cy - 5), (cx + 2, cy + 2.5), (cx + 7, cy + 2.5)], WH) + shape([(cx + 1, cy - 3), (cx + 1, cy + 2.5), (cx - 2.5, cy + 2.5)], WH)


def b_ta(cx, cy):
    parts = [sh_field(cx, cy, '#2a6ab8')] + waves(cx, cy, 24, cy - 6, 4, WH, 2, 5)
    return crest(cx, cy + 2, parts, 22, 23) + shape([(cx - 8, cy - 15), (cx + 8, cy - 15), (cx + 5, cy - 11), (cx - 5, cy - 11)], '#8d5a2b') \
        + shape([(cx, cy - 22), (cx, cy - 15), (cx + 5, cy - 15)], WH)


def b_tc(cx, cy):
    out = crest(cx, cy, [sh_field(cx, cy, '#fcd116')])
    out += shape(ellipse_pts(cx - 5, cy - 6, 3.6, 2.6, 24, -30), '#ef8fa0') + shape(ellipse_pts(cx + 5, cy - 6, 3.6, 2, 24, 30), ORANGE)
    out += [rect(cx - 1.5, cy - 1, 3, 9, 1.5, '#3d9a46'), rect(cx - 5, cy + 1, 3, 4, 1.5, '#3d9a46'),
            rect(cx + 2, cy, 3, 4, 1.5, '#3d9a46'), circle(cx, cy - 1, 1.2, '#e0393e')]
    return out


def b_gs(cx, cy):
    parts = [sh_field(cx, cy, '#2a6ab8')] + waves(cx, cy, 24, cy + 3, 3, WH, 2, 4.6)
    return crest(cx, cy, parts) + shape(ellipse_pts(cx, cy - 5, 5.5, 3.6), '#3d9a46') + disc(cx - 4.5, cy - 8, 2.4, '#3d9a46') \
        + seg(cx + 4, cy - 12, cx + 4, cy - 3, 1.4, YEL) + disc(cx + 4, cy - 12.5, 1.6, ORANGE)


def b_fj(cx, cy):
    parts = [sh_field(cx, cy, WH), (rect_pts(cx - 12, cy - 15, 24, 8.5), '#d22b3c'),
             (rect_pts(cx - 1.6, cy - 7, 3.2, 24), '#d22b3c'), (rect_pts(cx - 12, cy - .6, 24, 3.2), '#d22b3c')]
    out = crest(cx, cy, parts)
    out += shape(ellipse_pts(cx, cy - 10.5, 5.5, 2), YEL)
    out += [rect(cx - 8, cy - 5.5, 1.6, 5, .8, '#3d9a46'), rect(cx - 5.5, cy - 5.5, 1.6, 5, .8, '#3d9a46'),
            circle(cx + 6, cy - 3.5, 2.2, '#3d9a46'), circle(cx - 6, cy + 7, 2, YEL), circle(cx + 6, cy + 7, 2.2, '#9a9a9a')]
    return out


# ---------------------------------------------------------------- emblems used once

def antarctica(cx, cy, s, c):
    pts = [(-.9, -.2), (-.7, -.5), (-.95, -.95), (-.75, -.8), (-.5, -.55), (-.25, -.75), (.2, -.8), (.55, -.62),
           (.85, -.4), (.95, -.05), (.85, .3), (.6, .55), (.3, .62), (.1, .45), (-.05, .7), (-.35, .62), (-.55, .4),
           (-.4, .15), (-.75, .1)]
    return shape(xf(pts, cx, cy, s), c)


def trident(cx, cy, s, c):
    out = seg(cx, cy - .2 * s, cx, cy + s, .15 * s, c) + seg(cx - .55 * s, cy + .05 * s, cx + .55 * s, cy + .05 * s, .14 * s, c)
    for side in (-1, 1):
        out += shape(xf([(side * .48, .1), (side * .62, .1), (side * .66, -.75), (side * .52, -.55)], cx, cy, s), c)
    out += shape(xf([(-.1, -.2), (-.18, -.8), (0, -1), (.18, -.8), (.1, -.2)], cx, cy, s), c)
    return out


def dragon_bt(c):
    out = []
    for k in range(12):
        t = k / 11
        x = 20 + 66 * t
        y = 58 - 42 * t + 5 * math.sin(t * math.pi * 3)
        r = 6.5 - 2.5 * t
        out += disc(x, y, r, c)
        if k in (2, 6, 9):
            out += seg(x, y, x - 4, y + 9, 2.4, c) + disc(x - 4.5, y + 10, 2, c)
    out += shape([(84, 13), (96, 10), (93, 16), (99, 20), (88, 22)], c)
    out += disc(89, 16, 1, '#ff4e12')
    return out


def taegeuk(cx, cy, r):
    top = (f'M{fmt(cx - r)} {fmt(cy)}A{fmt(r)} {fmt(r)} 0 0 1 {fmt(cx + r)} {fmt(cy)}A{fmt(r / 2)} {fmt(r / 2)} 0 0 1 '
           f'{fmt(cx)} {fmt(cy)}A{fmt(r / 2)} {fmt(r / 2)} 0 0 0 {fmt(cx - r)} {fmt(cy)}Z')
    return [f'<g transform="rotate(33.7 {fmt(cx)} {fmt(cy)})">' + circle(cx, cy, r, '#0047a0') + path(top, '#cd2e3a') + '</g>']


def trigram(cx, cy, ang, pattern, c):
    """pattern: 3 booleans (True = solid bar), from the centre outwards."""
    out = []
    ux, uy = math.cos(math.radians(ang)), math.sin(math.radians(ang))
    px, py = -uy, ux
    for k, solid in enumerate(pattern):
        mx, my = cx + ux * (k - 1) * 4.6, cy + uy * (k - 1) * 4.6
        if solid:
            out += seg(mx - px * 7, my - py * 7, mx + px * 7, my + py * 7, 2.8, c)
        else:
            out += seg(mx - px * 7, my - py * 7, mx - px * 1.2, my - py * 1.2, 2.8, c)
            out += seg(mx + px * 1.2, my + py * 1.2, mx + px * 7, my + py * 7, 2.8, c)
    return out


def dragon_wales(c):
    """Y Ddraig Goch walking towards the hoist: the head with open jaws and the tongue out, a horn, the neck
    raised, a scalloped wing up over the back, one fore leg lifted, claws, and the tail curling up to an arrow tip."""
    t = 4.2
    out = [ellipse(56, 44, 19, 8.5, c, rotate=-4)]
    out += shape([(36, 48), (29, 32), (25, 24), (31, 19), (40, 30), (48, 40)], c)
    out += [ellipse(27, 20, 7.5, 5, c, rotate=-18)]
    out += shape([(23, 15.5), (13, 14.5), (11, 17.5), (21, 20)], c) + shape([(21, 21.5), (12, 23), (13.5, 25.5), (24, 24.5)], c)
    out += [thick((15, 19.6), (8.5, 20), 1.4, c)] + shape([(6, 20), (9, 18.2), (9, 21.8)], c)
    out += shape([(25, 15), (30, 7), (31, 16)], c)
    out += [circle(26, 18, 1.1, WH)]
    out += shape([(42, 38), (38, 17), (44, 20), (47, 8), (53, 16), (59, 5), (63, 15), (71, 9), (69, 24), (64, 37)], c)
    out += [qcurve((72, 44), (89, 24), 4, t, c), qcurve((89, 24), (83, 14), 3, t * .8, c)]
    out += shape([(81.5, 15.5), (84.5, 9), (78, 11)], c)
    for p0, p1, p2 in (((42, 47), (32, 52), (26, 48)), ((46, 50), (44, 58), (42, 64)), ((66, 50), (70, 57), (66, 64)),
                       ((72, 47), (80, 54), (82, 63))):
        out += [thick(p0, p1, t, c), thick(p1, p2, t * .85, c)]
        out += shape([(p2[0] - 3.5, p2[1] + 1.5), (p2[0] + 3, p2[1] + 1.5), (p2[0] + 3, p2[1] - 1.5)], c) if p2[1] > 55 else \
            shape([(p2[0] - 4, p2[1] - 2), (p2[0] + 1, p2[1] - 2.5), (p2[0] + 1, p2[1] + 2)], c)
    return [f'<g transform="matrix(.88 0 0 .88 9.5 9)">' + ''.join(out) + '</g>']
def cedar(cx, cy, s, c):
    out = []
    for k, (w, y) in enumerate(((.25, -.95), (.5, -.6), (.75, -.25), (1, .12))):
        out += shape(xf([(0, y - .3), (w, y + .2), (-w, y + .2)], cx, cy, s), c)
    out += shape(xf([(-.08, .3), (.08, .3), (.08, .65), (-.08, .65)], cx, cy, s), c)
    return out


def angkor(cx, cy, s, c):
    pts = [(-1, .5), (-1, .3), (-.85, .3), (-.85, -.05), (-.7, -.35), (-.55, -.05), (-.55, .1), (-.35, .1),
           (-.35, -.2), (-.2, -.55), (-.12, -.55), (0, -.95), (.12, -.55), (.2, -.55), (.35, -.2), (.35, .1),
           (.55, .1), (.55, -.05), (.7, -.35), (.85, -.05), (.85, .3), (1, .3), (1, .5)]
    return shape(xf(pts, cx, cy, s), c)


def lion_lk(cx, cy, c):
    """The lion passant holding a sword (Sri Lanka), facing the hoist."""
    out = shape(ellipse_pts(cx + 2, cy + 3, 15, 7), c)
    out += shape(ellipse_pts(cx - 11, cy - 4, 8, 9), c) + disc(cx - 17, cy - 6, 4.5, c)
    out += seg(cx - 8, cy + 8, cx - 10, cy + 19, 3.4, c) + seg(cx - 2, cy + 8, cx - 1, cy + 19, 3.4, c)
    out += seg(cx + 8, cy + 8, cx + 8, cy + 19, 3.4, c) + seg(cx + 14, cy + 6, cx + 15, cy + 19, 3.4, c)
    out += seg(cx + 16, cy + 1, cx + 22, cy - 8, 2.4, c) + seg(cx + 22, cy - 8, cx + 18, cy - 15, 2.4, c)
    out += disc(cx + 18, cy - 16, 2.6, c)
    out += seg(cx - 14, cy + 2, cx - 22, cy - 1, 3.2, c)
    out += seg(cx - 22, cy - 1, cx - 18, cy - 24, 2, c) + seg(cx - 25, cy - 2, cx - 19, cy, 1.8, c)
    out += disc(cx - 18, cy - 7, 1.1, '#8d153a')
    return out


def triskelion(cx, cy, c, gold):
    """Three armoured running legs (Isle of Man)."""
    out = []
    for a in (-80, 40, 160):
        knee = polar(cx, cy, 16, a)
        ankle = (knee[0] + 14 * math.cos(math.radians(a + 95)), knee[1] + 14 * math.sin(math.radians(a + 95)))
        hip_l, hip_r = polar(cx, cy, 4.5, a - 90), polar(cx, cy, 4.5, a + 90)
        k_l, k_r = polar(*knee, 3.4, a - 90), polar(*knee, 3.4, a + 90)
        out += shape([hip_l, k_l, k_r, hip_r], c) + disc(*knee, 3.6, c)
        out += seg(*knee, *ankle, 5.4, c)
        toe = (ankle[0] + 7 * math.cos(math.radians(a + 185)), ankle[1] + 7 * math.sin(math.radians(a + 185)))
        out += seg(*ankle, *toe, 4.2, gold) + disc(*ankle, 2.8, gold)
        mid = polar(cx, cy, 9, a)
        out += seg(*polar(*mid, 4.2, a - 90), *polar(*mid, 4.2, a + 90), 1.8, gold)
    return out + disc(cx, cy, 5.5, c) + disc(cx, cy, 2.4, gold)


SPECS = {
    'AC': lambda: ensign(badge=b_ac),
    'AD': lambda: vs('#10069f', '#fedd00', '#d50032', r=[8, 9, 8]) + crest(CX, 39, [
        sh_field(CX, 39, '#fedd00', 16, 20), (rect_pts(CX, 29, 9, 10), '#d50032'), (rect_pts(CX - 9, 39, 9, 12), '#d50032')]
        + [(rect_pts(CX - 7 + 3 * k, 29, 1.5, 10), '#d50032') for k in range(2)]
        + [(rect_pts(CX + 1.5 + 3 * k, 39, 1.5, 12), '#d50032') for k in range(2)], 16, 20, '#c8a32a'),
    'AE': lambda: hs('#00732f', WH, BLACK, area=(27, 0, 81, H)) + box(0, 0, 27.4, H, '#ff0000'),
    'AF': lambda: vs(BLACK, '#be0000', '#007a36') + wreath_pair(CX, 40, 15, WH, 7, 6, 25)
        + [rect(47, 33, 14, 10, 1, WH), rect(52, 28, 4, 5, 1, WH), rect(44, 45, 20, 2.5, 1, WH)],
    'AG': lambda: bg('#ce1126') + poly([(0, 0), (W, 0), (CX, H)], BLACK)
        + poly(star_points(CX, 30, 17, 9, 16), '#fcd116', [[(0, 0), (W, 0), (CX, H)]]) + disc(CX, 30, 9, '#fcd116')
        + poly(rect_pts(0, 30, W, 16), '#0072c6', [[(0, 0), (W, 0), (CX, H)]])
        + poly(rect_pts(0, 46, W, 30), WH, [[(0, 0), (W, 0), (CX, H)]]),
    'AI': lambda: ensign(badge=b_ai),
    'AL': lambda: bg('#e41e20') + eagle(CX, 40, 27, BLACK, 2, BLACK),
    'AM': lambda: hs('#d90012', '#0033a0', '#f2a800'),
    'AO': lambda: hs('#cc092f', BLACK) + arc(CX, 38, 12, 5, -70, 160, '#ffcb00')
        + [rect(CX + 13 * math.cos(math.radians(a)) - 2, 38 + 13 * math.sin(math.radians(a)) - 2, 4, 4, .5, '#ffcb00')
           for a in (-50, -10, 30, 70, 110, 150)]
        + seg(40, 50, 64, 27, 4.2, '#ffcb00') + star(55, 32, 4.5, '#ffcb00'),
    'AQ': lambda: bg('#3a7dd8') + antarctica(CX, 40, 26, WH),
    'AR': lambda: hs('#74acdf', WH, '#74acdf') + sun(CX, 38, 5.5, 10, '#f6b40e', 16) + disc(CX, 38, 4.2, '#f8c33a'),
    'AS': lambda: bg('#002b7f') + poly([(W, -6), (2, 38), (W, 82)], '#bf0a30') + poly([(W, 3), (16, 38), (W, 73)], WH)
        + eagle(74, 38, 14, '#8d5a2b', 1, YEL),
    'AT': lambda: hs('#c8102e', WH, '#c8102e'),
    'AU': lambda: ensign() + star7(27, 57, 10, WH) + star7(81, 65, 5.5, WH) + star7(67, 37, 5.5, WH)
        + star7(81, 13, 5.5, WH) + star7(94, 32, 5.5, WH) + star(88, 46, 3, WH),
    'AW': lambda: bg('#418fde') + box(0, 51, W, 4.2, '#f9d616') + box(0, 59.5, W, 4.2, '#f9d616')
        + star(20, 20, 13, WH, 4, .3) + star(20, 20, 10.5, '#ef3340', 4, .27),
    'AX': lambda: bg('#0053a5') + nordic2('#ffce00', '#d21034', 19, 8),
    'AZ': lambda: hs('#00b5e2', '#ef3340', '#509e2f') + crescent(51, 38, 9.5, WH, .32, .8) + star(62, 38, 4.6, WH, 8, .5),
    'BA': lambda: bg('#002395') + poly([(26, 0), (82, 0), (82, H)], '#fecb00')
        + sum((poly(star_points(26 + 56 * t - 7.6, 76 * t + 5.6, 4.6, 1.8), WH) for t in [k / 8 - .06 for k in range(10)]), []),
    'BB': lambda: vs('#00267f', '#ffc726', '#00267f') + trident(CX, 40, 22, BLACK),
    'BD': lambda: bg('#006a4e') + disc(48, 38, 19, '#f42a41'),
    'BE': lambda: vs(BLACK, '#fdda24', '#ef3340'),
    'BF': lambda: hs('#ef2b2d', '#009e49') + star(CX, 38, 11, '#fcd116'),
    'BG': lambda: hs(WH, '#00966e', '#d62612'),
    'BH': lambda: bg('#ce1126') + poly([(0, 0), (26, 0)] + [(40 if k % 2 else 26, 7.6 * k) for k in range(1, 11)] + [(0, H)], WH),
    'BI': lambda: bg('#ce1126') + poly([(0, 0), (CX, CY), (0, H)], '#1eb53a') + poly([(W, 0), (CX, CY), (W, H)], '#1eb53a')
        + saltire(WH, 12) + disc(CX, CY, 17, WH)
        + sum((star(CX + dx, CY + dy, 5.4, '#1eb53a', 6, .55) + star(CX + dx, CY + dy, 4.2, '#ce1126', 6, .55)
               for dx, dy in ((0, -6.5), (-6, 4.5), (6, 4.5))), []),
    'BJ': lambda: hs('#fcd116', '#e8112d', area=(43, 0, 65, H)) + box(0, 0, 43.4, H, '#008751'),
    'BM': lambda: ensign('#cf142b', b_bm),
    'BN': lambda: bg('#f7e017') + bar(0, 10, W, 56, 13, WH, ext=20) + bar(0, 23, W, 69, 11, BLACK, ext=20)
        + crescent(CX, 42, 11, '#cf1126', .38, .8, -90) + seg(CX, 22, CX, 44, 2.4, '#cf1126')
        + arc(CX, 26, 7, 2.6, 200, 340, '#cf1126') + shape(ellipse_pts(39, 38, 2.4, 5, 18, -20), '#cf1126')
        + shape(ellipse_pts(69, 38, 2.4, 5, 18, 20), '#cf1126'),
    'BO': lambda: hs('#d52b1e', '#f9e300', '#007934'),
    'BR': lambda: bg('#009b3a') + shape([(CX, 8), (100, CY), (CX, 68), (8, CY)], '#fedf00') + disc(CX, CY, 16.5, '#002776')
        + poly(circle_pts(48, 64, 29, 24, 205, 335)[::-1] + circle_pts(48, 64, 25.5, 24, 205, 335), WH,
               [circle_pts(CX, CY, 16.5, 40)], edge=False)
        + sum((star(x, y, 1.6, WH) for x, y in ((50, 44), (56, 47), (61, 43), (46, 49), (54, 52), (64, 49), (58, 40))), []),
    'BS': lambda: hs('#00abc9', '#fae042', '#00abc9') + hoist_tri(BLACK, 46),
    'BT': lambda: poly([(0, 0), (W, 0), (0, H)], '#ffd520') + poly([(W, 0), (W, H), (0, H)], '#ff4e12') + dragon_bt(WH),
    'BW': lambda: bg('#75aadb') + box(0, 29.5, W, 17, WH) + box(0, 33, W, 10, BLACK),
    'BY': lambda: hs('#c8313e', '#4aa657', r=[2, 1]) + box(0, 0, 16, H, WH)
        + sum((shape([(8, y - 4.5), (13, y), (8, y + 4.5), (3, y)], '#c8313e') for y in range(5, 76, 11)), [])
        + sum((disc(8, y + 5.5, 1.3, '#c8313e') for y in range(5, 70, 11)), []),
    'BZ': lambda: bg('#003f87') + box(0, 0, W, 8, '#ce1126') + box(0, 68, W, 8, '#ce1126') + disc(CX, CY, 23, WH)
        + wreath_pair(CX, CY, 19, '#2e8b3a', 9, 6.5, 22)
        + crest(CX, 40, [sh_field(CX, 40, WH, 12, 14), (rect_pts(CX - 7, 41, 14, 8), '#2a6ab8'),
                         ([(CX - 7, 33), (CX, 33), (CX - 7, 41)], '#7a5230')], 12, 14, '#f2c9a0')
        + disc(CX, 29, 4.5, '#2e8b3a'),
    'CA': lambda: vs('#d52b1e', WH, '#d52b1e', r=[1, 2, 1]) + maple(CX, 40, 21, '#d52b1e'),
    'CC': lambda: bg('#008000') + disc(22, 21, 13, '#ffe000') + palm(22, 22, 13, '#008000', '#008000')
        + crescent(50, 38, 8, '#ffe000', .35, .8, 0)
        + star7(84, 64, 5, '#ffe000') + star7(72, 38, 5, '#ffe000') + star7(84, 13, 5, '#ffe000')
        + star7(95, 32, 5, '#ffe000') + star(89, 45, 2.6, '#ffe000'),
    'CD': lambda: bg('#007fff') + bar(-4, H + 4, W + 4, -4, 26, '#f7d618', ext=10) + bar(-4, H + 4, W + 4, -4, 18, '#ce1021', ext=10)
        + star(18, 16, 11, '#f7d618'),
    'CF': lambda: hs('#003082', WH, '#289728', '#ffce00') + box(46, 0, 16, H, '#d21034') + star(14, 9.5, 7, '#ffce00'),
    'CG': lambda: bg('#dc241f') + poly([(0, 0), (W, 0), (0, H)], '#009543') + bar(0, H, W, 0, 24, '#fbde4a', ext=20),
    'CH': lambda: bg('#da291c') + greek_cross(CX, CY, 46, 15, WH),
    'CI': lambda: vs('#f77f00', WH, '#009e60'),
    'CK': lambda: ensign() + sum((star(81 + 16 * math.cos(math.radians(a)), 38 + 16 * math.sin(math.radians(a)), 3.2, WH)
                                  for a in range(-90, 270, 24)), []),
    'CL': lambda: bg(WH) + box(0, 38, W, 38, '#d52b1e') + box(0, 0, 38, 38.4, '#0039a6') + star(19, 19, 8.5, WH),
    'CM': lambda: vs('#007a5e', '#ce1126', '#fcd116') + star(CX, CY, 10.5, '#fcd116'),
    'CN': lambda: bg('#ee1c25') + star(19, 19, 11, '#ffde00')
        + sum((star(x, y, 3.8, '#ffde00', rot=math.degrees(math.atan2(19 - y, 19 - x)))
               for x, y in ((37, 7.5), (44, 15), (44, 25.5), (37, 33))), []),
    'CO': lambda: hs('#fcd116', '#003893', '#ce1126', r=[2, 1, 1]),
    'CQ': lambda: bg(WH) + cross('#da2a2a', 14) + box(0, 0, 47.4, 31.4, '#da2a2a')
        + sum((shape(ellipse_pts(24, y, 9, 2.8), '#f8c300') + disc(14, y - 1, 2.6, '#f8c300')
               + seg(31, y, 35, y - 4, 1.4, '#f8c300') for y in (10, 22)), []),
    'CR': lambda: hs('#002b7f', WH, '#ce1126', WH, '#002b7f', r=[1, 1, 2, 1, 1]),
    'CU': lambda: hs('#002a8f', WH, '#002a8f', WH, '#002a8f') + hoist_tri('#cf142b', 60) + star(20, CY, 9, WH),
    'CV': lambda: hs('#003893', WH, '#cf2027', WH, '#003893', r=[6, 1, 1, 1, 3])
        + sum((star(40 + 15 * math.cos(math.radians(a)), 44.3 + 15 * math.sin(math.radians(a)), 3, '#f7d116')
               for a in range(-90, 270, 36)), []),
    'CW': lambda: bg('#002b7f') + box(0, 47.5, W, 9.5, '#f9e814') + star(12, 12, 5, WH) + star(23, 23, 7, WH),
    'CX': lambda: poly([(0, 0), (W, 0), (0, H)], '#0021ad') + poly([(W, 0), (W, H), (0, H)], '#1c8a42')
        + star7(14, 50, 4.6, WH) + star7(9, 28, 4.6, WH) + star7(21, 9, 4.6, WH) + star7(33, 24, 4.6, WH) + star(22, 33, 2.6, WH)
        + disc(CX, CY, 11.5, '#ffc639') + shape(xf([(-.6, -.2), (-.1, -.7), (.5, -.5), (.7, .1), (.3, .6), (-.3, .5)], CX, CY, 9), '#1c8a42')
        + shape([(70, 64), (82, 50), (100, 44), (90, 52), (96, 54), (84, 58), (74, 66)], '#ffc639'),
    'CY': lambda: bg(WH) + shape(xf([(-1, .1), (-.55, -.25), (-.1, -.3), (.35, -.5), (1, -.95), (.55, -.35), (.65, .05),
                                     (.2, .3), (-.3, .25), (-.7, .4)], CX, 32, 26), '#d57800')
        + wreath(CX - 2, 26, 20, '#4e7a2a', 115, 75, 5, 6, -1) + wreath(CX + 2, 26, 20, '#4e7a2a', 65, 105, 5, 6, 1),
    'CZ': lambda: hs(WH, '#d7141a') + hoist_tri('#11457e', 54),
    'DE': lambda: hs(BLACK, '#dd0000', '#ffce00'),
    'DJ': lambda: hs('#6ab2e7', '#12ad2b') + hoist_tri(WH, 50) + star(17, CY, 7.5, '#d7141a'),
    'DK': lambda: bg('#c8102e') + nordic(WH, 11),
    'DM': lambda: bg('#006b3f') + sum((box(46 + 4 * k, 0, 4.2, H, c) + box(0, 30 + 4 * k, W, 4.2, c)
                                       for k, c in enumerate(('#fcd116', BLACK, WH))), [])
        + disc(CX, CY, 17, '#d41c30') + shape(ellipse_pts(CX, 39, 4, 8, 24, 15), '#9461c9')
        + shape(ellipse_pts(CX + 1, 40, 2.5, 6, 24, 15), '#3d9a46')
        + sum((star(CX + 13 * math.cos(math.radians(a)), CY + 13 * math.sin(math.radians(a)), 2.4, '#4bb543')
               for a in range(-90, 270, 36)), []),
    'DO': lambda: bg(WH) + box(0, 0, 47, 31, '#002d62') + box(61, 0, 47, 31, '#ce1126') + box(0, 45, 47, 31, '#ce1126')
        + box(61, 45, 47, 31, '#002d62') + crest(CX, CY, [sh_field(CX, CY, '#002d62', 10, 12),
                                                          (rect_pts(CX, 32, 6, 6), '#ce1126'), (rect_pts(CX - 6, 38, 6, 7), '#ce1126'),
                                                          (rect_pts(CX - .8, 31, 1.6, 14), WH), (rect_pts(CX - 6, 37.2, 12, 1.6), WH)], 10, 12, '#2e8b3a'),
    'DZ': lambda: vs('#006233', WH) + crescent(CX, CY, 17, '#d21034', .3, .82, 0) + star(61, CY, 8, '#d21034', rot=-90 + 36 / 2 * 0),
    'EC': lambda: hs('#ffdd00', '#034ea2', '#ed1c24', r=[2, 1, 1]) + shape(ellipse_pts(CX, 40, 8.5, 11), '#e8b923')
        + shape(ellipse_pts(CX, 40, 7, 9.5), '#5ab0e0') + poly(rect_pts(40, 42, 28, 10), '#3d9a46', [ellipse_pts(CX, 40, 7, 9.5)], edge=False)
        + eagle(CX, 25, 10, '#5a3a1e'),
    'EE': lambda: hs('#0072ce', BLACK, WH),
    'EG': lambda: hs('#ce1126', WH, BLACK) + eagle(CX, CY, 11.5, '#c09300'),
    'EH': lambda: hs(BLACK, WH, '#007a3d') + hoist_tri('#c4111b', 36) + crescent(56, CY, 7.5, '#c4111b', .32, .8, 0)
        + star(61.5, CY, 3.6, '#c4111b'),
    'ER': lambda: poly([(0, 0), (W, 0), (W, CY)], '#12ad2b') + poly([(0, H), (W, H), (W, CY)], '#4189dd')
        + poly([(0, 0), (W, CY), (0, H)], '#ea0437') + wreath_pair(27, CY, 11, '#ffc726', 6, 5, 25)
        + seg(27, 26, 27, 49, 2, '#ffc726'),
    'ES': lambda: hs('#aa151b', '#f1bf00', '#aa151b', r=[1, 2, 1])
        + crest(36, 40, [sh_field(36, 40, WH, 13, 16), (rect_pts(29, 31, 7, 8), '#c8102e'), (rect_pts(36, 39, 7, 10), '#c8102e'),
                         (rect_pts(29, 39, 7, 10), '#f1bf00')] + [(rect_pts(30 + 2.4 * k, 39, 1.2, 10), '#c8102e') for k in range(3)],
                13, 16, '#c8a32a')
        + crown(36, 28.5, 6, '#e8a317') + [rect(24, 33, 3, 15, 1, '#d8d8d8'), rect(45, 33, 3, 15, 1, '#d8d8d8')]
        + crown(25.5, 31.5, 2.4, '#e8a317') + crown(46.5, 31.5, 2.4, '#e8a317'),
    'ET': lambda: hs('#078930', '#fcdd09', '#da121a') + disc(CX, CY, 15.5, '#0f47af') + pentagram(CX, 39, 11, 2.2, '#fcdd09')
        + sum((seg(*polar(CX, 39, 6.5, a), *polar(CX, 39, 13.5, a), 1.4, '#fcdd09') for a in (-54, 18, 90, 162, 234)), []),
    'EU': lambda: bg('#003399') + sum((star(CX + 23 * math.cos(math.radians(a)), CY + 23 * math.sin(math.radians(a)), 4.2, '#ffcc00')
                                       for a in range(-90, 270, 30)), []),
    'FI': lambda: bg(WH) + nordic('#002f6c', 15),
    'FJ': lambda: ensign('#68bfe5', b_fj),
    'FK': lambda: ensign(badge=b_fk),
    'FM': lambda: bg('#75b2dd') + star(CX, 17, 6.5, WH) + star(CX, 59, 6.5, WH) + star(33, CY, 6.5, WH) + star(75, CY, 6.5, WH),
    'FO': lambda: bg(WH) + nordic2('#0065bd', '#ef303e', 19, 9),
    'FR': lambda: vs('#0055a4', WH, '#ef4135'),
    'GA': lambda: hs('#009e60', '#fcd116', '#3a75c4'),
    'GB': lambda: union_jack(0, 0, W, H),
    'GD': lambda: bg('#ce1126') + poly([(10, 10), (98, 10), (CX, CY)], '#fcd116') + poly([(10, 66), (98, 66), (CX, CY)], '#fcd116')
        + poly([(10, 10), (CX, CY), (10, 66)], '#007a5e') + poly([(98, 10), (CX, CY), (98, 66)], '#007a5e')
        + disc(CX, CY, 10, '#ce1126') + star(CX, CY, 7, '#fcd116')
        + sum((star(x, y, 3.4, '#fcd116') for x in (30, CX, 78) for y in (5, 71)), [])
        + shape(ellipse_pts(23, 40, 3.2, 4.6, 24, 20), '#fcd116') + shape(ellipse_pts(23.5, 40.5, 1.6, 3, 24, 20), '#ce1126'),
    'GE': lambda: bg(WH) + cross('#ff0000', 13) + sum((greek_cross(x, y, 15, 4.6, '#ff0000') + greek_cross(x, y, 10, 6.5, '#ff0000')
                                                       for x in (23.5, 84.5) for y in (15.5, 60.5)), []),
    'GG': lambda: bg(WH) + cross('#e8112d', 18) + [rect(CX - 3, 8, 6, 60, 1, '#f9dd16'), rect(22, CY - 3, 64, 6, 1, '#f9dd16'),
                                                    rect(CX - 5, 8, 10, 4, 1, '#f9dd16'), rect(CX - 5, 64, 10, 4, 1, '#f9dd16'),
                                                    rect(22, CY - 5, 4, 10, 1, '#f9dd16'), rect(82, CY - 5, 4, 10, 1, '#f9dd16')],
    'GH': lambda: hs('#ce1126', '#fcd116', '#006b3f') + star(CX, CY, 11.5, BLACK),
    'GI': lambda: hs(WH, '#da000c', r=[2, 1]) + [rect(36, 26, 36, 16, 1, '#da000c'), rect(38, 14, 9, 14, 1, '#da000c'),
                                                  rect(61, 14, 9, 14, 1, '#da000c'), rect(49, 10, 10, 18, 1, '#da000c'),
                                                  rect(51, 33, 6, 9, 3, BLACK)]
        + ring(CX, 59, 4, 2, '#f8d000') + seg(CX, 55, CX, 50, 2, '#f8d000'),
    'GL': lambda: hs(WH, '#d00c33') + shape(circle_pts(40, CY, 19, 24, 180, 360), '#d00c33') + shape(circle_pts(40, CY, 19, 24, 0, 180), WH),
    'GM': lambda: hs('#ce1126', WH, '#0c1c8c', WH, '#3a7728', r=[6, 1, 4, 1, 6]),
    'GN': lambda: vs('#ce1126', '#fcd116', '#009460'),
    'GQ': lambda: hs('#3e9a00', WH, '#e32118') + hoist_tri('#0073ce', 30)
        + crest(CX, 41, [sh_field(CX, 41, '#d8d8d8', 9, 11)], 9, 11) + disc(CX, 39, 3.2, '#3e9a00')
        + sum((star(CX - 10 + 4 * k, 29 - (2 if 0 < k < 5 else 0), 1.6, '#f9d616') for k in range(6)), []),
    'GR': lambda: hs(*(['#0d5eaf', WH] * 4 + ['#0d5eaf'])) + box(0, 0, 42.2, 42.2, '#0d5eaf')
        + box(16.9, 0, 8.44, 42.2, WH) + box(0, 16.9, 42.2, 8.44, WH),
    'GS': lambda: ensign(badge=b_gs),
    'GT': lambda: vs('#4997d0', WH, '#4997d0') + wreath_pair(CX, 39, 12, '#3d8c3a', 6, 5, 25)
        + seg(46, 30, 62, 48, 1.8, '#9aa3ad') + seg(62, 30, 46, 48, 1.8, '#9aa3ad')
        + shape(ellipse_pts(CX, 36, 3.5, 6, 24, -20), '#2e9e4f') + disc(CX - 1, 31, 2.6, '#2e9e4f')
        + shape(ellipse_pts(CX + 1, 39, 2, 3), '#d6202b'),
    'GU': lambda: bg('#c62139') + box(4.5, 4.5, 99, 67, '#00297b') + shape(ellipse_pts(CX, CY, 15, 25), '#c62139')
        + shape(ellipse_pts(CX, CY, 13, 23), '#7fc4ea')
        + poly(rect_pts(30, 46, 50, 30), '#2a6ab8', [ellipse_pts(CX, CY, 13, 23)], edge=False)
        + poly(rect_pts(30, 43, 50, 4), '#f2d7a0', [ellipse_pts(CX, CY, 13, 23)], edge=False)
        + palm(50, 31, 14, '#8d5a2b', '#2e8b3a') + shape([(58, 44), (64, 44), (62, 46), (59, 46)], '#8d5a2b')
        + shape([(61, 34), (61, 43), (65, 43)], WH),
    'GW': lambda: hs('#fcd116', '#009e49', area=(36, 0, 72, H)) + box(0, 0, 36.4, H, '#ce1126') + star(18, CY, 9.5, BLACK),
    'GY': lambda: bg('#009e49') + poly([(0, 0), (W, CY), (0, H)], WH) + poly([(0, 4.5), (W - 9, CY), (0, H - 4.5)], '#fcd116')
        + poly([(0, 0), (CX + 2, CY), (0, H)], BLACK) + poly([(0, 4.5), (CX - 6, CY), (0, H - 4.5)], '#ce1126'),
    'HK': lambda: bg('#de2910') + sum((leaf(CX + 2 * math.cos(math.radians(a)), CY + 2 * math.sin(math.radians(a)), 19, 11, WH, a)
                                       + star(*polar(CX, CY, 11, a + 8), 2.2, '#de2910')
                                       for a in range(-90, 270, 72)), []) + disc(CX, CY, 2, '#de2910'),
    'HN': lambda: hs('#0073cf', WH, '#0073cf') + sum((star(x, y, 3.6, '#0073cf') for x, y in
                                                      ((CX, CY), (40, 32), (40, 44), (68, 32), (68, 44))), []),
    'HR': lambda: hs('#ff0000', WH, '#171796')
        + crest(CX, 41, [sh_field(CX, 41, WH, 21, 24)] + [(rect_pts(CX - 10.5 + 4.2 * i, 29 + 4.8 * j, 4.2, 4.8), '#ff0000')
                                                          for i in range(5) for j in range(6) if (i + j) % 2 == 0], 21, 24, '#ff0000')
        + sum(([rect(CX - 12 + 4.8 * k, 22 - (2 if 0 < k < 4 else 0), 4.6, 6, 1.2, '#2a5bd7' if k % 2 else '#4fb3f0')]
               for k in range(5)), []),
    'HT': lambda: hs('#00209f', '#d21034') + box(39, 25, 30, 26, WH) + box(39, 45, 30, 6, '#3d9a46')
        + palm(CX, 38, 13, '#3d9a46', '#3d9a46') + seg(43, 46, 49, 36, 1.6, '#00209f') + seg(65, 46, 59, 36, 1.6, '#d21034'),
    'HU': lambda: hs('#ce2939', WH, '#477050'),
    'IC': lambda: vs(WH, '#0768a9', '#ffcc00'),
    'ID': lambda: hs('#ce1126', WH),
    'IE': lambda: vs('#169b62', WH, '#ff883e'),
    'IL': lambda: bg(WH) + box(0, 8, W, 11, '#0038b8') + box(0, 57, W, 11, '#0038b8') + hexagram(CX, CY, 15.5, 2.3, '#0038b8'),
    'IM': lambda: bg('#cf142b') + triskelion(CX, CY, WH, '#f8c300'),
    'IN': lambda: hs('#ff9933', WH, '#138808') + chakra(CX, CY, 10.5, '#000080'),
    'IO': lambda: bg(WH) + sum((wave_band(-2, W + 2, y, 1.8, 4.2, '#00247d', 3) for y in range(8, 76, 9)), [])
        + union_jack() + palm(82, 44, 26, '#8d5a2b', '#2e8b3a') + crown(82, 22, 5, '#f8c300', '#d22b3c'),
    'IQ': lambda: hs('#ce1126', WH, BLACK) + seg(34, 44, 74, 44, 2.6, '#007a3d')
        + sum((seg(x, 31, x, 44, 2.6, '#007a3d') for x in (38, 45, 51, 63, 69)), [])
        + arc(57, 40, 4, 2.6, 0, 180, '#007a3d') + disc(45, 48, 1.4, '#007a3d') + disc(66, 48, 1.4, '#007a3d'),
    'IR': lambda: hs('#239f40', WH, '#da0000') + crescent(49, CY, 9.5, '#da0000', .45, .78, 0)
        + crescent(59, CY, 9.5, '#da0000', .45, .78, 180) + crescent(51.5, CY + 1, 5.5, '#da0000', .45, .75, 0)
        + crescent(56.5, CY + 1, 5.5, '#da0000', .45, .75, 180) + seg(CX, 27, CX, 49, 2.4, '#da0000')
        + seg(CX - 3, 28, CX + 3, 28, 2, '#da0000')
        + sum(([rect(x, 22, 4, 1.6, .8, WH, .85), rect(x, 52.4, 4, 1.6, .8, WH, .85)] for x in range(6, 104, 9)), []),
    'IS': lambda: bg('#02529c') + nordic2(WH, '#dc1e35', 19, 9),
    'IT': lambda: vs('#2aa34b', '#f6f6f2', '#e0393e'),
    'JE': lambda: bg(WH) + saltire('#df112d', 10) + crest(CX, 17, [sh_field(CX, 17, '#df112d', 11, 13)]
                                                          + [(rect_pts(CX - 3.5, 12 + 3.6 * k, 7, 1.8), '#f8c300') for k in range(3)], 11, 13, '#f8c300')
        + crown(CX, 6, 4, '#f8c300'),
    'JM': lambda: poly([(0, 0), (W, 0), (CX, CY)], '#009b3a') + poly([(0, H), (W, H), (CX, CY)], '#009b3a')
        + poly([(0, 0), (CX, CY), (0, H)], BLACK) + poly([(W, 0), (CX, CY), (W, H)], BLACK) + saltire('#fed100', 11),
    'JO': lambda: hs(BLACK, WH, '#007a3d') + hoist_tri('#ce1126', 54) + star(19, CY, 6.5, WH, 7, .45),
    'JP': lambda: bg(WH) + disc(CX, CY, 22.8, '#bc002d'),
    'KE': lambda: hs(BLACK, WH, '#bb0000', WH, '#006600', r=[6, 1, 6, 1, 6])
        + seg(42, 10, 66, 66, 2, WH) + seg(66, 10, 42, 66, 2, WH)
        + shape(ellipse_pts(CX, CY, 9.5, 20), '#bb0000')
        + poly(rect_pts(40, 10, 10, 60), BLACK, [ellipse_pts(CX, CY, 9.5, 20)], edge=False)
        + poly(rect_pts(58, 10, 10, 60), BLACK, [ellipse_pts(CX, CY, 9.5, 20)], edge=False)
        + shape(ellipse_pts(CX, CY, 1.6, 12), WH) + shape(ellipse_pts(CX, 25, 2, 3), WH) + shape(ellipse_pts(CX, 51, 2, 3), WH),
    'KG': lambda: bg('#e8112d') + sun(CX, CY, 11, 20, '#ffef00', 40) + ring(CX, CY, 7.6, 5.6, '#e8112d')
        + sum((seg(CX + dx, CY - 6, CX + dx, CY + 6, 1.4, '#e8112d') for dx in (-2.6, 2.6)), [])
        + sum((seg(CX - 6, CY + dy, CX + 6, CY + dy, 1.4, '#e8112d') for dy in (-2.6, 2.6)), []),
    'KH': lambda: hs('#032ea1', '#e00025', '#032ea1', r=[1, 2, 1]) + angkor(CX, 37, 22, WH),
    'KI': lambda: hs('#ce1126', '#003f87', r=[1, 1]) + poly(star_points(CX, 40, 22, 12, 17), '#fcd116', rect_pts(0, 0, W, 38))
        + poly(circle_pts(CX, 40, 11.5, 36), '#fcd116', rect_pts(0, 0, W, 38))
        + sum((wave_band(-2, W + 2, y, 1.8, 3.6, WH, 2.5) for y in (45, 55, 65, 75)), [])
        + bird(CX, 12, 12, '#fcd116'),
    'KM': lambda: hs('#ffc61e', WH, '#ce1126', '#3a75c4') + hoist_tri('#3d8e33', 50) + crescent(15, CY, 10, WH, .38, .8, 0)
        + sum((star(19, y, 2.2, WH) for y in (28.5, 35, 41.5, 48)), []),
    'KN': lambda: poly([(0, 0), (W, 0), (0, H)], '#009e49') + poly([(W, 0), (W, H), (0, H)], '#ce1126')
        + bar(0, H, W, 0, 28, '#fcd116', ext=20) + bar(0, H, W, 0, 20, BLACK, ext=20)
        + star(38, 49.4, 6.5, WH, rot=-90 - 35) + star(70, 26.6, 6.5, WH, rot=-90 - 35),
    'KP': lambda: hs('#024fa2', WH, '#ed1c27', WH, '#024fa2', r=[6, 1, 15, 1, 6]) + disc(38, CY, 13, WH) + star(38, CY, 12.5, '#ed1c27'),
    'KR': lambda: bg(WH) + taegeuk(CX, CY, 15)
        + trigram(21, 15, math.degrees(math.atan2(-38, -54)), (True, True, True), BLACK)
        + trigram(87, 15, math.degrees(math.atan2(-38, 54)), (False, True, False), BLACK)
        + trigram(21, 61, math.degrees(math.atan2(38, -54)), (True, False, True), BLACK)
        + trigram(87, 61, math.degrees(math.atan2(38, 54)), (False, False, False), BLACK),
    'KW': lambda: hs('#007a3d', WH, '#ce1126') + poly([(0, 0), (27, 25.3), (27, 50.7), (0, H)], BLACK),
    'KY': lambda: ensign(badge=b_ky),
    'KZ': lambda: bg('#00afca') + sun(CX, 31, 9, 16, '#fec50c', 32) + bird(CX, 48, 15, '#fec50c')
        + sum((shape([(8, y - 3.5), (11, y), (8, y + 3.5), (5, y)], '#fec50c') + disc(8, y + 4.5, 1, '#fec50c')
               for y in range(6, 76, 9)), []),
    'LA': lambda: hs('#ce1126', '#002868', '#ce1126', r=[1, 2, 1]) + disc(CX, CY, 15, WH),
    'LB': lambda: hs('#ed1c24', WH, '#ed1c24', r=[1, 2, 1]) + cedar(CX, 39, 15, '#00a651'),
    'LC': lambda: bg('#66ccff') + shape([(CX, 8), (80, 68), (28, 68)], WH) + shape([(CX, 15), (76, 68), (32, 68)], BLACK)
        + shape([(CX, 38), (80, 68), (28, 68)], '#fcd116'),
    'LI': lambda: hs('#002b7f', '#ce1126') + crown(25, 18, 10, '#ffd83d', '#002b7f') + disc(25, 9, 2, '#ffd83d'),
    'LK': lambda: bg('#ffbe29') + box(5, 5, 11, 66, '#00534e') + box(16, 5, 11, 66, '#eb7400') + box(31, 5, 72, 66, '#8d153a')
        + lion_lk(67, 40, '#ffbe29') + sum((leaf(x, y, 6, 4, '#ffbe29', a) for x, y, a in
                                            ((36, 10, 45), (98, 10, 135), (36, 66, -45), (98, 66, -135))), []),
    'LR': lambda: hs(*(['#bf0a30', WH] * 5 + ['#bf0a30'])) + box(0, 0, 34.5, 34.5, '#002868') + star(17.3, 17.3, 9, WH),
    'LS': lambda: hs('#00209f', WH, '#009543', r=[3, 4, 3]) + shape([(CX, 26), (66, 46), (42, 46)], BLACK)
        + [rect(40, 44, 28, 4, 2, BLACK), circle(CX, 25, 2.6, BLACK), rect(52, 30, 4, 4, 1, BLACK)],
    'LT': lambda: hs('#fdb913', '#006a44', '#c1272d'),
    'LU': lambda: hs('#ed2939', WH, '#00a1de'),
    'LV': lambda: hs('#9e3039', WH, '#9e3039', r=[2, 1, 2]),
    'LY': lambda: hs('#e70013', BLACK, '#239e46', r=[1, 2, 1]) + crescent(52, CY, 9.5, WH, .32, .8, 0) + star(61, CY, 4.6, WH),
    # subdivisions
    'ENG': lambda: bg(WH) + cross('#ce1124', 15),
    'SCT': lambda: bg('#005eb8') + saltire(WH, 14),
    'WLS': lambda: hs(WH, '#00b140') + dragon_wales('#d30731'),
}
