"""SavEmojis Color — people.

Owns the emoji group(s): "People & Body" — every subgroup except hand-*, hands, hand-prop, body-parts; and "Component" (skin tones, hair). `drawings()` returns {file name: list of SVG elements}; file names are
the code points in lowercase hex joined by "-", without fe0f (as in data/emoji-test.txt minus fe0f).

Every emoji of the set is generated from data/emoji-test.txt: each sequence is split into its persons, skin tones,
gender signs (♂ ♀), roles (🧑‍⚕️ ...) and the ➡️ direction, then drawn by the parametric engine
(_people_engine: heads, busts, small figures) with the pieces of _people_roles, _people_poses and _people_family.
"""

from kit import *  # noqa: F401,F403
from sets._people_engine import *  # noqa: F401,F403
from sets import _people_roles, _people_poses, _people_family

PERSON = {'1f9d1': 'n', '1f468': 'm', '1f469': 'w'}
GENDER_SIGN = {'2642': 'm', '2640': 'w'}


def tone_swatch(tone):
    base, shade = TONES[tone]
    return [rect(18, 20, 96, 96, 24, shade), rect(14, 14, 94, 94, 22, base), gloss(40, 32, 18, 8, -25, .45)]


def units_of(name):
    """'1f9d1-1f3fb-200d-1f430-200d-1f9d1-1f3fc' -> [('1f9d1', '1f3fb'), ('1f430', ''), ('1f9d1', '1f3fc')]."""
    out = []
    for s in name.split('-200d-'):
        p = s.split('-')
        out.append((p[0], p[1] if len(p) > 1 and p[1] in TONES else ''))
    return out


def single_table():
    table = {}
    for mod in (_people_roles, _people_poses):
        table.update(mod.SINGLE)
    return table


def draw_one(name, single):
    units = units_of(name)
    codes = [u[0] for u in units]
    if len(units) == 1 and codes[0] in TONES:
        return tone_swatch(codes[0])
    pair = _people_family.pair_or_family(units)
    if pair is not None:
        return pair
    code, tone = units[0]
    rest = codes[1:]
    flip = '27a1' in rest
    gender = None
    roles = []
    for c in rest:
        if c in GENDER_SIGN:
            gender = GENDER_SIGN[c]
        elif c != '27a1':
            roles.append(c)
    if code in PERSON and roles:
        key, gender = roles[0], PERSON[code]
    else:
        key = code
    if key not in single:
        return None
    parts = single[key](tone, gender)
    return mirror(parts) if flip else parts


def drawings():
    from draw import unicode_list, owner
    single = single_table()
    out = {}
    for f, e, n, g_, s in unicode_list():
        if owner(g_, s) != 'people':
            continue
        parts = draw_one(f, single)
        if parts is not None:
            out[f] = parts
    return out
