# Brawl Coach 4.0

Open the installed app online, then close and reopen it to refresh the offline shell. Preserve the existing URL and site data to keep local drafts, pins and imports.

## V4.0 competitive draft engine

Open Coach during a draft for the current pick stage. When you have consecutive turns, the first three safe recommendations can show a suggested follow-up. Coach simulates the next allied turn using the same scoring and exclusions. It saves only choices you actually make.

Map matchups use the direction supplied by the feed. A shift measures percentage points relative to usual performance. Each pair counts once, using its largest sample. Conflicting directions, malformed shifts and samples below 40 are excluded. The engine scales shifts by sample size, caps their contribution and discounts opponents a teammate already covers. The strongest available published reply informs early risk. Missing pairings fall back to role estimates. No extra win probability is inferred.

Competitive placement bonuses require above-even results. All-rank matchup rows stay labeled in bracket views. An additional cross-bracket bonus requires a positive Masters to Pro placement plus another positive bracket in Blend. Coefficients are tactical estimates. Draft performance separates V4.0 snapshots and shows strategy by stage.

## V3.9 outcome review

Open Tools → Draft performance after syncing. The default window is 28 days. This map covers the selected map and mode across saved history. Filter by engine version to separate releases. Each source stays separate. Only wins and losses with a recorded recommendation and unique draft ID count in the top-three review. Manual results are self-reported and may include incomplete drafts. Games with no recommendation snapshot cannot measure Coach performance.

The report shows the observed win rate and a 95% Wilson interval. Results are observational and can reflect player skill, opponents, queues and balance changes. The displayed percentage-point comparison requires 10 decisions per group. A map watchlist flag requires 8 picks across 3 play days and 10 other top-three selections on the same map, mode and version. Both chronological halves must be below the comparison group and the overall shortfall must be at least 10 percentage points. Flags never apply an extra scoring penalty.

Starting with 3.9, each snapshot includes the top three with personal form removed. This retains power-level effects and safety rules. The report shows when recent form changed the ranking and the record for newly promoted picks that were played. No outcomes are assigned to unplayed alternatives.

## V3.8 personal picks

Player → Personal picks enables local adjustments for the selected player. Choose one source at a time. Synced is the default. Imported results and self-reported tagged decisions require explicit selection. No new player results are shared with the repository. Switch to guest to leave a profile without removing it.

- Sync battles only checks recent results independently of profile availability. A profile timestamp can be in seconds, milliseconds or ISO format. A missing or old timestamp never activates power-level scoring. A historical profile can be displayed separately from new battle results. The time of retrieval is distinct from the newest battle.
- Synced and imported results require Ranked mode, a matching player and an identified pick. Only full lineups count for matchup scoring and draft links. Missing picks on the latest 25 incomplete synced results can be filled in under Personal picks for Manual scoring only. Excluded and unresolved drafts stay out of personal fit. Repeats with the same map and lineups within 20 minutes are grouped. A linked game takes precedence over repeated rounds of its draft. Manual entries require an identified draft and pick.
- The most recent 28 days qualify. Coach considers up to 50 wins or losses for a single brawler. Minimum counts are 5 on this map, 6 against a specific current opponent in the mode, 8 in the mode or 12 overall. The first qualifying context is used once. A result loses half its weight every 14 days. Twelve neutral observations reduce the impact of small samples.
- A personal adjustment is bounded by 1.5 fit points for synced results, 1 point for imports and 0.65 for manual records. It cannot raise evidence confidence or promote an unsafe pick. Power levels use a separate 24-hour check. Results never change ban scores or draft predictions for opponents. These are heuristic weights, with no established win-rate improvement.

## V3.7 draft performance

1. In Player, sync or use your tag locally before starting a new draft. Local selection makes no player request.
2. Set the map and pick order. Enter all six brawlers in sequence. The device saves the first three suggestions, the evidence level and a short reason before each allied choice. An out-of-order or incomplete board can lack usable decisions. Coach shows the tracking state after a complete draft.
3. After playing, sync or load a battle log from JSON under Player. Matching runs locally. No background polling or player histories in GitHub. Each device keeps up to 160 completed drafts per tag and 2,000 battles per tag.
4. Open Tools → Draft performance. Synced, imported and manually reported results have separate totals. Filter by the last week or the active map. Enter manual results under Player and select your brawler to tag the decision. Previous versions remain in the manual Coach results section.

Automatic matching requires a unique Ranked battle, player tag, matching map and mode, both three-brawler lineups, and a timestamp within 20 minutes after board completion. The battle must also uniquely identify one draft. Teams may appear in either order. Multiple possible rounds require a selection under pending drafts. One result is counted per board. It represents one battle and does not establish a series result. Exclude incorrect links in pick history. Draws stay outside the win-rate denominator. Imported files are unverified input. No result proves that a recommendation caused a win.

Repeated sync within the provider's 30-second cache window reuses a completed lookup. A partial profile sync can retry just the battle log for five minutes. Quota and access errors are never retried through another route. The public endpoints may be unavailable. Credentials do not belong in this repository.

