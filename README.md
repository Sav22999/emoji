<h1 align="center">
    <br>
    <img width="70" src="img/icon-dark-128.png" alt="Emoji icon" />
    <br>
    Emoji
    <br>
</h1>

[<img src="./banners/banner.png" width="100%" alt="Image: Emoji add-on banner"/>](https://emojiaddon.com)

Official website: https://emojiaddon.com.

Official repo of https://addons.mozilla.org/firefox/addon/emoji-sav/.

[![GitHub release](https://img.shields.io/github/release/Sav22999/emoji.svg)](https://github.com/Sav22999/emoji/releases/) [![GitHub license](https://img.shields.io/github/license/Sav22999/emoji.svg)](https://github.com/Sav22999/emoji/blob/master/LICENSE) ![Maintenance](https://img.shields.io/badge/Maintained%3F-yes-green.svg) [![Github all releases](https://img.shields.io/github/downloads/Sav22999/emoji/total.svg)](https://GitHub.com/Sav22999/emoji/releases/)

[<img src="img/firefoxAddons.png" height="50px">](https://addons.mozilla.org/firefox/addon/emoji-sav/) [<img src="img/chromeAddons.png" height="50px">](https://chrome.google.com/webstore/detail/emoji/kjepehkgbooeigeflhiogplnckadlife) [<img src="img/microsoftAddons.png" height="50px">](https://microsoftedge.microsoft.com/addons/detail/emoji/ejcgfbaipbelddlbokgcfajefbnnagfm)

To support me, you can do a donation :smile: with **PayPal** or **LiberaPay**:

<a href="https://liberapay.com/Sav22999/donate"><img alt="Donate using Liberapay" src="https://liberapay.com/assets/widgets/donate.svg"></a> [<img src="img/paypal.svg" width="160px"></img>](https://paypal.me/saveriomorelli)

## Description

This extension permits you to copy an emoji in the clipboard. There are many emojis, more than **1900**!

Emojis are divided in some sections, to help you find the correct emoji quickly (in order):

- Smileys
- People
- Animals
- Symbols
- Foods and drinks
- Flags
- Sports and everything related to them
- Travel and places
- Technologies and office
- Clothes and accessories
- Hands and parts of body
- Other (“not categorised”)

## Features

- Search-box: so you find easily emoji by keywords, by colours (```:red:```, ```:purple:```, ```:pink:```, ```:transparent:```, ```:yellow:```, ```:gold:```, ```:orange:```, ```:black:```, ```:white:```, ```:green:```, ```:blue:``` and ```:grey:``` / ```:gray:```) or by gender (```:man:```, ```:woman:```, ```:person:```)
- Most used emojis: in the first tab you can find the emoji you use more
- Clear, modern and customisable UI
- Simplicity: with a single click you can copy an emoji
- Shortcut: open the add-on with `Ctrl`/`Cmd`+`Alt`+`A` (you can customise this in Settings)
- Tooltip: every emoji has the tooltip, so you can learn what's the name of an emoji
- Skin-tone of emojis
- Inserting directly on the website (not only copy it): enable this in Settings

## Build (Emoji 4.0)

One source tree builds every package: the shared files (`popup.html`, `css/`, `js/`, `font/`, `img/`) plus the manifest of
each platform in `platform/<browser>/manifest.json` (Firefox and Thunderbird: Manifest V2; Chrome, Edge and Opera:
Manifest V3). The root `manifest.json` is the Firefox one, so the folder can be loaded as it is while developing.

```sh
python3 tools/build.py                    # dist/emoji-<version>-{firefox,chrome,edge,opera,thunderbird}.zip
python3 tools/build.py --unpacked chrome  # dist/chrome/, to load with "Load unpacked"
```

The version is set once, in `platform/firefox/manifest.json`.

| Folder / file | What |
|---|---|
| `js/popup.js` | the pop-up |
| `js/core/` | emojis and search (`emoji-data.js`), settings and storage (`settings.js`, same keys as 3.x), interface strings (`strings.js`), what differs between browsers (`platform.js`) |
| `js/background.js` | the icon chosen in the settings (background page or service worker) |
| `js/emoji-insert.js` | inserts the emoji into the focused field ("Also insert directly the emoji") |
| `js/emojis.js`, `js/languages/` | emoji names and keywords (English is the source, the languages come from Crowdin) |
| `tools/update-emojis.py` | adds new emojis and Unicode CLDR names and keywords to every language |
| `tools/build-icons.py` | the icons (toolbar, store, the ones to choose in the settings, stickers) from the SavEmojis Color drawings in `img/source/` |
| `tools/screenshots/shots.py` | screenshots (1280 × 800) and banners made from the real pop-up, into `dist/screenshots/` (the screenshots are kept in `screenshots/<version>/`, the banners in `banners/`) |
| `tools/build-twemoji-font.py` | builds `font/twemoji.ttf` from the Twemoji SVG files (see `font/README.md`) |

## How to contribute

You can open an `Issue` and there you must describe the feedback, the bug or the new feature you want.

Also, you can translate the extension (and the emojis description as well) on [Crowdin](https://crowdin.com/project/emoji-sav) easily and freely.

## Screenshots

See folder <code>screenshots</code> to see screenshots also of the older versions.

<img src="screenshots/4.0.0.4/1.png" width="400px" alt="Emoji 4.0.0.4: search and the smileys"></img> <img src="screenshots/4.0.0.4/2.png" width="400px" alt="Emoji 4.0.0.4 with the dark theme"></img> <img src="screenshots/4.0.0.4/3.png" width="400px" alt="Emoji 4.0.0.4: choosing a skin tone"></img> <img src="screenshots/4.0.0.4/4.png" width="400px" alt="Emoji 4.0.0.4: the settings"></img>

## Name and logo

The code is under the Mozilla Public License 2.0, which gives no rights to the name and logo of Emoji. How you can use
them, and the files to download, are at https://www.emojiaddon.com/logos/. A modified version you publish needs a name
and a logo of its own. The emojis themselves (SavEmojis Color) keep their own licences.

## License
[![FOSSA Status](https://app.fossa.io/api/projects/git%2Bgithub.com%2FSav22999%2Femoji.svg?type=large)](https://app.fossa.io/projects/git%2Bgithub.com%2FSav22999%2Femoji?ref=badge_large)
