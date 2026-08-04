# Voyara

Voyara is a read-only travel intelligence dashboard that turns private itinerary data into a structured whole-trip view. It centers the experience on an interactive destination map and a vertical day-column itinerary, then organizes reservations, transportation, economics, weather, food, attractions, research, decisions, health, deadlines, and sources into responsive dashboard tiles.

## Private-data architecture

- The public GitHub repository contains the application shell and workbook-loading logic, not personal itinerary data.
- Private trips are stored in a separate Google Sheet selected under **Settings → Private data workbook**.
- The workbook URL is stored only in that browser's local storage.
- With no workbook URL, Voyara displays an empty dashboard skeleton.
- The current link-based loader requires a Google Sheet that permits read access by link. Do not use **Publish to web**.
- Restricted-sheet access through Google authentication is planned for a later release.

## Requirements

- Static web hosting such as GitHub Pages, or a local HTTP server.
- JavaScript enabled.
- Internet access for map tiles and the connected Google Sheet.
- A `TripsJSON` worksheet containing `trip_id`, `trip_name`, and `trip_json` columns.

## Run locally

Double-click `dev/Start Voyara.command`, or run:

```bash
python3 -m http.server 8787 --bind 127.0.0.1
```

The launchers resolve the repository relative to their own `dev/` folder rather than hard-coding a Mac username.

## Version history

### 0.7.0 — Complete private trip library and workbook health report

Rescanned the China, Japan, England, DTLA, Hsin-fang, and Family Vacation sources. The private workbook now contains ten structured trip records, including four separate family-vacation candidates, with daily events, mapped places, transport, reservations, tasks, deadlines, and source provenance. Added a `DataQuality` worksheet and an expandable trip-level health report in Settings covering event counts, mapped places, map-link coverage, empty days, broken links, unmapped places, and unresolved dates.

### 0.6.1 — Mapped private trips and workbook diagnostics

Added place normalization, stable place IDs, alias-based itinerary-to-place linking, route generation, richer connection diagnostics, weather normalization, and safer active-trip reconciliation. Rebuilt the private Copenhagen–Stockholm–Scotland workbook with its complete 18-day itinerary, mapped destinations and activity locations, tasks, costs, food, attractions, transportation, and reservations.

### 0.6.0 — Public application/private workbook separation

Removed personal itinerary data from the public repository. Added the private Google Sheet URL setting, link-based workbook loading, connection testing, reload and disconnect controls, and an empty first-launch dashboard when no workbook is configured.

### 0.5.5 — Navigation icons, compact toolbar, and reliable map fit

Added icons throughout the left navigation, moved dashboard-only controls into the shared toolbar, repaired dashboard restoration, ordered trips by temporal relevance, and hardened Leaflet sizing and destination fitting.

### 0.5.4 — Unified controls and Nordic/Scotland prototype

Added phone, tablet, desktop, search, and settings controls, and introduced the first structured Copenhagen–Stockholm–Scotland dashboard prototype.

### 0.5.0 — Dashboard engine and extraction buckets

Added movable and resizable dashboard tiles, bucket pages, browser-side source parsing, rule-based extraction, destination mapping, and the vertical date-column itinerary.

### 0.4.0 — Dashboard canvas skeleton

Created the full-screen responsive dashboard canvas and its major travel-information tiles.

### 0.3.0 — Static map-first foundation

Renamed the product to Voyara and converted it into a static GitHub Pages-compatible application.
