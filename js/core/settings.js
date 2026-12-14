/*
 * Emoji 4.0 — settings, most used emojis and counters.
 *
 * The data stay where and as they were (storage.sync, same keys, same encoding), so people keep everything after the
 * update and devices still on 3.x keep syncing with the new version:
 *   settings                     {theme, columns, rows, size, font, auto_close, skin_tone, multi_copy, extension_icon,
 *                                 language, space_emoji, insert_directly_emoji, keyboard_shortcut,
 *                                 open_in_sidebar (Firefox: the toolbar button opens the sidebar)} (mostly indexes)
 *   mostUsed                     [{emoji, occurrences, tooltip, last?}]
 *   review-addon, opened-addon, emojis-copied-since-install   numbers
 *   release_notes                the last version whose notes were seen
 */

import {storage} from './platform.js';

// the index is what is saved (3.x compatible): new fonts are added at the end. Twemoji (0) is the default
export const FONTS = ['twemoji', 'notocoloremoji', 'openmojicolor', 'openmojiblack', 'default', 'savemojis'];
export const SIZES = ['very-small', 'small', 'normal', 'big', 'very-big'];
/** per size: the columns and rows the window can hold (as in 3.x) */
export const LIMITS = [
    {minColumns: 10, maxColumns: 14, maxRows: 10},
    {minColumns: 9, maxColumns: 14, maxRows: 10},
    {minColumns: 8, maxColumns: 14, maxRows: 10},
    {minColumns: 8, maxColumns: 13, maxRows: 8},
    {minColumns: 8, maxColumns: 11, maxRows: 7},
];
export const MIN_ROWS = 4;
export const ICONS = 14;     // 0 = the icon of the manifest (SavEmojis Color 😛), 13 = the Twemoji 😛 of Emoji 3.x
export const MOST_USED_MAX = 120;      // a sync item holds 8 KB

/** Yes/No settings are stored as 0 = yes, 1 = no. */
const yes = (value) => Number(value) === 0;

export function defaults(uiLanguage) {
    return {
        theme: 0, columns: 2, rows: 2, size: 2, font: 0, auto_close: 1, skin_tone: 0, multi_copy: 1, extension_icon: 0,
        language: uiLanguage, space_emoji: 0, insert_directly_emoji: 1, keyboard_shortcut: 'Ctrl+Alt+A', open_in_sidebar: 1,
    };
}

const clampInt = (value, min, max, fallback) => {
    const n = Number.parseInt(value, 10);
    return Number.isFinite(n) && n >= min && n <= max ? n : fallback;
};

/** The stored object, completed and checked (a broken value falls back to its default). */
export function normalise(stored, uiLanguage) {
    const d = defaults(uiLanguage);
    const s = {...d, ...(stored && typeof stored === 'object' ? stored : {})};
    const size = clampInt(s.size, 0, SIZES.length - 1, d.size);
    const limits = LIMITS[size];
    return {
        theme: clampInt(s.theme, 0, 3, d.theme),
        size,
        columns: clampInt(s.columns, 0, limits.maxColumns - limits.minColumns, Math.min(d.columns, limits.maxColumns - limits.minColumns)),
        rows: clampInt(s.rows, 0, limits.maxRows - MIN_ROWS, Math.min(d.rows, limits.maxRows - MIN_ROWS)),
        font: clampInt(s.font, 0, FONTS.length - 1, d.font),
        auto_close: clampInt(s.auto_close, 0, 1, d.auto_close),
        skin_tone: clampInt(s.skin_tone, 0, 5, d.skin_tone),
        multi_copy: clampInt(s.multi_copy, 0, 1, d.multi_copy),
        extension_icon: clampInt(s.extension_icon, 0, ICONS - 1, d.extension_icon),
        language: typeof s.language === 'string' && s.language ? s.language : uiLanguage,
        space_emoji: clampInt(s.space_emoji, 0, 1, d.space_emoji),
        insert_directly_emoji: clampInt(s.insert_directly_emoji, 0, 1, d.insert_directly_emoji),
        keyboard_shortcut: typeof s.keyboard_shortcut === 'string' && s.keyboard_shortcut ? s.keyboard_shortcut : d.keyboard_shortcut,
        // kept on every browser (the settings follow the person through sync), used only where there is a sidebar
        open_in_sidebar: clampInt(s.open_in_sidebar, 0, 1, d.open_in_sidebar),
    };
}

