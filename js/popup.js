/*
 * Emoji 4.0 — the popup.
 */

import {ext, platform, store, storage, openPage, getShortcut, setShortcut, canInsert, hasInsertPermissions,
    requestInsertPermissions, insertEmoji, environment, inSidebar, openSidebar} from './core/platform.js';
import {loadEmojis, search, render, key, TONES} from './core/emoji-data.js';
import {loadStrings, t, translatePage, LANGUAGES, languageName, matchLanguage} from './core/strings.js';
import {loadAll, view, flag, withSize, normalise, defaults, addMostUsed, cleanMostUsed, saveSettings, LIMITS, MIN_ROWS,
    ICONS, MOST_USED_MAX, FONTS} from './core/settings.js';

const $ = (id) => document.getElementById(id);
const uiLanguage = matchLanguage(ext.i18n?.getUILanguage?.() || navigator.language);

const state = {
    settings: null,       // as stored
    v: null,              // as used
    data: null,           // emojis
    mostUsed: [],
    counters: {},
    tab: 'recent',
    query: '',
    copyText: '',
    editing: false,
};

/* ---------------------------------------------------------------- start */

// the same page in the sidebar (Firefox): as wide and tall as the sidebar (css: .in-sidebar)
if (inSidebar) document.documentElement.classList.add('in-sidebar');

init().catch((error) => {
    console.error(error);
    $('status-name').textContent = String(error && error.message || error);
});

async function init() {
    const stored = await loadAll(uiLanguage);
    state.settings = stored.settings;
    state.mostUsed = stored.mostUsed;
    state.counters = stored;
    state.v = view(state.settings);
    applyLook();
    $('version').textContent = platform.version;

    await Promise.all([loadStrings(state.v.language), loadEmojis(state.v.language).then((data) => { state.data = data; })]);
    document.documentElement.lang = state.v.language;
    translatePage();
    buildTabs();
    selectTab(state.mostUsed.length ? 'recent' : 'smileys');
    bind();
    if (inSidebar) followOtherViews();
    $('search').focus();

    afterOpen().catch((error) => console.error(error));
}

/** Theme, emoji font, size, columns and rows on <html>: before anything is drawn. */
function applyLook() {
    const root = document.documentElement;
    root.dataset.theme = state.v.theme;
    root.className = `font-${state.v.font} size-${state.v.size}${inSidebar ? ' in-sidebar' : ''}`;
    root.style.setProperty('--columns', state.v.columns);
    root.style.setProperty('--rows', state.v.rows);
}

/* ---------------------------------------------------------------- sections */

function tabsList() {
    const d = state.data;
    return [
        {id: 'results', icon: d.resultsIcon, title: d.resultsTitle},
        {id: 'recent', icon: d.recentIcon, title: d.recentTitle},
        ...d.sections.map((s) => ({id: s.id, icon: s.icon, title: s.title})),
    ];
}

function buildTabs() {
    const nav = $('tabs');
    nav.replaceChildren();
    for (const tab of tabsList()) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'tab';
        button.setAttribute('role', 'tab');
        button.dataset.tab = tab.id;
        button.textContent = shown(tab.icon);
        button.title = tab.title;
        button.setAttribute('aria-label', tab.title);
        button.id = 'tab-' + tab.id;
        nav.append(button);
    }
    updateTabs();
}

function updateTabs() {
    $('tabs').querySelectorAll('.tab').forEach((tab) => {
        const id = tab.dataset.tab;
        tab.hidden = (id === 'results' && state.tab !== 'results') || (id === 'recent' && !state.mostUsed.length && state.tab !== 'recent');
        const on = id === state.tab;
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
        // every tab is in the Tab order: Tab goes through them all, then on to the emojis
        tab.tabIndex = 0;
    });
    $('edit').hidden = state.tab !== 'recent' || !state.mostUsed.length;
    $('grid').setAttribute('aria-labelledby', 'tab-' + state.tab);
}

function selectTab(id) {
    if (state.editing && id !== 'recent') stopEditing();
    state.tab = id;
    updateTabs();
    hideTones();
    if (id === 'results') return showResults();
    if (id === 'recent') return drawRecent();
    const section = state.data.sections.find((s) => s.id === id);
    draw(section.entries.map((entry) => ({entry})), section.title);
}

