# Light up Britain · 点亮英国

A two-minute map game built on the [GB Grid Queue Map](../). Live: https://reailab-works.github.io/uk-grid-map/light-up/

Every dot on the map is a real project waiting to connect to Great Britain's transmission grid. You have four years (2027 to 2030) and limited room each year. Tap a dot to see the project, approve the ones you trust, then end the year: built projects rise on the map and power flows to the nearest city; stalled ones leave an empty plot. One new rule arrives each year (room is limited; Scotland's export south is capped; queue reform removes projects without Gate 2). At the end, three maps compare the old first-come rule, your choices and the new first-ready rule on the same projects with the same luck.

中文：地图上每个圆点都是一个真的在排队的项目。四年里每年位置有限，点圆点看它是谁，批你信得过的，然后过完这一年：建成的在原地立起来，电流向最近的城市；烂尾的留下一块空地。每年多一条规矩。最后三张地图并排，比较旧规矩、你和新规矩。右上角可切换中英文。

## What it looks like

Screenshots from one play-through of the English version (the game deals a different set of projects each time).

![Game screen in 2028: a card for a 50 MW battery project is open over the map of Great Britain, showing its contracted year 2026, its stage (building), a 100% build odds bar and an Approve button; the panel on the right shows room left this year and Scotland's export cap](shot-1-choose.png)

**1. Choose.** Tap a dot to open the project: technology, contracted year, name, connection site, size, stage and the odds of it being built (a game setting, see below). The right-hand panel shows how much room is left this year and how much of Scotland's export cap is used. 点一个圆点看项目，右边是今年还剩多少位置。

![Map at the end of 2029: batteries are drawn where projects were built, joined by lines to the lit cities Aberdeen, Glasgow, Manchester and Norwich; a dashed crossed square near Norwich marks a stalled project; counters read 1.0 GW connected and 0.4 GW left empty](shot-2-year-end.png)

**2. End the year.** Projects that get built are drawn where they stand, and a line carries power to the nearest city, which lights up and shows its name. A dashed crossed square is a project that was given a place and then stalled. The dashed line is the Scotland to England boundary (B6). 年底建成的项目立在原地，电流向最近的城市；打叉的小方框是批了却烂尾的项目。

![End screen with three maps side by side: under the old rule (earliest contracted year first) 0.8 GW connected and 1.0 GW left empty, the player 1.1 GW and 0.4 GW, under the new rule (most advanced first) 1.1 GW and 0.6 GW](shot-3-three-maps.png)

**3. Compare.** After four years, three maps with the same projects and the same luck: the old rule (earliest contracted year first, no readiness check), your choices, and the new rule (most advanced stage first, Gate 2 required after the reform). 四年后三张地图并排：旧规矩（合同年份早的先批）、你、新规矩（进度靠前的先批）。

## What is real data

- Project name, capacity, stage, Gate 2 flag and connection site come from the NESO TEC register, snapshot of 19 November 2026 (the same snapshot as the map). The deck is the 1,259 queued projects of 50 to 2,000 MW that could be placed on the map; projects north of 59.2°N are left out so the map can be cropped.
- Locations reuse the substation table of the main map.

## What has a published source

- Overall build odds follow NESO's statement that up to 70% of projects in the queue may never be built ([NESO connections reform document](https://www.neso.energy/document/346816/download)).
- The Scotland to England boundary (B6) as the main bottleneck ([UKERC, June 2025](https://ukerc.ac.uk/news/transmission-network-unavailability-the-quiet-driving-force-behind-rising-curtailment-costs-in-great-britain/)).
- The queue was re-ordered by "ready and needed" in December 2025 ([NESO connections reform results](https://www.neso.energy/industry-information/connections-reform/connections-reform-results)).
- "Homes" equivalents use 2,700 kWh a year per household ([Ofgem](https://www.ofgem.gov.uk/average-gas-and-electricity-usage)) and 2025 load factors of 36.4% (offshore wind), 24.1% (onshore wind) and 11.1% (solar) from [DUKES chapter 6](https://www.gov.uk/government/statistics/renewable-sources-of-energy-chapter-6-digest-of-united-kingdom-energy-statistics-dukes). Storage and other plant are shown as power divided by a household's average demand.

## What is a game setting (not data, not a forecast)

- Build odds by stage: under construction 100%, consented 90%, awaiting consents 65%, scoping 18%. Only the overall level is anchored to the NESO figure; the split between stages is chosen for the game.
- Yearly room is 45% of the approvable MW on the map that year (60% in year one). Scotland's cap is 35% of that.
- Stages are not dealt in their real proportions (about four-fifths of the real queue is scoping).
- Each year's projects deliberately include two kinds that show why the order matters: projects with an early contracted year that are still at scoping (212 of the 980 scoping projects that can be dealt are contracted for 2030 or earlier), and ready projects with a later year (34 of the 163 under construction or consented are contracted for 2030 or later). Both kinds are real register entries, dealt more often than their share of the queue.
- Power flowing to the nearest city is an illustration, not real power flow. City positions are indicative. The small drawings are by technology type, not pictures of the projects.
- The "old rule" approves the earliest contracted year first and does not check Gate 2, so in the last two years it can pick projects the player and the new rule cannot. The register has no application date, so contracted year stands in for queue position and ties are broken at random. The "new rule" approves the most advanced stage first. All three face the same projects, the same room and the same build outcomes.
- With these settings the two rules usually differ: over 5,000 deals the new rule connects more than the old rule in about seven in ten, less in about one in seven, and averages 1.4 GW connected and 0.4 GW left empty against 1.1 GW and 0.8 GW. Run `node check-rules.js` to reproduce.

## Files

- `index.html`: the whole game (markup, styles, script).
- `data.js`: the deck (`CARDS`) and a simplified coastline (`LAND`).
- `reai.js`: REAI Lab logo builder.
- `check-rules.js`: counts how often the old and new rules differ, using the code in `index.html`.
- `og.png`: link preview image.
- `shot-1-choose.png`, `shot-2-year-end.png`, `shot-3-three-maps.png`: the screenshots above.

No build step. Open `index.html` in a browser. Fonts load from Google Fonts without blocking; the page falls back to system fonts if they are unreachable.

## Licences and attribution

Supported by National Energy SO Open Data, used under the NESO Open Data Licence. Substation locations © OpenStreetMap contributors (ODbL). Coastline: Natural Earth (public domain). This is an independent project, not affiliated with or endorsed by NESO, any network operator or developer.
