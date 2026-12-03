"""SavEmojis Color — food, drink and activities.

Owns the emoji group(s): "Food & Drink", "Activities". `drawings()` returns {file name: list of SVG elements}; file names are
the code points in lowercase hex joined by "-", without fe0f (as in data/emoji-test.txt minus fe0f).
"""

from kit import *  # noqa: F401,F403

# The drawings live in helper modules (tools/sets/_food_*.py): plants (fruit, vegetables), dishes (prepared and asian food),
# sweets (sweets, drinks, dishware), events (events, award medals), sports, games (games, arts & crafts).


def pizza():
    crust = rect(14, 14, 100, 22, 11, '#d98a32')
    cheese = path(rounded_polygon([(20, 28), (108, 28), (64, 120)], 8), '#ffd24d')
    out = [rect(14, 18, 100, 22, 11, '#b8691f'), cheese, crust, rect(22, 18, 40, 6, 3, WHITE, .35)]
    for x, y, r in ((48, 50, 9), (78, 52, 8), (62, 78, 8), (66, 102, 5)):
        out += [circle(x + 1.5, y + 1.5, r, '#a92e25'), circle(x, y, r, '#e04a3a'), circle(x - r * .35, y - r * .35, r * .3, WHITE, .4)]
    return out


def party_popper():
    cone = path('M16 116L44 48L84 88Z', '#ffc83a')
    stripes = [path('M27 90L36 68L58 90L49 94Z', '#7b55e0'), path('M19 109L23 100L36 112L28 114Z', '#7b55e0')]
    confetti = [rect(64, 18, 6, 18, 3, '#ff6f9a', rotate=(30, 67, 27)), rect(96, 42, 6, 18, 3, '#4fb3f0', rotate=(-40, 99, 51)),
                circle(86, 20, 5, '#5cb34a'), circle(110, 70, 5, '#ffc83a'), circle(54, 34, 4, '#4fb3f0'),
                band(98, 24, 10, 4.5, 120, 300, '#e0403b'), band(80, 104, 9, 4.5, 280, 460, '#7b55e0')]
    return [path('M18 120L46 52L86 92Z', '#d98a1c'), cone] + stripes + [ellipse(40, 66, 3, 9, WHITE, .45, 22)] + confetti


def drawings():
    import importlib
    out = {}
    out['1f355'] = pizza()
    out['1f389'] = party_popper()
    for mod in ('plants', 'dishes', 'sweets', 'events', 'sports', 'games'):
        try:
            m = importlib.import_module(f'sets._food_{mod}')
        except ModuleNotFoundError as e:
            if e.name != f'sets._food_{mod}':
                raise
            continue
        out.update(m.drawings())
    return out