function currentTitle() {
    return tabsList().find((tab) => tab.id === state.tab)?.title || '';
}

/* ---------------------------------------------------------------- the grid */

/** items: [{entry, matched?}] or, for the most used, [{emoji, tooltip, entry?}] */
function draw(items, title, empty) {
    const grid = $('grid');
    grid.replaceChildren();
    grid.classList.remove('is-empty');
    grid.scrollTop = 0;
    setStatus();
    if (!items.length) {
        const box = document.createElement('div');
        box.className = 'empty';
        grid.classList.add('is-empty');
        const icon = document.createElement('span');
        icon.className = 'emoji-text';
        icon.textContent = empty?.icon || '🤷';
        const strong = document.createElement('strong');
        strong.textContent = empty?.text || '';
        box.append(icon, strong);
        grid.append(box);
        return;
    }
    const fragment = document.createDocumentFragment();
    const tone = TONES[state.v.skinTone] || '';
    items.forEach((item, i) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'emoji';
        const emoji = item.emoji || render(item.entry.template, item.entry.tones ? tone : '');
        const name = item.entry?.name || item.tooltip || '';
        button.textContent = shown(emoji);
        button.dataset.emoji = emoji;
        button.dataset.name = name;
        if (item.matched && item.matched !== name) button.dataset.matched = item.matched;
        button.title = name + (button.dataset.matched ? `\n${button.dataset.matched}` : '');
        button.setAttribute('aria-label', name || emoji);
        if (item.entry?.tones) {
            button.classList.add('has-tones');
            button.dataset.template = item.entry.template;
        }
        fragment.append(button);
    });
    grid.append(fragment);
}

function drawRecent() {
    const items = state.mostUsed.map((item) => {
        const entry = state.data.byEmoji.get(key(item.emoji));
        return {emoji: item.emoji, tooltip: entry?.name || item.tooltip, entry: entry ? {...entry, tones: false} : null};
    });
    draw(items, currentTitle(), {icon: '😬', text: t('label-no-most-used-emojis')});
    if (state.editing) setStatus(t('label-click-on-the-emojis'));
}

function showResults() {
    const found = search(state.data, state.query) || [];
    const max = inSidebar ? 600 : state.v.columns * state.v.rows * 3;
    draw(found.slice(0, max), currentTitle(), {icon: '😟', text: t('label-no-emojis-found')});
}

/* ---------------------------------------------------------------- status bar */

/** How an emoji is shown: OpenMoji Black is a one-colour font, and U+FE0F would ask the browser for a colour emoji
    instead of its glyph, so it is left out of what is drawn (never out of what is copied). */
function shown(text) {
    return state.v?.font === 'openmojiblack' ? String(text).replace(/\uFE0F/g, '') : text;
}

function setStatus(text, emoji = '') {
    $('preview').textContent = shown(emoji);
    $('status-name').textContent = text ?? currentTitle();
}

function toast(text) {
    const el = $('toast');
    // the ✔ of the translations becomes a drawn check: the emoji fonts draw it dark, invisible on the dark toast
    const done = text.includes('✔');
    el.replaceChildren(text.replace(/\s*✔\uFE0F?/g, '').trim());
    if (done) {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('aria-hidden', 'true');
        const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
        use.setAttribute('href', '#i-check');
        svg.append(use);
        el.append(svg);
    }
    el.hidden = false;
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => { el.hidden = true; }, 1600);
}

/* ---------------------------------------------------------------- copying */

async function writeClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (error) {
        const area = document.createElement('textarea');
        area.value = text;
        area.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
        document.body.append(area);
        area.select();
        const ok = document.execCommand('copy');
        area.remove();
        return ok;
    }
}

