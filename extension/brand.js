// Logo on the home button, tab and loading screen. Everything stays original unless Hebrew is on.
(() => {
  const HOME = '[data-list-item-id="guildsnav___home"]';
  const SPIN = 'video[data-testid="app-spinner"]';
  const URL = chrome.runtime.getURL("icon128.png");
  const style = document.createElement("style");
  style.textContent = `${HOME}{position:relative}
${HOME}::after{content:"";position:absolute;inset:0;z-index:5;pointer-events:none;background:url("${URL}") center/82% no-repeat}
${HOME} svg{visibility:hidden}
${SPIN}{object-position:-10000px 0 !important;background:url("${URL}") center/60% no-repeat !important}`;
  const remember = value => { try { localStorage.discordILLogo = value ? "1" : ""; } catch {} };
  // The last choice is read at once, so the loading screen is right from the first frame.
  try { if (localStorage.discordILLogo === "1") document.documentElement.append(style); } catch {}

  let on = false, image, timer;
  function favicon() {
    if (!on || !image) return;
    const n = document.title.match(/^\((\d+)\)/)?.[1];
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 64;
    const c = canvas.getContext("2d");
    c.drawImage(image, 0, 0, 64, 64);
    if (n || document.title.startsWith("\u2022")) {
      c.fillStyle = n ? "#f23f43" : "#fff";
      c.beginPath(); c.arc(46, 46, n ? 18 : 11, 0, 2 * Math.PI); c.fill();
      if (n) { c.fillStyle = "#fff"; c.font = "bold 26px Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(Number(n) > 9 ? "9+" : n, 46, 48); }
    }
    const href = canvas.toDataURL();
    document.querySelectorAll('link[rel*="icon"]').forEach(link => {
      if (link.href === href) return;
      if (!link.href.startsWith("data:")) link.dataset.original = link.href;
      link.href = href;
    });
  }
  async function apply() {
    const v = await chrome.storage.local.get({ discordILEnabled: true, discordILLogo: true });
    on = v.discordILEnabled && v.discordILLogo;
    remember(on);
    if (on) { document.documentElement.append(style); favicon(); return; }
    style.remove();
    document.querySelectorAll("link[data-original]").forEach(link => { link.href = link.dataset.original; });
  }
  // If Discord itself is switched to another language (also by keyboard), Hebrew turns off.
  function language() {
    const lang = document.documentElement.lang;
    clearTimeout(timer);
    if (lang && !/^(en|he)/i.test(lang)) timer = setTimeout(() => chrome.storage.local.set({ discordILEnabled: false }), 3000);
  }
  async function start() {
    new MutationObserver(language).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    new MutationObserver(favicon).observe(document.head, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["href"] });
    language();
    const blob = await (await fetch(URL)).blob();
    const data = await new Promise(done => { const r = new FileReader(); r.onload = () => done(r.result); r.readAsDataURL(blob); });
    image = new Image();
    image.src = data;
    await image.decode();
    favicon();
  }
  chrome.storage.onChanged.addListener(apply);
  apply();
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", start); else start();
})();
