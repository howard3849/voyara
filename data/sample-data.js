const WORKBOOK_KEY = 'voyara.privateWorkbookUrl';
const WORKBOOK_SHEET = 'TripsJSON';

function emptyTrip(message='Connect a private Voyara workbook in Settings to load your trips.') {
  return {
    id:'voyara-empty', name:'No private data', title:'No private data', dateLabel:'Workbook not connected',
    startDate:'', endDate:'', status:'empty', summary:message,
    days:[], places:[], transportation:[], reservations:[], tasks:[], alerts:[],
    weather:'', budget:'', currency:'', timeDifference:'', sources:[]
  };
}

function normalizeWorkbookUrl(value='') {
  const url = String(value || '').trim();
  const match = url.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  return match ? `https://docs.google.com/spreadsheets/d/${match[1]}` : url;
}

function csvUrl(workbookUrl) {
  const normalized = normalizeWorkbookUrl(workbookUrl);
  const match = normalized.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (!match) return '';
  return `https://docs.google.com/spreadsheets/d/${match[1]}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(WORKBOOK_SHEET)}`;
}

function parseCsv(text) {
  const rows=[];
  let row=[], field='', quoted=false;
  for (let i=0;i<text.length;i++) {
    const ch=text[i];
    if (quoted) {
      if (ch==='"' && text[i+1]==='"') { field+='"'; i++; }
      else if (ch==='"') quoted=false;
      else field+=ch;
    } else if (ch==='"') quoted=true;
    else if (ch===',') { row.push(field); field=''; }
    else if (ch==='\n') { row.push(field.replace(/\r$/,'')); rows.push(row); row=[]; field=''; }
    else field+=ch;
  }
  if (field || row.length) { row.push(field.replace(/\r$/,'')); rows.push(row); }
  return rows;
}

function slug(value='') {
  return String(value).normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
    .replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'') || 'place';
}

function weatherText(value) {
  if (typeof value === 'string') return value;
  if (value && typeof value === 'object') return value.summary || value.description || '';
  return '';
}

function normalizePlace(place,index,usedIds) {
  const base=place?.id || `${slug(place?.city || 'trip')}-${slug(place?.name || `place-${index+1}`)}`;
  let id=base, suffix=2;
  while (usedIds.has(id)) id=`${base}-${suffix++}`;
  usedIds.add(id);
  const aliases=Array.isArray(place?.aliases) ? place.aliases : [];
  return {
    ...place,
    id,
    name:String(place?.name || `Place ${index+1}`),
    city:String(place?.city || ''),
    category:String(place?.category || 'Destination'),
    aliases:aliases.map(String).filter(Boolean),
    lat:Number(place?.lat),
    lng:Number(place?.lng)
  };
}

function assignEventPlace(event,places) {
  if (!event || typeof event !== 'object') return event;
  if (event.placeId && places.some(place=>place.id===event.placeId)) return event;
  const haystack=`${event.title || ''} ${event.text || ''}`.toLowerCase();
  let best=null;
  for (const place of places) {
    const terms=[place.name,...place.aliases].map(value=>String(value||'').trim().toLowerCase()).filter(value=>value.length>=4);
    const score=Math.max(0,...terms.filter(term=>haystack.includes(term)).map(term=>term.length));
    if (score && (!best || score>best.score)) best={id:place.id,score};
  }
  return best ? {...event,placeId:best.id} : event;
}

function normalizeTrip(trip) {
  const usedIds=new Set();
  const places=(Array.isArray(trip?.places)?trip.places:[])
    .map((place,index)=>normalizePlace(place,index,usedIds))
    .filter(place=>Number.isFinite(place.lat) && Number.isFinite(place.lng));
  const days=(Array.isArray(trip?.days)?trip.days:[]).map(day=>({
    ...day,
    morning:(Array.isArray(day?.morning)?day.morning:[]).map(event=>assignEventPlace(event,places)),
    afternoon:(Array.isArray(day?.afternoon)?day.afternoon:[]).map(event=>assignEventPlace(event,places)),
    evening:(Array.isArray(day?.evening)?day.evening:[]).map(event=>assignEventPlace(event,places))
  }));
  return {
    ...trip,
    id:String(trip?.id || slug(trip?.name || trip?.title || 'trip')),
    name:String(trip?.name || trip?.title || 'Untitled trip'),
    title:String(trip?.title || trip?.name || 'Untitled trip'),
    weather:weatherText(trip?.weather),
    days,
    places,
    transportation:Array.isArray(trip?.transportation)?trip.transportation:[],
    reservations:Array.isArray(trip?.reservations)?trip.reservations:[],
    tasks:Array.isArray(trip?.tasks)?trip.tasks:[],
    alerts:Array.isArray(trip?.alerts)?trip.alerts:[],
    sources:Array.isArray(trip?.sources)?trip.sources:[]
  };
}

