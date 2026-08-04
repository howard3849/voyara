# Voyara Architecture

Voyara is a static presentation layer. It does not edit the authoritative itinerary data.

## Data flow

Source documents → browser ingestion → normalized read-only model → overview map/table → detail panel.

## Storage roles

- `localStorage`: device settings and workbook URL
- `sessionStorage`: selected trip/date/map state
- IndexedDB: copied source files, source metadata, parsed snapshots
- Google workbook: optional read-only source index and persistent configuration
- Original documents: authoritative trip data

## Main dashboard hierarchy

1. Continuous interactive map
2. Full-date Morning / Afternoon / Evening overview table
3. Supporting tiles for alerts, transport, lodging, bookings, tasks, and sources
4. Source/reference viewer

## Editing boundary

Voyara never writes itinerary facts back to sources. The user opens the source, edits there, returns, and refreshes Voyara.

## 0.5 extraction pipeline

Voyara 0.5 introduces one common pool of extracted items. Each item can carry:

- `tripId`
- `title`
- `text`
- `category`
- one or more `buckets`
- `sourceId`
- `sourceTitle`
- `sourceUrl`
- `confidence`

Tiles filter this shared pool instead of owning separate copies of travel data. Source files are parsed in the browser, split into fragments, classified conservatively, and retained with provenance. Unrecognized fragments default to the Research bucket so information is not silently discarded.
