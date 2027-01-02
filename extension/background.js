// A new installation starts with Discord untouched, until Hebrew is chosen in the language list.
chrome.runtime.onInstalled.addListener(details => {
  if (details.reason === "install") chrome.storage.local.set({ discordILEnabled: false });
});
chrome.runtime.onMessage.addListener(message => {
  const count = message?.discordILBadge;
  if (!Number.isInteger(count)) return;
  chrome.action.setBadgeBackgroundColor({ color: "#f23f43" });
  chrome.action.setBadgeText({ text: count > 99 ? "99+" : count ? String(count) : "" });
});
