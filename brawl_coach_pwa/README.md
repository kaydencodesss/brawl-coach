# Brawl Coach — iPhone PWA prototype

A static, installable Progressive Web App for a personal Brawl Stars Ranked drafting workflow.

## What works in this prototype
- Dark, mobile-first draft board for mode, map, rank, bans and picks.
- Screenshot selection and browser-side OCR using Tesseract.js loaded from a CDN.
- OCR suggestions are manually reviewed and assigned; OCR is not guaranteed to identify all brawlers.
- CSV import for map/mode/brawler win-rate data, stored in browser local storage.
- Simple sample-size-adjusted candidate ranking. It does **not** claim a candidate's win rate is your chance to win.
- Offline shell caching after first load.

## Important limitations
- This is a static PWA, not a native iOS app. Safari does not allow a normal website to continuously inspect Brawl Stars or show an unrestricted floating overlay.
- The official Supercell API is authenticated and IP-whitelisted. Do not put an API token in `app.js` or any client-side file. A server-side proxy is needed for a live API connection.
- Supercell's API does not provide a global Ranked win-rate table. Independent statistics are sample-based estimates. Check each provider's methodology, freshness, rank filters, and reuse terms before importing data.
- The first build intentionally contains no fabricated win rates or matchup scores. A verified statistics feed and a documented counter/synergy dataset are needed for those features.
- OCR uses Tesseract.js from jsDelivr; its first use requires internet access. The static app shell can still be used without OCR.

## Deploy free
1. Create a GitHub repository and upload all files in this folder, or use Cloudflare Pages direct upload.
2. Publish the folder as a static site over HTTPS.
3. Open the published URL in Safari on iPhone.
4. Tap Share → Add to Home Screen.
5. Launch Brawl Coach from its new Home Screen icon.

Hosting:
- GitHub Pages: https://pages.github.com/
- Cloudflare Pages: https://pages.cloudflare.com/

## CSV format
Required header:
`map,mode,brawler,win_rate,pick_rate,sample_size`

Optional columns:
`rank,counter,ally`

Example row (illustrative only; not real Brawl Stars statistics):
`Example Map,Knockout,Example Brawler,52.4,8.1,1200`

Do not treat the example row as real meta data.

## Sources to review
- Supercell API docs: https://developer.brawlstars.com/#/documentation
- Brawl Data methodology: https://brawl-data.com/about
- Brawl Codex methodology: https://brawl-codex.com/en/about
- Brawl Planet methodology: https://www.brawlplanet.com/about

Personal-use fan project. Not affiliated with or endorsed by Supercell.
