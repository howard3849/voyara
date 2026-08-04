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
