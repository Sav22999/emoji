"""SavEmojis Color — hands and body parts.

Owns the emoji group(s): "People & Body" — subgroups hand-*, hands, hand-prop, body-parts. `drawings()` returns {file name: list of SVG elements}; file names are
the code points in lowercase hex joined by "-", without fe0f (as in data/emoji-test.txt minus fe0f).

Every hand is built by the hand engine (_hands_engine.py): one palm, four fingers and a thumb, posed with a few
parameters and turned/mirrored with one transform, so the gestures look like one family.
"""

from kit import *  # noqa: F401,F403
from sets._hands_engine import *  # noqa: F401,F403
from sets._hands_body import TONED, PLAIN

H = draw_hand
FLIP_X = S(-1, 1)
FLIP_Y = S(1, -1)


def thumbs(t, G, box=(7, 7, 118, 117)):
    """The thumbs-up fist, turned by G (page transform applied after the upright pose)."""
    return H(t, chain(G, place(rot=90)), box=box, f='ffff', thumb='up')


def waving(t):
    return (H(t, place(rot=-16), box=(18, 12, 112, 120), f='UUUU', a={'i': -8, 'm': -2, 'r': 5, 'l': 12}, thumb='out')
            + [path(band_d(64, 62, 52, 6, 196, 232), MOTION[0]), path(band_d(64, 62, 60, 6, 202, 226), MOTION[0], .6),
               path(band_d(64, 62, 52, 6, -40, -6), MOTION[0]), path(band_d(64, 62, 60, 6, -34, -12), MOTION[0], .6)])


def pushing(t, mirror):
    """A hand pushing sideways: the palm turned towards the push, motion marks behind."""
    if mirror:
        lines = [dash(8, y, 22 - (y == 60) * 4, y) for y in (40, 60, 80)]
        return lines + H(t, chain(FLIP_X, place(rot=-10)), box=(30, 8, 120, 120), f='UUUU', thumb='side', ta=-30)
    lines = [dash(106 + (y == 60) * 4, y, 120, y) for y in (40, 60, 80)]
    return lines + H(t, place(rot=-10), box=(8, 8, 98, 120), f='UUUU', thumb='side', ta=-30)


def aim(target, fingers='imrl'):
    """Angles and length factors that bring the tips of the fingers to one point (hand coordinates)."""
    a, k = {}, {}
    tx, ty = target
    for c in fingers:
        (bx, by), w, L = FINGERS[c]
        by += 6
        a[c] = math.degrees(math.atan2(tx - bx, by - ty))
        k[c] = (math.hypot(tx - bx, ty - by) + 1 - 6) / L
    return a, k


def thumb_to(target, base=(-20, 11)):
    """Angle and length factor of a thumb ('out') from base to target."""
    tx, ty = target
    bx, by = base
    return dict(ta=math.degrees(math.atan2(tx - bx, by - ty)), tk=(math.hypot(tx - bx, ty - by) + 2) / 32, tb=base)


def ok_hand(t):
    ring = [arc_piece(-25, -33, 12.5, 12.5, 150, 400, 1)]
    return H(t, place(rot=6), f='nUUU', a={'m': -3, 'r': 7, 'l': 17}, thumb='out', **thumb_to((-35, -25)), extra=ring)


def pinched(t):
    a, k = aim((0, -50))
    return H(t, place(), f='UUUU', a=a, k=k, thumb='out', **thumb_to((-1, -48), (-22, 4)), grow=1.15)


def pinching(t):
    return H(t, chain(R(-20), FLIP_Y, place(rot=90)), f='fUff', a={'m': 1}, k={'m': .9}, thumb='out', ta=-1,
             tk=1.55, tb=(-29, 2), grow=1.15, mound=False)


def finger_snap(t):
    return H(t, place(rot=6), f='fUff', a={'m': -28}, k={'m': .62}, thumb='out', ta=22, tk=1.36, tb=(-26, 4))


def pointing_viewer(t):
    nail = mix(skin(t)[2], WHITE, .3)
    tip = [ell_piece(-6, -16, 16, 16.5, 6), ell_piece(-6, -23, 9, 7.5, 7, shade=False, colors=(nail, nail)),
           ell_piece(-9, -25, 3.5, 2, 7, rot=-20, shade=False, colors=(WHITE, WHITE))]
    return H(t, place(), f='ffff', thumb='side', view='back', extra=tip, grow=1.1)


def oncoming_fist(t):
    return (H(t, place(rot=-8), box=(16, 16, 112, 116), f='ffff', thumb='side', view='back')
            + rays(64, 64, 52, 62, (-150, -110, -70, -30, 200), 6, '#ffb52e'))


