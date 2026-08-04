import { sampleTrips } from '../data/sample-data.js';
import { APP_VERSION, BUILD_DATE, WORKBOOK_SCHEMA_VERSION, EXTRACTION_SCHEMA_VERSION } from './version.js';

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const KEYS = {
  active:'voyara.activeTrip',
  settings:'voyara.settings',
  sources:'voyara.sources.v1',
  extracted:'voyara.extracted.v1',
  tileOrder:'voyara.tileOrder.v1',
  tileSizes:'voyara.tileSizes.v1'
};

const pageMeta = {
  itinerary:['Daily Itinerary','Every date appears as a vertical column with Morning, Afternoon, and Evening stacked inside it.'],
  reservations:['Reservations','Flights, hotels, trains, museums, restaurants, rental cars, shows, tickets, confirmation, payment, and status.'],
  transportation:['Transportation','Every travel leg, including mode, duration, cost, ticket, reservation, and Google Maps route.'],
  'important-dates':['Important Dates','Booking windows, cancellation deadlines, ticket releases, check-in, passports, visas, and other deadlines.'],
  economics:['Trip Economics','Budget, costs, cash, points, miles, benchmarks, and savings.'],
  weather:['Weather & Contingency','Forecasts, seasonal notes, rain backup, packing implications, and weather-dependent plans.'],
  food:['Food & Restaurants','Meal plans, restaurants, cuisines, reservations, and candidate dining options.'],
  attractions:['Attractions & Activities','Scheduled, candidate, optional, and ticketed activities.'],
  health:['Health & Emergency','Emergency numbers, hospitals, clinics, dentists, pharmacies, insurance, accessibility, and mobility.'],
  research:['Research Library','Collected possibilities, alternatives, local notes, scenic routes, and background research.'],
  decisions:['Decision Tracker','Candidate, chosen, rejected, conflicting, and unresolved options.'],
  sources:['Workspace','Registered source files and open-link references.']
};

const navItems = [
  ['dashboard','Dashboard','home'],
  ['all-trips','All Trips','calendar'],
  ['itinerary','Itinerary','list'],
  ['reservations','Reservations','ticket'],
  ['transportation','Transportation','car'],
  ['important-dates','Important Dates','clock'],
  ['economics','Trip Economics','wallet'],
  ['weather','Weather','cloud'],
  ['food','Food','food'],
  ['attractions','Attractions','star'],
  ['health','Health','heart'],
  ['research','Research','book'],
  ['decisions','Decisions','check'],
  ['sources','Workspace','folder'],
  ['settings','Settings','gear']
];

const settings = {
  visibleLines:3, fitBounds:true, compactDashboard:true,
  ...(JSON.parse(localStorage.getItem(KEYS.settings)||'{}'))
};

let trips = structuredClone(sampleTrips);
let activeTrip = trips.find(t=>t.id===localStorage.getItem(KEYS.active)) || trips[0];
let map, markerLayer, routeLayer, currentFilter='all', editCanvas=false;

const bucketRules = [
  ['reservations',/\b(confirm|confirmed|confirmation|booked|booking|reservation|reserve|ticket|check[- ]?in|hotel|flight|train|museum|show|tour|rental car)\b/i],
  ['transportation',/\b(flight|airport|train|rail|metro|subway|taxi|uber|lyft|drive|driving|bus|ferry|transfer|transport|station|route|duration)\b/i],
  ['important-dates',/\b(deadline|before|by \w+day|last day|opens?|expires?|expiration|cancel|cancellation|check[- ]?in|must book|need reservation|due)\b/i],
  ['economics',/(\$|¥|€|£|\bUSD\b|\bJPY\b|\bGBP\b|\bEUR\b|\bcost\b|\bprice\b|\bbudget\b|\bmiles?\b|\bpoints?\b|\bcash\b|\bsavings?\b)/i],
  ['weather',/\b(weather|forecast|rain|temperature|highs?|lows?|heat|cold|seasonal|umbrella|backup)\b/i],
  ['food',/\b(restaurant|food|breakfast|lunch|dinner|ramen|cuisine|meal|cafe|coffee|market|food hall)\b/i],
  ['attractions',/\b(attraction|museum|expo|castle|temple|cruise|tour|show|theater|game|park|sightseeing|activity|activities|visit)\b/i],
  ['health',/\b(hospital|medical|clinic|dentist|pharmacy|emergency|ambulance|insurance|mobility|wheelchair|scooter|medicine|medication)\b/i],
  ['decisions',/\b(candidate|option|possible|consider|maybe|undecided|choose|chosen|selected|rejected|versus|vs\.?|compare|needs review)\b/i],
  ['research',/\b(research|notes?|reference|idea|highlights?|scenic|etiquette|communications?|money|local knowledge|alternative)\b/i]
];

function esc(v=''){return String(v).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]))}
function fmt(date,opts={month:'short',day:'numeric'}){try{return new Intl.DateTimeFormat('en-US',opts).format(new Date(`${date}T12:00:00`))}catch{return date}}
function dateRange(t){if(t.dateLabel)return t.dateLabel;if(!t.startDate||!t.endDate)return 'Dates not finalized';return `${fmt(t.startDate,{month:'short',day:'numeric',year:'numeric'})} – ${fmt(t.endDate,{month:'short',day:'numeric',year:'numeric'})}`}
function googlePlace(p){return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.lat!=null?`${p.lat},${p.lng}`:`${p.name} ${p.city||''}`)}`}
function googleRoute(a,b){return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(a)}&destination=${encodeURIComponent(b)}`}
function status(msg){const el=$('#dashboardStatus');el.textContent=msg;el.classList.add('show');clearTimeout(status.t);status.t=setTimeout(()=>el.classList.remove('show'),2200)}

