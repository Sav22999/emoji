/*
 * Emoji 4.0 — the emojis: loading the lists, skin tones and search.
 *
 * The lists are the files Crowdin translates: js/emojis.js (English) and js/languages/<code>/emojis.js. They assign
 * globals (titles_language[lang], emojis_language[lang][index]); only English and the chosen language are loaded.
 */

const TONE = '{{skin_tone}}';
export const TONES = ['', '\u{1F3FB}', '\u{1F3FC}', '\u{1F3FD}', '\u{1F3FE}', '\u{1F3FF}'];
// text-default emojis: with no skin tone they take U+FE0F where the tone would go (☝️, 🕵️‍♂️…)
const TEXT_DEFAULT = new Set(['☝', '⛹', '✌', '✍', '\u{1F3CB}', '\u{1F3CC}', '\u{1F574}', '\u{1F575}', '\u{1F590}']);

/** Section index in the files → id. 0 is the search results, 1 the most used. */
export const SECTIONS = {2: 'smileys', 3: 'people', 4: 'animals', 5: 'symbols', 6: 'food', 7: 'flags', 8: 'sports',
    9: 'travel', 10: 'tech', 11: 'clothes', 12: 'hands', 13: 'other'};

/** Folder of each language of the emoji names (the code used by the settings → the folder of Crowdin). */
export const LANGUAGE_FOLDERS = {
    it: 'it-IT', de: 'de-DE', 'de-CH': 'de-CH', fr: 'fr-FR', ar: 'ar-SA', cs: 'cs-CZ', da: 'da-DK', el: 'el-GR',
    es: 'es-ES', fa: 'fa-IR', fi: 'fi-FI', ja: 'ja-JP', ko: 'ko-KR', nl: 'nl-NL', no: 'no-NO', pl: 'pl-PL',
    pt: 'pt-PT', ro: 'ro-RO', ru: 'ru-RU', 'sv-SE': 'sv-SE', sv: 'sv-SE', uk: 'uk-UA', 'zh-CN': 'zh-CN', 'zh-TW': 'zh-TW',
    af: 'af-ZA', ca: 'ca-ES', he: 'he-IL', hr: 'hr-HR', hu: 'hu-HU', ia: 'ia', sr: 'sr-SP', tr: 'tr-TR', vi: 'vi-VN',
};

/** The emoji written by a template, with a skin tone or without. */
export function render(template, tone = '') {
    const parts = template.split(TONE);
    let out = '';
    parts.forEach((part, i) => {
        out += part;
        if (i < parts.length - 1) {
            const before = Array.from(part).pop() || '';
            out += tone || (TEXT_DEFAULT.has(before) ? '️' : '');
        }
    });
    return out;
}

export const hasTones = (template) => template.includes(TONE);

function loadScript(src) {
    return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = src;
        script.onload = () => {
            script.remove();
            resolve();
        };
        script.onerror = () => {
            script.remove();
            reject(new Error('cannot load ' + src));
        };
        document.head.appendChild(script);
    });
}

/**
 * Loads English and, if different, one more language. Returns
 * {lang, titles: {index: title}, sections: [{index, id, icon, title, entries: [entry]}], byEmoji: Map}
 * where an entry is {template, emoji, tones, names: [localised…, English…], name, lower, section}.
 */
export async function loadEmojis(language) {
    window.titles_language = window.titles_language || {};
    window.emojis_language = window.emojis_language || {};
    await loadScript('js/emojis.js');
    let lang = 'en';
    const folder = LANGUAGE_FOLDERS[language];
    if (language && language !== 'en' && folder) {
        try {
            await loadScript(`js/languages/${folder}/emojis.js`);
            lang = window.lang || language;
        } catch (error) {
            lang = 'en';
        }
    }
    const english = window.emojis_language.en;
    const local = window.emojis_language[lang] || english;
    const englishTitles = window.titles_language.en || {};
    const localTitles = window.titles_language[lang] || englishTitles;
    const icons = Object.keys(englishTitles);
    const titleList = Object.values(localTitles);

    const sections = [];
    const byEmoji = new Map();
    Object.entries(SECTIONS).forEach(([index, id]) => {
        const englishSection = english[index] || {};
        const localSection = local[index] || {};
        const entries = Object.keys(englishSection).map((template) => {
            const localNames = localSection[template] || [];
            const englishNames = englishSection[template] || [];
            // the localised names first (the tooltip), English after them (search works in English too)
            const names = [...new Set([...localNames, ...englishNames])];
            const entry = {
                template,
                emoji: render(template),
                tones: hasTones(template),
                names,
                name: names[0] || '',
                lower: names.map((n) => n.toLowerCase()),
                section: id,
            };
            byEmoji.set(key(entry.emoji), entry);
            return entry;
        });
        sections.push({index: Number(index), id, icon: icons[index] || '', title: titleList[index] || id, entries});
    });
    return {
        lang,
        resultsTitle: titleList[0] || 'Results',
        recentTitle: titleList[1] || 'Most used emojis',
        resultsIcon: icons[0] || '🔍',
        recentIcon: icons[1] || '🕒',
        sections,
        byEmoji,
    };
}

/** Compares emojis without the variation selector and without skin tones (a most-used emoji in any tone finds its entry). */
export function key(emoji) {
    return Array.from(emoji).filter((c) => c !== '️' && !TONES.includes(c)).join('');
}

/**
 * Searches names and keywords, the best matches first: the name or a keyword is the query (also the filters :red:,
 * :woman:…) → one starts with it → a word inside one starts with it → it is inside one (3 letters at least) → the query
 * contains a whole keyword. Returns [{entry, matched}], or null when the query is shorter than 2 letters.
 * "saverio" and "sav22999" keep their easter egg.
 */
export function search(data, value) {
    const query = String(value).toLowerCase().replace('’', "'").replace('“', '"').replace('”', '"').trim().replace(/\s+/g, ' ');
    if (query.replace(/\s/g, '').length < 2) return null;
    if (query === 'saverio' || query === 'sav22999') {
        return ['🔸', '🇸', '🇦', '🇻', '🇪', '🇷', '🇮', '🇴', '🔹'].map((e) => data.byEmoji.get(key(e))).filter(Boolean).map((entry) => ({entry, matched: ''}));
    }
    const words = new Set(query.split(/[\s,]+/).filter((word) => word.length >= 3));
    const scored = [];
    let order = 0;
    for (const section of data.sections) {
        for (const entry of section.entries) {
            let best = 0;
            let matched = '';
            entry.lower.forEach((name, i) => {
                let score = 0;
                if (name === query) score = i === 0 ? 110 : 100;
                else if (name.startsWith(query)) score = i === 0 ? 85 : 80;
                else if ((' ' + name).replace(/[-_:()]/g, ' ').includes(' ' + query)) score = 60;
                else if (query.length >= 3 && name.includes(query)) score = 40;
                else if (name.length >= 3 && words.has(name)) score = 20;
                if (score > best) {
                    best = score;
                    matched = entry.names[i];
                }
            });
            if (best) scored.push({entry, matched, best, order});
            order++;
        }
    }
    scored.sort((a, b) => b.best - a.best || a.order - b.order);
    return scored.map(({entry, matched}) => ({entry, matched}));
}
