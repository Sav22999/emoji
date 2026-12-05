/*
 * Emoji 4.0 — what changes between Firefox, Chrome (and Edge, Opera) and Thunderbird, in one place.
 * Everything is read from the manifest of the package that runs (see platform/<browser>/manifest.json): no hand-edited
 * index per branch.
 */

import {BUILD_STORE} from './store-build.js';

export const ext = globalThis.messenger ?? globalThis.browser ?? globalThis.chrome;

const manifest = ext.runtime.getManifest();

export const platform = {
    version: manifest.version,
    manifestVersion: manifest.manifest_version,
    thunderbird: 'compose_action' in manifest,
    chromium: typeof globalThis.browser === 'undefined' && typeof globalThis.messenger === 'undefined',
    /** the popup can change its own keyboard shortcut (Firefox and Thunderbird) */
    shortcuts: !!ext.commands?.update,
    shortcutCommand: manifest.manifest_version === 3 ? '_execute_action' : '_execute_browser_action',
    /** the popup can also be shown in the sidebar (Firefox: sidebar_action in its manifest) */
    sidebar: 'sidebar_action' in manifest && !!globalThis.browser?.sidebarAction,
};

/**
 * Whether this page is shown in the sidebar instead of the pop-up (the same popup.html): it stays open, so it is never
 * closed after an action, and it fills the whole height. "?sidebar" in the address does the same, for trying it out.
 */
export const inSidebar = (() => {
    try {
        if (new URLSearchParams(location.search).has('sidebar')) return true;
        return platform.sidebar && !!ext.extension?.getViews?.({type: 'sidebar'})?.includes(globalThis.window);
    } catch (error) {
        return false;
    }
})();

/** Opens the sidebar: only from what the person has just done (a click), and before anything is awaited. */
export function openSidebar() {
    return platform.sidebar ? ext.sidebarAction.open() : Promise.resolve();
}

const STORES = {
    MFA: {abbr: 'MFA', name: 'Firefox Add-ons', review: 'https://addons.mozilla.org/firefox/addon/emoji-sav/reviews/'},
    MTA: {abbr: 'MTA', name: 'Thunderbird Add-ons', review: 'https://addons.thunderbird.net/thunderbird/addon/emoji-sav/reviews/'},
    CWS: {abbr: 'CWS', name: 'Chrome Web Store', review: 'https://chromewebstore.google.com/detail/emoji/kjepehkgbooeigeflhiogplnckadlife/reviews'},
    MEA: {abbr: 'MEA', name: 'Microsoft Edge Add-ons', review: 'https://microsoftedge.microsoft.com/addons/detail/emoji/ejcgfbaipbelddlbokgcfajefbnnagfm'},
    OA: {abbr: 'OA', name: 'Opera add-ons', review: 'https://addons.opera.com/extensions/details/emoji/'},
};

/**
 * Which store the add-on comes from: the review link and the name in the export. Every package knows its store
 * (tools/build.py writes it in store-build.js): someone who installed it from the Chrome Web Store while using Edge
 * reviews it on the Chrome Web Store. Without it (the source loaded as it is), the browser decides.
 */
export function store() {
    if (BUILD_STORE && STORES[BUILD_STORE]) return STORES[BUILD_STORE];
    if (platform.thunderbird) return STORES.MTA;
    if (!platform.chromium) return STORES.MFA;
    const agent = navigator.userAgent;
    if (/Edg\//.test(agent)) return STORES.MEA;
    if (/OPR\//.test(agent)) return STORES.OA;
    return STORES.CWS;
}

/* ---------- storage (sync: it follows the person through Firefox Sync and Chrome Sync, as before) ---------- */

export const storage = {
    get: (keys) => ext.storage.sync.get(keys),
    set: (values) => ext.storage.sync.set(values),
    clear: () => ext.storage.sync.clear(),
};

/* ---------- pages ---------- */

export function openPage(url, closePopup = true) {
    ext.tabs.create({url});
    if (closePopup && !inSidebar) window.close();
}

/* ---------- keyboard shortcut ---------- */

export async function getShortcut() {
    if (!ext.commands?.getAll) return '';
    const commands = await ext.commands.getAll();
    return commands.find((c) => c.name === platform.shortcutCommand || c.name === '_execute_browser_action')?.shortcut || '';
}

export async function setShortcut(shortcut) {
    if (!platform.shortcuts) return false;
    try {
        await ext.commands.update({name: platform.shortcutCommand, shortcut});
        return true;
    } catch (error) {
        return false;
    }
}

/* ---------- extension icon ---------- */

export function iconPath(index) {
    return index > 0 ? `/img/extension-icons/extension-icon-${index + 1}.png` : null;
}

/* ---------- inserting the emoji where the person was writing ---------- */

async function activeTab() {
    const [tab] = await ext.tabs.query({active: true, currentWindow: true});
    return tab;
}

/** Whether "insert directly" can work here: a web page, or (Thunderbird) a message being written. */
export async function canInsert() {
    // activeTab is given to the pop-up opened by the person, never to the sidebar: there the emoji is only copied
    if (inSidebar) return false;
    const tab = await activeTab().catch(() => null);
    if (!tab) return false;
    if (platform.thunderbird) return tab.type === 'messageCompose';
    return true;
}

/** The permission "insert directly" needs, beyond the ones of the manifest (Thunderbird: writing into the message). */
export function insertPermissions() {
    return platform.thunderbird ? {permissions: ['compose']} : null;
}

export async function hasInsertPermissions() {
    const needed = insertPermissions();
    return needed ? ext.permissions.contains(needed) : true;
}

export async function requestInsertPermissions() {
    const needed = insertPermissions();
    return needed ? ext.permissions.request(needed) : true;
}

/**
 * Writes the emoji into the field that has the focus, in the active tab (all the frames: only the one with the focused
 * field writes). activeTab is enough: the popup was opened by the person. Returns true when a field took it.
 */
export async function insertEmoji(text) {
    const tab = await activeTab();
    if (!tab) return false;
    const file = '/js/emoji-insert.js';
    if (ext.scripting && platform.manifestVersion === 3) {
        const run = async (target) => {
            await ext.scripting.executeScript({target, files: [file]});
            const results = await ext.scripting.executeScript({target, func: (value) => (window.__emojiAddonInsert ? window.__emojiAddonInsert(value) : false), args: [text]});
            return results.some((r) => r.result === true);
        };
        try {
            return await run({tabId: tab.id, allFrames: true});
        } catch (error) {
            return run({tabId: tab.id});              // a frame of another site refused: the page itself
        }
    }
    const code = `window.__emojiAddonInsert ? window.__emojiAddonInsert(${JSON.stringify(text)}) : false`;
    const run = async (allFrames) => {
        await ext.tabs.executeScript(tab.id, {file, allFrames});
        const results = await ext.tabs.executeScript(tab.id, {code, allFrames});
        return results.some((r) => r === true);
    };
    try {
        return await run(true);
    } catch (error) {
        return run(false);
    }
}

/* ---------- browser and system, for the export ---------- */

export async function environment() {
    const info = {browser_name: '--', browser_version: '--', os: '--'};
    try {
        const p = await ext.runtime.getPlatformInfo();
        info.os = p.os;
    } catch (error) { /* not available */ }
    try {
        if (ext.runtime.getBrowserInfo) {
            const b = await ext.runtime.getBrowserInfo();
            info.browser_name = b.name;
            info.browser_version = b.version;
        }
    } catch (error) { /* not available */ }
    return info;
}
