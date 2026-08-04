# Voyara Design Principles

This document records the stable product and interface decisions for Voyara so future coding work can continue consistently across chats and releases.

## Product purpose

Voyara collects fragmented, freeform trip-planning information from many source documents and presents it as one coherent, structured view. The original files remain authoritative. Voyara is a read-only interpretation and presentation layer: users correct or add information in the original source, then refresh Voyara to confirm that the dashboard interpreted the change correctly.

A central design goal is that no useful source information should be discarded merely because the relevant dashboard tile has not yet been fully designed. Every recovered item should be placed into an appropriate bucket and remain viewable.

## Core principles

1. **Whole-picture first**  
   The opening screen is a full-screen, non-scrollable dashboard on desktop. It should communicate the trip at a glance before the user opens any detail page.

2. **Map and daily itinerary are the centerpieces**  
   The interactive destination map and the daily itinerary overview occupy the most important dashboard space. Supporting tiles surround them.

3. **Original sources remain authoritative**  
   Voyara does not become a second itinerary editor. Any correction, addition, or deletion happens in the original Google Doc, Google Sheet, email, PDF, or other source. Voyara refreshes and reinterprets the source.

4. **No source information goes to waste**  
   Fragmented text, tables, notes, screenshots, and snippets must be collected into planned data buckets, even when the final tile presentation has not yet been developed.

5. **Progressive refinement**  
   A tile may begin as a simple raw-content bucket and later evolve into a visual, connected, and interactive component without changing the underlying extraction categories.

6. **Dashboard tiles are movable and resizable**  
   The dashboard follows the movable/expandable canvas concept used by MailCRM’s profile canvas. Tile placement is not permanently fixed.

7. **Responsive tiles own their presentation rules**  
   Each tile must remain useful at multiple sizes. The same tile may show a compact metric, a summary list, a table, or a full visualization depending on its dimensions.

8. **Dashboard is the starting route**  
   Voyara always opens to the dashboard. Secondary sections may use a collapsible left navigation with content on the right.

9. **Destination-region map bounds**  
   The initial map fit excludes distant home origins and distant connection airports. It should frame only destination-region cities, arrival airports near the trip, hotels, attractions, restaurants, local transit, and other relevant trip locations. The map remains continuous and freely pannable/zoomable.

10. **Google Maps for external actions**  
    Every place, event, hotel, restaurant, medical facility, and transportation leg should offer an Open in Google Maps action. The embedded map provider may differ, but external map links must use Google Maps.

11. **Static architecture**  
    Voyara is intended to be hostable on GitHub Pages with no Node, SQL, OAuth, or Apps Script requirement for normal use.

12. **Private local data**  
    Public hosting contains only app code. Imported source copies, parsed data, and local caches remain browser-local unless the user explicitly uses a shared workbook or source link.

## Dashboard canvas

The dashboard should use a configurable grid canvas, initially modeled as a 6-column by 4-row layout. Tiles may span multiple grid cells, for example:

- 1 × 1
- 2 × 1
- 2 × 2
- 3 × 2
- 3 × 3

The map and daily itinerary are the largest default tiles. Supporting tiles may move around the canvas without losing meaning.

## Finalized dashboard sections

The planned top-level dashboard tiles are:

1. Map Overview
2. Daily Itinerary
3. Trip Snapshot
4. Readiness
5. Reservations
6. Transportation
7. Important Dates
8. Trip Economics
9. Weather & Contingency
10. Food & Restaurants
11. Attractions & Activities
12. Research Library
13. Decision Tracker
14. Health & Emergency
15. Sources / Workspace

### Map Overview

- Full working map with pan and zoom.
- Initial fit excludes distant home origins.
- Uses destination hubs first, then expands to individual places when useful.
- Supports category filters such as route, hotels, attractions, food, transport, and health.
- Clicking a marker opens the related detail view.
- Every marker offers an Open in Google Maps action.

### Daily Itinerary

The itinerary overview is **vertical by date columns**.

- Each date is one vertical column.
- Each date column contains three stacked summary sections:
  - Morning
  - Afternoon
  - Evening
- All three sections should fit vertically within the tile.
- The tile scrolls horizontally to reveal additional dates.
- Each event appears on its own line.
- Event/destination/activity category chips appear at the right end of the line.
- Dense sections may scroll internally with hidden scrollbar tracks.
- Clicking a date, event, or related map marker opens drill-down information.
- Selecting a date highlights the corresponding locations on the map.

### Trip Snapshot

Typical fields:

- Destination
- Travel dates
- Number of days
- Travelers
- Currency
- Time difference
- Trip status
- Passport or visa concerns
- High-level weather
- High-level budget

### Readiness

Tracks major preparation categories such as:

- Flights
- Hotels
- Transportation
- Insurance
- Attractions and tickets
- Restaurants
- Packing
- Emergency preparation
- Immigration or visa preparation

### Reservations

Tracks confirmation, payment, and status for:

- Flights
- Hotels
- Trains
- Museums
- Restaurants
- Rental cars
- Shows
- Tours
- Tickets
- Other reservations

### Transportation

Each leg may include:

- Origin
- Destination
- Mode
- Departure and arrival
- Duration
- Cost
- Ticket
- Reservation status
- Google Maps route action

