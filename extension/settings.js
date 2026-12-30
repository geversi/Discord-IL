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
    // Closed selector: native name on one side, English name on the other, plus the flag.
    document.querySelectorAll('[role="combobox"], [aria-haspopup="listbox"]').forEach(box => {
      const target = box.closest('[class*="select"]') || box.parentElement;
      const shown = texts(target).filter(t => !t.parentElement.closest('[role="option"]') && (t.nodeValue === ENGLISH || t.discordil));
      if (!shown.length) return;
      shown.forEach((t, i) => { t.discordil = true; set(t, !enabled ? ENGLISH : i ? "Hebrew" : "עברית"); });
      const flag = [...target.querySelectorAll("img")].find(i => !i.closest('[role="option"]'));
      if (!flag) return;
      if (enabled && flag.getAttribute("src") !== FLAG) { flag.dataset.discordilSrc = flag.getAttribute("src"); flag.src = FLAG; }
      else if (!enabled && flag.dataset.discordilSrc) flag.src = flag.dataset.discordilSrc;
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
    block.style.cssText = "width:100%;margin:0 0 24px;color:var(--header-primary,inherit)";
    block.innerHTML = "<b>Discord IL</b>";
    for (const [key, label] of [["discordILLogo", "לוגו Discord IL"], ["discordILBadge", "מספר התראות על סמל התוסף"]]) {
      const row = document.createElement("label");
      row.style.cssText = "display:flex;justify-content:space-between;padding:10px 0;cursor:pointer";
      const input = document.createElement("input");
      input.type = "checkbox"; input.checked = settings[key]; input.style.accentColor = "#5865f2";
      input.onchange = () => chrome.storage.local.set({ [key]: input.checked });
      row.append(label, input); block.append(row);
    }
    // Climb out of side-by-side rows so the block gets its own line.
    let spot = anchor;
    while (spot.parentElement && spot.parentElement !== document.body) {
      const p = spot.parentElement, css = getComputedStyle(p);
      if (p.children.length > 1 && css.display !== "grid" && !(css.display.includes("flex") && css.flexDirection.startsWith("row"))) break;
      spot = p;
    }
    spot.before(block);
  }

  // Same rules as the earlier builds: single words in controls and lists, full phrases anywhere.
  const CONTROLS = "button,label,h1,h2,h3,h4,h5,h6,li,legend,th,[role='button'],[role='menuitem'],[role='menu'],[role='tab'],[role='tooltip'],[role='switch'],[role='option'],[role='treeitem'],[role='listitem'],[role='radio'],[role='radiogroup'],[role='group'],[role='dialog']";
  const TEMPLATES = {"Level {count}":"רמה {count}","{count} Boosts":"{count} חיזוקים","Slowmode is enabled. Members can send one message every {count} seconds.":"מצב איטי פעיל. אפשר לשלוח הודעה אחת כל {count} שניות.","{count} devices":"{count} מכשירים","{count} weeks ago":"לפני {count} שבועות","{count} days ago":"לפני {count} ימים","{count} month ago":"לפני {count} חודשים","Ends {count}/{count}":"מסתיים ב-{count}/{count}","Quest progress: {count}%":"התקדמות המשימה: {count}%","Page {count}":"עמוד {count}","{count} minute":"דקה {count}","{count} minutes":"{count} דקות","{count}-hour":"{count} שעות","{count} servers":"{count} שרתים","{count} connections":"{count} חיבורים","Authorized on {count}/{count}/{count}":"אושר בתאריך {count}/{count}/{count}","{count} Mutual Friends":"{count} חברים משותפים","{count} Mutual Servers":"{count} שרתים משותפים","{count} Mutual Friend":"{count} חבר משותף","{count} Mutual Server":"{count} שרת משותף","All friends — {count}":"כל החברים — {count}","Online — {count}":"מחוברים — {count}","{count} ms":"{count} אלפיות שנייה","For {count} Minutes":"למשך {count} דקות","For {count} Hour":"למשך שעה {count}","For {count} Hours":"למשך {count} שעות","Maximum {count} characters.":"עד {count} תווים.","{count} Members":"{count} חברים","{count} Online":"{count} מחוברים"};
  let undo = [];
  const skipped = el => el.closest(SKIP) || el.closest("li,[role='listitem']")?.querySelector("time");
  function translate(text) {
    const words = globalThis.discordILExtra || {}, key = text.trim();
    let out = words[key];
    if (!out) {
      const numbers = key.match(/\d[\d,.]*/g);
      out = numbers && TEMPLATES[key.replace(/\d[\d,.]*/g, "{count}")];
      if (out) numbers.forEach(n => { out = out.replace("{count}", n); });
    }
    if (!out || out === key) return null;
    // A right-to-left mark keeps final punctuation on the correct side without moving the layout.
    return text.replace(key, /[.!?:]$/.test(out) ? out + "\u200F" : out);
  }
  function coverage() {
    if (!enabled) {
      undo.forEach(restore => restore()); undo = [];
      return;
    }
    document.querySelectorAll("[placeholder],[aria-label],[title]").forEach(el => {
      if (skipped(el)) return;
      for (const a of ["placeholder", "aria-label", "title"]) {
        const v = el.getAttribute(a), out = v && translate(v);
        if (!out) continue;
        el.setAttribute(a, out);
        undo.push(() => { if (el.getAttribute(a) === out) el.setAttribute(a, v); });
      }
    });
    for (const t of texts(document.body)) {
      const original = t.nodeValue, parent = t.parentElement;
      const out = translate(original);
      if (!out || !parent || parent.closest("script,style") || skipped(parent)) continue;
      if (!original.trim().includes(" ") && !parent.closest(CONTROLS)) continue;
      t.nodeValue = out;
      undo.push(() => { if (t.nodeValue === out) t.nodeValue = original; });
    }
  }

  let timer;
  const run = () => { language(); accessibility(); coverage(); };
  const load = async () => {
    const v = await chrome.storage.local.get({ discordILEnabled: true, discordILLogo: true, discordILBadge: true });
    enabled = v.discordILEnabled; settings = v; run();
  };
  new MutationObserver(() => { clearTimeout(timer); timer = setTimeout(run, 150); }).observe(document.body, { subtree: true, childList: true, characterData: true });
  chrome.storage.onChanged.addListener(load);
  load();
})();