function flattenedEvents(trip=activeTrip){
  return (trip.days||[]).flatMap(d=>['morning','afternoon','evening'].flatMap(period=>(d[period]||[]).map(e=>({...e,date:d.date,city:d.city,period,sourceType:'structured'}))));
}
function extractedItems(){
  return JSON.parse(localStorage.getItem(KEYS.extracted)||'[]').filter(x=>!x.tripId || x.tripId===activeTrip.id);
}
function allItems(){
  return [...flattenedEvents(),...extractedItems()];
}
function bucketItems(bucket){
  const rule=bucketRules.find(([k])=>k===bucket)?.[1];
  return allItems().filter(x=>(x.buckets||[]).includes(bucket) || (rule && rule.test(`${x.title||''} ${x.text||''} ${x.category||''}`)));
}
function sourceLibrary(){return JSON.parse(localStorage.getItem(KEYS.sources)||'[]')}

function init(){
  $('#versionPill').textContent=`v${APP_VERSION}`;
  document.title=`Voyara ${APP_VERSION}`;
  $('#settingsVersion').textContent=APP_VERSION;
  $('#settingsBuild').textContent=BUILD_DATE;
  $('#settingsWorkbookSchema').textContent=WORKBOOK_SCHEMA_VERSION;
  $('#settingsExtractionSchema').textContent=EXTRACTION_SCHEMA_VERSION;
  $('#visibleLines').value=settings.visibleLines;
  $('#fitBoundsSetting').checked=settings.fitBounds;
  $('#compactDashboardSetting').checked=settings.compactDashboard;

  buildNav();
  refreshTripLibrary();
  ensureTileBodies();
  initMap();
  bindUI();
  restoreTileLayout();
  setDisplayMode(localStorage.getItem('voyara.displayMode')||'desktop');
  renderAll();
  show(location.hash.slice(1)||'dashboard');
}


function navIcon(name){
  const paths={
    home:'<path d="M3 11.5 12 4l9 7.5"></path><path d="M5.5 10.5V20h13v-9.5"></path>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="2"></rect><path d="M7 3v4M17 3v4M3 10h18"></path>',
    list:'<path d="M8 6h12M8 12h12M8 18h12"></path><circle cx="4" cy="6" r="1"></circle><circle cx="4" cy="12" r="1"></circle><circle cx="4" cy="18" r="1"></circle>',
    ticket:'<path d="M3 8a2 2 0 0 0 0 4v4h18v-4a2 2 0 0 0 0-4V4H3v4Z"></path><path d="M13 4v12"></path>',
    car:'<path d="m5 11 2-5h10l2 5"></path><rect x="3" y="11" width="18" height="7" rx="2"></rect><circle cx="7" cy="18" r="1.5"></circle><circle cx="17" cy="18" r="1.5"></circle>',
    clock:'<circle cx="12" cy="12" r="9"></circle><path d="M12 7v6l4 2"></path>',
    wallet:'<path d="M4 6h14a2 2 0 0 1 2 2v10H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"></path><path d="M16 10h6v5h-6a2.5 2.5 0 0 1 0-5Z"></path>',
    cloud:'<path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6.2 8.5 4.5 4.5 0 0 0 7 18Z"></path>',
    food:'<path d="M7 3v8M4 3v5a3 3 0 0 0 6 0V3M7 11v10M16 3v18M16 3c3 2 4 5 4 8h-4"></path>',
    star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z"></path>',
    heart:'<path d="M20.8 5.7a5.5 5.5 0 0 0-7.8 0L12 6.8l-1.1-1.1a5.5 5.5 0 1 0-7.8 7.8L12 22l8.8-8.5a5.5 5.5 0 0 0 0-7.8Z"></path>',
    book:'<path d="M4 4h6a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H4V4Z"></path><path d="M20 4h-6a3 3 0 0 0-3 3v13a3 3 0 0 1 3-3h6V4Z"></path>',
    check:'<circle cx="12" cy="12" r="9"></circle><path d="m8 12 3 3 5-6"></path>',
    folder:'<path d="M3 6h7l2 2h9v11H3V6Z"></path>',
    gear:'<circle cx="12" cy="12" r="3"></circle><path d="M19.4 13.5c.1-.5.1-1 0-1.5l2-1.5-2-3.4-2.4 1a8 8 0 0 0-1.3-.8L15.4 4h-4l-.4 3.3c-.5.2-.9.5-1.3.8l-2.4-1-2 3.4 2 1.5a8 8 0 0 0 0 1.5l-2 1.5 2 3.4 2.4-1c.4.3.8.6 1.3.8l.4 3.3h4l.4-3.3c.5-.2.9-.5 1.3-.8l2.4 1 2-3.4-2.1-1.5Z"></path>'
  };
  return `<svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true">${paths[name]||paths.folder}</svg>`;
}

