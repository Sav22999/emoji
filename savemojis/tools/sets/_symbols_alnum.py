"""SavEmojis Color — symbols: keycaps, alphanumerics (letter and Japanese buttons), geometric shapes."""

from kit import WHITE, circle, ellipse, gloss, path, rect
from sets._symbols_pen import *  # noqa: F401,F403

# ---------------------------------------------------------------- keycaps

KEY_FACE = '#8a9bc0'


def keycap(text, size=54, t=11, max_w=70):
    return (tile(KEY) + [rect(17, 15, 88, 88, 18, KEY[1], .45), rect(16, 14, 86, 86, 18, KEY_FACE)]
            + ink(text_d(text, 59, 57, size, t, max_w), WHITE, KEY[1]))


# ---------------------------------------------------------------- input symbols

NOTE = (6, [('L', 4.6, 8.2, 4.6, 0), ('C', 4.6, 0, 5.2, 2.4, 8.2, 2.6, 7.4, 5.8), ('D', 2.4, 8.4, 2.3)])


def two_rows(top, bottom, size=32, t=7.5, colors=BLUE, glyphs=None):
    d = text_d(top, CX, 42, size, t, 84, glyphs=glyphs) + text_d(bottom, CX, 82, size, t, 84, glyphs=glyphs)
    return tile(colors) + ink(d, WHITE, colors[1])


def symbols_input():
    g = dict(GLYPHS)
    g['♪'] = NOTE
    return two_rows('&%', '#♪', glyphs=g)


def lowercase(word, cy=CY, size=50):
    # lowercase letters use the lower 6/10 of the box: centre the x-height, not the box
    return tile(BLUE) + ink(text_d(word, CX, cy, size, 8, 86), WHITE, BLUE[1])


def lower_rows():
    d = text_d('ab', CX, 34, 40, 7.5, 84) + text_d('cd', CX, 76, 40, 7.5, 84)
    return tile(BLUE) + ink(d, WHITE, BLUE[1])


# ---------------------------------------------------------------- Japanese buttons

def kanji(ch, colors, size=72, t=7):
    return tile(colors) + ink(text_d([ch], CX, CY, size, t), WHITE, colors[1])


def kanji_disc(ch, colors=RED):
    return disc(colors) + ink(text_d([ch], 61, 60.5, 62, 6.5), WHITE, colors[1])


# ---------------------------------------------------------------- geometric

def square(colors, size):
    x = 64 - size / 2 - 1
    return tile(colors, x, size, max(8, size * .22), shine=True)


def shaped(pts, colors, rr, shine):
    base, shade = colors
    inner = [(x - 2.5, y - 2.5) for x, y in inset(pts, 3.5)]
    out = [path(round_poly_d(pts, rr), shade), path(round_poly_d(inner, rr * .9), base)]
    if shine:
        x, y, rx, ry, r = shine
        out.append(ellipse(x, y, rx, ry, WHITE, .5, r))
    return out


def diamond(colors, k=1):
    c = 64
    pts = [(c, c - 60 * k), (c + 60 * k, c), (c, c + 60 * k), (c - 60 * k, c)]
    return shaped(pts, colors, 12 * k, (c - 26 * k, c - 24 * k, 12 * k, 4.5 * k, -45))


def triangle(colors, up=True):
    if up:
        pts = [(64, 12), (120, 110), (8, 110)]
        sh = (50, 44, 10, 4, -60)
    else:
        pts = [(8, 18), (120, 18), (64, 116)]
        sh = (34, 28, 12, 4, 0)
    return shaped(pts, colors, 11, sh)


def diamond_dot():
    petal = 'M64 22Q70 58 106 64Q70 70 64 106Q58 70 22 64Q58 58 64 22Z'
    return diamond(BLUE) + [path(petal, '#7fbaf7', transform='translate(-2.5 -2.5)'), circle(61.5, 61.5, 9, WHITE),
                            circle(61.5, 61.5, 4.5, BLUE[0])]


def radio():
    return disc(LIGHT) + [path(ring_d((61, 60.5), 32, 5), SLATE[1]), circle(61, 60.5, 17, SLATE[0]),
                          ellipse(55, 54, 6, 3.5, WHITE, .5, -35)]


def square_button(outer, inner_col):
    return tile(outer) + [path(strokes_d([('Z', 34, 34, 88, 34, 88, 88, 34, 88)], 10), inner_col)]


