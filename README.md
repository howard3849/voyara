# Voyara 0.3.0

Voyara is a read-only, map-first travel overview application. Original Google Docs, Google Sheets, PDFs, spreadsheets, and notes remain the source of truth. Voyara presents the whole trip through an interactive map, a compact Morning / Afternoon / Evening overview, supporting tiles, and source-linked detail panels.

## Architecture

- Static HTML, CSS, and JavaScript
- Compatible with GitHub Pages
- No Node runtime required for the product
- No SQL database
- No Google OAuth
- No Apps Script
- Settings in localStorage
- Temporary view state in sessionStorage
- Copied source files and parsed cache in IndexedDB
- Optional Google workbook used as a read-only source index and configuration workbook

## Run locally

Double-click:

`dev/Start Voyara.command`

Or run:

```bash
cd "/Users/Admin/Library/Mobile Documents/com~apple~CloudDocs/Projects/Itinerary Explorer"
python3 -m http.server 8787 --bind 127.0.0.1
```

Then open `http://localhost:8787`.

## GitHub Pages

Upload the repository contents to a GitHub repository and enable Pages from the main branch root. The app is fully static.

## Source workflow

1. Add a public or published Google Doc/Sheet URL, or drag files from anywhere on the device.
2. Voyara copies imported files into its browser-local project library.
3. Voyara extracts supported source content and refreshes the overview.
4. To correct itinerary information, open and edit the original source.
5. Return to Voyara and refresh the source to review the interpretation.

## Supported local imports in 0.3.0

- `.xlsx`, `.xls`, `.csv`
- `.json`
- `.txt`, `.md`
- PDFs and images are retained as references but not fully parsed in this release.

## Versioning

Every release ZIP increments semantic versioning. The authoritative version is in `VERSION`; active references in the app, Settings, asset cache-busting values, README, package metadata, and changelog are synchronized before packaging.
