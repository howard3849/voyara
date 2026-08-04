import { APP_NAME, APP_VERSION, WORKBOOK_SCHEMA_VERSION, CACHE_SCHEMA_VERSION, BUILD_DATE } from './version.js';
import { sampleTrips } from '../data/sample-data.js';

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const SETTINGS_KEY = 'voyara.settings.v1';
const ACTIVE_TRIP_KEY = 'voyara.activeTrip';
const DB_NAME = 'voyara-project-library';
const DB_VERSION = 1;

const defaultSettings = {
  workbookUrl: '',
  visibleLines: 3,
  fitBounds: true,
  hideScrollbars: true
};

let settings = { ...defaultSettings, ...safeJson(localStorage.getItem(SETTINGS_KEY)) };
let trips = structuredClone(sampleTrips);
let activeTrip = trips.find(t => t.id === localStorage.getItem(ACTIVE_TRIP_KEY)) || trips[0];
let selectedDate = sessionStorage.getItem('voyara.selectedDate') || activeTrip.days[0]?.date;
let selectedEventId = null;
let map;
let markerLayer;
let routeLayer;
let markersByPlace = new Map();
let dbPromise;

function safeJson(value) {
  try { return value ? JSON.parse(value) : {}; } catch { return {}; }
}

function formatDate(dateString, options = { month: 'short', day: 'numeric' }) {
  if (!dateString) return 'Unknown';
  const date = new Date(`${dateString}T12:00:00`);
  return new Intl.DateTimeFormat('en-US', options).format(date);
}

function dateRange(trip) {
  return `${formatDate(trip.startDate)} – ${formatDate(trip.endDate, { month: 'short', day: 'numeric', year: 'numeric' })}`;
}

function allEvents(trip) {
  return trip.days.flatMap(day => ['morning', 'afternoon', 'evening'].flatMap(period => day[period].map(event => ({ ...event, date: day.date, city: day.city, period }))));
}

function openDb() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains('sources')) db.createObjectStore('sources', { keyPath: 'id' });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  return dbPromise;
}

async function dbPut(record) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('sources', 'readwrite');
    tx.objectStore('sources').put(record);
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
}

async function dbAll() {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const request = db.transaction('sources', 'readonly').objectStore('sources').getAll();
    request.onsuccess = () => resolve(request.result || []);
    request.onerror = () => reject(request.error);
  });
}

async function dbClear() {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('sources', 'readwrite');
    tx.objectStore('sources').clear();
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
}

function initMap() {
  map = L.map('map', { zoomControl: true, preferCanvas: true });
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);
  markerLayer = L.layerGroup().addTo(map);
  routeLayer = L.layerGroup().addTo(map);
}

function pinIcon(category) {
  const colors = {
    Airport: '#315fd6', Hotel: '#7656c9', Food: '#b5682e', Transit: '#27856b',
    Attraction: '#c34659', Medical: '#a93636', City: '#315fd6', Area: '#4f708e'
  };
  const color = colors[category] || '#315fd6';
  return L.divIcon({ className: '', html: `<div class="marker-pin" style="background:${color}"><span>${category}</span></div>`, iconSize: [22, 22], iconAnchor: [11, 20] });
}

function renderMap() {
  markerLayer.clearLayers();
  routeLayer.clearLayers();
  markersByPlace.clear();
  const placeMap = new Map(activeTrip.places.map(place => [place.id, place]));
  const usedPlaceIds = [];
  allEvents(activeTrip).forEach(event => {
    if (event.placeId && !usedPlaceIds.includes(event.placeId)) usedPlaceIds.push(event.placeId);
  });
  activeTrip.places.forEach(place => {
    const marker = L.marker([place.lat, place.lng], { icon: pinIcon(place.category), title: place.name }).addTo(markerLayer);
    marker.bindTooltip(place.name, { direction: 'top', offset: [0, -14] });
    marker.on('click', () => {
      selectPlace(place.id);
      showPlaceDetail(place);
    });
    markersByPlace.set(place.id, marker);
  });
  const routePoints = usedPlaceIds.map(id => placeMap.get(id)).filter(Boolean).map(p => [p.lat, p.lng]);
  if (routePoints.length > 1) L.polyline(routePoints, { color: '#315fd6', weight: 3, opacity: .65, dashArray: '8 7' }).addTo(routeLayer);
  if (settings.fitBounds) fitMap();
  renderLegend();
}

