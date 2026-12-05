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


# ---------- third round ----------

def laughing():  # 😆 laughing so hard the eyes squeeze shut, the head shakes
    d = Drawing('1f606').check(11)
    body = G('head', d[0:4], G('eyes', d[4:8]), G('mouth', d[8:11]))
    css = (A('head', 64, 112, 'laughshake 1s ease-in-out infinite') + A('eyes', 64, 48, 'squint .25s ease-in-out infinite')
           + A('mouth', 64, 70, 'laugh .25s ease-in-out infinite'))
    return 1, body, css


def upside_down():  # 🙃 the upside-down face rocks from side to side, a blink, the smile grows
    d = Drawing('1f643').check(9)
    body = G('head', d[0:4], G('eyes', d[4:8]), G('mouth', d[8:9]))
    css = (A('head', 64, 64, 'flip 2s ease-in-out infinite') + A('eyes', 60, 70, 'blink 2s infinite')
           + A('mouth', 60, 38, 'smile 1s ease-in-out infinite')
           + '@keyframes flip{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}}')
    return 2, body, css


def blushing():  # 😊 a happy sway, the cheeks glow, the smile grows
    d = Drawing('1f60a').check(9)
    body = G('head', d[0:4], G('eyes', d[4:6]), G('mouth', d[6:7]), G('blush', d[7:9]))
    css = (A('head', 64, 116, 'tilt 2s ease-in-out infinite') + A('eyes', 64, 50, 'squint 1s ease-in-out infinite')
           + A('mouth', 64, 84, 'smile 1s ease-in-out infinite') + '.blush{animation:glow 1s ease-in-out infinite}')
    return 2, body, css


def smirk():  # 😏 a sly glance to the side, the smirk grows
    d = Drawing('1f60f').check(9)
    body = G('head', d[0:4], G('eyes', d[4:8]), G('mouth', d[8:9]))
    css = (A('head', 64, 116, 'tilt 2.4s ease-in-out infinite') + A('eyes', 64, 54, 'side 2.4s ease-in-out infinite')
           + A('mouth', 42, 86, 'smirk 2.4s ease-in-out infinite')
           + '@keyframes side{0%,20%,90%,100%{transform:translateX(0)}35%,75%{transform:translateX(3px)}}'
           + '@keyframes smirk{0%,25%,90%,100%{transform:scale(1) rotate(0)}40%,75%{transform:scale(1.06) rotate(-5deg)}}')
    return 2.4, body, css


def unamused():  # 😒 the eyes slide to the side, the head drops a little, the mouth tightens
    d = Drawing('1f612').check(9)
    body = G('head', d[0:4], G('eyes', d[4:8]), G('mouth', d[8:9]))
    css = (A('head', 64, 112, 'meh 2.4s ease-in-out infinite') + A('eyes', 64, 54, 'sideeye 2.4s ease-in-out infinite')
           + A('mouth', 61, 87, 'hmm 2.4s ease-in-out infinite')
           + '@keyframes meh{0%,20%,90%,100%{transform:translateY(0) rotate(0)}45%,70%{transform:translateY(1px) rotate(-3deg)}}'
           + '@keyframes sideeye{0%,15%,85%,100%{transform:translateX(0)}30%,70%{transform:translateX(-3.5px)}}'
           + '@keyframes hmm{0%,100%{transform:scale(1,1)}50%{transform:scale(.88,1)}}')
    return 2.4, body, css


def pensive():  # 😔 a deep breath in, then a sigh: the head drops, the brows lift
    d = Drawing('1f614').check(9)
    body = G('head', d[0:4], G('brows', d[4:6]), d[6:8], G('mouth', d[8:9]))
    css = (A('head', 64, 116, 'sigh2 3s ease-in-out infinite') + A('brows', 64, 39, 'sighbrow 3s ease-in-out infinite')
           + A('mouth', 64, 92, 'sighmouth 3s ease-in-out infinite')
           + '@keyframes sigh2{0%,100%{transform:translateY(0) rotate(0)}35%{transform:translateY(-1.5px) rotate(0)}65%,80%{transform:translateY(2px) rotate(-3deg)}}'
           + '@keyframes sighbrow{0%,100%{transform:translateY(0)}35%{transform:translateY(-2px)}65%,80%{transform:translateY(1px)}}'
           + '@keyframes sighmouth{0%,35%,100%{transform:scale(1,1)}65%,80%{transform:scale(.88,1.1)}}')
    return 3, body, css


def flushed():  # 😳 the eyes widen, the cheeks burn, a little tremble
    d = Drawing('1f633').check(15)
    body = G('head', d[0:4], G('el', d[4:8]), G('er', d[8:12]), G('mouth', d[12:13]), G('bl', d[13:14]), G('br', d[14:15]))
    css = (A('head', 64, 64, 'tremble .3s ease-in-out infinite') + A('el', 44, 52, 'widen 1.2s ease-in-out infinite')
           + A('er', 84, 52, 'widen 1.2s ease-in-out infinite') + A('mouth', 64, 90, 'gasp 1.2s ease-in-out infinite')
           + A('bl', 26, 76, 'burn 1.2s ease-in-out infinite') + A('br', 102, 76, 'burn 1.2s ease-in-out infinite')
           + '@keyframes widen{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}'
           + '@keyframes burn{0%,100%{transform:scale(1);opacity:.6}50%{transform:scale(1.12);opacity:1}}')
    return 1.2, body, css


def giggle():  # 🤭 giggling behind the hand: the head shakes, the hand pats the mouth
    d = Drawing('1f92d').check(19)
    body = G('head', d[0:4], G('eyes', d[4:6]), G('blush', d[6:8]), G('hand', d[8:19]))
    css = (A('head', 64, 112, 'giggle .8s ease-in-out infinite') + A('eyes', 64, 46, 'squint .4s ease-in-out infinite')
           + '.blush{animation:glow .8s ease-in-out infinite}' + A('hand', 100, 115, 'pat .4s ease-in-out infinite')
           + '@keyframes giggle{0%,50%,100%{transform:rotate(0) translateY(0)}25%{transform:rotate(-3deg) translateY(-1px)}'
           '75%{transform:rotate(3deg) translateY(-1px)}}'
           + '@keyframes pat{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-2px) rotate(-3deg)}}')
    return .8, body, css


def melting():  # 🫠 melting: the face sinks and spreads, then pulls itself up again
    d = Drawing('1fae0').check(10)
    body = G('melt', d[0:5], G('face', G('eyes', d[5:9]), d[9:10]))
    css = (A('melt', 64, 124, 'melt 3s ease-in-out infinite') + A('face', 64, 85, 'droop 3s ease-in-out infinite')
           + A('eyes', 60, 70, 'blink 3s infinite')
           + '@keyframes melt{0%,100%{transform:scale(1,1)}50%{transform:scale(1,.92)}}'
           + '@keyframes droop{0%,100%{transform:rotate(0) translateX(0)}50%{transform:rotate(-4deg) translateX(-1.5px)}}')
    return 3, body, css


def nerd():  # 🤓 pushing the glasses back up, a blink, a toothy smile
    d = Drawing('1f913').check(20)
    body = G('head', d[0:4], G('eyes', d[4:8]), G('glasses', d[8:15]), G('mouth', d[15:20]))
    css = (A('head', 64, 112, 'bob 1s ease-in-out infinite') + A('eyes', 64, 56, 'blink 2s infinite')
           + A('glasses', 64, 56, 'adjust 2s ease-in-out infinite') + A('mouth', 64, 82, 'smile 1s ease-in-out infinite')
           + '@keyframes adjust{0%,58%,100%{transform:translateY(0)}68%{transform:translateY(-3px)}76%{transform:translateY(.6px)}84%{transform:translateY(0)}}')
    return 2, body, css


def woozy():  # 🥴 the head wobbles round and round, the eyes drift apart, the wavy mouth wobbles
    d = Drawing('1f974').check(14)
    body = G('head', d[0:4], G('el', d[4:6]), G('er', d[6:8]), G('mouth', d[8:12]), G('blush', d[12:14]))
    css = (A('head', 64, 116, 'woozy 2s ease-in-out infinite') + A('el', 44, 52, 'drift 1s ease-in-out infinite')
           + A('er', 85, 54, 'drift 1s ease-in-out -.5s infinite') + A('mouth', 66, 90, 'wobble 1s ease-in-out infinite')
           + '.blush{animation:glow 2s ease-in-out infinite}'
           + '@keyframes woozy{0%,100%{transform:rotate(-4deg)}25%{transform:rotate(0) translateY(1.5px)}50%{transform:rotate(4deg)}'
           '75%{transform:rotate(0) translateY(-1px)}}'
           + '@keyframes drift{0%,100%{transform:translateY(-1.2px)}50%{transform:translateY(1.2px)}}'
           + '@keyframes wobble{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}')
    return 2, body, css


def nauseated():  # 🤢 queasy: the head sways, the cheeks puff up, a gulp
    d = Drawing('1f922').check(12)
    body = G('head', d[0:4], G('eyes', d[4:6]), G('mouth', d[6:10]), G('cl', d[10:11]), G('cr', d[11:12]))
    css = (A('head', 64, 116, 'queasy 2s ease-in-out infinite') + A('eyes', 64, 55, 'squint 1s ease-in-out infinite')
           + A('mouth', 61, 90, 'gulp 2s ease-in-out infinite')
           + A('cl', 28, 80, 'cheekpuff 2s ease-in-out infinite') + A('cr', 100, 80, 'cheekpuff 2s ease-in-out infinite')
           + '@keyframes queasy{0%,100%{transform:rotate(0) translateY(0)}30%{transform:rotate(-3deg)}'
           '60%{transform:rotate(0) translateY(1.5px)}80%{transform:rotate(2deg)}}'
           + '@keyframes gulp{0%,40%,80%,100%{transform:scale(1,1)}60%{transform:scale(.85,.7)}}'
           + '@keyframes cheekpuff{0%,40%,80%,100%{transform:scale(1)}60%{transform:scale(1.3,1.2)}}')
    return 2, body, css


def vomiting():  # 🤮 retching: the head heaves, the stream gushes
    d = Drawing('1f92e').check(14)
    body = G('head', d[0:4], G('eyes', d[4:8]), G('mouth', d[8:9]), G('puke', d[9:14]))
    css = (A('head', 64, 116, 'heave .5s ease-in-out infinite') + A('eyes', 64, 46, 'squint .5s ease-in-out infinite')
           + A('mouth', 64, 86, 'gasp .5s ease-in-out infinite') + A('puke', 64, 100, 'gush .25s ease-in-out infinite')
           + '@keyframes heave{0%,100%{transform:translateY(0) scale(1,1)}50%{transform:translateY(-1.5px) scale(1.02,.99)}}'
           + '@keyframes gush{0%,100%{transform:scale(1,1)}50%{transform:scale(1.07,1)}}')
    return 1, body, css


def sneezing():  # 🤧 a breath in, a-a-a… choo! the drops fly out
    d = Drawing('1f927').check(37)
    body = G('head', d[0:10], G('tissue', d[10:28])) + G('spray', d[28:37])
    css = (A('head', 64, 116, 'achoo 2s ease-in-out infinite') + A('spray', 20, 95, 'spray 2s ease-out infinite')
           + '@keyframes achoo{0%,10%{transform:rotate(0) translateY(0)}40%{transform:rotate(-3.5deg) translateY(-2px)}'
           '50%{transform:rotate(-4deg) translateY(-2.5px)}56%{transform:rotate(4deg) translateY(2px)}66%{transform:rotate(-1deg) translateY(0)}'
           '76%,100%{transform:rotate(0) translateY(0)}}'
           + '@keyframes spray{0%,52%{transform:translate(14px,-6px) scale(.3);opacity:0}58%{opacity:1}'
           '68%{transform:translate(0,0) scale(1);opacity:1}90%,100%{transform:translate(2px,2px) scale(1);opacity:0}}')
    return 2, body, css