async function pick(button) {
    const emoji = button.dataset.emoji;
    const name = button.dataset.name || '';
    if (state.editing) return removeMostUsed(emoji);

    let clipboard = emoji;
    if (state.v.multiCopy) {
        state.copyText += (state.copyText && state.v.space ? ' ' : '') + emoji;
        clipboard = state.copyText;
        $('copied-list').textContent = state.copyText;
        $('copied-list').hidden = false;
    }
    await writeClipboard(clipboard);
    button.classList.remove('copied');
    void button.offsetWidth;
    button.classList.add('copied');
    // the mark is only the short "pop": it goes away with the animation
    button.addEventListener('animationend', () => button.classList.remove('copied'), {once: true});

    let inserted = null;
    if (state.v.insert && !inSidebar) {
        inserted = await insertEmoji(emoji).catch(() => false);
    }
    toast(inserted === false ? t('label-insert-failed') : t('label-copied', {emojis: clipboard}));

    state.mostUsed = addMostUsed(state.mostUsed, emoji, name);
    state.counters.copied++;
    await storage.set({mostUsed: state.mostUsed, 'emojis-copied-since-install': state.counters.copied});
    updateTabs();
    // the sidebar stays open: "close after copying" is for the pop-up
    if (state.v.autoClose && !inSidebar) window.close();
}

/* ---------------------------------------------------------------- the most used: removing */

function startEditing() {
    state.editing = true;
    $('search').disabled = true;
    $('finish-edit').hidden = false;
    $('clear-most-used').hidden = false;
    $('brand').hidden = true;
    selectTab('recent');
}

function stopEditing() {
    state.editing = false;
    $('search').disabled = false;
    $('finish-edit').hidden = true;
    $('clear-most-used').hidden = true;
    $('brand').hidden = false;
    setStatus();
}

async function removeMostUsed(emoji) {
    state.mostUsed = state.mostUsed.filter((item) => item.emoji !== emoji);
    await storage.set({mostUsed: state.mostUsed});
    toast(t('label-removed-correctly', {emojis: emoji}));
    if (!state.mostUsed.length) {
        stopEditing();
        updateTabs();
        return selectTab('smileys');
    }
    drawRecent();
    updateTabs();
}

/* ---------------------------------------------------------------- skin tones of one emoji */

function showTones(button) {
    const template = button.dataset.template;
    if (!template) return;
    const box = $('tones');
    box.replaceChildren();
    TONES.forEach((tone, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'emoji';
        const emoji = render(template, tone);
        b.textContent = shown(emoji);
        b.dataset.emoji = emoji;
        b.dataset.name = button.dataset.name;
        b.title = t(['select-standard', 'select-light', 'select-medium-light', 'select-medium', 'select-medium-dark', 'select-dark'][i]);
        b.setAttribute('aria-label', `${button.dataset.name}: ${b.title}`);
        box.append(b);
    });
    box.setAttribute('aria-label', button.dataset.name);
    box.hidden = false;
    const panel = box.parentElement.getBoundingClientRect();
    const r = button.getBoundingClientRect();
    const width = box.offsetWidth;
    let left = r.left - panel.left + r.width / 2 - width / 2;
    left = Math.max(0, Math.min(left, panel.width - width));
    let top = r.top - panel.top - box.offsetHeight - 4;
    if (top < 0) top = r.bottom - panel.top + 4;
    box.style.left = left + 'px';
    box.style.top = top + 'px';
    tonesOpener = button;
    box.querySelector('button').focus();
}

let tonesOpener = null;

/** Closes the skin tones; with `restore` the focus goes back to the emoji that opened them (Escape). */
function hideTones(restore = false) {
    const box = $('tones');
    if (box.hidden) return;
    box.hidden = true;
    if (restore && tonesOpener?.isConnected) tonesOpener.focus();
    tonesOpener = null;
}

/* ---------------------------------------------------------------- events */

