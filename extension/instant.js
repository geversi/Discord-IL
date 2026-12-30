// Translates new and changed text immediately, before the browser paints, so English does not flash.
(() => {
  const SKIP = "[role='article'],[role='log'],[data-list-item-id*='message'],[class*='messageContent'],[class*='markup'],[contenteditable='true'],[role='textbox'],textarea,input,pre,code,script,style,[translate='no']";
  const CONTROLS = "button,label,h1,h2,h3,h4,h5,h6,li,legend,th,[role='button'],[role='menuitem'],[role='menu'],[role='tab'],[role='tooltip'],[role='switch'],[role='option'],[role='treeitem'],[role='listitem'],[role='radio'],[role='group'],[role='dialog']";
  let undo = [], on = false;
  function text(node) {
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
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(text);
  }
  new MutationObserver(records => {
    if (!on) return;
    for (const r of records) r.type === "characterData" ? text(r.target) : r.addedNodes.forEach(scan);
    if (undo.length > 3000) undo = undo.filter(u => u.node.isConnected);
  }).observe(document.documentElement, { subtree: true, childList: true, characterData: true });
  const apply = async () => {
    on = (await chrome.storage.local.get({ discordILEnabled: true })).discordILEnabled;
    if (on) return scan(document.documentElement);
    undo.forEach(u => u.restore());
    undo = [];
  };
  chrome.storage.onChanged.addListener(changes => { if (changes.discordILEnabled) apply(); });
  apply();
})();
