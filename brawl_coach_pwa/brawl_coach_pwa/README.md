# Brawl Coach V2.0

A free, unofficial, personal draft board. No account or API key is required.

## Updating GitHub Pages from V1

Extract the ZIP. Open the brawl-coach repository on the main branch. In the file list click the existing brawl_coach_pwa folder. Use Add file → Upload files. On your PC open the extracted brawl_coach_pwa folder, select everything inside it and drag those files to GitHub. Commit to main. Keep Pages set to main and /(root). Check that brawl_coach_pwa/index.html is one folder deep. GitHub publishes the folder under the same address.

After the Pages deployment succeeds, close the Home Screen app and reopen it with internet access. V1 may display on the first launch while the new service worker installs. Close the app completely and reopen. V2 has a purple map banner and Scan in the header. If needed open the app URL with ?v=2 appended in Safari. Saved drafts and CSV data use local browser storage, which can differ between Safari and an installed app. Do not clear website data unless you have backed up your statistics.

## Draft controls

- Tap the map to change modes and search the catalog or enter a missing map. The banner is decorative. The map list includes historical maps and can show previews online.
- Tap the first-pick toggle to switch sides. Tap a brawler to fill the highlighted slot. Bans share a single exclusion list. Record duplicate bans once. Tap Go to picks to skip unused bans. Picks follow 1–2–2–1. Tap a slot to replace or remove a selection. Undo and reset work in the current session.
- Use Filters for class, rarity and sorting. Fit sorts by tactical score. Win rate shows sample-adjusted CSV rates when present.
- Scan reads visible English text from a screenshot. Assign each recognized name to a side or ban. It cannot identify portraits alone or watch another app. Recognition is experimental. The image is handled by the browser, never intentionally uploaded. Tesseract.js, its worker, language files and engine download from third-party hosts. Only scan screenshots you are comfortable processing with that code.
- The settings button in the header opens local CSV import and export. Turn off portraits to use initials. The draft and catalog cache stay on device. An internet connection is needed for external images, catalog refresh and OCR downloads.

## What Coach means

This version does not connect to live match results. Suggestions are experimental heuristics. Mode role preferences and a short list of maps with long sightlines, bushes or walls determine bans. Picks add role matchup rules and role coverage. Recommendations for opponent slots are from their perspective. Equal scores sort alphabetically. No automatic eligibility checks. Validate advice against the current season and your available brawlers.

Use stats-template.csv with map, mode, brawler, win_rate and sample_size. Rates are percentages between 0 and 100. pick_rate is retained for compatibility. Use All Ranked or blank for overall data. Other supported rank labels are Diamond, Mythic, Legendary and Masters. Use one time window, one source and non-overlapping samples within each rank group. Record matchup rows separately with counter set to the opposing brawler and/or ally set to a teammate. Never substitute a matchup row for the general row. Only import statistics you may use.

For each group, rates are weighted by sample size and adjusted with 250 hypothetical games at 50%. Blend averages the overall and high-rank estimates if both exist, or uses the available estimate alone. They can overlap and are not independent. The app adjusts tactical scores by at most 5 points for general stats and 4 for contextual results. The coach lists raw rates and sample sizes when available. These scores are uncalibrated and are not personal win probabilities.

## Credits and maintenance

- Brawler catalog snapshot, ID references and artwork links via https://brawlify.com/brawlers and https://github.com/Brawlify/CDN
- Online catalog refresh from https://api.brawlapi.com/v1/brawlers and https://api.brawlapi.com/v1/maps. Results are not official Supercell Ranked statistics. Images may be unavailable or delayed.
- OCR via https://github.com/naptha/tesseract.js (Apache 2.0). Barlow Condensed and DM Sans under the licenses in Fonts.txt.
- This material is unofficial and is not endorsed by Supercell. For more information see https://supercell.com/en/fan-content-policy/
- For future releases change the cache version in sw.js. Serve over HTTPS or localhost.
