#!/usr/bin/env python3
"""
Updates the emoji lists of the add-on: js/emojis.js (English, the source) and js/languages/<code>/emojis.js (Crowdin).

    python3 tools/update-emojis.py <emoji-test.txt> <cldr-json folder> [--max-version 17.0] [--write]

Without --write it only reports what it would change.

What it does, in every file, keeping the layout of each one:
  1. fixes sequences that are not valid emojis (a skin tone in the wrong place, a variation selector before the tone,
     tones on emojis that have none, a wrong code point) and names that were swapped;
  2. adds the emojis of Unicode up to --max-version that are missing, and the skin tones they can take (one tone for
     the whole emoji: mixed tones need a second picker);
  3. for every language, takes the names and keywords of Unicode CLDR (https://cldr.unicode.org, Unicode licence):
     a name still in English becomes the CLDR name, and the CLDR keywords are added to the ones already there.

Templates: {{skin_tone}} stands for the tone. With no tone the add-on writes U+FE0F there when the emoji before it is
text-default (☝ ⛹ ✌ ✍ 🏋 🏌 🕴 🕵 🖐), so the template never carries U+FE0F before {{skin_tone}}.

<cldr-json folder> is a copy of https://github.com/unicode-org/cldr-json with, for each language,
cldr-json/cldr-annotations-full/annotations/<locale>/ and cldr-json/cldr-annotations-derived-full/annotationsDerived/<locale>/.
"""

import argparse
import collections
import json
import os
import re
import sys

ROOT = os.path.normpath(os.path.join(os.path.dirname(__file__), '..'))
T = '{{skin_tone}}'
FE0F, ZWJ = '️', '‍'
TONES = ['\U0001F3FB', '\U0001F3FC', '\U0001F3FD', '\U0001F3FE', '\U0001F3FF']
TEXT_DEFAULT = {'☝', '⛹', '✌', '✍', '\U0001F3CB', '\U0001F3CC', '\U0001F574', '\U0001F575', '\U0001F590'}
MALE, FEMALE = '♂', '♀'

# add-on language folder -> CLDR locales (the first gives the names, all give keywords)
LOCALES = {
    'af-ZA': ['af'], 'ar-SA': ['ar'], 'ca-ES': ['ca'], 'cs-CZ': ['cs'], 'da-DK': ['da'], 'de-CH': ['de'], 'de-DE': ['de'],
    'el-GR': ['el'], 'es-ES': ['es'], 'fa-IR': ['fa'], 'fi-FI': ['fi'], 'fr-FR': ['fr'], 'he-IL': ['he'], 'hr-HR': ['hr'],
    'hu-HU': ['hu'], 'ia': ['ia'], 'it-IT': ['it'], 'ja-JP': ['ja'], 'ko-KR': ['ko'], 'nl-NL': ['nl'], 'no-NO': ['no'],
    'pl-PL': ['pl'], 'pt-PT': ['pt-PT', 'pt'], 'ro-RO': ['ro'], 'ru-RU': ['ru'], 'sr-SP': ['sr', 'sr-Latn'], 'sv-SE': ['sv'],
    'tr-TR': ['tr'], 'uk-UA': ['uk'], 'vi-VN': ['vi'], 'zh-CN': ['zh'], 'zh-TW': ['zh-Hant'], 'en': ['en'],
}

plain = lambda s: s.replace(FE0F, '')


def render(template, tone=''):
    """The emoji written by a template, as the add-on writes it."""
    out = []
    parts = template.split(T)
    for i, part in enumerate(parts):
        out.append(part)
        if i < len(parts) - 1:
            before = part[-1:] if part else ''
            out.append(tone if tone else (FE0F if before in TEXT_DEFAULT else ''))
    return ''.join(out)


# ---------------------------------------------------------------- the files of the add-on