def money():  # 🤑 cha-ching: the dollar eyes pop, the dollar tongue wags
    d = Drawing('1f911').check(23)
    body = G('head', d[0:4], G('el', d[4:10]), G('er', d[10:16]), d[16:17], G('tongue', d[17:23]))
    css = (A('head', 64, 112, 'bob .6s ease-in-out infinite') + A('el', 45, 55, 'cash .6s ease-out infinite')
           + A('er', 85, 55, 'cash .6s ease-out infinite') + A('tongue', 65, 84, 'wag .6s ease-in-out infinite alternate')
           + '@keyframes cash{0%,55%,100%{transform:scale(1)}15%{transform:scale(1.25)}35%{transform:scale(.95)}}')
    return 1.2, body, css


def huffing():  # 😤 snorting: two puffs of steam out of the nose, the brows tremble
    d = Drawing('1f624').check(29)
    body = G('head', d[0:4], G('brows', d[4:6]), d[6:15]) + G('pl', d[15:22]) + G('pr', d[22:29])
    css = (A('head', 64, 112, 'snort 1s ease-out infinite') + A('brows', 64, 38, 'jitter .2s ease-in-out infinite')
           + A('pl', 55, 82, 'puffl 1s ease-out infinite') + A('pr', 73, 82, 'puffr 1s ease-out infinite')
           + '@keyframes snort{0%,100%{transform:translateY(0) scale(1,1)}8%{transform:translateY(1px) scale(1.02,.98)}20%{transform:translateY(0) scale(1,1)}}'
           + '@keyframes puffl{0%{transform:translate(4px,-3px) scale(.2);opacity:0}15%{opacity:1}'
           '55%{transform:translate(0,0) scale(1);opacity:1}100%{transform:translate(-3px,2px) scale(1.05);opacity:0}}'
           + '@keyframes puffr{0%{transform:translate(-4px,-3px) scale(.2);opacity:0}15%{opacity:1}'
           '55%{transform:translate(0,0) scale(1);opacity:1}100%{transform:translate(3px,2px) scale(1.05);opacity:0}}')
    return 1, body, css


def yawning():  # 🥱 a big slow yawn behind the hand, the brows lift
    d = Drawing('1f971').check(22)
    body = G('head', d[0:4], G('brows', d[4:6]), d[6:8], G('mouth', d[8:11]), G('hand', d[11:22]))
    css = (A('head', 64, 116, 'stretch 3s ease-in-out infinite') + A('brows', 64, 36, 'yawnbrow 3s ease-in-out infinite')
           + A('mouth', 64, 76, 'yawn 3s ease-in-out infinite') + A('hand', 100, 112, 'yawnpat 3s ease-in-out infinite')
           + '@keyframes stretch{0%,15%,85%,100%{transform:rotate(0) translateY(0)}45%,60%{transform:rotate(-3deg) translateY(-1.5px)}}'
           + '@keyframes yawnbrow{0%,15%,85%,100%{transform:translateY(0)}45%,60%{transform:translateY(-2.5px)}}'
           + '@keyframes yawn{0%,15%,85%,100%{transform:scale(1,1)}45%,65%{transform:scale(1.08,1.2)}}'
           + '@keyframes yawnpat{0%,36%,72%,100%{transform:translate(0,0) rotate(0)}42%,54%,66%{transform:translate(-2px,-3px) rotate(-6deg)}'
           '48%,60%{transform:translate(-1px,-1px) rotate(-2deg)}}')
    return 3, body, css


def clown():  # 🤡 bouncing, the red nose honks, a blink, a laugh
    d = Drawing('1f921').check(35)
    body = G('clown', d[0:16], d[16:22], G('eyes', d[22:26]), d[26:28], G('mouth', d[28:32]), G('nose', d[32:35]))
    css = (A('clown', 64, 120, 'bob .5s ease-in-out infinite') + A('eyes', 64, 57, 'blink 2s infinite')
           + A('mouth', 64, 88, 'laugh .5s ease-in-out infinite') + A('nose', 66, 75, 'honk 1s ease-out infinite')
           + '@keyframes honk{0%,40%,100%{transform:scale(1,1)}10%{transform:scale(1.3,.8)}20%{transform:scale(.9,1.15)}30%{transform:scale(1.05,.97)}}')
    return 2, body, css


def alien():  # 👽 hovering, a slow blink of the big eyes, an "o"
    d = Drawing('1f47d').check(8)
    body = G('ufo', d[0:3], G('eyes', d[3:7]), G('mouth', d[7:8]))
    css = (A('ufo', 64, 64, 'hover 2.4s ease-in-out infinite') + A('eyes', 64, 66, 'blink 2.4s infinite')
           + A('mouth', 64, 98, 'gasp 1.2s ease-in-out infinite')
           + '@keyframes hover{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-3px) rotate(3deg)}}')
    return 2.4, body, css


def robot():  # 🤖 a stiff sway, the antenna boings, its light blinks, the eyes blink
    d = Drawing('1f916').check(15)
    body = G('bot', G('antenna', d[0:1], G('light', d[1:4])), d[4:10], G('eyes', d[10:14]), G('mouth', d[14:15]))
    css = (A('bot', 64, 117, 'robo 2s ease-in-out infinite') + A('antenna', 65, 28, 'boing 1s ease-in-out infinite')
           + '.light{animation:glow .5s ease-in-out infinite}' + A('eyes', 64, 66, 'blink 2s infinite')
           + A('mouth', 64, 83, 'smile 1s ease-in-out infinite')
           + '@keyframes robo{0%,100%{transform:rotate(0)}20%,35%{transform:rotate(-3deg)}65%,80%{transform:rotate(3deg)}}'
           # the antenna a little lower while it boings: its light stays inside the picture
           + '@keyframes boing{0%,100%{transform:translateY(1.5px) rotate(-8deg)}50%{transform:translateY(1.5px) rotate(8deg)}}')
    return 2, body, css


def eyes():  # 👀 looking around: to the side, then up, then back; a blink
    d = Drawing('1f440').check(12)
    body = G('el', d[0:2], G('pl', d[2:5]), d[5:6]) + G('er', d[6:8], G('pr', d[8:11]), d[11:12])
    css = (A('el', 42, 64, 'blink 2.4s infinite') + A('er', 90, 64, 'blink 2.4s infinite')
           + A('pl', 47, 66, 'look 2.4s ease-in-out infinite') + A('pr', 95, 66, 'look 2.4s ease-in-out infinite')
           + '@keyframes look{0%,20%,90%,100%{transform:translate(0,0)}30%,46%{transform:translate(-14px,0)}58%,78%{transform:translate(-6px,-8px)}}')
    return 2.4, body, css


def raising_hands():  # 🙌 hooray: the hands go up and down, the lines flash
    d = Drawing('1f64c').check(11)
    body = G('hl', d[0:4]) + G('hr', d[4:8]) + G('ra', d[8:9]) + G('rb', d[9:10]) + G('rc', d[10:11])
    css = (A('hl', 38, 118, 'cheerl .6s ease-in-out infinite') + A('hr', 90, 118, 'cheerr .6s ease-in-out infinite')
           + A('ra', 11, 19, 'flash .6s ease-in-out infinite') + A('rb', 64, 11, 'flash .6s ease-in-out infinite')
           + A('rc', 117, 19, 'flash .6s ease-in-out infinite')
           # the hands turn inward: outward they would go past the edges
           + '@keyframes cheerl{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-3px) rotate(4deg)}}'
           + '@keyframes cheerr{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-3px) rotate(-4deg)}}'
           + '@keyframes flash{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(.6);opacity:.15}}')
    return 1.2, body, css


def sparkling_heart():  # 💖 the heart beats, the sparkles twinkle one after the other
    d = Drawing('1f496').check(12)
    body = G('heart', d[0:4]) + G('s1', d[4:6]) + G('s2', d[6:8]) + G('s3', d[8:10]) + G('s4', d[10:12])
    css = (A('heart', 64, 72, 'beat 1.2s ease-out infinite')
           + A('s1', 111, 24, 'twinkle 1.2s ease-in-out infinite') + A('s2', 17, 24, 'twinkle 1.2s ease-in-out -.3s infinite')
           + A('s3', 115, 100, 'twinkle 1.2s ease-in-out -.6s infinite') + A('s4', 101, 56, 'twinkle 1.2s ease-in-out -.9s infinite')
           + '@keyframes twinkle{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(.6) rotate(25deg)}}')
    return 1.2, body, css


def balloon():  # 🎈 floating up and down, swaying on its string
    d = Drawing('1f388').check(6)
    body = G('float', d[0:1], G('sway', d[1:6]))
    css = (A('float', 64, 64, 'floaty 2.4s ease-in-out infinite') + A('sway', 64, 98, 'sway 2.4s ease-in-out infinite')
           + '@keyframes floaty{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}'
           + '@keyframes sway{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}')
    return 2.4, body, css


# ---------- fourth round ----------

def smiley():  # 😄 a happy sway, laughing with the eyes closed
    d = Drawing('1f604').check(9)
    body = G('head', d[0:4], G('eyes', d[4:6]), G('mouth', d[6:9]))
    css = (A('head', 64, 116, 'tilt 2s ease-in-out infinite') + A('eyes', 64, 50, 'squint .5s ease-in-out infinite')
           + A('mouth', 64, 74, 'laugh .5s ease-in-out infinite'))
    return 2, body, css


def slight_smile():  # 🙂 calm: a gentle nod, the smile grows, a blink
    d = Drawing('1f642').check(9)
    body = G('head', d[0:4], G('eyes', d[4:8]), G('mouth', d[8:9]))
    css = (A('head', 64, 112, 'bob 1.5s ease-in-out infinite') + A('eyes', 64, 54, 'blink 3s infinite')
           + A('mouth', 64, 85, 'smile 1.5s ease-in-out infinite'))
    return 3, body, css


def relieved():  # 😌 phew: a long breath out, the head sinks, the cheeks glow
    d = Drawing('1f60c').check(9)
    body = G('head', d[0:4], G('eyes', d[4:6]), G('mouth', d[6:7]), G('blush', d[7:9]))
    css = (A('head', 64, 116, 'phew 3s ease-in-out infinite') + A('eyes', 64, 60, 'squint 1.5s ease-in-out infinite')
           + A('mouth', 64, 85, 'smile 1.5s ease-in-out infinite') + '.blush{animation:glow 1.5s ease-in-out infinite}'
           + '@keyframes phew{0%,100%{transform:translateY(0) rotate(0)}35%{transform:translateY(-1.5px) rotate(-2deg)}'
           '70%{transform:translateY(1.5px) rotate(2deg)}}')
    return 3, body, css


def winking_tongue():  # 😜 a wink, the tongue wags, the head tilts
    d = Drawing('1f61c').check(12)
    body = G('head', d[0:4], G('eye', d[4:6]), d[6:8], G('tongue', d[8:12]))
    css = (A('head', 64, 116, 'tilt 1.2s ease-in-out infinite') + A('eye', 44, 54, 'blink 1.2s infinite')
           + A('tongue', 70, 92, 'wag .6s ease-in-out infinite alternate'))
    return 1.2, body, css


def squinting_tongue():  # 😝 laughing with the tongue out: the head shakes, the tongue wags
    d = Drawing('1f61d').check(13)
    body = G('head', d[0:4], G('eyes', d[4:8]), d[8:9], G('tongue', d[9:13]))
    css = (A('head', 64, 112, 'laughshake 1s ease-in-out infinite') + A('eyes', 64, 48, 'squint .5s ease-in-out infinite')
           + A('tongue', 64, 86, 'wag .5s ease-in-out infinite alternate'))
    return 1, body, css


