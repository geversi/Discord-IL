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


  // Add Hebrew as a first-class-looking choice inside Discord's existing
  // language picker. Selecting it enables this extension's Hebrew layer;
  // Discord itself does not ship an official Hebrew locale.
  let hebrewLanguageSelected = false;
  const HEBREW_OPTION = "[data-discord-il-hebrew-option='true']";


  // Mirror unread count on the tab while retaining Discord's own favicon.
  let faviconOriginal = null;
  let faviconCount = -1;
  let faviconTimer;
  function readUnreadCount() {
    let count = 0;
    document.querySelectorAll('[class*="numberBadge"],[aria-label*="unread" i],[aria-label*="notification" i]').forEach(el => {
      const label = (el.getAttribute("aria-label") || "") + " " + (el.textContent || "");
      const match = label.match(/(?:^|\D)(\d{1,3})(?:\D|$)/);
      if (match) count = Math.max(count, Number(match[1]) || 0);
      else if (/unread|notification/i.test(label)) count = Math.max(count, 1);
    });
    return count;
  }
  function updateFaviconBadge() {
    const link = document.querySelector('link[rel~="icon"]');
    if (!link) return;
    if (faviconOriginal === null) faviconOriginal = link.href;
    const count = readUnreadCount();
    if (count === faviconCount) return;
    faviconCount = count;
    if (count <= 0) { link.href = faviconOriginal; return; }
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onload = () => {
      if (faviconCount !== count || !link.isConnected) return;
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 64;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(image, 0, 0, 64, 64);
      ctx.fillStyle = "#f23f43";
      ctx.beginPath(); ctx.arc(49, 15, 14, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.font = "bold 15px Arial";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(count > 99 ? "99+" : String(count), 49, 15);
      link.href = canvas.toDataURL("image/png");
    };
    image.onerror = () => {};
    image.src = faviconOriginal;
  }
  function scheduleFaviconBadge() {
    clearTimeout(faviconTimer);
    faviconTimer = setTimeout(updateFaviconBadge, 180);
  }

  let languageOptionTimer;
  function scheduleHebrewLanguageOption() {
    clearTimeout(languageOptionTimer);
    languageOptionTimer = setTimeout(ensureHebrewLanguageOption, 120);
  }


  function updateLanguageTrigger() {
    if (!hebrewLanguageSelected) return;
    const trigger = [...document.querySelectorAll("[role='combobox'],[aria-haspopup='listbox']")]
      .find(el => /(English, US|English, UK|Deutsch|Dansk|Español|Français|Português|日本語)/.test(el.textContent || ""));
    if (!trigger) return;
    const walker = document.createTreeWalker(trigger, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (/(English, US|English, UK|Deutsch|Dansk|Español|Français|Português|日本語)/.test(node.nodeValue || "")) {
        if (!node.__discordIlOriginalLanguage) node.__discordIlOriginalLanguage = node.nodeValue;
        node.nodeValue = node.nodeValue.replace(/English, US|English, UK|Deutsch|Dansk|Español|Français|Português|日本語/, "עברית");
        break;
      }
    }
  }

  function ensureHebrewLanguageOption() {
    const options = [...document.querySelectorAll("[role='option']")];
    const reference = options.find(el =>
      /(English, US|English, UK|Deutsch|Dansk|Español|Français|Português|日本語)/.test((el.textContent || "").trim())
    );
    if (!reference) { updateLanguageTrigger(); return; }

    const list = reference.closest("[role='listbox']") || reference.parentElement;
    if (!list) return;
    let item = list.querySelector(HEBREW_OPTION);
    if (!item) {
      item = reference.cloneNode(false);
      const referenceClasses = reference.getAttribute("class") || "";
      [...item.attributes].forEach(attribute => item.removeAttribute(attribute.name));
      if (referenceClasses) item.setAttribute("class", referenceClasses);
      item.setAttribute("role", "option");
      item.setAttribute("tabindex", "-1");
      item.setAttribute("data-discord-il-hebrew-option", "true");
      item.style.display = "flex";
      item.style.alignItems = "center";
      item.style.justifyContent = "space-between";
      item.style.gap = "12px";
      item.style.cursor = "pointer";
      item.replaceChildren();

      const left = document.createElement("span");
      left.textContent = "🇮🇱  עברית";
      left.style.display = "inline-flex";
      left.style.alignItems = "center";
      left.style.gap = "8px";

      const right = document.createElement("span");
      right.textContent = "Hebrew";
      right.style.marginInlineStart = "auto";
      right.style.fontSize = "0.9em";
      right.style.opacity = "0.9";

      const check = document.createElement("span");
      check.textContent = "✓";
      check.setAttribute("aria-hidden", "true");
      check.dataset.discordIlCheck = "true";
      check.style.display = "none";
      item.append(left, right, check);
      reference.insertAdjacentElement("afterend", item);
    }
    item.setAttribute("aria-selected", String(hebrewLanguageSelected));
    const check = item.querySelector("[data-discord-il-check]");
    if (check) check.style.display = hebrewLanguageSelected ? "inline" : "none";
    updateLanguageTrigger();
  }

  document.addEventListener("click", event => {
    const target = event.target instanceof Element ? event.target.closest(HEBREW_OPTION) : null;
    if (!target) return;
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
    hebrewLanguageSelected = true;
    enabled = true;
    chrome.storage.local.set({ discordILEnabled: true, discordILHebrewSelected: true });
    scan(document.body);
    ensureHebrewLanguageOption();
  }, true);

  async function init() {
    const stored = await chrome.storage.local.get({ discordILEnabled: true, discordILHebrewSelected: false });
    enabled = Boolean(stored.discordILEnabled);
    hebrewLanguageSelected = Boolean(stored.discordILHebrewSelected);
    if (enabled) scan(document.body);
    updateLanguageTrigger();
    ensureHebrewLanguageOption();
    updateFaviconBadge();

    // Observe inserted UI only. Do not observe text/attribute changes: Discord
    // updates those constantly and observing them can create render loops.
    observer = new MutationObserver(records => {
      for (const record of records) {
        if (record.type === "characterData" || record.type === "attributes") {
          scheduleFaviconBadge();
          continue;
        }
        for (const node of record.addedNodes) {
          if (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE) scan(node);
          updateLanguageTrigger();
          if (node.nodeType === Node.ELEMENT_NODE &&
              (node.matches("[role='listbox'],[role='option']") || node.querySelector?.("[role='listbox'],[role='option']"))) {
            scheduleHebrewLanguageOption();
          }
          scheduleFaviconBadge();
        }
      }
    });
    observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["aria-label", "class", "data-count"] });

    chrome.storage.onChanged.addListener(changes => {
      if (changes.discordILHebrewSelected) hebrewLanguageSelected = Boolean(changes.discordILHebrewSelected.newValue);
      if (!changes.discordILEnabled) { scheduleHebrewLanguageOption(); return; }
      enabled = Boolean(changes.discordILEnabled.newValue);
      if (enabled) scan(document.body);
      else restore();
      scheduleHebrewLanguageOption();
    });
  }

  init().catch(error => console.error("[Discord IL] initialization failed:", error));
})();
