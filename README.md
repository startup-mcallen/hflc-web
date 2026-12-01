# Hidalgo County Future Leaders Council: website

The official website of the HCFLC. Plain HTML, published with GitHub Pages.

## Updating the site

| To change | Edit |
|---|---|
| Members, links, social media, podcast, PDFs, video | `site-data.js` |
| HCFLC events | `data/events.json` |
| Member photos | add the file to `assets/members/` and put its name in `site-data.js` |
| Meeting minutes and other PDFs | add the PDF to `minutes/` or `docs/` and link it in `site-data.js` |

Workforce Solutions events update on their own every 4 hours
(`.github/workflows/calendars.yml` runs `scripts/fetch_calendars.py`, which writes `data/partner-events.json`).
To add another partner calendar that offers an iCal link, add it to `FEEDS` in that script.

## Publishing

Settings → Pages → Deploy from branch → `main` / root.