function bind() {
    const searchField = $('search');
    let timer = null;
    searchField.addEventListener('input', () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
            state.query = searchField.value;
            const active = search(state.data, state.query) !== null;
            if (active) selectTab('results');
            else if (state.tab === 'results') selectTab(state.mostUsed.length ? 'recent' : 'smileys');
        }, 70);
    });
    searchField.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === 'ArrowDown') {
            const first = $('grid').querySelector('.emoji');
            if (first) {
                event.preventDefault();
                if (event.key === 'Enter' && search(state.data, searchField.value) !== null) {
                    state.query = searchField.value;
                    selectTab('results');
                }
                $('grid').querySelector('.emoji')?.focus();
            }
        }
    });

    $('tabs').addEventListener('click', (event) => {
        const tab = event.target.closest('.tab');
        if (!tab) return;
        if (tab.dataset.tab !== 'results' && $('search').value) {
            $('search').value = '';
            state.query = '';
        }
        selectTab(tab.dataset.tab);
    });
    $('tabs').addEventListener('keydown', (event) => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        const tabs = [...$('tabs').querySelectorAll('.tab:not([hidden])')];
        const i = tabs.indexOf(document.activeElement);
        const next = tabs[(i + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
        if (next) {
            event.preventDefault();
            next.focus();
            selectTab(next.dataset.tab);
            next.focus();
        }
    });

    const grid = $('grid');
    grid.addEventListener('click', (event) => {
        const button = event.target.closest('.emoji');
        if (button) pick(button);
    });
    grid.addEventListener('contextmenu', (event) => {
        const button = event.target.closest('.emoji.has-tones');
        if (!button || state.editing) return;
        event.preventDefault();
        showTones(button);
    });
    grid.addEventListener('keydown', (event) => {
        const buttons = [...grid.querySelectorAll('.emoji')];
        const i = buttons.indexOf(document.activeElement);
        if (i < 0) return;
        const columns = shownColumns();
        const step = {ArrowLeft: -1, ArrowRight: 1, ArrowUp: -columns, ArrowDown: columns, Home: -i, End: buttons.length - 1 - i}[event.key];
        if (step === undefined) return;
        event.preventDefault();
        let j = i + step;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') j = (j + buttons.length) % buttons.length;
        if (j < 0) return $('search').focus();
        // every emoji is in the Tab order too (Tab / Shift+Tab go one by one); the arrows also move by rows
        buttons[Math.min(j, buttons.length - 1)].focus();
    });
    const showName = (event) => {
        const button = event.target.closest?.('.emoji');
        if (!button || state.editing) return;
        setStatus(button.dataset.matched ? `${button.dataset.name} · ${button.dataset.matched}` : button.dataset.name, button.dataset.emoji);
    };
    grid.addEventListener('pointerover', showName);
    grid.addEventListener('focusin', showName);
    grid.addEventListener('pointerleave', () => { if (!state.editing) setStatus(); });
    grid.addEventListener('scroll', () => hideTones(), {passive: true});

    $('tones').addEventListener('click', (event) => {
        const button = event.target.closest('.emoji');
        if (button) {
            hideTones();
            pick(button);
        }
    });
    $('tones').addEventListener('keydown', (event) => {
        const buttons = [...$('tones').querySelectorAll('.emoji')];
        const i = buttons.indexOf(document.activeElement);
        const step = {ArrowLeft: -1, ArrowRight: 1, ArrowUp: -1, ArrowDown: 1}[event.key];
        if (i < 0 || step === undefined) return;
        event.preventDefault();
        buttons[(i + step + buttons.length) % buttons.length].focus();
    });
    // leaving the skin tones with Tab closes them
    $('tones').addEventListener('focusout', (event) => {
        if (event.relatedTarget && !$('tones').contains(event.relatedTarget)) hideTones();
    });
    document.addEventListener('pointerdown', (event) => {
        if (!$('tones').hidden && !event.target.closest('#tones')) hideTones();
    });
    document.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') return;
        if (!$('tones').hidden) {
            hideTones(true);
            event.preventDefault();
        } else if (!$('settings').hidden) {
            closeSettings();
            event.preventDefault();
        } else if (state.editing) {
            stopEditing();
            drawRecent();
            event.preventDefault();
        }
    });

    $('edit').addEventListener('click', () => (state.editing ? stopEditing() : startEditing()));
    $('finish-edit').addEventListener('click', () => {
        stopEditing();
        drawRecent();
    });
    confirmButton($('clear-most-used'), async () => {
        state.mostUsed = [];
        await storage.set({mostUsed: []});
        stopEditing();
        updateTabs();
        selectTab('smileys');
    });

    $('open-settings').addEventListener('click', openSettings);
    $('close-settings').addEventListener('click', closeSettings);
    document.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => openPage(b.dataset.open)));
    $('review').addEventListener('click', () => openPage(store().review));
}

/** The columns of the grid: those of the settings, or in the sidebar as many as its width holds. */
function shownColumns() {
    if (!inSidebar) return state.v.columns;
    return getComputedStyle($('grid')).gridTemplateColumns.split(' ').filter(Boolean).length || state.v.columns;
}

/**
 * The sidebar stays open while the pop-up is used too: what the pop-up changes shows up here (a new most used emoji
 * at once, other settings by drawing the page again). Its own changes come back the same and are ignored.
 */