class EmojiFile:
    """One emojis.js: the header, the titles of the sections and the sections (ordered emoji -> list of words)."""

    BLOCK = re.compile(r'(titles_language\[lang\]|emojis_language\[lang\]\[(\d+)\])\s*=\s*\{', re.S)

    def __init__(self, path):
        self.path = path
        self.text = open(path, encoding='utf-8').read()
        self.quote = "'" if re.search(r"^\s*'[^']+'\s*:", self.text, re.M) else '"'
        self.multiline = bool(re.search(r":\s*\[\s*\n", self.text))
        self.sections = collections.OrderedDict()
        self.comments = {}
        self.dropped = []
        self.titles = None
        first = None
        for m in self.BLOCK.finditer(self.text):
            body, end = self._object(m.end())
            if first is None:
                first = m.start()
            if m.group(2) is None:
                self.titles = body
                self.titles_span = (m.start(), end)
            else:
                index = int(m.group(2))
                self.sections[index] = body
                before = self.text[:m.start()].rstrip()
                c = re.search(r'/\*([^*]*)\*/$', before)
                if c:
                    self.comments[index] = c.group(1)
        self.header = self.text[:first]
        self.lang = re.search(r"lang\s*=\s*['\"]([^'\"]+)['\"]", self.text).group(1)

    def _object(self, i):
        """Reads '"key": "value" | [..]' pairs until the closing brace. Returns (OrderedDict, index after '};')."""
        out = collections.OrderedDict()
        s = self.text
        while True:
            while True:
                while s[i] in ' \t\r\n,':
                    i += 1
                if s.startswith('//', i):                     # a disabled entry: skipped (and reported)
                    end = s.index('\n', i)
                    self.dropped.append(s[i:end].strip())
                    i = end
                    continue
                if s.startswith('/*', i):
                    end = s.index('*/', i) + 2
                    self.dropped.append(s[i:end].strip())
                    i = end
                    continue
                break
            if s[i] == '}':
                j = s.index(';', i)
                return out, j + 1
            key, i = self._string(i)
            i = s.index(':', i) + 1
            while s[i] in ' \t\r\n':
                i += 1
            if s[i] == '[':
                i += 1
                items = []
                while True:
                    while s[i] in ' \t\r\n,':
                        i += 1
                    if s[i] == ']':
                        i += 1
                        break
                    item, i = self._string(i)
                    items.append(item)
                out[key] = items
            else:
                value, i = self._string(i)
                out[key] = value

    def _string(self, i):
        s = self.text
        q = s[i]
        if q not in '"\'':
            raise ValueError(f'{self.path}: expected a string at {i}: {s[i:i + 40]!r}')
        i += 1
        buf = []
        while s[i] != q:
            if s[i] == '\\':
                nxt = s[i + 1]
                buf.append({'n': '\n', 't': '\t'}.get(nxt, nxt))
                i += 2
                continue
            buf.append(s[i])
            i += 1
        return ''.join(buf), i + 1

    def q(self, value):
        q = self.quote
        return q + value.replace('\\', '\\\\').replace(q, '\\' + q) + q

    def write(self):
        gap = [] if self.multiline else ['']   # the English file has blank lines between the blocks, Crowdin's files do not
        lines = [self.header.rstrip('\n')] + gap
        if self.titles is not None:
            lines.append('titles_language[lang] = {')
            items = list(self.titles.items())
            for n, (k, v) in enumerate(items):
                lines.append(f'    {self.q(k)}: {self.q(v)}' + (',' if n < len(items) - 1 else ''))
            lines.append('};')
            lines += gap
        lines.append('emojis_language[lang] = [];')
        lines += gap
        for index, entries in self.sections.items():
            comment = self.comments.get(index)
            if comment is not None:
                lines.append(f'/*{comment}*/')
            if not entries:
                lines.append(f'emojis_language[lang][{index}] = {{}};')
                continue
            lines.append(f'emojis_language[lang][{index}] = {{')
            items = list(entries.items())
            for n, (k, words) in enumerate(items):
                comma = ',' if n < len(items) - 1 else ''
                if self.multiline:
                    lines.append(f'    {self.q(k)}: [')
                    for m, w in enumerate(words):
                        lines.append(f'        {self.q(w)}' + (',' if m < len(words) - 1 else ''))
                    lines.append('    ]' + comma)
                else:
                    lines.append(f'    {self.q(k)}: [' + ', '.join(self.q(w) for w in words) + ']' + comma)
            lines.append('};')
        text = '\n'.join(lines) + '\n'
        open(self.path, 'w', encoding='utf-8').write(text)

    # helpers
    def find(self, key):
        for index, entries in self.sections.items():
            if key in entries:
                return index
        return None

    def all_keys(self):
        return [k for entries in self.sections.values() for k in entries]

    def rename(self, old, new):
        index = self.find(old)
        if index is None:
            return False
        entries = self.sections[index]
        self.sections[index] = collections.OrderedDict((new if k == old else k, v) for k, v in entries.items())
        return True

    def insert_after(self, after, key, words, index_hint):
        index = self.find(after) if after else None
        if index is None:
            index = index_hint
        entries = self.sections[index]
        if after in entries:
            new = collections.OrderedDict()
            for k, v in entries.items():
                new[k] = v
                if k == after:
                    new[key] = words
            self.sections[index] = new
        else:
            entries[key] = words

    def remove(self, key):
        index = self.find(key)
        if index is not None:
            del self.sections[index][key]