def raised_eyebrow():  # 🤨 the eyebrow goes up, the eyes look sideways, the head leans back
    d = Drawing('1f928').check(11)
    body = G('head', d[0:4], G('brow', d[4:5]), d[5:6], G('eyes', d[6:10]), G('mouth', d[10:11]))
    css = (A('head', 64, 116, 'doubt 2.4s ease-in-out infinite') + A('brow', 44, 32, 'raise 2.4s ease-in-out infinite')
           + A('eyes', 64, 56, 'doubteye 2.4s ease-in-out infinite') + A('mouth', 64, 88, 'doubtmouth 2.4s ease-in-out infinite')
           + '@keyframes doubt{0%,20%,90%,100%{transform:rotate(0)}35%,75%{transform:rotate(-3deg)}}'
           + '@keyframes raise{0%,20%,90%,100%{transform:translateY(0) rotate(0)}35%,75%{transform:translateY(-3px) rotate(-6deg)}}'
           + '@keyframes doubteye{0%,20%,90%,100%{transform:translateX(0)}35%,75%{transform:translateX(2.5px)}}'
           + '@keyframes doubtmouth{0%,20%,90%,100%{transform:rotate(0)}35%,75%{transform:rotate(-6deg)}}')
    return 2.4, body, css


def neutral():  # 😐 a blank stare: a double blink, the mouth tightens
    d = Drawing('1f610').check(9)
    body = G('head', d[0:4], G('eyes', d[4:8]), G('mouth', d[8:9]))
    css = (A('eyes', 64, 54, 'blink2 2.4s infinite') + A('mouth', 64, 88, 'blank 2.4s ease-in-out infinite')
           + '@keyframes blink2{0%,30%,38%,46%,100%{transform:scale(1,1)}34%,42%{transform:scale(1,.1)}}'
           + '@keyframes blank{0%,55%,95%,100%{transform:scale(1,1)}70%,85%{transform:scale(.8,1)}}')
    return 2.4, body, css


def grimacing():  # 😬 an awkward grimace: the teeth stretch wide, the eyes widen, a tremble
    d = Drawing('1f62c').check(15)
    body = G('head', d[0:4], G('eyes', d[4:8]), G('mouth', d[8:15]))
    css = (A('head', 64, 64, 'tremble .3s ease-in-out infinite') + A('eyes', 64, 52, 'eek 1.2s ease-in-out infinite')
           + A('mouth', 64, 86, 'grimace 1.2s ease-in-out infinite')
           + '@keyframes eek{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}'
           + '@keyframes grimace{0%,100%{transform:scale(1,1)}50%{transform:scale(1.06,.92)}}')
    return 1.2, body, css


def lying():  # 🤥 the nose grows with the lie, the eyes look away
    d = Drawing('1f925').check(12)
    body = G('head', d[0:4], G('eyes', d[4:8]), G('mouth', d[8:9]), G('nose', d[9:12]))
    css = (A('eyes', 64, 52, 'shifty 2.4s ease-in-out infinite') + A('mouth', 64, 86, 'smile 1.2s ease-in-out infinite')
           + A('nose', 62, 75, 'lie 2.4s ease-in-out infinite')
           + '@keyframes shifty{0%,15%,85%,100%{transform:translateX(0)}30%,70%{transform:translateX(-3px)}}'
           # the nose starts shorter and grows to the length of the drawing (longer, it would go past the edge)
           + '@keyframes lie{0%,10%,100%{transform:scaleX(.55)}60%,80%{transform:scaleX(1)}}')
    return 2.4, body, css


def drooling():  # 🤤 dreaming of food: the drool drips longer and longer, then a slurp
    d = Drawing('1f924').check(13)
    body = G('head', d[0:4], G('eyes', d[4:6]), G('brows', d[6:8]), G('drool', d[8:12]), d[12:13])
    css = (A('head', 64, 116, 'tilt 2.4s ease-in-out infinite') + A('eyes', 64, 50, 'squint 1.2s ease-in-out infinite')
           + A('brows', 64, 31, 'lift 1.2s ease-in-out infinite') + A('drool', 89, 77, 'drool 2.4s ease-in-out infinite')
           + '@keyframes drool{0%,100%{transform:scale(1,.6)}70%,82%{transform:scale(1,1.1)}90%{transform:scale(1,.55)}}')
    return 2.4, body, css


def mask():  # 😷 breathing through the mask, a worried blink
    d = Drawing('1f637').check(17)
    body = G('head', d[0:4], G('brows', d[4:6]), G('eyes', d[6:10]), G('mask', d[10:17]))
    css = (A('brows', 64, 34, 'lift 2s ease-in-out infinite') + A('eyes', 64, 54, 'blink 2s infinite')
           + A('mask', 64, 90, 'breathe 2s ease-in-out infinite')
           + '@keyframes breathe{0%,100%{transform:scale(1,1)}50%{transform:scale(1.02,1.05)}}')
    return 2, body, css


def fever():  # 🤒 feverish: the thermometer wobbles and glows, a drop of sweat, the cheeks burn
    d = Drawing('1f912').check(24)
    body = (G('head', d[0:3], G('cheeks', d[3:5]), d[5:12], G('thermo', d[12:14], G('mercury', d[14:15]), d[15:20]), d[20:21])
            + G('sweat', d[21:24]))
    css = (A('head', 64, 116, 'sick 2.4s ease-in-out infinite') + '.cheeks{animation:glow 1.2s ease-in-out infinite}'
           + A('thermo', 68, 92, 'thermo 1.2s ease-in-out infinite') + '.mercury{animation:glow .6s ease-in-out infinite}'
           + A('sweat', 109, 46, 'sweatdrop 2.4s ease-in infinite')
           + '@keyframes sick{0%,100%{transform:rotate(-2deg) translateY(0)}50%{transform:rotate(2deg) translateY(1px)}}'
           + '@keyframes thermo{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}')
    return 2.4, body, css


def cowboy():  # 🤠 howdy: the hat tips, a smile, a blink
    d = Drawing('1f920').check(17)
    body = G('face', d[0:4], G('eyes', d[4:8]), G('mouth', d[8:11])) + G('hat', d[11:17])
    css = (A('face', 64, 120, 'bob 1.2s ease-in-out infinite') + A('eyes', 64, 64, 'blink 2.4s infinite')
           + A('mouth', 64, 88, 'smile 1.2s ease-in-out infinite') + A('hat', 64, 40, 'howdy 2.4s ease-in-out infinite')
           + '@keyframes howdy{0%,50%,100%{transform:translateY(0) rotate(0)}62%,78%{transform:translateY(-5px) rotate(-8deg)}90%{transform:translateY(.5px) rotate(1deg)}}')
    return 2.4, body, css


def open_mouth():  # 😮 oh! the mouth opens wide, the eyes widen, the head jumps
    d = Drawing('1f62e').check(10)
    body = G('head', d[0:4], G('eyes', d[4:8]), G('mouth', d[8:10]))
    css = (A('head', 64, 112, 'oh 1.2s ease-in-out infinite') + A('eyes', 64, 52, 'ohe 1.2s ease-in-out infinite')
           + A('mouth', 64, 88, 'ohm 1.2s ease-in-out infinite')
           + '@keyframes oh{0%,60%,100%{transform:translateY(0)}20%,40%{transform:translateY(-2px)}}'
           + '@keyframes ohe{0%,60%,100%{transform:scale(1)}20%,40%{transform:scale(1.12)}}'
           + '@keyframes ohm{0%,60%,100%{transform:scale(1)}20%,40%{transform:scale(1.15,1.25)}}')
    return 1.2, body, css


def peeking():  # 🫣 peeking: the hand slides away from the eye, then hides it again
    d = Drawing('1fae3').check(26)
    body = G('head', d[0:4], G('eye', d[4:6]), G('hr', d[6:15]), G('hl', d[15:26]))
    css = (A('head', 64, 116, 'shy 2.4s ease-in-out infinite') + A('eye', 84, 50, 'blink 2.4s infinite')
           + A('hr', 90, 100, 'peek 2.4s ease-in-out infinite') + A('hl', 34, 100, 'press 1.2s ease-in-out infinite')
           + '@keyframes shy{0%,100%{transform:rotate(0)}50%{transform:rotate(-3deg)}}'
           + '@keyframes peek{0%,15%,90%,100%{transform:translate(0,0) rotate(0)}35%,70%{transform:translate(3px,5px) rotate(8deg)}}')
    return 2.4, body, css


def salute():  # 🫡 the hand snaps up to the forehead, the head stands straight
    d = Drawing('1fae1').check(14)
    body = G('head', d[0:4], G('eyes', d[4:8]), d[8:9]) + G('hand', d[9:14])
    css = (A('head', 64, 116, 'attention 2.4s ease-out infinite') + A('eyes', 64, 62, 'blink 2.4s infinite')
           + A('hand', 116, 60, 'salute 2.4s ease-out infinite')
           + '@keyframes attention{0%,10%,85%,100%{transform:translateY(0)}20%,75%{transform:translateY(-1.5px)}}'
           + '@keyframes salute{0%,100%{transform:rotate(-14deg)}18%{transform:rotate(3deg)}26%{transform:rotate(-1deg)}32%,75%{transform:rotate(0)}}')
    return 2.4, body, css


def heart_eyes_cat():  # 😻 the heart eyes beat, the ears twitch, the whiskers wiggle
    d = Drawing('1f63b').check(23)
    # the ears are drawn left, right, left…: the same class over and over keeps the order
    body = G('cat', G('el', d[0:1]), G('er', d[1:2]), G('el', d[2:3]), G('er', d[3:4]), G('el', d[4:5]), G('er', d[5:6]),
             d[6:10], G('wl', d[10:12]), G('wr', d[12:14]), G('hl', d[14:17]), G('hr', d[17:20]), d[20:21], G('mouth', d[21:23]))
    css = (A('cat', 64, 120, 'bob .6s ease-in-out infinite') + A('el', 36, 50, 'twitch 2.4s ease-in-out infinite')
           + A('er', 92, 50, 'twitchr 2.4s ease-in-out infinite')
           + A('wl', 26, 84, 'whisk 1.2s ease-in-out infinite') + A('wr', 102, 84, 'whisk 1.2s ease-in-out -.6s infinite')
           + A('hl', 44, 62, 'beat 1.2s ease-out infinite') + A('hr', 88, 62, 'beat 1.2s ease-out infinite')
           + A('mouth', 64, 86, 'smile .6s ease-in-out infinite')
           + '@keyframes twitch{0%,40%,60%,100%{transform:rotate(0)}45%{transform:rotate(-10deg)}50%{transform:rotate(0)}55%{transform:rotate(-6deg)}}'
           + '@keyframes twitchr{0%,40%,60%,100%{transform:rotate(0)}45%{transform:rotate(10deg)}50%{transform:rotate(0)}55%{transform:rotate(6deg)}}'
           + '@keyframes whisk{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}')
    return 2.4, body, css


def two_hearts():  # 💕 the two hearts beat one after the other
    d = Drawing('1f495').check(8)
    body = G('big', d[0:4]) + G('small', d[4:8])
    # the small heart grows from its bottom right corner, the edge of the picture: it never goes past it
    css = (A('big', 52, 55, 'beat 1.2s ease-out infinite') + A('small', 127, 126, 'beat 1.2s ease-out -.6s infinite'))
    return 1.2, body, css


