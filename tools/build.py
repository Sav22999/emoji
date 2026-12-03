#!/usr/bin/env python3
"""
Builds the packages of the add-on from this one source tree.

    python3 tools/build.py [firefox] [chrome] [edge] [opera] [thunderbird]     (all of them when none is given)

Each package is the shared files plus platform/<browser>/manifest.json, zipped in dist/emoji-<version>-<browser>.zip.
The version comes from platform/firefox/manifest.json and is written into the other manifests, so it is set in one place.

For development, `python3 tools/build.py --unpacked chrome` writes dist/chrome/ instead of a zip: load that folder in
chrome://extensions (Load unpacked), in Firefox about:debugging (Load Temporary Add-on → its manifest.json) or in
Thunderbird's Debug Add-ons page.
"""

import argparse
import re
import json
import os
import shutil
import sys
import zipfile

ROOT = os.path.normpath(os.path.join(os.path.dirname(__file__), '..'))
TARGETS = ('firefox', 'chrome', 'edge', 'opera', 'thunderbird')
# Edge and Opera take the Chromium package as it is: same manifest (platform/chrome), own file name for each store
MANIFEST_OF = {'edge': 'chrome', 'opera': 'chrome'}
# the store of each package: its review link and its name in the exported settings (js/core/store-build.js)
STORE_OF = {'firefox': 'MFA', 'thunderbird': 'MTA', 'chrome': 'CWS', 'edge': 'MEA', 'opera': 'OA'}
STORE_FILE = 'js/core/store-build.js'

# what goes into every package (paths relative to the root)
SHARED = ['popup.html', 'css', 'js', 'font', 'img', '_locales']
# never packaged
SKIP_NAMES = {'.DS_Store', 'Thumbs.db', 'README.md'}
SKIP_DIRS = {'stickers', 'size', 'source'}   # source: the drawings tools/build-icons.py makes the icons from
SKIP_FILES = {
    # store pictures and sources that the popup does not use
    'img/firefoxAddons.png', 'img/chromeAddons.png', 'img/microsoftAddons.png', 'img/paypal.svg',
    # pictures of the 3.x interface (4.0 draws its icons in popup.html)
    'img/arrow-select.png', 'img/arrow-select-light.png', 'img/arrow-select.svg', 'img/close-dark.png', 'img/close-light.png',
    'img/close.svg', 'img/delete-dark.png', 'img/delete-light.png', 'img/delete.svg', 'img/edit-dark.png', 'img/edit-light.png',
    'img/edit.svg', 'img/emoji-icon.svg', 'img/search-icon.png', 'img/search-icon.svg', 'img/settings-dark.png',
    'img/settings-light.png', 'img/settings.svg', 'img/icon-dark.svg', 'img/icon-light.svg', 'font/opensans.ttf',
}


# copies that macOS/iCloud makes when a file is rewritten quickly ("icon 2.png"): never packaged
DUPLICATE = re.compile(r' \d+(\.[^.]+)?$')


def files_of(target):
    out = []
    for entry in SHARED:
        path = os.path.join(ROOT, entry)
        if os.path.isfile(path):
            out.append(entry)
            continue
        for folder, dirs, names in os.walk(path):
            dirs[:] = [d for d in dirs if d not in SKIP_DIRS and not d.startswith('.')]
            for name in names:
                rel = os.path.relpath(os.path.join(folder, name), ROOT).replace(os.sep, '/')
                if name in SKIP_NAMES or name.startswith('.') or rel in SKIP_FILES or DUPLICATE.search(name):
                    continue
                if rel.startswith('js/platform/') and not rel.startswith(f'js/platform/{MANIFEST_OF.get(target, target)}'):
                    continue
                out.append(rel)
    return sorted(out)


def store_file(target):
    return f"/* Written by tools/build.py: the store of this package. */\nexport const BUILD_STORE = '{STORE_OF[target]}';\n"


def manifest_of(target, version):
    data = json.load(open(os.path.join(ROOT, 'platform', MANIFEST_OF.get(target, target), 'manifest.json'), encoding='utf-8'))
    data['version'] = version
    return data


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('targets', nargs='*', help='firefox, chrome, edge, opera, thunderbird (default: all)')
    ap.add_argument('--unpacked', action='store_true', help='write dist/<browser>/ folders instead of zip files')
    args = ap.parse_args()
    targets = args.targets or list(TARGETS)
    for t in targets:
        if t not in TARGETS:
            sys.exit(f'unknown target {t!r}: choose among {", ".join(TARGETS)}')

    version = json.load(open(os.path.join(ROOT, 'platform', 'firefox', 'manifest.json'), encoding='utf-8'))['version']
    dist = os.path.join(ROOT, 'dist')
    os.makedirs(dist, exist_ok=True)
    for target in targets:
        manifest = json.dumps(manifest_of(target, version), indent=2, ensure_ascii=False) + '\n'
        files = files_of(target)
        if args.unpacked:
            out = os.path.join(dist, target)
            shutil.rmtree(out, ignore_errors=True)
            for rel in files:
                os.makedirs(os.path.dirname(os.path.join(out, rel)) or out, exist_ok=True)
                shutil.copy2(os.path.join(ROOT, rel), os.path.join(out, rel))
            open(os.path.join(out, STORE_FILE), 'w', encoding='utf-8').write(store_file(target))
            open(os.path.join(out, 'manifest.json'), 'w', encoding='utf-8').write(manifest)
            print(f'{target}: {len(files) + 1} files -> dist/{target}/')
            continue
        out = os.path.join(dist, f'emoji-{version}-{target}.zip')
        with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
            z.writestr('manifest.json', manifest)
            for rel in files:
                if rel == STORE_FILE:
                    z.writestr(rel, store_file(target))
                else:
                    z.write(os.path.join(ROOT, rel), rel)
        print(f'{target}: {len(files) + 1} files, {os.path.getsize(out) // 1024} KB -> dist/{os.path.basename(out)}')


if __name__ == '__main__':
    main()
