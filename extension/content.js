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
    "What's New":"מה חדש","Billing":"חיוב","Subscriptions":"מינויים","Gift Inventory":"מלאי מתנות",
    "Download Apps":"הורדת יישומים","Support":"תמיכה","What's happening?":"מה קורה?",
    "Upload a File":"העלאת קובץ","Choose a file":"בחירת קובץ","Browse":"עיון","Copy Link":"העתקת קישור",
    "Open Link":"פתיחת קישור","Reply to Message":"תגובה להודעה","Forward":"העברה","Delete":"מחיקה",
    "Edit":"עריכה","More":"עוד","Unread":"לא נקרא","Mentions":"אזכורים",
    "Mark as Read":"סימון כנקרא","Notification Settings":"הגדרות התראות","Server Mute":"השתקת שרת",
    "Browse Channels":"עיון בערוצים","Text Channels":"ערוצי טקסט","Voice Channels":"ערוצי קול",
    "Create Invite":"יצירת הזמנה","Copy Message Link":"העתקת קישור להודעה",
    "User Settings":"הגדרות משתמש","Change Nickname":"שינוי כינוי","Show All":"הצגת הכול",
    "Show Less":"הצגת פחות","Recently Played":"שוחקו לאחרונה","Active Now":"פעילים עכשיו",
    "No Friends Online":"אין חברים מחוברים","Start a Conversation":"התחלת שיחה",
    "Send a gift":"שליחת מתנה","Nitro":"Nitro","Upload":"העלאה","Remove":"הסרה",
    "Enable":"הפעלה","Disable":"השבתה","On":"פעיל","Off":"כבוי","Enabled":"מופעל","Disabled":"מושבת",
    "Copy":"העתקה","Paste":"הדבקה","Cut":"גזירה","Select All":"בחירת הכול",
    "New Message":"הודעה חדשה","Group Message":"הודעה קבוצתית","Create Group":"יצירת קבוצה",
    "Add Friends":"הוספת חברים","Invite to Server":"הזמנה לשרת","Server Discovery":"גילוי שרתים",
    "Community":"קהילה","Safety Setup":"הגדרות בטיחות","Roles & Permissions":"תפקידים והרשאות",
    "Default Notifications":"התראות ברירת מחדל","Only @mentions":"אזכורים בלבד",
    "All Messages":"כל ההודעות","Nothing":"ללא","Never":"אף פעם","Always":"תמיד",
    "Privacy":"פרטיות","Accessibility":"נגישות","Text & Images":"טקסט ותמונות",
    "Voice & Video":"קול ווידאו","Activity Privacy":"פרטיות פעילות","Registered Games":"משחקים רשומים",
    "Connections":"חיבורים","Authorized Apps":"יישומים מורשים","HypeSquad":"HypeSquad",
    "What's New":"מה חדש","Billing":"חיוב","Subscriptions":"מינויים","Gift Inventory":"מלאי מתנות"
  };

  const SKIP = "[role=article],[role=log],[data-list-item-id*='message'],[class*='messageContent'],[class*='markup'],[contenteditable=true],[role=textbox],textarea,input,pre,code,[translate=no]";
  const LABELS = "button,[role=button],[role=menuitem],[role=tab],[role=option],[role=treeitem],label,h1,h2,h3,h4,h5,h6,[data-list-item-id*='channels'],[data-list-item-id*='guilds']";
  let enabled = true;
  let observer;
  const originals = new WeakMap();

  function translateElement(el) {
    if (!(el instanceof Element) || el.closest(SKIP)) return;
    if (el.matches(LABELS)) {
      for (const attr of ["aria-label","title","placeholder"]) {
        const val = el.getAttribute(attr);
        if (val && dictionary[val.trim()]) {
          if (!originals.has(el)) originals.set(el, {});
          const saved = originals.get(el);
          if (!(attr in saved)) saved[attr] = val;
          el.setAttribute(attr, dictionary[val.trim()]);
        }
      }
      if (el.matches("button,[role=button],[role=menuitem],[role=tab],[role=option],[role=treeitem],label")) {
        el.classList.add("discord-il-hebrew");
      }
    }
    for (const node of el.childNodes) {
      if (node.nodeType === Node.TEXT_NODE) {
        const raw = node.nodeValue || "";
        const key = raw.trim();
        if (!key || !dictionary[key] || !node.parentElement || node.parentElement.closest(SKIP) || !node.parentElement.closest(LABELS)) continue;
        if (!node.__discordILOriginal) node.__discordILOriginal = raw;
        node.nodeValue = raw.replace(key, dictionary[key]);
        node.parentElement.classList.add("discord-il-hebrew");
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        translateElement(node);
      }
    }
  }

  function restoreElement(el) {
    document.querySelectorAll(".discord-il-hebrew").forEach(n => n.classList.remove("discord-il-hebrew"));
    // Text nodes are restored only when we have retained their original value.
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const n = walker.currentNode;
      if (n.__discordILOriginal) { n.nodeValue = n.__discordILOriginal; delete n.__discordILOriginal; }
    }
    document.querySelectorAll(LABELS).forEach(n => {
      const saved = originals.get(n);
      if (saved) for (const [attr, value] of Object.entries(saved)) n.setAttribute(attr, value);
    });
  }

  function countUnread() {
    const candidates = [...document.querySelectorAll("[aria-label],[data-count], [class*='numberBadge'],[class*='unread']")];
    let total = 0;
    for (const el of candidates) {
      if (el.closest(SKIP)) continue;
      const label = (el.getAttribute("aria-label") || "") + " " + (el.textContent || "");
      const m = label.match(/(\\d+)\\s*(?:unread|new|התראות|הודעות)/i) || label.match(/(?:unread|new|התראות|הודעות)\\s*(\\d+)/i);
      if (m) total = Math.max(total, Number(m[1]) || 0);
      const badge = el.getAttribute("data-count");
      if (badge && /^\\d+$/.test(badge)) total = Math.max(total, Number(badge));
    }
    return total;
  }

  let lastBadge = -1;
  function updateFaviconBadge() {
    const count = countUnread();
    if (count === lastBadge) return;
    lastBadge = count;
    const link = document.querySelector("link[rel~='icon']") || (() => {
      const l = document.createElement("link"); l.rel = "icon"; document.head.append(l); return l;
    })();
    const base = document.createElement("canvas");
    base.width = base.height = 64;
    const ctx = base.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#5865f2"; ctx.beginPath(); ctx.arc(32,32,29,0,Math.PI*2); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "bold 30px Arial"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("D",32,34);
    if (count > 0) {
      ctx.fillStyle = "#f23f43"; ctx.beginPath(); ctx.arc(49,15,14,0,Math.PI*2); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.font = "bold 15px Arial"; ctx.fillText(count > 99 ? "99+" : String(count),49,15);
    }
    link.href = base.toDataURL("image/png");
  }

  async function init() {
    const stored = await chrome.storage.local.get({ discordILEnabled: true });
    enabled = stored.discordILEnabled;
    if (enabled) translateElement(document.body);
    updateFaviconBadge();
    observer = new MutationObserver(records => {
      for (const record of records) {
        if (enabled) {
          if (record.type === "childList") record.addedNodes.forEach(n => n.nodeType === 1 ? translateElement(n) : n.nodeType === 3 && translateElement(n.parentElement));
          if (record.type === "characterData" && record.target.parentElement) translateElement(record.target.parentElement);
        }
      }
      updateFaviconBadge();
    });
    observer.observe(document.body, {subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:["aria-label","data-count","class"]});
    chrome.storage.onChanged.addListener(changes => {
      if (changes.discordILEnabled) {
        enabled = changes.discordILEnabled.newValue;
        if (enabled) translateElement(document.body); else restoreElement(document.body);
      }
    });
  }

  init();
})();