def side_fist(t, left):
    G = place(rot=-90) if left else chain(FLIP_X, place(rot=-90))
    box = (6, 18, 104, 112) if left else (24, 18, 122, 112)
    xs = (106, 122) if left else (22, 6)
    lines = [dash(xs[0], y, xs[1], y) for y in (44, 64, 84)]
    return lines + H(t, G, box=box, f='ffff', thumb='across')


def writing(t):
    tip = (-34, 40)
    pen = [cap(tip, 32, 11, 108, 2.5, colors=('#4f7fe8', '#2f5cc0'), shine=True),
           cap(tip, 32, 11, 20, 2.6, colors=('#2b303b', '#191c22'), shade=False),
           cap((tip[0] + 14.3, tip[1] - 22.9), 32, 11.6, 6, 2.6, colors=('#c9d3e3', '#c9d3e3'), shade=False)]
    paper = [rect(10, 110, 62, 7, 3.5, INK, .85)]
    return paper + H(t, place(rot=-30), box=(18, 6, 120, 116), f='ffff', thumb='side', ta=20, tb=(-24, 2), extra=pen)


def nail_polish(t):
    red = HEART
    bottle = [rect(92, 84, 26, 30, 8, red[1]), rect(89, 80, 26, 30, 8, red[0]), rect(95, 66, 14, 16, 4, '#2b303b'),
              ellipse(96, 90, 3, 7, WHITE, .5, 10)]
    hand = H(t, place(rot=24), box=(6, 6, 96, 120), f='UUUU', thumb='out', ta=-30, view='back', nails=True)
    hand = [e.replace(f'fill="{skin(t)[2]}"', f'fill="{red[0]}"') for e in hand]
    return hand + bottle


def selfie(t):
    phone = [rr_piece(-26, -78, 46, 84, 9, 2.5, colors=('#3b4250', '#262b35'), shine=True),
             rr_piece(-17, -70, 10, 10, 5, 2.6, colors=('#1b1e25', '#1b1e25'), shade=False),
             rr_piece(-18, -71, 4, 4, 2, 2.7, colors=('#8fa0b8', '#8fa0b8'), shade=False)]
    return H(t, place(rot=12), f='ffff', thumb='side', ta=-4, tb=(-23, 6), extra=phone)


# ---------------------------------------------------------------- two hands

def two_hands(specs, box=(6, 8, 122, 120), grow=1.3, extra_page=()):
    """Several hands fitted together in the box. specs = [(tone, G, hand kwargs, extra pieces)], drawn in that order."""
    groups = [(tone, G, hand(**kw) + list(extra)) for tone, G, kw, extra in specs]
    allp = []
    for _, G, pieces in groups:
        allp += [Piece(p.kind, p.geom, mul(G, p.M), p.z) for p in pieces]
    F = fit(allp, I, box, grow)
    out = []
    for tone, G, pieces in groups:
        out += render(pieces, mul(F, G), skin(tone))
    return out + list(extra_page)


def clapping(t):
    sparks = rays(64, 50, 46, 58, (-130, -90, -50), 6, '#ffb52e')
    return two_hands([(t, place(rot=26, cx=40), dict(f='UUUU', thumb='side', ta=-24, view='back'), ()),
                      (t, place(rot=-30, cx=86, cy=70, mirror=True), dict(f='UUUU', thumb='side', ta=-24), ())],
                     box=(8, 26, 120, 122)) + sparks


def raising(t):
    sparks = [dash(12, 22, 6, 12), dash(64, 14, 64, 4), dash(116, 22, 122, 12)]
    return two_hands([(t, place(rot=-14, cx=36), dict(f='UUUU', a=SPREAD, thumb='out', ta=-56), ()),
                      (t, place(rot=14, cx=92, mirror=True), dict(f='UUUU', a=SPREAD, thumb='out', ta=-56), ())],
                     box=(4, 22, 124, 122)) + sparks


def open_hands(t):
    return two_hands([(t, place(rot=-32, cx=10), dict(f='UUUU', a={'i': -6, 'm': -2, 'r': 3, 'l': 8}, thumb='out', ta=-50), ()),
                      (t, place(rot=32, cx=118, mirror=True), dict(f='UUUU', a={'i': -6, 'm': -2, 'r': 3, 'l': 8}, thumb='out', ta=-50), ())],
                     box=(4, 14, 124, 114))


