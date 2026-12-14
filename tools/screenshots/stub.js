/*
 * Emoji — screenshots only (tools/screenshots/shots.py): fakes the extension APIs so popup.html runs as a page, and
 * prepares a scene from the address: popup.html#theme=1&tab=people&tones=1&settings=1&search=word&recent=1
 * Never packaged: tools/ is not part of the add-on.
 */
(() => {
    const scene = Object.fromEntries(new URLSearchParams(location.hash.slice(1)));
    const ev = () => ({addListener() {}, removeListener() {}});
    const most = ['😂', '❤️', '🤣', '👍', '😭', '🙏', '😘', '🥰', '😍', '😊', '🎉', '😁', '💕', '🥺', '😅', '🔥', '🦊', '🍕', '🚀', '✨']
        .map((emoji, i) => ({emoji, occurrences: 40 - i, last: Date.now() - i * 1000}));
    const data = {
        settings: {theme: Number(scene.theme || 0), skin_tone: Number(scene.tone || 0)},
        mostUsed: scene.recent ? most : [],
        release_notes: '4.1.0.1', 'opened-addon': 3,
    };
    const pick = (k) => {
        if (k == null) return {...data};
        const keys = Array.isArray(k) ? k : typeof k === 'string' ? [k] : Object.keys(k);
        return Object.fromEntries(keys.filter((x) => x in data).map((x) => [x, data[x]]));
    };
    const manifest = {manifest_version: 3, version: '4.1.0.1', name: 'Emoji', action: {default_icon: {}}, commands: {_execute_action: {}}};
    globalThis.chrome = {
        runtime: {getManifest: () => manifest, getPlatformInfo: async () => ({os: 'mac'}), onInstalled: ev(), onStartup: ev(), getURL: (p) => p},
        storage: {onChanged: ev(), sync: {get: async (k) => pick(k), set: async (o) => Object.assign(data, o), clear: async () => {}}},
        tabs: {query: async () => [{id: 1, url: 'https://example.com'}], create: async () => {}},
        permissions: {contains: async () => true, request: async () => true},
        commands: {getAll: async () => [{name: '_execute_action', shortcut: 'Ctrl+Alt+A'}]},
        scripting: {executeScript: async () => [{result: true}]},
        action: {setIcon: async () => {}},
    };
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    addEventListener('load', async () => {
        // headless Chrome takes the picture in virtual time, where animations stay at their first frame (invisible)
        const still = document.createElement('style');
        still.textContent = '*, *::before, *::after { animation: none !important; transition: none !important; }';
        document.head.append(still);
        await wait(1800);          // after the frame has given the popup its height (frame.html)
        const $ = (s) => document.querySelector(s);
        if (scene.tab) $(`.tab[data-tab="${scene.tab}"]`)?.click();
        if (scene.search) {
            const field = $('#search');
            field.value = scene.search;
            field.dispatchEvent(new Event('input', {bubbles: true}));
        }
        await wait(300);
        if (scene.tones) {
            const e = document.querySelectorAll('#grid .emoji.has-tones')[Number(scene.tones) || 0];
            e?.dispatchEvent(new MouseEvent('contextmenu', {bubbles: true, cancelable: true}));
        }
        if (scene.hover) {
            const e = document.querySelectorAll('#grid .emoji')[Number(scene.hover)];
            e?.dispatchEvent(new PointerEvent('pointerover', {bubbles: true}));
            e?.classList.add('copied');
        }
        if (scene.settings) $('#open-settings')?.click();
        await wait(400);
        document.documentElement.dataset.ready = '1';
    });
})();