### Important Dates

Examples:

- Booking windows
- Cancellation deadlines
- Check-in opening times
- Passport expiration checks
- Visa deadlines
- Ticket-release dates
- Insurance deadlines

### Trip Economics

Combines financial planning beyond a simple budget:

- Total budget
- Estimated and actual spend
- Remaining amount
- Category totals
- Price-to-beat benchmarks
- Commercial tour versus DIY comparison
- Points and miles
- Savings
- Cash requirements

### Weather & Contingency

May include:

- Forecast
- Seasonal expectations
- Rain backup
- Heat or cold concerns
- Packing implications
- Weather-dependent activities

### Food & Restaurants

May include:

- Meal plans
- Restaurant candidates
- Confirmed reservations
- Cuisine
- City or neighborhood
- Nearby-hotel options
- Must-try foods

### Attractions & Activities

May include:

- Scheduled activities
- Candidate activities
- Must-do versus optional
- Tickets
- Hours
- Duration
- Cost
- City or hub

### Research Library

Contains collected possibilities that are not yet decisions:

- Flight options
- Hotel candidates
- Restaurants
- Attractions
- Tour itineraries
- Scenic routes
- Local notes
- Mobility information
- Etiquette
- Communication and money notes

### Decision Tracker

Tracks the progression from candidates to chosen options:

- Alternatives considered
- Chosen option
- Rejected options
- Undecided choices
- Conflicting source information
- Decision rationale when present

### Health & Emergency

May include:

- Emergency numbers
- Hospitals
- Clinics
- Dentists
- Pharmacies
- Insurance notes
- Accessibility or mobility notes
- Traveler-specific medical preparation

### Sources / Workspace

Reference-only area containing:

- Source title
- Source type
- Source URL
- Readability status
- Last refresh
- Parsing status
- Open original action
- Raw reference view

## Unprocessed bucket rule

When a tile has not yet been fully designed or implemented, Voyara must still expose the extracted source content.

The initial fallback presentation should be:

- One page per bucket
- Monospace body text
- Bullet points separating topics
- Source labels or links where available
- Tables preserved as plain-text rows when a richer table is not yet implemented
- Snippets grouped by topic
- No silent omission of content

Example fallback:

```text
RESEARCH LIBRARY

• Flight options
  - Air Canada via Vancouver
  - Alaska/Starlux premium economy
  - 110K miles per person per leg

• Mobility
  - Electric cart rental information
  - Train accessibility notes

• Local etiquette
  - Do not eat while walking
  - Food courts may have separate eating areas
```

This fallback is temporary but functional. Later tile development may replace it with charts, status indicators, maps, relationships, comparisons, or other visual forms.

## Information stages

Voyara recognizes three broad stages of trip information:

### Research

Collected possibilities and reference material.

### Planning

Options being compared, selected, booked, or still unresolved.

### Execution

The actual day-by-day itinerary, reservations, transportation, and travel-day details.

Tiles may combine information from more than one stage, but status must remain visible.

## Hub-first geographic model

Voyara should initially organize destinations around geographic hubs rather than plotting every item with equal visual importance.

Example:

```text
Osaka
  Hotel
  Restaurants
  Expo
  River cruise

Kyoto
  Hotel
  Attractions
  Restaurants
  Medical
```

At the broad map level, hubs are emphasized. As the user zooms in or filters categories, individual places become visible.

## Detail-page behavior

The dashboard is always the summary layer. Clicking a tile opens a detail page using the standard app layout:

- Collapsible navigation on the left
- Detailed content on the right

Returning to Dashboard restores the full-screen canvas.

## Scroll behavior

- Desktop dashboard page itself should not scroll.
- Individual tiles may use controlled internal scrolling.
- Rounded containers must not show visible scrollbar tracks cutting through their corners.
- Hide scrollbar chrome while preserving wheel, trackpad, keyboard, and touch scrolling.
- The daily itinerary scrolls horizontally across date columns.
- Mobile may use page scrolling because of limited screen height.

## Responsive tile behavior

Each tile defines compact, medium, large, and expanded states.

Example: Reservations

- Small: confirmed count and needs-review count
- Medium: next reservation and unpaid count
- Large: compact reservation table
- Expanded: full reservations page

Example: Map

- Small: hubs and route only
- Medium: add hotels and major attractions
- Large: full filters and marker categories
- Expanded: full map workspace

## Source and editing policy

Voyara is presentation-only.

- To add a trip, add a source document containing a new destination/time combination.
- To edit an itinerary item, update the original source.
- To correct a reservation, update the original source.
- To remove an item, remove or revise it in the source.
- Voyara refreshes and displays the interpreted result for confirmation.

## Versioning and documentation

Voyara follows the same release discipline as Chrona.

For every generated ZIP:

1. Decide semantic version increment.
2. Update the authoritative `VERSION` file.
3. Synchronize app version constants, Settings/About, workbook Config, README, CHANGELOG, and cache-busting references.
4. Verify no conflicting active version references remain.
5. Add a newest-first README version-history entry.
6. Package the ZIP with the root folder named `Voyara/`.
7. Keep `dev/Start Voyara.command` in future releases.

This `docs/design.md` file should be updated whenever a stable product or interface decision changes.