def collision():  # 💥 boom! the blast bursts out, the flash in the middle pops
    d = Drawing('1f4a5').check(4)
    body = G('boom', d[0:2], G('core', d[2:4]))
    css = (A('boom', 69, 61, 'boom .8s ease-out infinite') + A('core', 65, 60, 'core .8s ease-out infinite')
           + '@keyframes boom{0%,100%{transform:scale(1) rotate(0)}15%{transform:scale(1.08) rotate(4deg)}30%{transform:scale(.96) rotate(-1deg)}45%{transform:scale(1) rotate(0)}}'
           + '@keyframes core{0%,100%{transform:scale(1)}10%{transform:scale(.7)}25%{transform:scale(1.15)}40%{transform:scale(1)}}')
    return .8, body, css


def star():  # ⭐ the star turns a little and twinkles, the shine glows
    d = Drawing('2b50').check(3)
    body = G('star', d[0:2], G('shine', d[2:3]))
    css = (A('star', 66, 66, 'starturn 2s ease-in-out infinite') + '.shine{animation:glow 1s ease-in-out infinite}'
           + '@keyframes starturn{0%,100%{transform:rotate(-6deg) scale(.96)}50%{transform:rotate(6deg) scale(1.02)}}')
    return 2, body, css


def zap():  # ⚡ the bolt strikes: a jolt and a flicker
    d = Drawing('26a1').check(3)
    body = G('bolt', d[0:3])
    css = (A('bolt', 68, 70, 'zap 1.2s ease-out infinite')
           + '@keyframes zap{0%,60%,100%{transform:translate(0,0) scale(1);opacity:1}8%{transform:translate(-2px,1px) scale(1.04)}'
           '16%{transform:translate(2px,-1px) scale(1)}24%{transform:translate(0,0)}36%{opacity:1}40%{opacity:.35}44%{opacity:1}48%{opacity:.5}52%{opacity:1}}')
    return 1.2, body, css


def gift():  # 🎁 the present hops, the bow wiggles
    d = Drawing('1f381').check(19)
    body = G('gift', d[0:7], G('bow', d[7:19]))
    css = (A('gift', 64, 124, 'hop 1.2s ease-in-out infinite') + A('bow', 64, 36, 'bow .6s ease-in-out infinite')
           + '@keyframes hop{0%,60%,100%{transform:translateY(0) scale(1,1)}10%{transform:translateY(0) scale(1.05,.94)}'
           '30%{transform:translateY(-6px) scale(.97,1.04)}50%{transform:translateY(0) scale(1.04,.96)}}'
           + '@keyframes bow{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}}')
    return 1.2, body, css


def victory():  # ✌️ peace! the hand rocks from side to side
    d = Drawing('270c').check(6)
    body = G('hand', d[0:6])
    css = (A('hand', 66, 122, 'peace 1.2s ease-in-out infinite')
           + '@keyframes peace{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}')
    return 1.2, body, css


def heart_hands():  # 🫶 the hands in a heart, beating
    d = Drawing('1faf6').check(4)
    body = G('hands', d[0:4])
    # from the bottom, where the wrists leave the picture: the hands grow up, not out of the edges
    css = A('hands', 67, 128, 'handbeat 1.2s ease-out infinite') + ('@keyframes handbeat{0%,40%,100%{transform:scale(1)}'
                                                                     '10%{transform:scale(1.05)}20%{transform:scale(.99)}30%{transform:scale(1.03)}}')
    return 1.2, body, css


# ---------- fifth round ----------

def big_eyes_grin():  # 😃 hopping with a big open grin, a blink
    d = Drawing('1f603').check(11)
    body = G('head', d[0:4], G('eyes', d[4:8]), G('mouth', d[8:11]))
    css = (A('head', 64, 112, 'bob .5s ease-in-out infinite') + A('eyes', 64, 50, 'blink 2s infinite')
           + A('mouth', 64, 74, 'laugh .5s ease-in-out infinite'))
    return 2, body, css


def no_mouth():  # 😶 speechless: the eyes look from one side to the other, a blink
    d = Drawing('1f636').check(8)
    body = G('head', d[0:4], G('eyes', G('lids', d[4:8])))
    css = (A('head', 64, 116, 'tilt 2.4s ease-in-out infinite') + A('eyes', 64, 56, 'lookaround 2.4s ease-in-out infinite')
           + A('lids', 64, 56, 'blink 2.4s infinite')
           + '@keyframes lookaround{0%,15%,90%,100%{transform:translateX(0)}25%,42%{transform:translateX(-3px)}58%,78%{transform:translateX(3px)}}')
    return 2.4, body, css


def dizzy():  # 😵 knocked out: the head wobbles, the X eyes spin
    d = Drawing('1f635').check(10)
    body = G('head', d[0:4], G('xl', d[4:6]), G('xr', d[6:8]), G('mouth', d[8:10]))
    css = (A('head', 64, 64, 'dizzy 2s ease-in-out infinite') + A('xl', 44, 54, 'spin 1s linear infinite')
           + A('xr', 84, 54, 'spin 1s linear infinite') + A('mouth', 64, 90, 'gasp 1s ease-in-out infinite')
           + '@keyframes dizzy{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}}'
           + '@keyframes spin{to{transform:rotate(360deg)}}')
    return 2, body, css


def confused():  # 😕 puzzled: the head tilts, the eyes look up, the mouth twists
    d = Drawing('1f615').check(9)
    body = G('head', d[0:4], G('eyes', d[4:8]), G('mouth', d[8:9]))
    css = (A('head', 64, 116, 'puzzled 2.4s ease-in-out infinite') + A('eyes', 64, 54, 'ponder 2.4s ease-in-out infinite')
           + A('mouth', 64, 89, 'twist 2.4s ease-in-out infinite')
           + '@keyframes puzzled{0%,15%,90%,100%{transform:rotate(0)}35%,70%{transform:rotate(-5deg)}}'
           + '@keyframes ponder{0%,15%,90%,100%{transform:translate(0,0)}35%,70%{transform:translate(2px,-2.5px)}}'
           + '@keyframes twist{0%,15%,90%,100%{transform:rotate(0)}35%,70%{transform:rotate(8deg)}}')
    return 2.4, body, css


def astonished():  # 😲 wow! a jump, the brows fly up, the eyes and the mouth open wide
    d = Drawing('1f632').check(16)
    body = G('head', d[0:4], G('brows', d[4:6]), G('el', d[6:10]), G('er', d[10:14]), G('mouth', d[14:16]))
    css = (A('head', 64, 112, 'wow 1.2s ease-out infinite') + A('brows', 64, 25, 'wowbrow 1.2s ease-out infinite')
           + A('el', 44, 52, 'woweye 1.2s ease-out infinite') + A('er', 84, 52, 'woweye 1.2s ease-out infinite')
           + A('mouth', 64, 92, 'wowmouth 1.2s ease-out infinite')
           + '@keyframes wow{0%,50%,100%{transform:translateY(0)}15%{transform:translateY(-3px)}30%{transform:translateY(.5px)}}'
           + '@keyframes wowbrow{0%,60%,100%{transform:translateY(0)}15%,40%{transform:translateY(-3px)}}'
           + '@keyframes woweye{0%,60%,100%{transform:scale(1)}15%,40%{transform:scale(1.12)}}'
           + '@keyframes wowmouth{0%,60%,100%{transform:scale(1)}15%,40%{transform:scale(1.12,1.2)}}')
    return 1.2, body, css


def anxious():  # 😰 anxious: a nervous tremble, the brows lift, a drop of cold sweat
    d = Drawing('1f630').check(16)
    body = G('head', d[0:5], G('brows', d[5:7]), d[7:11], G('mouth', d[11:13])) + G('sweat', d[13:16])
    css = (A('head', 64, 64, 'tremble .3s ease-in-out infinite') + A('brows', 64, 34, 'lift 1.2s ease-in-out infinite')
           + A('mouth', 64, 96, 'jitter .3s ease-in-out infinite') + A('sweat', 103, 47, 'sweatdrop 2.4s ease-in infinite'))
    return 2.4, body, css


def weary():  # 😩 ugh: the head rolls from side to side, the mouth wails
    d = Drawing('1f629').check(10)
    body = G('head', d[0:4], G('brows', d[4:6]), G('eyes', d[6:8]), G('mouth', d[8:10]))
    css = (A('head', 64, 116, 'groan 1.2s ease-in-out infinite') + A('brows', 64, 34, 'jitter .3s ease-in-out infinite')
           + A('eyes', 64, 54, 'squint .6s ease-in-out infinite') + A('mouth', 64, 74, 'wail .6s ease-in-out infinite')
           + '@keyframes groan{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}'
           + '@keyframes wail{0%,100%{transform:scale(1,1)}50%{transform:scale(1.04,1.12)}}')
    return 1.2, body, css


def smiling_tear():  # 🥲 smiling through it: a tear rolls down, the smile trembles
    d = Drawing('1f972').check(10)
    body = G('head', d[0:4], G('eyes', d[4:6]), G('mouth', d[6:7])) + G('tear', d[7:10])
    css = (A('head', 64, 116, 'tilt 2s ease-in-out infinite') + A('eyes', 64, 52, 'squint 1s ease-in-out infinite')
           + A('mouth', 64, 84, 'jitter .25s ease-in-out infinite') + A('tear', 31, 78, 'tearroll 2s ease-in infinite')
           + '@keyframes tearroll{0%{transform:translate(4px,-12px) scale(.3);opacity:0}20%{opacity:1}'
           '50%{transform:translate(0,0) scale(1);opacity:1}85%{transform:translate(-1px,9px) scale(.9);opacity:1}100%{transform:translate(-1px,11px) scale(.9);opacity:0}}')
    return 2, body, css


def zipper():  # 🤐 the zipper slides open and shut, the eyes follow it
    d = Drawing('1f910').check(20)
    body = G('head', d[0:4], G('eyes', d[4:8]), d[8:18], G('pull', d[18:20]))
    css = (A('eyes', 64, 54, 'followzip 2.4s ease-in-out infinite') + A('pull', 99, 85, 'zip 2.4s ease-in-out infinite')
           + '@keyframes zip{0%,15%,95%,100%{transform:translateX(0)}50%,62%{transform:translateX(-58px)}}'
           + '@keyframes followzip{0%,15%,95%,100%{transform:translateX(0)}50%,62%{transform:translateX(-3px)}}')
    return 2.4, body, css


def angry_face():  # 😠 fuming: the brows press down, a tremble, a grumble
    d = Drawing('1f620').check(11)
    body = G('head', d[0:4], G('brows', d[4:6]), d[6:10], G('mouth', d[10:11]))
    css = (A('head', 64, 64, 'tremble .2s ease-in-out infinite') + A('brows', 64, 42, 'furrow 1.2s ease-in-out infinite')
           + A('mouth', 64, 91, 'grr 1.2s ease-in-out infinite')
           + '@keyframes furrow{0%,100%{transform:translateY(0)}50%{transform:translateY(2.5px)}}'
           + '@keyframes grr{0%,100%{transform:scale(1,1)}50%{transform:scale(1.08,.85)}}')
    return 1.2, body, css


def angry_devil():  # 👿 stomping with rage, the brows press down, a grumble
    d = Drawing('1f47f').check(15)
    body = G('devil', d[0:8], G('brows', d[8:10]), d[10:14], G('mouth', d[14:15]))
    css = (A('devil', 64, 122, 'stomp .6s ease-in-out infinite') + A('brows', 64, 40, 'furrow 1.2s ease-in-out infinite')
           + A('mouth', 64, 91, 'grr 1.2s ease-in-out infinite')
           # down, never up: the horns are at the top of the picture
           + '@keyframes stomp{0%,60%,100%{transform:translateY(0) scale(1,1)}30%{transform:translateY(2px) scale(1.02,.97)}}'
           + '@keyframes furrow{0%,100%{transform:translateY(0)}50%{transform:translateY(2.5px)}}'
           + '@keyframes grr{0%,100%{transform:scale(1,1)}50%{transform:scale(1.08,.85)}}')
    return 1.2, body, css


