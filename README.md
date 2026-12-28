# Discord IL 🇮🇱

Unofficial Hebrew localization for Discord Web and a separate Vencord userplugin for Discord Desktop. This project is independent and is not affiliated with Discord Inc.

## Browser extension

The Chromium extension source is in `extension/`.
1. Download this repository as ZIP and extract it.
2. Open `chrome://extensions` (or `brave://extensions`).
3. Enable **Developer mode**.
4. Select **Load unpacked** and choose the `extension/` directory.
5. Open Discord Web → **User Settings → Language**, then choose **עברית 🇮🇱 (Discord IL)** from the language picker. This is a local translation layer; Discord does not provide an official Hebrew locale.

The extension stores only its enabled/disabled preference with `chrome.storage.local`.

## Desktop app — Vencord

A separate custom Vencord userplugin is provided in `vencord/discordIL/index.ts`. It is not a Chrome extension and cannot be loaded by dropping a file into Discord's installation directory.

To use it:
1. Set up a Vencord development/source build by following the official guide: https://docs.vencord.dev/installing/
2. Copy the `vencord/discordIL` folder into `src/userplugins/discordIL` in your Vencord source checkout.
3. Build Vencord and restart Discord.
4. Open **Settings → Plugins → DiscordIL** and enable/configure the plugin.

Custom Vencord plugins require building Vencord from source. The project does not provide an installer or prebuilt modified Discord client. See [docs/DESKTOP.md](docs/DESKTOP.md).

## Website

The static website is in the repository root. The website's **Download Discord IL** button points directly to the ZIP archive: `https://codeload.github.com/geversi/Discord-IL/zip/refs/heads/main` (it downloads the repository ZIP instead of opening the GitHub repository page). Extract it, then load the `extension/` folder through `chrome://extensions` → Developer mode → Load unpacked. The browser extension can be enabled or disabled from its toolbar popup. Cloudflare Pages uses:
- Production branch: `main`
- Root directory: `/`
- Build command: empty
- Build output directory: `/`

## Current work

- Hebrew interface dictionary and dynamic DOM translation.
- Avoids translating message bodies, editable content, code blocks and user-generated content.
- Direct Message icon visibility safeguards.
- Browser tab unread badge mirroring (needs validation against Discord UI updates).
- Separate Vencord desktop plugin with settings and no keyboard shortcut.
- Responsive Hebrew landing page.

## Disclaimer

Discord is a trademark of Discord Inc. Discord IL is an unofficial community project. Discord's UI selectors and internal structure can change without notice.


## Website deployment

The `discord-il` Cloudflare Pages project is connected to this GitHub repository. Commits to `main` are configured to trigger production deployments automatically. The site is served from the repository root with no build step.