function fitMap() {
  if (!activeTrip.places.length) return;
  const bounds = L.latLngBounds(activeTrip.places.map(place => [place.lat, place.lng]));
  map.fitBounds(bounds.pad(.12), { maxZoom: 13 });
}

function renderLegend() {
  const categories = [...new Set(activeTrip.places.map(p => p.category))];
  $('#mapLegend').innerHTML = categories.map(category => `<span class="legend-chip"><i class="legend-dot"></i>${escapeHtml(category)}</span>`).join('');
}

function renderDashboard() {
  $('#currentTripName').textContent = activeTrip.name;
  $('#tripTitle').textContent = activeTrip.name;
  $('#tripMeta').textContent = `${dateRange(activeTrip)} · ${activeTrip.days.length} days${activeTrip.travelers ? ` · ${activeTrip.travelers} travelers` : ''}`;
  $('#tripSummary').textContent = activeTrip.summary;
  $('#tileDates').textContent = activeTrip.days.length;
  $('#tilePlaces').textContent = activeTrip.places.length;
  $('#tileEvents').textContent = allEvents(activeTrip).length;
  $('#tileAlerts').textContent = activeTrip.alerts.length;
  $('#alertPreview').textContent = activeTrip.alerts[0]?.title || 'No alerts';
  $('#tileSources').textContent = activeTrip.sources.length;
  document.documentElement.style.setProperty('--visible-lines', settings.visibleLines);
  renderOverview();
  renderTripOptions();
  if (map) setTimeout(() => { map.invalidateSize(); renderMap(); }, 0);
}

function renderOverview() {
  $('#overviewBody').innerHTML = activeTrip.days.map(day => {
    const selected = day.date === selectedDate ? ' selected' : '';
    return `<tr class="overview-row${selected}" data-date="${day.date}">
      <td class="date-cell"><button data-date-button="${day.date}"><strong>${escapeHtml(formatDate(day.date, { weekday: 'short', month: 'short', day: 'numeric' }))}</strong><span>${escapeHtml(day.city)}</span></button></td>
      ${['morning','afternoon','evening'].map(period => `<td><div class="event-block">${renderEventLines(day, period)}</div></td>`).join('')}
    </tr>`;
  }).join('');
  $$('[data-date-button]').forEach(button => button.addEventListener('click', () => selectDate(button.dataset.dateButton)));
  $$('.event-line').forEach(button => button.addEventListener('click', () => selectEvent(button.dataset.eventId)));
}

function renderEventLines(day, period) {
  if (!day[period].length) return '<div class="event-line"><span class="event-title" style="color:var(--muted)">—</span></div>';
  return day[period].map(event => `<button class="event-line${selectedEventId === event.id ? ' selected' : ''}" data-event-id="${event.id}" title="${escapeHtml(event.title)}"><span class="event-title">${escapeHtml(event.title)}</span><span class="category-chip" data-category="${escapeHtml(event.category)}">${escapeHtml(event.category)}</span></button>`).join('');
}

function selectDate(date) {
  selectedDate = date;
  selectedEventId = null;
  sessionStorage.setItem('voyara.selectedDate', date);
  renderOverview();
  const day = activeTrip.days.find(d => d.date === date);
  const ids = ['morning','afternoon','evening'].flatMap(period => day[period].map(event => event.placeId)).filter(Boolean);
  const places = activeTrip.places.filter(place => ids.includes(place.id));
  if (places.length) map.fitBounds(L.latLngBounds(places.map(p => [p.lat,p.lng])).pad(.25), { maxZoom: 14 });
  showDayDetail(day);
}