/** The settings as the popup uses them. */
export function view(s) {
    const limits = LIMITS[s.size];
    return {
        theme: ['light', 'dark', 'auto', 'black'][s.theme],     // 3 came after: kept in the order they were added
        size: SIZES[s.size],
        columns: limits.minColumns + s.columns,
        rows: MIN_ROWS + s.rows,
        font: FONTS[s.font],
        autoClose: yes(s.auto_close),
        skinTone: s.skin_tone,
        multiCopy: yes(s.multi_copy),
        icon: s.extension_icon,
        language: s.language,
        space: yes(s.space_emoji),
        insert: yes(s.insert_directly_emoji),
        shortcut: s.keyboard_shortcut,
        sidebar: yes(s.open_in_sidebar),
    };
}

export const flag = (on) => (on ? 0 : 1);

/** Columns are stored as an offset from the smallest number the size allows: keep the same real number when the size changes. */
export function withSize(s, size) {
    const realColumns = LIMITS[s.size].minColumns + s.columns;
    const realRows = MIN_ROWS + s.rows;
    const limits = LIMITS[size];
    return {
        ...s,
        size,
        columns: Math.min(Math.max(realColumns, limits.minColumns), limits.maxColumns) - limits.minColumns,
        rows: Math.min(realRows, limits.maxRows) - MIN_ROWS,
    };
}

export async function loadAll(uiLanguage) {
    const data = await storage.get(['settings', 'mostUsed', 'review-addon', 'opened-addon', 'emojis-copied-since-install', 'release_notes']);
    return {
        settings: normalise(data.settings, uiLanguage),
        saved: !!data.settings,
        mostUsed: cleanMostUsed(data.mostUsed),
        review: Number(data['review-addon']) || 0,
        opened: Number(data['opened-addon']) || 0,
        copied: Number(data['emojis-copied-since-install']) || 0,
        releaseNotes: typeof data.release_notes === 'string' ? data.release_notes : '',
    };
}

export function cleanMostUsed(list) {
    if (!Array.isArray(list)) return [];
    const seen = new Set();
    const out = [];
    for (const item of list) {
        if (!item || typeof item.emoji !== 'string' || !item.emoji || item.emoji.length > 40 || seen.has(item.emoji)) continue;
        seen.add(item.emoji);
        out.push({
            emoji: item.emoji,
            occurrences: Math.max(1, Number(item.occurrences) || 1),
            tooltip: typeof item.tooltip === 'string' ? item.tooltip.slice(0, 60) : '',
            ...(Number(item.last) ? {last: Number(item.last)} : {}),
        });
    }
    return sortMostUsed(out);
}

/** The most used first; equal counts: the most recent first. */
export function sortMostUsed(list) {
    return list
        .map((item, i) => ({item, i}))
        .sort((a, b) => b.item.occurrences - a.item.occurrences || (b.item.last || 0) - (a.item.last || 0) || a.i - b.i)
        .map(({item}) => item)
        .slice(0, MOST_USED_MAX);
}

export function addMostUsed(list, emoji, tooltip) {
    const now = Date.now();
    const found = list.find((item) => item.emoji === emoji);
    if (found) {
        found.occurrences++;
        found.last = now;
        if (!found.tooltip && tooltip) found.tooltip = tooltip.slice(0, 60);
        return sortMostUsed(list);
    }
    return sortMostUsed([{emoji, occurrences: 1, tooltip: (tooltip || '').slice(0, 60), last: now}, ...list]);
}

export const saveSettings = (settings) => storage.set({settings});