function buildNav(){
  $('#primaryNav').innerHTML=navItems.map(([id,label,icon])=>`<button data-nav="${id}" title="${esc(label)}">${navIcon(icon)}<span class="nav-label">${esc(label)}</span></button>`).join('');
  $$('[data-nav]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.nav)));
}

function initMap(){
  map=L.map('map',{zoomControl:true,attributionControl:true}).setView([35,135.6],8);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(map);
  markerLayer=L.layerGroup().addTo(map);
  routeLayer=L.layerGroup().addTo(map);
  const mapElement=$('#map');
  if('ResizeObserver' in window){
    new ResizeObserver(()=>{map.invalidateSize(false)}).observe(mapElement);
  }
  window.addEventListener('resize',()=>{map.invalidateSize(false)});
}

function bindUI(){
  $('#tripSelector').onclick=e=>{e.stopPropagation();toggleTripPopover()};
  $('#closeTripModal').onclick=()=>closeTripPopover();
  $('#tripModal').onclick=e=>e.stopPropagation();
  $('#viewAllTripsButton').onclick=()=>{closeTripPopover();show('all-trips')};
  document.addEventListener('click',()=>{closeTripPopover();closeSearchPopover()});
  $('#closeDetail').onclick=()=>$('#detailPane').classList.remove('open');
  $('#settingsButton').onclick=()=>show('settings');
  $('#searchButton').onclick=e=>{e.stopPropagation();toggleSearchPopover()};
  $('#closeSearchButton').onclick=()=>closeSearchPopover();
  $('#searchPopover').onclick=e=>e.stopPropagation();
  $('#globalSearchInput').addEventListener('input',renderGlobalSearch);
  $$('[data-display-mode]').forEach(button=>button.onclick=()=>setDisplayMode(button.dataset.displayMode));
  $('#refreshButton').onclick=()=>{rebuildExtraction();renderAll();status('Dashboard rebuilt from current workspace')};
  $('#navToggle').onclick=e=>{e.stopPropagation();const shell=$('#appShell');if(shell.classList.contains('dashboard-mode'))shell.classList.toggle('nav-open');else shell.classList.toggle('nav-collapsed')};
  $('#sidebar').onclick=e=>e.stopPropagation();
  document.addEventListener('click',()=>$('#appShell').classList.remove('nav-open'));
  $('#fitMapButton').onclick=fitDestination;
  $('#editCanvasButton').onclick=toggleCanvasEdit;
  $$('[data-open-page]').forEach(b=>b.onclick=()=>show(b.dataset.openPage));
  $$('[data-map-filter]').forEach(b=>b.onclick=()=>{currentFilter=b.dataset.mapFilter;$$('[data-map-filter]').forEach(x=>x.classList.toggle('active',x===b));renderMap()});
  $('#fileInput').onchange=e=>importFiles(e.target.files);
  $('.drop-zone').ondragover=e=>e.preventDefault();
  $('.drop-zone').ondrop=e=>{e.preventDefault();importFiles(e.dataTransfer.files)};
  $('#addUrlButton').onclick=addUrl;
  $('#rebuildSourcesButton').onclick=()=>{rebuildExtraction();renderAll();status('Extracted buckets rebuilt')};
  $('#clearSourcesButton').onclick=clearSources;
  $('#visibleLines').onchange=e=>saveSettings({visibleLines:Number(e.target.value)});
  $('#fitBoundsSetting').onchange=e=>saveSettings({fitBounds:e.target.checked});
  $('#compactDashboardSetting').onchange=e=>saveSettings({compactDashboard:e.target.checked});
  $('#resetLayoutButton').onclick=resetTileLayout;
  $('#clearLibraryButton').onclick=clearSources;
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeSearchPopover();$('#detailPane').classList.remove('open');closeTripPopover()}});
  initTileDnD();
}

function saveSettings(patch){
  Object.assign(settings,patch);localStorage.setItem(KEYS.settings,JSON.stringify(settings));renderAll();
}

function renderAll(){
  $('#currentTripName').textContent=activeTrip.name;
  renderTripOptions();renderSnapshot();renderReadiness();renderItinerary();renderTiles();renderMap();renderSources();
}


