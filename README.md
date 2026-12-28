# First of January

A birthday experience in seven chapters: opening, fireworks, memory lane, lanterns, quiz, treasure hunt, the box.

- `index.html`: the experience
- `content.js`: every name, caption, question, riddle and the letter. Edit only this.
- `photos/`: put pictures here and name them in `content.js`
- `cards.html`: print this for the four hunt cards and your setup sheet
- Add `#host` to the link to unlock every chapter and reset a device after rehearsing
- Add `#gift` to open straight on the finale

The finale reveals the gift set in `gift` inside `content.js`. Hosted on Cloudflare Workers (`wrangler.jsonc`, `_headers`, `.assetsignore`).

It is a static site and needs a web server or host; opening the file directly will not work.
To try it locally: `python3 -m http.server`, then open http://localhost:8000