function followOtherViews() {
    ext.storage.onChanged.addListener((changes, area) => {
        if (area !== 'sync') return;
        if (changes.settings && JSON.stringify(normalise(changes.settings.newValue, uiLanguage)) !== JSON.stringify(state.settings)) {
            location.reload();
            return;
        }
        if (changes.mostUsed && !state.editing) {
            const list = cleanMostUsed(changes.mostUsed.newValue);
            if (JSON.stringify(list) === JSON.stringify(state.mostUsed)) return;
            state.mostUsed = list;
            updateTabs();
            if (state.tab === 'recent') drawRecent();
        }
    });
}

/** A button that asks "Are you sure?" on the first click and acts on the second (no confirm() in pop-ups). */
function confirmButton(button, action) {
    let armed = false;
    let label = '';
    button.addEventListener('click', async () => {
        if (!armed) {
            armed = true;
            label = button.textContent;
            button.textContent = t('button-sure');
            button.classList.add('primary');
            setTimeout(() => {
                if (armed) {
                    armed = false;
                    button.textContent = label;
                    button.classList.remove('primary');
                }
            }, 4000);
            return;
        }
        armed = false;
        button.textContent = label;
        await action();
    });
}

/* ---------------------------------------------------------------- settings */

let settingsBuilt = false;

/** index of the icon (extension-icon-<index + 1>.png) → the tile it needs: light for the dark icon, dark for the white one */
const ICON_TILES = {11: 'light', 12: 'dark'};

async function openSettings() {
    hideTones();
    if (!settingsBuilt) {
        await buildSettings();
        settingsBuilt = true;
    }
    fillSettings();
    $('settings').hidden = false;
    $('main').inert = true;
    $('close-settings').focus();
}

function closeSettings() {
    $('settings').hidden = true;
    $('main').inert = false;
    $('open-settings').focus();
}

async function save(next, {reload = false} = {}) {
    state.settings = normalise(next, uiLanguage);
    await saveSettings(state.settings);
    const before = state.v;
    state.v = view(state.settings);
    applyLook();
    if (reload || before.language !== state.v.language) {
        location.reload();
        return;
    }
    fillSettings();
    if (before.skinTone !== state.v.skinTone || before.columns !== state.v.columns) selectTab(state.tab);
}

