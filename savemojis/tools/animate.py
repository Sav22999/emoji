#!/usr/bin/env python3
"""
SavEmojis Color Animated — some emojis of SavEmojis Color that move: the same drawings, with a short loop.

    python3 savemojis/tools/animate.py            # animated/svg/  (animated SVG files, CSS animations)
    python3 savemojis/tools/animate.py --export   # + animated/webp/ (256 px) and animated/gif/ (160 px)
    python3 savemojis/tools/animate.py --only 1f602 2764 --export

The drawing is not drawn again: each animated SVG is the SVG of svg/ split into its parts (a part inside a rotated
<g> keeps its rotation), the parts grouped (head, eyes, mouth, tears…) and the groups moved by CSS @keyframes, so
the animated emoji is always the same as the still one. A group is moved around a point given in the 128 × 128
grid (transform-box: view-box). Every animation of an emoji loops in LOOP seconds, so that the WebP and GIF files
loop too; with "reduce motion" in the system the emoji stays still.

The parts are picked by their place in the drawing: if a drawing changes, the number of its parts is checked
(PARTS) and the tool stops, so that the groups can be checked again.

--export needs Google Chrome (to draw the frames), img2webp (libwebp) and ffmpeg.
"""

import argparse
import math
import os
import re
import shutil
import subprocess
import sys
import tempfile
import xml.etree.ElementTree as ET

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, '..'))
SVG_IN = os.path.join(ROOT, 'svg')
OUT = os.path.join(ROOT, 'animated')
NS = 'http://www.w3.org/2000/svg'
CHROME = os.environ.get('CHROME', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome')
FPS = 25
ET.register_namespace('', NS)


# ---------- the parts of a drawing ----------

def parts(name):
    """The elements of svg/<name>.svg one by one; a part inside a <g transform> is wrapped in its own <g transform>."""
    root = ET.parse(os.path.join(SVG_IN, f'{name}.svg')).getroot()
    out = []

    def walk(el, transforms):
        for ch in el:
            if ch.tag == f'{{{NS}}}g' and set(ch.attrib) <= {'transform'}:
                walk(ch, transforms + ([ch.get('transform')] if ch.get('transform') else []))
                continue
            s = ET.tostring(ch, encoding='unicode').replace(f' xmlns="{NS}"', '').strip()
            for t in reversed(transforms):
                s = f'<g transform="{t}">{s}</g>'
            out.append(s)
    walk(root, [])
    return out


class Drawing:
    """The parts of a drawing, to pick by index: d[4], d[4:6]; d.check(n) stops if the drawing has changed."""

    def __init__(self, name):
        self.name, self.p = name, parts(name)

    def check(self, n):
        if len(self.p) != n:
            sys.exit(f'{self.name}: {len(self.p)} parts, the animation expects {n}: check its groups in tools/animate.py')
        return self

    def __getitem__(self, k):
        return self.p[k] if isinstance(k, slice) else [self.p[k]]


def G(cls, *items):
    """A group to move: <g class="cls">…</g>; items are lists of parts (or other groups)."""
    return [f'<g class="{cls}">' + ''.join(x for item in items for x in item) + '</g>']


def A(cls, x, y, animation):
    """The CSS of a group: moved around (x, y) of the 128 grid."""
    return f'.{cls}{{transform-origin:{num(x)}px {num(y)}px;animation:{animation}}}'


def num(v):
    return f'{v:.2f}'.rstrip('0').rstrip('.')


# ---------- movements used by several emojis ----------

KEYFRAMES = {
    # 😂 🤣: the head shakes with the laugh
    'laughshake': '0%,100%{transform:rotate(0)}12%{transform:rotate(-4deg) translateY(-2px)}25%{transform:rotate(0) translateY(1px)}'
                  '37%{transform:rotate(4deg) translateY(-2px)}50%{transform:rotate(0)}62%{transform:rotate(-3deg) translateY(-1px)}'
                  '75%{transform:rotate(0)}87%{transform:rotate(3deg) translateY(-1px)}',
    'roll': '0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}',
    'laugh': '0%,100%{transform:scale(1,1)}50%{transform:scale(1.04,.86)}',
    'squint': '0%,100%{transform:translateY(0)}50%{transform:translateY(1.5px)}',
    # ❤️ 😍: lub-dub and a rest
    'beat': '0%,40%,100%{transform:scale(1)}10%{transform:scale(1.08)}20%{transform:scale(.98)}30%{transform:scale(1.05)}',
    'shinebeat': '0%,40%,100%{opacity:1}10%{opacity:.6}',
    'blink': '0%,44%,52%,100%{transform:scale(1,1)}48%{transform:scale(1,.1)}',
    'tilt': '0%,100%{transform:rotate(0)}25%{transform:rotate(-4deg)}75%{transform:rotate(4deg)}',
    'wag': '0%{transform:rotate(-11deg) scale(1,1)}50%{transform:rotate(0) scale(.97,1.1)}100%{transform:rotate(11deg) scale(1,1)}',
    'bob': '0%,100%{transform:translateY(0)}50%{transform:translateY(-1.5px)}',
    'tremble': '0%,100%{transform:translateX(-1px)}50%{transform:translateX(1px)}',
    'pop': '0%,100%{transform:scale(1)}50%{transform:scale(1.1)}',
    'gasp': '0%,100%{transform:scale(1,1)}50%{transform:scale(1.02,1.14)}',
    'glow': '0%,100%{opacity:.7}50%{opacity:1}',
    'lift': '0%,100%{transform:translateY(0)}50%{transform:translateY(-2.5px)}',
    'shimmer': '0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.3);opacity:.7}',
    'well': '0%,100%{transform:scale(1,1)}50%{transform:scale(1.04,1.3)}',
    'jitter': '0%,100%{transform:translateX(-.6px)}50%{transform:translateX(.6px)}',
    'puff': '0%,100%{transform:scale(1)}50%{transform:scale(1.12)}',
    'flickA': '0%,100%{transform:scale(1,1) skewX(0)}50%{transform:scale(.97,1.03) skewX(-2deg)}',
    'flickB': '0%,100%{transform:scale(1,1) skewX(0)}50%{transform:scale(1.04,.95) skewX(3deg)}',
    'flickC': '0%,100%{transform:scale(1,1) skewX(0)}50%{transform:scale(.92,1.08) skewX(-4deg)}',
    'flow': 'to{stroke-dashoffset:-14}',
    'sob': '0%,100%{transform:scale(1,1)}50%{transform:scale(1.05,1.12)}',
    'stream': '0%,100%{transform:scale(1,1)}50%{transform:scale(1.07,1.03)}',
    'smile': '0%,100%{transform:scale(1,1)}50%{transform:scale(1.04,1.06)}',
    'sweatdrop': '0%{transform:translate(0,-4px) scale(.3);opacity:0}15%{transform:translate(0,0) scale(1);opacity:1}'
                 '60%{transform:translate(0,0) scale(1);opacity:1}90%{transform:translate(2px,14px) scale(.9);opacity:0}100%{opacity:0}',
    'rays': '0%,100%{transform:scale(.8);opacity:.45}50%{transform:scale(1.15);opacity:1}',
    'press': '0%,100%{transform:scale(1,1) translateY(0)}50%{transform:scale(.97,1.01) translateY(-1.5px)}',
}


def tear(name, dx, dy, on=.4):
    """A tear coming out of the eye: from (dx, dy) away (toward the eye), small, out to where it is drawn, then on
    (on × the way it came) and away, falling a little."""
    return (f'@keyframes {name}{{0%{{transform:translate({num(dx)}px,{num(dy)}px) scale(.3);opacity:0}}15%{{opacity:1}}'
            f'55%{{transform:translate(0,0) scale(1);opacity:1}}'
            f'80%,100%{{transform:translate({num(-dx * on)}px,{num(-dy * on + 4)}px) scale(.85);opacity:0}}}}')


def burst(name, dx, dy):
    """A piece of confetti shot out of the popper: from (dx, dy) away, then drifting down and fading."""
    return (f'@keyframes {name}{{0%,4%{{transform:translate({num(dx)}px,{num(dy)}px) scale(.2) rotate(-90deg);opacity:0}}'
            f'10%{{opacity:1}}40%{{transform:translate(0,0) scale(1) rotate(0);opacity:1}}'
            f'88%{{transform:translate(0,6px) scale(1) rotate(25deg);opacity:1}}100%{{transform:translate(0,8px) scale(1) rotate(30deg);opacity:0}}}}')


# ---------- the animations: name -> (loop in seconds, body, css) ----------

def joy():  # 😂 the head shakes with the laugh, the mouth opens and closes, the tears keep flying out of the eyes
    d = Drawing('1f602').check(15)
    # the tears are not moved with the head: with it they would go past the edges
    body = G('head', d[0:4], G('eyes', d[4:6]), G('mouth', d[6:9])) + G('tl', d[9:12]) + G('tr', d[12:15])
    css = (A('head', 64, 112, 'laughshake 1s ease-in-out infinite') + A('mouth', 64, 70, 'laugh .5s ease-in-out infinite')
           + A('eyes', 64, 50, 'squint .5s ease-in-out infinite')
           + A('tl', 14, 70, 'tl 1s ease-out infinite') + A('tr', 114, 70, 'tr 1s ease-out infinite')
           + tear('tl', 22, -12, 0) + tear('tr', -22, -12, 0))
    return 1, body, css


def rofl():  # 🤣 rolling on the floor: the head rocks, laughing, the tears fly
    d = Drawing('1f923').check(17)
    body = G('head', d[0:4], G('eyes', d[4:8]), G('mouth', d[8:11]), G('tl', d[11:14]), G('tr', d[14:17]))
    css = (A('head', 64, 64, 'roll 1s ease-in-out infinite') + A('mouth', 72, 60, 'laugh .5s ease-in-out infinite')
           + A('eyes', 60, 48, 'squint .5s ease-in-out infinite')
           + A('tl', 20, 85, 'tl 1s ease-out infinite') + A('tr', 109, 45, 'tr 1s ease-out infinite')
           + tear('tl', 14, -20, .2) + tear('tr', -22, -2, .2))
    return 1, body, css


def heart_eyes():  # 😍 the heart eyes beat
    d = Drawing('1f60d').check(12)
    body = G('head', d[0:4], G('hl', d[4:7]), G('hr', d[7:10]), d[10:12])
    css = (A('head', 64, 64, 'bob .6s ease-in-out infinite') + A('hl', 42, 52, 'beat 1.2s ease-out infinite')
           + A('hr', 86, 52, 'beat 1.2s ease-out infinite'))
    return 1.2, body, css


def hearts_around():  # 🥰 the little hearts float around the face, the cheeks glow
    d = Drawing('1f970').check(18)
    body = G('head', d[0:4], d[4:7], G('blush', d[7:9])) + G('ha', d[9:12]) + G('hb', d[12:15]) + G('hc', d[15:18])
    css = (A('head', 64, 116, 'tilt 2.4s ease-in-out infinite') + '.blush{animation:glow 1.2s ease-in-out infinite}'
           + A('ha', 16, 34, 'floatl 1.2s ease-in-out infinite') + A('hb', 112, 30, 'floatr 1.2s ease-in-out -.4s infinite')
           + A('hc', 110, 100, 'floatr 1.2s ease-in-out -.8s infinite')
           # the hearts are near the edges: they float up and a little inward
           + '@keyframes floatl{0%,100%{transform:translate(0,0) rotate(-4deg)}50%{transform:translate(2.5px,-4px) rotate(5deg)}}'
           + '@keyframes floatr{0%,100%{transform:translate(0,0) rotate(4deg)}50%{transform:translate(-2.5px,-4px) rotate(-5deg)}}')
    return 2.4, body, css


def kiss():  # 😘 the lips pucker and the heart flies off
    d = Drawing('1f618').check(12)
    body = G('head', d[0:4], G('eye', d[4:6]), d[6:7], G('lips', d[7:9]), G('heart', d[9:12]))
    css = (A('eye', 44, 54, 'blink 2s infinite') + A('lips', 66, 86, 'pucker 2s ease-in-out infinite')
           + A('heart', 100, 94, 'kissfly 2s ease-out infinite')
           + '@keyframes pucker{0%,40%,100%{transform:scale(1)}12%{transform:scale(.82,1.1)}24%{transform:scale(1.15)}}'
           + '@keyframes kissfly{0%,20%{transform:translate(-34px,-8px) scale(.3);opacity:0}26%{opacity:1}'
             '55%{transform:translate(0,0) scale(1);opacity:1}82%{transform:translate(6px,-12px) scale(1.05);opacity:1}'
             '100%{transform:translate(9px,-20px) scale(1);opacity:0}}')
    return 2, body, css


def wink():  # 😉 a nod with the wink, the closed eye squeezes, the smile widens
    d = Drawing('1f609').check(8)
    body = G('head', d[0:4], d[4:6], G('wink', d[6:7]), G('smile', d[7:8]))
    css = (A('head', 64, 112, 'nod 2s ease-in-out infinite') + A('wink', 84, 52, 'squeeze 2s ease-in-out infinite')
           + A('smile', 64, 88, 'grin 2s ease-in-out infinite')
           + '@keyframes nod{0%,60%,100%{transform:rotate(0)}30%{transform:rotate(-5deg) translateY(-1px)}}'
           + '@keyframes squeeze{0%,60%,100%{transform:scale(1)}30%{transform:scale(1.12,.7)}}'
           + '@keyframes grin{0%,60%,100%{transform:scale(1)}30%{transform:scale(1.07)}}')
    return 2, body, css


def tongue():  # 😛 the tongue wags from side to side and stretches, the head tilts, a blink
    d = Drawing('1f61b').check(13)
    body = G('head', d[0:4], G('eyes', d[4:8]), d[8:9], G('tongue', d[9:13]))
    css = (A('head', 64, 116, 'tilt 2.4s ease-in-out infinite') + A('tongue', 64, 89, 'wag .6s ease-in-out infinite alternate')
           + A('eyes', 64, 54, 'blink 2.4s infinite'))
    return 2.4, body, css


def zany():  # 🤪 the head wobbles, the big and the small eye swap sizes, the tongue wags fast
    d = Drawing('1f92a').check(13)
    body = G('head', d[0:4], G('ea', d[4:6]), G('eb', d[6:8]), d[8:9], G('tongue', d[9:13]))
    css = (A('head', 64, 112, 'wobble 1.6s ease-in-out infinite') + A('ea', 44, 52, 'crazya .8s ease-in-out infinite')
           + A('eb', 85, 54, 'crazyb .8s ease-in-out infinite') + A('tongue', 68, 84, 'wag .4s ease-in-out infinite alternate')
           + '@keyframes wobble{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}'
           + '@keyframes crazya{0%,100%{transform:scale(1)}50%{transform:scale(.8)}}'
           + '@keyframes crazyb{0%,100%{transform:scale(1)}50%{transform:scale(1.35)}}')
    return 1.6, body, css


def sobbing():  # 😭 the streams of tears flow, the mouth wails, the head sobs
    d = Drawing('1f62d').check(14)
    body = G('head', d[0:6], G('sl', d[6:8], G('flow', d[8:9])), G('sr', d[9:11], G('flow', d[11:12])), G('mouth', d[12:14]))
    css = (A('head', 64, 64, 'sobbing .5s ease-in-out infinite') + A('sl', 38, 60, 'stream .5s ease-in-out infinite')
           + A('sr', 90, 60, 'stream .5s ease-in-out -.25s infinite') + A('mouth', 64, 70, 'sob .5s ease-in-out infinite')
           + '.flow *{stroke-dasharray:6 8;animation:flow .5s linear infinite}'
           + '@keyframes sobbing{0%,100%{transform:translateY(0)}50%{transform:translateY(1.5px)}}')
    return 1, body, css


def holding_tears():  # 🥹 the eyes shimmer, the tears well up, the brows lift, the mouth trembles
    d = Drawing('1f979').check(15)
    body = G('head', d[0:4], G('brows', d[4:6]), d[6:7], G('s1', d[7:8]), G('s2', d[8:9]), d[9:10], G('s3', d[10:11]),
             G('s4', d[11:12]), G('pl', d[12:13]), G('pr', d[13:14]), G('mouth', d[14:15]))
    css = (A('brows', 64, 31, 'lift 2.4s ease-in-out infinite') + A('s1', 47, 49.5, 'shimmer 1.2s ease-in-out infinite')
           + A('s2', 40.5, 59, 'shimmer 1.2s ease-in-out -.6s infinite') + A('s3', 87, 49.5, 'shimmer 1.2s ease-in-out infinite')
           + A('s4', 80.5, 59, 'shimmer 1.2s ease-in-out -.6s infinite') + A('pl', 44, 58, 'well 2.4s ease-in-out infinite')
           + A('pr', 84, 58, 'well 2.4s ease-in-out infinite') + A('mouth', 64, 84, 'jitter .3s ease-in-out infinite'))
    return 2.4, body, css


def angry():  # 😡 the face trembles and flushes, the brows press down
    d = Drawing('1f621').check(11)
    body = G('head', d[0:1], G('flush', d[1:2]), d[2:4], G('brows', d[4:6]), d[6:11])
    css = (A('head', 64, 64, 'tremble .25s ease-in-out infinite') + A('brows', 64, 41, 'frown 1s ease-in-out infinite')
           + '.flush *{animation:flush 1s ease-in-out infinite}'
           + '@keyframes flush{0%,100%{fill:#f4694c}50%{fill:#e4492f}}'
           + '@keyframes frown{0%,100%{transform:translateY(0)}50%{transform:translateY(1.8px) scale(1.04,1)}}')
    return 1, body, css


def mind_blown():  # 🤯 the blast flashes, the smoke puffs, the eyes pop, the mouth gasps
    d = Drawing('1f92f').check(26)
    puffs = [(13, 18, 34, 22.5), (14, 19, 66, 14.5), (15, 20, 98, 22.5), (16, 21, 50, 32.5), (17, 22, 82, 32.5)]
    body = G('head', d[0:3], G('el', d[3:7]), G('er', d[7:11]), G('mouth', d[11:13]))
    css = A('head', 64, 120, 'tremble .25s ease-in-out infinite') + A('el', 44, 66, 'pop 1s ease-in-out infinite')
    css += A('er', 84, 66, 'pop 1s ease-in-out infinite') + A('mouth', 64, 86, 'gasp 1s ease-in-out infinite')
    shadow, light = [], []
    for k, (a, b, x, y) in enumerate(puffs):
        shadow += G(f'p{k}', d[a:a + 1])
        light += G(f'q{k}', d[b:b + 1])
        css += A(f'p{k}', x, y, f'puff 1s ease-in-out {-k * .2:.1f}s infinite') + A(f'q{k}', x - 2, y - 2.5, f'puff 1s ease-in-out {-k * .2:.1f}s infinite')
    body += shadow + light + G('boom', d[23:26])
    css += A('boom', 65, 34, 'boom 1s ease-in-out infinite')
    css += '@keyframes boom{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(1.15) rotate(10deg)}}'
    return 2, body, css


def party():  # 🥳 the blower unrolls, the hat bobs, the confetti twinkles
    d = Drawing('1f973').check(32)
    confetti = [(16, 11, 95), (17, 111, 37), (18, 14, 72), (19, 118, 58), (20, 100, 14), (21, 30, 118)]
    body = G('head', d[0:9], G('blower', d[9:14]), d[14:16])
    css = A('head', 64, 112, 'bob .8s ease-in-out infinite') + A('blower', 66, 86, 'blow .8s ease-in-out infinite')
    for k, (i, x, y) in enumerate(confetti):
        body += G(f'c{k}', d[i:i + 1])
        css += A(f'c{k}', x, y, f'twinkle .8s ease-in-out {-(k % 2) * .8:.1f}s infinite alternate')
    body += G('hat', d[22:32])
    css += A('hat', 40, 40, 'hatbob 1.6s ease-in-out infinite')
    css += ('@keyframes blow{0%,100%{transform:scale(.72,1)}50%{transform:scale(1.04,1)}}'
            '@keyframes twinkle{0%{transform:rotate(-15deg) translateY(0)}100%{transform:rotate(15deg) translateY(3px)}}'
            '@keyframes hatbob{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}')
    return 1.6, body, css


def cool():  # 😎 a cool nod, a glint slides across the glasses
    d = Drawing('1f60e').check(10)
    body = G('head', d[0:4], G('glasses', d[4:6], G('ga', d[6:7]), d[7:8], G('gb', d[8:9])), d[9:10])
    css = (A('head', 64, 112, 'coolnod 2.4s ease-in-out infinite') + '.ga,.gb{animation:glint 2.4s ease-in-out infinite}'
           + '.gb{animation-delay:-.15s}'
           + '@keyframes coolnod{0%,40%,100%{transform:rotate(0)}15%{transform:rotate(-3deg) translateY(1px)}}'
           + '@keyframes glint{0%,40%,100%{transform:translateX(0);opacity:1}48%{transform:translateX(-6px);opacity:0}'
             '58%{transform:translateX(-4px);opacity:1}74%{transform:translateX(12px);opacity:0}80%{transform:translateX(0);opacity:0}'
             '90%{opacity:1}}')
    return 2.4, body, css


def star_struck():  # 🤩 the star eyes turn and pulse
    d = Drawing('1f929').check(13)
    body = G('head', d[0:4], G('sl', d[4:6]), d[6:7], G('sr', d[7:9]), d[9:13])
    css = (A('head', 64, 112, 'bob .6s ease-in-out infinite') + A('sl', 43, 52.7, 'spin 1.2s linear infinite')
           + A('sr', 85, 52.7, 'spin 1.2s linear infinite')
           + '@keyframes spin{0%{transform:rotate(0) scale(1)}50%{transform:rotate(36deg) scale(1.12)}100%{transform:rotate(72deg) scale(1)}}')
    return 1.2, body, css


def scream():  # 😱 the face shivers, the hands shake, the eyes pop, the mouth stretches, the blue drains down
    d = Drawing('1f631').check(37)
    body = G('head', d[0:2], G('blue', d[2:3]), d[3:5], G('el', d[5:9]), G('er', d[9:13]), G('mouth', d[13:15]),
             G('hl', d[15:26]), G('hr', d[26:37]))
    css = (A('head', 64, 64, 'tremble .3s ease-in-out infinite') + A('blue', 64, 7, 'drain 1.2s ease-in-out infinite')
           + A('el', 44, 46, 'pop 1.2s ease-in-out infinite') + A('er', 84, 46, 'pop 1.2s ease-in-out infinite')
           + A('mouth', 64, 68, 'gasp 1.2s ease-in-out infinite')
           + A('hl', 20, 122, 'shiver .15s ease-in-out infinite alternate') + A('hr', 105, 122, 'shiver .15s ease-in-out -.15s infinite alternate')
           + '@keyframes drain{0%,100%{transform:scale(1,1)}50%{transform:scale(1,1.1)}}'
           + '@keyframes shiver{0%{transform:rotate(-3deg)}100%{transform:rotate(3deg)}}')
    return 1.2, body, css


def thinking():  # 🤔 the hand strokes the chin, the brow lifts, the eyes look up
    d = Drawing('1f914').check(16)
    body = G('head', d[0:4], G('brow', d[4:5]), d[5:6], G('eyes', d[6:10]), G('mouth', d[10:11]), G('hand', d[11:16]))
    css = (A('brow', 44, 28, 'lift 2.4s ease-in-out infinite') + A('eyes', 64, 52, 'ponder 2.4s ease-in-out infinite')
           + A('mouth', 80, 78, 'hmm 2.4s ease-in-out infinite') + A('hand', 40, 125, 'stroke 1.2s ease-in-out infinite')
           + '@keyframes ponder{0%,20%,80%,100%{transform:translate(0,0)}35%,65%{transform:translate(1.5px,-2px)}}'
           + '@keyframes hmm{0%,100%{transform:scale(1,1)}50%{transform:scale(.88,1)}}'
           + '@keyframes stroke{0%,100%{transform:translate(0,0) rotate(0)}50%{transform:translate(1px,-2px) rotate(-4deg)}}')
    return 2.4, body, css


def sleeping():  # 😴 slow breathing, a snore, the Zs float up
    d = Drawing('1f634').check(11)
    body = G('head', d[0:6], G('mouth', d[6:7])) + G('za', d[7:9]) + G('zb', d[9:11])
    css = (A('head', 64, 122, 'breathe 3s ease-in-out infinite') + A('mouth', 64, 90, 'snore 3s ease-in-out infinite')
           + A('za', 94, 12, 'zfloat 3s ease-in-out infinite') + A('zb', 113, 25, 'zfloat 3s ease-in-out -1.5s infinite')
           + '@keyframes breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.025)}}'
           + '@keyframes snore{0%,100%{transform:scale(1)}50%{transform:scale(1.3)}}'
           + '@keyframes zfloat{0%{transform:translate(-14px,14px) scale(.4);opacity:0}20%{opacity:1}'
             '50%{transform:translate(0,0) scale(1)}80%{opacity:1}100%{transform:translate(6px,-1px) scale(1.05);opacity:0}}')
    return 3, body, css


def red_heart():  # ❤️ a heartbeat: two beats and a rest, the light flashing on the beat
    d = Drawing('2764').check(4)
    body = G('beat', d[0:2], G('shine', d[2:4]))
    css = A('beat', 64, 70, 'beat 1.2s ease-out infinite') + '.shine{animation:shinebeat 1.2s ease-out infinite}'
    return 1.2, body, css


def fire():  # 🔥 the three flames flicker, each at its own pace
    d = Drawing('1f525').check(4)
    body = G('fa', d[0:1], d[3:4]) + G('fb', d[1:2]) + G('fc', d[2:3])
    css = (A('fa', 64, 124, 'flickA .6s ease-in-out infinite') + A('fb', 64, 124, 'flickB .4s ease-in-out infinite')
           + A('fc', 64, 124, 'flickC .3s ease-in-out infinite'))
    return 1.2, body, css


def popper():  # 🎉 the popper kicks back and shoots the confetti out
    d = Drawing('1f389').check(12)
    mouth = (70, 62)
    pieces = [(5, 67, 27), (6, 99, 51), (7, 86, 20), (8, 110, 70), (9, 54, 34), (10, 95.5, 23), (11, 84, 104)]
    body = G('cone', d[0:5])
    css = (A('cone', 20, 118, 'recoil 1.6s ease-out infinite')
           + '@keyframes recoil{0%,100%{transform:rotate(0)}6%{transform:rotate(-7deg) translate(-2px,2px)}25%{transform:rotate(0)}}')
    for k, (i, x, y) in enumerate(pieces):
        body += G(f'b{k}', d[i:i + 1])
        css += A(f'b{k}', x, y, f'b{k} 1.6s ease-out infinite') + burst(f'b{k}', (mouth[0] - x) * .9, (mouth[1] - y) * .9)
    return 1.6, body, css


def thumbs_up():  # 👍 pumped up, twice
    d = Drawing('1f44d').check(20)
    body = G('hand', d[0:20])
    css = (A('hand', 64, 120, 'pump .8s ease-in-out infinite')
           + '@keyframes pump{0%,70%,100%{transform:translateY(0) rotate(0)}35%{transform:translateY(-5px) rotate(-5deg)}}')
    return 1.6, body, css


def waving():  # 👋 the hand waves from the wrist, the motion lines blink
    d = Drawing('1f44b').check(6)
    body = G('hand', d[0:4]) + G('la', d[4:5]) + G('lb', d[5:6])
    css = (A('hand', 66, 118, 'wave .6s ease-in-out infinite alternate')
           + '.la{animation:lines .6s ease-in-out infinite alternate}.lb{animation:lines .6s ease-in-out -.6s infinite alternate}'
           + '@keyframes wave{0%{transform:rotate(-6deg)}100%{transform:rotate(10deg)}}'
           + '@keyframes lines{0%{opacity:1}100%{opacity:.15}}')
    return 1.2, body, css


def folded_hands():  # 🙏 the hands press together, the rays glow
    d = Drawing('1f64f').check(12)
    rays = [(8, 17.6, 39.6), (9, 25.7, 23.1), (10, 102.3, 23.1), (11, 110.3, 39.6)]
    body = G('hands', d[0:8])
    css = A('hands', 64, 122, 'press 2s ease-in-out infinite')
    for k, (i, x, y) in enumerate(rays):
        body += G(f'r{k}', d[i:i + 1])
        css += A(f'r{k}', x, y, f'rays 1s ease-in-out {-(k % 2) * .5:.1f}s infinite')
    return 2, body, css


# ---------- second round ----------

def grinning():  # 😀 bouncing with a big grin, a blink
    d = Drawing('1f600').check(11)
    body = G('head', d[0:4], G('eyes', d[4:8]), G('mouth', d[8:11]))
    css = (A('head', 64, 112, 'bob .5s ease-in-out infinite') + A('eyes', 64, 54, 'blink 2s infinite')
           + A('mouth', 64, 74, 'smile .5s ease-in-out infinite'))
    return 2, body, css


def beaming():  # 😁 the teeth grin wider and wider, the eyes squint
    d = Drawing('1f601').check(9)
    body = G('head', d[0:4], G('eyes', d[4:6]), G('mouth', d[6:9]))
    css = (A('head', 64, 112, 'bob .5s ease-in-out infinite') + A('eyes', 64, 50, 'squint .5s ease-in-out infinite')
           + A('mouth', 64, 82, 'beam 1s ease-in-out infinite')
           + '@keyframes beam{0%,100%{transform:scale(1,1)}50%{transform:scale(1.06,1.04)}}')
    return 1, body, css


def sweat_smile():  # 😅 a nervous laugh, the drop of sweat runs down and comes back
    d = Drawing('1f605').check(12)
    body = G('head', d[0:4], G('eyes', d[4:6]), G('mouth', d[6:9])) + G('sweat', d[9:12])
    css = (A('head', 64, 112, 'nervous .5s ease-in-out infinite') + A('eyes', 64, 50, 'squint .5s ease-in-out infinite')
           + A('mouth', 64, 74, 'laugh .5s ease-in-out infinite') + A('sweat', 102, 31, 'sweatdrop 2s ease-in infinite')
           + '@keyframes nervous{0%,100%{transform:translateY(0)}50%{transform:translateY(1px)}}')
    return 2, body, css


def halo():  # 😇 the halo floats and glows, the head sways gently
    d = Drawing('1f607').check(10)
    body = G('head', d[0:7]) + G('halo', d[7:10])
    css = (A('head', 64, 116, 'tilt 2s ease-in-out infinite') + A('halo', 64, 12, 'halo 2s ease-in-out infinite')
           + '@keyframes halo{0%,100%{transform:translateY(0);opacity:1}50%{transform:translateY(2.5px);opacity:.8}}')
    return 2, body, css


def yum():  # 😋 the tongue licks the corner of the smile, the cheeks glow
    d = Drawing('1f60b').check(13)
    body = G('head', d[0:4], G('eyes', d[4:6]), G('tongue', d[6:10]), d[10:11], G('blush', d[11:13]))
    css = (A('head', 64, 112, 'bob .8s ease-in-out infinite') + A('eyes', 64, 50, 'squint .8s ease-in-out infinite')
           + A('tongue', 80, 78, 'lick .8s ease-in-out infinite') + '.blush{animation:glow 1.6s ease-in-out infinite}'
           + '@keyframes lick{0%,100%{transform:rotate(0)}50%{transform:rotate(-16deg) translate(-1px,-1px)}}')
    return 1.6, body, css


def hugging():  # 🤗 the hands squeeze in for a hug
    d = Drawing('1f917').check(19)
    body = G('head', d[0:7], G('blush', d[7:9])) + G('hl', d[9:14]) + G('hr', d[14:19])
    css = (A('head', 64, 112, 'bob .6s ease-in-out infinite') + '.blush{animation:glow 1.2s ease-in-out infinite}'
           + A('hl', 22, 120, 'hugl 1.2s ease-in-out infinite') + A('hr', 106, 120, 'hugr 1.2s ease-in-out infinite')
           + '@keyframes hugl{0%,100%{transform:translate(0,0) rotate(0)}50%{transform:translate(4px,-2px) rotate(7deg)}}'
           + '@keyframes hugr{0%,100%{transform:translate(0,0) rotate(0)}50%{transform:translate(-4px,-2px) rotate(-7deg)}}')
    return 1.2, body, css


def shushing():  # 🤫 the finger taps the lips, the eyes glance to the sides
    d = Drawing('1f92b').check(18)
    body = G('head', d[0:4], G('brows', d[4:6]), G('eyes', d[6:10]), d[10:11]) + G('hand', d[11:18])
    css = (A('brows', 64, 26, 'lift 2.4s ease-in-out infinite') + A('eyes', 64, 52, 'glance 2.4s ease-in-out infinite')
           + A('hand', 72, 124, 'tap .8s ease-in-out infinite')
           + '@keyframes glance{0%,15%,85%,100%{transform:translateX(0)}25%,45%{transform:translateX(-2.5px)}55%,75%{transform:translateX(2.5px)}}'
           + '@keyframes tap{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-2.5px) rotate(-3deg)}}')
    return 2.4, body, css


def eye_roll():  # 🙄 the eyes roll from side to side across the top, the mouth flattens
    d = Drawing('1f644').check(13)
    body = G('head', d[0:6], G('pl', d[6:8]), d[8:10], G('pr', d[10:12]), G('mouth', d[12:13]))
    css = (A('pl', 44, 54, 'eyeroll 2.4s ease-in-out infinite') + A('pr', 84, 54, 'eyeroll 2.4s ease-in-out infinite')
           + A('mouth', 64, 87, 'hmm 2.4s ease-in-out infinite') + A('head', 64, 112, 'sigh 2.4s ease-in-out infinite')
           + '@keyframes eyeroll{0%,25%,90%,100%{transform:rotate(0)}45%{transform:rotate(55deg)}70%{transform:rotate(-55deg)}}'
           + '@keyframes hmm{0%,100%{transform:scale(1,1)}50%{transform:scale(.88,1)}}'
           + '@keyframes sigh{0%,25%,90%,100%{transform:translateY(0)}55%{transform:translateY(1.2px)}}')
    return 2.4, body, css


def pleading():  # 🥺 the big eyes shimmer and grow, the brows lift, the mouth trembles
    d = Drawing('1f97a').check(13)
    body = G('head', d[0:4], G('brows', d[4:6]), G('el', d[6:7], G('s1', d[7:8]), G('s2', d[8:9])),
             G('er', d[9:10], G('s3', d[10:11]), G('s4', d[11:12])), G('mouth', d[12:13]))
    css = (A('brows', 64, 31, 'lift 2.4s ease-in-out infinite') + A('el', 44, 56, 'plead 2.4s ease-in-out infinite')
           + A('er', 84, 56, 'plead 2.4s ease-in-out infinite')
           + A('s1', 47, 51.5, 'shimmer 1.2s ease-in-out infinite') + A('s2', 40.5, 61, 'shimmer 1.2s ease-in-out -.6s infinite')
           + A('s3', 87, 51.5, 'shimmer 1.2s ease-in-out infinite') + A('s4', 80.5, 61, 'shimmer 1.2s ease-in-out -.6s infinite')
           + A('mouth', 64, 95, 'jitter .3s ease-in-out infinite')
           + '@keyframes plead{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}')
    return 2.4, body, css


def crying():  # 😢 a tear wells up under the eye and rolls down the cheek, the mouth trembles
    d = Drawing('1f622').check(14)
    body = G('head', d[0:4], G('brows', d[4:6]), d[6:10], G('mouth', d[10:11])) + G('tear', d[11:14])
    css = (A('brows', 64, 40, 'lift 2s ease-in-out infinite') + A('mouth', 64, 92, 'jitter .25s ease-in-out infinite')
           + A('head', 64, 112, 'sobbing 1s ease-in-out infinite') + A('tear', 34, 84, 'teardrop 2s ease-in infinite')
           + '@keyframes sobbing{0%,100%{transform:translateY(0)}50%{transform:translateY(1px)}}'
           + '@keyframes teardrop{0%{transform:translate(6px,-14px) scale(.3);opacity:0}20%{opacity:1}'
             '45%{transform:translate(0,0) scale(1)}85%{transform:translate(-1px,20px) scale(1);opacity:1}'
             '100%{transform:translate(-1px,24px) scale(.9);opacity:0}}')
    return 2, body, css


def cursing():  # 🤬 the face trembles and flushes, the symbols over the mouth jump one after the other
    d = Drawing('1f92c').check(20)
    symbols = [('sa', 12, 13, 44, 86.4), ('sb', 13, 17, 58, 86), ('sc', 17, 18, 76, 87), ('sd', 18, 20, 88, 88)]
    body = G('head', d[0:1], G('flush', d[1:2]), d[2:4], G('brows', d[4:6]), d[6:12],
             *[G(c, d[a:b]) for c, a, b, _, _ in symbols])
    css = (A('head', 64, 64, 'tremble .25s ease-in-out infinite') + A('brows', 64, 36, 'frown 1s ease-in-out infinite')
           + '.flush *{animation:flush2 1s ease-in-out infinite}'
           + '@keyframes flush2{0%,100%{fill:#f2543f}50%{fill:#dc3b2b}}'
           + '@keyframes frown{0%,100%{transform:translateY(0)}50%{transform:translateY(1.8px) scale(1.04,1)}}'
           + '@keyframes swear{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(1.25) rotate(10deg)}}')
    for k, (c, _, _, x, y) in enumerate(symbols):
        css += A(c, x, y, f'swear .5s ease-in-out {-k * .125:.3f}s infinite')
    return 1, body, css


def hot():  # 🥵 panting with the tongue out, the face flushes, the drops of sweat run down
    d = Drawing('1f975').check(27)
    body = (G('head', d[0:1], G('flush', d[1:2]), d[2:14], G('mouth', d[14:15]), G('tongue', d[15:19]), G('blush', d[25:27]))
            + G('dr', d[19:22]) + G('dl', d[22:25]))
    css = (A('head', 64, 112, 'bob .5s ease-in-out infinite') + A('mouth', 64, 84, 'gasp .5s ease-in-out infinite')
           + A('tongue', 64, 96, 'pant .5s ease-in-out infinite') + '.blush{animation:glow 1s ease-in-out infinite}'
           + '.flush *{animation:flush3 1s ease-in-out infinite}'
           + A('dr', 104, 34, 'sweatdrop 2s ease-in infinite') + A('dl', 18, 52, 'sweatdrop 2s ease-in -1s infinite')
           + '@keyframes flush3{0%,100%{fill:#ff7a4a}50%{fill:#f25a34}}'
           + '@keyframes pant{0%,100%{transform:scale(1,1)}50%{transform:scale(1.04,1.14)}}')
    return 2, body, css


def cold():  # 🥶 shivering, the teeth chatter, the frost glints
    d = Drawing('1f976').check(17)
    body = G('head', d[0:4], G('frost', d[4:6]), d[6:10], G('teeth', d[10:17]))
    css = (A('head', 64, 64, 'tremble .2s ease-in-out infinite') + A('teeth', 64, 88, 'chatter .2s ease-in-out infinite')
           + '.frost{animation:glow 1.6s ease-in-out infinite}'
           + '@keyframes chatter{0%,100%{transform:scale(1,1)}50%{transform:scale(1.02,.88)}}')
    return 1.6, body, css


def devil():  # 😈 a sly sway, the brows waggle, the grin widens
    d = Drawing('1f608').check(14)
    body = G('head', d[0:8], G('brows', d[8:10]), d[10:12], G('grin', d[12:14]))
    css = (A('head', 64, 116, 'sly 2s ease-in-out infinite') + A('brows', 64, 44, 'waggle 2s ease-in-out infinite')
           + A('grin', 64, 78, 'grin2 2s ease-in-out infinite')
           # the tilt, a little lower: the tips of the horns stay inside the picture
           + '@keyframes sly{0%,100%{transform:translateY(0) rotate(0)}25%{transform:translateY(2px) rotate(-4deg)}75%{transform:translateY(2px) rotate(4deg)}}'
           + '@keyframes waggle{0%,40%,100%{transform:translateY(0)}10%,30%{transform:translateY(-2.5px)}20%{transform:translateY(0)}}'
           + '@keyframes grin2{0%,100%{transform:scale(1)}50%{transform:scale(1.05,1.08)}}')
    return 2, body, css


def skull():  # 💀 the jaw chatters, the skull bobs
    d = Drawing('1f480').check(14)
    # the jaw is three groups with the same class, so the drawing keeps its order (the skull in front of the jaw's shadow)
    body = G('head', d[0:1], G('jaw', d[1:2]), d[2:3], G('jaw', d[3:4]), d[4:9], G('jaw', d[9:13]), d[13:14])
    css = (A('head', 64, 110, 'bob .8s ease-in-out infinite') + A('jaw', 64, 72, 'clack .4s ease-in-out infinite')
           + '@keyframes clack{0%,100%{transform:translateY(0)}50%{transform:translateY(3.5px)}}')
    return 1.6, body, css


def ghost():  # 👻 floating up and down, waving, the eyes blink, the mouth goes "boo"
    d = Drawing('1f47b').check(11)
    body = G('ghost', G('arm', d[0:2]), d[2:5], G('eyes', d[5:9]), G('mouth', d[9:11]))
    css = (A('ghost', 64, 64, 'float2 2.4s ease-in-out infinite') + A('arm', 26, 64, 'boo .6s ease-in-out infinite alternate')
           + A('eyes', 65, 49, 'blink 2.4s infinite') + A('mouth', 66, 74, 'gasp 1.2s ease-in-out infinite')
           + '@keyframes float2{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-5px) rotate(3deg)}}'
           + '@keyframes boo{0%{transform:rotate(-10deg)}100%{transform:rotate(10deg)}}')
    return 2.4, body, css


def poo():  # 💩 a jelly wobble, the tip swirls, a blink
    d = Drawing('1f4a9').check(19)
    body = G('jelly', d[0:6], G('tip', d[6:9]), d[9:10], G('eyes', d[10:18]), d[18:19])
    css = (A('jelly', 64, 122, 'jelly 1.2s ease-in-out infinite') + A('tip', 64, 48, 'swirl 1.2s ease-in-out infinite')
           + A('eyes', 64, 77, 'blink 2.4s infinite')
           + '@keyframes jelly{0%,100%{transform:scale(1,1)}25%{transform:scale(1.04,.95)}50%{transform:scale(.97,1.04)}75%{transform:scale(1.02,.98)}}'
           + '@keyframes swirl{0%,100%{transform:rotate(0)}25%{transform:rotate(-7deg)}75%{transform:rotate(7deg)}}')
    return 2.4, body, css


def see_no_evil():  # 🙈 the hands shuffle shyly over the eyes, the head bobs
    d = Drawing('1f648').check(40)
    body = G('head', d[0:18]) + G('hl', d[18:29]) + G('hr', d[29:40])
    css = (A('head', 64, 110, 'bob .6s ease-in-out infinite') + A('hl', 10, 64, 'shyl 1.2s ease-in-out infinite')
           + A('hr', 118, 64, 'shyr 1.2s ease-in-out infinite')
           + '@keyframes shyl{0%,100%{transform:rotate(0) translateY(0)}50%{transform:rotate(-4deg) translateY(-1.5px)}}'
           + '@keyframes shyr{0%,100%{transform:rotate(0) translateY(0)}50%{transform:rotate(4deg) translateY(-1.5px)}}')
    return 1.2, body, css


def broken_heart():  # 💔 the two halves crack apart and come back together
    d = Drawing('1f494').check(6)
    body = G('left', d[0:2], d[4:6]) + G('right', d[2:4])
    css = (A('left', 64, 120, 'crackl 1.6s ease-in-out infinite') + A('right', 64, 120, 'crackr 1.6s ease-in-out infinite')
           + '@keyframes crackl{0%,20%,100%{transform:scale(1) rotate(0)}40%,70%{transform:scale(.9) rotate(-4deg)}}'
           + '@keyframes crackr{0%,20%,100%{transform:scale(1) rotate(0)}40%,70%{transform:scale(.9) rotate(4deg)}}')
    return 1.6, body, css


def sparkles():  # ✨ the three stars twinkle one after the other
    d = Drawing('2728').check(7)
    body = G('sa', d[0:2], d[6:7]) + G('sb', d[2:4]) + G('sc', d[4:6])
    css = (A('sa', 54, 66, 'sparkle 1.2s ease-in-out infinite') + A('sb', 104, 26, 'sparkle 1.2s ease-in-out -.4s infinite')
           + A('sc', 100, 98, 'sparkle 1.2s ease-in-out -.8s infinite')
           + '@keyframes sparkle{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(.72) rotate(20deg)}}')
    return 1.2, body, css


def hundred():  # 💯 stamped: it presses down and springs back, the lines underneath draw again
    d = Drawing('1f4af').check(13)
    body = G('stamp', d[0:4], G('ul', d[4:6]), d[6:10], G('ul', d[10:12]), d[12:13])
    css = (A('stamp', 64, 70, 'stamp 1.6s ease-out infinite') + A('ul', 10, 106, 'underline 1.6s ease-in-out infinite')
           + '@keyframes stamp{0%,30%,100%{transform:scale(1) rotate(0)}10%{transform:scale(.88) rotate(-4deg)}20%{transform:scale(1.0) rotate(1deg)}}'
           + '@keyframes underline{0%,35%{transform:scale(1,1)}45%{transform:scale(0,1)}65%,100%{transform:scale(1,1)}}')
    return 1.6, body, css


def clapping():  # 👏 the hands clap, the lines flash at each clap
    d = Drawing('1f44f').check(18)
    body = G('back', d[0:10]) + G('front', d[10:15]) + G('ra', d[15:16]) + G('rb', d[16:17]) + G('rc', d[17:18])
    css = (A('back', 28, 118, 'clapb .6s ease-in-out infinite') + A('front', 100, 122, 'clapf .6s ease-in-out infinite')
           + A('ra', 28, 14, 'flash .6s ease-in-out infinite') + A('rb', 64, 7, 'flash .6s ease-in-out infinite')
           + A('rc', 100, 14, 'flash .6s ease-in-out infinite')
           + '@keyframes clapb{0%,100%{transform:rotate(0)}50%{transform:rotate(-6deg) translateX(-2px)}}'
           + '@keyframes clapf{0%,100%{transform:rotate(0)}50%{transform:rotate(9deg) translateX(3px)}}'
           + '@keyframes flash{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(.6);opacity:.15}}')
    return 1.2, body, css


def flexed():  # 💪 the arm flexes, the biceps bulges
    d = Drawing('1f4aa').check(14)
    body = G('fore', d[0:2]) + G('upper', d[2:7]) + G('fore', d[7:14])
    css = (A('fore', 97, 112, 'flex 1.2s ease-in-out infinite') + A('upper', 60, 122, 'bulge 1.2s ease-in-out infinite')
           + '@keyframes flex{0%,100%{transform:rotate(0)}50%{transform:rotate(-8deg)}}'
           + '@keyframes bulge{0%,100%{transform:scale(1,1)}50%{transform:scale(1.02,1.07)}}')
    return 1.2, body, css


def cake():  # 🎂 the three candle flames flicker
    d = Drawing('1f382').check(28)
    body = d[0:2] + G('fa', d[2:4]) + d[4:6] + G('fb', d[6:8]) + d[8:10] + G('fc', d[10:12]) + d[12:28]
    css = (A('fa', 42, 20, 'flickC .3s ease-in-out infinite') + A('fb', 64, 20, 'flickB .4s ease-in-out infinite')
           + A('fc', 86, 20, 'flickA .6s ease-in-out infinite'))
    return 1.2, body, css


ANIMATIONS = {
    '1f602': joy, '1f923': rofl, '1f60d': heart_eyes, '1f970': hearts_around, '1f618': kiss, '1f609': wink,
    '1f61b': tongue, '1f92a': zany, '1f62d': sobbing, '1f979': holding_tears, '1f621': angry, '1f92f': mind_blown,
    '1f973': party, '1f60e': cool, '1f929': star_struck, '1f631': scream, '1f914': thinking, '1f634': sleeping,
    '2764': red_heart, '1f525': fire, '1f389': popper, '1f44d': thumbs_up, '1f44b': waving, '1f64f': folded_hands,
    # second round
    '1f600': grinning, '1f601': beaming, '1f605': sweat_smile, '1f607': halo, '1f60b': yum, '1f917': hugging,
    '1f92b': shushing, '1f644': eye_roll, '1f97a': pleading, '1f622': crying, '1f92c': cursing, '1f975': hot,
    '1f976': cold, '1f608': devil, '1f480': skull, '1f47b': ghost, '1f4a9': poo, '1f648': see_no_evil,
    '1f494': broken_heart, '2728': sparkles, '1f4af': hundred, '1f44f': clapping, '1f4aa': flexed, '1f382': cake,
}


# ---------- writing ----------

def animated_svg(name):
    loop, body, css = ANIMATIONS[name]()
    used = set(re.findall(r'animation:([\w-]+)', css))
    own = set(re.findall(r'@keyframes ([\w-]+)', css))
    for k in sorted(used - own):
        if k not in KEYFRAMES:
            sys.exit(f'{name}: no @keyframes {k}')
        css += f'@keyframes {k}{{{KEYFRAMES[k]}}}'
    css = 'g{transform-box:view-box}' + css + '@media (prefers-reduced-motion:reduce){*{animation:none!important}}'
    check_loop(name, loop, css)
    return loop, (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">\n<style>{css}</style>\n'
                  + '\n'.join(body) + '\n</svg>\n')


def check_loop(name, loop, css):
    """Every animation must repeat a whole number of times in the loop (alternate: twice its duration)."""
    for decl in re.findall(r'animation:([^;}]+)', css):
        if decl.strip() == 'none!important':
            continue
        secs = re.findall(r'(-?[\d.]+)s\b', decl)
        dur = float(secs[0]) * (2 if 'alternate' in decl else 1)
        if abs(loop / dur - round(loop / dur)) > 1e-6:
            sys.exit(f'{name}: "{decl}" does not loop in {loop}s')


def paused(svg_text, t):
    """The SVG stopped at time t: every animation paused, its delay moved back by t."""
    css = re.search(r'<style>(.*?)</style>', svg_text, re.S).group(1)
    css_plain = re.sub(r'@media[^{]*\{.*\}\}$', '', css)
    extra = []
    for sel, decl in re.findall(r'([^{}]+)\{([^{}]*animation:[^{}]*)\}', css_plain):
        m = re.search(r'animation:([^;}]+)', decl)
        secs = re.findall(r'(-?[\d.]+)s\b', m.group(1))
        delay = float(secs[1]) if len(secs) > 1 else 0
        extra.append(f'{sel.strip()}{{animation-delay:{delay - t:.4f}s!important;animation-play-state:paused!important}}')
    # a rule that only sets the delay (".gb{animation-delay:-.15s}") shifts that group too
    for sel, delay in re.findall(r'([^{}]+)\{animation-delay:(-?[\d.]+)s\}', css_plain):
        extra.append(f'{sel.strip()}{{animation-delay:{float(delay) - t:.4f}s!important;animation-play-state:paused!important}}')
    return svg_text.replace('</style>', ''.join(extra) + '</style>')


def export(names, loops, sizes=(('webp', 256), ('gif', 160))):
    for tool in ('img2webp', 'ffmpeg'):
        if not shutil.which(tool):
            sys.exit(f'--export needs {tool}')
    big = max(s for _, s in sizes)
    with tempfile.TemporaryDirectory() as tmp:
        cells = []
        for name in names:
            text = open(os.path.join(OUT, 'svg', f'{name}.svg')).read()
            for i in range(round(loops[name] * FPS)):
                fn = f'{name}-{i:03d}.svg'
                open(os.path.join(tmp, fn), 'w').write(paused(text, i / FPS))
                cells.append((name, i, fn))
        # every frame on one page, drawn by Chrome in one go, then cut
        cols = 16
        per_page = cols * 16
        from PIL import Image
        os.makedirs(os.path.join(tmp, 'png'))
        for start in range(0, len(cells), per_page):
            page = cells[start:start + per_page]
            rows = (len(page) + cols - 1) // cols
            html = '<body style="margin:0;background:transparent">' + ''.join(
                f'<img src="{fn}" width="{big}" height="{big}" style="position:absolute;left:{(k % cols) * big}px;top:{(k // cols) * big}px">'
                for k, (_, _, fn) in enumerate(page))
            open(os.path.join(tmp, 'grid.html'), 'w').write(html)
            shot = os.path.join(tmp, 'grid.png')
            subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--allow-file-access-from-files', '--hide-scrollbars',
                            '--force-device-scale-factor=1', '--default-background-color=00000000',
                            f'--window-size={cols * big},{rows * big}', '--virtual-time-budget=3000', f'--screenshot={shot}',
                            'file://' + os.path.join(tmp, 'grid.html')],
                           check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            grid = Image.open(shot).convert('RGBA')
            for k, (name, i, _) in enumerate(page):
                x, y = (k % cols) * big, (k // cols) * big
                grid.crop((x, y, x + big, y + big)).save(os.path.join(tmp, 'png', f'{name}-{i:03d}.png'))
        for kind, size in sizes:
            os.makedirs(os.path.join(OUT, kind), exist_ok=True)
        for name in names:
            frames = sorted(f for f in os.listdir(os.path.join(tmp, 'png')) if f.startswith(name + '-'))
            for kind, size in sizes:
                if size != big:
                    for f in frames:
                        Image.open(os.path.join(tmp, 'png', f)).resize((size, size), Image.LANCZOS).save(os.path.join(tmp, 'png', f'{size}-{f}'))
                files = [os.path.join(tmp, 'png', f if size == big else f'{size}-{f}') for f in frames]
                out = os.path.join(OUT, kind, f'{name}.{kind}')
                if kind == 'webp':
                    subprocess.run(['img2webp', '-loop', '0', '-lossy', '-q', '82', '-m', '4', '-d', str(1000 // FPS)] + files + ['-o', out],
                                   check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
                else:
                    pattern = os.path.join(tmp, 'png', (f'{size}-' if size != big else '') + f'{name}-%03d.png')
                    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-framerate', str(FPS), '-i', pattern, '-filter_complex',
                                    'split[a][b];[a]palettegen=reserve_transparent=1:max_colors=255[p];[b][p]paletteuse=alpha_threshold=128',
                                    '-loop', '0', out], check=True)
        print(f'{len(names)} emojis: {len(cells)} frames -> animated/webp/ ({sizes[0][1]} px), animated/gif/ ({sizes[1][1]} px)')


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--only', nargs='+', help='only these emojis (file names, e.g. 1f602 2764)')
    ap.add_argument('--export', action='store_true', help='also write the WebP and GIF files')
    args = ap.parse_args()
    names = args.only or list(ANIMATIONS)
    os.makedirs(os.path.join(OUT, 'svg'), exist_ok=True)
    if not args.only:
        for f in os.listdir(os.path.join(OUT, 'svg')):
            if f.endswith('.svg') and f[:-4] not in ANIMATIONS:
                os.remove(os.path.join(OUT, 'svg', f))
    loops = {}
    for name in names:
        loops[name], text = animated_svg(name)
        open(os.path.join(OUT, 'svg', f'{name}.svg'), 'w').write(text)
    print(f'{len(names)} animated SVG files -> animated/svg/')
    if args.export:
        export(names, loops)


if __name__ == '__main__':
    main()
