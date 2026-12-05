# SavEmojis Color

An open-source colour emoji font: soft shapes, a glass shine and a darker rim that gives volume — the look of
[SavComponents](https://www.savcomponents.com) Glass, in the family of flat emoji sets, drawn from scratch.
Made for the Emoji add-on and [emojiaddon.com](https://www.emojiaddon.com).

**Version 1.3.2 — complete: every emoji of Unicode (Emoji) 18.0**, 3,972 drawings: all the fully-qualified emojis of
`data/emoji-test.txt` with every skin tone and combination, plus the components (skin tones, hair).

## Files

| Path | What |
|---|---|
| `svg/<code points>.svg` | The drawings, 128 × 128, named by their code points without `fe0f` (`1f44d-1f3fd.svg`, `23-20e3.svg`) |
| `fonts/SavEmojisColor.ttf` | TrueType outlines — install it on Windows, macOS, Linux, Android |
| `fonts/SavEmojisColor.otf` | The same with CFF outlines, for programs that prefer OpenType-CFF |
| `fonts/SavEmojisColor.woff` (`.woff2`) | For websites |
| `preview/index.html` | Every emoji written with the font, by group (switch TTF / OTF / WOFF / SVG, change the size) |
| `tools/kit.py` | The shared palette and shapes; `STYLE.md` is the style guide |
| `tools/sets/<set>.py` | The drawings, one set per group of Unicode: smileys, hands, people, animals, food (and activities), travel, objects, symbols, flags |
| `tools/draw.py` | Writes `svg/` from the sets, tells what is missing, draws review sheets |
| `tools/build-font.py` | Builds the fonts from `svg/` |
| `tools/preview.py` | Writes `preview/index.html` |
| `animated/svg/`, `animated/webp/`, `animated/gif/` | **SavEmojis Color Animated**: 168 emojis that move (see below) |
| `tools/animate.py` | Writes `animated/` from `svg/` |
| `data/emoji-test.txt` | Unicode's list of emojis (Unicode License v3): the coverage and every way of writing an emoji |

```sh
python3 savemojis/tools/draw.py                       # every set -> svg/ (+ coverage)
python3 savemojis/tools/draw.py --set animals --sheet # one set, with a review sheet in preview/sheets/
python3 savemojis/tools/build-font.py --version 1.0   # fonts/ (pip install fonttools; brotli for WOFF2)
python3 savemojis/tools/preview.py
python3 savemojis/tools/animate.py --export           # animated/ (needs Chrome, img2webp and ffmpeg)
```

When Unicode adds emojis: replace `data/emoji-test.txt`, run `draw.py --set <name> --missing` for each set, draw what is
listed, build again.

## Where it works

Every font file carries three colour formats, and each system or browser draws at least one of them:

| Format | Read by | Emojis |
|---|---|---|
| **COLRv0** | Chrome, Edge, Opera and every Chromium browser, Firefox, Windows 8.1+, Android, Linux | 3,830 |
| **COLRv1** | Chrome, Edge and Chromium browsers, Firefox 107+, Windows 11, Android 12+, recent Linux | the other 168 (skin-tone variants) |
| **OpenType-SVG** | Safari and the apps of macOS and iOS, Firefox, Adobe apps | all 3,972 |

COLRv0 can hold at most 65,535 colour layers in a whole font: the emojis without a skin tone come first, the last 168
skin-tone variants use COLRv1 (programs that know only COLRv0 draw their silhouette in one colour). The drawings are
flat colours with transparency, so all three formats look the same.

On a website:

```css
@font-face {
    font-family: 'SavEmojis Color';
    src: url('SavEmojisColor.woff2') format('woff2'), url('SavEmojisColor.woff') format('woff'),
         url('SavEmojisColor.ttf') format('truetype');
}
.emoji { font-family: 'SavEmojis Color', 'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif; }
```

## SavEmojis Color Animated

168 of the most used emojis, moving in a short loop: 😀 😃 😁 😄 😆 😂 🤣 😅 🙂 😊 ☺️ 😇 🙃 😉 😌 😋 🥲 😍 🥰 😘 😗 😚 😛 😜 😝 🤪
🤑 🤗 🤭 🫢 🫣 🤫 🤔 🫡 🤐 🤨 😐 😑 😶 🫥 😏 😒 🙄 😬 🫨 🤥 😔 😪 🤤 😴 😷 🤒
🤕 🫠 🤓 🧐 🥸 🤠 😎 🤩 🥳 😕 🙁 🥺 🥹 😢 😭 😮 😯 😲 😳 😦 😨 😱 😰 😥 😓 😖
😞 😩 😫 😤 😠 😡 🤬 🤯 🥵 🥶 🥴 😵 🤢 🤮 🤧 🥱 😈 👿 💀 🤡 👻 👽 👾 🤖 💩 😺
😸 😹 😻 😼 😽 🙀 😿 🙈 🙉 🙊 👀 ❤️ 🧡 💛 💙 💜 💔 💕 💞 💓 💗 💖 💘 💝 💋 💯
💥 💫 💦 💨 💤 ✨ ⭐ 🌟 ⚡ ☀️ 🌈 ❄️ 🔥 🍀 🎉 🎊 🎈 🎁 🎂 🏆 🎶 💡 🔔 🚀 👍 👎
👌 🤞 🤘 🤙 👊 👋 👏 🙌 🙏 ✌️ 🫶 💪.
They are the drawings of `svg/`, not drawn again: `tools/animate.py` splits each one into its parts (head, eyes,
mouth, tears, tongue, hands…) and moves them with CSS animations, so the animated emoji always matches the still one.

| Path | What |
|---|---|
| `animated/svg/<code points>.svg` | Animated SVG (CSS `@keyframes`, a few KB each): for websites, `<img src="…">` is enough. With "reduce motion" turned on in the system they stay still |
| `animated/webp/<code points>.webp` | Animated WebP, 256 × 256, transparent: for chats and stickers |
| `animated/gif/<code points>.gif` | Animated GIF, 160 × 160, transparent (hard edges on dark backgrounds: prefer WebP) |

A font cannot move: copying an emoji still copies the character, drawn by the still font. The animated files are
pictures, to put in a page or send as images. Same licence as the drawings (CC BY 4.0).

## Licence

- Fonts: [SIL Open Font License 1.1](OFL.txt) — free to use, embed, share and modify; the fonts cannot be sold on their own.
- Drawings (`svg/`, `animated/`): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) — credit "SavEmojis by Saverio Morelli".
- Tools: MPL 2.0, like the add-on. `data/emoji-test.txt`: © Unicode, Inc., Unicode License v3.

The drawings are original: every emoji was drawn from its meaning, not traced from or based on Twemoji, Noto, Apple,
OpenMoji, Fluent or any other set. National flags follow their official designs (simplified emblems).