function selectEvent(eventId) {
  const event = allEvents(activeTrip).find(item => item.id === eventId);
  if (!event) return;
  selectedEventId = eventId;
  selectedDate = event.date;
  sessionStorage.setItem('voyara.selectedDate', event.date);
  renderOverview();
  if (event.placeId) {
    const place = activeTrip.places.find(p => p.id === event.placeId);
    if (place) {
      map.setView([place.lat, place.lng], Math.max(map.getZoom(), 14));
      markersByPlace.get(place.id)?.openTooltip();
    }
  }
  showEventDetail(event);
}

function selectPlace(placeId) {
  const event = allEvents(activeTrip).find(item => item.placeId === placeId);
  if (event) {
    selectedDate = event.date;
    selectedEventId = event.id;
    renderOverview();
    document.querySelector(`[data-event-id="${CSS.escape(event.id)}"]`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
}

function showDayDetail(day) {
  const events = ['morning','afternoon','evening'].flatMap(period => day[period].map(event => ({...event,period})));
  openDetail('Day overview', `${formatDate(day.date, { weekday:'long', month:'long', day:'numeric', year:'numeric' })} · ${day.city}`, `<div class="detail-section"><h3>${events.length} events</h3>${events.map(event => `<p><strong>${capitalize(event.period)}</strong> — ${escapeHtml(event.title)} <span class="category-chip" data-category="${escapeHtml(event.category)}">${escapeHtml(event.category)}</span></p>`).join('') || '<p>No events.</p>'}</div>`);
}

function showEventDetail(event) {
  const place = activeTrip.places.find(p => p.id === event.placeId);
  const source = activeTrip.sources[0];
  openDetail(`${capitalize(event.period)} · ${formatDate(event.date)}`, event.title, `<div class="detail-section"><h3>Status</h3><p>${escapeHtml(event.category)}</p></div>${place ? `<div class="detail-section"><h3>Place</h3><p>${escapeHtml(place.name)}<br>${escapeHtml(place.details || '')}</p><div class="detail-actions"><a target="_blank" rel="noreferrer" href="https://www.openstreetmap.org/?mlat=${place.lat}&mlon=${place.lng}#map=16/${place.lat}/${place.lng}">Open map</a></div></div>` : ''}${source ? `<div class="detail-section"><h3>Original source</h3><p>${escapeHtml(source.title)}</p><div class="detail-actions"><a target="_blank" rel="noreferrer" href="${source.url}">Open source</a></div></div>` : ''}`);
}

function showPlaceDetail(place) {
  const linked = allEvents(activeTrip).filter(event => event.placeId === place.id);
  openDetail(place.category, place.name, `<div class="detail-section"><p>${escapeHtml(place.details || '')}</p></div><div class="detail-section"><h3>Trip appearances</h3>${linked.map(event => `<p>${formatDate(event.date)} — ${escapeHtml(event.title)}</p>`).join('') || '<p>No dated events linked.</p>'}</div><div class="detail-actions"><a target="_blank" rel="noreferrer" href="https://www.openstreetmap.org/?mlat=${place.lat}&mlon=${place.lng}#map=16/${place.lat}/${place.lng}">Open map</a></div>`);
}

function openDetail(eyebrow, title, body) {
  $('#detailEyebrow').textContent = eyebrow;
  $('#detailTitle').textContent = title;
  $('#detailBody').innerHTML = body;
  $('#detailPane').classList.add('open');
  $('#detailPane').setAttribute('aria-hidden','false');
}

function closeDetail() {
  $('#detailPane').classList.remove('open');
  $('#detailPane').setAttribute('aria-hidden','true');
}

function renderTripOptions() {
  $('#tripOptions').innerHTML = trips.map(trip => `<button class="trip-option${trip.id === activeTrip.id ? ' active' : ''}" data-trip-id="${trip.id}"><span><strong>${escapeHtml(trip.name)}</strong><small>${escapeHtml(dateRange(trip))}</small></span><small>${trip.days.length} days</small></button>`).join('');
  $$('.trip-option').forEach(button => button.addEventListener('click', () => {
    activeTrip = trips.find(t => t.id === button.dataset.tripId);
    localStorage.setItem(ACTIVE_TRIP_KEY, activeTrip.id);
    selectedDate = activeTrip.days[0]?.date;
    selectedEventId = null;
    closeTripModal();
    renderDashboard();
  }));
}

function showView(name) {
  $$('.view').forEach(view => view.classList.remove('active'));
  $(`#${name}View`).classList.add('active');
  $$('.sidebar nav button').forEach(button => button.classList.toggle('active', button.dataset.view === name));
  location.hash = name;
  $('#sidebar').classList.remove('open');
  if (name === 'dashboard') setTimeout(() => map.invalidateSize(), 50);
  if (name === 'sources') renderSources();
}

async function parseFile(file) {
  const ext = file.name.split('.').pop().toLowerCase();
  let parsed = { kind: ext, preview: '', sheets: [] };
  if (['txt','md','csv','json'].includes(ext)) {
    const text = await file.text();
    parsed.preview = text.slice(0, 4000);
    if (ext === 'json') {
      try { parsed.json = JSON.parse(text); } catch { parsed.error = 'Invalid JSON'; }
    }
  } else if (['xlsx','xls'].includes(ext) && window.XLSX) {
    const buffer = await file.arrayBuffer();
    const workbook = XLSX.read(buffer, { type: 'array' });
    parsed.sheets = workbook.SheetNames.map(name => ({ name, rows: XLSX.utils.sheet_to_json(workbook.Sheets[name], { header: 1, blankrows: false }).slice(0, 500) }));
    parsed.preview = parsed.sheets.map(sheet => `SHEET: ${sheet.name}\n${sheet.rows.slice(0,20).map(row => row.join(' | ')).join('\n')}`).join('\n\n').slice(0, 10000);
  } else {
    parsed.preview = 'Stored as reference. Automatic text extraction is not available for this file type in Voyara 0.3.0.';
  }
  return parsed;
}

async function importFiles(files) {
  for (const file of files) {
    const parsed = await parseFile(file);
    await dbPut({
      id: crypto.randomUUID(),
      title: file.name,
      type: file.type || file.name.split('.').pop().toUpperCase(),
      mode: 'copy',
      status: parsed.error ? 'error' : 'copied',
      size: file.size,
      modified: file.lastModified,
      importedAt: new Date().toISOString(),
      parsed,
      blob: file
    });
  }
  await renderSources();
}

async function addUrlSource() {
  const url = $('#sourceUrl').value.trim();
  if (!url) return;
  let status = 'reference';
  let preview = 'Open-link source registered. Voyara will open the original for authoritative editing.';
  await dbPut({ id: crypto.randomUUID(), title: deriveUrlTitle(url), type: detectUrlType(url), mode:'link', status, url, importedAt:new Date().toISOString(), parsed:{preview} });
  $('#sourceUrl').value = '';
  await renderSources();
}

async function renderSources() {
  const localSources = await dbAll();
  const combined = [...activeTrip.sources.map(source => ({...source,mode:'link',importedAt:'Seed reference'})), ...localSources];
  $('#sourceCountText').textContent = `${combined.length} project sources`;
  $('#sourceCards').innerHTML = combined.map(source => `<article class="source-card"><header><div><strong>${escapeHtml(source.title)}</strong><small>${escapeHtml(source.type || 'Source')}</small></div><span class="category-chip">${escapeHtml(source.status || source.mode)}</span></header><small>${source.mode === 'copy' ? 'Copied into browser-private project library' : 'Linked reference'}${source.size ? ` · ${formatBytes(source.size)}` : ''}</small><div class="actions">${source.url ? `<a href="${source.url}" target="_blank" rel="noreferrer">Open source</a>` : ''}<button data-source-detail="${source.id}">Inspect</button></div></article>`).join('') || '<p>No sources yet.</p>';
  $$('[data-source-detail]').forEach(button => button.addEventListener('click', async () => {
    const source = combined.find(s => s.id === button.dataset.sourceDetail);
    openDetail('Source reference', source.title, `<div class="detail-section"><h3>Status</h3><p>${escapeHtml(source.status || source.mode)}</p></div><div class="detail-section"><h3>Parsed preview</h3><p style="white-space:pre-wrap">${escapeHtml(source.parsed?.preview || 'No local preview. Open the original source.')}</p></div>${source.url ? `<div class="detail-actions"><a href="${source.url}" target="_blank" rel="noreferrer">Open original</a></div>` : ''}`);
  }));
}

async function reprocessSources() {
  const sources = await dbAll();
  for (const source of sources.filter(s => s.blob)) {
    source.parsed = await parseFile(source.blob);
    source.status = source.parsed.error ? 'error' : 'copied';
    source.reprocessedAt = new Date().toISOString();
    await dbPut(source);
  }
  await renderSources();
}

async function loadWorkbookFromUrl() {
  const url = $('#workbookUrl').value.trim();
  if (!url) return;
  $('#workbookStatus').textContent = 'Loading workbook…';
  try {
    const response = await fetch(normalizeWorkbookUrl(url));
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const buffer = await response.arrayBuffer();
    const workbook = XLSX.read(buffer, { type:'array' });
    const configSheet = workbook.Sheets.Config;
    if (configSheet) {
      const rows = XLSX.utils.sheet_to_json(configSheet, { defval:'' });
      const config = Object.fromEntries(rows.map(row => [String(row.Key || row.key), row.Value ?? row.value]));
      const workbookSchema = Number(config.workbook_schema_version || 1);
      $('#compatibilityText').textContent = workbookSchema === WORKBOOK_SCHEMA_VERSION ? `Workbook schema ${workbookSchema} is compatible.` : `Workbook schema ${workbookSchema} differs from required schema ${WORKBOOK_SCHEMA_VERSION}. Loaded read-only.`;
    }
    $('#workbookStatus').textContent = `Loaded ${workbook.SheetNames.length} sheets: ${workbook.SheetNames.join(', ')}`;
  } catch (error) {
    $('#workbookStatus').textContent = `Could not load workbook: ${error.message}. Open-link access may not provide a directly downloadable file.`;
  }
}

function normalizeWorkbookUrl(url) {
  const match = url.match(/docs\.google\.com\/spreadsheets\/d\/([^/]+)/);
  if (match) return `https://docs.google.com/spreadsheets/d/${match[1]}/export?format=xlsx`;
  return url;
}

function renderSettings() {
  $('#settingsVersion').textContent = APP_VERSION;
  $('#settingsBuild').textContent = BUILD_DATE;
  $('#settingsWorkbookSchema').textContent = WORKBOOK_SCHEMA_VERSION;
  $('#settingsCacheSchema').textContent = CACHE_SCHEMA_VERSION;
  $('#workbookUrl').value = settings.workbookUrl;
  $('#visibleLines').value = String(settings.visibleLines);
  $('#fitBoundsSetting').checked = settings.fitBounds;
  $('#hideScrollbarSetting').checked = settings.hideScrollbars;
  $('#versionPill').textContent = `v${APP_VERSION}`;
}

function persistSettings() {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  document.documentElement.style.setProperty('--visible-lines', settings.visibleLines);
}

function deriveUrlTitle(url) {
  try { return new URL(url).hostname.replace(/^www\./,''); } catch { return 'Linked source'; }
}
function detectUrlType(url) {
  if (url.includes('/document/')) return 'Google Doc';
  if (url.includes('/spreadsheets/')) return 'Google Sheet';
  if (url.includes('mail.google.com')) return 'Gmail';
  return 'Web link';
}
function formatBytes(bytes) { if (!bytes) return ''; const units=['B','KB','MB','GB']; const i=Math.min(Math.floor(Math.log(bytes)/Math.log(1024)),3); return `${(bytes/1024**i).toFixed(i?1:0)} ${units[i]}`; }
function capitalize(value='') { return value.charAt(0).toUpperCase()+value.slice(1); }
function escapeHtml(value='') { return String(value).replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c])); }

