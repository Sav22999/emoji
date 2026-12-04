"""SavEmojis Color — the face kit extended for the smileys set (eyes, brows, mouths, heads; the hands are in
_smileys_hands.py).

Everything follows the look of the kit faces: thick INK features rounded at the ends, eyes with a white light,
shade rim at the bottom right, glass shine at the top left.
"""

import math

from kit import *  # noqa: F401,F403

SHADE_OFF = (2.4, 3)
SCLERA = '#ffffff'
BAGS = '#b77ad8'
GREEN_FACE = ('#a5d65a', '#74ad35')
BLUE_FACE = ('#7cc4f2', '#3f93d6')
HOT_FACE = ('#ff7a4a', '#de4a2a')
PURPLE_FACE = ('#a46be8', '#7943c6')
RED_FACE = ('#f2543f', '#c7352a')
FEAR = '#5b8ff0'
CAT = ('#ffab45', '#e2781c')
CAT_EAR = '#ff8f9a'
NOSE = '#f76f86'


def g(parts, transform):
    """A group of elements with a transform."""
    return f'<g transform="{transform}">' + ''.join(p for p in parts if p) + '</g>'


def segment(a, b, t, fill, opacity=None):
    """A thick segment with round ends."""
    length = math.hypot(b[0] - a[0], b[1] - a[1])
    angle = math.degrees(math.atan2(b[1] - a[1], b[0] - a[0]))
    return rect(a[0] - t / 2, a[1] - t / 2, length + t, t, t / 2, fill, opacity, rotate=(angle, a[0], a[1]))


def polyline(pts, t, fill, opacity=None):
    return [segment(pts[i], pts[i + 1], t, fill, opacity) for i in range(len(pts) - 1)]


def ring(cx, cy, rx, ry, t, fill, opacity=None):
    """An elliptic ring (even-odd path)."""
    ix, iy = rx - t, ry - t
    d = (f'M{num(cx - rx)} {num(cy)}A{num(rx)} {num(ry)} 0 1 1 {num(cx + rx)} {num(cy)}A{num(rx)} {num(ry)} 0 1 1 {num(cx - rx)} {num(cy)}Z'
         f'M{num(cx - ix)} {num(cy)}A{num(ix)} {num(iy)} 0 1 0 {num(cx + ix)} {num(cy)}A{num(ix)} {num(iy)} 0 1 0 {num(cx - ix)} {num(cy)}Z')
    return f'<path d="{d}" fill-rule="evenodd"{attrs(fill, opacity)}/>'


def shaded(parts_fn, base, shade, off=SHADE_OFF):
    """parts_fn(fill) -> elements; draws the shade copy moved down-right, then the base."""
    return [g(parts_fn(shade), f'translate({num(off[0])} {num(off[1])})')] + parts_fn(base)


def face_base(colors=FACE, overlay=None):
    """The kit face; overlay (a colour) tints the forehead (fear, cold)."""
    out = face(colors)
    if overlay:
        y = 46
        a = math.sqrt(53.5 ** 2 - (60.5 - y) ** 2)
        out.insert(2, path(f'M{num(61 - a)} {y}A53.5 53.5 0 0 1 {num(61 + a)} {y}Q61 {y + 8} {num(61 - a)} {y}Z', overlay, .88))
    return out


def rotated(parts, angle, cx=64, cy=64):
    return [g(parts, f'rotate({num(angle)} {num(cx)} {num(cy)})')]


# ---------------------------------------------------------------- eyes

def eyes(y=54, rx=7, ry=9.5, xs=(44, 84), light=True):
    out = []
    for x in xs:
        out.append(ellipse(x, y, rx, ry, INK))
        if light:
            out.append(circle(x + rx * .34, y - ry * .42, rx * .4, WHITE, .95))
    return out


def eyes_closed(y=58, xs=(44, 84), r=9):
    """Closed, relaxed eyes: arcs open upwards (relieved, sleepy)."""
    return [band(x, y - r * .55, r, 6, 25, 155, INK) for x in xs]


def eyes_line(y=56, w=20):
    return [rect(x - w / 2, y - 3.25, w, 6.5, 3.25, INK) for x in (44, 84)]


def eyes_wide(y=54, r=11, py=0, pr=5.5, look=(0, 0)):
    out = []
    for x in (44, 84):
        out += [ellipse(x + 1, y + 1.5, r + 1.2, r * 1.15 + 1.2, FACE[1]), ellipse(x, y, r, r * 1.15, SCLERA),
                circle(x + look[0], y + py + look[1], pr, INK), circle(x + look[0] + pr * .4, y + py + look[1] - pr * .4, pr * .38, WHITE)]
    return out


