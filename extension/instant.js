// Translates new and changed text immediately, before the browser paints, so English does not flash.
(() => {
  const SKIP = "[role='article'],[role='log'],[data-list-item-id^='chat-messages'],[class*='messageContent'],[class*='markup'],[contenteditable='true'],[role='textbox'],textarea,input,pre,code,script,style,[translate='no']";
  const CONTROLS = "button,label,h1,h2,h3,h4,h5,h6,li,legend,th,[role='button'],[role='menuitem'],[role='menu'],[role='tab'],[role='tooltip'],[role='switch'],[role='option'],[role='treeitem'],[role='listitem'],[role='radio'],[role='group'],[role='dialog']";
  let undo = [], on = false;
  // Phrases that contain a name: translate the words and keep the name exactly as it is.
  const NAMED = [
    [/^Message ([@#]?)(.+)$/, "שליחת הודעה אל "],
    [/^Messages in (.+)$/, "הודעות בתוך "],
    [/^Open conversation with (.+)$/, "פתיחת שיחה עם "],
    [/^More options for (.+)$/, "אפשרויות נוספות עבור "],
    [/^Search (.+)$/, "חיפוש בתוך "],
    [/^(.+)['’]s profile$/, "הפרופיל של "]
  ];
  function named(value) {
    const key = value.trim();
    if ((globalThis.discordILExtra || {})[key]) return null;
    for (const [pattern, words] of NAMED) {
      const m = key.match(pattern);
      // The isolate marks keep a name in any language in its own direction.
      if (m) return words + "\u2068" + m.slice(1).join("") + "\u2069";
    }
    return null;
  }
  const BLOCKED = "[role='article'],[role='log'],[class*='messageContent']";
  function namedText(node) {
    const parent = node.parentElement;
    // Visible text is changed only in the message box hint, never in text people wrote.
    if (!parent || !parent.closest("[class*='placeholder']") || parent.closest(BLOCKED + ",[role='textbox'],[contenteditable='true']")) return;
    const out = named(node.nodeValue);
    if (!out) return;
    const original = node.nodeValue;
    node.nodeValue = out;
    undo.push({ node, restore: () => { if (node.nodeValue === out) node.nodeValue = original; } });
  }
  function labels(el) {
    if (el.closest(BLOCKED)) return;
    for (const a of ["aria-label", "placeholder", "title"]) {
      const value = el.getAttribute(a), out = value && named(value);
      if (!out) continue;
      el.setAttribute(a, out);
      undo.push({ node: el, restore: () => { if (el.getAttribute(a) === out) el.setAttribute(a, value); } });
    }
  }
  globalThis.discordILExtra = Object.assign(globalThis.discordILExtra || {}, { "Requests": "בקשות", "Spam": "ספאם", "Decline": "דחייה", "Accept DM": "אישור ההודעה", "Message Requests": "בקשות להודעות" });
  const FLAG = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 27 18"><path fill="#fff" d="M0 0h27v18H0z"/><path stroke="#0038b8" stroke-width="2.4" d="M0 3h27M0 15h27"/><path fill="none" stroke="#0038b8" d="M13.5 5.2l3.3 5.7h-6.6zM13.5 12.8l-3.3-5.7h6.6z"/></svg>');
  // The closed language selector is switched before it is painted; settings.js handles switching back.
  function selector(node) {
    const parent = node.parentElement;
    if (node.nodeValue !== "English, US" || !parent || parent.closest("[role='option'],[role='article'],[role='log']")) return;
    const box = parent.closest("[class*='select']");
    if (!box || !box.querySelector("[role='combobox'],[aria-haspopup='listbox']")) return;
    const native = !box.discordilNamed;
    box.discordilNamed = true;
    node.discordil = true;
    node.nodeValue = native ? "עברית" : "Hebrew";
    const flag = box.querySelector("img");
    if (flag && flag.getAttribute("src") !== FLAG) { flag.dataset.discordilSrc = flag.getAttribute("src"); flag.src = FLAG; }
  }
  const COUNTS = [[/^Pending Requests — (\d+)$/, "בקשות ממתינות — "], [/^(\d+)m ago$/, "לפני דקות: "], [/^(\d+) Mutual Servers$/, "שרתים משותפים: "]];
  function counted(node) {
    const parent = node.parentElement, original = node.nodeValue;
    if (!parent || parent.closest(SKIP)) return;
    for (const [pattern, words] of COUNTS) {
      const m = original.trim().match(pattern);
      if (!m) continue;
      const out = words + m[1];
      node.nodeValue = out;
      undo.push({ node, restore: () => { if (node.nodeValue === out) node.nodeValue = original; } });
      return;
    }
  }
  function text(node) {
    selector(node);
    counted(node);
    namedText(node);
    const parent = node.parentElement, key = node.nodeValue.trim();
    const out = (globalThis.discordILExtra || {})[key];
    if (!out || out === key || !parent || parent.closest(SKIP) || parent.closest("li,[role='listitem']")?.querySelector("time")) return;
    if (!key.includes(" ") && !parent.closest(CONTROLS)) return;
    const original = node.nodeValue;
    const changed = original.replace(key, /[.!?:]$/.test(out) ? out + "\u200F" : out);
    node.nodeValue = changed;
    undo.push({ node, restore: () => { if (node.nodeValue === changed) node.nodeValue = original; } });
  }
  function scan(root) {
    if (root.nodeType === Node.TEXT_NODE) return text(root);
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    labels(root);
    root.querySelectorAll("[aria-label],[placeholder],[title]").forEach(labels);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(text);
  }
  new MutationObserver(records => {
    if (!on) return;
    for (const r of records) r.type === "characterData" ? text(r.target) : r.type === "attributes" ? labels(r.target) : r.addedNodes.forEach(scan);
    if (undo.length > 3000) undo = undo.filter(u => u.node.isConnected);
  }).observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["aria-label", "placeholder", "title"] });
  const apply = async () => {
    on = (await chrome.storage.local.get({ discordILEnabled: true })).discordILEnabled;
    if (on) return scan(document.documentElement);
    undo.forEach(u => u.restore());
    undo = [];
  };
  chrome.storage.onChanged.addListener(changes => { if (changes.discordILEnabled) apply(); });
  apply();
})();
