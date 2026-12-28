# Changelog

## 0.8.2 — Restore native Discord UI
- Removed the injected fake Hebrew language entry and language-trigger rewriting.
- Restored the browser extension's stable translation implementation.
- Removed CSS overrides targeting Discord's native Direct Message icons.
- Removed the Vencord fake language picker and icon overrides.
- Updated install instructions: enable Hebrew translation from the Discord IL toolbar popup; native Discord language/country/flag selection stays unchanged.


## 0.8.1 — Hebrew language picker
- Added a Hebrew (Discord IL) option inside Discord's existing language dropdown for the browser extension.
- Selecting the Hebrew option enables the local Hebrew translation layer and persists the selection.
- Added the same language-picker entry to the Vencord desktop plugin.
- Limited DOM observation to inserted UI and language-menu changes to avoid interfering with Discord rendering.
- Preserved Discord's native favicon and message content; no Alt+Shift keyboard shortcut is registered.


## 0.8.0 — desktop port foundation
- Added an initial Vencord userplugin under `vencord/discordIL`.
- Added plugin settings for Hebrew UI translation, RTL labels, and Direct Message icon visibility.
- Kept keyboard shortcuts out of the desktop plugin.
- Updated desktop installation instructions to require a Vencord source build.
- Cloudflare Pages Git integration is being configured for the main branch.

## 0.7.0
- Website and initial browser extension documentation.
