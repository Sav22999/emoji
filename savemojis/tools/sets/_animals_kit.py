"""SavEmojis Color — small helpers shared by the animals and nature drawings (see animals.py)."""

from kit import *  # noqa: F401,F403

SH = 'translate(3 3.5)'          # where the darker "shade" copy sits (the main shape is up/left of it)


def sp(d, base, shade, opacity=None):
    """A path with its shade copy under it."""
    return [path(d, shade, transform=SH), path(d, base, opacity)]


def sc(cx, cy, r, base, shade):
    return [circle(cx + 3, cy + 3.5, r, shade), circle(cx, cy, r, base)]


def se(cx, cy, rx, ry, base, shade, rot=0):
    return [ellipse(cx + 3, cy + 3.5, rx, ry, shade, rotate=rot), ellipse(cx, cy, rx, ry, base, rotate=rot)]


def sr(x, y, w, h, r, base, shade, rot=None):
    rot2 = (rot[0], rot[1] + 3, rot[2] + 3.5) if rot else None
    return [rect(x + 3, y + 3.5, w, h, r, shade, rotate=rot2), rect(x, y, w, h, r, base, rotate=rot)]


def eye(x, y, rx=6, ry=8, color=INK):
    """A dark eye with the white light at the top right, like the faces."""
    return [ellipse(x, y, rx, ry, color), circle(x + rx * .4, y - ry * .42, max(1.5, rx * .42), WHITE, .95)]


def eyes(y, dx=18, cx=64, rx=6, ry=8, color=INK):
    return eye(cx - dx, y, rx, ry, color) + eye(cx + dx, y, rx, ry, color)


def nose(x, y, rx=8, ry=5.5, color=INK):
    return [ellipse(x, y, rx, ry, color), ellipse(x - rx * .3, y - ry * .35, rx * .32, ry * .25, WHITE, .5)]


def smile(x, y, r=10, t=4.5, color=INK):
    return [band(x, y, r, t, 30, 150, color)]


def wsmile(x, y, r=7, t=4, color=INK):
    """The 'w' mouth of cats, dogs and bears."""
    return [band(x - r, y, r, t, 10, 170, color), band(x + r, y, r, t, 10, 170, color)]


def seg(x0, y0, x1, y1, t, fill, opacity=None):
    """A thick segment with round ends."""
    length = math.hypot(x1 - x0, y1 - y0)
    angle = math.degrees(math.atan2(y1 - y0, x1 - x0))
    return rect(x0 - t / 2, y0 - t / 2, length + t, t, t / 2, fill, opacity, rotate=(angle, x0, y0))


def g(parts, transform):
    """Group some parts under one transform (mirror, move, rotate)."""
    return f'<g transform="{transform}">' + ''.join(parts) + '</g>'


def mirror(parts):
    return [g(parts, 'matrix(-1 0 0 1 128 0)')]


def legs(xs, top, bottom, w, base, shade, far=()):
    """Straight legs with round feet; legs in `far` are drawn darker (behind)."""
    out = []
    for i, x in enumerate(xs):
        c = shade if i in far else base
        out.append(rect(x, top, w, bottom - top, w / 2, c))
    return out


def hooves(xs, bottom, w, color, h=7):
    return [rect(x, bottom - h, w, h, 2.5, color) for x in xs]
