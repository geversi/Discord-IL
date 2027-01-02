// Puts the Hebrew row and label in place before the browser paints, so the list does not jump.
(() => {
  const ENGLISH = "English, US";
  const FLAG = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 27 18"><path fill="#fff" d="M0 0h27v18H0z"/><path stroke="#0038b8" stroke-width="2.4" d="M0 3h27M0 15h27"/><path fill="none" stroke="#0038b8" d="M13.5 5.2l3.3 5.7h-6.6zM13.5 12.8l-3.3-5.7h6.6z"/></svg>');
  let on = true;
  const texts = el => { const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), out = []; while (w.nextNode()) if (w.currentNode.nodeValue.trim()) out.push(w.currentNode); return out; };

  function row() {
    if (document.querySelector('[data-discordil="he"]')) return;
    const options = [...document.querySelectorAll('[role="option"]')];
    const english = options.find(o => o.textContent.includes(ENGLISH));
    const sample = options.find(o => /Deutsch|Dansk/.test(o.textContent));
    if (!english || !sample) return;
    const mine = sample.cloneNode(true);
    mine.dataset.discordil = "he";
    mine.removeAttribute("id");
    texts(mine).forEach((t, i) => { t.nodeValue = i ? "Hebrew" : "עברית"; });
    const flag = mine.querySelector("img, svg");
    if (flag) { const img = new Image(27, 18); img.src = FLAG; img.className = flag.getAttribute("class") || ""; flag.replaceWith(img); }
    mine.addEventListener("mousedown", e => { e.preventDefault(); e.stopPropagation(); });
    mine.addEventListener("click", e => {
      e.stopPropagation();
      chrome.storage.local.set({ discordILEnabled: true, discordILBadge: true, discordILLogo: true });
      // Press the current English row, marked so it is not mistaken for the person choosing English.
      const target = [...document.querySelectorAll('[role="option"]')].find(o => !o.dataset.discordil && o.textContent.includes(ENGLISH));
      if (!target) return;
      target.dataset.discordil = "pass";
      target.click();
      delete target.dataset.discordil;
    });
    const check = [...english.querySelectorAll("svg")].pop();
    if (on && check) {
      const copy = check.cloneNode(true); copy.classList.add("discordil-check"); copy.style.visibility = "";
      mine.lastElementChild.append(copy); check.style.visibility = "hidden";
    }
    english.after(mine);
  }

  function box() {
    if (!on) return;
    for (const select of document.querySelectorAll('[class*="select"]')) {
      if (!select.querySelector('[role="combobox"],[aria-haspopup="listbox"]')) continue;
      const shown = texts(select).filter(t => (t.nodeValue === ENGLISH || t.discordil) && !t.parentElement.closest('[role="option"]'));
      if (!shown.some(t => t.nodeValue === ENGLISH)) continue;
      shown.forEach((t, i) => { t.discordil = true; const v = i ? "Hebrew" : "עברית"; if (t.nodeValue !== v) t.nodeValue = v; });
      const flag = select.querySelector('img:not([role="option"] img)');
      if (flag && flag.getAttribute("src") !== FLAG) { flag.dataset.discordilSrc = flag.getAttribute("src"); flag.src = FLAG; }
    }
  }

  new MutationObserver(() => { if (document.querySelector('[role="option"],[role="combobox"],[aria-haspopup="listbox"]')) { row(); box(); } })
    .observe(document.documentElement, { subtree: true, childList: true, characterData: true });
  const load = async () => { on = (await chrome.storage.local.get({ discordILEnabled: true })).discordILEnabled; };
  chrome.storage.onChanged.addListener(load);
  load();
})();