def invader():  # 👾 the pixel alien marches from side to side, step by step, kicking its legs
    d = Drawing('1f47e').check(35)
    # the legs are dark and light, drawn apart: the same class twice keeps the order
    body = G('inv', d[0:13], G('legs', d[13:15]), d[15:28], G('legs', d[28:30]), G('eyes', d[30:35]))
    css = (A('inv', 66, 66, 'march 1s linear infinite') + A('legs', 66, 98, 'kick 1s linear infinite')
           + A('eyes', 66, 60, 'blink 2s infinite')
           + '@keyframes march{0%,49.9%{transform:translateX(-3px)}50%,100%{transform:translateX(3px)}}'
           + '@keyframes kick{0%,49.9%{transform:scaleX(1)}50%,100%{transform:scaleX(1.25)}}')
    return 2, body, css


def cat_joy():  # 😹 the cat laughs to tears: the head bobs, the tears fly out
    d = Drawing('1f639').check(26)
    body = G('head', d[0:14], G('eyes', d[14:16]), d[16:17], G('mouth', d[17:20])) + G('tl', d[20:23]) + G('tr', d[23:26])
    # a small sway only: the whiskers are at the edges of the picture
    css = (A('head', 64, 116, 'catlaugh .5s ease-in-out infinite') + A('eyes', 64, 58, 'squint .25s ease-in-out infinite')
           + A('mouth', 64, 84, 'laugh .25s ease-in-out infinite')
           + A('tl', 15, 83, 'tl 1s ease-out infinite') + A('tr', 115, 83, 'tr 1s ease-out infinite')
           + tear('tl', 18, -20, 0) + tear('tr', -18, -20, 0)
           + '@keyframes catlaugh{0%,50%,100%{transform:translateY(0) rotate(0)}25%{transform:translateY(-2px) rotate(-1.5deg)}75%{transform:translateY(-2px) rotate(1.5deg)}}')
    return 1, body, css


def speak_no_evil():  # 🙊 the hands pat the mouth shut, the eyes blink
    d = Drawing('1f64a').check(47)
    body = G('head', d[0:17], G('eyes', d[17:25])) + G('hl', d[25:36]) + G('hr', d[36:47])
    css = (A('head', 64, 116, 'bob .6s ease-in-out infinite') + A('eyes', 64, 54, 'blink 2.4s infinite')
           + A('hl', 36, 100, 'hush .6s ease-in-out infinite') + A('hr', 90, 100, 'hush .6s ease-in-out -.3s infinite')
           + '@keyframes hush{0%,100%{transform:translateY(0)}50%{transform:translateY(-2.5px)}}')
    return 2.4, body, css


def cupid():  # 💘 the heart beats, the arrow quivers in it
    d = Drawing('1f498').check(14)
    # the arrow goes through the heart: its back part behind, its front part in front, both moving together
    body = G('arrow', d[0:1]) + G('heart', d[1:5]) + G('arrow', d[5:14])
    css = (A('heart', 64, 72, 'beat 1.2s ease-out infinite') + A('arrow', 64, 72, 'quiver 1.2s ease-out infinite')
           + '@keyframes quiver{0%,40%,100%{transform:translate(0,0)}8%{transform:translate(-2px,2px)}16%{transform:translate(1px,-1px)}'
           '24%{transform:translate(-.5px,.5px)}32%{transform:translate(0,0)}}')
    return 1.2, body, css


def dizzy_star():  # 💫 the star twirls, its trail flickers
    d = Drawing('1f4ab').check(6)
    body = G('t1', d[0:1]) + G('t2', d[1:2]) + G('t3', d[2:3]) + G('star', d[3:6])
    css = (A('star', 91.5, 39, 'twirl 1.2s ease-in-out infinite')
           + '.t1{animation:trail 1.2s ease-in-out infinite}.t2{animation:trail 1.2s ease-in-out -.3s infinite}'
           '.t3{animation:trail 1.2s ease-in-out -.6s infinite}'
           + '@keyframes twirl{0%,100%{transform:rotate(-15deg) scale(1)}50%{transform:rotate(15deg) scale(.9)}}'
           + '@keyframes trail{0%,100%{opacity:1}50%{opacity:.35}}')
    return 1.2, body, css


def zzz():  # 💤 the Zs float up one after the other
    d = Drawing('1f4a4').check(6)
    body = G('z1', d[0:2]) + G('z2', d[2:4]) + G('z3', d[4:6])
    css = (A('z1', 34, 91, 'zfloat 2.4s ease-in-out infinite') + A('z2', 80, 52, 'zfloat 2.4s ease-in-out -1.6s infinite')
           + A('z3', 110, 23, 'zfloat 2.4s ease-in-out -.8s infinite')
           + '@keyframes zfloat{0%{transform:translate(-4px,5px) scale(.6);opacity:0}25%,75%{transform:translate(0,0) scale(1);opacity:1}'
           '100%{transform:translate(3px,-3px) scale(1);opacity:0}}')
    return 2.4, body, css


def rainbow():  # 🌈 the colours shimmer one after the other, the clouds bob
    d = Drawing('1f308').check(29)
    body = (G('b0', d[0:1]) + G('b1', d[1:2]) + G('b2', d[2:3]) + G('b3', d[3:4]) + G('b4', d[4:5]) + G('b5', d[5:6])
            + G('cl', d[6:17]) + G('cr', d[17:28]) + d[28:29])
    css = (''.join(f'.b{i}{{animation:band 1.2s ease-in-out{f" -{i * .2:.1f}s" if i else ""} infinite}}' for i in range(6))
           + A('cl', 22, 97, 'bob 1.2s ease-in-out infinite') + A('cr', 106, 97, 'bob 1.2s ease-in-out -.6s infinite')
           + '@keyframes band{0%,100%{opacity:1}50%{opacity:.7}}')
    return 1.2, body, css


def sun():  # ☀️ the rays turn slowly, the sun glows
    d = Drawing('2600').check(13)
    body = G('rays', d[0:10]) + G('disc', d[10:13])
    # ten rays: a turn of 36° brings them back where they were, so the loop has no jump
    css = (A('rays', 64, 64, 'turn 2.4s linear infinite') + A('disc', 64, 64, 'glowdisc 1.2s ease-in-out infinite')
           + '@keyframes turn{to{transform:rotate(36deg)}}'
           + '@keyframes glowdisc{0%,100%{transform:scale(1)}50%{transform:scale(1.04)}}')
    return 2.4, body, css


def trophy():  # 🏆 the cup is lifted in triumph, the star twinkles, the shine glows
    d = Drawing('1f3c6').check(11)
    body = G('cup', d[0:9], G('star', d[9:10]), G('shine', d[10:11]))
    css = (A('cup', 64, 123, 'triumph 1.2s ease-in-out infinite') + A('star', 64, 40.6, 'starpop 1.2s ease-in-out infinite')
           + '.shine{animation:glow .6s ease-in-out infinite}'
           + '@keyframes triumph{0%,50%,100%{transform:translateY(0) rotate(0)}25%{transform:translateY(-3px) rotate(-2deg)}75%{transform:translateY(-3px) rotate(2deg)}}'
           + '@keyframes starpop{0%,40%,100%{transform:scale(1) rotate(0)}20%{transform:scale(1.3) rotate(20deg)}}')
    return 1.2, body, css


def ok_hand():  # 👌 okay! the hand rocks and nods
    d = Drawing('1f44c').check(4)
    body = G('hand', d[0:4])
    css = (A('hand', 64, 122, 'okay 1.2s ease-in-out infinite')
           + '@keyframes okay{0%,50%,100%{transform:rotate(0) scale(1)}25%{transform:rotate(-6deg)}75%{transform:rotate(6deg)}}')
    return 1.2, body, css


def thumbs_down():  # 👎 boo: the thumb jabs down, twice
    d = Drawing('1f44e').check(20)
    body = G('hand', d[0:20])
    css = (A('hand', 30, 46, 'boo2 1.2s ease-in-out infinite')
           + '@keyframes boo2{0%,50%,100%{transform:translateY(0) rotate(0)}20%{transform:translateY(1px) rotate(3deg)}'
           '35%{transform:translateY(0) rotate(0)}65%{transform:translateY(1px) rotate(3deg)}80%{transform:translateY(0) rotate(0)}}')
    return 1.2, body, css


def rocket():  # 🚀 flying: the rocket shakes, the flame flickers
    d = Drawing('1f680').check(11)
    body = G('rocket', d[0:4], G('flame', d[4:6]), d[6:11])
    css = (A('rocket', 64, 64, 'zoom .4s ease-in-out infinite') + A('flame', 42, 87, 'flame .2s ease-in-out infinite')
           + '@keyframes zoom{0%,100%{transform:translate(0,0)}50%{transform:translate(1.5px,-1.5px)}}'
           + '@keyframes flame{0%,100%{transform:scale(1)}50%{transform:scale(.75)}}')
    return .8, body, css


def kiss_mark():  # 💋 the lips pucker up for a kiss
    d = Drawing('1f48b').check(7)
    body = G('lips', d[0:7])
    css = (A('lips', 64, 72, 'smooch 1.2s ease-in-out infinite')
           + '@keyframes smooch{0%,45%,100%{transform:scale(1,1)}15%{transform:scale(.86,1.1)}30%{transform:scale(.93,1.04)}}')
    return 1.2, body, css


# ---------- sixth round ----------

KISSY = '@keyframes kissy{0%,40%,100%{transform:scale(1,1)}15%{transform:scale(.82,1.14)}30%{transform:scale(1.05,.96)}}'
SLUMP = ('@keyframes slump{0%,10%,95%,100%{transform:translateY(0) rotate(0)}40%,80%{transform:translateY(2.5px) rotate(-3deg)}}')
CATLAUGH = ('@keyframes catlaugh{0%,50%,100%{transform:translateY(0) rotate(0)}25%{transform:translateY(-2px) rotate(-1.5deg)}'
            '75%{transform:translateY(-2px) rotate(1.5deg)}}')


def kissing():  # 😗 the lips pucker for a kiss, a blink
    d = Drawing('1f617').check(10)
    body = G('head', d[0:4], G('eyes', d[4:8]), G('mouth', d[8:10]))
    css = (A('head', 64, 116, 'tilt 2s ease-in-out infinite') + A('eyes', 64, 54, 'blink 2s infinite')
           + A('mouth', 66, 86, 'kissy 1s ease-in-out infinite') + KISSY)
    return 2, body, css


def kissing_closed():  # 😚 a kiss with the eyes closed, the cheeks glow
    d = Drawing('1f61a').check(10)
    body = G('head', d[0:4], G('eyes', d[4:6]), G('mouth', d[6:8]), G('blush', d[8:10]))
    css = (A('head', 64, 116, 'tilt 2s ease-in-out infinite') + A('eyes', 64, 57, 'squint 1s ease-in-out infinite')
           + A('mouth', 66, 86, 'kissy 1s ease-in-out infinite') + '.blush{animation:glow 1s ease-in-out infinite}' + KISSY)
    return 2, body, css


def smiling_relaxed():  # ☺️ a shy, happy sway, the cheeks glow
    d = Drawing('263a').check(9)
    body = G('head', d[0:4], G('eyes', d[4:6]), G('mouth', d[6:7]), G('blush', d[7:9]))
    css = (A('head', 64, 116, 'bashful 2.4s ease-in-out infinite') + A('eyes', 64, 52, 'squint 1.2s ease-in-out infinite')
           + A('mouth', 64, 90, 'smile 1.2s ease-in-out infinite') + '.blush{animation:glow 1.2s ease-in-out infinite}'
           + '@keyframes bashful{0%,100%{transform:rotate(0) translateY(0)}25%{transform:rotate(-4deg) translateY(1px)}'
           '50%{transform:rotate(0) translateY(0)}75%{transform:rotate(-2deg) translateY(1px)}}')
    return 2.4, body, css