function tripDateValue(trip) {
  if (!trip.startDate) return null;
  const value=new Date(`${trip.startDate}T12:00:00`).getTime();
  return Number.isFinite(value) ? value : null;
}

function sortTripsForDefault(trips) {
  const today=new Date(); today.setHours(0,0,0,0);
  const now=today.getTime();
  return [...trips].sort((a,b)=>{
    const ad=tripDateValue(a), bd=tripDateValue(b);
    if (ad===null && bd===null) return a.name.localeCompare(b.name);
    if (ad===null) return 1;
    if (bd===null) return -1;
    const aFuture=ad>=now, bFuture=bd>=now;
    if (aFuture!==bFuture) return aFuture ? -1 : 1;
    return aFuture ? ad-bd : bd-ad;
  });
}

function workbookDiagnostics(trips,workbookUrl) {
  const eventCount=trips.reduce((sum,trip)=>sum+(trip.days||[]).reduce((daySum,day)=>daySum+
    ['morning','afternoon','evening'].reduce((periodSum,period)=>periodSum+(day[period]||[]).length,0),0),0);
  const placeCount=trips.reduce((sum,trip)=>sum+(trip.places||[]).length,0);
  const linkedEventCount=trips.reduce((sum,trip)=>sum+(trip.days||[]).reduce((daySum,day)=>daySum+
    ['morning','afternoon','evening'].reduce((periodSum,period)=>periodSum+(day[period]||[]).filter(event=>event.placeId).length,0),0),0);
  return {loadedAt:new Date().toISOString(),tripCount:trips.length,eventCount,placeCount,linkedEventCount,workbookUrl};
}

function parseTripsCsv(text) {
  const rows=parseCsv(text);
  if (!rows.length) return [];
  const headers=rows[0].map(value=>String(value||'').trim().toLowerCase());
  const jsonIndex=headers.findIndex(value=>['trip_json','json','tripjson'].includes(value));
  const index=jsonIndex>=0?jsonIndex:2;
  const trips=rows.slice(1).map(row=>{
    try { return normalizeTrip(JSON.parse(row[index] || '')); }
    catch { return null; }
  }).filter(trip=>trip && trip.id && (trip.name || trip.title));
  return sortTripsForDefault(trips);
}

async function fetchWorkbookTrips(workbookUrl) {
  const endpoint=csvUrl(workbookUrl);
  if (!endpoint) throw new Error('Enter a valid Google Sheets URL.');
  const response=await fetch(`${endpoint}&_=${Date.now()}`, {cache:'no-store', credentials:'omit'});
  if (!response.ok) throw new Error(`Workbook request failed (${response.status}).`);
  const trips=parseTripsCsv(await response.text());
  if (!trips.length) throw new Error(`No valid trip rows were found in the ${WORKBOOK_SHEET} sheet.`);
  return trips;
}

function acceptIncomingWorkbookUrl() {
  const params=new URLSearchParams(location.search);
  const incoming=params.get('workbook');
  if (!incoming) return;
  const normalized=normalizeWorkbookUrl(incoming);
  if (csvUrl(normalized)) localStorage.setItem(WORKBOOK_KEY,normalized);
  params.delete('workbook');
  const clean=`${location.pathname}${params.toString()?`?${params}`:''}${location.hash}`;
  history.replaceState(null,'',clean);
}

async function loadTrips() {
  acceptIncomingWorkbookUrl();
  const workbookUrl=localStorage.getItem(WORKBOOK_KEY) || '';
  window.__VOYARA_WORKBOOK_URL__=workbookUrl;
  window.__VOYARA_WORKBOOK_ERROR__='';
  window.__VOYARA_WORKBOOK_DIAGNOSTICS__=null;
  if (!workbookUrl) return [emptyTrip()];
  try {
    const trips=await fetchWorkbookTrips(workbookUrl);
    const diagnostics=workbookDiagnostics(trips,workbookUrl);
    window.__VOYARA_WORKBOOK_TRIP_COUNT__=trips.length;
    window.__VOYARA_WORKBOOK_DIAGNOSTICS__=diagnostics;
    return trips;
  } catch (error) {
    console.error('Voyara private workbook could not be loaded.',error);
    window.__VOYARA_WORKBOOK_ERROR__=error.message;
    return [emptyTrip(`Voyara could not read the connected workbook: ${error.message}`)];
  }
}

