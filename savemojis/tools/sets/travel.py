"""SavEmojis Color — travel, places, sky and weather.

Owns the emoji group(s): "Travel & Places". `drawings()` returns {file name: list of SVG elements}; file names are
the code points in lowercase hex joined by "-", without fe0f (as in data/emoji-test.txt minus fe0f).
"""

from kit import *  # noqa: F401,F403
from . import _travel_sky, _travel_ground, _travel_rail_air, _travel_places


def star_symbol():
    shade = rounded_polygon(star_points(66, 70, 60, 27), 7)
    base = rounded_polygon(star_points(63, 66, 57, 25.5), 7)
    return [path(shade, GOLD[1]), path(base, GOLD[0]), ellipse(48, 46, 10, 5.5, WHITE, .55, -35)]


def fire():
    outer = 'M64 124C34 124 16 104 16 78C16 54 34 42 38 18C50 30 54 42 54 50C60 38 64 22 60 4C84 18 112 44 112 80C112 106 94 124 64 124Z'
    middle = 'M64 124C44 124 34 110 34 94C34 78 46 70 50 56C56 66 58 74 58 80C64 72 70 62 70 50C86 62 96 78 96 96C96 112 84 124 64 124Z'
    inner = 'M64 124C54 124 48 116 48 106C48 96 56 90 60 82C64 90 66 94 66 98C70 94 72 90 74 86C80 94 82 100 82 108C82 118 74 124 64 124Z'
    return [path(outer, '#f05a2a'), path(middle, '#ff9a2e'), path(inner, '#ffd84d'), ellipse(36, 70, 6, 12, WHITE, .35, 20)]


def rocket():
    body = 'M64 6C86 24 92 54 86 88H42C36 54 42 24 64 6Z'
    parts = [path('M42 70L20 96L44 92Z', '#e0403b'), path('M86 70L108 96L84 92Z', '#e0403b'),
             path('M48 92H80L74 104H54Z', '#8792a2'),
             path('M54 104H74C74 114 70 120 64 126C58 120 54 114 54 104Z', '#ff9a2e'),
             path('M58 104H70C70 110 68 114 64 118C60 114 58 110 58 104Z', '#ffd84d'),
             path('M66 10C86 28 90 56 86 88H70C74 60 72 30 66 10Z', '#c9d2de'),
             circle(64, 48, 13, '#8792a2'), circle(64, 48, 9.5, '#4fb3f0'), ellipse(60, 44, 3.5, 2, WHITE, .7, -35),
             path('M64 6C70 11 75 17 78 24H50C53 17 58 11 64 6Z', '#e0403b')]
    return [f'<g transform="rotate(45 64 64)">' + ''.join([path(body, '#eef2f7')] + parts) + '</g>', ]


def drawings():
    out = {}
    out.update(_travel_sky.drawings())
    out.update(_travel_ground.drawings())
    out.update(_travel_rail_air.drawings())
    out.update(_travel_places.drawings())
    out['2b50'] = star_symbol()
    out['1f525'] = fire()
    out['1f680'] = rocket()
    return out
