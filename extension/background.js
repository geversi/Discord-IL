chrome.runtime.onMessage.addListener(message => {
  const count = message?.discordILBadge;
  if (!Number.isInteger(count)) return;
  chrome.action.setBadgeBackgroundColor({ color: "#f23f43" });
  chrome.action.setBadgeText({ text: count > 99 ? "99+" : count ? String(count) : "" });
});