async function buildSettings() {
    const language = $('set-language');
    LANGUAGES.map((code) => ({code, name: languageName(code)}))
        .sort((a, b) => a.name.localeCompare(b.name))
        .forEach(({code, name}) => language.append(new Option(name, code)));

    const toneBox = $('set-tone');
    ['✋', '✋🏻', '✋🏼', '✋🏽', '✋🏾', '✋🏿'].forEach((hand, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.dataset.value = i;
        b.textContent = hand;
        const label = t(['select-standard', 'select-light', 'select-medium-light', 'select-medium', 'select-medium-dark', 'select-dark'][i]);
        b.title = label;
        b.setAttribute('aria-label', label);
        toneBox.append(b);
    });

    // emoji style: the same emoji drawn with every font, like the skin tones
    const fontBox = $('set-font');
    // SavEmojis Color first (the default); the others keep their saved number
    ['savemojis', 'twemoji', 'notocoloremoji', 'openmojicolor', 'openmojiblack', 'default'].forEach((font) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.dataset.value = FONTS.indexOf(font);
        b.className = `font-${font}`;
        b.textContent = '😀';
        // Twemoji was "(Recommended)" in 3.x: the translations still say so, SavEmojis Color is now the recommended one
        let label = t(`select-${font}-emoji`);
        if (font === 'twemoji') label = label.replace(/\s*[(（][^)）]*[)）]\s*$/, '');
        b.title = label;
        b.setAttribute('aria-label', label);
        fontBox.append(b);
    });

    // emoji size: the same emoji at every size
    const sizeBox = $('set-size');
    ['very-small', 'small', 'normal', 'big', 'very-big'].forEach((size, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.dataset.value = i;
        b.textContent = '😀';
        b.style.fontSize = `${[14, 17, 20, 24, 28][i]}px`;
        const label = t(`select-${size}`);
        b.title = label;
        b.setAttribute('aria-label', label);
        sizeBox.append(b);
    });

    const icons = $('set-icon');
    for (let i = 0; i < ICONS; i++) {
        const b = document.createElement('button');
        b.type = 'button';
        b.dataset.value = i;
        // the last one is the Twemoji face of Emoji 3.x, kept for who prefers it
        b.setAttribute('aria-label', `${t('label-extension-icon')} ${i + 1}${i === ICONS - 1 ? ' (Twemoji)' : ''}`);
        b.title = b.getAttribute('aria-label');
        // the one-colour icons (12 dark, 13 white, for the toolbar themes) keep a tile they can be seen on, whatever the theme
        if (ICON_TILES[i]) b.classList.add(`tile-${ICON_TILES[i]}`);
        const img = document.createElement('img');
        img.src = `img/extension-icons/extension-icon-${i + 1}.png`;
        img.alt = '';
        b.append(img);
        icons.append(b);
    }

    // shortcut (Firefox and Thunderbird can change it from here)
    const modifiers = ['Ctrl', 'Alt', 'Ctrl+Alt', 'Ctrl+Shift', 'Alt+Shift'];
    let os = '';
    try { os = (await ext.runtime.getPlatformInfo()).os; } catch (error) { /* unknown */ }
    const suffix = os === 'mac' ? 'mac' : os === 'win' ? 'win' : 'linux';
    const modifierSelect = $('set-shortcut-modifier');
    modifiers.forEach((m) => modifierSelect.append(new Option(t(`label-${m.toLowerCase().replace('+', '-')}-${suffix}`), m)));
    const keySelect = $('set-shortcut-key');
    [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', 'Comma', 'Period'].forEach((k) => keySelect.append(new Option(k === 'Comma' ? ',' : k === 'Period' ? '.' : k, k)));
    if (!platform.shortcuts) {
        modifierSelect.disabled = true;
        keySelect.disabled = true;
        $('shortcut-note').hidden = false;
    }

    // events
    $('set-theme').addEventListener('click', (e) => {
        const b = e.target.closest('button');
        if (b) save({...state.settings, theme: Number(b.dataset.value)});
    });
    language.addEventListener('change', () => save({...state.settings, language: language.value}));
    fontBox.addEventListener('click', (e) => {
        const b = e.target.closest('button');
        if (b) save({...state.settings, font: Number(b.dataset.value)});
    });
    sizeBox.addEventListener('click', (e) => {
        const b = e.target.closest('button');
        if (b) save(withSize(state.settings, Number(b.dataset.value)));
    });
    $('set-columns').addEventListener('change', (e) => save({...state.settings, columns: Number(e.target.value) - LIMITS[state.settings.size].minColumns}));
    $('set-rows').addEventListener('change', (e) => save({...state.settings, rows: Number(e.target.value) - MIN_ROWS}));
    toneBox.addEventListener('click', (e) => {
        const b = e.target.closest('button');
        if (b) save({...state.settings, skin_tone: Number(b.dataset.value)});
    });
    $('set-auto-close').addEventListener('change', (e) => {
        const on = e.target.checked;
        save({...state.settings, auto_close: flag(on), multi_copy: on ? flag(false) : state.settings.multi_copy});
    });
    $('set-multi-copy').addEventListener('change', (e) => {
        const on = e.target.checked;
        state.copyText = '';
        $('copied-list').hidden = true;
        save({...state.settings, multi_copy: flag(on), auto_close: on ? flag(false) : state.settings.auto_close});
    });
    $('set-space').addEventListener('change', (e) => save({...state.settings, space_emoji: flag(e.target.checked)}));
    $('set-insert').addEventListener('change', async (e) => {
        let on = e.target.checked;
        if (on) on = await requestInsertPermissions().catch(() => false);
        e.target.checked = on;
        save({...state.settings, insert_directly_emoji: flag(on)});
    });
    if (platform.sidebar) {
        $('row-sidebar').hidden = false;
        $('set-sidebar').addEventListener('change', async (e) => {
            const on = e.target.checked;
            // from the pop-up, switching it on also opens the sidebar (now, while it is the person's click) and closes
            // the pop-up; in the sidebar itself it changes only what the toolbar button does
            const open = on && !inSidebar ? openSidebar().catch(() => {}) : null;
            await save({...state.settings, open_in_sidebar: flag(on)});
            if (open) {
                await open;
                window.close();
            }
        });
    }
    const shortcutChanged = async () => {
        const shortcut = `${modifierSelect.value}+${keySelect.value}`;
        if (await setShortcut(shortcut)) save({...state.settings, keyboard_shortcut: shortcut});
        else toast(t('error-importing'));
    };
    modifierSelect.addEventListener('change', shortcutChanged);
    keySelect.addEventListener('change', shortcutChanged);
    icons.addEventListener('click', (e) => {
        const b = e.target.closest('button');
        if (b) save({...state.settings, extension_icon: Number(b.dataset.value)});
    });

    $('export').addEventListener('click', exportData);
    $('import-open').addEventListener('click', () => {
        $('import-box').hidden = false;
        $('import-text').focus();
    });
    $('import-cancel').addEventListener('click', () => { $('import-box').hidden = true; });
    confirmButton($('import'), importData);
    confirmButton($('reset'), async () => {
        await save(defaults(uiLanguage), {reload: true});
    });
    confirmButton($('clear'), async () => {
        await storage.clear();
        location.reload();
    });

    const env = await environment();
    $('about').textContent = `Emoji ${platform.version} · ${store().abbr} · ${env.browser_name !== '--' ? env.browser_name + ' ' + env.browser_version : ''}`.replace(/ · $/, '');
}

