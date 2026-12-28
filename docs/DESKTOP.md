# Desktop support — Vencord

The current browser extension uses Chromium Manifest V3. Discord desktop is an Electron application and does not load Chrome extensions from the browser extensions page.

Vencord supports custom plugins under `src/userplugins`, but these plugins must be compiled as part of a Vencord source build. There is no safe supported way to drop this browser extension folder into the installed Discord app.

Desktop support is planned as a separate port. The translation dictionary and DOM translation logic must be adapted to Vencord APIs and tested against Discord desktop before a downloadable plugin installer can be offered.

Official references:
- https://vencord.dev/
- https://docs.vencord.dev/plugins/
- https://vencord.cc/docs/guides/getting-started/

Until that work is complete, do not overwrite Discord application files or run unofficial installers.
