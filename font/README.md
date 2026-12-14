# Fonts

All the emoji fonts are WOFF2: the same fonts as the TTF files of their projects, compressed (a third of the size: smaller packages,
which the add-on stores check faster). Converted with fontTools (`pip install fonttools brotli`):
`python3 -c "from fontTools.ttLib import TTFont; f = TTFont('X.ttf'); f.flavor = 'woff2'; f.save('X.woff2')"`.

| File | What | Version | Licence |
|---|---|---|---|
| `savemojis-color.woff2` | **SavEmojis Color**, an original emoji font made for the add-on (one of the styles to choose in the settings), every emoji drawn in 3D: COLRv1 + OpenType-SVG with the gradients of the drawings, plus a flat COLRv0 fallback for older engines; built in the [SavEmojis Color project](https://github.com/Sav22999/savemojis-color) | 2.0.2 (Emoji 18.0) | Font: [SIL Open Font License 1.1](https://openfontlicense.org) — see `OFL-savemojis-color.txt`; drawings: CC BY 4.0 |
| `twemoji.woff2` | Twemoji, the default style of the add-on: colour font (COLRv0) built from the SVG files of [jdecked/twemoji](https://github.com/jdecked/twemoji) by `tools/build-twemoji-font.py` | 17.0.3 (Emoji 17.0) | Graphics © Twitter, Inc. and other contributors, [CC-BY 4.0](https://creativecommons.org/licenses/by/4.0/) — see `LICENSE-twemoji-graphics.txt` |
| `notocoloremoji.woff2` | [Noto Color Emoji](https://github.com/googlefonts/noto-emoji) (COLRv1; its SVG fallback, 20 MB, is removed: Firefox and Thunderbird 115+ and Chrome draw COLRv1), from [google/fonts](https://github.com/google/fonts/tree/main/ofl/notocoloremoji) | 2.055 (Emoji 18.0) | [SIL Open Font License 1.1](https://openfontlicense.org) — see `OFL-noto-color-emoji.txt` |
| `openmojicolor.woff2`, `openmojiblack.woff2` | [OpenMoji](https://openmoji.org) | 17.0 (Emoji 17.0) | [CC-BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `opensans.ttf` | Open Sans | | SIL Open Font License 1.1 |

## Rebuilding Twemoji

```sh
git clone --depth 1 --filter=blob:none --sparse --branch v17.0.3 https://github.com/jdecked/twemoji.git /tmp/twemoji
(cd /tmp/twemoji && git sparse-checkout set --no-cone /assets/svg /LICENSE-GRAPHICS /package.json)
curl -o /tmp/emoji-test.txt https://unicode.org/Public/emoji/latest/emoji-test.txt
python3 tools/build-twemoji-font.py /tmp/twemoji /tmp/emoji-test.txt
```

COLRv0 is drawn by every engine the add-on runs in (Firefox and Thunderbird, Chrome and Edge) on every system.