def eyes_roll(y=54):
    return eyes_wide(y, 11, -6, 5.5)


def eyes_side(y=56, look=1, lid=True):
    """Half-closed eyes looking aside (unamused, smirking)."""
    out = []
    for x in (44, 84):
        px = x + look * 3
        out.append(path(f'M{num(px - 7.5)} {y}A7.5 7.5 0 0 0 {num(px + 7.5)} {y}Z', INK))
        if lid:
            out.append(rect(x - 11, y - 3.25, 22, 6.5, 3.25, INK))
    return out


def eyes_star(y=54, xs=(43, 85), r=15):
    out = []
    for x in xs:
        out += [path(rounded_polygon(star_points(x + 1.5, y + 2, r, r * .48), 2.5), '#c9450f'),
                path(rounded_polygon(star_points(x, y, r, r * .48), 2.5), '#ff7b29'),
                ellipse(x - 3.5, y - 4, 3, 1.8, WHITE, .6, -35)]
    return out


def eyes_x(y=54, s=8):
    out = []
    for x in (44, 84):
        out += [segment((x - s, y - s), (x + s, y + s), 6.5, INK), segment((x - s, y + s), (x + s, y - s), 6.5, INK)]
    return out


def eyes_spiral(y=54, s=3.4):
    out = []
    for x in (44, 84):
        ax, bx = x + s * .25, x - s * .25
        out += [band(ax, y, s, 4, 180, 360, INK), band(bx, y, s * 1.5, 4, 0, 180, INK),
                band(ax, y, s * 2, 4, 180, 360, INK), band(bx, y, s * 2.5, 4, 0, 180, INK),
                band(ax, y, s * 3, 4, 180, 300, INK)]
    return out


def eyes_dollar(y=54):
    out = []
    green, dark = '#2fb35a', '#1d7a3b'
    for x in (44, 84):
        for fill, o in ((dark, 1.2), (green, 0)):
            out += [band(x + o, y - 4.5 + o, 5.5, 4.2, 100, 340, fill), band(x + o, y + 4.5 + o, 5.5, 4.2, 280, 520, fill),
                    rect(x - 1.8 + o, y - 15 + o, 3.6, 30, 1.8, fill)]
    return out


def eyes_big_glossy(y=54, rx=10, ry=12.5):
    """Pleading eyes: big, with two lights."""
    out = []
    for x in (44, 84):
        out += [ellipse(x, y, rx, ry, INK), circle(x + 3, y - 4.5, 4.2, WHITE), circle(x - 3.5, y + 5, 2.2, WHITE, .9)]
    return out


def eyes_watery(y=54):
    out = eyes_big_glossy(y)
    for x in (44, 84):
        out.append(path(f'M{x - 10} {y + 4}Q{x} {y + 16} {x + 10} {y + 4}Q{x + 10} {y + 13} {x} {y + 13}Q{x - 10} {y + 13} {x - 10} {y + 4}Z',
                        TEAR, .85))
    return out


def eyes_tired(y=56):
    out = []
    for x in (44, 84):
        out += [band(x, y - 3, 11, 5, 20, 160, BAGS, .8), path(f'M{x - 7.5} {y - 4}A7.5 7.5 0 0 0 {x + 7.5} {y - 4}Z', INK),
                rect(x - 10, y - 7.25, 20, 6.5, 3.25, INK)]
    return out


def eyes_uneven(y=54):
    """Woozy / zany: one eye big, one small."""
    return [ellipse(44, y, 8.5, 11.5, INK), circle(47, y - 5, 3.3, WHITE), ellipse(85, y + 2, 5, 6, INK), circle(86.8, y - .5, 2, WHITE)]


# ---------------------------------------------------------------- brows

def brows_raised(y=32):
    return [band(x, y + 12, 12, 6, 238, 302, INK) for x in (44, 84)]


def brows_worried(y=36):
    return [band(46, y + 16, 16, 6, 208, 262, INK), band(82, y + 16, 16, 6, 278, 332, INK)]


def brow_raised_one(y=30):
    return [band(44, y + 13, 12, 6, 235, 305, INK), rect(73, y + 10, 22, 6.5, 3.25, INK, rotate=(6, 84, y + 13))]


