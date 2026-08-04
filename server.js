import 'dotenv/config';
import express from 'express';
import session from 'express-session';
import { google } from 'googleapis';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT || 8787);
const DATA_FILE = path.join(__dirname, 'data', 'trips.json');

app.use(express.json({ limit: '2mb' }));
app.use(session({
  secret: process.env.SESSION_SECRET || 'development-only-secret',
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax' }
}));
app.use(express.static(path.join(__dirname, 'public')));

function oauthReady() {
  return Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET && process.env.GOOGLE_REDIRECT_URI);
}
function oauthClient(req) {
  const client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI
  );
  if (req.session.tokens) client.setCredentials(req.session.tokens);
  return client;
}
function requireGoogle(req, res, next) {
  if (!oauthReady()) return res.status(503).json({ error: 'Google OAuth is not configured. See README.md.' });
  if (!req.session.tokens) return res.status(401).json({ error: 'Connect Google first.' });
  next();
}
async function loadStore() {
  return JSON.parse(await fs.readFile(DATA_FILE, 'utf8'));
}
async function saveStore(store) {
  await fs.writeFile(DATA_FILE, JSON.stringify(store, null, 2));
}

app.get('/api/status', (req, res) => {
  res.json({ oauthConfigured: oauthReady(), googleConnected: Boolean(req.session.tokens) });
});
app.get('/api/trips', async (_req, res) => res.json(await loadStore()));

app.get('/auth/google', (req, res) => {
  if (!oauthReady()) return res.status(503).send('Google OAuth is not configured. See README.md.');
  const client = oauthClient(req);
  const url = client.generateAuthUrl({
    access_type: 'offline',
    prompt: 'consent',
    scope: [
      'openid', 'email',
      'https://www.googleapis.com/auth/drive.readonly',
      'https://www.googleapis.com/auth/documents.readonly',
      'https://www.googleapis.com/auth/spreadsheets.readonly',
      'https://www.googleapis.com/auth/gmail.readonly'
    ]
  });
  res.redirect(url);
});
app.get('/auth/google/callback', async (req, res) => {
  try {
    const client = oauthClient(req);
    const { tokens } = await client.getToken(String(req.query.code || ''));
    req.session.tokens = tokens;
    res.redirect('/?connected=1');
  } catch (error) {
    res.status(500).send(`Google connection failed: ${error.message}`);
  }
});
app.post('/api/logout', (req, res) => {
  req.session.destroy(() => res.json({ ok: true }));
});

app.get('/api/drive/folders', requireGoogle, async (req, res) => {
  const drive = google.drive({ version: 'v3', auth: oauthClient(req) });
  const term = String(req.query.q || 'trip').replaceAll("'", "\\'");
  const response = await drive.files.list({
    q: `mimeType='application/vnd.google-apps.folder' and trashed=false and name contains '${term}'`,
    fields: 'files(id,name,modifiedTime,webViewLink)',
    orderBy: 'modifiedTime desc',
    pageSize: 50
  });
  res.json(response.data.files || []);
});

async function readDriveFile(drive, docs, sheets, file) {
  const base = { id: file.id, name: file.name, mimeType: file.mimeType, url: file.webViewLink };
  if (file.mimeType === 'application/vnd.google-apps.document') {
    const doc = await docs.documents.get({ documentId: file.id });
    const text = (doc.data.body?.content || []).flatMap(block =>
      (block.paragraph?.elements || []).map(e => e.textRun?.content || '')
    ).join('');
    return { ...base, text };
  }
  if (file.mimeType === 'application/vnd.google-apps.spreadsheet') {
    const meta = await sheets.spreadsheets.get({ spreadsheetId: file.id });
    const titles = (meta.data.sheets || []).map(s => s.properties?.title).filter(Boolean);
    const ranges = titles.slice(0, 10).map(t => `'${t.replaceAll("'", "''")}'`);
    const values = ranges.length ? await sheets.spreadsheets.values.batchGet({
      spreadsheetId: file.id, ranges
    }) : { data: { valueRanges: [] } };
    const text = (values.data.valueRanges || []).map((vr, i) =>
      `SHEET: ${titles[i]}\n` + (vr.values || []).map(row => row.join(' | ')).join('\n')
    ).join('\n\n');
    return { ...base, text };
  }
  if (file.mimeType === 'text/plain') {
    const response = await drive.files.get({ fileId: file.id, alt: 'media' });
    return { ...base, text: String(response.data || '') };
  }
  return { ...base, text: '' };
}

