# Voyara Design Principles

## Purpose
Voyara collects fragmented, freeform trip information and presents it as a structured whole-trip view so useful information does not disappear inside source documents. Voyara is presentation-only; original files remain authoritative.

## Dashboard
- Dashboard is the first page and fills one desktop viewport without page scrolling.
- A responsive 12-column by 6-row canvas hosts movable/resizable tile concepts.
- Interactive destination map and daily itinerary are the centerpiece tiles.
- Secondary pages use collapsible left navigation and right-side content.
- Tiles may start as placeholders, but each bucket must expose recovered content.

## Daily itinerary
- One vertical column per date.
- Morning, Afternoon, and Evening stack vertically inside each date column.
- All three sections fit vertically within the tile.
- More dates scroll horizontally.
- One event per line with a right-aligned category chip.

## Map
- Exclude distant home origin from destination map bounds.
- Include arrival airport when it belongs to the destination region.
- Allow normal pan and zoom after initial fit.
- Use hub-first marker density and category filters.
- All external location and route actions open Google Maps.

## Universal buckets
1. Interactive Map
2. Daily Itinerary
3. Trip Snapshot
4. Readiness
5. Reservations
6. Transportation
7. Important Dates
8. Trip Economics
9. Weather and Contingency
10. Food and Restaurants
11. Attractions and Activities
12. Research Library
13. Decision Tracker
14. Health and Emergency
15. Sources and Workspace

## Unprocessed bucket rule
Until a bucket receives a specialized visualization, Voyara must still retrieve and display relevant text, tables, and snippets in a plain monospace view with bullet-separated topics and source references. No relevant content should be silently discarded.

## Responsive tiles
Each tile owns compact, medium, large, and expanded presentations. Canvas location may change without making the tile useless.

## Technology
Static GitHub Pages application. No Node runtime, SQL, OAuth, or Apps Script. Browser storage holds device settings and copied references.

## Navigation and tile usability decisions (0.5.3)

- The trip selector opens as a popover anchored directly below its trigger, not as a centered modal.
- The dashboard hamburger opens an overlay navigation panel without reducing the dashboard canvas.
- Secondary pages continue to use a persistent/collapsible left navigation.
- Every tile has a fixed header and an independently scrollable body.
- Tile bodies support both horizontal and vertical overflow while scrollbar chrome remains hidden.
- Tile sizes are selected from explicit grid presets; the canvas remains a 12-column responsive grid.
- Shared top-bar icon buttons use a 44-pixel target for consistency with Chrona and MailCRM.
- The trip library includes bundled trips and one inferred trip shell for every imported source until deeper grouping logic is implemented.

## Shared top-bar controls (0.5.4)

Voyara follows Chrona's top-right control order: Phone, Tablet, Desktop, Search, and Settings. Controls use a consistent 44-pixel button box and line-style SVG icons. Screen preview mode persists locally.

## Bundled structured trip rule

A bundled trip must not remain an empty dashboard when usable itinerary content has been provided. Multi-sheet itineraries should populate day columns, map hubs, and the corresponding food, transportation, reservation, attraction, packing, task, and expense buckets.

## Navigation and toolbar refinements (0.5.5)

- Every navigation destination requires a persistent icon so the collapsed rail remains understandable.
- Dashboard-only controls occupy the shared top toolbar immediately before screen-mode controls and disappear outside the dashboard.
- Returning to Dashboard must close navigation overlays, restore the active canvas, and remeasure the map.
- Trip lists are ordered with upcoming/current dated trips first, recent past next, and undated planning collections last.
- Map Fit must use valid destination-region coordinates only and must invalidate the Leaflet viewport before fitting.
