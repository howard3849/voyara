# Itinerary Dashboard v0.2.0

A responsive web dashboard that turns scattered Google Drive trip files and matching Gmail messages into a reusable, source-linked trip overview.

## What works in the current prototype

- Multi-trip selector and seeded dashboards based on the uploaded Japan, China, DTLA, and Hsin-fang planning files.
- Responsive desktop, tablet, and iPhone layouts.
- Google OAuth connection for Drive, Docs, Sheets, and read-only Gmail access.
- Search Google Drive for a trip folder.
- Import Google Docs, Google Sheets, and text files in that folder.
- Search Gmail for matching travel messages.
- Build a first-pass dashboard using transparent rules.
- Preserve links to every original Google source.
- Flag incomplete or action-oriented lines for review.

The importer is deliberately conservative. It does not pretend that tentative notes are confirmed reservations. Version 1 uses rule-based extraction; a later version can add an AI normalization service and manual correction interface.

## Important connection limitation

A standalone web app cannot reuse the Google account connection inside ChatGPT. It needs its own Google OAuth client. This is a Google security boundary, not a dashboard limitation.

## Run locally

1. Install Node.js 20 or later.
2. In this folder:

```bash
cp .env.example .env
npm install
npm start
```

3. Open `http://localhost:8787`.

The seeded sample dashboards work without Google OAuth.

## Enable Google Drive, Docs, Sheets, and Gmail

In Google Cloud Console:

1. Create or select a project.
2. Enable:
   - Google Drive API
   - Google Docs API
   - Google Sheets API
   - Gmail API
3. Configure the OAuth consent screen.
4. Create a **Web application** OAuth client.
5. Add this authorized redirect URI:

```text
http://localhost:8787/auth/google/callback
```

6. Copy the client ID and secret into `.env`:

```text
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
GOOGLE_REDIRECT_URI=http://localhost:8787/auth/google/callback
SESSION_SECRET=use-a-long-random-value
```

Restart the server, select **Connect Google**, and approve read-only access.

## Suggested Google Drive organization

The importer works best when each trip has one parent folder, but the files inside may remain freeform and incomplete:

```text
Travel/
  Japan 2027/
    planning notes
    flight research
    hotel comparison
    confirmations
    packing list
```

## Privacy

- Google scopes are read-only.
- OAuth tokens are kept in the local server session.
- Imported dashboard data is stored in `data/trips.json`.
- Do not deploy publicly without replacing the default in-memory session store, adding HTTPS, encrypting stored tokens, and restricting OAuth users.

## Project structure

```text
server.js
public/
  index.html
  styles.css
  app.js
data/
  trips.json
.env.example
package.json
```


## Version status

The current release is **0.2.0**, not the finished 1.0.0. The implemented and remaining acceptance items are tracked in `docs/version-1-acceptance.md`.

## New in 0.2.0

- Functional All Trips page and trip switching
- Local trip create/edit/delete workflow
- Real navigation between dashboard views
- Travel Mode, Itinerary, Bookings, Transportation, Places, and Sources screens
- Responsive phone bottom navigation and compact travel-day presentation