function inferTrip(name, sources, gmailMessages=[]) {
  const corpus = sources.map(s => s.text).join('\n') + '\n' + gmailMessages.map(m => `${m.subject} ${m.snippet}`).join('\n');
  const dateMatches = [...corpus.matchAll(/\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+\d{1,2}(?:\s*[–-]\s*(?:\w+\s+)?\d{1,2})?(?:,\s*\d{4})?/gi)].map(m => m[0]);
  const cities = ['Tokyo','Osaka','Kyoto','Nara','Hong Kong','Guangzhou','Shanghai',"Xi’an","Xi'An",'Chengdu','Chongqing','London','Edinburgh','Glasgow','Liverpool','Bristol','Los Angeles','Long Beach','Santa Monica','Solvang','Honolulu','Glenwood Springs']
    .filter(city => corpus.toLowerCase().includes(city.toLowerCase()));
  const lines = corpus.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  const bookings = lines.filter(l => /(flight|hotel|stay at|check.?in|reservation|ticket|train)/i.test(l)).slice(0, 12)
    .map((l, i) => ({ type: /hotel|stay at/i.test(l) ? 'Hotel' : /flight/i.test(l) ? 'Flight' : /train/i.test(l) ? 'Rail' : 'Booking', title: l.slice(0, 90), detail: 'Extracted from source', status: /confirm/i.test(l) ? 'confirmed' : 'planned' }));
  const alerts = lines.filter(l => /(need|must|deadline|before|cancel|undecided|not found)/i.test(l)).slice(0, 6)
    .map(l => ({ level:'warning', title:l.slice(0,70), detail:'Review the original source.' }));
  return {
    id: `${name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}-${Date.now()}`,
    name,
    status:'planning',
    dates: dateMatches.slice(0,2).join(' · ') || 'Dates not found',
    cities:[...new Set(cities)],
    travelers:null,
    readiness: Math.min(90, 25 + bookings.length * 4 + sources.length * 3),
    weather:'Not found',
    summary:`Generated from ${sources.length} Drive file(s) and ${gmailMessages.length} Gmail message(s).`,
    alerts,
    today:[],
    bookings,
    transport:[],
    places:[],
    sources:sources.map(s => ({ title:s.name, type:s.mimeType.includes('spreadsheet') ? 'Google Sheet' : s.mimeType.includes('document') ? 'Google Doc' : 'Drive file', url:s.url }))
  };
}

app.post('/api/trips/sync', requireGoogle, async (req, res) => {
  try {
    const { folderId, tripName, gmailQuery } = req.body || {};
    if (!folderId || !tripName) return res.status(400).json({ error: 'folderId and tripName are required.' });
    const auth = oauthClient(req);
    const drive = google.drive({ version:'v3', auth });
    const docs = google.docs({ version:'v1', auth });
    const sheets = google.sheets({ version:'v4', auth });
    const gmail = google.gmail({ version:'v1', auth });

    const filesResp = await drive.files.list({
      q:`'${folderId}' in parents and trashed=false`,
      fields:'files(id,name,mimeType,webViewLink,modifiedTime)',
      pageSize:100
    });
    const supported = (filesResp.data.files || []).filter(f =>
      ['application/vnd.google-apps.document','application/vnd.google-apps.spreadsheet','text/plain'].includes(f.mimeType)
    );
    const sources = [];
    for (const file of supported) {
      try { sources.push(await readDriveFile(drive, docs, sheets, file)); }
      catch (error) { sources.push({ ...file, url:file.webViewLink, text:`[Could not read: ${error.message}]` }); }
    }

    const query = gmailQuery || `"${tripName}" newer_than:5y`;
    const list = await gmail.users.messages.list({ userId:'me', q:query, maxResults:30 });
    const gmailMessages = [];
    for (const item of list.data.messages || []) {
      const msg = await gmail.users.messages.get({ userId:'me', id:item.id, format:'metadata', metadataHeaders:['Subject','From','Date'] });
      const headers = Object.fromEntries((msg.data.payload?.headers || []).map(h => [h.name, h.value]));
      gmailMessages.push({ subject:headers.Subject || '(no subject)', snippet:msg.data.snippet || '' });
    }

    const trip = inferTrip(tripName, sources, gmailMessages);
    const store = await loadStore();
    store.trips.unshift(trip);
    store.activeTripId = trip.id;
    await saveStore(store);
    res.json({ trip, filesRead:sources.length, emailsRead:gmailMessages.length });
  } catch (error) {
    res.status(500).json({ error:error.message });
  }
});



