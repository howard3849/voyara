const WORKBOOK_KEY = 'voyara.privateWorkbookUrl';

function emptyTrip(message='Connect a private Voyara workbook in Settings to load your trips.') {
  return {
    id:'voyara-empty', name:'No private data', title:'No private data', dateLabel:'Workbook not connected',
    startDate:'', endDate:'', status:'empty', summary:message,
    days:[], places:[], transportation:[], reservations:[], tasks:[], weather:{summary:''}, sources:[]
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
  return `https://docs.google.com/spreadsheets/d/${match[1]}/gviz/tq?tqx=out:csv&sheet=TripsJSON`;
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

async function loadTrips() {
  const params = new URLSearchParams(location.search);
  const incoming = params.get('workbook');
  if (incoming) {
    localStorage.setItem(WORKBOOK_KEY, normalizeWorkbookUrl(incoming));
    params.delete('workbook');
    const clean = `${location.pathname}${params.toString()?`?${params}`:''}${location.hash}`;
    history.replaceState(null,'',clean);
  }

  const workbookUrl = localStorage.getItem(WORKBOOK_KEY) || '';
  if (!workbookUrl) return [emptyTrip()];
  const endpoint = csvUrl(workbookUrl);
  if (!endpoint) return [emptyTrip('The configured workbook URL is invalid.')];

  try {
    const response = await fetch(endpoint, {cache:'no-store'});
    if (!response.ok) throw new Error(`Workbook request failed (${response.status})`);
    const rows=parseCsv(await response.text());
    const trips=rows.slice(1).map(row=>{
      try { return JSON.parse(row[2] || ''); }
      catch { return null; }
    }).filter(Boolean);
    return trips.length ? trips : [emptyTrip('The connected workbook contains no trips.')];
  } catch (error) {
    console.error('Voyara private workbook could not be loaded.', error);
    window.__VOYARA_WORKBOOK_ERROR__ = error.message;
    return [emptyTrip('Voyara could not read the connected workbook. Check its sharing access and URL in Settings.')];
  }
}

function installWorkbookSettings() {
  const grid=document.querySelector('.settings-grid');
  if (!grid || document.querySelector('#voyaraWorkbookUrl')) return;
  const style=document.createElement('style');
  style.textContent=`
    .settings-control svg{width:22px!important;height:22px!important;aspect-ratio:1/1;transform:none!important;overflow:visible}
    .settings-control{display:grid!important;place-items:center!important}
    #voyaraWorkbookUrl{width:100%;box-sizing:border-box;margin-top:6px;border:1px solid var(--line);border-radius:8px;padding:9px 10px}
    .settings-help{font-size:12px;color:var(--muted);line-height:1.45}
    .settings-inline-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}`;
  document.head.appendChild(style);
  const card=document.createElement('section');
  card.className='panel settings-card';
  card.innerHTML=`<h2>Private data workbook</h2>
    <label>Google Sheet URL
      <input id="voyaraWorkbookUrl" type="url" placeholder="https://docs.google.com/spreadsheets/d/…" autocomplete="off">
    </label>
    <p class="settings-help">Voyara stores this URL only in this browser. The public GitHub app contains no personal itinerary data.</p>
    <div class="settings-inline-actions">
      <button id="saveVoyaraWorkbookUrl">Save and reload</button>
      <button class="secondary" id="clearVoyaraWorkbookUrl">Disconnect</button>
    </div>
    <p id="voyaraWorkbookStatus" class="settings-help"></p>`;
  grid.prepend(card);
  const input=card.querySelector('#voyaraWorkbookUrl');
  const status=card.querySelector('#voyaraWorkbookStatus');
  input.value=localStorage.getItem(WORKBOOK_KEY) || '';
  if (window.__VOYARA_WORKBOOK_ERROR__) status.textContent=`Could not load workbook: ${window.__VOYARA_WORKBOOK_ERROR__}`;
  else if (input.value) status.textContent='Private workbook connected.';
  else status.textContent='No workbook connected. Voyara will show an empty dashboard.';
  card.querySelector('#saveVoyaraWorkbookUrl').onclick=()=>{
    const value=normalizeWorkbookUrl(input.value);
    if (value) localStorage.setItem(WORKBOOK_KEY,value); else localStorage.removeItem(WORKBOOK_KEY);
    location.reload();
  };
  card.querySelector('#clearVoyaraWorkbookUrl').onclick=()=>{
    localStorage.removeItem(WORKBOOK_KEY);
    location.reload();
  };
}

document.addEventListener('DOMContentLoaded', installWorkbookSettings);
export const sampleTrips = await loadTrips();
