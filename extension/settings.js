// Hebrew in Discord's language list, Discord IL switches under Accessibility, and extra translation coverage.
(() => {
  const ENGLISH = "English, US";
  const FLAG = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 27 18"><path fill="#fff" d="M0 0h27v18H0z"/><path stroke="#0038b8" stroke-width="2.4" d="M0 3h27M0 15h27"/><path fill="none" stroke="#0038b8" d="M13.5 5.2l3.3 5.7h-6.6zM13.5 12.8l-3.3-5.7h6.6z"/></svg>');
  const SKIP = "[role='article'],[role='log'],[data-list-item-id*='message'],[class*='messageContent'],[class*='markup'],[contenteditable='true'],[role='textbox'],pre,code,[translate='no']";
  let enabled = true, settings = { discordILLogo: true, discordILBadge: true }, choosing = false;

  const texts = el => { const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), out = []; while (w.nextNode()) out.push(w.currentNode); return out; };
  const set = (node, value) => { if (node.nodeValue !== value) node.nodeValue = value; };

  function language() {
    const options = [...document.querySelectorAll('[role="option"]')];
    const english = options.find(o => !o.dataset.discordil && o.textContent.includes(ENGLISH));
    const sample = options.find(o => !o.dataset.discordil && /Deutsch|Dansk/.test(o.textContent));
    let mine = document.querySelector('[data-discordil="he"]');
    if (english && sample && !mine) {
      // A copy of a real row, so it looks like the others.
      mine = sample.cloneNode(true);
      mine.dataset.discordil = "he";
      mine.removeAttribute("id");
      texts(mine).filter(t => t.nodeValue.trim()).forEach((t, i) => set(t, i ? "Hebrew" : "עברית"));
      const flag = mine.querySelector("img, svg");
      if (flag) { const img = new Image(); img.src = FLAG; img.className = flag.getAttribute("class") || ""; img.width = 27; img.height = 18; flag.replaceWith(img); }
      mine.addEventListener("mousedown", e => { e.preventDefault(); e.stopPropagation(); });
      mine.addEventListener("click", e => {
        e.stopPropagation();
        chrome.storage.local.set({ discordILEnabled: true, discordILBadge: true, discordILLogo: true });
        // The translation reads English, so select it natively. This also closes the list.
        choosing = true; english.click(); choosing = false;
      });
      english.after(mine);
    }
    if (mine && english) {
      // Only one row shows a check mark: move it from English to Hebrew.
      const real = [...english.querySelectorAll("svg")].pop();
      mine.querySelector(".discordil-check")?.remove();
      mine.setAttribute("aria-selected", String(enabled));
      if (real) {
        real.style.visibility = enabled ? "hidden" : "";
        if (enabled) { const check = real.cloneNode(true); check.classList.add("discordil-check"); check.style.visibility = ""; mine.lastElementChild.append(check); }
      }
    }
    // Closed selector: show the chosen language.
    document.querySelectorAll('[role="combobox"], [aria-haspopup="listbox"]').forEach(box => {
      const target = box.closest('[class*="select"]') || box.parentElement;
      for (const t of texts(target)) {
        if (t.parentElement.closest('[role="option"]')) continue;
        if (enabled && t.nodeValue === ENGLISH) { t.discordil = true; set(t, "עברית"); }
        else if (!enabled && t.discordil && t.nodeValue === "עברית") set(t, ENGLISH);
      }
      if (box.value === ENGLISH && enabled) box.value = "עברית";
      else if (box.value === "עברית" && !enabled) box.value = ENGLISH;
    });
  }

  // Choosing any other language turns Hebrew off.
  document.addEventListener("click", e => {
    const row = e.target.closest?.('[role="option"]');
    if (choosing || !row || row.dataset.discordil || !document.querySelector('[data-discordil="he"]')) return;
    chrome.storage.local.set({ discordILEnabled: false });
  }, true);

  function accessibility() {
    if (document.getElementById("discordil-settings")) return;
    const names = ["Reduce Motion", "Reduced Motion", "Saturation", "Text Readability", "Color & Contrast", "הפחתת תנועה", "רוויה", "קריאוּת הטקסט", "צבע וניגודיות"];
    const anchor = [...document.querySelectorAll("h1,h2,h3,h4,h5,div,span,label")].find(el => !el.childElementCount && names.includes(el.textContent.trim()) && !el.closest("nav,[role='tab'],button"));
    if (!anchor) return;
    const block = document.createElement("div");
    block.id = "discordil-settings"; block.dir = "rtl"; block.setAttribute("translate", "no");
    block.style.cssText = "margin:0 0 24px;color:var(--header-primary,inherit)";
    block.innerHTML = "<b>Discord IL</b>";
    for (const [key, label] of [["discordILLogo", "לוגו Discord IL"], ["discordILBadge", "מספר התראות על סמל התוסף"]]) {
      const row = document.createElement("label");
      row.style.cssText = "display:flex;justify-content:space-between;padding:10px 0;cursor:pointer";
      const input = document.createElement("input");
      input.type = "checkbox"; input.checked = settings[key]; input.style.accentColor = "#5865f2";
      input.onchange = () => chrome.storage.local.set({ [key]: input.checked });
      row.append(label, input); block.append(row);
    }
    anchor.before(block);
  }

  // content.js covers controls. This adds hints, labels and full phrases elsewhere.
  function coverage() {
    if (!enabled) return;
    const words = globalThis.discordILExtra || {};
    document.querySelectorAll("[placeholder],[aria-label],[title]").forEach(el => {
      if (el.closest(SKIP)) return;
      for (const a of ["placeholder", "aria-label", "title"]) { const v = el.getAttribute(a); if (v && words[v]) el.setAttribute(a, words[v]); }
    });
    for (const t of texts(document.body)) {
      const key = t.nodeValue.trim(), parent = t.parentElement;
      if (!key.includes(" ") || !words[key] || parent.closest(SKIP)) continue;
      parent.dir = "auto";
      t.nodeValue = t.nodeValue.replace(key, words[key]);
    }
  }

  let timer;
  const run = () => { language(); accessibility(); coverage(); };
  const load = async () => {
    const v = await chrome.storage.local.get({ discordILEnabled: true, discordILLogo: true, discordILBadge: true });
    enabled = v.discordILEnabled; settings = v; run();
  };
  new MutationObserver(() => { clearTimeout(timer); timer = setTimeout(run, 150); }).observe(document.body, { subtree: true, childList: true });
  chrome.storage.onChanged.addListener(load);
  load();
})();