def expressionless():  # 😑 unimpressed: the head drops a little, the eyes slide, the mouth tightens
    d = Drawing('1f611').check(7)
    body = G('head', d[0:4], G('eyes', d[4:6]), G('mouth', d[6:7]))
    css = (A('head', 64, 112, 'meh 2.4s ease-in-out infinite') + A('eyes', 64, 56, 'sideeye 2.4s ease-in-out infinite')
           + A('mouth', 64, 88, 'blank 2.4s ease-in-out infinite')
           + '@keyframes meh{0%,20%,90%,100%{transform:translateY(0) rotate(0)}45%,70%{transform:translateY(1px) rotate(-3deg)}}'
           + '@keyframes sideeye{0%,15%,85%,100%{transform:translateX(0)}30%,70%{transform:translateX(3px)}}'
           + '@keyframes blank{0%,20%,90%,100%{transform:scale(1,1)}45%,70%{transform:scale(.8,1)}}')
    return 2.4, body, css


def sleepy():  # 😪 dozing off: the head nods, the bubble swells and shrinks
    d = Drawing('1f62a').check(10)
    body = G('head', d[0:4], G('eyes', d[4:6]), d[6:7], G('bubble', d[7:10]))
    css = (A('head', 64, 116, 'doze 2.4s ease-in-out infinite') + A('eyes', 64, 59, 'squint 1.2s ease-in-out infinite')
           + A('bubble', 87, 72, 'bubble 2.4s ease-in-out infinite')
           + '@keyframes doze{0%,10%,100%{transform:rotate(0) translateY(0)}70%{transform:rotate(4deg) translateY(2px)}'
           '78%{transform:rotate(-1deg) translateY(-1px)}88%{transform:rotate(0) translateY(0)}}'
           + '@keyframes bubble{0%,100%{transform:scale(.7)}70%{transform:scale(1.12)}78%{transform:scale(.6)}}')
    return 2.4, body, css


def head_bandage():  # 🤕 ouch: the sore spot throbs, the head wobbles, the eyes wince
    d = Drawing('1f915').check(18)
    body = G('head', d[0:7], G('sore', d[7:9]), d[9:13], G('eyes', d[13:17]), G('mouth', d[17:18]))
    css = (A('head', 64, 116, 'ouch 1.2s ease-in-out infinite') + A('sore', 36, 46, 'throb .6s ease-in-out infinite')
           + A('eyes', 64, 66, 'blink 1.2s infinite') + A('mouth', 64, 90, 'jitter .3s ease-in-out infinite')
           + '@keyframes ouch{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}'
           + '@keyframes throb{0%,100%{transform:scale(1)}50%{transform:scale(1.25)}}')
    return 1.2, body, css


def frowning():  # 🙁 a little sad: the head sinks, the mouth trembles, a blink
    d = Drawing('1f641').check(9)
    body = G('head', d[0:4], G('eyes', d[4:8]), G('mouth', d[8:9]))
    css = (A('head', 64, 116, 'sad 2.4s ease-in-out infinite') + A('eyes', 64, 54, 'blink 2.4s infinite')
           + A('mouth', 64, 89, 'jitter .3s ease-in-out infinite')
           + '@keyframes sad{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(1.5px) rotate(-2deg)}}')
    return 2.4, body, css


def hushed():  # 😯 a hushed "oh": the brows lift, the little mouth opens wider
    d = Drawing('1f62f').check(11)
    body = G('head', d[0:4], G('brows', d[4:6]), G('eyes', d[6:10]), G('mouth', d[10:11]))
    css = (A('head', 64, 112, 'bob 1.2s ease-in-out infinite') + A('brows', 64, 27, 'lift 1.2s ease-in-out infinite')
           + A('eyes', 64, 54, 'blink 2.4s infinite') + A('mouth', 64, 88, 'oo 1.2s ease-in-out infinite')
           + '@keyframes oo{0%,100%{transform:scale(1)}50%{transform:scale(1.15,1.2)}}')
    return 2.4, body, css


def fearful():  # 😨 scared: shaking, the brows fly up, the eyes widen, the mouth gasps
    d = Drawing('1f628').check(13)
    body = G('head', d[0:5], G('brows', d[5:7]), G('eyes', d[7:11]), G('mouth', d[11:13]))
    css = (A('head', 64, 64, 'tremble .2s ease-in-out infinite') + A('brows', 64, 34, 'lift .6s ease-in-out infinite')
           + A('eyes', 64, 58, 'fear 1.2s ease-in-out infinite') + A('mouth', 64, 94, 'gasp .6s ease-in-out infinite')
           + '@keyframes fear{0%,100%{transform:scale(1)}50%{transform:scale(1.1)}}')
    return 1.2, body, css


def sad_relieved():  # 😥 phew, but sad: a sigh, the brows lift, a drop of sweat
    d = Drawing('1f625').check(14)
    body = G('head', d[0:4], G('brows', d[4:6]), G('eyes', d[6:10]), G('mouth', d[10:11])) + G('sweat', d[11:14])
    css = (A('head', 64, 116, 'sad 2.4s ease-in-out infinite') + A('brows', 64, 34, 'lift 1.2s ease-in-out infinite')
           + A('eyes', 64, 56, 'blink 2.4s infinite') + A('mouth', 64, 91, 'jitter .3s ease-in-out infinite')
           + A('sweat', 100, 31, 'sweatdrop 2.4s ease-in infinite')
           + '@keyframes sad{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(1.5px) rotate(-2deg)}}')
    return 2.4, body, css


def confounded():  # 😖 argh: the head shakes no, the eyes squeeze, the mouth wobbles
    d = Drawing('1f616').check(14)
    body = G('head', d[0:4], G('eyes', d[4:8]), G('mouth', d[8:14]))
    css = (A('head', 64, 64, 'nope .4s ease-in-out infinite') + A('eyes', 64, 54, 'squint .4s ease-in-out infinite')
           + A('mouth', 64, 92, 'jitter .2s ease-in-out infinite')
           + '@keyframes nope{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}')
    return 1.2, body, css


def disappointed():  # 😞 let down: the head slumps, the brows lift, the eyes close
    d = Drawing('1f61e').check(9)
    body = G('head', d[0:4], G('brows', d[4:6]), G('eyes', d[6:8]), G('mouth', d[8:9]))
    css = (A('head', 64, 116, 'slump 3s ease-in-out infinite') + A('brows', 64, 37, 'lift 1.5s ease-in-out infinite')
           + A('eyes', 64, 58, 'squint 1.5s ease-in-out infinite') + A('mouth', 64, 91, 'jitter .3s ease-in-out infinite')
           + SLUMP)
    return 3, body, css


def downcast_sweat():  # 😓 down, with a drop of cold sweat
    d = Drawing('1f613').check(12)
    body = G('head', d[0:4], G('brows', d[4:6]), G('eyes', d[6:8]), G('mouth', d[8:9])) + G('sweat', d[9:12])
    css = (A('head', 64, 116, 'slump 3s ease-in-out infinite') + A('brows', 64, 37, 'lift 1.5s ease-in-out infinite')
           + A('eyes', 64, 61, 'squint 1.5s ease-in-out infinite') + A('sweat', 100, 29, 'sweatdrop 1.5s ease-in infinite')
           + SLUMP)
    return 3, body, css


def tired():  # 😫 worn out: the head rolls, the eyes squeeze, the mouth wails
    d = Drawing('1f62b').check(12)
    body = G('head', d[0:4], G('brows', d[4:6]), G('eyes', d[6:10]), G('mouth', d[10:12]))
    css = (A('head', 64, 116, 'groan 1.2s ease-in-out infinite') + A('brows', 64, 31, 'jitter .3s ease-in-out infinite')
           + A('eyes', 64, 52, 'squint .6s ease-in-out infinite') + A('mouth', 64, 74, 'wail .6s ease-in-out infinite')
           + '@keyframes groan{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}'
           + '@keyframes wail{0%,100%{transform:scale(1,1)}50%{transform:scale(1.04,1.12)}}')
    return 1.2, body, css


def monocle():  # 🧐 inspecting: the brow goes up, the monocle leans in and glints
    d = Drawing('1f9d0').check(16)
    body = G('head', d[0:4], G('brow', d[4:5]), d[5:6], G('eyes', d[6:10]), d[10:11],
             G('mono', d[11:15], G('glint', d[15:16])))
    css = (A('head', 64, 116, 'inspect 2.4s ease-in-out infinite') + A('brow', 44, 28, 'raise 2.4s ease-in-out infinite')
           + A('eyes', 64, 54, 'blink 2.4s infinite') + A('mono', 85, 55, 'lens 2.4s ease-in-out infinite')
           + '.glint{animation:glow .6s ease-in-out infinite}'
           + '@keyframes inspect{0%,20%,90%,100%{transform:rotate(0) translateY(0)}40%,75%{transform:rotate(3deg) translateY(-1px)}}'
           + '@keyframes raise{0%,20%,90%,100%{transform:translateY(0) rotate(0)}40%,75%{transform:translateY(-3px) rotate(-6deg)}}'
           + '@keyframes lens{0%,20%,90%,100%{transform:scale(1)}40%,75%{transform:scale(1.08)}}')
    return 2.4, body, css


def disguised():  # 🥸 in disguise: the moustache twitches, the brows waggle, the glasses bob
    d = Drawing('1f978').check(14)
    body = G('head', d[0:4], G('glasses', d[4:7]), G('brows', d[7:9]), G('nose', d[9:12]), G('stache', d[12:13]), d[13:14])
    css = (A('head', 64, 112, 'bob 1.2s ease-in-out infinite') + A('glasses', 64, 54, 'bob .6s ease-in-out infinite')
           + A('brows', 64, 33, 'waggle 1.2s ease-in-out infinite') + A('nose', 65, 73, 'bob .6s ease-in-out infinite')
           + A('stache', 64, 89, 'stache .3s ease-in-out infinite alternate')
           + '@keyframes waggle{0%,40%,100%{transform:translateY(0)}10%,30%{transform:translateY(-3px)}20%{transform:translateY(0)}}'
           + '@keyframes stache{0%{transform:rotate(-4deg) scale(1,1)}100%{transform:rotate(4deg) scale(1.03,.95)}}')
    return 1.2, body, css


def hand_over_mouth():  # 🫢 oh my! the brows fly up, the eyes widen, the hand pats the mouth
    d = Drawing('1fae2').check(21)
    body = G('head', d[0:4], G('brows', d[4:6]), G('eyes', d[6:10]), G('hand', d[10:21]))
    # the hand reaches the bottom of the picture: the head bobs up, it does not tilt
    css = (A('head', 64, 116, 'bob 1.2s ease-in-out infinite') + A('brows', 64, 25, 'lift .6s ease-in-out infinite')
           + A('eyes', 64, 50, 'fear 1.2s ease-in-out infinite') + A('hand', 70, 100, 'hush .4s ease-in-out infinite')
           + '@keyframes fear{0%,100%{transform:scale(1)}50%{transform:scale(1.1)}}'
           + '@keyframes hush{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}')
    return 2.4, body, css


def shaking():  # 🫨 shaking all over, the lines flicker
    d = Drawing('1fae8').check(23)
    body = G('head', d[0:19]) + G('ll', d[19:21]) + G('lr', d[21:23])
    css = (A('head', 64, 64, 'shake .16s linear infinite') + '.ll{animation:lines .32s ease-in-out infinite}'
           '.lr{animation:lines .32s ease-in-out -.16s infinite}'
           + '@keyframes shake{0%,100%{transform:translateX(-2.5px)}50%{transform:translateX(2.5px)}}'
           + '@keyframes lines{0%,100%{opacity:1}50%{opacity:.3}}')
    return .96, body, css