# ---------------------------------------------------------------- Unicode and CLDR

def read_test(path):
    """emoji-test.txt -> ordered list of (fully-qualified emoji, version, name)."""
    out = []
    for line in open(path, encoding='utf-8'):
        m = re.match(r'^([0-9A-F ]+?)\s*;\s*fully-qualified\s*#\s*\S+\s+E(\d+\.\d+)\s+(.*)$', line)
        if m:
            out.append((''.join(chr(int(c, 16)) for c in m.group(1).split()), float(m.group(2)), m.group(3)))
    return out


def template_of(emoji):
    """A fully-qualified emoji as a template: its tone (if one tone only) becomes {{skin_tone}}. None for mixed tones."""
    tones = {c for c in emoji if c in TONES}
    if len(tones) > 1:
        return None
    if not tones:
        return emoji
    tone = tones.pop()
    t = emoji.replace(FE0F + tone, tone).replace(tone, T)
    return t


def read_cldr(folder, locale):
    out = {}
    for sub, key in (('cldr-annotations-full/annotations', 'annotations'), ('cldr-annotations-derived-full/annotationsDerived', 'annotationsDerived')):
        path = os.path.join(folder, 'cldr-json', sub, locale, 'annotations.json')
        if not os.path.isfile(path):
            continue
        data = json.load(open(path, encoding='utf-8'))[key]['annotations']
        for emoji, value in data.items():
            out.setdefault(plain(emoji), value)
    return out


def capitalise(text):
    return text[:1].upper() + text[1:] if text else text


def title_case(text):
    small = {'a', 'an', 'and', 'of', 'the', 'with', 'in', 'on', 'for', 'to', 'at', 'or', 'by'}
    words = text.split(' ')
    return ' '.join(w if (i and w.lower() in small) else w[:1].upper() + w[1:] for i, w in enumerate(words))


def is_code(word):
    return len(word) > 2 and word.startswith(':') and word.endswith(':')