function cleanTripInput(input = {}) {
  const allowedStatuses = new Set(['idea','planning','upcoming','active','past','archived']);
  const name = String(input.name || '').trim();
  if (!name) throw new Error('Trip name is required.');
  return {
    id: String(input.id || `${name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}-${Date.now()}`),
    name,
    status: allowedStatuses.has(input.status) ? input.status : 'planning',
    dates: String(input.dates || 'Dates not found'),
    cities: Array.isArray(input.cities) ? input.cities.map(String).filter(Boolean) : [],
    travelers: input.travelers || null,
    readiness: Math.max(0, Math.min(100, Number(input.readiness || 0))),
    weather: String(input.weather || 'Not found'),
    summary: String(input.summary || ''),
    alerts: Array.isArray(input.alerts) ? input.alerts : [],
    today: Array.isArray(input.today) ? input.today : [],
    itinerary: Array.isArray(input.itinerary) ? input.itinerary : [],
    bookings: Array.isArray(input.bookings) ? input.bookings : [],
    transport: Array.isArray(input.transport) ? input.transport : [],
    places: Array.isArray(input.places) ? input.places : [],
    tasks: Array.isArray(input.tasks) ? input.tasks : [],
    emergency: Array.isArray(input.emergency) ? input.emergency : [],
    sources: Array.isArray(input.sources) ? input.sources : [],
    createdAt: input.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    lastSyncAt: input.lastSyncAt || null
  };
}

app.put('/api/trips/active', async (req, res) => {
  const store = await loadStore();
  const id = String(req.body?.id || '');
  if (!store.trips.some(t => t.id === id)) return res.status(404).json({ error:'Trip not found.' });
  store.activeTripId = id;
  await saveStore(store);
  res.json({ ok:true, activeTripId:id });
});

app.post('/api/trips', async (req, res) => {
  try {
    const store = await loadStore();
    const trip = cleanTripInput(req.body);
    store.trips.unshift(trip);
    store.activeTripId = trip.id;
    await saveStore(store);
    res.status(201).json(trip);
  } catch (error) { res.status(400).json({ error:error.message }); }
});

app.put('/api/trips/:id', async (req, res) => {
  try {
    const store = await loadStore();
    const index = store.trips.findIndex(t => t.id === req.params.id);
    if (index < 0) return res.status(404).json({ error:'Trip not found.' });
    store.trips[index] = cleanTripInput({ ...store.trips[index], ...req.body, id:req.params.id, createdAt:store.trips[index].createdAt });
    await saveStore(store);
    res.json(store.trips[index]);
  } catch (error) { res.status(400).json({ error:error.message }); }
});

app.delete('/api/trips/:id', async (req, res) => {
  const store = await loadStore();
  const index = store.trips.findIndex(t => t.id === req.params.id);
  if (index < 0) return res.status(404).json({ error:'Trip not found.' });
  store.trips.splice(index, 1);
  if (store.activeTripId === req.params.id) store.activeTripId = store.trips[0]?.id || null;
  await saveStore(store);
  res.json({ ok:true });
});

app.listen(PORT, '127.0.0.1', () => console.log(`Itinerary Dashboard running at http://localhost:${PORT}`));
