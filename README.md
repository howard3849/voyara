# Voyara

Voyara is a map-first, read-only travel dashboard that turns scattered trip-planning sources into one coherent overview. It presents a continuous interactive map, a date-by-date Morning / Afternoon / Evening itinerary, and supporting summaries for transportation, lodging, activities, alerts, and reference documents. The original Google Docs, Google Sheets, PDFs, and shared links remain the source of truth: when something needs correction, open and update the original source, then refresh Voyara to confirm the dashboard interpreted the change correctly.

## Requirements

Voyara is designed as a static web application that can be hosted free on GitHub Pages. It does not require Node, SQL, Google OAuth, or Apps Script for normal use.

To use Voyara:

- Open the hosted Voyara web app in a modern browser.
- Add supported files by drag-and-drop or file selection; Voyara copies imported files into its browser-private project library.
- Add Google Docs, Google Sheets, Gmail messages, PDFs, or other sources by using links that are already accessible to the user, such as shared-by-link or published links.
- Keep the original source documents authoritative. Voyara reads and presents information but does not edit the source files.
- Use the included Voyara workbook/configuration file for source indexing, shared settings, trip discovery hints, and schema/version information where applicable.
- Browser-local settings and imported copies are private to that browser and device unless the user exports or synchronizes them separately.

Some shared links may open correctly in a browser but still block automatic browser-side extraction because of cross-origin restrictions. Voyara should preserve those links as reference sources and allow the user to open or import a downloaded copy.

## Core experience

The dashboard centers on two synchronized views:

- A continuous working map that initially fits the relevant trip cities and locations while still allowing normal pan and zoom into surrounding areas.
- A compact overview table covering every trip date, with Morning, Afternoon, and Evening blocks. Each block may contain multiple event lines with category chips; selecting a date, event, or map marker opens the corresponding detail view and highlights related locations.

Supporting tiles summarize key trip components without replacing the visual overview. Complete source documents remain available through the reference viewer.

## Development and release policy

Voyara uses semantic versioning. Every generated release ZIP must increment the version as appropriate, synchronize all active version references, update cache-busting references, update this README, and verify that no conflicting version strings remain before packaging.

The release ZIP is named `voyara-<version>.zip`, and the internal root folder remains `Voyara/`.

## Version history

### 0.3.0

Voyara was redesigned as a static, GitHub Pages-compatible, map-first application. This release removed Node, Express, SQL, OAuth, and Apps Script dependencies from the core product; added a continuous interactive map; added a Morning / Afternoon / Evening trip overview with multi-line event blocks and hidden scrollbar tracks; synchronized map markers, dates, and detail views; added drag-and-drop copy-into-project source management using browser-local storage; added Settings and workbook configuration concepts; and renamed the product to Voyara.

### 0.2.0

Added the first functional multi-trip interface with trip selection, an All Trips view, basic trip management, itinerary, booking, transportation, places, sources, responsive layouts, and local persistence APIs. This remained primarily a local prototype and still depended on a Node server.

### 0.1.0

Created the initial Itinerary Dashboard prototype with seeded sample trips, responsive dashboard cards, basic Google Drive and Gmail integration scaffolding, source links, and a local Node/Express server.
