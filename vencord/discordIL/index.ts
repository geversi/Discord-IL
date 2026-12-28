/*
 * Discord IL — Hebrew localization for Vencord
 * SPDX-License-Identifier: GPL-3.0-or-later
 */
import { definePluginSettings } from "@api/Settings";
import definePlugin, { OptionType } from "@utils/types";

const settings = definePluginSettings({
    translateInterface: {
        type: OptionType.BOOLEAN,
        description: "תרגום רכיבי הממשק לעברית",
        default: true
    },
    rightToLeftLabels: {
        type: OptionType.BOOLEAN,
        description: "יישור רכיבי ממשק בעברית מימין לשמאל",
        default: true
    },
    repairDirectMessageIcons: {
        type: OptionType.BOOLEAN,
        description: "תיקון נראות סמלי ההודעות הישירות",
        default: true
    }
});

const dictionary: Record<string, string> = {
    "Friends": "חברים",
    "Online": "מחוברים",
    "All": "הכול",
    "Pending": "בהמתנה",
    "Blocked": "חסומים",
    "Add Friend": "הוספת חבר",
    "Direct Messages": "הודעות ישירות",
    "User Settings": "הגדרות משתמש",
    "Settings": "הגדרות",
    "My Account": "החשבון שלי",
    "Notifications": "התראות",
    "Appearance": "מראה",
    "Language": "שפה",
    "Log Out": "התנתקות",
    "Search": "חיפוש",
    "Cancel": "ביטול",
    "Save": "שמירה",
    "Save Changes": "שמירת שינויים",
    "Done": "סיום",
    "Close": "סגירה",
    "Back": "חזרה",
    "Next": "הבא",
    "Delete Message": "מחיקת הודעה",
    "Edit Message": "עריכת הודעה",
    "Reply": "תגובה",
    "Copy Text": "העתקת טקסט",
    "Pin Message": "הצמדת הודעה",
    "Add Reaction": "הוספת תגובה",
    "Mute": "השתקה",
    "Unmute": "ביטול השתקה",
    "Deafen": "השבתת שמע",
    "Invite People": "הזמנת אנשים",
    "Create Channel": "יצירת ערוץ",
    "Server Settings": "הגדרות שרת",
    "Leave Server": "עזיבת השרת",
    "Join Voice": "הצטרפות לשיחה קולית",
    "Mark As Read": "סימון כנקרא",
    "Inbox": "תיבת דואר נכנס",
    "Help": "עזרה",
    "Select a Language": "בחירת שפה",
    "Language & Time": "שפה ושעה",
    "Message": "הודעה",
    "Send Message": "שליחת הודעה",
    "Add a Server": "הוספת שרת",
    "Explore Discoverable Servers": "גילוי שרתים",
    "Create a Server": "יצירת שרת",
    "No one's around to play with Wumpus.": "אין כאן אף אחד לשחק עם וומפוס.",
    "User Profile": "פרופיל משתמש",
    "Copy Username": "העתקת שם משתמש",
    "Copy User ID": "העתקת מזהה משתמש",
    "Remove Friend": "הסרת חבר",
    "Block": "חסימה",
    "Unblock": "ביטול חסימה",
    "Report": "דיווח",
    "Start Video Call": "התחלת שיחת וידאו",
    "Start Voice Call": "התחלת שיחה קולית",
    "Create Group DM": "יצירת קבוצה פרטית",
    "New Group DM": "קבוצה פרטית חדשה",
    "Today": "היום",
    "Yesterday": "אתמול",
    "Members": "חברים",
    "Channels": "ערוצים",
    "Roles": "תפקידים",
    "Integrations": "אינטגרציות",
    "Overview": "סקירה כללית",
    "Permissions": "הרשאות",
    "Audit Log": "יומן ביקורת",
    "Invites": "הזמנות",
    "Bans": "חסומים",
    "Emoji": "אימוג׳י",
    "Stickers": "מדבקות",
    "Sounds": "צלילים",
    "Privacy & Safety": "פרטיות ובטיחות",
    "Connections": "חיבורים",
    "Authorized Apps": "יישומים מורשים",
    "Devices": "מכשירים",
    "Keybinds": "קיצורי מקלדת",
    "Game Overlay": "שכבת משחק",
    "Streamer Mode": "מצב סטרימר",
    "What's New": "מה חדש",
    "Nitro": "Nitro",
    "Billing": "חיוב",
    "Subscriptions": "מינויים",
    "Gift Inventory": "מלאי מתנות",
    "Download Apps": "הורדת יישומים",
    "Support": "תמיכה",
    "What's happening?": "מה קורה?",
    "Upload a File": "העלאת קובץ",
    "Choose a file": "בחירת קובץ",
    "Browse": "עיון",
    "Copy Link": "העתקת קישור",
    "Open Link": "פתיחת קישור",
    "Reply to Message": "תגובה להודעה",
    "Forward": "העברה",
    "Delete": "מחיקה",
    "Edit": "עריכה",
    "More": "עוד",
    "Unread": "לא נקרא",
    "Mentions": "אזכורים",
    "Mark as Read": "סימון כנקרא",
    "Notification Settings": "הגדרות התראות",
    "Server Mute": "השתקת שרת",
    "Browse Channels": "עיון בערוצים",
    "Text Channels": "ערוצי טקסט",
    "Voice Channels": "ערוצי קול",
    "Create Invite": "יצירת הזמנה",
    "Copy Message Link": "העתקת קישור להודעה",
    "Change Nickname": "שינוי כינוי",
    "Show All": "הצגת הכול",
    "Show Less": "הצגת פחות",
    "Recently Played": "שוחקו לאחרונה",
    "Active Now": "פעילים עכשיו",
    "No Friends Online": "אין חברים מחוברים",
    "Start a Conversation": "התחלת שיחה",
    "Send a gift": "שליחת מתנה",
    "Upload": "העלאה",
    "Remove": "הסרה",
    "Enable": "הפעלה",
    "Disable": "השבתה",
    "On": "פעיל",
    "Off": "כבוי",
    "Enabled": "מופעל",
    "Disabled": "מושבת",
    "Copy": "העתקה",
    "Paste": "הדבקה",
    "Cut": "גזירה",
    "Select All": "בחירת הכול",
    "New Message": "הודעה חדשה",
    "Group Message": "הודעה קבוצתית",
    "Create Group": "יצירת קבוצה",
    "Add Friends": "הוספת חברים",
    "Invite to Server": "הזמנה לשרת",
    "Server Discovery": "גילוי שרתים",
    "Community": "קהילה",
    "Safety Setup": "הגדרות בטיחות",
    "Roles & Permissions": "תפקידים והרשאות",
    "Default Notifications": "התראות ברירת מחדל",
    "Only @mentions": "אזכורים בלבד",
    "All Messages": "כל ההודעות",
    "Nothing": "ללא",
    "Never": "אף פעם",
    "Always": "תמיד",
    "Privacy": "פרטיות",
    "Accessibility": "נגישות",
    "Text & Images": "טקסט ותמונות",
    "Voice & Video": "קול ווידאו",
    "Activity Privacy": "פרטיות פעילות",
    "Registered Games": "משחקים רשומים"
};

