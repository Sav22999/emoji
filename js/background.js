/*
 * Emoji 4.0 — background: the same file is the background page of Firefox and Thunderbird and the service worker of
 * Chrome. It keeps the icon chosen in the settings (13 icons; 0 is the one of the manifest) and, in Firefox, what the
 * toolbar button opens: the pop-up or the sidebar ("Open Emoji in the sidebar" in the settings).
 */

const ext = globalThis.messenger ?? globalThis.browser ?? globalThis.chrome;
const actions = [ext.action ?? ext.browserAction, ext.composeAction].filter(Boolean);
const ICONS = 14;

// only the packages with a sidebar_action in their manifest (Firefox) have a sidebar
const sidebar = 'sidebar_action' in ext.runtime.getManifest() && globalThis.browser?.sidebarAction ? ext.sidebarAction : null;
const toolbar = ext.action ?? ext.browserAction;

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

/** With "Open Emoji in the sidebar" the toolbar button (and its shortcut) has no pop-up: a click opens or closes the sidebar. */
async function applySidebar(settings) {
    if (!sidebar) return;
    if (settings === undefined) {
        settings = (await ext.storage.sync.get('settings')).settings;
    }
    const on = Number.parseInt(settings?.open_in_sidebar, 10) === 0;     // 0 = yes, as the other Yes/No settings
    try {
        await toolbar.setPopup({popup: on ? '' : '/popup.html'});
    } catch (error) {
        console.error('Emoji: sidebar', error);
    }
}

function apply(settings) {
    applyIcon(settings);
    applySidebar(settings);
}

if (sidebar) {
    // fired only when the button has no pop-up; toggle() must be called right away, while it is the person's click
    toolbar.onClicked.addListener(() => {
        sidebar.toggle();
    });
}

ext.runtime.onInstalled.addListener(() => apply());
ext.runtime.onStartup.addListener(() => apply());
ext.storage.onChanged.addListener((changes, area) => {
    if (area === 'sync' && changes.settings) apply(changes.settings.newValue || {});
});
apply();
