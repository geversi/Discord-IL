(() => {
  "use strict";
  if (window.__discordILLoaded) return;
  window.__discordILLoaded = true;

  const dictionary = {
    "Friends":"חברים","Online":"מחוברים","All":"הכול","Pending":"בהמתנה","Blocked":"חסומים",
    "Add Friend":"הוספת חבר","Direct Messages":"הודעות ישירות","User Settings":"הגדרות משתמש",
    "Settings":"הגדרות","My Account":"החשבון שלי","Notifications":"התראות","Appearance":"מראה",
    "Language":"שפה","Log Out":"התנתקות","Search":"חיפוש","Cancel":"ביטול","Save":"שמירה",
    "Save Changes":"שמירת שינויים","Done":"סיום","Close":"סגירה","Back":"חזרה","Next":"הבא",
    "Delete Message":"מחיקת הודעה","Edit Message":"עריכת הודעה","Reply":"תגובה","Copy Text":"העתקת טקסט",
    "Pin Message":"הצמדת הודעה","Add Reaction":"הוספת תגובה","Mute":"השתקה","Unmute":"ביטול השתקה",
    "Deafen":"השבתת שמע","Invite People":"הזמנת אנשים","Create Channel":"יצירת ערוץ",
    "Server Settings":"הגדרות שרת","Leave Server":"עזיבת השרת","Join Voice":"הצטרפות לשיחה קולית",
    "Mark As Read":"סימון כנקרא","Inbox":"תיבת דואר נכנס","Help":"עזרה","Select a Language":"בחירת שפה",
    "Language & Time":"שפה ושעה","Message":"הודעה","Send Message":"שליחת הודעה","Add a Server":"הוספת שרת",
    "Explore Discoverable Servers":"גילוי שרתים","Create a Server":"יצירת שרת",
    "No one's around to play with Wumpus.":"אין כאן אף אחד לשחק עם וומפוס.",
    "User Profile":"פרופיל משתמש","Copy Username":"העתקת שם משתמש","Copy User ID":"העתקת מזהה משתמש",
    "Remove Friend":"הסרת חבר","Block":"חסימה","Unblock":"ביטול חסימה","Report":"דיווח",
    "Start Video Call":"התחלת שיחת וידאו","Start Voice Call":"התחלת שיחה קולית",
    "Create Group DM":"יצירת קבוצה פרטית","New Group DM":"קבוצה פרטית חדשה","Today":"היום",
    "Yesterday":"אתמול","Members":"חברים","Channels":"ערוצים","Roles":"תפקידים",
    "Integrations":"אינטגרציות","Overview":"סקירה כללית","Permissions":"הרשאות",
    "Audit Log":"יומן ביקורת","Invites":"הזמנות","Bans":"חסומים","Emoji":"אימוג׳י",
    "Stickers":"מדבקות","Sounds":"צלילים","Privacy & Safety":"פרטיות ובטיחות",
    "Connections":"חיבורים","Authorized Apps":"יישומים מורשים","Devices":"מכשירים",
    "Keybinds":"קיצורי מקלדת","Game Overlay":"שכבת משחק","Streamer Mode":"מצב סטרימר",
    "What's New":"מה חדש","Nitro":"Nitro","Billing":"חיוב","Subscriptions":"מינויים",
    "Gift Inventory":"מלאי מתנות","Download Apps":"הורדת יישומים","Support":"תמיכה",
    "What's happening?":"מה קורה?","Upload a File":"העלאת קובץ","Choose a file":"בחירת קובץ",
    "Browse":"עיון","Copy Link":"העתקת קישור","Open Link":"פתיחת קישור",
    "Reply to Message":"תגובה להודעה","Forward":"העברה","Delete":"מחיקה","Edit":"עריכה",
    "More":"עוד","Unread":"לא נקרא","Mentions":"אזכורים","Mark as Read":"סימון כנקרא",
    "Notification Settings":"הגדרות התראות","Server Mute":"השתקת שרת",
    "Browse Channels":"עיון בערוצים","Text Channels":"ערוצי טקסט","Voice Channels":"ערוצי קול",
    "Create Invite":"יצירת הזמנה","Copy Message Link":"העתקת קישור להודעה",
    "Change Nickname":"שינוי כינוי","Show All":"הצגת הכול","Show Less":"הצגת פחות",
    "Recently Played":"שוחקו לאחרונה","Active Now":"פעילים עכשיו",
    "No Friends Online":"אין חברים מחוברים","Start a Conversation":"התחלת שיחה",
    "Send a gift":"שליחת מתנה","Upload":"העלאה","Remove":"הסרה","Enable":"הפעלה",
    "Disable":"השבתה","On":"פעיל","Off":"כבוי","Enabled":"מופעל","Disabled":"מושבת",
    "Copy":"העתקה","Paste":"הדבקה","Cut":"גזירה","Select All":"בחירת הכול",
    "New Message":"הודעה חדשה","Group Message":"הודעה קבוצתית","Create Group":"יצירת קבוצה",
    "Add Friends":"הוספת חברים","Invite to Server":"הזמנה לשרת","Server Discovery":"גילוי שרתים",
    "Community":"קהילה","Safety Setup":"הגדרות בטיחות","Roles & Permissions":"תפקידים והרשאות",
    "Default Notifications":"התראות ברירת מחדל","Only @mentions":"אזכורים בלבד",
    "All Messages":"כל ההודעות","Nothing":"ללא","Never":"אף פעם","Always":"תמיד",
    "Privacy":"פרטיות","Accessibility":"נגישות","Text & Images":"טקסט ותמונות",
    "Voice & Video":"קול ווידאו","Activity Privacy":"פרטיות פעילות","Registered Games":"משחקים רשומים"
  };
  Object.assign(dictionary, { ...globalThis.discordILExtra, ...dictionary });

  const INTERACTIVE = "button,[role='button'],[role='menuitem'],[role='tab'],[role='option'],[role='treeitem'],label,h1,h2,h3,h4,h5,h6,[data-list-item-id*='channels'],[data-list-item-id*='guilds']";
  const SKIP = "[role='article'],[role='log'],[data-list-item-id*='message'],[class*='messageContent'],[class*='markup'],[contenteditable='true'],[role='textbox'],textarea,input,pre,code,[translate='no']";
  let enabled = true;
  let observer;
  const originalText = new WeakMap();

  function translateLabel(el) {
    if (!(el instanceof Element) || el.closest(SKIP)) return;
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!node.parentElement || node.parentElement.closest(SKIP)) continue;
      const original = originalText.get(node) ?? node.nodeValue ?? "";
      const key = original.trim();
      const translated = dictionary[key];
      if (!translated) continue;
      originalText.set(node, original);
      node.nodeValue = original.replace(key, translated);
    }
  }

  function scan(root) {
    if (!enabled || !root) return;
    if (root.nodeType === Node.TEXT_NODE) {
      const parent = root.parentElement;
      const label = parent?.closest(INTERACTIVE);
      if (label) translateLabel(label);
      return;
    }
    if (!(root instanceof Element) && root !== document) return;
    if (root instanceof Element && root.closest(SKIP)) return;
    if (root instanceof Element && root.matches(INTERACTIVE)) translateLabel(root);
    root.querySelectorAll?.(INTERACTIVE).forEach(translateLabel);
  }

  function restore() {
    for (const [node, original] of []) node.nodeValue = original;
    // Restore only text nodes currently present in the document.
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const original = originalText.get(node);
      if (original !== undefined) {
        node.nodeValue = original;
        originalText.delete?.(node);
      }
    }
  }

  async function init() {
    const stored = await chrome.storage.local.get({ discordILEnabled: true });
    enabled = Boolean(stored.discordILEnabled);
    if (enabled) scan(document.body);

    // Observe inserted UI only. Do not observe text/attribute changes: Discord
    // updates those constantly and observing them can create render loops.
    observer = new MutationObserver(records => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node.nodeType === Node.ELEMENT_NODE) scan(node);
        }
      }
    });
    observer.observe(document.body, { subtree: true, childList: true });

    chrome.storage.onChanged.addListener(changes => {
      if (!changes.discordILEnabled) return;
      enabled = Boolean(changes.discordILEnabled.newValue);
      if (enabled) scan(document.body);
      else restore();
    });
  }

  init().catch(error => console.error("[Discord IL] initialization failed:", error));
})();