def palms_up(t):
    flat = lambda rot, cx, mirror: chain(T(cx, 64), R(rot), S(1, .62), T(-cx, -64), place(cx=cx, mirror=mirror))
    return two_hands([(t, flat(-6, 36, True), dict(f='UUUU', a={'i': -8, 'm': -3, 'r': 2, 'l': 7}, thumb='out', ta=-64), ()),
                      (t, flat(6, 88, False), dict(f='UUUU', a={'i': -8, 'm': -3, 'r': 2, 'l': 7}, thumb='out', ta=-64), ())],
                     box=(4, 26, 124, 106))


def folded(t):
    narrow = lambda rot, cx, mirror: place(rot=rot, cx=cx, mirror=mirror, sx=.5, s=1, pivot=(0, -40))
    shine = [rays(64, 30, 26, 34, (-150, -90, -30), 5, '#ffb52e')]
    return two_hands([(t, narrow(7, 54, False), dict(f='UUUU', a={c: 0 for c in 'imrl'}, thumb='side', ta=-4,
                                                       view='back'), ()),
                      (t, narrow(-7, 74, True), dict(f='UUUU', a={c: 0 for c in 'imrl'}, thumb='side', ta=-4), ())],
                     box=(24, 22, 104, 124)) + shine[0]


def heart_hands(t):
    base, shade, nail = skin(t)
    pieces = []
    for m in (1, -1):
        M = chain(T(64, 0), S(m, 1), T(-64, 0))
        pieces += [
            Piece('rr', (-15, -22, 30, 44, 14), chain(M, T(22, 84), R(-20)), 2, shine=m == 1),     # palm, at the side
            arc_piece(43, 56, 19, 16, 150, 352, 3, M),                                           # curled fingers
            cap((27, 76), 132, 15, 52, 4, M=None) if False else Piece('cap', (15, 50), chain(M, T(25, 74), R(134)), 4),
        ]
    out = render(pieces, I, (base, shade, nail))
    for m in (1, -1):
        for a in (205, 255, 305):
            p0, p1 = polar(43, 56, 12, a), polar(43, 56, 26, a)
            x0, x1 = (p0[0], p1[0]) if m == 1 else (128 - p0[0], 128 - p1[0])
            out.append(dash(x0, p0[1], x1, p1[1], 2.6, shade))
    return out


SLEEVES = (('#5c8ee6', '#3f6fc6'), ('#9a72e0', '#7a52c2'))


def handshake(t1, t2, tilt=30):
    """1faf1 (rightwards hand, tone t1) from the bottom left shaking 1faf2 (leftwards hand, tone t2) from the bottom right:
    A's fingers wrap over the back of B's hand, B's thumb lies on A's hand, a cuff at each wrist."""
    c, s_ = math.cos(math.radians(tilt)), math.sin(math.radians(tilt))
    cx, cy = 64, 58
    groups = []
    for side, tone in ((1, t1), (-1, t2)):
        ux, uy = c * side, -s_                       # wrist -> fingers
        pc = (cx - ux * 26, cy - uy * 26 + 12)
        ang = -tilt * side
        palm = Piece('rr', (-38, -21, 76, 42, 20), chain(T(*pc), R(ang)), 1, shine=True)
        cuff = Piece('rr', (-9, -25, 18, 50, 8), chain(T(pc[0] - ux * 40, pc[1] - uy * 40), R(ang)), 2,
                     colors=SLEEVES[0 if side == 1 else 1])
        groups.append(((palm, cuff), tone, pc, (ux, uy)))
    (_, _, pa, ua), (_, _, pb, ub) = groups
    # A's fingers across the back of B's hand, from its upper edge towards the lower one
    nb = (-ub[1], ub[0]) if -ub[1] > 0 else (ub[1], -ub[0])        # B's upper-edge normal (pointing up-right)
    nb = (abs(nb[0]), -abs(nb[1]))
    down = (-nb[0], -nb[1])
    fang = math.degrees(math.atan2(down[0], -down[1]))
    fingers = []
    for i, o in enumerate((-8, 4, 16, 28)):
        b = (pb[0] + nb[0] * 17 + ub[0] * -o, pb[1] + nb[1] * 17 + ub[1] * -o)
        fingers.append(Piece('cap', (12.5, 32 - i * 2.5), chain(T(*b), R(fang)), 3))
    # B's thumb along the upper edge of A's hand, pointing back towards A's wrist
    na = (-abs(ua[1]), -abs(ua[0]))
    tb = (pa[0] + na[0] * 15 + ua[0] * 22, pa[1] + na[1] * 15 + ua[1] * 22)
    tang = math.degrees(math.atan2(-ua[0], ua[1]))
    thumb = [Piece('cap', (15, 36), chain(T(*tb), R(tang)), 4, shine=True)]
    order = [(groups[0][0], t1), (groups[1][0], t2), (fingers, t1), (thumb, t2)]
    allp = [p for ps, _ in order for p in ps]
    F = fit(allp, I, (4, 14, 124, 116), 1.3)
    out = []
    for ps, tone in order:
        out += render(list(ps), F, skin(tone))
    return out


