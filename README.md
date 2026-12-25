# Brawl Coach 2.2

Personal, tap-based Ranked draft assistant for iPhone and desktop. No sign-in or paid API is required.

## Update an existing installation

Use the folder containing your working V2 index.html and roster.js. Extract the update on your PC. In GitHub's upload page for that folder, drag the five files inside the extracted folder, then commit to main. Keep the existing address and Pages settings. This update also works directly on V2.0. It needs the existing fonts, icons, manifest, template, map banner and roster. It is not a new standalone site. For a clean install use the full V2.0 package first.

Wait for the Pages deployment, open the Home Screen app online, close it completely and reopen it. The header now says Maps and the footer shows V2.2. Do not clear site data to update. The draft and imported stats keep their V2 storage keys. Installing another copy can create separate storage.

## Using the board

- Open Maps or the banner. Tap a name to switch, its star to pin or a thumbnail to inspect the layout. Search crosses all map lists. Choose a mode before entering a custom map. The optional clear switch starts a new draft. Switching normally keeps picks and bans.
- Set who goes first. Tap Protect to choose a brawler you want. Top bans and Coach exclude your plan and favor threats to it. The full roster still lets you record the actual result. Picking or banning the planned brawler clears the protection.
- Choose Top bans, Top picks or Threats for ten suggestions that refresh as the draft advances. Tap the same button to return to the full roster. Search temporarily shows matches across the roster. Tapping a tile fills the highlighted slot. Use Coach for explanations. Opponent suggestions reflect the opposing side.
- Record shared bans once. Tap Go to picks if fewer than six unique bans were made. Switch first side for the 1–2–2–1 sequence. Tap any slot to correct it, or use the trash icon for the selected slot. Undo restores the previous board during the session.
- Recent holds the last 16 distinct brawlers entered, even after a reset. Available only hides selected and banned brawlers. All 111 bundled entries remain accessible. Catalog refreshes can add entries. Verify eligibility in the game.
- Board, filters for availability, pins, recent items, stats and optional sample preference are local. The app stores no credentials. External artwork, map and roster refresh require connectivity.

## Sources and scoring

The December 2026 Season 52 list was checked against https://brawlhub.co/ranked/ranked-brawl-stars-guide/ and https://brawlzone.net/ranked . The full catalog contains older maps too. For official Ranked changes see https://supercell.com/brawlstars/en/blog/game-updates/release-notes-november-2026/ .

Coach displays one community-sampled win rate and battle count per listed map from BrawlZone in December 2026. This is a partial historical reference with no automatic refresh. These estimates are not win probabilities for your draft. Settings optionally adds a limited bonus for that featured brawler in Blend or All Ranked. This is off by default and bypassed when a CSV has rows for the map and mode. The bonus is capped at 1.6 points and attenuated for smaller samples. A missing result does not imply a poor win rate. The Win rate sort uses imported rows only.

Mode preferences, tactical map labels, sightlines, cover, scouting, objective damage, specific ability categories and opposing roles are hand-written heuristics. Neither counters nor synergies are measured probabilities. Ban rules consider first side and an optional protected pick. Ties sort alphabetically. Draft review reports role gaps. Some brawlers have only generic rules. Balance changes can make advice stale.

Use stats-template.csv with map, mode, brawler, win_rate and sample_size. Rates are percentages between 0 and 100. pick_rate is retained for compatibility. Use All Ranked or blank for overall data. Other supported rank labels are Diamond, Mythic, Legendary and Masters. Use one source and time window. Context rows use counter for the opponent and ally for a teammate. Imports replace prior stats. Export before replacing if needed. Use only data you have permission to use.

General and contextual rows are scored separately. Rates are weighted by sample size with 250 hypothetical games at 50%. Blend averages the overall and Legendary/Masters estimates when both are present or uses what is available. The groups can overlap. General stats change tactical scores by up to 5 points and context rows by up to 4. Coach lists raw rates and counts from imported rows.

## Credits

- Brawler IDs and images via https://brawlify.com/brawlers and https://github.com/Brawlify/CDN .
- Catalog refresh via https://api.brawlapi.com/v1/brawlers and https://api.brawlapi.com/v1/maps .
- Barlow Condensed and DM Sans licenses in Fonts.txt.
- This material is unofficial and is not endorsed by Supercell. See https://supercell.com/en/fan-content-policy/ .
- Increment the version in sw.js on each new release. Serve the full project over HTTPS or localhost.
