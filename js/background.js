/*
 * Emoji 4.0 — background: the same file is the background page of Firefox and Thunderbird and the service worker of
 * Chrome. It only keeps the icon chosen in the settings (13 icons; 0 is the one of the manifest).
 */

const ext = globalThis.messenger ?? globalThis.browser ?? globalThis.chrome;
const actions = [ext.action ?? ext.browserAction, ext.composeAction].filter(Boolean);
const ICONS = 14;

async function applyIcon(settings) {
    if (settings === undefined) {
        settings = (await ext.storage.sync.get('settings')).settings;
    }
    const index = Number.parseInt(settings?.extension_icon, 10);
    const custom = Number.isFinite(index) && index > 0 && index < ICONS;
    for (const action of actions) {
        try {
            if (custom) {
                await action.setIcon({path: `/img/extension-icons/extension-icon-${index + 1}.png`});
            } else {
                // back to the icon of the manifest (Firefox and Thunderbird: null; Chrome: the icon itself)
                const manifest = ext.runtime.getManifest();
                const icons = (manifest.action ?? manifest.browser_action)?.default_icon;
                await action.setIcon(globalThis.browser || globalThis.messenger ? {path: null} : {path: icons});
            }
        } catch (error) {
            console.error('Emoji: icon', error);
        }
    }
}

ext.runtime.onInstalled.addListener(() => applyIcon());
ext.runtime.onStartup.addListener(() => applyIcon());
ext.storage.onChanged.addListener((changes, area) => {
    if (area === 'sync' && changes.settings) applyIcon(changes.settings.newValue || {});
});
applyIcon();
