# GB Grid Queue Map

**594.6 GW is waiting to connect to Great Britain's transmission grid. Only 81.8 GW is connected today.**

An interactive map of the NESO Transmission Entry Capacity (TEC) register: every project in the connection queue, placed on the substation it is waiting for.

**Live site: https://reailab-works.github.io/uk-grid-map/**

[![Preview of the map: 594.6 GW waiting to connect and 81.8 GW connected, beside a map of Great Britain where each circle is a substation sized by the capacity queuing there and coloured by technology](og.png)](https://reailab-works.github.io/uk-grid-map/)

*Each circle is a substation; its size is the capacity queuing there and its colour the main technology. 每个圆是一座变电站，大小是在那里排队的容量，颜色是主要技术类型。*

英国输电网并网排队地图：594.6 GW 在排队，目前已并网只有 81.8 GW。网页支持中文（右上角切换），点左上角的"30 秒看懂"有 6 步导览。

## Light up Britain (a two-minute game)

**Play: https://reailab-works.github.io/uk-grid-map/light-up/**

[![Light up Britain at the end of a game year: built projects are drawn on a map of Great Britain with lines to the cities they light up, a crossed square marks one that stalled, and counters show GW connected and GW left empty](light-up/shot-2-year-end.png)](https://reailab-works.github.io/uk-grid-map/light-up/)

*The game at the end of a year: projects that were built stand on the map and light up the nearest city. 游戏里一年结束时的画面：建成的项目立在地图上，点亮最近的城市。*

The same queue, turned into a small map game. Every dot is a real project from the register. Each year you decide who gets a place on the grid; at year end the projects that get built rise on the map and light up the nearest city, and the ones that stall leave an empty plot. After four years you see three maps side by side: Britain under the old first-come rule, your Britain, and Britain under the new first-ready rule. See [light-up/README.md](light-up/README.md) for what is data and what is a game setting.

《点亮英国》：把同一份排队数据做成两分钟的地图小游戏。每个圆点是登记表里的真实项目，你决定把电网的位置给谁。

## What you can do

- Press the 30-second tour: six steps that fly to the numbers worth knowing (queue vs connected, what is under construction, batteries, one developer's 18 GW, the longest queue, offshore wind).
- Click any circle to see the projects behind it, their status and contracted year, plus the 400 kV and 275 kV circuits at that substation.
- Filter by technology, project status or contracted year, or press play to watch the queue build up year by year.
- Search by substation, project or developer.

## Data

- Queue: [NESO TEC register](https://www.neso.energy/data-portal/transmission-entry-capacity-tec-register), snapshot of 19 November 2026. 2,186 entries: 1,795 queued (594,620 MW), the rest connected (81,774 MW).
- Substation locations: OpenStreetMap, matched by name. Fallbacks: PyPSA-GB ETYS coordinates, FES 2025 GSP centroids and Nominatim place lookups.
- Circuits: NESO ETYS 2024 Appendix B, via [PyPSA-GB](https://github.com/andrewlyden/PyPSA-GB). 441 links at 400 kV and 275 kV.

## Read this before quoting a number

- 84% of the queued MW is placed on the map. The rest could not be matched to a location and is still counted in the headline total.
- Dashed rings are planned connection nodes with no substation yet. Their position is an approximate area.
- Circuits are drawn as straight lines between substations. They show which substations connect, not the real route.
- The moving light on 400 kV lines is decoration. It does not show power flow.
- Technology groups simplify the TEC plant types. Hybrids are assigned to one group (offshore wind first, then onshore wind, then solar + storage, then storage).
- Status comes straight from the register. Scoping means an early-stage entry, not a project with consent.

## Run it locally

No build step. Open index.html in a browser. The data is embedded as data/tec.js and data/substations.js, so the page makes no calls to NESO when it loads. The coastline is drawn from data/land.js, so there are no map tiles. Leaflet and fonts load from their CDNs.

To update the data, replace the rows in data/tec.js with a newer TEC register export.

## Licences and attribution

- TEC register: Supported by National Energy SO Open Data. Used under the [NESO Open Data Licence](https://www.neso.energy/data-portal/neso-open-licence).
- Substation locations: © OpenStreetMap contributors, available under the [Open Database Licence (ODbL)](https://opendatacommons.org/licenses/odbl/). The location table in data/substations.js is derived from OpenStreetMap and is shared under the ODbL as well.
- Circuits and some coordinates: [PyPSA-GB](https://github.com/andrewlyden/PyPSA-GB) (MIT), from NESO ETYS 2024 Appendix B.
- Coastlines: [Natural Earth](https://www.naturalearthdata.com/) (public domain), via world-atlas. Map library: Leaflet.

This is an independent project. It is not affiliated with or endorsed by NESO or any network operator.

## Contributing

Ideas, corrections and collaborators are welcome. If a project sits at the wrong substation, a location is off, or you would like to add another dataset, please open an issue or a pull request.
