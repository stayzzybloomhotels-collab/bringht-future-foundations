# Bright Future Foundation website
Static site: HTML5, Tailwind CSS (CDN), vanilla JS, Lucide icons (CDN). Needs internet for CDNs and fonts.

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server 8000` in this folder and visit http://localhost:8000.

## Edit
- Replace every [placeholder] with real details. Nothing has been invented.
- Add photos to `assets/images/` and swap the `.ph` placeholder blocks for `<img>` tags with alt text. Add `og-image.jpg` for social previews.
- Counters: change `data-count` values (currently 0). Gallery items work with real `<img>` tags inside `.g-item`.
- Forms are not connected to a backend. Set up a form service and payment gateway before launch.
- For production, consider replacing the Tailwind CDN with a compiled build.

## Update notes
- Placeholder blocks replaced with local SVG illustrations in `assets/images/` (swap for real, licensed photos using the same file names).
- Social links: edit `js/social.js` only (one `SOCIAL` object). Defaults point to platform home pages; put your real profile URLs there.
- Added `our-story.html`, `blog.html`. Team, events, programmes and about text are filled with clearly labelled demo content.
- Legal, registration, tax, privacy, refund and payment text is intentionally left as `[bracketed]` for you to complete.
