/*
 * Emoji 4.0 — the words of the interface. They are the files Crowdin translates (js/strings.js and
 * js/languages/<code>/strings.js): only English and the chosen language are loaded. A word that a language does not
 * have yet comes in English; one that English does not have yet comes from NEW below (add it to js/strings.js too).
 */

import {LANGUAGE_FOLDERS} from './emoji-data.js';

const NEW = {
    'select-savemojis-emoji': 'SavEmojis Color (Recommended)',
    'button-system': 'System',
    'button-clear-most-used': 'Clear the most used emojis',
    'label-skin-tone-hint': 'Right-click an emoji with the dot to choose its skin tone',
    'label-release-notes': "What's new",
    'label-insert-not-here': 'Here the emoji is only copied: open the pop-up from a page (or from a message you are writing) to insert it',
    'label-insert-failed': 'Copied: no text field was selected in the page',
    'label-data': 'Your data',
    'label-support': 'Support Emoji',
    'button-website': 'Website',
    'button-review': 'Review',
    'button-sure': 'Are you sure?',
    'label-shortcut-not-available': 'Change it from the page of the extensions of your browser',
    'label-open-in-sidebar': 'Open Emoji in the sidebar',
    'label-open-in-sidebar-hint': 'The toolbar button and the keyboard shortcut open it in the sidebar, which stays open while you browse, instead of the pop-up',
};

function loadScript(src) {
    return new Promise((resolve) => {
        const script = document.createElement('script');
        script.src = src;
        script.onload = script.onerror = () => {
            script.remove();
            resolve();
        };
        document.head.appendChild(script);
    });
}

let lang = 'en';

export async function loadStrings(language) {
    window.settings_strings = window.settings_strings || {};
    window.other_strings = window.other_strings || {};
    await loadScript('js/strings.js');
    const folder = LANGUAGE_FOLDERS[language];
    lang = 'en';
    if (language && language !== 'en' && folder) {
        await loadScript(`js/languages/${folder}/strings.js`);
        lang = window.lang || 'en';
    }
}

/**
 * Some strings carry markup of 3.x ({{properties}} spans): only their text is used. A span at the very start is a
 * decorative emoji ("😟 No emojis found"): 4.0 draws its own, in the emoji font, so it is dropped.
 */
function text(value) {
    value = value.replace(/^\s*<span[^>]*>[^<]*<\/span>\s*/, '');
    const doc = new DOMParser().parseFromString(`<body>${value}</body>`, 'text/html');
    return doc.body.textContent.replace(/\s+/g, ' ').trim();
}

export function t(key, vars = {}) {
    const pick = (table) => table?.[lang]?.[key] ?? table?.en?.[key];
    let value = pick(window.settings_strings) ?? pick(window.other_strings) ?? NEW[key] ?? key;
    if (value.includes('<')) value = text(value);
    for (const [name, v] of Object.entries(vars)) value = value.replaceAll(`{{${name}}}`, v);
    return value;
}

/** Fills every [data-i18n] (text), [data-i18n-title], [data-i18n-placeholder] and [data-i18n-label] (aria-label). */
export function translatePage(root = document) {
    root.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    root.querySelectorAll('[data-i18n-title]').forEach((el) => { el.title = t(el.dataset.i18nTitle); });
    root.querySelectorAll('[data-i18n-placeholder]').forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
    root.querySelectorAll('[data-i18n-label]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.i18nLabel)); });
}

/** Languages offered in the settings: code → name in that language (and in English). */
export const LANGUAGES = ['en', 'af', 'ar', 'ca', 'cs', 'da', 'de', 'de-CH', 'el', 'es', 'fa', 'fi', 'fr', 'he', 'hr', 'hu',
    'ia', 'it', 'ja', 'ko', 'nl', 'no', 'pl', 'pt', 'ro', 'ru', 'sr', 'sv-SE', 'tr', 'uk', 'vi', 'zh-CN', 'zh-TW'];

export function languageName(code) {
    try {
        const own = new Intl.DisplayNames([code], {type: 'language'}).of(code);
        const english = new Intl.DisplayNames(['en'], {type: 'language'}).of(code);
        return own && english && own !== english ? `${own[0].toUpperCase()}${own.slice(1)} (${english})` : (english || code);
    } catch (error) {
        return code;
    }
}

/** The language of the browser, matched to the ones offered (it-IT → it, pt-BR → pt, de-CH → de-CH). */
export function matchLanguage(uiLanguage) {
    const tag = String(uiLanguage || 'en');
    if (LANGUAGES.includes(tag)) return tag;
    const lower = tag.toLowerCase();
    const exact = LANGUAGES.find((code) => code.toLowerCase() === lower);
    if (exact) return exact;
    const base = lower.split(/[-_]/)[0];
    if (base === 'zh') return /tw|hk|mo|hant/.test(lower) ? 'zh-TW' : 'zh-CN';
    if (base === 'nb' || base === 'nn') return 'no';
    if (base === 'sv') return 'sv-SE';
    return LANGUAGES.find((code) => code.split('-')[0] === base) || 'en';
}