const INTERACTIVE = "button,[role=button],[role=menuitem],[role=tab],[role=option],[role=treeitem],[role=tooltip],label,h1,h2,h3,h4,h5,h6,[data-list-item-id*='channels'],[data-list-item-id*='guilds']";
const SKIP = "[role=article],[role=log],[data-list-item-id*='message'],[class*='messageContent'],[class*='markup'],[contenteditable=true],[role=textbox],textarea,input,pre,code,[translate=no]";

let observer: MutationObserver | undefined;
let style: HTMLStyleElement | undefined;

function translateText(node: Text) {
    const parent = node.parentElement;
    if (!parent || parent.closest(SKIP) || !parent.closest(INTERACTIVE)) return;
    const original = node.data;
    const key = original.trim();
    const translated = dictionary[key];
    if (!translated || translated === key) return;
    node.data = original.replace(key, translated);
    if (settings.store.rightToLeftLabels && parent.isConnected) {
        parent.setAttribute("dir", "rtl");
        parent.style.textAlign = "right";
    }
}

function scan(root: Node) {
    if (root instanceof Text) {
        translateText(root);
        return;
    }
    if (!(root instanceof Element) || root.closest(SKIP)) return;

    if (root.matches(INTERACTIVE)) {
        for (const attr of ["aria-label", "title", "placeholder"]) {
            const value = root.getAttribute(attr);
            if (value && dictionary[value.trim()]) {
                root.setAttribute(attr, dictionary[value.trim()]);
            }
        }
    }
    root.childNodes.forEach(scan);
}

function applyStyles() {
    style?.remove();
    style = document.createElement("style");
    style.id = "discord-il-vencord-styles";
    style.textContent = `
        ${settings.store.repairDirectMessageIcons ? `
        nav [aria-label*="Direct Messages" i] svg,
        nav [aria-label*="Messages" i] svg,
        [data-list-item-id*="private-channels"] svg,
        #private-channels svg {
            display: block !important;
            visibility: visible !important;
            opacity: 1 !important;
        }
        nav [aria-label*="Direct Messages" i] svg *,
        nav [aria-label*="Messages" i] svg * {
            visibility: visible !important;
            opacity: 1 !important;
        }` : ""}
    `;
    document.head?.append(style);
}

function startObserver() {
    if (!document.body || observer) return;
    if (settings.store.translateInterface) scan(document.body);
    applyStyles();
    observer = new MutationObserver(mutations => {
        if (!settings.store.translateInterface) return;
        for (const mutation of mutations) {
            if (mutation.type === "childList") mutation.addedNodes.forEach(scan);
            else if (mutation.type === "characterData") translateText(mutation.target as Text);
            else if (mutation.target instanceof Element) scan(mutation.target);
        }
    });
    observer.observe(document.body, {
        subtree: true,
        childList: true,
        characterData: true,
        attributes: true,
        attributeFilter: ["aria-label", "title", "placeholder"]
    });
}

function stopObserver() {
    observer?.disconnect();
    observer = undefined;
    style?.remove();
    style = undefined;
}

export default definePlugin({
    name: "DiscordIL",
    description: "שכבת ממשק עברית ל-Discord עם תיקוני נראות.",
    settings,
    // TODO: Replace 0n with the maintainer Discord user ID before publishing.
    authors: [{ name: "Discord IL", id: 0n }],
    start() {
        if (document.readyState === "loading") {
            document.addEventListener("DOMContentLoaded", startObserver, { once: true });
        } else {
            startObserver();
        }
    },
    stop() {
        stopObserver();
    }
});