function inferTripFromSource(source){
  const title=String(source.title||'Imported trip').replace(/\.[^.]+$/,'').trim();
  const clean=title.replace(/\b(itinerary|planning|resources?|notes?|worksheet|workbook)\b/ig,' ').replace(/\s+/g,' ').trim()||title;
  const text=String(source.text||'');
  const dateMatch=text.match(/\b(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\s+\d{1,2}(?:\s*(?:-|–|to)\s*(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)?\s*\d{1,2})?/i);
  return {
    id:`imported-${source.id}`,name:clean,startDate:null,endDate:null,dateLabel:dateMatch?.[0]||'Dates inferred later',
    status:'imported',travelers:null,summary:`Inferred from ${title}. Voyara has retained the source and its recovered fragments.`,
    destination:clean,currency:'Not yet structured',timeDifference:'Not yet structured',weather:'Not yet structured',
    budget:'Not yet structured',readiness:10,passport:'Not found',alerts:[],days:[],places:[],
    sources:[{id:source.id,title:source.title,type:source.type,url:source.url||'',status:source.status||'imported'}],inferred:true
  };
}
function refreshTripLibrary(){
  const imported=sourceLibrary().map(inferTripFromSource);
  const seen=new Set(trips.map(t=>t.id));
  imported.forEach(t=>{if(!seen.has(t.id)){trips.push(t);seen.add(t.id)}});
  if(!trips.some(t=>t.id===activeTrip?.id))activeTrip=trips[0];
}
function toggleTripPopover(){
  const pop=$('#tripModal'),trigger=$('#tripSelector');
  if(pop.classList.contains('open')){closeTripPopover();return}
  renderTripOptions();
  const r=trigger.getBoundingClientRect();
  pop.style.left=`${Math.min(r.left,window.innerWidth-pop.offsetWidth-12)}px`;
  pop.style.top=`${r.bottom+6}px`;
  pop.classList.add('open');pop.setAttribute('aria-hidden','false');
}
function closeTripPopover(){const p=$('#tripModal');if(!p)return;p.classList.remove('open');p.setAttribute('aria-hidden','true')}
function ensureTileBodies(){
  $$('.tile').forEach(tile=>{
    if(tile.querySelector(':scope > .tile-body'))return;
    const body=document.createElement('div');body.className='tile-body';
    [...tile.children].filter(el=>!el.matches('header,.tile-drag,.tile-resize,.tile-size-select,.tile-size-label')).forEach(el=>body.appendChild(el));
    const header=tile.querySelector(':scope > header');header.after(body);
    const select=document.createElement('select');select.className='tile-size-select';select.setAttribute('aria-label','Tile size');
    [['2x1','Small'],['3x1','Wide'],['3x2','Medium'],['4x2','Large'],['6x3','Centerpiece'],['12x3','Full width']].forEach(([v,l])=>{const o=document.createElement('option');o.value=v;o.textContent=l;select.appendChild(o)});
    select.value=`${tile.dataset.w||2}x${tile.dataset.h||1}`;
    select.addEventListener('change',()=>{const [w,h]=select.value.split('x');tile.dataset.w=w;tile.dataset.h=h;applyTileSize(tile);tile.querySelector('.tile-size-label').textContent=`${w} × ${h}`;saveTileSizes();setTimeout(()=>map?.invalidateSize(),50)});
    tile.appendChild(select);
    const label=document.createElement('span');label.className='tile-size-label';label.textContent=`${tile.dataset.w||2} × ${tile.dataset.h||1}`;tile.appendChild(label);
  });
}


function setDisplayMode(mode){
  document.body.classList.remove('preview-phone','preview-tablet','preview-desktop');
  document.body.classList.add(`preview-${mode}`);
  $$('[data-display-mode]').forEach(b=>b.classList.toggle('active',b.dataset.displayMode===mode));
  localStorage.setItem('voyara.displayMode',mode);
  setTimeout(()=>map?.invalidateSize(),80);
}
function toggleSearchPopover(){
  const pop=$('#searchPopover');
  if(pop.classList.contains('open')){closeSearchPopover();return}
  pop.classList.add('open');pop.setAttribute('aria-hidden','false');$('#globalSearchInput').focus();renderGlobalSearch();
}
function closeSearchPopover(){const pop=$('#searchPopover');if(!pop)return;pop.classList.remove('open');pop.setAttribute('aria-hidden','true')}
function renderGlobalSearch(){
  const query=$('#globalSearchInput').value.trim().toLowerCase();
  const candidates=[
    ...trips.map(t=>({title:t.name,meta:`Trip · ${dateRange(t)}`,action:()=>{activeTrip=t;localStorage.setItem(KEYS.active,t.id);renderAll();show('dashboard')}})),
    ...allItems().map(item=>({title:item.title||item.text,meta:`${item.category||'Item'} · ${item.sourceTitle||activeTrip.name}`,action:()=>renderPage((item.buckets||[])[0]||'research')})),
    ...(activeTrip.places||[]).map(place=>({title:place.name,meta:`${place.category} · ${activeTrip.name}`,action:()=>openPlace(place.id)}))
  ];
  const results=(query?candidates.filter(x=>`${x.title} ${x.meta}`.toLowerCase().includes(query)):candidates).slice(0,18);
  $('#globalSearchResults').innerHTML=results.map((x,i)=>`<button class="search-result" data-search-result="${i}"><strong>${esc(x.title)}</strong><span>${esc(x.meta)}</span></button>`).join('')||'<p class="empty-note">No matching Voyara information.</p>';
  $$('[data-search-result]').forEach(button=>button.onclick=()=>{results[Number(button.dataset.searchResult)].action();closeSearchPopover()});
}


function sortedTrips(){
  const today=new Date();today.setHours(0,0,0,0);
  return [...trips].sort((a,b)=>{
    const ad=a.startDate?new Date(`${a.startDate}T12:00:00`):null;
    const bd=b.startDate?new Date(`${b.startDate}T12:00:00`):null;
    if(!ad&&!bd)return a.name.localeCompare(b.name);
    if(!ad)return 1;
    if(!bd)return -1;
    const aFuture=ad>=today,bFuture=bd>=today;
    if(aFuture!==bFuture)return aFuture?-1:1;
    return aFuture?(ad-bd):(bd-ad);
  });
}

function renderTripOptions(){
  $('#tripOptions').innerHTML=sortedTrips().map(t=>`<button class="trip-option ${t.id===activeTrip.id?'active':''}" data-trip="${t.id}"><strong>${esc(t.name)}</strong><br><small>${esc(dateRange(t))} · ${esc(t.status||'unknown')}</small></button>`).join('');
  $$('[data-trip]').forEach(b=>b.onclick=()=>{activeTrip=trips.find(t=>t.id===b.dataset.trip);localStorage.setItem(KEYS.active,activeTrip.id);closeTripPopover();renderAll()});
}

function renderSnapshot(){
  const rows=[
    ['Destination',activeTrip.destination||activeTrip.name],['Travel dates',dateRange(activeTrip)],
    ['Days',(activeTrip.days||[]).length],['Travelers',activeTrip.travelers||'Not found'],
    ['Weather',activeTrip.weather||'Not found'],['Budget',activeTrip.budget||'Not found'],
    ['Currency',activeTrip.currency||'Not found'],['Time difference',activeTrip.timeDifference||'Not found'],
    ['Passport',activeTrip.passport||'Not found'],['Trip status',activeTrip.status||'Unknown']
  ];
  $('#snapshotList').innerHTML=rows.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
}

function readinessFromData(){
  const categories={
    Flights:bucketItems('transportation').some(x=>/flight/i.test(`${x.title} ${x.category}`)),
    Hotels:bucketItems('reservations').some(x=>/hotel/i.test(`${x.title} ${x.category}`)),
    Transportation:bucketItems('transportation').length>0,
    Tickets:bucketItems('reservations').some(x=>/ticket|museum|show|attraction|tour/i.test(`${x.title} ${x.category}`)),
    Preparation:bucketItems('important-dates').length>0,
    Emergency:bucketItems('health').length>0
  };
  const score=Math.round(Object.values(categories).filter(Boolean).length/Object.keys(categories).length*100);
  return {score:activeTrip.readiness??score,categories};
}
function renderReadiness(){
  const {score,categories}=readinessFromData();
  $('#readinessRing').style.setProperty('--p',score);$('#readinessValue').textContent=`${score}%`;
  $('#readinessLines').innerHTML=Object.entries(categories).map(([k,v])=>`<p>${v?'✓':'○'} ${k}</p>`).join('');
}

function renderItinerary(){
  const maxLines=settings.visibleLines;
  const days=(activeTrip.days||[]);
  if(!days.length){$('#dayColumns').innerHTML='<div class="empty-note">No structured day columns yet. Open Workspace to import the itinerary source; recovered text will remain available in bucket pages.</div>';return}
  $('#dayColumns').innerHTML=days.map(d=>`<section class="day-column">
    <button class="day-head" data-day="${d.date}"><strong>${fmt(d.date,{weekday:'short',month:'short',day:'numeric'})}</strong><span>${esc(d.city)}</span></button>
    ${['morning','afternoon','evening'].map(period=>`<div class="period"><div class="period-label">${period}</div>
      ${(d[period]||[]).slice(0,maxLines).map(e=>`<button class="event-line" data-event="${e.id}"><span class="event-title">${esc(e.title)}</span><span class="category-chip">${esc(e.category)}</span></button>`).join('')||'<span class="empty-note">—</span>'}
    </div>`).join('')}
  </section>`).join('');
  $$('[data-event]').forEach(b=>b.onclick=()=>openEvent(b.dataset.event));
  $$('[data-day]').forEach(b=>b.onclick=()=>openDay(b.dataset.day));
}

function renderTiles(){
  const list=(id,arr,limit=3)=>$(id).innerHTML=arr.slice(0,limit).map(x=>`<div class="compact-item"><span>${esc(x.title||x.name||x.text)}</span><span>${esc(x.category||x.status||'')}</span></div>`).join('')||'<div class="empty-note">No items recovered yet</div>';
  list('#reservationList',bucketItems('reservations'));
  list('#transportList',bucketItems('transportation'));
  list('#foodList',bucketItems('food'));
  list('#attractionList',bucketItems('attractions'));
  list('#attentionList',[...(activeTrip.alerts||[]).map(a=>({title:a.title,category:a.level})),...bucketItems('important-dates')]);
  const healthPlaces=(activeTrip.places||[]).filter(p=>/medical|hospital|dentist|pharmacy/i.test(`${p.category} ${p.name}`));
  list('#healthList',[...healthPlaces,...bucketItems('health')]);

  const economics=bucketItems('economics');
  $('#economicsSummary').innerHTML=`<div><small>Budget</small><br><strong>${esc(activeTrip.budget||'Not found')}</strong></div><div><small>Recovered</small><br><strong>${economics.length}</strong></div>`;
  $('#weatherValue').textContent=activeTrip.weather||bucketItems('weather')[0]?.title||'Not found';
  $('#researchSummary').textContent=`${bucketItems('research').length} research fragments`;
  $('#decisionSummary').textContent=`${bucketItems('decisions').length} candidate or decision items`;
  $('#sourceSummary').textContent=`${(activeTrip.sources||[]).length+sourceLibrary().length} registered sources`;
}

function renderMap(){
  markerLayer.clearLayers();routeLayer.clearLayers();
  const places=(activeTrip.places||[]).filter(p=>currentFilter==='all'||p.category===currentFilter||(currentFilter==='Food'&&/food|restaurant/i.test(p.category)));
  places.forEach(p=>{
    const m=L.marker([p.lat,p.lng]).addTo(markerLayer);
    m.bindPopup(`<strong>${esc(p.name)}</strong><br>${esc(p.category)}<br><a target="_blank" rel="noreferrer" href="${googlePlace(p)}">Open in Google Maps</a>`);
    m.on('click',()=>openPlace(p.id));
  });
  const route=(activeTrip.days||[]).flatMap(d=>['morning','afternoon','evening'].flatMap(k=>(d[k]||[]).map(e=>(activeTrip.places||[]).find(p=>p.id===e.placeId)).filter(Boolean))).filter(p=>!p.excludeFromBounds);
  const unique=[];route.forEach(p=>{if(!unique.some(x=>x.id===p.id))unique.push(p)});
  if(unique.length>1)L.polyline(unique.map(p=>[p.lat,p.lng]),{color:'#2758d8',weight:3,opacity:.55,dashArray:'7 6'}).addTo(routeLayer);
  if(settings.fitBounds)fitDestination();
}
function fitDestination(){
  const pts=(activeTrip.places||[])
    .filter(p=>!p.excludeFromBounds&&Number.isFinite(Number(p.lat))&&Number.isFinite(Number(p.lng)))
    .map(p=>[Number(p.lat),Number(p.lng)]);
  if(!pts.length)return;
  requestAnimationFrame(()=>{
    map.invalidateSize(true);
    const bounds=L.latLngBounds(pts);
    if(pts.length===1)map.setView(pts[0],13,{animate:false});
    else map.fitBounds(bounds,{padding:[28,28],maxZoom:12,animate:false});
  });
}

function openEvent(id){
  const e=flattenedEvents().find(x=>x.id===id);if(!e)return;
  const p=(activeTrip.places||[]).find(x=>x.id===e.placeId);
  openDetail(`${fmt(e.date)} · ${e.period}`,e.title,`<div class="detail-section"><p>${esc(e.city)} · ${esc(e.category)}</p></div>${p?`<div class="detail-section"><h3>${esc(p.name)}</h3><p>${esc(p.details||'')}</p><div class="detail-actions"><a target="_blank" href="${googlePlace(p)}">Open in Google Maps</a></div></div>`:''}${sourceLinks()}`);
}
function openPlace(id){
  const p=(activeTrip.places||[]).find(x=>x.id===id);if(!p)return;
  openDetail(p.category,p.name,`<div class="detail-section"><p>${esc(p.details||'')}</p><div class="detail-actions"><a target="_blank" href="${googlePlace(p)}">Open in Google Maps</a></div></div>${sourceLinks()}`);
}
function openDay(date){
  const d=(activeTrip.days||[]).find(x=>x.date===date);if(!d)return;
  const rows=['morning','afternoon','evening'].flatMap(k=>(d[k]||[]).map(e=>`${k.toUpperCase()} • ${e.title}`));
  openDetail('Day overview',`${fmt(date,{weekday:'long',month:'long',day:'numeric',year:'numeric'})} · ${d.city}`,`<div class="detail-section">${rows.map(x=>`<p>${esc(x)}</p>`).join('')}</div>${sourceLinks()}`);
}
function sourceLinks(){
  const sources=[...(activeTrip.sources||[]),...sourceLibrary()];
  return `<div class="detail-section"><h3>Original sources</h3>${sources.map(s=>s.url?`<p><a target="_blank" rel="noreferrer" href="${esc(s.url)}">${esc(s.title)}</a></p>`:`<p>${esc(s.title)}</p>`).join('')}</div>`;
}
function openDetail(k,t,b){$('#detailEyebrow').textContent=k;$('#detailTitle').textContent=t;$('#detailBody').innerHTML=b;$('#detailPane').classList.add('open')}

function show(name){
  $$('.view').forEach(v=>v.classList.remove('active'));
  const shell=$('#appShell');
  shell.classList.remove('nav-open');
  closeTripPopover();
  closeSearchPopover();
  if(name==='dashboard'){
    shell.classList.add('dashboard-mode');
    $('#dashboardView').classList.add('active');
    renderAll();
    setTimeout(()=>{map.invalidateSize(true);fitDestination()},120);
  }
  else if(name==='all-trips'){shell.classList.remove('dashboard-mode');$('#allTripsView').classList.add('active');renderAllTrips()}
  else if(name==='sources'){shell.classList.remove('dashboard-mode');$('#sourcesView').classList.add('active');renderSources()}
  else if(name==='settings'){shell.classList.remove('dashboard-mode');$('#settingsView').classList.add('active')}
  else{shell.classList.remove('dashboard-mode');$('#pageView').classList.add('active');renderPage(name)}
  $$('[data-nav]').forEach(b=>b.classList.toggle('active',b.dataset.nav===name));location.hash=name;
}


function renderAllTrips(){
  refreshTripLibrary();
  $('#allTripsGrid').innerHTML=sortedTrips().map(t=>`<article class="all-trip-card">
    <div class="all-trip-meta"><span>${esc(t.status||'unknown')}</span>${t.inferred?'<span>inferred</span>':''}</div>
    <h2>${esc(t.name)}</h2><p>${esc(dateRange(t))}</p><p>${esc(t.summary||'')}</p>
    <button data-select-trip="${t.id}">Open trip</button>
  </article>`).join('');
  $$('[data-select-trip]').forEach(b=>b.onclick=()=>{activeTrip=trips.find(t=>t.id===b.dataset.selectTrip);localStorage.setItem(KEYS.active,activeTrip.id);renderAll();show('dashboard')});
}

function renderPage(name){
  const [title,desc]=pageMeta[name]||[name,'Recovered travel information.'];
  $('#pageTitle').textContent=title;$('#pageDescription').textContent=desc;
  let items=name==='itinerary'?flattenedEvents():bucketItems(name);
  if(name==='health'){
    const places=(activeTrip.places||[]).filter(p=>/medical|hospital|dentist|pharmacy/i.test(`${p.category} ${p.name}`)).map(p=>({title:p.name,category:p.category,text:p.details,place:p}));
    items=[...places,...items];
  }
  if(name==='important-dates')items=[...(activeTrip.alerts||[]).map(a=>({title:a.title,category:a.level})),...items];
  if(name==='economics')items=[{title:`Budget: ${activeTrip.budget||'Not found'}`,category:'Budget'},{title:`Currency: ${activeTrip.currency||'Not found'}`,category:'Currency'},...items];

  $('#structuredPanel').innerHTML=`<div class="structured-grid">${items.map(x=>`<article class="structured-card">
    <h3>${esc(x.title||x.name||x.text)}</h3>
    <div class="meta"><span>${esc(x.category||'Unclassified')}</span>${x.date?`<span>${esc(fmt(x.date))}</span>`:''}${x.sourceTitle?`<span>${esc(x.sourceTitle)}</span>`:''}</div>
    ${x.text&&x.text!==x.title?`<p>${esc(x.text)}</p>`:''}
    ${x.place?`<a target="_blank" href="${googlePlace(x.place)}">Open in Google Maps</a>`:''}
    ${x.sourceUrl?`<a target="_blank" href="${esc(x.sourceUrl)}">Open source</a>`:''}
  </article>`).join('')||'<p>No structured items yet. Add source material in Workspace.</p>'}</div>`;

  const raw=[`TRIP • ${activeTrip.name}`,`SUMMARY • ${activeTrip.summary||''}`,...items.map(x=>`• ${x.title||x.name||x.text}\n  [${x.category||'Unclassified'}]${x.sourceTitle?`\n  Source: ${x.sourceTitle}`:''}`)];
  $('#rawBucket').textContent=raw.join('\n\n');
}

async function importFiles(files){
  const current=sourceLibrary();
  for(const file of files){
    const source={id:crypto.randomUUID(),title:file.name,type:file.type||file.name.split('.').pop()?.toUpperCase()||'File',status:'imported',tripId:activeTrip.id,importedAt:new Date().toISOString(),text:'',tables:[]};
    try{
      const ext=file.name.split('.').pop().toLowerCase();
      if(['txt','md','csv','json'].includes(ext)){
        source.text=await file.text();
      }else if(['xlsx','xls'].includes(ext)){
        const ab=await file.arrayBuffer();
        const wb=XLSX.read(ab,{type:'array'});
        const sections=[];
        for(const sheetName of wb.SheetNames){
          const rows=XLSX.utils.sheet_to_json(wb.Sheets[sheetName],{header:1,defval:''});
          source.tables.push({sheet:sheetName,rows});
          sections.push(`# ${sheetName}\n${rows.map(r=>r.filter(v=>v!=='').join(' | ')).filter(Boolean).join('\n')}`);
        }
        source.text=sections.join('\n\n');
      }else{
        source.status='reference-only';
      }
    }catch(err){
      source.status='parse-error';source.error=String(err);
    }
    current.push(source);
  }
  localStorage.setItem(KEYS.sources,JSON.stringify(current));
  rebuildExtraction();refreshTripLibrary();renderAll();renderSources();status(`${files.length} source file(s) imported`);
}

function splitFragments(text){
  return String(text||'').split(/\r?\n+/).map(s=>s.trim()).filter(Boolean).flatMap(line=>{
    if(line.length<260)return [line];
    return line.split(/(?<=[.!?])\s+/).filter(Boolean);
  });
}
function classifyFragment(fragment){
  const buckets=bucketRules.filter(([,rx])=>rx.test(fragment)).map(([name])=>name);
  if(!buckets.length)buckets.push('research');
  let category='Note';
  if(/\bflight|airport\b/i.test(fragment))category='Flight';
  else if(/\bhotel|check[- ]?in\b/i.test(fragment))category='Hotel';
  else if(/\btrain|rail|metro|taxi|bus|ferry|transfer\b/i.test(fragment))category='Transit';
  else if(/\brestaurant|food|breakfast|lunch|dinner|ramen|cuisine\b/i.test(fragment))category='Food';
  else if(/\bhospital|medical|dentist|pharmacy|emergency\b/i.test(fragment))category='Health';
  else if(/\b(candidate|option|possible|maybe|consider)\b/i.test(fragment))category='Candidate';
  else if(/\b(deadline|must|need|before|due)\b/i.test(fragment))category='Action';
  else if(/\b(attraction|museum|tour|castle|temple|cruise|expo|show|park)\b/i.test(fragment))category='Attraction';
  return {buckets,category};
}
function rebuildExtraction(){
  const extracted=[];
  sourceLibrary().forEach(source=>{
    splitFragments(source.text).forEach((fragment,index)=>{
      const {buckets,category}=classifyFragment(fragment);
      extracted.push({
        id:`${source.id}:${index}`,tripId:source.tripId,title:fragment.slice(0,130),
        text:fragment,category,buckets,sourceId:source.id,sourceTitle:source.title,
        sourceUrl:source.url||'',confidence:buckets.length>1?.88:.7
      });
    });
  });
  localStorage.setItem(KEYS.extracted,JSON.stringify(extracted));
}
function renderSources(){
  const all=[...(activeTrip.sources||[]).map(s=>({...s,builtIn:true})),...sourceLibrary()];
  $('#sourceCards').innerHTML=all.map(s=>`<article class="source-card">
    <strong>${esc(s.title)}</strong>
    <p>${esc(s.type||'Source')} · ${esc(s.status||'reference')}</p>
    <div class="source-meta"><span>${s.text?`${splitFragments(s.text).length} fragments`:'reference'}</span>${s.importedAt?`<span>${esc(fmt(s.importedAt.slice(0,10)))}</span>`:''}</div>
    ${s.url?`<a target="_blank" rel="noreferrer" href="${esc(s.url)}">Open original</a>`:''}
    ${!s.builtIn?`<button data-remove-source="${s.id}">Remove</button>`:''}
  </article>`).join('');
  $$('[data-remove-source]').forEach(b=>b.onclick=()=>removeSource(b.dataset.removeSource));
}
function removeSource(id){
  localStorage.setItem(KEYS.sources,JSON.stringify(sourceLibrary().filter(s=>s.id!==id)));rebuildExtraction();renderAll();renderSources();
}
function addUrl(){
  const u=$('#sourceUrl').value.trim();if(!u)return;
  let host='Open-link source';try{host=new URL(u).hostname}catch{}
  const list=sourceLibrary();list.push({id:crypto.randomUUID(),title:host,type:'Open-link source',status:'reference',url:u,tripId:activeTrip.id,importedAt:new Date().toISOString(),text:''});
  localStorage.setItem(KEYS.sources,JSON.stringify(list));$('#sourceUrl').value='';refreshTripLibrary();renderAll();renderSources();status('Source link added');
}
function clearSources(){
  if(!confirm('Clear imported sources and extracted buckets from this browser?'))return;
  localStorage.removeItem(KEYS.sources);localStorage.removeItem(KEYS.extracted);renderAll();renderSources();
}

function toggleCanvasEdit(){
  editCanvas=!editCanvas;$('#dashboardCanvas').classList.toggle('canvas-edit',editCanvas);$('#editCanvasButton').textContent=editCanvas?'Done arranging':'Arrange tiles';
  status(editCanvas?'Drag tiles and use ↔ to resize':'Tile layout saved');
}
function initTileDnD(){
  let dragged=null;
  $$('.tile').forEach(tile=>{
    tile.draggable=true;
    tile.addEventListener('dragstart',e=>{if(!editCanvas){e.preventDefault();return}dragged=tile;tile.classList.add('dragging')});
    tile.addEventListener('dragend',()=>{tile.classList.remove('dragging');$$('.tile').forEach(t=>t.classList.remove('drag-over'));saveTileOrder()});
    tile.addEventListener('dragover',e=>{if(editCanvas&&dragged&&dragged!==tile){e.preventDefault();tile.classList.add('drag-over')}});
    tile.addEventListener('dragleave',()=>tile.classList.remove('drag-over'));
    tile.addEventListener('drop',e=>{if(!editCanvas||!dragged||dragged===tile)return;e.preventDefault();tile.classList.remove('drag-over');const canvas=$('#dashboardCanvas');const nodes=[...canvas.children];const from=nodes.indexOf(dragged),to=nodes.indexOf(tile);if(from<to)canvas.insertBefore(dragged,tile.nextSibling);else canvas.insertBefore(dragged,tile);saveTileOrder()});
    tile.querySelector('.tile-resize')?.addEventListener('click',e=>{e.stopPropagation();cycleTileSize(tile)});
  });
}
function cycleTileSize(tile){
  const sizes=[[2,1],[3,1],[3,2],[4,2],[6,3]];
  const current=[Number(tile.dataset.w||2),Number(tile.dataset.h||1)];
  const idx=sizes.findIndex(([w,h])=>w===current[0]&&h===current[1]);
  const next=sizes[(idx+1)%sizes.length];
  tile.dataset.w=next[0];tile.dataset.h=next[1];applyTileSize(tile);saveTileSizes();setTimeout(()=>map.invalidateSize(),50);
}
function applyTileSize(tile){
  tile.style.setProperty('--tile-w',tile.dataset.w||2);tile.style.setProperty('--tile-h',tile.dataset.h||1);
}
function saveTileOrder(){localStorage.setItem(KEYS.tileOrder,JSON.stringify([...$('#dashboardCanvas').children].map(x=>x.dataset.tile)))}
function saveTileSizes(){localStorage.setItem(KEYS.tileSizes,JSON.stringify(Object.fromEntries($$('.tile').map(t=>[t.dataset.tile,[t.dataset.w,t.dataset.h]]))))}
function restoreTileLayout(){
  const order=JSON.parse(localStorage.getItem(KEYS.tileOrder)||'null');
  if(order){const canvas=$('#dashboardCanvas');order.forEach(id=>{const tile=canvas.querySelector(`[data-tile="${id}"]`);if(tile)canvas.appendChild(tile)})}
  const sizes=JSON.parse(localStorage.getItem(KEYS.tileSizes)||'{}');
  $$('.tile').forEach(tile=>{if(sizes[tile.dataset.tile]){[tile.dataset.w,tile.dataset.h]=sizes[tile.dataset.tile]}applyTileSize(tile)});
}
function resetTileLayout(){
  localStorage.removeItem(KEYS.tileOrder);localStorage.removeItem(KEYS.tileSizes);location.reload();
}

init();
