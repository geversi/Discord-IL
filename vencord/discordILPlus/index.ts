/*
 * Discord IL Plus: runs the browser extension's own scripts inside Vencord.
 * install.ps1 copies them from the extension folder into this folder.
 * SPDX-License-Identifier: GPL-3.0-or-later
 */
import * as DataStore from "@api/DataStore";
import definePlugin from "@utils/types";

// The extension scripts expect chrome.storage, so provide a small stand-in.
function provideStorage() {
    const w = window as any;
    w.chrome ??= {};
    if (w.chrome.storage) return;
    const listeners: ((changes: any) => void)[] = [];
    w.chrome.storage = {
        local: {
            // Discord stays untouched until Hebrew is chosen in the language list.
            get: async (defaults: any) => ({
                ...defaults,
                ...("discordILEnabled" in defaults && { discordILEnabled: false }),
                ...await DataStore.get("DiscordIL")
            }),
            set: async (values: any) => {
                await DataStore.set("DiscordIL", { ...await DataStore.get("DiscordIL"), ...values });
                const changes = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, { newValue: v }]));
                listeners.forEach(listener => listener(changes));
            }
        },
        onChanged: { addListener: (listener: (changes: any) => void) => listeners.push(listener) }
    };
}

export default definePlugin({
    name: "DiscordILPlus",
    description: "עברית מלאה לממשק Discord: תרגום, לוגו ועברית בבורר השפות.",
    authors: [{ name: "Discord IL", id: 0n }],
    requiresRestart: true,
    async start() {
        provideStorage();
        // The logo goes first, so a problem elsewhere cannot block it.
        await import("./branding.js");
        await import("./extra.js");
        await import("./extra2.js");
        await import("./fix.js");
        await import("./list.js");
        await import("./instant.js");
        await import("./content.js");
        await import("./settings.js");
    }
});