GESTURES = {
    # hand-fingers-open
    '1f44b': waving,
    '1f91a': lambda t: H(t, place(mirror=True), f='UUUU', thumb='out', view='back'),
    '1f590': lambda t: H(t, place(), f='UUUU', a=SPREAD, thumb='out', ta=-60),
    '270b': lambda t: H(t, place(), f='UUUU', thumb='out'),
    '1f596': lambda t: H(t, place(), f='UUUU', a={'i': -14, 'm': -11, 'r': 11, 'l': 15}, thumb='out', ta=-58),
    '1faf1': lambda t: H(t, place(rot=90), f='UUUU', thumb='side', ta=-22),
    '1faf2': lambda t: H(t, chain(FLIP_X, place(rot=90)), f='UUUU', thumb='side', ta=-22),
    '1faf3': lambda t: H(t, chain(R(8), S(1, .58), place(mirror=True)), f='UUUU', a=SPREAD, thumb='out', ta=-70, view='back',
                         box=(6, 20, 122, 108)),
    '1faf4': lambda t: H(t, chain(R(-8), S(1, .58), place()), f='UUUU', a=SPREAD, thumb='out', ta=-70, box=(6, 20, 122, 108)),
    '1faf7': lambda t: pushing(t, False),
    '1faf8': lambda t: pushing(t, True),
    # hand-fingers-partial
    '1f44c': ok_hand,
    '1f90c': pinched,
    '1f90f': pinching,
    '270c': lambda t: H(t, place(), f='UUff', a={'i': -12, 'm': 8}, thumb='across'),
    '1f91e': lambda t: H(t, place(), f='UUff', a={'i': 18, 'm': -17}, k={'i': .95, 'm': .92}, z={'m': 1.5}, thumb='across'),
    '1faf0': finger_snap,
    '1f91f': lambda t: H(t, place(), f='UffU', a={'i': -8, 'l': 14}, thumb='out', ta=-62),
    '1f918': lambda t: H(t, place(), f='UffU', a={'i': -8, 'l': 12}, thumb='across', ta=82, tk=.9),
    '1f919': lambda t: H(t, place(rot=-24), f='fffU', a={'l': 34}, thumb='out', ta=-80, tk=1.05),
    # hand-single-finger
    '1f448': lambda t: H(t, place(rot=-90, mirror=True), f='Ufff', a={'i': 2}, thumb='side', view='back'),
    '1f449': lambda t: H(t, place(rot=90), f='Ufff', a={'i': 2}, thumb='side', view='back'),
    '1f446': lambda t: H(t, place(mirror=True), f='Ufff', a={'i': 2}, thumb='side', view='back'),
    '1f595': lambda t: H(t, place(mirror=True), f='fUff', thumb='side', view='back'),
    '1f447': lambda t: H(t, place(rot=180), f='Ufff', a={'i': 2}, thumb='side', view='back'),
    '261d': lambda t: H(t, place(), f='Ufff', a={'i': 2}, thumb='across'),
    '1faf5': pointing_viewer,
    # hand-fingers-closed
    '1f44d': lambda t: thumbs(t, I),
    '1f44e': lambda t: thumbs(t, FLIP_Y),
    '1faf9': lambda t: thumbs(t, R(-90)),
    '1fafa': lambda t: thumbs(t, chain(FLIP_X, R(-90))),
    '270a': lambda t: H(t, place(), f='ffff', thumb='across', grow=1.15),
    '1f44a': oncoming_fist,
    '1f91b': lambda t: side_fist(t, True),
    '1f91c': lambda t: side_fist(t, False),
    # hands
    '1f44f': clapping,
    '1f64c': raising,
    '1faf6': heart_hands,
    '1f450': open_hands,
    '1f932': palms_up,
    '1f64f': folded,
    '1f91d': lambda t: handshake(t, t),
    # hand-prop
    '270d': writing,
    '1f485': nail_polish,
    '1f933': selfie,
}


def drawings():
    out = {}
    for code, draw in GESTURES.items():
        for tone in TONES:
            out[tone_name(code, tone)] = draw(tone)
    for code, draw in TONED.items():
        for tone in TONES:
            out[tone_name(code, tone)] = draw(tone)
    for code, draw in PLAIN.items():
        out[code] = draw()
    for t1 in TONES:
        for t2 in TONES:
            if t1 and t2 and t1 != t2:
                out[f'1faf1-{t1}-200d-1faf2-{t2}'] = handshake(t1, t2)
    return out
