# Changelog

## 0.6.1 — 2026-08-04

- Rebuilt the private Copenhagen–Stockholm–Scotland trip from the full source workbook.
- Added 18 populated travel days and 100 structured itinerary events.
- Added mapped hotels, restaurants, attractions, transit points, and destination hubs across Denmark, Sweden, and Scotland.
- Added stable place IDs and alias-based matching that links itinerary events to map records without duplicating private data in GitHub.
- Added route generation from the ordered map-linked itinerary events.
- Normalized workbook weather objects and missing arrays before dashboard rendering.
- Added workbook diagnostics for trip, event, place, and map-linked event counts plus the last load time.
- Cleared stale active-trip selection when connecting or disconnecting a workbook.
- Sorted workbook trips so the nearest upcoming trip becomes the default when no valid selection is stored.
- Advanced the workbook schema to version 4.
- Synchronized application, package, README, changelog, and asset-cache references to 0.6.1.

## 0.6.0 — 2026-08-03

- Removed bundled personal itinerary records from the public application data module.
- Removed the repository-hosted workbook template that contained private trip material.
- Added a private Google Sheets workbook loader using the `TripsJSON` worksheet.
- Added a Settings card for saving, testing, reloading, and disconnecting the private workbook URL.
- Stored the private workbook URL only in browser localStorage.
- Added an empty dashboard shell when no workbook is connected or the workbook cannot be read.
- Added one-time `?workbook=` connection support that removes the URL parameter after saving it.
- Added workbook validation, trip-count status, explicit connection errors, and no-store refresh requests.
- Corrected the Settings icon to preserve a centered square aspect ratio.
- Updated public asset cache references and all active version references to 0.6.0.

## 0.5.5 — 2026-08-03

- Added line-style icons to every left-navigation item.
- Preserved usable icons in the collapsed navigation rail.
- Moved Arrange Tiles, Rebuild Dashboard, and the version indicator into the shared top toolbar.
- Hid dashboard-only controls on all secondary pages.
- Fixed Dashboard navigation leaving an overlay that appeared as a blank gray canvas.
- Re-rendered the active trip and invalidated the map when returning to Dashboard.
- Hardened Leaflet sizing with ResizeObserver and explicit viewport invalidation.
- Fixed map Fit to use only valid destination coordinates and avoid world-level fallback.
- Sorted trip choices as upcoming/current, then recent past, then undated.
- Synchronized all active version references to 0.5.5.

## 0.5.4 — 2026-08-03

- Corrected all visible and active version references to 0.5.4.
- Rebuilt the top-right toolbar to match Chrona: phone, tablet, desktop, search, and settings.
- Standardized shared toolbar controls at 44 pixels and increased the Settings gear size.
- Added persistent phone, tablet, and desktop preview modes.
- Added global search across trips, places, and extracted items.
- Populated the Copenhagen–Stockholm–Scotland dashboard with 18 daily itinerary columns.
- Added mapped hubs and major places across Copenhagen, Stockholm, Edinburgh, Stirling, Glasgow, and St Andrews.
- Added structured transport, reservations, food, attractions, shows, tasks, and readiness data.

## 0.5.3 — 2026-08-03

- Fixed an undefined `shell` reference in `buildNav()` that stopped app initialization.
- Confirmed the dashboard loads with `?release=0.5.3` and with the unversioned local URL.
- Preserved anchored trip selection, dashboard overlay navigation, scrollable tile bodies, and tile size controls.
- Synchronized app, asset, package, workbook, README, and CHANGELOG versions.

## 0.5.2 — 2026-08-03

- Added All Trips view with all bundled trips and imported-source trip inference.
- Replaced the centered trip modal with a dropdown anchored below the trip selector.
- Fixed the dashboard hamburger so it opens an overlay navigation panel.
- Added direct dashboard access to Workspace/References and all secondary sections.
- Added fixed tile headers with independently scrollable horizontal/vertical bodies.
- Added explicit tile size presets from 2×1 through 12×3.
- Standardized hamburger, refresh, and Settings controls at a 44-pixel touch target.
- Added empty-state handling for trip shells that have not yet been structurally parsed.
- Preserved static GitHub Pages compatibility and cache-safe launch behavior.

## 0.5.1 — 2026-08-03

- Launchers now open `/?release=<VERSION>` instead of the unversioned root URL.
- Server readiness checks remain against the unversioned root endpoint.
- Added browser cache-control hints to `index.html`.
- Updated native Voyara.app launcher generation with the same cache-safe behavior.
- Synchronized app, assets, workbook template, README, CHANGELOG, and package version.

## 0.5.0 — 2026-08-03

- Added movable and resizable dashboard tiles with locally persisted layout.
- Made every dashboard tile clickable and connected it to a bucket detail page.
- Added a common extracted-item metadata model with category, bucket, source, confidence, and trip association.
- Added in-browser parsing for TXT, Markdown, CSV, JSON, XLS, and XLSX files.
- Added universal rule-based classification into reservations, transportation, dates, economics, weather, food, attractions, health, research, and decisions.
- Added raw monospace bucket fallback so recovered information remains visible before specialized tile designs are complete.
- Added workspace rebuild, source removal, and clear-local-workspace controls.
- Kept the destination-only map bounds rule and Google Maps external actions.
- Updated workbook and extraction schemas.

## 0.4.1 — 2026-08-03

- Corrected all Mac launcher paths to the actual Voyara repository.
- Start launcher now always terminates any process already listening on port 8787.
- Native Voyara.app generator now uses the same restart-safe behavior.
- Synchronized app and workbook template versions.

## 0.4.0 — 2026-08-03

- Rebuilt the default page as a full-screen, non-scrolling dashboard canvas.
- Added the complete 15-bucket responsive tile skeleton.
- Added destination-only map fitting that excludes distant home origins.
- Changed all external place and route actions to Google Maps.
- Replaced the itinerary table with vertical date columns containing Morning, Afternoon, and Evening sections and horizontal date scrolling.
- Added collapsible secondary navigation and bucket detail pages.
- Added generic monospace recovered-content views for unfinished buckets.
- Added Trip Snapshot, Readiness, Important Dates, Reservations, Transportation, Economics, Weather, Food, Attractions, Health, Research, and Decision tiles.
- Updated README and design documentation.

## 0.3.0 — 2026-08-03

- Renamed the product to Voyara.
- Rebuilt the app as a static GitHub Pages-compatible application.
- Added a map-first overview, source workspace, browser storage, and Settings page.
