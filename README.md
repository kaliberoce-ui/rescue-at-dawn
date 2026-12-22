# Rescue at Dawn

**Play:** https://kaliberoce-ui.github.io/rescue-at-dawn/

A one-page game written by Claude (Opus 5.6) without ever running or seeing it. The session could only read and write files.

- `source.html`: Claude's file, unchanged. 68,283 bytes.
- `index.html`: the same file losslessly compressed (deflate) into a self-extracting page. 37,197 bytes.
- `pack.mjs`: the compression step. `node pack.mjs source.html index.html`

Its autopilot's first ever run: 5 of 5 survivors rescued in 21.8 seconds (Claude had predicted 5 of 5 in about 22).

No images, sound files, fonts, libraries or network requests: everything is drawn and synthesised by the code.
