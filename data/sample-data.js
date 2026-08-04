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

function parseTripsCsv(text) {
  const rows=parseCsv(text);
  if (!rows.length) return [];
  const headers=rows[0].map(value=>String(value||'').trim().toLowerCase());
  const jsonIndex=headers.findIndex(value=>['trip_json','json','tripjson'].includes(value));
  const index=jsonIndex>=0?jsonIndex:2;
  return rows.slice(1).map(row=>{
    try { return JSON.parse(row[index] || ''); }
    catch { return null; }
  }).filter(trip=>trip && trip.id && (trip.name || trip.title));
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
  if (!workbookUrl) return [emptyTrip()];
  try {
    const trips=await fetchWorkbookTrips(workbookUrl);
    window.__VOYARA_WORKBOOK_TRIP_COUNT__=trips.length;
    return trips;
  } catch (error) {
    console.error('Voyara private workbook could not be loaded.',error);
    window.__VOYARA_WORKBOOK_ERROR__=error.message;
    return [emptyTrip(`Voyara could not read the connected workbook: ${error.message}`)];
  }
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
  else if (input.value) showStatus(`Connected. ${window.__VOYARA_WORKBOOK_TRIP_COUNT__||0} trip(s) loaded.`,'success');
  else showStatus('No workbook connected. Voyara is showing its empty dashboard shell.');

  card.querySelector('#saveVoyaraWorkbookUrl').onclick=()=>{
    const value=normalizeWorkbookUrl(input.value);
    if (!csvUrl(value)) { showStatus('Enter a valid Google Sheets URL.','error'); return; }
    localStorage.setItem(WORKBOOK_KEY,value);
    location.reload();
  };
  card.querySelector('#testVoyaraWorkbookUrl').onclick=async()=>{
    const value=normalizeWorkbookUrl(input.value);
    showStatus('Testing workbook connection…');
    try {
      const trips=await fetchWorkbookTrips(value);
      showStatus(`Connection successful. ${trips.length} trip(s) found.`,'success');
    } catch (error) { showStatus(`Connection failed: ${error.message}`,'error'); }
  };
  card.querySelector('#reloadVoyaraWorkbook').onclick=()=>location.reload();
  card.querySelector('#clearVoyaraWorkbookUrl').onclick=()=>{
    localStorage.removeItem(WORKBOOK_KEY);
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