# ---------------------------------------------------------------- mouths

def mouth_flat(y=86, w=32, x=64):
    return [rect(x - w / 2, y - 3.25, w, 6.5, 3.25, INK)]


def mouth_small_smile(y=68, r=22):
    return [band(64, y, r, 6.5, 38, 142, INK)]


def mouth_small_frown(y=104, r=18):
    return [band(64, y, r, 6.5, 225, 315, INK)]


def mouth_teeth(y=86, w=58, h=22, grid=False, rows=True):
    """A wide row of teeth (beaming, grimacing, cold)."""
    l = 64 - w / 2
    out = [rect(l - 2.5, y - h / 2 - 2.5, w + 5, h + 5, (h + 5) / 2.4, MOUTH), rect(l, y - h / 2, w, h, h / 2.6, WHITE)]
    if rows:
        out.append(rect(l + 2, y - 1.4, w - 4, 2.8, 1.4, '#d7c9bd'))
    if grid:
        for i in range(1, 5):
            x = l + w * i / 5
            out.append(rect(x - 1.3, y - h / 2 + 1, 2.6, h - 2, 1.3, '#d7c9bd'))
    return out


def mouth_kiss(y=86, x=66):
    return [band(x - 2, y - 5, 5.5, 6, 250, 470, INK), band(x - 2, y + 5.5, 5.5, 6, 250, 470, INK)]


TONGUE_DARK = '#c43d55'


def tongue_out(cx, top, w=28, h=32, rotate=0, colors=(TONGUE, TONGUE_DARK), groove=True):
    """A tongue out of the mouth: flat where it leaves the mouth (top, under the lip), round and a little wider at
    the tip; a darker edge at the bottom right, the groove in the middle, a light. rotate turns it round its top."""
    fill, dark = colors
    r = w / 2

    def shape(dx, dy):
        l, rr = cx - r * .9 + dx, cx + r * .9 + dx
        L, R = cx - r + dx, cx + r + dx
        y0, y1 = top + dy, top + h - r + dy
        return (f'M{num(l)} {num(y0)}C{num(L)} {num(y0 + h * .3)} {num(L)} {num(y1 - 4)} {num(L)} {num(y1)}'
                f'A{num(r)} {num(r)} 0 0 0 {num(R)} {num(y1)}C{num(R)} {num(y1 - 4)} {num(R)} {num(y0 + h * .3)} {num(rr)} {num(y0)}Z')
    parts = [path(shape(1.2, 1.6), dark), path(shape(0, 0), fill)]
    if groove:
        parts.append(rect(cx - 1.3, top + 2, 2.6, h * .5, 1.3, dark))
    parts.append(ellipse(cx - r * .5, top + h * .62, r * .2, r * .32, WHITE, .4, 14))
    return [g(parts, f'rotate({num(rotate)} {num(cx)} {num(top)})')] if rotate else parts


def dollar_mark(x, y, s, fill):
    """A $ (two arcs and the bar through them), like the eyes of 🤑."""
    return [band(x, y - s * .82, s, s * .76, 100, 340, fill), band(x, y + s * .82, s, s * .76, 280, 520, fill),
            rect(x - s * .33, y - s * 2.7, s * .66, s * 5.4, s * .33, fill)]


def mouth_tongue(y=80, side=0, half=28, colors=(TONGUE, TONGUE_DARK)):
    """😛 😜: a wide dark mouth, a big tongue hanging out over the lower lip (side = offset of the tongue)."""
    l, r = 64 - half, 64 + half
    mouth = path(f'M{l} {y}Q64 {y + 2} {r} {y}C{r - 2} {y + 14} {64 + half * .5} {y + 19} 64 {y + 19}'
                 f'C{64 - half * .5} {y + 19} {l + 2} {y + 14} {l} {y}Z', MOUTH)
    return [mouth] + tongue_out(64 + side, y + 8, 28, 32, colors=colors)


def mouth_lick(y=82):
    """😋: a smile, the tongue licking at its right corner."""
    return tongue_out(80, y - 5, 19, 21, rotate=-40) + [band(64, y - 23.4, 26, 6.5, 50, 130, INK)]


