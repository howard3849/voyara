# Voyara

Voyara is a read-only travel intelligence dashboard that turns scattered, freeform itinerary files into a structured whole-trip view. It centers the experience on an interactive destination map and a vertical day-column itinerary, then organizes reservations, transportation, economics, weather, food, attractions, research, decisions, health, deadlines, and sources into responsive dashboard tiles. Original Google Docs, Sheets, PDFs, and notes remain authoritative.

## Requirements
- Static web hosting such as GitHub Pages.
- Source documents must be accessible by open/share link, or copied into the browser workspace.
- JavaScript must be enabled.
- Internet access is needed for map tiles and remote source links.

## Architecture
- Static HTML, CSS, and JavaScript
- No Node runtime, SQL, Google OAuth, or Apps Script
- Local settings in browser storage
- Read-only source workflow: edit the original, return to Voyara, and refresh

## Run locally
Double-click `dev/Start Voyara.command`, or run `python3 -m http.server 8787 --bind 127.0.0.1`.

## Version history

### 0.5.5 — Navigation icons, compact toolbar, and reliable map fit

Added an icon for every left-navigation destination so the collapsed rail remains identifiable. Dashboard-only Arrange and Rebuild controls now share the main top toolbar and disappear on secondary pages. Dashboard navigation reliably restores the canvas, trip choices are ordered from upcoming/current to recent past with undated items last, and map Fit now invalidates the Leaflet viewport before fitting valid destination coordinates.

### 0.5.4 — Unified controls and populated Nordic/Scotland trip

Voyara now uses the Chrona-style top-right controls for phone, tablet, desktop, search, and settings, with uniform 44-pixel buttons and a larger Settings gear. The Copenhagen–Stockholm–Scotland trip is no longer an empty shell: its August 11–28 itinerary, destination map, transportation, reservations, attractions, food, tasks, and major trip hubs are populated from the uploaded workbook.

### 0.5.3 — Dashboard startup fix

Fixed a JavaScript initialization error introduced in 0.5.2. The cache-busted page referenced an undefined navigation-shell variable while building the left menu, which stopped the application before dashboard data rendered. Voyara now initializes normally whether launched with or without the `?release=` query parameter.

### 0.5.2 — Navigation, trip library, and tile usability

Voyara now shows all bundled trips plus a trip shell inferred for every imported source. The trip chooser behaves like an anchored dropdown, the dashboard hamburger opens an overlay navigation panel, and Workspace/Reference is reachable directly from the dashboard. Tile headers remain fixed while their bodies scroll in either direction, and Arrange Tiles now exposes explicit width/height presets. Top-bar controls, including Settings, use a standardized 44-pixel button size.

### 0.5.1 — Cache-safe launch

The Mac launchers now read the current `VERSION` file and open Voyara with a release-specific URL such as `/?release=0.5.1`. This prevents the browser from silently restoring an older cached `index.html`; the release also adds cache-control hints and synchronizes all active version references.

### 0.5.0 — Dashboard engine and extraction buckets

Voyara now has a functional dashboard engine rather than a static shell. Tiles can be rearranged and resized with layouts saved locally; every tile opens a working bucket page; imported TXT, Markdown, CSV, JSON, XLS, and XLSX files are parsed in the browser and classified into shared travel buckets with source provenance. The destination map, vertical date-column itinerary, Google Maps actions, workspace rebuild flow, and presentation-only source model are wired together.

### 0.4.1 — Corrected Mac launchers

Corrected all development launcher scripts to use the actual Voyara repository path at `/Users/Admin/Library/Mobile Documents/com~apple~CloudDocs/Projects/Voyara`. The Start and native-app launchers now stop any existing server on port 8787 before starting the current release, preventing an older Voyara instance from remaining active.

### 0.4.0 — Dashboard canvas skeleton
Rebuilt the first page as a full-screen, non-scrolling dashboard canvas. Added the complete responsive tile skeleton, destination-only map bounds, Google Maps actions, vertical date columns with Morning/Afternoon/Evening sections, collapsible navigation for secondary pages, and generic recovered-content bucket pages for unfinished sections.

### 0.3.0 — Static map-first foundation
Renamed the project to Voyara and converted it into a static GitHub Pages application. Added the first map, itinerary overview, source workspace, Settings page, and browser-local source handling while removing Node, SQL, OAuth, and Apps Script dependencies.
