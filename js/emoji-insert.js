/*
 * Emoji 4.0 — injected into the active tab (all its frames) when "insert directly" is on.
 * Only the frame whose focused element is a text field writes; the page's own undo, input events and formatting are kept.
 */
(() => {
    if (window.__emojiAddonInsert) return;

    const TEXT_INPUTS = /^(text|search|url|tel|email|password)$/i;

    function focused() {
        let el = document.activeElement;
        while (el && el.shadowRoot && el.shadowRoot.activeElement) el = el.shadowRoot.activeElement;
        return el;
    }

    function insertIntoField(el, text) {
        if (el.readOnly || el.disabled) return false;
        el.focus({preventScroll: true});
        try {
            if (document.execCommand('insertText', false, text)) return true;   // keeps the undo history and fires input
        } catch (error) { /* not supported here */ }
        try {
            const start = el.selectionStart ?? el.value.length;
            const end = el.selectionEnd ?? start;
            el.setRangeText(text, start, end, 'end');
        } catch (error) {
            el.value += text;                                                   // email and other fields without a selection
        }
        el.dispatchEvent(new InputEvent('input', {bubbles: true, inputType: 'insertText', data: text}));
        return true;
    }

    function insertIntoEditable(el, text) {
        try {
            if (document.execCommand('insertText', false, text)) return true;
        } catch (error) { /* not supported here */ }
        const selection = window.getSelection();
        if (!selection || !selection.rangeCount) return false;
        const range = selection.getRangeAt(0);
        if (!el.contains(range.commonAncestorContainer) && document.designMode !== 'on') return false;
        range.deleteContents();
        const node = document.createTextNode(text);
        range.insertNode(node);
        range.setStartAfter(node);
        range.collapse(true);
        selection.removeAllRanges();
        selection.addRange(range);
        el.dispatchEvent(new InputEvent('input', {bubbles: true, inputType: 'insertText', data: text}));
        return true;
    }

    window.__emojiAddonInsert = (text) => {
        if (typeof text !== 'string' || !text) return false;
        const el = focused();
        if (!el || el.tagName === 'IFRAME' || el.tagName === 'FRAME') return false;   // the frame inside writes, not this one
        if (el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && TEXT_INPUTS.test(el.type || 'text'))) return insertIntoField(el, text);
        if (el.isContentEditable || document.designMode === 'on') return insertIntoEditable(el, text);
        return false;
    };
})();