def mouth_open_tongue(y=74, h=26, half=26, colors=(TONGUE, TONGUE_DARK), mark=None):
    """😝 🤪 🤑: the D mouth wide open, a big tongue hanging out of it (mark: the colour of a $ on it)."""
    l, r = 64 - half, 64 + half
    mouth = path(f'M{l} {y}Q64 {y - 3} {r} {y}C{r - 2} {y + h - 4} {64 + half * .45} {y + h} 64 {y + h}'
                 f'C{64 - half * .45} {y + h} {l + 2} {y + h - 4} {l} {y}Z', MOUTH)
    top = y + h * .42
    out = [mouth] + tongue_out(64, top, 28, 34, colors=colors, groove=mark is None)
    if mark:
        out += dollar_mark(64, top + 19, 4.2, mark)
    return out


def mouth_open_frown(y=84, half=20, h=20):
    l, r = 64 - half, 64 + half
    d = f'M{l} {y + h}C{l} {y - 2} {64 - half * .4} {y - 3} 64 {y - 3}C{64 + half * .4} {y - 3} {r} {y - 2} {r} {y + h}Q64 {y + h - 4} {l} {y + h}Z'
    return [path(d, MOUTH), ellipse(64, y + h - 4.5, half * .55, 4, TONGUE, .9)]


def mouth_wail(y=78, half=24, h=30):
    """Wide open crying/weary mouth (a rounded trapezoid, wider at the bottom)."""
    l, r = 64 - half, 64 + half
    d = (f'M{l + 8} {y}Q64 {y - 5} {r - 8} {y}Q{r + 2} {y + h * .6} {r - 2} {y + h}Q64 {y + h + 4} {l + 2} {y + h}Q{l - 2} {y + h * .6} {l + 8} {y}Z')
    return [path(d, MOUTH), ellipse(64, y + h - 5, half * .6, 6, TONGUE)]


def mouth_scream(y=90, rx=11, ry=17):
    return [ellipse(64, y, rx, ry, MOUTH), ellipse(64, y + ry * .55, rx * .65, ry * .3, TONGUE, .9)]


def mouth_wavy(y=88, w=40, n=4, amp=4, t=6):
    pts = [(64 - w / 2 + w * i / n, y + (amp if i % 2 else -amp)) for i in range(n + 1)]
    return polyline(pts, t, INK)


def mouth_smirk(y=86):
    return [band(54, y - 30, 32, 6.5, 32, 108, INK)]


def mouth_diagonal(y=88, w=34, angle=-14):
    return [rect(64 - w / 2, y - 3.25, w, 6.5, 3.25, INK, rotate=(angle, 64, y))]


def mouth_yawn(y=92):
    return [ellipse(64, y, 17, 20, MOUTH), ellipse(64, y + 9, 11, 8, TONGUE), ellipse(64, y - 14, 10, 3, '#5c260a', .6)]


# ---------------------------------------------------------------- extras

def tear_flying(x, y, s, rotate):
    """A tear thrown off the face: like tear(), with the light turned along with the drop."""
    a = math.radians(rotate)
    hx, hy = -s * .25, s * .15
    lx, ly = hx * math.cos(a) - hy * math.sin(a), hx * math.sin(a) + hy * math.cos(a)
    return [drop(x + 1, y + 1.5, s, TEAR_SHADE, rotate=rotate), drop(x, y, s, TEAR, rotate=rotate),
            ellipse(x + lx, y + ly, s * .16, s * .26, WHITE, .65, rotate)]


def joy_tears(s=14, y=70, dx=14):
    """😂 🤣: the tears fly out of the eyes, the round part out over the edge of the face, the point back toward the eye."""
    return tear_flying(dx, y, s, 52) + tear_flying(127 - dx, y, s, -52)


def sweat(x=96, y=30, s=11, rotate=20):
    return tear(x, y, s, rotate)


def tear_stream(y=60, h=48):
    out = []
    for x in (44, 84):
        out += [rect(x - 4.5, y + 1.5, 12, h, 6, TEAR_SHADE), rect(x - 6, y, 12, h, 6, TEAR), rect(x - 3, y + 6, 3, h * .6, 1.5, WHITE, .6)]
    return out


def eyes_sad_closed(y=58):
    """Closed eyes slanting down at the outer corners (weary, disappointed)."""
    return [rect(34, y - 3.25, 20, 6.5, 3.25, INK, rotate=(18, 44, y)), rect(74, y - 3.25, 20, 6.5, 3.25, INK, rotate=(-18, 84, y))]


