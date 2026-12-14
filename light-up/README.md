# Light up Britain · 点亮英国

A two-minute map game built on the [GB Grid Queue Map](../). Live: https://reailab-works.github.io/uk-grid-map/light-up/

Every dot on the map is a real project waiting to connect to Great Britain's transmission grid. You have four years (2027 to 2030) and limited room each year. Tap a dot to see the project, approve the ones you trust, then end the year: built projects rise on the map and power flows to the nearest city; stalled ones leave an empty plot. One new rule arrives each year (room is limited; Scotland's export south is capped; queue reform removes projects without Gate 2). At the end, three maps compare the old first-come rule, your choices and the new first-ready rule on the same projects with the same luck.

中文：地图上每个圆点都是一个真的在排队的项目。四年里每年位置有限，点圆点看它是谁，批你信得过的，然后过完这一年：建成的在原地立起来，电流向最近的城市；烂尾的留下一块空地。每年多一条规矩。最后三张地图并排，比较旧规矩、你和新规矩。右上角可切换中英文。

## What it looks like

Screenshots from one play-through of the English version (the game deals a different set of projects each time).

![Game screen in 2028: a card for a 78 MW battery project is open over the map of Great Britain, showing its stage, a 90% build odds bar and an Approve button; the panel on the right shows room left this year and Scotland's export cap](shot-1-choose.png)

**1. Choose.** Tap a dot to open the project: name, connection site, size, stage and the odds of it being built (a game setting, see below). The right-hand panel shows how much room is left this year and how much of Scotland's export cap is used. 点一个圆点看项目，右边是今年还剩多少位置。

![Map at the end of 2029: wind turbines, solar panels and batteries are drawn where projects were built, joined by lines to lit cities such as Glasgow, Edinburgh, Newcastle and London; counters read 0.7 GW connected and 0.0 GW left empty](shot-2-year-end.png)

**2. End the year.** Projects that get built are drawn where they stand, and a line carries power to the nearest city, which lights up and shows its name. The dashed line is the Scotland to England boundary (B6). 年底建成的项目立在原地，电流向最近的城市。

![End screen with three maps side by side: under the old rule 1.1 GW connected and 0.5 GW left empty, the player 1.2 GW and 0.0 GW, under the new rule 1.2 GW and 0.2 GW](shot-3-three-maps.png)

**3. Compare.** After four years, three maps of the same projects with the same luck: the old first-come rule, your choices and the new first-ready rule. A small crossed square marks a project that was given a place and then stalled. 四年后三张地图并排：旧规矩、你、新规矩；打叉的小方框是批了却烂尾的项目。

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
- Power flowing to the nearest city is an illustration, not real power flow. City positions are indicative. The small drawings are by technology type, not pictures of the projects.
- The "old rule" picks by contracted year; the "new rule" picks by stage. Both face the same projects and the same outcomes as the player.

## Files

- `index.html`: the whole game (markup, styles, script).
- `data.js`: the deck (`CARDS`) and a simplified coastline (`LAND`).
- `reai.js`: REAI Lab logo builder.
- `og.png`: link preview image.
- `shot-1-choose.png`, `shot-2-year-end.png`, `shot-3-three-maps.png`: the screenshots above.

No build step. Open `index.html` in a browser. Fonts load from Google Fonts without blocking; the page falls back to system fonts if they are unreachable.

## Licences and attribution

Supported by National Energy SO Open Data, used under the NESO Open Data Licence. Substation locations © OpenStreetMap contributors (ODbL). Coastline: Natural Earth (public domain). This is an independent project, not affiliated with or endorsed by NESO, any network operator or developer.