function diagnosticMessage(diagnostics) {
  if (!diagnostics) return '';
  const time=new Date(diagnostics.loadedAt).toLocaleString();
  return `${diagnostics.tripCount} trip(s), ${diagnostics.eventCount} events, ${diagnostics.placeCount} mapped places, ${diagnostics.linkedEventCount} map-linked events. Loaded ${time}.`;
}

function installWorkbookSettings() {
  const grid=document.querySelector('.settings-grid');
  if (!grid || document.querySelector('#voyaraWorkbookUrl')) return;
  const card=document.createElement('section');
  card.className='panel settings-card private-workbook-card';
  card.innerHTML=`<h2>Private data workbook</h2>
    <label>Google Sheet URL
      <input id="voyaraWorkbookUrl" type="url" placeholder="https://docs.google.com/spreadsheets/d/…" autocomplete="off" spellcheck="false">
    </label>
    <p class="settings-help">The URL is stored only in this browser. No personal itinerary data or private URL is embedded in the public GitHub application.</p>
    <div class="settings-inline-actions">
      <button id="saveVoyaraWorkbookUrl">Save and reload</button>
      <button class="secondary" id="testVoyaraWorkbookUrl">Test connection</button>
      <button class="secondary" id="reloadVoyaraWorkbook">Reload data</button>
      <button class="danger" id="clearVoyaraWorkbookUrl">Disconnect</button>
    </div>
    <p id="voyaraWorkbookStatus" class="settings-help" role="status"></p>`;
  grid.prepend(card);

  const input=card.querySelector('#voyaraWorkbookUrl');
  const status=card.querySelector('#voyaraWorkbookStatus');
  input.value=localStorage.getItem(WORKBOOK_KEY) || '';
  const showStatus=(message,state='')=>{status.textContent=message;status.dataset.state=state;};
  if (window.__VOYARA_WORKBOOK_ERROR__) showStatus(`Connection error: ${window.__VOYARA_WORKBOOK_ERROR__}`,'error');
  else if (input.value) showStatus(`Connected. ${diagnosticMessage(window.__VOYARA_WORKBOOK_DIAGNOSTICS__)}`,'success');
  else showStatus('No workbook connected. Voyara is showing its empty dashboard shell.');

  card.querySelector('#saveVoyaraWorkbookUrl').onclick=()=>{
    const value=normalizeWorkbookUrl(input.value);
    if (!csvUrl(value)) { showStatus('Enter a valid Google Sheets URL.','error'); return; }
    localStorage.setItem(WORKBOOK_KEY,value);
    localStorage.removeItem('voyara.activeTrip');
    location.reload();
  };
  card.querySelector('#testVoyaraWorkbookUrl').onclick=async()=>{
    const value=normalizeWorkbookUrl(input.value);
    showStatus('Testing workbook connection…');
    try {
      const trips=await fetchWorkbookTrips(value);
      showStatus(`Connection successful. ${diagnosticMessage(workbookDiagnostics(trips,value))}`,'success');
    } catch (error) { showStatus(`Connection failed: ${error.message}`,'error'); }
  };
  card.querySelector('#reloadVoyaraWorkbook').onclick=()=>location.reload();
  card.querySelector('#clearVoyaraWorkbookUrl').onclick=()=>{
    localStorage.removeItem(WORKBOOK_KEY);
    localStorage.removeItem('voyara.activeTrip');
    location.reload();
  };
}

function installWorkbookStyles() {
  if (document.querySelector('#voyara-private-workbook-styles')) return;
  const style=document.createElement('style');
  style.id='voyara-private-workbook-styles';
  style.textContent=`
    .settings-control svg{width:22px!important;height:22px!important;aspect-ratio:1/1;transform:none!important;overflow:visible}
    .settings-control{display:grid!important;place-items:center!important}
    .private-workbook-card{grid-column:1/-1}
    #voyaraWorkbookUrl{width:100%;box-sizing:border-box;margin-top:6px;border:1px solid var(--line);border-radius:8px;padding:10px 11px;font:inherit}
    .settings-help{font-size:12px;color:var(--muted);line-height:1.45}
    .settings-inline-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
    #voyaraWorkbookStatus[data-state="success"]{color:#14733b}
    #voyaraWorkbookStatus[data-state="error"]{color:#b42318}`;
  document.head.appendChild(style);
}

installWorkbookStyles();
document.addEventListener('DOMContentLoaded',installWorkbookSettings,{once:true});
export const sampleTrips=await loadTrips();