async function fillSettings() {
    const s = state.settings;
    const v = state.v;
    $('set-theme').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.value) === s.theme)));
    $('set-language').value = LANGUAGES.includes(v.language) ? v.language : 'en';
    $('set-font').querySelectorAll('button').forEach((b) => {
        const on = Number(b.dataset.value) === s.font;
        b.setAttribute('aria-pressed', String(on));
        if (on) $('font-name').textContent = b.title;
    });
    $('label-font').textContent = t('label-font-family', {font_family: ''}).replace(/[:：]\s*$/, '').trim();
    $('set-size').querySelectorAll('button').forEach((b) => {
        const on = Number(b.dataset.value) === s.size;
        b.setAttribute('aria-pressed', String(on));
        if (on) $('size-name').textContent = b.title;
    });
    const limits = LIMITS[s.size];
    const columns = $('set-columns');
    columns.replaceChildren();
    for (let c = limits.minColumns; c <= limits.maxColumns; c++) columns.append(new Option(String(c), String(c)));
    columns.value = String(v.columns);
    const rows = $('set-rows');
    rows.replaceChildren();
    for (let r = MIN_ROWS; r <= limits.maxRows; r++) rows.append(new Option(String(r), String(r)));
    rows.value = String(v.rows);
    $('set-tone').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.value) === s.skin_tone)));
    $('set-auto-close').checked = v.autoClose;
    $('set-multi-copy').checked = v.multiCopy;
    $('set-space').checked = v.space;
    $('set-space').disabled = !v.multiCopy;
    $('set-sidebar').checked = v.sidebar;
    $('set-icon').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.value) === s.extension_icon)));

    const insertHere = await canInsert();
    const permitted = await hasInsertPermissions();
    $('set-insert').checked = v.insert && permitted;
    $('insert-note').hidden = insertHere;
    $('insert-note').textContent = insertHere ? '' : t('label-insert-not-here');

    const current = (await getShortcut()) || v.shortcut;
    const parts = current.split('+');
    const keyPart = parts.pop();
    const modifier = parts.join('+').replace('MacCtrl', 'Ctrl').replace('Command', 'Ctrl');
    if ([...$('set-shortcut-modifier').options].some((o) => o.value === modifier)) $('set-shortcut-modifier').value = modifier;
    if ([...$('set-shortcut-key').options].some((o) => o.value === keyPart)) $('set-shortcut-key').value = keyPart;
}

/* ---------------------------------------------------------------- export and import (the format of 3.x) */

async function exportData() {
    const env = await environment();
    const now = new Date();
    const data = {
        addon_info: {
            name: 'Emoji', version: platform.version, store_edition: store().abbr, os: env.os,
            browser_version: env.browser_version, browser_name: env.browser_name, developer: 'Saverio Morelli (Sav22999)',
            manifest_version: platform.manifestVersion,
            exported_date: {day: now.getDate(), month: now.getMonth() + 1, year: now.getFullYear()},
        },
        settings: state.settings,
        most_used_emojis: state.mostUsed,
    };
    await writeClipboard(JSON.stringify(data));
    toast(t('data-copied-clipboard-exported'));
}

