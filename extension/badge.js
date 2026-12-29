// Unread badge on the Discord IL toolbar icon. The number is the one Discord puts in the tab title, e.g. "(3) Discord".
(() => {
  if (!/^((ptb|canary)\.)?discord\.com$/.test(location.hostname)) return;
  let on = true;
  let last = 0;
  const report = count => chrome.runtime.sendMessage({ discordILBadge: count }).catch(() => {});
  const update = () => {
    const match = document.title.match(/^\((\d+)\)/);
    const count = on && match ? Number(match[1]) : 0;
    if (count !== last) report(last = count);
  };
  chrome.storage.local.get({ discordILBadge: true }).then(stored => {
    on = stored.discordILBadge;
    update();
    new MutationObserver(update).observe(document.head, { subtree: true, childList: true, characterData: true });
  });
  chrome.storage.onChanged.addListener(changes => {
    if (!changes.discordILBadge) return;
    on = changes.discordILBadge.newValue;
    update();
  });
  addEventListener("pagehide", () => { if (last) report(last = 0); });
})();
