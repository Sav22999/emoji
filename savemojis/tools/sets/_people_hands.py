"""SavEmojis Color — people: the arms and hands of the gestures on the bust.

The hands are the hands of the hands set (one organic outline, see _hands_engine.py), placed with the helpers of
_smileys_hands.py: wrist_at() puts the wrist of a hand at the end of a sleeve. sleeve() draws only the arm (the old
arm() of the engine ends in a round hand).
"""

from kit import *  # noqa: F401,F403
from sets._people_engine import seg, g, D
from sets._smileys_hands import palm_hand, covering, hand_skin, wrist_at, put, HC  # noqa: F401


def sleeve(points, cl, t=14):
    """An arm in its sleeve along points (shoulder ... wrist), with its shade copy."""
    def f(col):
        return [seg(points[i], points[i + 1], t, col) for i in range(len(points) - 1)]
    return [g(f'translate({D} {D})', f(cl[1]))] + f(cl[0])


def arm_hand(points, cl, tone, h, k, rot=0, mirror=False, t=14, sy=1):
    """A sleeve along points and the hand h with its wrist at the last point."""
    return sleeve(points, cl, t) + wrist_at(h, points[-1], k, rot, mirror, hand_skin(tone), sy)


def open_hand(spread=False, thumb='out'):
    a = {'i': -14, 'm': -3, 'r': 8, 'l': 19} if spread else None
    return palm_hand(a=a, thumb=thumb)


def index_up():
    return palm_hand('i', a={'i': 0}, thumb='across')