def dotted_face():  # 🫥 fading away: the dotted outline turns, the face fades in and out
    d = Drawing('1fae5').check(24)
    body = G('fill', d[0:1]) + G('ring', d[1:19]) + G('eyes', d[19:21]) + d[21:24]
    # eighteen dashes: a turn of 20° brings them back where they were
    css = (A('ring', 64, 64, 'ring 2.4s linear infinite') + '.fill{animation:fade 2.4s ease-in-out infinite}'
           + A('eyes', 64, 54, 'blink 2.4s infinite')
           + '@keyframes ring{to{transform:rotate(20deg)}}'
           + '@keyframes fade{0%,100%{opacity:1}50%{opacity:.35}}')
    return 2.4, body, css


def frowning_open():  # 😦 uh-oh: the head shrinks back, the mouth drops open, a blink
    d = Drawing('1f626').check(10)
    body = G('head', d[0:4], G('eyes', d[4:8]), G('mouth', d[8:10]))
    css = (A('head', 64, 116, 'uhoh 2s ease-in-out infinite') + A('eyes', 64, 54, 'blink 2s infinite')
           + A('mouth', 64, 92, 'gasp 1s ease-in-out infinite')
           + '@keyframes uhoh{0%,100%{transform:translateY(0) scale(1,1)}50%{transform:translateY(1px) scale(1.01,.98)}}')
    return 2, body, css


def grinning_cat():  # 😺 a happy cat: bouncing, a big grin, a blink, the whiskers wiggle
    d = Drawing('1f63a').check(22)
    body = G('cat', d[0:10], G('wl', d[10:12]), G('wr', d[12:14]), G('eyes', d[14:18]), d[18:19], G('mouth', d[19:22]))
    css = (A('cat', 64, 120, 'bob .5s ease-in-out infinite') + A('eyes', 64, 62, 'blink 2s infinite')
           + A('mouth', 64, 84, 'laugh .5s ease-in-out infinite')
           + A('wl', 26, 86, 'whisk 1s ease-in-out infinite') + A('wr', 102, 86, 'whisk 1s ease-in-out -.5s infinite')
           + '@keyframes whisk{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}')
    return 2, body, css


def grinning_cat_eyes():  # 😸 the cat laughs with its eyes closed
    d = Drawing('1f638').check(20)
    body = G('cat', d[0:14], G('eyes', d[14:16]), d[16:17], G('mouth', d[17:20]))
    css = (A('cat', 64, 116, 'catlaugh .5s ease-in-out infinite') + A('eyes', 64, 60, 'squint .25s ease-in-out infinite')
           + A('mouth', 64, 84, 'laugh .25s ease-in-out infinite') + CATLAUGH)
    return 1, body, css


def smirk_cat():  # 😼 a sly cat: a glance to the side, the smirk grows, an ear twitches
    d = Drawing('1f63c').check(20)
    body = G('cat', G('el', d[0:1]), G('er', d[1:2]), G('el', d[2:3]), G('er', d[3:4]), G('el', d[4:5]), G('er', d[5:6]),
             d[6:14], G('eyes', d[14:18]), d[18:19], G('mouth', d[19:20]))
    css = (A('eyes', 64, 66, 'side 2.4s ease-in-out infinite') + A('mouth', 48, 90, 'smirk 2.4s ease-in-out infinite')
           + A('er', 92, 50, 'twitchr 2.4s ease-in-out infinite')
           + '@keyframes side{0%,20%,90%,100%{transform:translateX(0)}35%,75%{transform:translateX(3px)}}'
           + '@keyframes smirk{0%,25%,90%,100%{transform:scale(1) rotate(0)}40%,75%{transform:scale(1.06) rotate(-5deg)}}'
           + '@keyframes twitchr{0%,40%,60%,100%{transform:rotate(0)}45%{transform:rotate(10deg)}50%{transform:rotate(0)}55%{transform:rotate(6deg)}}')
    return 2.4, body, css


def kissing_cat():  # 😽 a kiss from the cat, the cheeks glow
    d = Drawing('1f63d').check(21)
    body = G('cat', d[0:14], G('eyes', d[14:16]), d[16:17], G('mouth', d[17:19]), G('blush', d[19:21]))
    css = (A('cat', 64, 120, 'bob 1s ease-in-out infinite') + A('eyes', 64, 67, 'squint 1s ease-in-out infinite')
           + A('mouth', 66, 92, 'kissy 1s ease-in-out infinite') + '.blush{animation:glow 1s ease-in-out infinite}' + KISSY)
    return 1, body, css


def weary_cat():  # 🙀 a scared cat: shaking, eyes wide, mouth open, the paws on the cheeks
    d = Drawing('1f640').check(47)
    body = (G('cat', d[0:14], G('el', d[14:18]), G('er', d[18:22]), d[22:23], G('mouth', d[23:25]))
            + G('pl', d[25:36]) + G('pr', d[36:47]))
    css = (A('cat', 64, 64, 'tremble .2s ease-in-out infinite') + A('el', 45, 61, 'fear .6s ease-in-out infinite')
           + A('er', 85, 61, 'fear .6s ease-in-out infinite') + A('mouth', 64, 98, 'gasp .6s ease-in-out infinite')
           + A('pl', 22, 110, 'hush .6s ease-in-out infinite') + A('pr', 106, 110, 'hush .6s ease-in-out -.3s infinite')
           + '@keyframes fear{0%,100%{transform:scale(1)}50%{transform:scale(1.1)}}'
           + '@keyframes hush{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}')
    return 1.2, body, css


def crying_cat():  # 😿 a sad cat: a tear rolls down, the mouth trembles
    d = Drawing('1f63f').check(25)
    body = G('cat', d[0:14], G('brows', d[14:16]), d[16:20], d[20:21], G('mouth', d[21:22])) + G('tear', d[22:25])
    css = (A('cat', 64, 116, 'sad 2s ease-in-out infinite') + A('brows', 64, 45, 'lift 1s ease-in-out infinite')
           + A('mouth', 64, 92, 'jitter .25s ease-in-out infinite') + A('tear', 40, 85, 'tearroll 2s ease-in infinite')
           + '@keyframes sad{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(1.5px) rotate(-1.5deg)}}'
           + '@keyframes tearroll{0%{transform:translate(2px,-12px) scale(.3);opacity:0}20%{opacity:1}'
           '50%{transform:translate(0,0) scale(1);opacity:1}85%{transform:translate(0,9px) scale(.9);opacity:1}100%{transform:translate(0,11px) scale(.9);opacity:0}}')
    return 2, body, css


def hear_no_evil():  # 🙉 la la la: the hands press on the ears, the head bobs, the mouth sings "oo"
    d = Drawing('1f649').check(44)
    body = G('head', d[0:17], G('eyes', d[17:21]), G('mouth', d[21:22])) + G('hl', d[22:33]) + G('hr', d[33:44])
    css = (A('head', 64, 116, 'tilt 1.2s ease-in-out infinite') + A('eyes', 64, 58, 'blink 2.4s infinite')
           + A('mouth', 64, 92, 'oo .6s ease-in-out infinite')
           + A('hl', 16, 75, 'pressl .6s ease-in-out infinite') + A('hr', 112, 75, 'pressr .6s ease-in-out infinite')
           + '@keyframes oo{0%,100%{transform:scale(1)}50%{transform:scale(1.15,1.2)}}'
           # the hands move toward the head, never out of the picture
           + '@keyframes pressl{0%,100%{transform:translateX(0)}50%{transform:translateX(2px)}}'
           + '@keyframes pressr{0%,100%{transform:translateX(0)}50%{transform:translateX(-2px)}}')
    return 2.4, body, css


def growing_heart():  # 💗 the heart inside grows and shrinks, the heart outside beats
    d = Drawing('1f497').check(7)
    body = G('heart', d[0:4], G('inner', d[4:6]), d[6:7])
    css = (A('heart', 64, 68, 'beat 1.2s ease-out infinite') + A('inner', 62, 70, 'grow 1.2s ease-in-out infinite')
           + '@keyframes grow{0%,100%{transform:scale(.8)}50%{transform:scale(1.12)}}')
    return 1.2, body, css


def beating_heart():  # 💓 thump-thump: the heart beats, the lines throb
    d = Drawing('1f493').check(8)
    body = G('heart', d[0:4]) + G('ll', d[4:6]) + G('lr', d[6:8])
    css = (A('heart', 65, 68, 'beat .8s ease-out infinite') + A('ll', 13, 64, 'thump .8s ease-out infinite')
           + A('lr', 115, 64, 'thump .8s ease-out infinite')
           + '@keyframes thump{0%,40%,100%{transform:scale(1);opacity:1}15%{transform:scale(.7);opacity:.35}}')
    return .8, body, css


def revolving_hearts():  # 💞 the two hearts beat one after the other
    d = Drawing('1f49e').check(10)
    body = d[0:2] + G('h1', d[2:6]) + G('h2', d[6:10])
    # each heart grows from its corner at the edge of the picture: it never goes past it
    css = (A('h1', 124, 8, 'beat 1.2s ease-out infinite') + A('h2', 13, 116, 'beat 1.2s ease-out -.6s infinite'))
    return 1.2, body, css


def heart_ribbon():  # 💝 the gift heart beats, the bow wiggles
    d = Drawing('1f49d').check(15)
    body = G('heart', d[0:8], G('bow', d[8:14]), d[14:15])
    css = (A('heart', 64, 66, 'beat5 1.2s ease-out infinite') + A('bow', 62, 25, 'bow .6s ease-in-out infinite')
           + '@keyframes beat5{0%,40%,100%{transform:scale(1)}10%{transform:scale(1.05)}20%{transform:scale(.98)}30%{transform:scale(1.03)}}'
           + '@keyframes bow{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}')
    return 1.2, body, css


def orange_heart():  # 🧡 beating
    d = Drawing('1f9e1').check(4)
    return 1.2, G('heart', d[0:4]), A('heart', 64, 70, 'beat 1.2s ease-out infinite')


def yellow_heart():  # 💛 hopping
    d = Drawing('1f49b').check(4)
    body = G('heart', d[0:4])
    css = (A('heart', 64, 120, 'hophop 1s ease-in-out infinite')
           + '@keyframes hophop{0%,100%{transform:translateY(0) scale(1,1)}15%{transform:translateY(0) scale(1.04,.95)}'
           '45%{transform:translateY(-5px) scale(.98,1.02)}70%{transform:translateY(0) scale(1.03,.97)}85%{transform:translateY(0) scale(1,1)}}')
    return 1, body, css


def blue_heart():  # 💙 floating
    d = Drawing('1f499').check(4)
    body = G('heart', d[0:4])
    css = (A('heart', 64, 66, 'floath 2s ease-in-out infinite')
           + '@keyframes floath{0%,100%{transform:translateY(2px) rotate(-3deg)}50%{transform:translateY(-3px) rotate(3deg)}}')
    return 2, body, css


def purple_heart():  # 💜 turning round
    d = Drawing('1f49c').check(4)
    body = G('heart', d[0:4])
    css = (A('heart', 62, 66, 'turnh 1.6s ease-in-out infinite')
           + '@keyframes turnh{0%,100%{transform:scaleX(1)}50%{transform:scaleX(-1)}}')
    return 1.6, body, css


def droplets():  # 💦 the drops wobble one after the other
    d = Drawing('1f4a6').check(9)
    body = G('d1', d[0:3]) + G('d2', d[3:6]) + G('d3', d[6:9])
    # each drop wobbles on its bottom: the last one is at the bottom of the picture
    css = (A('d1', 38, 85, 'drop .6s ease-in-out infinite') + A('d2', 87, 59, 'drop .6s ease-in-out -.2s infinite')
           + A('d3', 89, 127, 'drop .6s ease-in-out -.4s infinite')
           + '@keyframes drop{0%,100%{transform:scale(1,1)}50%{transform:scale(1.06,.93)}}')
    return 1.2, body, css