function openTripModal() { $('#tripModal').classList.add('open'); $('#tripModal').setAttribute('aria-hidden','false'); }
function closeTripModal() { $('#tripModal').classList.remove('open'); $('#tripModal').setAttribute('aria-hidden','true'); }

function bindEvents() {
  $('#tripSelector').addEventListener('click', openTripModal);
  $('#closeTripModal').addEventListener('click', closeTripModal);
  $('#tripModal').addEventListener('click', event => { if (event.target === $('#tripModal')) closeTripModal(); });
  $('#closeDetail').addEventListener('click', closeDetail);
  $('#fitMapButton').addEventListener('click', fitMap);
  $('#refreshButton').addEventListener('click', () => { renderDashboard(); renderSources(); });
  $('#settingsButton').addEventListener('click', () => showView('settings'));
  $('#mobileMenu').addEventListener('click', () => $('#sidebar').classList.toggle('open'));
  $$('.sidebar nav button').forEach(button => button.addEventListener('click', () => showView(button.dataset.view)));
  $('#previousDay').addEventListener('click', () => stepDay(-1));
  $('#nextDay').addEventListener('click', () => stepDay(1));
  const fileInput = $('#fileInput');
  fileInput.addEventListener('change', () => importFiles([...fileInput.files]));
  ['dragenter','dragover'].forEach(type => $('#dropZone').addEventListener(type, event => { event.preventDefault(); $('#dropZone').classList.add('dragging'); }));
  ['dragleave','drop'].forEach(type => $('#dropZone').addEventListener(type, event => { event.preventDefault(); $('#dropZone').classList.remove('dragging'); }));
  $('#dropZone').addEventListener('drop', event => importFiles([...event.dataTransfer.files]));
  $('#addUrlButton').addEventListener('click', addUrlSource);
  $('#reprocessButton').addEventListener('click', reprocessSources);
  $('#saveWorkbookUrl').addEventListener('click', () => { settings.workbookUrl = $('#workbookUrl').value.trim(); persistSettings(); $('#workbookStatus').textContent = 'Workbook URL saved on this device.'; });
  $('#loadWorkbookUrl').addEventListener('click', loadWorkbookFromUrl);
  $('#visibleLines').addEventListener('change', event => { settings.visibleLines = Number(event.target.value); persistSettings(); renderOverview(); });
  $('#fitBoundsSetting').addEventListener('change', event => { settings.fitBounds = event.target.checked; persistSettings(); });
  $('#hideScrollbarSetting').addEventListener('change', event => { settings.hideScrollbars = event.target.checked; persistSettings(); document.body.classList.toggle('show-scrollbars', !settings.hideScrollbars); });
  $('#clearLibraryButton').addEventListener('click', async () => { if (confirm('Clear all copied source files from this browser? Original files are not affected.')) { await dbClear(); await renderSources(); } });
  window.addEventListener('hashchange', () => showView(location.hash.replace('#','') || 'dashboard'));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') { closeTripModal(); closeDetail(); $('#sidebar').classList.remove('open'); } });
}

function stepDay(direction) {
  const index = activeTrip.days.findIndex(day => day.date === selectedDate);
  const next = activeTrip.days[Math.max(0, Math.min(activeTrip.days.length - 1, index + direction))];
  if (next) {
    selectDate(next.date);
    document.querySelector(`[data-date="${CSS.escape(next.date)}"]`)?.scrollIntoView({ behavior:'smooth', block:'nearest', inline:'center' });
  }
}

async function start() {
  document.title = `${APP_NAME} ${APP_VERSION}`;
  initMap();
  bindEvents();
  renderSettings();
  renderDashboard();
  await renderSources();
  showView(location.hash.replace('#','') || 'dashboard');
}

start();
