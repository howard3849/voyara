export const sampleTrips = [
  {
    id: 'japan-2025',
    name: 'Japan 2025',
    startDate: '2025-09-17',
    endDate: '2025-09-25',
    status: 'past',
    travelers: 3,
    summary: 'Osaka and Kyoto trip assembled from planning notes, transportation research, attractions, restaurants, and emergency references.',
    destination:'Osaka · Kyoto · Nara', currency:'JPY', timeDifference:'+16 hours', weather:'75–88°F', budget:'$6,000', readiness:82, passport:'Review before travel',
    alerts: [
      { level: 'warning', title: 'Kyoto → KIX transfer still needs a final reservation' },
      { level: 'info', title: 'Each traveler must complete Visit Japan Web separately' }
    ],
    days: [
      { date:'2025-09-17', city:'Travel', morning:[], afternoon:[{id:'jp-flight-out',title:'SFO departure',category:'Flight',placeId:'sfo'}], evening:[{id:'jp-inflight',title:'Overnight flight to Japan',category:'Flight'}] },
      { date:'2025-09-18', city:'Osaka', morning:[{id:'jp-arrive',title:'Arrive Kansai International Airport',category:'Flight',placeId:'kix'}], afternoon:[{id:'jp-transfer-osaka',title:'Taxi transfer to Osaka hotel',category:'Transit',placeId:'candeo'}], evening:[{id:'jp-checkin-osaka',title:'Check in at Candeo Osaka Hotel The Tower',category:'Hotel',placeId:'candeo'}] },
      { date:'2025-09-19', city:'Osaka', morning:[{id:'jp-breakfast',title:'Breakfast near hotel',category:'Food',placeId:'candeo'},{id:'jp-metro-expo',title:'Metro to Yumeshima',category:'Transit',placeId:'expo'}], afternoon:[{id:'jp-expo',title:'Osaka Expo 2025 — noon entry',category:'Attraction',placeId:'expo'}], evening:[{id:'jp-cruise',title:'Tombori River Cruise',category:'Attraction',placeId:'tombori'},{id:'jp-dinner',title:'Dinner around Dotonbori',category:'Food',placeId:'tombori'}] },
      { date:'2025-09-20', city:'Osaka', morning:[{id:'jp-market',title:'Osaka neighborhood exploration',category:'Activity',placeId:'osaka-center'}], afternoon:[{id:'jp-foodhall',title:'Hanshin Dai-Shokudo food hall',category:'Food',placeId:'hanshin'}], evening:[{id:'jp-saizeriya',title:'Saizeriya dinner option',category:'Candidate',placeId:'saizeriya'}] },
      { date:'2025-09-21', city:'Osaka → Kyoto', morning:[{id:'jp-checkout',title:'Check out of Osaka hotel',category:'Hotel',placeId:'candeo'}], afternoon:[{id:'jp-rail',title:'JR Osaka Station → Kyoto Station',category:'Transit',placeId:'kyoto-station'}], evening:[{id:'jp-kanra',title:'Check in at Hotel Kanra Kyoto',category:'Hotel',placeId:'kanra'}] },
      { date:'2025-09-22', city:'Kyoto', morning:[{id:'jp-kyoto-morning',title:'Kyoto sightseeing block',category:'Activity',placeId:'kyoto-center'}], afternoon:[{id:'jp-pharmacy',title:'Pharmacies near train stations',category:'Reference',placeId:'kyoto-station'}], evening:[{id:'jp-taihou',title:'NEW Taihou ramen option',category:'Food',placeId:'taihou'}] },
      { date:'2025-09-23', city:'Kyoto', morning:[{id:'jp-temple',title:'Temple and neighborhood exploration',category:'Activity',placeId:'kyoto-center'}], afternoon:[{id:'jp-shopping',title:'Shopping and rest',category:'Activity',placeId:'kyoto-center'}], evening:[{id:'jp-uomasa',title:'UO MASA dinner option',category:'Food',placeId:'uomasa'}] },
      { date:'2025-09-24', city:'Kyoto', morning:[{id:'jp-free',title:'Flexible morning',category:'Candidate',placeId:'kyoto-center'}], afternoon:[{id:'jp-pack',title:'Pack and verify airport transfer',category:'Task',placeId:'kanra'}], evening:[{id:'jp-final-dinner',title:'Final Kyoto dinner',category:'Food',placeId:'kanra'}] },
      { date:'2025-09-25', city:'Kyoto → KIX', morning:[{id:'jp-transfer-kix',title:'Private transfer to KIX',category:'Transit',placeId:'kix'}], afternoon:[{id:'jp-flight-home',title:'Return flight',category:'Flight',placeId:'kix'}], evening:[] }
    ],
    places: [
      {id:'sfo',name:'San Francisco International Airport',category:'Origin',lat:37.6213,lng:-122.3790,details:'Departure airport',excludeFromBounds:true},
      {id:'kix',name:'Kansai International Airport',category:'Airport',lat:34.4347,lng:135.2440,details:'Arrival and return airport'},
      {id:'candeo',name:'Candeo Osaka Hotel The Tower',category:'Hotel',lat:34.6937,lng:135.4960,details:'Osaka hotel'},
      {id:'expo',name:'Expo 2025 Osaka',category:'Attraction',lat:34.6519,lng:135.3866,details:'Noon entry'},
      {id:'tombori',name:'Tombori River Cruise',category:'Attraction',lat:34.6687,lng:135.5013,details:'Boarding near Don Quijote Dotonbori'},
      {id:'osaka-center',name:'Central Osaka',category:'Area',lat:34.6937,lng:135.5023,details:'General Osaka activities'},
      {id:'hanshin',name:'Hanshin Dai-Shokudo',category:'Food',lat:34.7014,lng:135.4959,details:'Food hall'},
      {id:'saizeriya',name:'Saizeriya',category:'Food',lat:34.6980,lng:135.4970,details:'Candidate dinner'},
      {id:'kyoto-station',name:'Kyoto Station',category:'Transit',lat:34.9858,lng:135.7588,details:'Rail arrival'},
      {id:'kanra',name:'Hotel Kanra Kyoto',category:'Hotel',lat:34.9948,lng:135.7590,details:'Kyoto hotel'},
      {id:'kyoto-center',name:'Central Kyoto',category:'Area',lat:35.0116,lng:135.7681,details:'General Kyoto activities'},
      {id:'taihou',name:'NEW Taihou',category:'Food',lat:35.0020,lng:135.7600,details:'Ramen option'},
      {id:'uomasa',name:'UO MASA',category:'Food',lat:35.0060,lng:135.7630,details:'Dinner option'},
      {id:'osaka-hospital',name:'Osaka Central Hospital',category:'Medical',lat:34.6971,lng:135.4884,details:'Nearest hospital reference'},
      {id:'kyoto-hospital',name:'Koseikai Takeda Hospital',category:'Medical',lat:34.9870,lng:135.7560,details:'Nearest hospital reference'}
    ],
    sources:[
      {id:'src-japan-doc',title:'2025 Pa/Ma Japan Planning Resources',type:'Google Doc',url:'https://docs.google.com/document/d/1PhyUXsEfyQL11TMqkpoC7a-CxSAS-jz0UDCRpNwoJJI',status:'reference'}
    ]
  },
  {
    id:'england-2009',
    name:'England & Scotland 2009',
    startDate:'2009-07-03',
    endDate:'2009-07-12',
    status:'past',
    travelers:null,
    summary:'Ten-day route from London through Cambridge, York, Edinburgh, Glasgow, Liverpool, Bristol, Bath, and Stonehenge.',
    destination:'England · Scotland · Wales', currency:'GBP', timeDifference:'+8 hours', weather:'Seasonal notes only', budget:'$1,390/person benchmark', readiness:58, passport:'Not found',
    alerts:[{level:'info',title:'Tour-company itinerary used as a planning reference'}],
    days:[
      {date:'2009-07-03',city:'Travel',morning:[],afternoon:[],evening:[{id:'uk-flight',title:'Overnight transatlantic flight',category:'Flight'}]},
      {date:'2009-07-04',city:'London',morning:[{id:'uk-arrive',title:'Arrive London and check in',category:'Hotel',placeId:'london'}],afternoon:[{id:'uk-rest',title:'Rest or explore central London',category:'Activity',placeId:'london'}],evening:[]},
      {date:'2009-07-05',city:'London',morning:[{id:'uk-london-sights',title:'London landmarks and Changing of the Guard',category:'Tour',placeId:'london'}],afternoon:[{id:'uk-windsor',title:'Windsor Castle or Tower of London option',category:'Candidate',placeId:'london'}],evening:[{id:'uk-thames',title:'River Thames cruise option',category:'Candidate',placeId:'london'}]},
      {date:'2009-07-06',city:'London → Leeds',morning:[{id:'uk-cambridge',title:'Cambridge walking tour',category:'Tour',placeId:'cambridge'}],afternoon:[{id:'uk-york',title:'York Minster and the Shambles',category:'Tour',placeId:'york'}],evening:[{id:'uk-leeds',title:'Overnight near Leeds',category:'Hotel',placeId:'leeds'}]},
      {date:'2009-07-07',city:'Leeds → Edinburgh',morning:[{id:'uk-hadrian',title:"Hadrian's Wall and Northumberland",category:'Tour',placeId:'hadrian'}],afternoon:[{id:'uk-jedburgh',title:'Jedburgh and Melrose stops',category:'Tour',placeId:'jedburgh'}],evening:[{id:'uk-edinburgh',title:'Arrive Edinburgh',category:'Hotel',placeId:'edinburgh'}]},
      {date:'2009-07-08',city:'Edinburgh → Glasgow',morning:[{id:'uk-edinburgh-tour',title:'Edinburgh Old Town, Royal Mile, and castle',category:'Tour',placeId:'edinburgh'}],afternoon:[{id:'uk-stirling',title:'Stirling and Loch Lomond',category:'Tour',placeId:'stirling'}],evening:[{id:'uk-glasgow',title:'Arrive Glasgow',category:'Hotel',placeId:'glasgow'}]},
      {date:'2009-07-09',city:'Glasgow → Liverpool',morning:[{id:'uk-lake',title:'Gretna Green and Lake District',category:'Tour',placeId:'lake'}],afternoon:[{id:'uk-chester',title:'Chester walking tour',category:'Tour',placeId:'chester'}],evening:[{id:'uk-liverpool',title:'Arrive Liverpool',category:'Hotel',placeId:'liverpool'}]},
      {date:'2009-07-10',city:'Liverpool → Bristol',morning:[{id:'uk-llangollen',title:'Llangollen, North Wales',category:'Tour',placeId:'llangollen'}],afternoon:[{id:'uk-stratford',title:'Stratford-upon-Avon and Cotswolds',category:'Tour',placeId:'stratford'}],evening:[{id:'uk-bristol',title:'Arrive Bristol',category:'Hotel',placeId:'bristol'}]},
      {date:'2009-07-11',city:'Bristol → London',morning:[{id:'uk-bath',title:'Bath',category:'Tour',placeId:'bath'}],afternoon:[{id:'uk-stonehenge',title:'Stonehenge and Salisbury',category:'Tour',placeId:'stonehenge'}],evening:[{id:'uk-london-return',title:'Return to London',category:'Transit',placeId:'london'}]},
      {date:'2009-07-12',city:'Travel',morning:[{id:'uk-home',title:'Homebound flight',category:'Flight',placeId:'london'}],afternoon:[],evening:[]}
    ],
    places:[
      {id:'london',name:'London',category:'City',lat:51.5074,lng:-0.1278,details:'Start and end city'},
      {id:'cambridge',name:'Cambridge',category:'City',lat:52.2053,lng:0.1218,details:'Walking tour'},
      {id:'york',name:'York',category:'City',lat:53.9590,lng:-1.0815,details:'York Minster and the Shambles'},
      {id:'leeds',name:'Leeds',category:'City',lat:53.8008,lng:-1.5491,details:'Overnight area'},
      {id:'hadrian',name:"Hadrian's Wall",category:'Attraction',lat:54.9909,lng:-2.4600,details:'Roman frontier'},
      {id:'jedburgh',name:'Jedburgh',category:'City',lat:55.4777,lng:-2.5549,details:'Photo stop'},
      {id:'edinburgh',name:'Edinburgh',category:'City',lat:55.9533,lng:-3.1883,details:'Castle and Royal Mile'},
      {id:'stirling',name:'Stirling',category:'City',lat:56.1165,lng:-3.9369,details:'Historic stop'},
      {id:'glasgow',name:'Glasgow',category:'City',lat:55.8642,lng:-4.2518,details:'Overnight'},
      {id:'lake',name:'Lake District',category:'Area',lat:54.4609,lng:-3.0886,details:'Scenic route'},
      {id:'chester',name:'Chester',category:'City',lat:53.1934,lng:-2.8931,details:'Walking tour'},
      {id:'liverpool',name:'Liverpool',category:'City',lat:53.4084,lng:-2.9916,details:'Overnight'},
      {id:'llangollen',name:'Llangollen',category:'City',lat:52.9690,lng:-3.1710,details:'North Wales'},
      {id:'stratford',name:'Stratford-upon-Avon',category:'City',lat:52.1917,lng:-1.7083,details:'Shakespeare'},
      {id:'bristol',name:'Bristol',category:'City',lat:51.4545,lng:-2.5879,details:'Overnight'},
      {id:'bath',name:'Bath',category:'City',lat:51.3811,lng:-2.3590,details:'Roman city'},
      {id:'stonehenge',name:'Stonehenge',category:'Attraction',lat:51.1789,lng:-1.8262,details:'Historic site'}
    ],
    sources:[{id:'src-england',title:'England Itinerary',type:'Google Doc',url:'#',status:'reference'}]
  }
];