# ---------------------------------------------------------------- the update

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('emoji_test')
    ap.add_argument('cldr')
    ap.add_argument('--max-version', type=float, default=17.0)
    ap.add_argument('--write', action='store_true')
    args = ap.parse_args()

    test = read_test(args.emoji_test)
    fully = {e for e, _, _ in test}
    by_plain = {plain(e): (e, v, n) for e, v, n in test}

    en = EmojiFile(os.path.join(ROOT, 'js', 'emojis.js'))
    files = {'en': en}
    for d in sorted(os.listdir(os.path.join(ROOT, 'js', 'languages'))):
        p = os.path.join(ROOT, 'js', 'languages', d, 'emojis.js')
        if os.path.isfile(p):
            files[d] = EmojiFile(p)
    report = collections.defaultdict(list)

    # 1. templates that are not valid: fix the key everywhere ---------------------------------------
    renames = {}
    for key in en.all_keys():
        fixed = key.replace(FE0F + T, T)                       # never a variation selector before the tone
        fixed = re.sub(ZWJ + T + r'([^' + ZWJ + r'])', T + ZWJ + r'\1', fixed) if ZWJ + T in fixed else fixed  # tone after the joiner
        fixed = fixed.replace(ZWJ + FE0F + ZWJ, ZWJ)           # a variation selector alone between two joiners
        if T in fixed and render(fixed, TONES[0]) not in fully:
            candidate = fixed.replace(T, '')                   # no skin tones for this emoji (⛷)
            if candidate not in fully and candidate + FE0F in fully:
                candidate += FE0F
            if candidate in fully:
                fixed = candidate
        if T not in fixed and fixed not in fully and fixed + FE0F in fully:
            fixed += FE0F                                      # a text-default symbol needs the variation selector (♠️)
        if fixed != key:
            renames[key] = fixed
    for wrong, right in [('\U0001FAC9', '\U0001FADF')]:       # "Splatter" was written with the wrong code point
        if wrong in en.all_keys():
            if right in en.all_keys():
                renames[wrong] = None
            else:
                renames[wrong] = right
    for line in en.dropped:
        report['disabled entries dropped (English)'].append(line)
    for old, new in renames.items():
        report['fixed'].append(f'{old} -> {new if new else "(removed, a duplicate)"}')

    # 2. names and filters swapped between two emojis --------------------------------------------------
    swaps = []
    keys = {k: None for k in en.all_keys()}
    for k in list(keys):
        k2 = renames.get(k, k)
        if not k2 or (MALE not in k2 and FEMALE not in k2):
            continue
        words = en.sections[en.find(k)][k]
        low = [w.lower() for w in words]
        says_woman = ':woman:' in low and ':man:' not in low
        says_man = ':man:' in low and ':woman:' not in low
        if (MALE in k2 and says_woman) or (FEMALE in k2 and says_man):
            other = k.replace(MALE, '\0').replace(FEMALE, MALE).replace('\0', FEMALE)
            if other in keys and (other, k) not in swaps:
                swaps.append((k, other))
    for a, b in swaps:
        report['swapped'].append(f'{a} <-> {b}')

    for lang, f in files.items():
        for a, b in swaps:
            ia, ib = f.find(a), f.find(b)
            if ia is not None and ib is not None:
                f.sections[ia][a], f.sections[ib][b] = f.sections[ib][b], f.sections[ia][a]
        for old, new in renames.items():
            if new is None:
                f.remove(old)
            elif new in f.all_keys():
                f.remove(old)
            else:
                f.rename(old, new)

    # 3. skin tones that an existing emoji can take, and the emojis that are missing --------------------
    have = {plain(render(k)) for k in en.all_keys()}
    have_templates = {plain(k) for k in en.all_keys()}
    untoned = {plain(render(k)): k for k in en.all_keys() if T not in k}
    upgrades, additions, skipped, added_by_base = {}, [], collections.Counter(), {}
    order = [e for e, _, _ in test]
    for e, version, name in test:
        if version > args.max_version:
            continue
        tpl = template_of(e)
        if tpl is None:
            skipped['mixed skin tones'] += 1
            continue
        if plain(tpl) in have_templates:
            continue
        base = render(tpl)
        if T in tpl and plain(base) in untoned and untoned[plain(base)] not in upgrades:
            old = untoned[plain(base)]
            upgrades[old] = tpl
            have_templates.add(plain(tpl))
            continue
        if T in tpl and plain(base) in added_by_base:          # a skin tone of an emoji added just now
            n = added_by_base[plain(base)]
            additions[n] = (tpl,) + additions[n][1:]
            have_templates.add(plain(tpl))
            continue
        if plain(base) in have:
            continue
        added_by_base[plain(base)] = len(additions)
        additions.append((tpl, e, version, name))
        have.add(plain(base))
        have_templates.add(plain(tpl))
    for old, new in upgrades.items():
        report['skin tones added'].append(f'{old} -> {new}')
        for f in files.values():
            if old in f.all_keys():
                f.rename(old, new)

    # 4. CLDR: names and keywords ------------------------------------------------------------------------
    cldr = {lang: [read_cldr(args.cldr, loc) for loc in LOCALES.get(lang, [])] for lang in files}

    def cldr_words(lang, emoji):
        name, words = None, []
        for data in cldr[lang]:
            a = data.get(plain(emoji))
            if not a:
                continue
            if name is None and a.get('tts'):
                name = a['tts'][0]
            words += a.get('default', [])
        return name, words

    en_entries = {k: en.sections[en.find(k)][k] for k in en.all_keys()}

    # new emojis: English first, placed after the emoji that comes before them in Unicode's order
    pos = {plain(e): i for i, e in enumerate(order)}
    for tpl, e, version, name in additions:
        i = pos[plain(e)]
        after = None
        while i > 0 and after is None:
            i -= 1
            cand = plain(order[i])
            after = next((k for k in en.all_keys() if plain(render(k)) == cand or plain(k) == plain(template_of(order[i]) or '')), None)
        hint = list(en.sections)[1]
        cldr_name, cldr_kw = cldr_words('en', render(tpl))
        nice = title_case(cldr_name or name)
        code = ':' + re.sub(r'[^a-z0-9]+', '_', (cldr_name or name).lower()).strip('_') + ':'
        words = [nice, code]
        if MALE in tpl or '\U0001F468' in tpl:
            words.append(':man:')
        if FEMALE in tpl or '\U0001F469' in tpl:
            words.append(':woman:')
        en.insert_after(after, tpl, words, hint)
        en_entries[tpl] = words
        report['added'].append(f'{render(tpl)} {nice} (Emoji {version}) after {render(after) if after else "?"}')

    stats = collections.Counter()
    for lang, f in files.items():
        keys = f.all_keys()
        # entries this language does not have yet, in the place they have in English
        for index, entries in en.sections.items():
            prev = None
            for k in entries:
                if k not in f.all_keys():
                    words = [w for w in en_entries[k]]
                    f.insert_after(prev, k, words, index if index in f.sections else list(f.sections)[0])
                    stats[lang + ' new'] += 1
                prev = k
        # entries that English no longer has
        for k in list(f.all_keys()):
            if k not in en_entries:
                f.remove(k)
                stats[lang + ' removed'] += 1
        # names and keywords
        for index, entries in f.sections.items():
            for k, words in entries.items():
                emoji = render(k)
                cname, ckw = cldr_words(lang, emoji)
                if not words:
                    words = list(en_entries.get(k, []))
                english = en_entries.get(k, [''])[0]
                if lang != 'en' and cname and words and words[0].strip().lower() == english.strip().lower():
                    words[0] = capitalise(cname)
                    stats[lang + ' names'] += 1
                seen = {w.lower() for w in words}
                for w in ckw:
                    if w.lower() not in seen:
                        words.append(w)
                        seen.add(w.lower())
                        stats[lang + ' keywords'] += 1
                # same word twice in one emoji
                out, low = [], set()
                for w in words:
                    if w.lower() not in low:
                        out.append(w)
                        low.add(w.lower())
                entries[k] = out

    # ---------------------------------------------------------------- report and checks
    for title in ('disabled entries dropped (English)', 'fixed', 'swapped', 'skin tones added', 'added'):
        items = report[title]
        print(f'\n{title}: {len(items)}')
        for x in items[:60]:
            print('  ', x)
    print('\nnot added:', dict(skipped), f'(and everything after Emoji {args.max_version})')
    print('\nper language (new entries / removed / names from CLDR / keywords added):')
    for lang in files:
        print(f'   {lang:6} {stats[lang + " new"]:4} {stats[lang + " removed"]:3} {stats[lang + " names"]:5} {stats[lang + " keywords"]:6}')
    bad = []
    for k in en.all_keys():
        for tone in [''] + (TONES if T in k else []):
            r = render(k, tone)
            if r not in fully and not ('\U0001F1E6' <= r <= '\U0001F1FF' and len(r) == 1):
                bad.append(r)
    print(f'\nEnglish entries that are still not exact emojis: {len(bad)}', ' '.join(bad[:30]))
    print('English entries:', len(en.all_keys()), '| with skin tones:', sum(1 for k in en.all_keys() if T in k))

    if args.write:
        for f in files.values():
            f.write()
        print('\nwritten:', len(files), 'files')


if __name__ == '__main__':
    main()
