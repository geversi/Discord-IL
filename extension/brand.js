// Logo on the home button, the tab icon (with unread badge) and the loading screen.
(async () => {
  const HOME = '[data-list-item-id="guildsnav___home"]';
  const SPIN = 'video[data-testid="app-spinner"]';
  const blob = await (await fetch(chrome.runtime.getURL("icon128.png"))).blob();
  const logo = await new Promise(done => { const r = new FileReader(); r.onload = () => done(r.result); r.readAsDataURL(blob); });
  const image = new Image();
  image.src = logo;
  await image.decode();
  const style = document.createElement("style");
  // The loading logo is painted inside the original video box, so size and position stay Discord's.
  style.textContent = `${HOME}{position:relative}
${HOME}::after{content:"";position:absolute;inset:0;z-index:5;pointer-events:none;background:url(${logo}) center/82% no-repeat}
${HOME} svg{visibility:hidden}
${SPIN}{object-position:-10000px 0 !important;background:url(${logo}) center/60% no-repeat;animation:discordil-spin 1.2s ease-in-out infinite}
@keyframes discordil-spin{0%,100%{transform:translateY(0) rotate(0)}30%{transform:translateY(-6%) rotate(-10deg)}60%{transform:translateY(0) rotate(10deg)}}`;
  let on = false;
  function favicon() {
    if (!on) return;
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
    if (on) { document.documentElement.append(style); favicon(); return; }
    style.remove();
    document.querySelectorAll("link[data-original]").forEach(link => { link.href = link.dataset.original; });
  }
  const watch = () => { new MutationObserver(favicon).observe(document.head, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["href"] }); favicon(); };
  chrome.storage.onChanged.addListener(apply);
  await apply();
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", watch); else watch();
})();