Data status separates the date of Brawl Time Ninja's sample from the time GitHub retrieved it. Each map retains its own date. Expired samples stop contributing even when the site remains open. The scheduled ability catalog tries BrawlAPI with Brawlify as a fallback. A successful fetch does not establish that every brawler is covered.

## Using the board

- Open Maps or the banner. Tap a name to switch, its star to pin or a thumbnail to inspect the layout. Search crosses all map lists. Choose a mode before entering a custom map. The optional clear switch starts a new draft. Switching normally keeps picks and bans.
- Set who goes first. Tap Protect to choose a brawler you want. Top bans and Coach exclude your plan and favor threats to it. The full roster still lets you record the actual result. Picking or banning the planned brawler clears the protection.
- Choose Top bans, Top picks or Threats for ten suggestions that refresh as the draft advances. Tap the same button to return to the full roster. Search temporarily shows matches across the roster. Tapping a tile fills the highlighted slot. Use Coach for explanations. Opponent suggestions reflect the opposing side.
- Record shared bans once. Tap Go to picks if fewer than six unique bans were made. Switch first side for the 1–2–2–1 sequence. Tap any slot to correct it, or use the trash icon for the selected slot. Undo restores the previous board during the session.
- Recent holds the last 16 distinct brawlers entered, even after a reset. Available only hides selected and banned brawlers. All 111 bundled entries remain accessible. Catalog refreshes can add entries. Verify eligibility in the game.
- Board, filters for availability, pins, recent items, stats and optional sample preference are local. The app stores no credentials. External artwork, map and roster refresh require connectivity.

## Sources and scoring

GitHub Actions checks https://brawlzone.net/ranked and its map pages, https://brawlzone.net/ranked/stats and https://supercell.com/brawlstars/en/blog/ every six hours. The PWA reads the main branch feed on launch and hourly. Timestamps describe retrieval. Check original sources for sampling limitations and patch scope. The season 52 list is a dated offline fallback.

In all built-in Ranked views except Diamond, adjusted map rates and observed counter and trio records supplement tactical rules. Blend also uses all-map Mythic+ ban rates. BrawlZone figures older than 24 hours stop affecting recommendations. CSV rows override feed weighting on that map. Roles and terrain drive estimates when observations are missing. Estimates are labeled in Tiers. Trio coverage rates four composition checks. Actual results are shown separately.

Build suggestions use the available catalog and tactical keywords, with limited offline defaults. BrawlTools provides optional profile and recent battle data at https://api.brawltools.net/docs. Sync sends the public tag to BrawlTools directly. No keys or credentials are needed. Battle timestamps prevent double counting across syncs. Tracked results can miss games and exclude undecided results from win rates. The manual log stays separate. Local storage is device specific.

Use stats-template.csv with map, mode, brawler, win_rate and sample_size. Rates are percentages between 0 and 100. pick_rate is retained for compatibility. Use All Ranked or blank for overall data. Other supported rank labels are Diamond, Mythic, Legendary and Masters. Use one source and time window. Context rows use counter for the opponent and ally for a teammate. Imports replace prior stats. Export before replacing if needed. Use only data you have permission to use.

General and contextual rows are scored separately. Rates are weighted by sample size with 250 hypothetical games at 50%. Blend averages the overall and Legendary/Masters estimates when both are present or uses what is available. The groups can overlap. General stats change tactical scores by up to 5 points and context rows by up to 4. Coach lists raw rates and counts from imported rows.

## Credits

- Brawler IDs and images via https://brawlify.com/brawlers and https://github.com/Brawlify/CDN .
- Catalog refresh via https://api.brawlapi.com/v1/brawlers and https://api.brawlapi.com/v1/maps .
- Barlow Condensed and DM Sans licenses in Fonts.txt.
- This material is unofficial and is not endorsed by Supercell. See https://supercell.com/en/fan-content-policy/ .
- Increment the version in sw.js on each new release. Serve the full project over HTTPS or localhost.

## 3.1

The draft scorer checks remaining answers, lane and objective coverage, overlapping counters, and whether the other team can still reply. Blend adds capped bonuses for map placements in Mythic, Legendary and Masters to Pro. Rank-only views use just the selected placement group and tactical rules when no applicable import is present. No bracket counts are available, so these are secondary signals. The rank selector is in Settings.

Run `node verify.cjs` at repository root. It exercises both draft orders and partial historical scenarios from public reports. Unknown maps are left unscored in those scenarios. Tests check behavior and cannot measure win-rate improvements.

Player sync tries BrawlTools first and can use Brawl Coach Lookup for transport or gateway failures. It requires a matching profile before changing the active tag. Saved match counts are tracked only and are incomplete when sessions are missed. The app does not send player results to GitHub. Missing records, rate limits and provider problems leave the last saved results intact.

The wordmark uses outlined Barlow Condensed. The separate 512px star emblem and the QR linking to the unchanged Pages address are in this folder.

If the browser cannot reach the provider, use Player → Import a profile or battle log. Paste the English BrawlTools profile section including the matching tag, trophies and best, or paste player or battle JSON. The import is a local snapshot. It cannot independently authenticate pasted values. The app checks participant tags before merging imported results.

