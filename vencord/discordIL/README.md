# Discord IL for Discord Desktop (Vencord)

Discord IL desktop support is implemented as a separate Vencord userplugin in `vencord/discordIL/index.ts`.

## Installation

Custom Vencord plugins require a development/source build. They are not supported by the standard prebuilt installer as arbitrary drop-in files.

1. Follow the official Vencord source installation guide: https://docs.vencord.dev/installing/
2. In your Vencord source directory, create `src/userplugins` if it does not exist.
3. Copy this repository's `vencord/discordIL` folder into `src/userplugins/discordIL`.
4. Run the Vencord build using the official instructions.
5. Restart Discord. Open **Settings → Plugins → DiscordIL**.
6. Enable the plugin. Configure translation and RTL labels in the plugin settings. Discord's native language picker and icons are not modified.

## Current scope

- Translates a curated set of common Discord interface labels.
- Avoids message bodies, editable content, code blocks and user-generated text.
- Offers settings for interface translation and RTL labels.
- Leaves Discord's native language picker, country/flag selection and icons untouched.
- Does not register Alt/Shift keyboard shortcuts.
- Does not modify Discord installation files or inject an external installer.

## Known limitations

The Discord interface changes frequently. Selectors and wording must be tested against the current desktop client. The browser extension's full translation dictionary is not yet fully ported to Vencord; this plugin is an initial desktop implementation, not feature parity.