def zee(x, y, s, fill, opacity=None):
    """A letter Z, s = its height."""
    w, t = s * .9, s * .24
    pts = [(x, y), (x + w, y), (x + w, y + t), (x + w * .36, y + s - t), (x + w, y + s - t), (x + w, y + s), (x, y + s), (x, y + s - t),
           (x + w * .64, y + t), (x, y + t)]
    return path(rounded_polygon(pts, s * .06), fill, opacity)


def blob(pts):
    """A smooth closed path through the points (Catmull-Rom)."""
    n = len(pts)
    d = f'M{num(pts[0][0])} {num(pts[0][1])}'
    for i in range(n):
        p0, p1, p2, p3 = pts[i - 1], pts[i], pts[(i + 1) % n], pts[(i + 2) % n]
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        d += f'C{num(c1[0])} {num(c1[1])} {num(c2[0])} {num(c2[1])} {num(p2[0])} {num(p2[1])}'
    return d + 'Z'


def sparkle(x, y, r, fill, opacity=None):
    """A four-pointed sparkle."""
    k = r * .28
    d = (f'M{num(x)} {num(y - r)}Q{num(x + k)} {num(y - k)} {num(x + r)} {num(y)}Q{num(x + k)} {num(y + k)} {num(x)} {num(y + r)}'
         f'Q{num(x - k)} {num(y + k)} {num(x - r)} {num(y)}Q{num(x - k)} {num(y - k)} {num(x)} {num(y - r)}Z')
    return path(d, fill, opacity)


def puff(cx, cy, s, base='#eef2f7', shade='#b9c4d3', circles=None):
    """A small cloud made of circles."""
    circles = circles or [(-12, 2, 9), (0, -4, 11), (12, 2, 9), (0, 6, 9)]
    sh = [circle(cx + x * s + 2, cy + y * s + 2.5, r * s, shade) for x, y, r in circles]
    bs = [circle(cx + x * s, cy + y * s, r * s, base) for x, y, r in circles]
    return sh + bs + [ellipse(cx - 4 * s, cy - 6 * s, 5 * s, 2.5 * s, WHITE, .7, -25)]


def motion_arcs(side, y=64, color=None, opacity=.85):
    """Two short arcs beside the (shrunk) face, inside the grid (shaking). side: 'h' (left/right) or 'v' (top/bottom)."""
    color = color or FACE[1]
    if side == 'h':
        return [band(64, y, 54, 5, 160, 200, color, opacity), band(64, y, 60, 5, 165, 195, color, opacity * .7),
                band(64, y, 54, 5, -20, 20, color, opacity), band(64, y, 60, 5, -15, 15, color, opacity * .7)]
    return [band(64, 64, 54, 5, 250, 290, color, opacity), band(64, 64, 60, 5, 255, 285, color, opacity * .7),
            band(64, 64, 54, 5, 70, 110, color, opacity), band(64, 64, 60, 5, 75, 105, color, opacity * .7)]


# ---------------------------------------------------------------- cat head

def cat_head(colors=CAT):
    base, shade = colors
    ears = lambda dx, dy, fill: [path(rounded_polygon([(10 + dx, 62 + dy), (18 + dx, 8 + dy), (58 + dx, 30 + dy)], 7), fill),
                                 path(rounded_polygon([(118 + dx, 62 + dy), (110 + dx, 8 + dy), (70 + dx, 30 + dy)], 7), fill)]
    out = ears(3, 3, shade) + ears(0, 0, base)
    out += [path(rounded_polygon([(24, 44), (25, 20), (45, 31)], 4), CAT_EAR),
            path(rounded_polygon([(104, 44), (103, 20), (83, 31)], 4), CAT_EAR)]
    out += [ellipse(64, 72, 58, 50, shade), ellipse(61, 68.5, 54, 46.5, base), gloss(36, 42, 15, 8, -32, .5),
            circle(20, 62, 3.5, WHITE, .4)]
    for sgn in (-1, 1):
        for dy, a in ((0, -6), (8, 6)):
            x0 = 64 + sgn * 38
            out.append(rect(min(x0, x0 + sgn * 24), 80 + dy, 24, 3.6, 1.8, shade, rotate=(a * sgn, x0, 82 + dy)))
    return out


def cat_nose(y=76):
    return [path(rounded_polygon([(56, y - 3), (72, y - 3), (64, y + 5)], 3), NOSE)]


def cat_mouth(y=84):
    return [band(57, y - 2, 7, 5, 20, 160, INK), band(71, y - 2, 7, 5, 20, 160, INK)]