## 3.2

Player lookup sends a public tag to BrawlTools. It asks only for a profile and recent battles. No credentials, tag database or server-side match history are used. If the direct connection fails, the lookup service can forward the tag. Explicit rate limits are respected. The provider can return older matches even after a successful request. Compare the latest battle time with the retrieval time.

Pause falling stars in Settings. The background follows the device reduced-motion preference and pauses behind dialogs.

## 3.3

Tiers ranks frequency and placement across available map leaderboards. Rank, mode and saved filters are available. Absence from a published leaderboard means unlisted. The current map view is still in Meta. Selecting a brawler in Tiers opens map evidence, with direct links to switch maps.

Enter picks in order, then open Player and choose your brawler before logging the result. Coach results compares manual outcomes by whether the chosen brawler was in the recorded top three. It is a descriptive comparison. Editing an earlier draft choice invalidates affected snapshots.

Draft reviews used English automatic captions from SpenLC (ESl7HUWOpps, 2m38), CryingMan (1Wc2tJZRHYA, 0m51) and Drage (md79j7KpuWU, 11m20). Tests are tactical scenarios adapted from those discussions with unknown slots filled for testing. The linked esports broadcast is for further study. No video is treated as a Ranked sample.

## V3.4
Practice uses four partial reconstructions (one World Finals discussion and three creator reviews). The explanations are tactical interpretations. Counters separates featured BrawlZone pair shifts from directional role estimates. Plan uses the active map, pick order, visible lineup and protected pick. The coverage counts are rule-based. Optional personalization in Plan only applies to ally picks with a synced profile less than 24 hours old. Form uses the last 50 manually tagged non-draw games per brawler with a minimum of ten.

Blend adds bounded Brawl Time Ninja Ranked top-three map advantage and overall ban bonuses when the dated secondary sample is under 72 hours old. The December 25 seed covers 18 maps for advantage and 24 for bans. https://brawltime.ninja/tier-list/ranked is checked during feed refresh. Missing map entries are neutral. CSV overrides and Diamond bypass this supplement. Tier lists retain the BrawlZone method. Trends retain up to 32 snapshots, comparing adjusted rates on shared top lists with 100+ decisions per map in each sample. Selection bias and overlapping samples apply. This cannot measure the causal effect of a patch.

## V3.5 navigation and layout

Draft is the default view. The top navigation becomes a bottom bar at 800 CSS pixels and below, with a compact two-pane exception for landscape phones. Counters, Practice and Player open directly. Tools opens a searchable directory with three groups.

- Draft & practice contains Maps, Ban planner, Counters and Practice.
- Meta & research contains Map stats, Tier list, Trends, Builds, Patch notes and Data status.
- Player & settings contains Player tracker and Settings.

Tap the map to change it. The draft heading has shortcuts to Ban plan and Tier list. Tap the grid in a panel to switch tools. Close returns to the draft. Press Ctrl or Command plus K to search tools or / to find a brawler. Saved uses the same shortlist as Tier list.

The 12-column layout caps at 1240px with five columns for the match and seven for the roster. On larger screens the three quick suggestions apply a selection directly. On small screens use Top bans or Top picks, or open Coach for explanations. The active turn sticks while the roster scrolls. Layout QA lives in qa/layout.html at the repository root. Run node qa/navigation.cjs from the repository root to check the main routes, shortcuts and draft preservation.

Coach shows whether a suggestion used a CSV row, BrawlZone data, Brawl Time Ninja data, both community sources or only tactical rules. These describe available inputs. They do not measure predictive accuracy. The header shows Ranked check age when data checks pass and otherwise flags limited coverage. Open Data status for timestamps by source.

## V3.6 draft intelligence

- Choose Data & settings → Rank sample → Masters for the published Masters to Pro cohort. Blend also prioritizes that cohort. Broad map win rates, direct counters and trio results are labeled all ranks. Placements have no published bracket counts. Missing a top list never counts as a loss.
- Open Coach to see evidence, risks and team needs. Blind picks put less weight on generic class bonuses. The final pick prioritizes observed counters and missing objectives. Double throwers, tanks into two tank answers, unprotected artillery into dive, and teams missing Heist damage or open-lane range move behind viable alternatives. These checks are tactical estimates.
- High confidence requires two recent map signals, at least 500 all-rank decisions and direct evidence for every known opponent or protected pick. Medium indicates partial evidence. Low includes unsupported or risky choices. No confidence label estimates the probability of winning. Manual results in Player remain separated from synced battles.
- BrawlZone supplies Ranked map lists, sampled matchup direction, trios and Mythic+ bans with a 24-hour limit including reported lag. Brawl Time Ninja supplies Ranked map advantage and bans for up to 72 hours from each page date. GitHub attempts updates every six hours. Partial data is normal when a request fails. Brawlify provides catalog data. Supercell posts and historical practice scenarios are references and do not give picks a score.
- Profile sync preserves prior history when battles are missing. Retry within five minutes after a partial sync to query just the log. Personal scoring now uses the V3.8 rules above. Never put credentials in this static site.
