for (const [id, key] of [["enabled", "discordILEnabled"], ["badge", "discordILBadge"]]) {
  const checkbox = document.getElementById(id);
  chrome.storage.local.get({ [key]: true }).then(v => checkbox.checked = v[key]);
  checkbox.addEventListener("change", () => chrome.storage.local.set({ [key]: checkbox.checked }));
}