async function importData() {
    let data;
    try {
        data = JSON.parse($('import-text').value);
        if (!data || typeof data !== 'object' || !data.settings || typeof data.settings !== 'object') throw new Error('settings');
    } catch (error) {
        toast(t('error-importing'));
        return;
    }
    const settings = normalise(data.settings, uiLanguage);
    const mostUsed = cleanMostUsed(Array.isArray(data.most_used_emojis) ? data.most_used_emojis : []).slice(0, MOST_USED_MAX);
    await storage.set({settings, mostUsed});
    if (settings.keyboard_shortcut) await setShortcut(settings.keyboard_shortcut);
    toast(t('data-imported'));
    setTimeout(() => location.reload(), 700);
}

/* ---------------------------------------------------------------- after opening: counters, release notes, messages */

async function afterOpen() {
    const c = state.counters;
    c.opened++;
    let review = c.review;
    if (review >= 0) review++;
    await storage.set({'opened-addon': c.opened, 'review-addon': review});

    // what's new: once per version, when there are notes for it; a fix release without notes of its own
    // (4.0.0.1) shows those of its version (4.0), unless they were already seen
    const notesOf = (v) => (typeof window.releaseNotes === 'function' ? window.releaseNotes(v) : '');
    let notesVersion = platform.version;
    if (!notesOf(notesVersion)) notesVersion = platform.version.split('.').slice(0, 2).join('.');
    const notes = notesOf(notesVersion);
    if (notes && c.releaseNotes !== notesVersion) {
        return showMessage(t('label-release-notes') + ' · Emoji ' + notesVersion, notes, [
            {label: t('button-hide'), primary: true, action: () => storage.set({release_notes: notesVersion})},
        ], true);
    }
    const milestones = [1000, 100000, 1000000, 10000000];
    if (milestones.includes(c.opened)) {
        return showMessage('😍', t('label-you-opened-this-addon-times', {times: c.opened.toLocaleString()}), [
            {label: t('button-buy-me-a-coffee'), primary: true, action: () => openPage('https://www.emojiaddon.com/donate/')},
            {label: t('button-maybe-another-time')},
        ]);
    }
    if (review >= 30) {
        return showMessage('🖋', t('label-review-the-addon', {store: store().name}), [
            {label: t('button-review-now'), primary: true, action: async () => { await storage.set({'review-addon': -1}); openPage(store().review); }},
            {label: t('button-review-later'), action: () => storage.set({'review-addon': 0})},
            {label: t('button-sorry-dont-want'), action: () => storage.set({'review-addon': -1})},
        ]);
    }
}

/** A sheet over the popup. html is used only for the release notes, which are part of the add-on itself. */
function showMessage(title, body, buttons, html = false) {
    $('message-title').textContent = title;
    const box = $('message-body');
    if (html) {
        const doc = new DOMParser().parseFromString(`<body>${body.replace(/\{\{emoji\}\}(.*?)\{\{\/emoji\}\}/g, '<span class="emoji-text">$1</span>')}</body>`, 'text/html');
        doc.querySelectorAll('script, style, iframe, object').forEach((el) => el.remove());
        doc.querySelectorAll('*').forEach((el) => [...el.attributes].forEach((a) => { if (/^on/i.test(a.name)) el.removeAttribute(a.name); }));
        box.replaceChildren(...doc.body.childNodes);
        box.querySelectorAll('a[href]').forEach((a) => a.addEventListener('click', (e) => {
            e.preventDefault();
            openPage(a.href, a.classList.contains('close-popup'));
        }));
    } else {
        const p = document.createElement('p');
        p.textContent = body;
        box.replaceChildren(p);
    }
    const row = $('message-buttons');
    row.replaceChildren();
    for (const b of buttons) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'button' + (b.primary ? ' primary' : '');
        button.textContent = b.label;
        button.addEventListener('click', async () => {
            if (b.action) await b.action();
            $('message').hidden = true;
            $('main').inert = false;
            $('search').focus();
        });
        row.append(button);
    }
    $('message').hidden = false;
    $('main').inert = true;
    row.querySelector('button')?.focus();
}
