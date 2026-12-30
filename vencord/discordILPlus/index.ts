/*
 * Discord IL Plus: the extension's full dictionary for Vencord, applied before paint.
 * Copy extension/extra.js into this folder before building.
 * SPDX-License-Identifier: GPL-3.0-or-later
 */
import "./extra.js";

import definePlugin from "@utils/types";

const SKIP = "[role='article'],[role='log'],[data-list-item-id*='message'],[class*='messageContent'],[class*='markup'],[contenteditable='true'],[role='textbox'],textarea,input,pre,code,script,style,[translate='no']";
const CONTROLS = "button,label,h1,h2,h3,h4,h5,h6,li,legend,th,[role='button'],[role='menuitem'],[role='menu'],[role='tab'],[role='tooltip'],[role='switch'],[role='option'],[role='treeitem'],[role='listitem'],[role='radio'],[role='group'],[role='dialog']";

let observer: MutationObserver | undefined;
let undo: { node: Text; restore(): void; }[] = [];

function translate(node: Text) {
    const words: Record<string, string> = (globalThis as any).discordILExtra ?? {};
    const parent = node.parentElement;
    const key = node.data.trim();
    const out = words[key];
    if (!out || out === key || !parent || parent.closest(SKIP)) return;
    if (parent.closest("li,[role='listitem']")?.querySelector("time")) return;
    if (!key.includes(" ") && !parent.closest(CONTROLS)) return;
    const original = node.data;
    const changed = original.replace(key, /[.!?:]$/.test(out) ? out + "\u200F" : out);
    node.data = changed;
    undo.push({ node, restore: () => { if (node.data === changed) node.data = original; } });
}

function scan(root: Node) {
    if (root instanceof Text) return translate(root);
    if (root instanceof Element) root.childNodes.forEach(scan);
}

export default definePlugin({
    name: "DiscordILPlus",
    description: "תרגום עברית מורחב לממשק Discord, בלי הבהוב באנגלית.",
    authors: [{ name: "Discord IL", id: 0n }],
    start() {
        observer = new MutationObserver(records => {
            for (const record of records) {
                if (record.type === "characterData") scan(record.target);
                else record.addedNodes.forEach(scan);
            }
            if (undo.length > 3000) undo = undo.filter(entry => entry.node.isConnected);
        });
        observer.observe(document.body, { subtree: true, childList: true, characterData: true });
        scan(document.body);
    },
    stop() {
        observer?.disconnect();
        undo.forEach(entry => entry.restore());
        undo = [];
    }
});