def dash():  # 💨 whoosh: the lines streak, the puff swells
    d = Drawing('1f4a8').check(21)
    body = G('s1', d[0:1]) + G('s2', d[1:2]) + G('s3', d[2:3]) + G('puff', d[3:21])
    css = (A('s1', 44, 55, 'streak .8s ease-out infinite') + A('s2', 42, 73, 'streak .8s ease-out -.27s infinite')
           + A('s3', 36, 91, 'streak .8s ease-out -.53s infinite') + A('puff', 75, 80, 'puffy .4s ease-in-out infinite')
           # the lines grow from their right end: to the left they are at the edge of the picture
           + '@keyframes streak{0%{transform:scaleX(.3);opacity:0}30%{opacity:1}60%,100%{transform:scaleX(1);opacity:1}}'
           + '@keyframes puffy{0%,100%{transform:scale(1)}50%{transform:scale(1.04)}}')
    return .8, body, css


def glowing_star():  # 🌟 the star glows, the halo pulses, the sparkles twinkle
    d = Drawing('1f31f').check(9)
    body = G('halo', d[0:2]) + G('star', d[2:5]) + G('k1', d[5:6]) + G('k2', d[6:7]) + G('k3', d[7:8]) + G('k4', d[8:9])
    css = (A('halo', 64, 66, 'halo 1.2s ease-in-out infinite') + A('star', 65, 66, 'pop5 1.2s ease-in-out infinite')
           + A('k1', 18, 22, 'twinkle 1.2s ease-in-out infinite') + A('k2', 110, 24, 'twinkle 1.2s ease-in-out -.3s infinite')
           + A('k3', 112, 106, 'twinkle 1.2s ease-in-out -.6s infinite') + A('k4', 16, 104, 'twinkle 1.2s ease-in-out -.9s infinite')
           + '@keyframes halo{0%,100%{transform:scale(.92);opacity:.6}50%{transform:scale(1.03);opacity:1}}'
           + '@keyframes pop5{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(1.05) rotate(6deg)}}'
           + '@keyframes twinkle{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(.55) rotate(25deg)}}')
    return 1.2, body, css


def confetti_ball():  # 🎊 the ball swings, the streamers sway, the confetti flutters
    d = Drawing('1f38a').check(18)
    conf = [G(f'c{i}', d[6 + i:7 + i]) for i in range(7)]
    body = G('streamers', d[0:6]) + [x for c in conf for x in c] + G('ball', d[13:18])
    centres = [(20, 80), (110, 84), (40, 104), (90, 110), (64, 96), (14, 108), (116, 112)]
    css = (A('streamers', 64, 63, 'streamers 1.2s ease-in-out infinite') + A('ball', 64, 60, 'swingball 1.2s ease-in-out infinite')
           + ''.join(A(f'c{i}', x, y, f'flutter .6s ease-in-out -{i * .1:.1f}s infinite') for i, (x, y) in enumerate(centres))
           + '@keyframes streamers{0%,100%{transform:skewX(-4deg)}50%{transform:skewX(4deg)}}'
           + '@keyframes swingball{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}'
           + '@keyframes flutter{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(2px) rotate(25deg)}}')
    return 1.2, body, css


def notes():  # 🎶 the notes bop to the beat
    d = Drawing('1f3b6').check(12)
    body = G('notes', d[0:12])
    css = (A('notes', 64, 112, 'bop 1.2s ease-in-out infinite')
           + '@keyframes bop{0%,100%{transform:rotate(-5deg) translateY(0)}25%,75%{transform:rotate(0) translateY(-3px)}50%{transform:rotate(5deg) translateY(0)}}')
    return 1.2, body, css


def light_bulb():  # 💡 an idea! the bulb lights up and glows
    d = Drawing('1f4a1').check(9)
    body = G('halo', d[0:1]) + G('bulb', d[1:5], d[8:9]) + d[5:8]
    # the shine (the last part) is drawn on the bulb: moved into its group, the drawing stays the same
    css = (A('halo', 64, 50, 'halo 1.2s ease-in-out infinite') + A('bulb', 64, 52, 'idea 1.2s ease-in-out infinite')
           + '@keyframes halo{0%,100%{transform:scale(.9);opacity:.4}50%{transform:scale(1.03);opacity:1}}'
           + '@keyframes idea{0%,100%{transform:scale(1)}50%{transform:scale(1.03)}}')
    return 1.2, body, css


def bell():  # 🔔 ding-dong: the bell rings, the clapper swings
    d = Drawing('1f514').check(8)
    body = G('bell', d[0:4], G('clapper', d[4:6]), d[6:8])
    css = (A('bell', 66, 12, 'ring 1.2s ease-in-out infinite') + A('clapper', 66, 100, 'clap 1.2s ease-in-out infinite')
           + '@keyframes ring{0%,60%,100%{transform:rotate(0)}10%{transform:rotate(5deg)}20%{transform:rotate(-5deg)}'
           '30%{transform:rotate(4deg)}40%{transform:rotate(-3deg)}50%{transform:rotate(1deg)}}'
           + '@keyframes clap{0%,60%,100%{transform:rotate(0)}10%{transform:rotate(-12deg)}20%{transform:rotate(12deg)}'
           '30%{transform:rotate(-8deg)}40%{transform:rotate(5deg)}50%{transform:rotate(-2deg)}}')
    return 1.2, body, css


def snowflake():  # ❄️ the snowflake turns slowly
    d = Drawing('2744').check(63)
    body = G('dark', d[0:31]) + G('light', d[31:63])
    # six arms: a turn of 60° brings them back where they were; each layer turns round its own centre
    css = (A('dark', 67, 67, 'turn60 3s linear infinite') + A('light', 64, 64, 'turn60 3s linear infinite')
           + '@keyframes turn60{to{transform:rotate(60deg)}}')
    return 3, body, css


def clover():  # 🍀 the leaves turn a little in the wind
    d = Drawing('1f340').check(14)
    body = d[0:1] + G('leaves', d[1:14])
    css = (A('leaves', 64, 64, 'breeze 2.4s ease-in-out infinite')
           + '@keyframes breeze{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}}')
    return 2.4, body, css


def crossed_fingers():  # 🤞 fingers crossed: the hand shakes hopefully
    d = Drawing('1f91e').check(8)
    body = G('hand', d[0:8])
    css = (A('hand', 66, 122, 'hope .6s ease-in-out infinite')
           + '@keyframes hope{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}')
    return 1.2, body, css


def rock_on():  # 🤘 rock on: the hand bangs to the beat
    d = Drawing('1f918').check(6)
    body = G('hand', d[0:6])
    css = (A('hand', 66, 122, 'rock .8s ease-in-out infinite')
           + '@keyframes rock{0%,50%,100%{transform:rotate(0) translateY(0)}25%{transform:rotate(-8deg) translateY(-2px)}75%{transform:rotate(8deg) translateY(-2px)}}')
    return .8, body, css


def call_me():  # 🤙 hang loose: the hand shakes
    d = Drawing('1f919').check(4)
    body = G('hand', d[0:4])
    css = (A('hand', 66, 90, 'shaka .4s ease-in-out infinite alternate')
           + '@keyframes shaka{0%{transform:rotate(-8deg)}100%{transform:rotate(8deg)}}')
    return .8, body, css


def fist_bump():  # 👊 pow: the fist punches forward, the lines flash
    d = Drawing('1f44a').check(11)
    body = G('fist', d[0:7]) + G('ra', d[7:8]) + G('rb', d[8:9]) + G('rc', d[9:10]) + G('rd', d[10:11])
    css = (A('fist', 66, 80, 'punch .8s ease-out infinite') + A('ra', 13, 35, 'flash .8s ease-out infinite')
           + A('rb', 44, 10, 'flash .8s ease-out infinite') + A('rc', 84, 10, 'flash .8s ease-out infinite')
           + A('rd', 115, 35, 'flash .8s ease-out infinite')
           + '@keyframes punch{0%,50%,100%{transform:scale(1)}15%{transform:scale(1.07)}30%{transform:scale(.97)}}'
           + '@keyframes flash{0%,50%,100%{transform:scale(.6);opacity:.2}15%{transform:scale(1);opacity:1}}')
    return .8, body, css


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
    # third round
    '1f606': laughing, '1f643': upside_down, '1f60a': blushing, '1f60f': smirk, '1f612': unamused, '1f614': pensive,
    '1f633': flushed, '1f92d': giggle, '1fae0': melting, '1f913': nerd, '1f974': woozy, '1f922': nauseated,
    '1f92e': vomiting, '1f927': sneezing, '1f911': money, '1f624': huffing, '1f971': yawning, '1f921': clown,
    '1f47d': alien, '1f916': robot, '1f440': eyes, '1f64c': raising_hands, '1f496': sparkling_heart, '1f388': balloon,
    # fourth round
    '1f604': smiley, '1f642': slight_smile, '1f60c': relieved, '1f61c': winking_tongue, '1f61d': squinting_tongue,
    '1f928': raised_eyebrow, '1f610': neutral, '1f62c': grimacing, '1f925': lying, '1f924': drooling, '1f637': mask,
    '1f912': fever, '1f920': cowboy, '1f62e': open_mouth, '1fae3': peeking, '1fae1': salute, '1f63b': heart_eyes_cat,
    '1f495': two_hearts, '1f4a5': collision, '2b50': star, '26a1': zap, '1f381': gift, '270c': victory, '1faf6': heart_hands,
    # fifth round
    '1f603': big_eyes_grin, '1f636': no_mouth, '1f635': dizzy, '1f615': confused, '1f632': astonished, '1f630': anxious,
    '1f629': weary, '1f972': smiling_tear, '1f910': zipper, '1f620': angry_face, '1f47f': angry_devil, '1f47e': invader,
    '1f639': cat_joy, '1f64a': speak_no_evil, '1f498': cupid, '1f4ab': dizzy_star, '1f4a4': zzz, '1f308': rainbow,
    '2600': sun, '1f3c6': trophy, '1f44c': ok_hand, '1f44e': thumbs_down, '1f680': rocket, '1f48b': kiss_mark,
    # sixth round
    '1f617': kissing, '1f61a': kissing_closed, '263a': smiling_relaxed, '1f611': expressionless, '1f62a': sleepy,
    '1f915': head_bandage, '1f641': frowning, '1f62f': hushed, '1f628': fearful, '1f625': sad_relieved, '1f616': confounded,
    '1f61e': disappointed, '1f613': downcast_sweat, '1f62b': tired, '1f9d0': monocle, '1f978': disguised,
    '1fae2': hand_over_mouth, '1fae8': shaking, '1fae5': dotted_face, '1f626': frowning_open, '1f63a': grinning_cat,
    '1f638': grinning_cat_eyes, '1f63c': smirk_cat, '1f63d': kissing_cat, '1f640': weary_cat, '1f63f': crying_cat,
    '1f649': hear_no_evil, '1f497': growing_heart, '1f493': beating_heart, '1f49e': revolving_hearts, '1f49d': heart_ribbon,
    '1f9e1': orange_heart, '1f49b': yellow_heart, '1f499': blue_heart, '1f49c': purple_heart, '1f4a6': droplets,
    '1f4a8': dash, '1f31f': glowing_star, '1f38a': confetti_ball, '1f3b6': notes, '1f4a1': light_bulb, '1f514': bell,
    '2744': snowflake, '1f340': clover, '1f91e': crossed_fingers, '1f918': rock_on, '1f919': call_me, '1f44a': fist_bump,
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