DRAW = {
    '23-20e3': lambda: keycap('#', 62),
    '2a-20e3': lambda: keycap('*', 66),
    '1f51f': lambda: keycap('10', 50, 10, 66),
    '1f520': lambda: two_rows('AB', 'CD'),
    '1f521': lower_rows,
    '1f522': lambda: two_rows('12', '34'),
    '1f523': symbols_input,
    '1f524': lambda: tile(BLUE) + ink(text_d('abc', CX, 50, 44, 8, 88), WHITE, BLUE[1]),
    '1f170': lambda: word_tile(RED, 'A', 64, 13),
    '1f18e': lambda: word_tile(RED, 'AB', 54, 12),
    '1f171': lambda: word_tile(RED, 'B', 64, 13),
    '1f17e': lambda: word_tile(RED, 'O', 64, 13),
    '1f191': lambda: word_tile(RED, 'CL', 52, 11),
    '1f198': lambda: word_tile(RED, 'SOS', 46, 9, 90),
    '1f192': lambda: word_tile(BLUE, 'COOL', 40, 7.5, 92),
    '1f193': lambda: word_tile(BLUE, 'FREE', 40, 7.5, 92),
    '1f195': lambda: word_tile(BLUE, 'NEW', 40, 9, 88),
    '1f197': lambda: word_tile(BLUE, 'OK', 52, 11),
    '1f199': lambda: word_tile(BLUE, 'UP!', 46, 10, 88),
    '1f17f': lambda: word_tile(BLUE, 'P', 64, 13),
    '2139': lambda: word_tile(BLUE, 'i', 66, 14),
    '1f194': lambda: word_tile(PURPLE, 'ID', 54, 12),
    '1f196': lambda: word_tile(ORANGE, 'NG', 52, 11),
    '1f19a': lambda: word_tile(ORANGE, 'VS', 52, 11),
    '24c2': lambda: disc(BLUE) + ink(text_d('M', 61, 60.5, 54, 11), WHITE, BLUE[1]),
    '1f201': lambda: kanji('ココ', BLUE, 66),
    '1f202': lambda: kanji('サ', BLUE),
    '1f237': lambda: kanji('月', ORANGE),
    '1f236': lambda: kanji('有', ORANGE),
    '1f22f': lambda: kanji('指', GREEN),
    '1f250': lambda: kanji('得', RED),
    '1f239': lambda: kanji('割', RED),
    '1f21a': lambda: kanji('無', ORANGE),
    '1f232': lambda: kanji('禁', RED),
    '1f251': lambda: kanji('可', RED),
    '1f238': lambda: kanji('申', ORANGE),
    '1f234': lambda: kanji('合', RED),
    '1f233': lambda: kanji('空', BLUE),
    '3297': lambda: kanji_disc('祝'),
    '3299': lambda: kanji_disc('秘'),
    '1f23a': lambda: kanji('営', ORANGE),
    '1f235': lambda: kanji('満', RED),
    '1f534': lambda: disc(RED),
    '1f7e0': lambda: disc(ORANGE),
    '1f7e1': lambda: disc(YELLOW),
    '1f7e2': lambda: disc(GREEN),
    '1f535': lambda: disc(BLUE),
    '1f7e3': lambda: disc(PURPLE),
    '1f7e4': lambda: disc(BROWN),
    '26ab': lambda: disc(BLACK),
    '26aa': lambda: disc(LIGHT),
    '1f7e5': lambda: tile(RED),
    '1f7e7': lambda: tile(ORANGE),
    '1f7e8': lambda: tile(YELLOW),
    '1f7e9': lambda: tile(GREEN),
    '1f7e6': lambda: tile(BLUE),
    '1f7ea': lambda: tile(PURPLE),
    '1f7eb': lambda: tile(BROWN),
    '2b1b': lambda: tile(BLACK),
    '2b1c': lambda: tile(LIGHT),
    '25fc': lambda: square(BLACK, 86),
    '25fb': lambda: square(LIGHT, 86),
    '25fe': lambda: square(BLACK, 64),
    '25fd': lambda: square(LIGHT, 64),
    '25aa': lambda: square(BLACK, 42),
    '25ab': lambda: square(LIGHT, 42),
    '1f536': lambda: diamond(ORANGE),
    '1f537': lambda: diamond(BLUE),
    '1f538': lambda: diamond(ORANGE, .6),
    '1f539': lambda: diamond(BLUE, .6),
    '1f53a': lambda: triangle(RED),
    '1f53b': lambda: triangle(RED, False),
    '1f4a0': diamond_dot,
    '1f518': radio,
    '1f533': lambda: square_button(LIGHT, BLACK[0]),
    '1f532': lambda: square_button(BLACK, WHITE),
}
DRAW.update({f'{0x30 + i:x}-20e3': (lambda i=i: keycap(str(i))) for i in range(10)})
