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
,
  {
  "id": "copenhagen-stockholm-scotland",
  "name": "Copenhagen · Stockholm · Scotland",
  "startDate": "2026-08-11",
  "endDate": "2026-08-28",
  "status": "planning",
  "travelers": 2,
  "summary": "Eighteen-day multi-country trip through Copenhagen, Stockholm, Edinburgh, Stirling, Glasgow, and St Andrews.",
  "destination": "Copenhagen · Stockholm · Scotland",
  "currency": "DKK · SEK · GBP",
  "timeDifference": "+8 to +9 hours",
  "weather": "August seasonal planning",
  "budget": "Mixed currencies",
  "readiness": 64,
  "passport": "Passport and student ID listed",
  "alerts": [
    {
      "level": "warning",
      "title": "Several show, train, and attraction times remain tentative"
    },
    {
      "level": "info",
      "title": "Packing list includes passport, adapter, cards, swimsuit, towels, and charging gear"
    },
    {
      "level": "info",
      "title": "Open-hour and realistic-timing checks remain"
    }
  ],
  "days": [
    {
      "date": "2026-08-11",
      "city": "Copenhagen",
      "morning": [
        {
          "id": "cs-flight-cph",
          "title": "Fly to Copenhagen",
          "category": "Flight",
          "placeId": "cph-airport"
        }
      ],
      "afternoon": [
        {
          "id": "cs-arrivals",
          "title": "Traveler arrivals at CPH",
          "category": "Flight",
          "placeId": "cph-airport"
        }
      ],
      "evening": [
        {
          "id": "cs-metro-hotel",
          "title": "Metro to Comfort Hotel Vesterbro",
          "category": "Transit",
          "placeId": "vesterbro"
        },
        {
          "id": "cs-frk-barners",
          "title": "Frk. Barners Kælder dinner",
          "category": "Food",
          "placeId": "frk-barners"
        }
      ]
    },
    {
      "date": "2026-08-12",
      "city": "Copenhagen",
      "morning": [
        {
          "id": "cs-juno",
          "title": "Juno the Bakery",
          "category": "Food",
          "placeId": "juno"
        },
        {
          "id": "cs-nyhavn",
          "title": "Nyhavn harbor",
          "category": "Attraction",
          "placeId": "nyhavn"
        }
      ],
      "afternoon": [
        {
          "id": "cs-amalienborg",
          "title": "Amalienborg Palace and changing of the guard",
          "category": "Ticket",
          "placeId": "amalienborg"
        },
        {
          "id": "cs-resistance",
          "title": "Museum of Danish Resistance",
          "category": "Ticket",
          "placeId": "resistance"
        }
      ],
      "evening": [
        {
          "id": "cs-kastellet",
          "title": "Kastellet and Little Mermaid",
          "category": "Attraction",
          "placeId": "little-mermaid"
        },
        {
          "id": "cs-fiskebar",
          "title": "Kødbyens Fiskebar dinner",
          "category": "Food",
          "placeId": "fiskebar"
        }
      ]
    },
    {
      "date": "2026-08-13",
      "city": "Copenhagen",
      "morning": [
        {
          "id": "cs-christianshavn",
          "title": "Christianshavn neighborhood",
          "category": "Attraction",
          "placeId": "christianshavn"
        },
        {
          "id": "cs-ferry-cafe",
          "title": "Christianshavns Færgecafé lunch",
          "category": "Food",
          "placeId": "ferry-cafe"
        }
      ],
      "afternoon": [
        {
          "id": "cs-canal-house",
          "title": "Overgaden Oven Vandet canal houses",
          "category": "Attraction",
          "placeId": "overgaden"
        },
        {
          "id": "cs-saviour",
          "title": "Church of Our Saviour",
          "category": "Attraction",
          "placeId": "our-saviour"
        },
        {
          "id": "cs-christiania",
          "title": "Freetown Christiania",
          "category": "Attraction",
          "placeId": "christiania"
        }
      ],
      "evening": [
        {
          "id": "cs-stroget",
          "title": "Strøget pedestrian street",
          "category": "Attraction",
          "placeId": "stroget"
        },
        {
          "id": "cs-tivoli",
          "title": "Tivoli Gardens and illuminations",
          "category": "Ticket",
          "placeId": "tivoli"
        }
      ]
    },
    {
      "date": "2026-08-14",
      "city": "Copenhagen → Stockholm",
      "morning": [
        {
          "id": "cs-checkout",
          "title": "Check out of Copenhagen hotel",
          "category": "Hotel",
          "placeId": "vesterbro"
        }
      ],
      "afternoon": [
        {
          "id": "cs-lunch-options",
          "title": "Gasoline Grill or John’s Hotdog Deli",
          "category": "Candidate",
          "placeId": "cph-central"
        },
        {
          "id": "cs-train-stockholm",
          "title": "København Syd → Stockholm train 14:59–21:17",
          "category": "Train",
          "placeId": "stockholm-central"
        }
      ],
      "evening": [
        {
          "id": "cs-krogen",
          "title": "Krogen reservation during train journey",
          "category": "Reservation"
        },
        {
          "id": "cs-stockholm-checkin",
          "title": "Check in to Stockholm lodging",
          "category": "Hotel",
          "placeId": "stockholm-central"
        }
      ]
    },
    {
      "date": "2026-08-15",
      "city": "Stockholm",
      "morning": [
        {
          "id": "cs-church-online",
          "title": "Online church service",
          "category": "Activity"
        }
      ],
      "afternoon": [
        {
          "id": "cs-flex-stockholm",
          "title": "Flexible Stockholm afternoon",
          "category": "Candidate",
          "placeId": "stockholm"
        }
      ],
      "evening": [
        {
          "id": "cs-cultural-festival",
          "title": "Stockholm Cultural Festival?",
          "category": "Candidate",
          "placeId": "stockholm"
        }
      ]
    },
    {
      "date": "2026-08-16",
      "city": "Stockholm",
      "morning": [
        {
          "id": "cs-vrak",
          "title": "Vrak Museum",
          "category": "Ticket",
          "placeId": "vrak"
        }
      ],
      "afternoon": [
        {
          "id": "cs-ulla",
          "title": "Wärdshuset Ulla Winbladh lunch",
          "category": "Food",
          "placeId": "ulla"
        },
        {
          "id": "cs-vasa",
          "title": "Vasa Museum",
          "category": "Ticket",
          "placeId": "vasa"
        },
        {
          "id": "cs-viking",
          "title": "Viking Museum",
          "category": "Ticket",
          "placeId": "viking"
        }
      ],
      "evening": [
        {
          "id": "cs-dinner-stockholm",
          "title": "Dinner in Stockholm",
          "category": "Food",
          "placeId": "stockholm"
        }
      ]
    },
    {
      "date": "2026-08-17",
      "city": "Stockholm",
      "morning": [
        {
          "id": "cs-gamla-stan",
          "title": "Gamla Stan and Café Chokladkoppen",
          "category": "Food",
          "placeId": "gamla-stan"
        },
        {
          "id": "cs-palace",
          "title": "Royal Palace",
          "category": "Ticket",
          "placeId": "royal-palace"
        }
      ],
      "afternoon": [
        {
          "id": "cs-guard",
          "title": "Changing of the Guard",
          "category": "Attraction",
          "placeId": "royal-palace"
        },
        {
          "id": "cs-skansen",
          "title": "Skansen Museum",
          "category": "Ticket",
          "placeId": "skansen"
        }
      ],
      "evening": [
        {
          "id": "cs-stockholm-dinner2",
          "title": "Dinner",
          "category": "Food",
          "placeId": "stockholm"
        }
      ]
    },
    {
      "date": "2026-08-18",
      "city": "Stockholm · Vaxholm · Rindö",
      "morning": [
        {
          "id": "cs-abba",
          "title": "ABBA Museum",
          "category": "Ticket",
          "placeId": "abba"
        }
      ],
      "afternoon": [
        {
          "id": "cs-ferry-vaxholm",
          "title": "Ferry to Vaxholm",
          "category": "Ferry",
          "placeId": "vaxholm"
        },
        {
          "id": "cs-vaxholm",
          "title": "Explore Vaxholm and lunch",
          "category": "Attraction",
          "placeId": "vaxholm"
        },
        {
          "id": "cs-rindo",
          "title": "Ferry to Rindö",
          "category": "Ferry",
          "placeId": "rindo"
        }
      ],
      "evening": [
        {
          "id": "cs-sauna",
          "title": "Vaxholm sauna raft",
          "category": "Reservation",
          "placeId": "rindo"
        },
        {
          "id": "cs-return-stockholm",
          "title": "Return to Stockholm by ferry and train",
          "category": "Transit",
          "placeId": "stockholm"
        }
      ]
    },
    {
      "date": "2026-08-19",
      "city": "Stockholm → Edinburgh",
      "morning": [
        {
          "id": "cs-flight-edi",
          "title": "Flight to Edinburgh",
          "category": "Flight",
          "placeId": "edinburgh-airport"
        }
      ],
      "afternoon": [
        {
          "id": "cs-edi-arrival",
          "title": "Arrive and settle in Edinburgh",
          "category": "Hotel",
          "placeId": "edinburgh"
        }
      ],
      "evening": []
    },
    {
      "date": "2026-08-20",
      "city": "Edinburgh",
      "morning": [],
      "afternoon": [],
      "evening": [
        {
          "id": "cs-parking-spot",
          "title": "Parking Spot musical 18:30–19:25",
          "category": "Show",
          "placeId": "greenside"
        }
      ]
    },
    {
      "date": "2026-08-21",
      "city": "Edinburgh",
      "morning": [],
      "afternoon": [
        {
          "id": "cs-oxford-alt",
          "title": "Oxford Alternotives a cappella",
          "category": "Show",
          "placeId": "surgeons-hall"
        },
        {
          "id": "cs-mathemantics",
          "title": "Excel Comedy and Mathem-antics",
          "category": "Show",
          "placeId": "caves"
        }
      ],
      "evening": [
        {
          "id": "cs-church",
          "title": "Church 19:00–20:30",
          "category": "Activity",
          "placeId": "edinburgh"
        }
      ]
    },
    {
      "date": "2026-08-22",
      "city": "Edinburgh",
      "morning": [
        {
          "id": "cs-church-day",
          "title": "Church 11:00–17:00",
          "category": "Activity",
          "placeId": "edinburgh"
        }
      ],
      "afternoon": [],
      "evening": []
    },
    {
      "date": "2026-08-23",
      "city": "Stirling",
      "morning": [
        {
          "id": "cs-train-stirling",
          "title": "Train Edinburgh → Stirling",
          "category": "Train",
          "placeId": "stirling"
        },
        {
          "id": "cs-stirling-castle",
          "title": "Stirling Castle",
          "category": "Ticket",
          "placeId": "stirling-castle"
        }
      ],
      "afternoon": [
        {
          "id": "cs-stirling-lunch",
          "title": "Lunch",
          "category": "Food",
          "placeId": "stirling"
        },
        {
          "id": "cs-old-jail",
          "title": "Stirling Old Town Jail",
          "category": "Attraction",
          "placeId": "stirling-jail"
        }
      ],
      "evening": [
        {
          "id": "cs-return-edi",
          "title": "Open-return train to Edinburgh",
          "category": "Train",
          "placeId": "edinburgh"
        }
      ]
    },
    {
      "date": "2026-08-24",
      "city": "Glasgow",
      "morning": [
        {
          "id": "cs-train-glasgow",
          "title": "Train to Glasgow",
          "category": "Train",
          "placeId": "glasgow"
        },
        {
          "id": "cs-glasgow-cathedral",
          "title": "Glasgow Cathedral",
          "category": "Attraction",
          "placeId": "glasgow-cathedral"
        },
        {
          "id": "cs-necropolis",
          "title": "Glasgow Necropolis and Bridge of Sighs",
          "category": "Attraction",
          "placeId": "necropolis"
        }
      ],
      "afternoon": [
        {
          "id": "cs-mungo",
          "title": "St Mungo Museum and Provand’s Lordship",
          "category": "Attraction",
          "placeId": "st-mungo"
        },
        {
          "id": "cs-merchant-square",
          "title": "Merchant Square lunch",
          "category": "Food",
          "placeId": "merchant-square"
        },
        {
          "id": "cs-goma",
          "title": "GoMA and city-center walk",
          "category": "Attraction",
          "placeId": "goma"
        }
      ],
      "evening": [
        {
          "id": "cs-glasgow-dinner",
          "title": "Dinner in Glasgow",
          "category": "Food",
          "placeId": "glasgow"
        }
      ]
    },
    {
      "date": "2026-08-25",
      "city": "St Andrews",
      "morning": [
        {
          "id": "cs-train-st-andrews",
          "title": "Train and bus to St Andrews",
          "category": "Transit",
          "placeId": "st-andrews"
        },
        {
          "id": "cs-swilcan",
          "title": "Swilcan Bridge and Old Course",
          "category": "Attraction",
          "placeId": "old-course"
        },
        {
          "id": "cs-west-port",
          "title": "West Port Gate",
          "category": "Attraction",
          "placeId": "west-port"
        }
      ],
      "afternoon": [
        {
          "id": "cs-sta-lunch",
          "title": "Lunch candidate: North Point, Forgan’s, or The Vic",
          "category": "Candidate",
          "placeId": "st-andrews"
        },
        {
          "id": "cs-sta-castle",
          "title": "St Andrews Castle",
          "category": "Ticket",
          "placeId": "st-andrews-castle"
        },
        {
          "id": "cs-sta-cathedral",
          "title": "St Andrews Cathedral",
          "category": "Attraction",
          "placeId": "st-andrews-cathedral"
        }
      ],
      "evening": [
        {
          "id": "cs-sta-university",
          "title": "University of St Andrews",
          "category": "Attraction",
          "placeId": "st-andrews"
        },
        {
          "id": "cs-return-edi2",
          "title": "Open-return train to Edinburgh",
          "category": "Train",
          "placeId": "edinburgh"
        }
      ]
    },
    {
      "date": "2026-08-26",
      "city": "Edinburgh",
      "morning": [
        {
          "id": "cs-northern-lights",
          "title": "Northern Lights Presents a cappella",
          "category": "Show",
          "placeId": "patter-house"
        }
      ],
      "afternoon": [
        {
          "id": "cs-pack",
          "title": "Pack",
          "category": "Task"
        }
      ],
      "evening": [
        {
          "id": "cs-missed-call",
          "title": "1 Missed Call music performance",
          "category": "Show",
          "placeId": "surgeons-hall"
        },
        {
          "id": "cs-fairytale",
          "title": "Escape from Fairytale Land",
          "category": "Show",
          "placeId": "surgeons-hall"
        }
      ]
    },
    {
      "date": "2026-08-27",
      "city": "Edinburgh",
      "morning": [],
      "afternoon": [
        {
          "id": "cs-arranged",
          "title": "To Be Arranged a cappella",
          "category": "Show",
          "placeId": "niddry"
        }
      ],
      "evening": [
        {
          "id": "cs-clean",
          "title": "Pack and clean bathroom",
          "category": "Task"
        }
      ]
    },
    {
      "date": "2026-08-28",
      "city": "Edinburgh → USA",
      "morning": [
        {
          "id": "cs-move-out",
          "title": "Move out of dorm by 10:00",
          "category": "Task",
          "placeId": "edinburgh"
        }
      ],
      "afternoon": [
        {
          "id": "cs-flight-home",
          "title": "Flight to USA",
          "category": "Flight",
          "placeId": "edinburgh-airport"
        }
      ],
      "evening": []
    }
  ],
  "places": [
    {
      "id": "cph-airport",
      "name": "Copenhagen Airport",
      "category": "Airport",
      "lat": 55.618,
      "lng": 12.6508,
      "details": "Arrival airport"
    },
    {
      "id": "vesterbro",
      "name": "Comfort Hotel Vesterbro",
      "category": "Hotel",
      "lat": 55.6714,
      "lng": 12.5585,
      "details": "Copenhagen lodging"
    },
    {
      "id": "frk-barners",
      "name": "Frk. Barners Kælder",
      "category": "Food",
      "lat": 55.671,
      "lng": 12.5577,
      "details": "Dinner near hotel"
    },
    {
      "id": "juno",
      "name": "Juno the Bakery",
      "category": "Food",
      "lat": 55.7005,
      "lng": 12.5761,
      "details": "Morning bakery stop"
    },
    {
      "id": "nyhavn",
      "name": "Nyhavn",
      "category": "Attraction",
      "lat": 55.6798,
      "lng": 12.5918,
      "details": "Harbor district"
    },
    {
      "id": "amalienborg",
      "name": "Amalienborg Palace",
      "category": "Attraction",
      "lat": 55.684,
      "lng": 12.593,
      "details": "Palace and guard ceremony"
    },
    {
      "id": "resistance",
      "name": "Museum of Danish Resistance",
      "category": "Attraction",
      "lat": 55.688,
      "lng": 12.593,
      "details": "Museum visit"
    },
    {
      "id": "little-mermaid",
      "name": "The Little Mermaid",
      "category": "Attraction",
      "lat": 55.6929,
      "lng": 12.5993,
      "details": "Statue near Kastellet"
    },
    {
      "id": "fiskebar",
      "name": "Kødbyens Fiskebar",
      "category": "Food",
      "lat": 55.6685,
      "lng": 12.558,
      "details": "Seafood dinner"
    },
    {
      "id": "christianshavn",
      "name": "Christianshavn",
      "category": "Area",
      "lat": 55.6721,
      "lng": 12.5943,
      "details": "Neighborhood"
    },
    {
      "id": "ferry-cafe",
      "name": "Christianshavns Færgecafé",
      "category": "Food",
      "lat": 55.672,
      "lng": 12.594,
      "details": "Lunch"
    },
    {
      "id": "overgaden",
      "name": "Overgaden Oven Vandet",
      "category": "Attraction",
      "lat": 55.6732,
      "lng": 12.5948,
      "details": "Canal houses"
    },
    {
      "id": "our-saviour",
      "name": "Church of Our Saviour",
      "category": "Attraction",
      "lat": 55.6729,
      "lng": 12.5941,
      "details": "Tower and view"
    },
    {
      "id": "christiania",
      "name": "Freetown Christiania",
      "category": "Attraction",
      "lat": 55.6738,
      "lng": 12.5994,
      "details": "Neighborhood and street art"
    },
    {
      "id": "stroget",
      "name": "Strøget",
      "category": "Attraction",
      "lat": 55.6763,
      "lng": 12.5681,
      "details": "Pedestrian street"
    },
    {
      "id": "tivoli",
      "name": "Tivoli Gardens",
      "category": "Attraction",
      "lat": 55.6737,
      "lng": 12.5681,
      "details": "Evening visit and illuminations"
    },
    {
      "id": "cph-central",
      "name": "Copenhagen Central Station",
      "category": "Transit",
      "lat": 55.6727,
      "lng": 12.5644,
      "details": "Train area"
    },
    {
      "id": "stockholm-central",
      "name": "Stockholm Central Station",
      "category": "Transit",
      "lat": 59.33,
      "lng": 18.0587,
      "details": "Rail arrival"
    },
    {
      "id": "stockholm",
      "name": "Stockholm",
      "category": "City",
      "lat": 59.3293,
      "lng": 18.0686,
      "details": "Primary hub"
    },
    {
      "id": "vrak",
      "name": "Vrak Museum",
      "category": "Attraction",
      "lat": 59.3257,
      "lng": 18.0944,
      "details": "Museum"
    },
    {
      "id": "ulla",
      "name": "Wärdshuset Ulla Winbladh",
      "category": "Food",
      "lat": 59.3265,
      "lng": 18.1011,
      "details": "Lunch"
    },
    {
      "id": "vasa",
      "name": "Vasa Museum",
      "category": "Attraction",
      "lat": 59.328,
      "lng": 18.0914,
      "details": "Museum"
    },
    {
      "id": "viking",
      "name": "The Viking Museum",
      "category": "Attraction",
      "lat": 59.3267,
      "lng": 18.0964,
      "details": "Museum"
    },
    {
      "id": "gamla-stan",
      "name": "Gamla Stan",
      "category": "Area",
      "lat": 59.325,
      "lng": 18.0711,
      "details": "Old town"
    },
    {
      "id": "royal-palace",
      "name": "The Royal Palace Stockholm",
      "category": "Attraction",
      "lat": 59.3268,
      "lng": 18.0717,
      "details": "Palace"
    },
    {
      "id": "skansen",
      "name": "Skansen",
      "category": "Attraction",
      "lat": 59.3258,
      "lng": 18.1036,
      "details": "Open-air museum"
    },
    {
      "id": "abba",
      "name": "ABBA The Museum",
      "category": "Attraction",
      "lat": 59.3251,
      "lng": 18.0967,
      "details": "Museum"
    },
    {
      "id": "vaxholm",
      "name": "Vaxholm",
      "category": "City",
      "lat": 59.4022,
      "lng": 18.3532,
      "details": "Island town"
    },
    {
      "id": "rindo",
      "name": "Rindö",
      "category": "Area",
      "lat": 59.3949,
      "lng": 18.4168,
      "details": "Sauna raft area"
    },
    {
      "id": "edinburgh-airport",
      "name": "Edinburgh Airport",
      "category": "Airport",
      "lat": 55.9508,
      "lng": -3.3615,
      "details": "Airport"
    },
    {
      "id": "edinburgh",
      "name": "Edinburgh",
      "category": "City",
      "lat": 55.9533,
      "lng": -3.1883,
      "details": "Scotland hub"
    },
    {
      "id": "greenside",
      "name": "Greenside at George Street",
      "category": "Show",
      "lat": 55.9534,
      "lng": -3.1982,
      "details": "Venue"
    },
    {
      "id": "surgeons-hall",
      "name": "theSpace @ Surgeons' Hall",
      "category": "Show",
      "lat": 55.9468,
      "lng": -3.1851,
      "details": "Venue"
    },
    {
      "id": "caves",
      "name": "Just The Tonic at The Caves",
      "category": "Show",
      "lat": 55.9489,
      "lng": -3.1873,
      "details": "Venue"
    },
    {
      "id": "stirling",
      "name": "Stirling",
      "category": "City",
      "lat": 56.1165,
      "lng": -3.9369,
      "details": "Day trip"
    },
    {
      "id": "stirling-castle",
      "name": "Stirling Castle",
      "category": "Attraction",
      "lat": 56.1238,
      "lng": -3.9486,
      "details": "Castle"
    },
    {
      "id": "stirling-jail",
      "name": "Stirling Old Town Jail",
      "category": "Attraction",
      "lat": 56.1212,
      "lng": -3.9455,
      "details": "Jail"
    },
    {
      "id": "glasgow",
      "name": "Glasgow",
      "category": "City",
      "lat": 55.8642,
      "lng": -4.2518,
      "details": "Day trip"
    },
    {
      "id": "glasgow-cathedral",
      "name": "Glasgow Cathedral",
      "category": "Attraction",
      "lat": 55.8628,
      "lng": -4.234,
      "details": "Cathedral"
    },
    {
      "id": "necropolis",
      "name": "Glasgow Necropolis",
      "category": "Attraction",
      "lat": 55.8626,
      "lng": -4.2297,
      "details": "Necropolis"
    },
    {
      "id": "st-mungo",
      "name": "St Mungo Museum",
      "category": "Attraction",
      "lat": 55.8625,
      "lng": -4.235,
      "details": "Museum"
    },
    {
      "id": "merchant-square",
      "name": "Merchant Square",
      "category": "Food",
      "lat": 55.8581,
      "lng": -4.2452,
      "details": "Lunch"
    },
    {
      "id": "goma",
      "name": "Gallery of Modern Art Glasgow",
      "category": "Attraction",
      "lat": 55.8601,
      "lng": -4.2521,
      "details": "Museum"
    },
    {
      "id": "st-andrews",
      "name": "St Andrews",
      "category": "City",
      "lat": 56.3398,
      "lng": -2.7967,
      "details": "Day trip"
    },
    {
      "id": "old-course",
      "name": "Old Course at St Andrews",
      "category": "Attraction",
      "lat": 56.3434,
      "lng": -2.8025,
      "details": "Golf landmark"
    },
    {
      "id": "west-port",
      "name": "West Port Gate",
      "category": "Attraction",
      "lat": 56.3382,
      "lng": -2.8004,
      "details": "Gate"
    },
    {
      "id": "st-andrews-castle",
      "name": "St Andrews Castle",
      "category": "Attraction",
      "lat": 56.3416,
      "lng": -2.79,
      "details": "Castle"
    },
    {
      "id": "st-andrews-cathedral",
      "name": "St Andrews Cathedral",
      "category": "Attraction",
      "lat": 56.3395,
      "lng": -2.7879,
      "details": "Cathedral"
    },
    {
      "id": "patter-house",
      "name": "Gilded Balloon Patter House",
      "category": "Show",
      "lat": 55.9494,
      "lng": -3.19,
      "details": "Venue"
    },
    {
      "id": "niddry",
      "name": "theSpace @ Niddry Street",
      "category": "Show",
      "lat": 55.949,
      "lng": -3.187,
      "details": "Venue"
    }
  ],
  "sources": [
    {
      "id": "src-cph-stockholm-scotland",
      "title": "Copenhagen & Stockholm & Scotland - Aug 11 to 28",
      "type": "Google Sheet",
      "url": "",
      "status": "reference"
    }
  ]
},
  {
    id:'china-planning',
    name:'China Planning',
    startDate:null,endDate:null,dateLabel:'Dates not finalized',status:'planning',travelers:null,
    summary:'Freeform China trip planning workspace with routing, transport, food, lodging, and candidate activities.',
    destination:'China',currency:'CNY',timeDifference:'Varies',weather:'Not yet structured',budget:'Not yet structured',readiness:15,passport:'Review',
    alerts:[{level:'info',title:'Planning source exists; dates and route need structured extraction'}],
    days:[],places:[],sources:[{id:'src-china-planning',title:'China Planning',type:'Google Sheet',url:'',status:'reference'}]
  },
  {
    id:'family-vacation-ideas',
    name:'Family Vacation Ideas',
    startDate:null,endDate:null,dateLabel:'Idea collection',status:'idea',travelers:null,
    summary:'A collection of family vacation candidates, budgets, activities, and planning notes.',
    destination:'Multiple candidates',currency:'Multiple',timeDifference:'Varies',weather:'Varies',budget:'Multiple ideas',readiness:8,passport:'Not found',
    alerts:[{level:'info',title:'This is an idea collection rather than one finalized trip'}],
    days:[],places:[],sources:[{id:'src-family-vacation',title:'Family Vacation Ideas',type:'Google Sheet',url:'',status:'reference'}]
  },
  {
    id:'dtla-itinerary',
    name:'DTLA Itinerary',
    startDate:null,endDate:null,dateLabel:'Dates not finalized',status:'planning',travelers:null,
    summary:'Downtown Los Angeles day-by-day itinerary using focus, area, morning, afternoon, evening, food, tickets, hotel, timing, and rain-backup fields.',
    destination:'Downtown Los Angeles',currency:'USD',timeDifference:'Local',weather:'Not yet structured',budget:'Not yet structured',readiness:35,passport:'Not applicable',
    alerts:[],days:[],places:[],sources:[{id:'src-dtla',title:'DTLA Itinerary',type:'Google Sheet',url:'',status:'reference'}]
  },
  {
    id:'hsin-fang-itinerary',
    name:'Hsin-fang Itinerary',
    startDate:null,endDate:null,dateLabel:'Dates not finalized',status:'planning',travelers:null,
    summary:'Bilingual itinerary with participants, hosts, family stays, time ranges, activities, and social coordination.',
    destination:'Multiple locations',currency:'Not yet structured',timeDifference:'Not yet structured',weather:'Not yet structured',budget:'Not yet structured',readiness:22,passport:'Not found',
    alerts:[],days:[],places:[],sources:[{id:'src-hsin-fang',title:'Hsin-fang itinerary',type:'Google Sheet',url:'',status:'reference'}]
  }

];
