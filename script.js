/* ==========================================================================
   CivicShield — Ward 14 Emergency Command Logic
   Pure Vanilla ES6+ JavaScript | localStorage Persistence | Zero Dependencies
   ========================================================================== */

export const STORAGE_KEY = 'civicshield_ward14_state_v1';
export const BASE_SAFE_RESIDENTS = 418;
export const FALLBACK_COORDS = {
  lat: 12.9716,
  lng: 77.5946,
  label: '12.9716° N, 77.5946° E',
  source: 'Ward 14 Sector Fallback (GPS unavailable)',
};
export const FALLBACK_BATTERY = {
  percent: 74,
  label: '74% (Estimated)',
  source: 'Battery API unavailable — estimated fallback',
};

/* ==========================================================================
   1. Static Domain Reference Data & Seed Datasets
   ========================================================================== */

export const ALERT_LEVELS = {
  normal: {
    id: 'normal',
    tierLabel: 'GREEN STATUS',
    title: 'All Clear & Routine Monitoring — Ward 14',
    instructions:
      'River level nominal at 2.1m. All relief roads open. Review your household go-bag and keep emergency contacts updated.',
    className: 'alert-normal',
    iconSvg:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>',
  },
  watch: {
    id: 'watch',
    tierLabel: 'YELLOW WATCH',
    title: 'Heavy Monsoon Inflow Watch — Ward 14',
    instructions:
      'Forecast shows 65mm rainfall in the next 6 hours. Charge power banks, clear roof drains, and monitor ground updates.',
    className: 'alert-watch',
    iconSvg:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
  },
  warning: {
    id: 'warning',
    tierLabel: 'ORANGE ALERT',
    title: 'Heavy Rainfall & Flood Warning — Ward 14',
    instructions:
      'River level at 4.8m and rising. Move valuables upstairs, avoid Old Mill Bridge, and prepare go-bags for possible evacuation.',
    className: 'alert-warning',
    iconSvg:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  },
  emergency: {
    id: 'emergency',
    tierLabel: 'RED EMERGENCY',
    title: 'Immediate Flash Flood Evacuation Order — Ward 14',
    instructions:
      'Evacuate Lowland East Basin and Mill Creek Flats immediately via Highland Bypass. Proceed to Govt High School or Highland Community Hall.',
    className: 'alert-emergency',
    iconSvg:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
  },
};

export const MAP_FEATURES = [
  {
    id: 'shelter-govt-school',
    name: 'Govt High School Relief Center',
    shortLabel: 'Govt School Shelter',
    type: 'shelter',
    filterGroup: 'shelters',
    categoryLabel: 'Relief Shelter',
    status: 'Open · Accepting Families',
    statusClass: 'status-text-green',
    x: 245,
    y: 95,
    labelPos: 'right',
    occupied: 145,
    capacity: 200,
    capacityUnit: 'beds occupied',
    shortUnit: 'beds',
    distance: '450 m (6 min walk)',
    coords: '12.9748° N, 77.5912° E',
    description:
      'Elevated concrete two-story school block on Highland Bypass with backup diesel generator and separate family dorms.',
    supplies: [
      'Drinking water tanker (12,000L)',
      'Dry rations & hot khichdi kitchen',
      'Baby formula & sanitary kits',
      'Solar phone charging station',
      'Basic first-aid nurse desk',
    ],
  },
  {
    id: 'shelter-highland-hall',
    name: 'Highland Community Hall',
    shortLabel: 'Highland Hall',
    type: 'shelter',
    filterGroup: 'shelters',
    categoryLabel: 'Relief Shelter',
    status: 'Open · High Availability',
    statusClass: 'status-text-green',
    x: 92,
    y: 78,
    labelPos: 'bottom',
    occupied: 68,
    capacity: 150,
    capacityUnit: 'beds occupied',
    shortUnit: 'beds',
    distance: '1.1 km (14 min walk)',
    coords: '12.9771° N, 77.5864° E',
    description:
      'Primary high-ground municipal auditorium (+18m elevation). Wheelchair ramp access and sheltered pet annex available.',
    supplies: [
      'Folding cots & wool blankets',
      'Hot meal service (07:00 / 13:00 / 19:00)',
      'Backup generator & clean toilets',
      'Pet-friendly covered annex',
    ],
  },
  {
    id: 'shelter-st-jude',
    name: 'St. Jude Parish Shelter',
    shortLabel: 'St. Jude Shelter',
    type: 'shelter',
    filterGroup: 'shelters',
    categoryLabel: 'Relief Shelter',
    status: 'Nearly Full (8 beds left)',
    statusClass: 'status-text-orange',
    x: 562,
    y: 86,
    labelPos: 'right',
    occupied: 112,
    capacity: 120,
    capacityUnit: 'beds occupied',
    shortUnit: 'beds',
    distance: '820 m (11 min walk)',
    coords: '12.9752° N, 77.6015° E',
    description:
      'Community parish hall prioritizing seniors, pregnant women, and residents with mobility needs from East Sector.',
    supplies: [
      'Drinking water cans & ORS packs',
      'Senior care mattresses',
      'Volunteer ambulance shuttle to Highland',
    ],
  },
  {
    id: 'medical-triage-camp',
    name: 'Ward 14 Primary Triage Camp',
    shortLabel: 'Primary Triage Camp',
    type: 'medical',
    filterGroup: 'shelters',
    categoryLabel: 'Medical Camp',
    status: '24/7 Active · 2 Ambulances',
    statusClass: 'status-text-info',
    x: 356,
    y: 142,
    labelPos: 'right',
    occupied: 18,
    capacity: 30,
    capacityUnit: 'treatment cots',
    shortUnit: 'cots',
    distance: '600 m (8 min walk)',
    coords: '12.9739° N, 77.5958° E',
    description:
      'District Health rapid medical tent stationed along Highland Bypass with trauma care, cold-chain insulin, and anti-venom.',
    supplies: [
      'Trauma dressings & tetanus shots',
      'IV fluids & oral rehydration salts',
      'Cold-chain insulin & asthma nebulizers',
      'Polyvalent anti-venom stock',
    ],
  },
  {
    id: 'medical-north-market',
    name: 'North Market Mobile Clinic',
    shortLabel: 'Mobile Clinic',
    type: 'medical',
    filterGroup: 'shelters',
    categoryLabel: 'Medical Camp',
    status: 'Active · Walk-In Care',
    statusClass: 'status-text-info',
    x: 174,
    y: 198,
    labelPos: 'right',
    occupied: 9,
    capacity: 20,
    capacityUnit: 'treatment cots',
    shortUnit: 'cots',
    distance: '950 m (12 min walk)',
    coords: '12.9704° N, 77.5891° E',
    description:
      'Mobile Red Cross medical van providing wound cleaning, blood pressure monitoring, and emergency prescription refills.',
    supplies: [
      'Antiseptic wound care kits',
      'BP / glucose monitoring',
      'Essential chronic medication refills',
    ],
  },
  {
    id: 'roadblock-old-mill',
    name: 'Old Mill Bridge Crossing',
    shortLabel: 'Old Mill Bridge',
    type: 'roadblock',
    filterGroup: 'roadblocks',
    categoryLabel: 'Blocked Road',
    status: 'Impassable · Submerged 1.1m',
    statusClass: 'status-text-red',
    x: 438,
    y: 242,
    labelPos: 'left',
    occupied: null,
    capacity: null,
    distance: '710 m from Ward Center',
    coords: '12.9688° N, 77.5974° E',
    description:
      'Kaveri River water has overtopped the bridge deck with strong cross-currents. Barricaded by Civil Defense.',
    supplies: [
      'Detour: Use Highland Bypass via Station Road',
      'Zero vehicle or foot crossing permitted',
      'Rescue boat stationed at North Pier',
    ],
  },
  {
    id: 'roadblock-east-underpass',
    name: 'East Underpass & Railway Cut',
    shortLabel: 'East Underpass',
    type: 'roadblock',
    filterGroup: 'roadblocks',
    categoryLabel: 'Blocked Road',
    status: 'Closed · Downed Power Line',
    statusClass: 'status-text-red',
    x: 655,
    y: 215,
    labelPos: 'right',
    occupied: null,
    capacity: null,
    distance: '1.3 km from Ward Center',
    coords: '12.9695° N, 77.6048° E',
    description:
      'Large banyan limb brought down a feeder cable into standing water. Stay at least 15 meters away until utility isolation.',
    supplies: [
      'Utility crew dispatched (ETA 35 min)',
      'Detour: Route north to Riverbank Rd & Highland Bypass',
    ],
  },
  {
    id: 'hazard-east-basin',
    name: 'Lowland East Basin',
    shortLabel: 'Lowland East Basin',
    type: 'hazard',
    filterGroup: 'hazards',
    categoryLabel: 'Flood-Prone Zone',
    status: 'High Risk · 1.4m Projected Surge',
    statusClass: 'status-text-red',
    x: 625,
    y: 320,
    occupied: null,
    capacity: null,
    distance: 'Evacuate North to St. Jude or Govt School',
    coords: '12.9652° N, 77.6031° E',
    description:
      'Lowest drainage pocket in Ward 14. Storm drains are backflowing; ground-floor units face rapid inundation if rainfall continues.',
    supplies: [
      'Switch off main electrical breaker before leaving',
      'Avoid walking in moving water above ankles',
      'Volunteer pickup trucks staging at Riverbank Rd',
    ],
  },
  {
    id: 'hazard-mill-creek',
    name: 'Mill Creek Flats',
    shortLabel: 'Mill Creek Flats',
    type: 'hazard',
    filterGroup: 'hazards',
    categoryLabel: 'Flood-Prone Zone',
    status: 'Moderate Risk · 0.6m Waterlogging',
    statusClass: 'status-text-orange',
    x: 270,
    y: 345,
    occupied: null,
    capacity: null,
    distance: 'Evacuate North via Station Road',
    coords: '12.9648° N, 77.5920° E',
    description:
      'Creek overflow pooling along basement lanes and low cul-de-sacs. Two-wheelers and small sedans should not enter.',
    supplies: [
      'Move vehicles to Station Road elevated shoulder',
      'Watch for displaced snakes and submerged manholes',
    ],
  },
];

export const INITIAL_REPORTS = [
  {
    id: 'rep-101',
    category: 'Road Status',
    location: 'Old Mill Bridge',
    description:
      'Main Bridge submerged — water over knee-deep with fast current. Barricades are up, avoid route and take Highland Bypass.',
    author: 'Ramesh K. (Ward Volunteer)',
    timestamp: '12 min ago',
    upvotes: 24,
    official: true,
  },
  {
    id: 'rep-102',
    category: 'Shelter & Aid',
    location: 'Govt High School Relief Center',
    description:
      'Drinking water tanker (12,000L) just arrived at Govt School Shelter. Hot meals and phone charging banks available in Block B.',
    author: 'Meena Sundaram',
    timestamp: '19 min ago',
    upvotes: 18,
    official: true,
  },
  {
    id: 'rep-103',
    category: 'Utilities',
    location: 'East Underpass & Railway Cut',
    description:
      'Fallen tree snapped an overhead feeder cable into standing water near the railway arch. Do not walk through the lane.',
    author: 'Karthik V.',
    timestamp: '28 min ago',
    upvotes: 15,
    official: false,
  },
  {
    id: 'rep-104',
    category: 'Shelter & Aid',
    location: 'Ward 14 Primary Triage Camp',
    description:
      'Cold-chain insulin, asthma inhalers, and ORS packets restocked at the Highland Bypass medical tent.',
    author: 'Dr. Farah Ali',
    timestamp: '41 min ago',
    upvotes: 12,
    official: true,
  },
  {
    id: 'rep-105',
    category: 'Hazard',
    location: 'Mill Creek Flats — Lane 3',
    description:
      'Unconfirmed message circulating that upstream dam gates opened fully — can volunteers verify water release schedule?',
    author: 'Anonymous Resident',
    timestamp: '52 min ago',
    upvotes: 3,
    official: false,
  },
];

export const INITIAL_CHECKLIST = [
  { id: 'chk-1', category: 'Emergency Kit', text: 'Drinking water (3 liters per person per day for 3 days)', checked: true, custom: false },
  { id: 'chk-2', category: 'Emergency Kit', text: 'Non-perishable dry food & manual can opener', checked: true, custom: false },
  { id: 'chk-3', category: 'Emergency Kit', text: 'LED flashlight, spare batteries, and fully charged power bank', checked: true, custom: false },
  { id: 'chk-4', category: 'Emergency Kit', text: 'First-aid kit, antiseptics, and 7-day prescription medicines', checked: false, custom: false },
  { id: 'chk-5', category: 'Emergency Kit', text: 'Whistle, N95 masks, rain ponchos, and dry socks', checked: false, custom: false },
  { id: 'chk-6', category: 'Important Documents', text: 'Government IDs, ration/health cards in waterproof zip pouch', checked: true, custom: false },
  { id: 'chk-7', category: 'Important Documents', text: 'Printed emergency contact card & blood group notes', checked: true, custom: false },
  { id: 'chk-8', category: 'Important Documents', text: 'Small denomination cash & property/insurance copies', checked: false, custom: false },
  { id: 'chk-9', category: 'Home Safety', text: 'Locate main electrical breaker, gas valve, and water shut-off', checked: false, custom: false },
  { id: 'chk-10', category: 'Home Safety', text: 'Move electronics and hazardous chemicals to upper shelves', checked: false, custom: false },
  { id: 'chk-11', category: 'Home Safety', text: 'Clear balcony/courtyard drains and secure loose outdoor items', checked: false, custom: false },
  { id: 'chk-12', category: 'Home Safety', text: 'Confirm family reunification shelter (Govt High School)', checked: false, custom: false },
];

export const INITIAL_SOS_TICKETS = [
  {
    id: 'SOS-1402',
    callerName: 'Savitri Devi (Elderly Resident)',
    type: 'Evacuation Needed',
    peopleCount: 2,
    coords: '12.9661° N, 77.6024° E',
    battery: '31%',
    notes: 'Ground floor water rising at East Basin Lane 4; wheelchair assistance needed.',
    timestamp: '16 min ago',
    resolved: false,
  },
];

export const EMERGENCY_CONTACTS = [
  {
    agency: 'National Disaster Response',
    role: 'Flood rescue, boats & heavy relief coordination',
    number: '1078',
    availability: '24/7 Toll-Free',
  },
  {
    agency: 'Ward 14 Local Control Room',
    role: 'Shelter beds, tanker dispatch & road closures',
    number: '1077',
    availability: '24/7 District EOC',
  },
  {
    agency: 'Emergency Ambulance',
    role: 'Trauma transport & critical medical triage',
    number: '108',
    availability: '24/7 Priority Dispatch',
  },
  {
    agency: 'Fire & Technical Rescue',
    role: 'Trapped residents, fallen trees & structural collapse',
    number: '101',
    availability: '24/7 Station 4',
  },
  {
    agency: 'District Blood Bank',
    role: 'Emergency blood units & cross-match desk',
    number: '1910',
    availability: '24/7 General Hospital',
  },
  {
    agency: 'Power & Downed Wire Desk',
    role: 'Transformer isolation & live-wire hazard reports',
    number: '1912',
    availability: '24/7 Rapid Line Crew',
  },
];

export const FIRST_AID_GUIDES = [
  {
    id: 'aid-flood',
    title: 'Flood Safety & Flash Flood Evacuation',
    summary: 'Rapid water exposure, electrical isolation, and safe wading rules.',
    doSteps: [
      'Switch off the main electrical breaker and gas regulator before water enters ground-floor sockets.',
      'Move immediately to upper floors or pre-designated high-ground shelters via Highland Bypass.',
      'Wear closed rubber-soled footwear and carry a stick to test hidden drains when walking through shallow runoff.',
      'Boil drinking water for at least 1 minute or use chlorine tablets if municipal supply appears cloudy.',
    ],
    avoidSteps: [
      'Never walk through moving floodwater deeper than 15 cm (6 inches) — it can knock an adult off balance.',
      'Never drive across submerged bridges or underpasses; 30 cm of moving water can sweep away most cars.',
      'Do not touch wet circuit panels or submerged appliances while standing in water.',
    ],
  },
  {
    id: 'aid-earthquake',
    title: 'Earthquake: Drop, Cover, and Hold On',
    summary: 'Immediate indoor/outdoor protection and post-tremor inspection.',
    doSteps: [
      'DROP to your hands and knees immediately so shaking cannot throw you down.',
      'COVER your head and neck beneath a sturdy table or against an interior load-bearing wall away from glass.',
      'HOLD ON until all shaking stops completely, then wait 60 seconds before carefully exiting for open ground.',
      'Check for gas odor, sparking wires, and structural cracks before re-entering; prepare for aftershocks.',
    ],
    avoidSteps: [
      'Do not run outdoors during active shaking — falling glass and facade debris cause most injuries.',
      'Do not use elevators or stand beneath doorways, heavy bookshelves, or ceiling fans.',
      'Do not light matches or flip switches if you smell gas.',
    ],
  },
  {
    id: 'aid-snakebite',
    title: 'Snakebite Emergency Protocol (Monsoon / Flood)',
    summary: 'Immobilization and urgent anti-venom transfer steps.',
    doSteps: [
      'Keep the person calm, still, and lying down to slow venom circulation through the lymphatic system.',
      'Immobilize the bitten limb with a gentle splint and keep it at or slightly below heart level.',
      'Remove rings, bangles, watches, and tight clothing near the bite before swelling develops.',
      'Transport immediately to Ward 14 Primary Triage Camp or District Hospital (polyvalent anti-venom stocked).',
    ],
    avoidSteps: [
      'Never cut the wound, attempt to suck out venom, or apply ice or herbal poultices.',
      'Do not tie a tight tourniquet that cuts off arterial blood flow.',
      'Do not waste time trying to catch or kill the snake; note its color/pattern only if safe.',
    ],
  },
  {
    id: 'aid-electrocution',
    title: 'Electrocution & Downed Power Lines',
    summary: 'Safe scene isolation and immediate CPR response.',
    doSteps: [
      'Ensure power is shut off at the main breaker or call 1912 before approaching a downed utility line.',
      'Stay at least 15 meters away from fallen overhead wires and surrounding puddles.',
      'Only if domestic low-voltage power cannot be cut, separate the person using a completely dry wooden broom or plastic rod while standing on dry rubber/wood.',
      'Once safely disconnected, check breathing and pulse; begin hands-only CPR (100–120 compressions/min) and call 108.',
    ],
    avoidSteps: [
      'Never touch a person who is still in contact with a live wire or standing in energized floodwater.',
      'Do not apply ointments or break blisters on electrical burn sites; cover loosely with clean dry gauze.',
    ],
  },
];

/* ==========================================================================
   2. Pure Domain Logic Functions (Unit-Testable Without DOM)
   ========================================================================== */

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function calculateReadiness(items) {
  const list = Array.isArray(items) ? items : [];
  const total = list.length;
  if (total === 0) {
    return { completed: 0, total: 0, percent: 0 };
  }
  const completed = list.filter((item) => Boolean(item.checked)).length;
  const percent = Math.round((completed / total) * 100);
  return { completed, total, percent };
}

export function filterMapFeatures(features, filter) {
  if (!Array.isArray(features)) return [];
  if (!filter || filter === 'all') return features;
  return features.filter((feature) => feature.filterGroup === filter);
}

export function filterReports(reports, category, searchQuery) {
  const list = Array.isArray(reports) ? reports : [];
  const normalizedQuery = String(searchQuery || '').trim().toLowerCase();

  return list.filter((report) => {
    const matchesCategory = !category || category === 'all' || report.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    const haystack = `${report.location} ${report.description} ${report.category} ${report.author}`.toLowerCase();
    return haystack.includes(normalizedQuery);
  });
}

export function toggleReportUpvote(reports, reportId, upvotedIds) {
  const nextUpvoted = new Set(Array.isArray(upvotedIds) ? upvotedIds : []);
  const alreadyVoted = nextUpvoted.has(reportId);

  if (alreadyVoted) {
    nextUpvoted.delete(reportId);
  } else {
    nextUpvoted.add(reportId);
  }

  const nextReports = reports.map((report) => {
    if (report.id !== reportId) return report;
    const delta = alreadyVoted ? -1 : 1;
    return { ...report, upvotes: Math.max(0, (report.upvotes || 0) + delta) };
  });

  return { reports: nextReports, upvotedIds: Array.from(nextUpvoted) };
}

export function toggleReportOfficial(reports, reportId) {
  return reports.map((report) =>
    report.id === reportId ? { ...report, official: !report.official } : report
  );
}

export function removeReportById(reports, reportId) {
  return reports.filter((report) => report.id !== reportId);
}

export function computeCommunitySafeCount(baseCount, userSafeCheck) {
  return userSafeCheck && userSafeCheck.isSafe ? baseCount + 1 : baseCount;
}

export function validateSafeCheckInput({ name, ward, status }) {
  if (!String(name || '').trim()) {
    return { valid: false, error: 'Please enter your full name to log your safe status.' };
  }
  if (!String(ward || '').trim()) {
    return { valid: false, error: 'Please select your neighborhood or sector.' };
  }
  if (!String(status || '').trim()) {
    return { valid: false, error: 'Please select your current safety status.' };
  }
  return { valid: true, error: '' };
}

export function validateReportInput({ category, location, description }) {
  if (!String(category || '').trim()) {
    return { valid: false, error: 'Select a category for your report.' };
  }
  if (String(location || '').trim().length < 2) {
    return { valid: false, error: 'Enter a specific street, bridge, or landmark location.' };
  }
  if (String(description || '').trim().length < 8) {
    return { valid: false, error: 'Add a brief factual description (at least 8 characters).' };
  }
  return { valid: true, error: '' };
}

export function validateSosInput({ callerName, type, peopleCount, notes }) {
  if (!String(callerName || '').trim()) {
    return { valid: false, error: 'Please provide your name for rescue responders.' };
  }
  if (!String(type || '').trim()) {
    return { valid: false, error: 'Select an emergency type.' };
  }
  const count = Number(peopleCount);
  if (!Number.isInteger(count) || count < 1 || count > 50) {
    return { valid: false, error: 'Enter a valid number of people (1–50).' };
  }
  if (String(notes || '').trim().length < 5) {
    return { valid: false, error: 'Describe your floor level, landmark, or immediate condition.' };
  }
  return { valid: true, error: '' };
}

export function validateChecklistInput({ text, category }) {
  if (String(text || '').trim().length < 2) {
    return { valid: false, error: 'Enter an item name before adding to your checklist.' };
  }
  if (!String(category || '').trim()) {
    return { valid: false, error: 'Select a checklist category.' };
  }
  return { valid: true, error: '' };
}

/* ==========================================================================
   3. State Management & localStorage Persistence
   ========================================================================== */

export function createDefaultState() {
  return {
    alertLevel: 'warning',
    liteMode: false,
    themeInverted: false,
    volunteerMode: false,
    userSafeCheck: null,
    sosTickets: INITIAL_SOS_TICKETS.map((t) => ({ ...t })),
    reports: INITIAL_REPORTS.map((r) => ({ ...r })),
    upvotedReportIds: [],
    checklist: INITIAL_CHECKLIST.map((item) => ({ ...item })),
  };
}

export function loadState(storage = typeof localStorage !== 'undefined' ? localStorage : null) {
  const defaults = createDefaultState();
  if (!storage) return defaults;
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    return {
      alertLevel: ALERT_LEVELS[parsed.alertLevel] ? parsed.alertLevel : defaults.alertLevel,
      liteMode: Boolean(parsed.liteMode),
      themeInverted: Boolean(parsed.themeInverted),
      volunteerMode: Boolean(parsed.volunteerMode),
      userSafeCheck: parsed.userSafeCheck && parsed.userSafeCheck.isSafe ? parsed.userSafeCheck : null,
      sosTickets: Array.isArray(parsed.sosTickets) ? parsed.sosTickets : defaults.sosTickets,
      reports: Array.isArray(parsed.reports) ? parsed.reports : defaults.reports,
      upvotedReportIds: Array.isArray(parsed.upvotedReportIds) ? parsed.upvotedReportIds : [],
      checklist: Array.isArray(parsed.checklist) ? parsed.checklist : defaults.checklist,
    };
  } catch {
    return defaults;
  }
}

export function saveState(state, storage = typeof localStorage !== 'undefined' ? localStorage : null) {
  if (!storage) return;
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

/* ==========================================================================
   4. Browser UI Controller & Rendering
   ========================================================================== */

function initApp() {
  let state = loadState();
  let currentMapFilter = 'all';
  let selectedFeatureId = 'shelter-govt-school';
  let currentFeedFilter = 'all';
  let currentFeedSearch = '';
  let currentChecklistFilter = 'all';
  let currentTelemetry = {
    coords: FALLBACK_COORDS.label,
    coordsSource: FALLBACK_COORDS.source,
    battery: FALLBACK_BATTERY.label,
    batterySource: FALLBACK_BATTERY.source,
  };

  // DOM References
  const dom = {
    themeToggleBtn: document.getElementById('theme-toggle-btn'),
    themeToggleLabel: document.getElementById('theme-toggle-label'),
    liteModeToggle: document.getElementById('lite-mode-toggle'),
    liteModeLabel: document.getElementById('lite-mode-label'),
    alertBanner: document.getElementById('alert-banner'),
    alertIcon: document.getElementById('alert-icon'),
    alertTierLabel: document.getElementById('alert-tier-label'),
    alertTitle: document.getElementById('alert-title'),
    alertInstructions: document.getElementById('alert-instructions'),
    alertLevelSelect: document.getElementById('alert-level-select'),

    safeCounter: document.getElementById('safe-counter'),
    sosCounter: document.getElementById('sos-counter'),
    priorityDispatchText: document.getElementById('priority-dispatch-text'),
    sosQueueToggleBtn: document.getElementById('sos-queue-toggle-btn'),
    sosTicketsSection: document.getElementById('sos-tickets-section'),
    userSafeSummary: document.getElementById('user-safe-summary'),
    safeCheckToggleBtn: document.getElementById('safe-check-toggle-btn'),
    safeCheckDrawer: document.getElementById('safe-check-drawer'),
    safeCheckForm: document.getElementById('safe-check-form'),
    safeNameInput: document.getElementById('safe-name'),
    safeWardSelect: document.getElementById('safe-ward'),
    safeStatusSelect: document.getElementById('safe-status-select'),
    clearSafeBtn: document.getElementById('clear-safe-btn'),
    cancelSafeBtn: document.getElementById('cancel-safe-btn'),
    safeFormError: document.getElementById('safe-form-error'),

    openSosModalBtn: document.getElementById('open-sos-modal-btn'),
    sosModal: document.getElementById('sos-modal'),
    closeSosModalBtn: document.getElementById('close-sos-modal-btn'),
    cancelSosBtn: document.getElementById('cancel-sos-btn'),
    refreshTelemetryBtn: document.getElementById('refresh-telemetry-btn'),
    sosForm: document.getElementById('sos-form'),
    sosCoordsDisplay: document.getElementById('sos-coords-display'),
    sosCoordsSource: document.getElementById('sos-coords-source'),
    sosBatteryDisplay: document.getElementById('sos-battery-display'),
    sosBatterySource: document.getElementById('sos-battery-source'),
    sosEmergencyType: document.getElementById('sos-emergency-type'),
    sosCallerName: document.getElementById('sos-caller-name'),
    sosPeopleCount: document.getElementById('sos-people-count'),
    sosNotes: document.getElementById('sos-notes'),
    sosFormError: document.getElementById('sos-form-error'),
    sosTicketsList: document.getElementById('sos-tickets-list'),

    mapFilterBtns: document.querySelectorAll('[data-map-filter]'),
    mapPinsLayer: document.getElementById('map-pins-layer'),
    mapHazardZones: document.querySelectorAll('.map-hazard-zone'),
    mapDetailContent: document.getElementById('map-detail-content'),
    mapLocationsList: document.getElementById('map-locations-list'),

    volunteerModeToggle: document.getElementById('volunteer-mode-toggle'),
    volunteerModeNotice: document.getElementById('volunteer-mode-notice'),
    postReportForm: document.getElementById('post-report-form'),
    reportCategory: document.getElementById('report-category'),
    reportLocation: document.getElementById('report-location'),
    reportDescription: document.getElementById('report-description'),
    reportFormError: document.getElementById('report-form-error'),
    feedFilterBtns: document.querySelectorAll('[data-feed-filter]'),
    feedSearch: document.getElementById('feed-search'),
    groundReportsList: document.getElementById('ground-reports-list'),

    readinessPercent: document.getElementById('readiness-percent'),
    readinessProgressbar: document.getElementById('readiness-progressbar'),
    readinessBarFill: document.getElementById('readiness-bar-fill'),
    readinessCountText: document.getElementById('readiness-count-text'),
    readinessStatusText: document.getElementById('readiness-status-text'),
    checklistFilterBtns: document.querySelectorAll('[data-checklist-filter]'),
    checklistGroups: document.getElementById('checklist-groups'),
    addChecklistForm: document.getElementById('add-checklist-form'),
    customItemText: document.getElementById('custom-item-text'),
    customItemCategory: document.getElementById('custom-item-category'),
    checklistFormError: document.getElementById('checklist-form-error'),

    tabContacts: document.getElementById('tab-contacts'),
    tabFirstAid: document.getElementById('tab-first-aid'),
    panelContacts: document.getElementById('panel-contacts'),
    panelFirstAid: document.getElementById('panel-first-aid'),
    contactsGrid: document.getElementById('contacts-grid'),
    firstAidAccordions: document.getElementById('first-aid-accordions'),

    resetDemoBtn: document.getElementById('reset-demo-btn'),
    toastRegion: document.getElementById('toast-region'),
  };

  function persist() {
    saveState(state);
  }

  function showToast(message) {
    const el = document.createElement('div');
    el.className = 'toast-message';
    el.textContent = message;
    dom.toastRegion.appendChild(el);
    window.setTimeout(() => {
      el.remove();
    }, 3000);
  }

  function formatCurrentTime() {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  /* ---- Dark Mode & Low-Bandwidth Mode ---- */
  function renderThemeMode() {
    document.documentElement.classList.toggle('theme-inverted', state.themeInverted);
    document.body.classList.toggle('theme-inverted', state.themeInverted);
    if (dom.liteModeToggle) {
      dom.liteModeToggle.setAttribute('aria-checked', String(state.themeInverted));
    }
    if (dom.liteModeLabel) {
      dom.liteModeLabel.textContent = state.themeInverted ? 'Dark Mode ON' : 'Dark Mode';
    }
  }

  function renderLiteMode() {
    document.body.classList.toggle('lite-mode', state.liteMode);
    if (dom.themeToggleBtn) {
      dom.themeToggleBtn.setAttribute('aria-checked', String(state.liteMode));
    }
    if (dom.themeToggleLabel) {
      dom.themeToggleLabel.textContent = state.liteMode ? 'Low-Bandwidth ON' : 'Low-Bandwidth';
    }
  }

  /* ---- Live Tiered Alert Banner ---- */
  function renderAlertBanner() {
    const tier = ALERT_LEVELS[state.alertLevel] || ALERT_LEVELS.warning;
    dom.alertBanner.className = `alert-banner ${tier.className}`;
    dom.alertBanner.dataset.alertLevel = tier.id;
    dom.alertIcon.innerHTML = tier.iconSvg;
    dom.alertTierLabel.textContent = tier.tierLabel;
    dom.alertTitle.textContent = tier.title;
    dom.alertInstructions.textContent = tier.instructions;
    dom.alertLevelSelect.value = tier.id;
  }

  /* ---- Safe-Check & SOS Bar ---- */
  function renderSafeAndSosSummary() {
    const safeTotal = computeCommunitySafeCount(BASE_SAFE_RESIDENTS, state.userSafeCheck);
    dom.safeCounter.textContent = String(safeTotal);

    const activeTickets = state.sosTickets.filter((t) => !t.resolved);
    dom.sosCounter.textContent = String(activeTickets.length);

    if (dom.priorityDispatchText) {
      if (activeTickets.length > 0) {
        const latest = activeTickets[0];
        dom.priorityDispatchText.textContent = `${latest.id} · ${latest.type} (${latest.callerName}, ${latest.peopleCount} PAX)`;
      } else {
        dom.priorityDispatchText.textContent = 'No Active SOS Tickets';
      }
    }

    if (state.userSafeCheck && state.userSafeCheck.isSafe) {
      dom.safeCheckToggleBtn.textContent = '✓ Marked Safe (Edit)';
      dom.safeCheckToggleBtn.classList.add('is-safe');
      dom.userSafeSummary.hidden = false;
      dom.userSafeSummary.textContent = `Checked in: ${state.userSafeCheck.name} · ${state.userSafeCheck.ward} · ${state.userSafeCheck.status} (${state.userSafeCheck.updatedAt})`;
      dom.clearSafeBtn.hidden = false;
      dom.safeNameInput.value = state.userSafeCheck.name;
      dom.safeWardSelect.value = state.userSafeCheck.ward;
      dom.safeStatusSelect.value = state.userSafeCheck.status;
    } else {
      dom.safeCheckToggleBtn.textContent = '✓ Mark Myself Safe';
      dom.safeCheckToggleBtn.classList.remove('is-safe');
      dom.userSafeSummary.hidden = true;
      dom.userSafeSummary.textContent = '';
      dom.clearSafeBtn.hidden = true;
    }

    renderSosTickets();
  }

  function renderSosTickets() {
    if (state.sosTickets.length === 0) {
      dom.sosTicketsList.innerHTML =
        '<li class="meta-text">No active SOS tickets logged in this browser.</li>';
      return;
    }

    dom.sosTicketsList.innerHTML = state.sosTickets
      .map((ticket) => {
        const statusMarkup = ticket.resolved
          ? '<span class="status-text-green">RESOLVED</span>'
          : '<span class="status-text-red">ACTIVE SOS</span>';
        const actionLabel = ticket.resolved ? 'Reopen' : 'Mark Resolved';

        return `
          <li class="sos-ticket-row ${ticket.resolved ? 'is-resolved' : ''}">
            <div class="sos-ticket-main">
              <div class="sos-ticket-title">
                ${escapeHtml(ticket.id)} · ${escapeHtml(ticket.type)} — ${escapeHtml(ticket.callerName)} (${escapeHtml(ticket.peopleCount)} ${Number(ticket.peopleCount) === 1 ? 'person' : 'people'})
              </div>
              <div class="sos-ticket-meta">
                ${statusMarkup}
                <span aria-hidden="true">·</span>
                <span class="tabular-nums">${escapeHtml(ticket.coords)}</span>
                <span aria-hidden="true">·</span>
                <span class="tabular-nums">Battery ${escapeHtml(ticket.battery)}</span>
                <span aria-hidden="true">·</span>
                <span>${escapeHtml(ticket.timestamp)}</span>
              </div>
              <p class="meta-text">${escapeHtml(ticket.notes)}</p>
            </div>
            <div>
              <button
                type="button"
                class="btn btn-ghost btn-sm"
                data-sos-toggle-id="${escapeHtml(ticket.id)}"
              >
                ${actionLabel}
              </button>
            </div>
          </li>
        `;
      })
      .join('');
  }

  /* ---- SOS Telemetry Capture (Geolocation + Battery API with fallbacks) ---- */
  function captureSosTelemetry() {
    dom.sosCoordsDisplay.textContent = 'Locating GPS...';
    dom.sosCoordsSource.textContent = 'Requesting browser geolocation';
    dom.sosBatteryDisplay.textContent = 'Checking battery...';
    dom.sosBatterySource.textContent = 'Querying device power state';

    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = pos.coords.latitude.toFixed(4);
          const lng = pos.coords.longitude.toFixed(4);
          const latDir = Number(lat) >= 0 ? 'N' : 'S';
          const lngDir = Number(lng) >= 0 ? 'E' : 'W';
          currentTelemetry.coords = `${Math.abs(Number(lat)).toFixed(4)}° ${latDir}, ${Math.abs(Number(lng)).toFixed(4)}° ${lngDir}`;
          currentTelemetry.coordsSource = `Live GPS (±${Math.round(pos.coords.accuracy)}m)`;
          dom.sosCoordsDisplay.textContent = currentTelemetry.coords;
          dom.sosCoordsSource.textContent = currentTelemetry.coordsSource;
        },
        () => {
          currentTelemetry.coords = FALLBACK_COORDS.label;
          currentTelemetry.coordsSource = FALLBACK_COORDS.source;
          dom.sosCoordsDisplay.textContent = currentTelemetry.coords;
          dom.sosCoordsSource.textContent = currentTelemetry.coordsSource;
        },
        { enableHighAccuracy: true, timeout: 4000, maximumAge: 30000 }
      );
    } else {
      currentTelemetry.coords = FALLBACK_COORDS.label;
      currentTelemetry.coordsSource = FALLBACK_COORDS.source;
      dom.sosCoordsDisplay.textContent = currentTelemetry.coords;
      dom.sosCoordsSource.textContent = currentTelemetry.coordsSource;
    }

    if (typeof navigator !== 'undefined' && typeof navigator.getBattery === 'function') {
      navigator
        .getBattery()
        .then((battery) => {
          const pct = Math.round(battery.level * 100);
          currentTelemetry.battery = `${pct}%${battery.charging ? ' (Charging)' : ''}`;
          currentTelemetry.batterySource = 'Live Device Battery API';
          dom.sosBatteryDisplay.textContent = currentTelemetry.battery;
          dom.sosBatterySource.textContent = currentTelemetry.batterySource;
        })
        .catch(() => {
          currentTelemetry.battery = FALLBACK_BATTERY.label;
          currentTelemetry.batterySource = FALLBACK_BATTERY.source;
          dom.sosBatteryDisplay.textContent = currentTelemetry.battery;
          dom.sosBatterySource.textContent = currentTelemetry.batterySource;
        });
    } else {
      currentTelemetry.battery = FALLBACK_BATTERY.label;
      currentTelemetry.batterySource = FALLBACK_BATTERY.source;
      dom.sosBatteryDisplay.textContent = currentTelemetry.battery;
      dom.sosBatterySource.textContent = currentTelemetry.batterySource;
    }
  }

  /* ---- Interactive SVG Map (Paper & Ink Geometric Pins) ---- */
  function getPinGeometry(type) {
    if (type === 'shelter') {
      return {
        ringFill: 'var(--accent-normal)',
        shape: '<rect x="-13" y="-13" width="26" height="26" fill="var(--panel)" stroke="var(--border-ink)" stroke-width="2"></rect>',
        glyph: 'S',
        glyphFill: 'var(--accent-normal)',
        glyphY: '4.5',
      };
    }
    if (type === 'medical') {
      return {
        ringFill: 'var(--accent-info)',
        shape: '<circle r="13" fill="var(--panel)" stroke="var(--border-ink)" stroke-width="2"></circle>',
        glyph: '+',
        glyphFill: 'var(--accent-info)',
        glyphY: '4.5',
      };
    }
    return {
      ringFill: 'var(--accent-emergency)',
      shape: '<polygon points="0,-15 15,13 -15,13" fill="var(--accent-emergency)" stroke="var(--border-ink)" stroke-width="1.8"></polygon>',
      glyph: '!',
      glyphFill: '#FFFFFF',
      glyphY: '8.5',
    };
  }

  function renderMap() {
    const visibleFeatures = filterMapFeatures(MAP_FEATURES, currentMapFilter);
    const visibleIds = new Set(visibleFeatures.map((f) => f.id));

    if (!visibleIds.has(selectedFeatureId) && visibleFeatures.length > 0) {
      selectedFeatureId = visibleFeatures[0].id;
    }

    // Update hazard zone polygon visibility & selected highlight
    dom.mapHazardZones.forEach((zoneEl) => {
      const id = zoneEl.getAttribute('data-feature-id');
      const isVisible = visibleIds.has(id);
      zoneEl.classList.toggle('is-hidden', !isVisible);
      zoneEl.classList.toggle('is-selected', id === selectedFeatureId);
    });

    // Render SVG Pins (Shelters, Medical Camps, Roadblocks)
    const pinFeatures = MAP_FEATURES.filter((f) => f.type !== 'hazard');
    dom.mapPinsLayer.innerHTML = pinFeatures
      .map((feature) => {
        const isVisible = visibleIds.has(feature.id);
        const isSelected = feature.id === selectedFeatureId;
        const geo = getPinGeometry(feature.type);
        const labelWidth = Math.max(96, feature.shortLabel.length * 6.5 + 18);
        let labelX = 18;
        let labelY = -11;
        if (feature.labelPos === 'left') {
          labelX = -labelWidth - 18;
        } else if (feature.labelPos === 'bottom') {
          labelX = -Math.round(labelWidth / 2);
          labelY = 18;
        }
        const textY = labelY + 14.5;

        return `
          <g
            class="map-pin ${isVisible ? '' : 'is-hidden'} ${isSelected ? 'is-selected' : ''}"
            transform="translate(${feature.x}, ${feature.y})"
            data-feature-id="${escapeHtml(feature.id)}"
            role="button"
            tabindex="${isVisible ? '0' : '-1'}"
            aria-label="${escapeHtml(feature.name)} — ${escapeHtml(feature.categoryLabel)}"
            aria-pressed="${isSelected}"
          >
            <circle class="map-pin-ring" r="21" fill="${geo.ringFill}"></circle>
            ${geo.shape}
            <text
              x="0"
              y="${geo.glyphY}"
              text-anchor="middle"
              fill="${geo.glyphFill}"
              font-family="'Space Mono', ui-monospace, monospace"
              font-size="12"
              font-weight="700"
            >${geo.glyph}</text>
            <rect
              class="map-pin-label-bg"
              x="${labelX}"
              y="${labelY}"
              width="${labelWidth}"
              height="22"
            ></rect>
            <text
              class="map-pin-label"
              x="${labelX + 8}"
              y="${textY}"
            >${escapeHtml(feature.shortLabel)}</text>
          </g>
        `;
      })
      .join('');

    renderMapDetailPanel();
    renderMapQuickList(visibleFeatures);
  }

  function renderMapDetailPanel() {
    const feature = MAP_FEATURES.find((f) => f.id === selectedFeatureId) || MAP_FEATURES[0];
    if (!feature) return;

    let capacityMarkup = '';
    if (typeof feature.occupied === 'number' && typeof feature.capacity === 'number') {
      const pct = Math.min(100, Math.round((feature.occupied / feature.capacity) * 100));
      const barClass = pct >= 90 ? 'is-critical' : pct >= 70 ? 'is-high' : '';
      capacityMarkup = `
        <div class="capacity-block">
          <div class="capacity-header">
            <span class="meta-text">Current Occupancy</span>
            <strong class="tabular-nums">${feature.occupied} / ${feature.capacity} ${escapeHtml(feature.capacityUnit)} (${pct}%)</strong>
          </div>
          <div class="capacity-track">
            <div class="capacity-fill ${barClass}" style="width: ${pct}%"></div>
          </div>
        </div>
      `;
    }

    const suppliesHeading =
      feature.type === 'roadblock' || feature.type === 'hazard'
        ? 'Advisory & Detour Notes'
        : 'Available Supplies & Facilities';

    dom.mapDetailContent.innerHTML = `
      <div class="detail-kicker">
        <span class="${escapeHtml(feature.statusClass)}">${escapeHtml(feature.categoryLabel)}</span>
        <span aria-hidden="true">·</span>
        <span>${escapeHtml(feature.status)}</span>
      </div>
      <h3 class="detail-title">${escapeHtml(feature.name)}</h3>
      <p class="detail-description">${escapeHtml(feature.description)}</p>
      ${capacityMarkup}
      <div class="detail-facts">
        <div>
          <span class="fact-label">Distance / Route</span>
          <span class="fact-value">${escapeHtml(feature.distance)}</span>
        </div>
        <div>
          <span class="fact-label">Grid Coordinates</span>
          <span class="fact-value tabular-nums">${escapeHtml(feature.coords)}</span>
        </div>
      </div>
      <div>
        <div class="supplies-heading">${suppliesHeading}</div>
        <ul class="supplies-list">
          ${feature.supplies.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
        </ul>
      </div>
      <div class="detail-actions">
        <button
          type="button"
          class="btn btn-primary btn-sm"
          data-copy-coords="${escapeHtml(feature.coords)}"
        >
          Copy Coordinates
        </button>
      </div>
    `;
  }

  function renderMapQuickList(visibleFeatures) {
    dom.mapLocationsList.innerHTML = visibleFeatures
      .map((feature) => {
        const isSelected = feature.id === selectedFeatureId;
        const subText =
          typeof feature.occupied === 'number'
            ? `${feature.occupied}/${feature.capacity} ${feature.shortUnit || 'beds'}`
            : feature.categoryLabel;
        return `
          <li>
            <button
              type="button"
              class="map-loc-btn ${isSelected ? 'is-selected' : ''}"
              data-select-feature="${escapeHtml(feature.id)}"
              aria-current="${isSelected ? 'true' : 'false'}"
            >
              <span class="map-loc-name">${escapeHtml(feature.name)}</span>
              <span class="map-loc-sub tabular-nums">${escapeHtml(subText)}</span>
            </button>
          </li>
        `;
      })
      .join('');
  }

  /* ---- Crowdsourced Ground-Truth Feed ---- */
  function getCategoryColorClass(category) {
    if (category === 'Hazard') return 'status-text-red';
    if (category === 'Road Status') return 'status-text-orange';
    if (category === 'Shelter & Aid') return 'status-text-green';
    return 'status-text-yellow';
  }

  function renderFeed() {
    dom.volunteerModeToggle.setAttribute('aria-checked', String(state.volunteerMode));
    dom.volunteerModeNotice.hidden = !state.volunteerMode;

    const filtered = filterReports(state.reports, currentFeedFilter, currentFeedSearch);
    const upvotedSet = new Set(state.upvotedReportIds);

    if (filtered.length === 0) {
      dom.groundReportsList.innerHTML =
        '<li class="empty-state">No ground reports match your current filter. Post a local update above to alert neighbors.</li>';
      return;
    }

    dom.groundReportsList.innerHTML = filtered
      .map((report) => {
        const hasUpvoted = upvotedSet.has(report.id);
        const officialBadge = report.official
          ? '<span class="official-mark">OFFICIAL VERIFIED</span>'
          : '';
        const modControls = state.volunteerMode
          ? `
            <button
              type="button"
              class="btn btn-ghost btn-sm"
              data-official-id="${escapeHtml(report.id)}"
            >
              ${report.official ? 'Remove Official' : 'Mark Official'}
            </button>
            <button
              type="button"
              class="btn btn-danger-outline btn-sm"
              data-delete-report-id="${escapeHtml(report.id)}"
            >
              Delete Rumor
            </button>
          `
          : '';

        return `
          <li class="report-item">
            <div class="report-item-top">
              <div class="report-meta">
                <span class="report-category-text ${getCategoryColorClass(report.category)}">${escapeHtml(report.category)}</span>
                <span aria-hidden="true">·</span>
                <span>${escapeHtml(report.location)}</span>
                <span aria-hidden="true">·</span>
                <span>${escapeHtml(report.timestamp)}</span>
              </div>
              ${officialBadge}
            </div>

            <p class="report-body">${escapeHtml(report.description)}</p>

            <div class="report-actions">
              <div class="report-actions-left">
                <button
                  type="button"
                  class="verify-btn ${hasUpvoted ? 'is-verified' : ''}"
                  data-upvote-id="${escapeHtml(report.id)}"
                  aria-pressed="${hasUpvoted}"
                >
                  <span>${hasUpvoted ? 'Verified' : 'Verify Report'}</span>
                  <span class="tabular-nums">(${report.upvotes})</span>
                </button>
                <span class="meta-text">by ${escapeHtml(report.author)}</span>
              </div>
              <div class="report-actions-right">
                ${modControls}
              </div>
            </div>
          </li>
        `;
      })
      .join('');
  }

  /* ---- Preparedness Checklist ---- */
  function renderChecklist() {
    const { completed, total, percent } = calculateReadiness(state.checklist);
    dom.readinessPercent.textContent = `${percent}%`;
    dom.readinessProgressbar.setAttribute('aria-valuenow', String(percent));
    dom.readinessBarFill.style.width = `${percent}%`;
    dom.readinessCountText.textContent = `${completed} of ${total} items ready`;

    if (percent === 100 && total > 0) {
      dom.readinessStatusText.textContent = 'Household fully prepared';
    } else if (percent >= 70) {
      dom.readinessStatusText.textContent = 'Nearly ready for evacuation';
    } else if (percent >= 40) {
      dom.readinessStatusText.textContent = 'Good progress — keep packing';
    } else {
      dom.readinessStatusText.textContent = 'Prioritize water, docs & lighting';
    }

    const categories = ['Emergency Kit', 'Important Documents', 'Home Safety'];
    const visibleCategories =
      currentChecklistFilter === 'all' ? categories : [currentChecklistFilter];

    dom.checklistGroups.innerHTML = visibleCategories
      .map((cat) => {
        const items = state.checklist.filter((item) => item.category === cat);
        const catStats = calculateReadiness(items);

        const listMarkup =
          items.length === 0
            ? '<p class="meta-text">No items in this category yet.</p>'
            : `<ul class="checklist-ul">
                ${items
                  .map(
                    (item) => `
                  <li class="checklist-item ${item.checked ? 'is-checked' : ''}">
                    <label class="checklist-label">
                      <input
                        type="checkbox"
                        data-check-id="${escapeHtml(item.id)}"
                        ${item.checked ? 'checked' : ''}
                      />
                      <span class="checklist-text">${escapeHtml(item.text)}</span>
                    </label>
                    ${
                      item.custom
                        ? `<button
                            type="button"
                            class="item-delete-btn"
                            data-delete-item-id="${escapeHtml(item.id)}"
                            aria-label="Remove '${escapeHtml(item.text)}'"
                          >&#10005;</button>`
                        : ''
                    }
                  </li>
                `
                  )
                  .join('')}
              </ul>`;

        return `
          <div class="checklist-group">
            <div class="checklist-group-title">
              <span>${escapeHtml(cat)}</span>
              <span class="tabular-nums">${catStats.completed}/${catStats.total}</span>
            </div>
            ${listMarkup}
          </div>
        `;
      })
      .join('');
  }

  /* ---- Offline-Ready Emergency Directory & First-Aid Guide ---- */
  function renderDirectory() {
    dom.contactsGrid.innerHTML = EMERGENCY_CONTACTS.map(
      (contact) => `
      <div class="contact-row">
        <div>
          <h3 class="contact-agency">${escapeHtml(contact.agency)}</h3>
          <p class="contact-role">${escapeHtml(contact.role)}</p>
          <div class="contact-number tabular-nums">${escapeHtml(contact.number)}</div>
          <span class="meta-text">${escapeHtml(contact.availability)}</span>
        </div>
        <div class="contact-actions">
          <a href="tel:${escapeHtml(contact.number)}" class="btn btn-safe btn-sm">Call ${escapeHtml(contact.number)}</a>
          <button
            type="button"
            class="btn btn-ghost btn-sm"
            data-copy-number="${escapeHtml(contact.number)}"
            data-copy-label="${escapeHtml(contact.agency)}"
          >
            Copy
          </button>
        </div>
      </div>
    `
    ).join('');

    dom.firstAidAccordions.innerHTML = FIRST_AID_GUIDES.map(
      (guide, idx) => `
      <div class="accordion-item">
        <button
          type="button"
          class="accordion-trigger"
          aria-expanded="${idx === 0 ? 'true' : 'false'}"
          aria-controls="body-${escapeHtml(guide.id)}"
        >
          <span class="accordion-title-group">
            <span class="accordion-title">${escapeHtml(guide.title)}</span>
            <span class="accordion-summary">${escapeHtml(guide.summary)}</span>
          </span>
          <span class="accordion-chevron" aria-hidden="true">+</span>
        </button>
        <div id="body-${escapeHtml(guide.id)}" class="accordion-body" ${idx === 0 ? '' : 'hidden'}>
          <div class="protocol-columns">
            <div>
              <h4 class="protocol-heading status-text-green">Immediate Actions (Do)</h4>
              <ol class="protocol-list">
                ${guide.doSteps
                  .map(
                    (step, i) => `
                  <li>
                    <span class="step-num">${String(i + 1).padStart(2, '0')}</span>
                    <span>${escapeHtml(step)}</span>
                  </li>
                `
                  )
                  .join('')}
              </ol>
            </div>
            <div>
              <h4 class="protocol-heading status-text-red">Critical Warnings (Do Not)</h4>
              <ul class="protocol-list">
                ${guide.avoidSteps
                  .map(
                    (step) => `
                  <li>
                    <span class="avoid-mark">✕</span>
                    <span>${escapeHtml(step)}</span>
                  </li>
                `
                  )
                  .join('')}
              </ul>
            </div>
          </div>
        </div>
      </div>
    `
    ).join('');
  }

  /* ---- Clipboard Utility with Fallback ---- */
  function copyTextToClipboard(text, successMessage, buttonEl) {
    const onCopied = () => {
      showToast(successMessage);
      if (buttonEl) {
        const original = buttonEl.textContent;
        buttonEl.textContent = 'Copied';
        window.setTimeout(() => {
          buttonEl.textContent = original;
        }, 1600);
      }
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).then(onCopied).catch(() => {
        fallbackCopy(text);
        onCopied();
      });
    } else {
      fallbackCopy(text);
      onCopied();
    }
  }

  function fallbackCopy(text) {
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand('copy');
    } catch {
      // Ignore copy fallback error
    }
    temp.remove();
  }

  /* ==========================================================================
     5. Event Listeners
     ========================================================================== */

  // Low-Bandwidth Mode Toggle
  if (dom.themeToggleBtn) {
    dom.themeToggleBtn.addEventListener('click', () => {
      state.liteMode = !state.liteMode;
      persist();
      renderLiteMode();
      showToast(state.liteMode ? 'Low-Bandwidth mode enabled' : 'Standard visual detail restored');
    });
  }

  // Priority Dispatch Queue Toggle
  if (dom.sosQueueToggleBtn && dom.sosTicketsSection) {
    dom.sosQueueToggleBtn.addEventListener('click', () => {
      const nextHidden = !dom.sosTicketsSection.hidden;
      dom.sosTicketsSection.hidden = nextHidden;
      dom.sosQueueToggleBtn.setAttribute('aria-expanded', String(!nextHidden));
    });
  }

  // Dark Mode Toggle (#lite-mode-toggle)
  dom.liteModeToggle.addEventListener('click', () => {
    state.themeInverted = !state.themeInverted;
    persist();
    renderThemeMode();
    showToast(state.themeInverted ? 'Dark Mode enabled' : 'Light Paper Mode enabled');
  });

  // Alert Level Simulator
  dom.alertLevelSelect.addEventListener('change', (e) => {
    const nextLevel = e.target.value;
    if (ALERT_LEVELS[nextLevel]) {
      state.alertLevel = nextLevel;
      persist();
      renderAlertBanner();
      showToast(`Alert level switched to ${ALERT_LEVELS[nextLevel].tierLabel}`);
    }
  });

  // Safe-Check Drawer Toggle
  function setSafeDrawerOpen(isOpen) {
    dom.safeCheckDrawer.hidden = !isOpen;
    dom.safeCheckToggleBtn.setAttribute('aria-expanded', String(isOpen));
    dom.safeFormError.hidden = true;
    if (isOpen) {
      dom.safeNameInput.focus();
    }
  }

  dom.safeCheckToggleBtn.addEventListener('click', () => {
    setSafeDrawerOpen(dom.safeCheckDrawer.hidden);
  });

  dom.cancelSafeBtn.addEventListener('click', () => {
    setSafeDrawerOpen(false);
  });

  dom.clearSafeBtn.addEventListener('click', () => {
    state.userSafeCheck = null;
    persist();
    dom.safeCheckForm.reset();
    setSafeDrawerOpen(false);
    renderSafeAndSosSummary();
    showToast('Safe-check status cleared');
  });

  dom.safeCheckForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const payload = {
      name: dom.safeNameInput.value.trim(),
      ward: dom.safeWardSelect.value,
      status: dom.safeStatusSelect.value,
    };
    const check = validateSafeCheckInput(payload);
    if (!check.valid) {
      dom.safeFormError.textContent = check.error;
      dom.safeFormError.hidden = false;
      return;
    }

    dom.safeFormError.hidden = true;
    state.userSafeCheck = {
      ...payload,
      isSafe: true,
      updatedAt: formatCurrentTime(),
    };
    persist();
    setSafeDrawerOpen(false);
    renderSafeAndSosSummary();
    showToast(`${payload.name} marked safe (${payload.status})`);
  });

  // SOS Modal
  function openSosModal() {
    dom.sosFormError.hidden = true;
    if (state.userSafeCheck && !dom.sosCallerName.value) {
      dom.sosCallerName.value = state.userSafeCheck.name;
    }
    captureSosTelemetry();
    if (typeof dom.sosModal.showModal === 'function') {
      dom.sosModal.showModal();
    } else {
      dom.sosModal.setAttribute('open', '');
    }
  }

  function closeSosModal() {
    if (typeof dom.sosModal.close === 'function') {
      dom.sosModal.close();
    } else {
      dom.sosModal.removeAttribute('open');
    }
  }

  dom.openSosModalBtn.addEventListener('click', openSosModal);
  dom.closeSosModalBtn.addEventListener('click', closeSosModal);
  dom.cancelSosBtn.addEventListener('click', closeSosModal);
  dom.refreshTelemetryBtn.addEventListener('click', captureSosTelemetry);

  dom.sosModal.addEventListener('click', (e) => {
    if (e.target === dom.sosModal) {
      closeSosModal();
    }
  });

  dom.sosForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const payload = {
      callerName: dom.sosCallerName.value.trim(),
      type: dom.sosEmergencyType.value,
      peopleCount: Number(dom.sosPeopleCount.value),
      notes: dom.sosNotes.value.trim(),
    };
    const check = validateSosInput(payload);
    if (!check.valid) {
      dom.sosFormError.textContent = check.error;
      dom.sosFormError.hidden = false;
      return;
    }

    const ticketId = `SOS-${Math.floor(1410 + Math.random() * 880)}`;
    const newTicket = {
      id: ticketId,
      callerName: payload.callerName,
      type: payload.type,
      peopleCount: payload.peopleCount,
      coords: currentTelemetry.coords,
      battery: currentTelemetry.battery,
      notes: payload.notes,
      timestamp: `Just now (${formatCurrentTime()})`,
      resolved: false,
    };

    state.sosTickets = [newTicket, ...state.sosTickets];
    persist();
    dom.sosForm.reset();
    dom.sosPeopleCount.value = '1';
    closeSosModal();
    if (dom.sosTicketsSection) {
      dom.sosTicketsSection.hidden = false;
    }
    if (dom.sosQueueToggleBtn) {
      dom.sosQueueToggleBtn.setAttribute('aria-expanded', 'true');
    }
    renderSafeAndSosSummary();
    showToast(`Active SOS ticket ${ticketId} logged`);
  });

  // SOS Ticket Resolve Toggle
  dom.sosTicketsList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-sos-toggle-id]');
    if (!btn) return;
    const ticketId = btn.getAttribute('data-sos-toggle-id');
    state.sosTickets = state.sosTickets.map((t) =>
      t.id === ticketId ? { ...t, resolved: !t.resolved } : t
    );
    persist();
    renderSafeAndSosSummary();
  });

  // Map Filtering
  dom.mapFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentMapFilter = btn.getAttribute('data-map-filter') || 'all';
      dom.mapFilterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderMap();
    });
  });

  // Map Pin & Hazard Zone Selection (Mouse + Keyboard)
  function handleFeatureSelection(featureId) {
    if (!featureId) return;
    selectedFeatureId = featureId;
    renderMap();
  }

  dom.mapPinsLayer.addEventListener('click', (e) => {
    const pin = e.target.closest('[data-feature-id]');
    if (pin) handleFeatureSelection(pin.getAttribute('data-feature-id'));
  });

  dom.mapPinsLayer.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const pin = e.target.closest('[data-feature-id]');
    if (pin) {
      e.preventDefault();
      handleFeatureSelection(pin.getAttribute('data-feature-id'));
    }
  });

  dom.mapHazardZones.forEach((zone) => {
    zone.addEventListener('click', () => {
      handleFeatureSelection(zone.getAttribute('data-feature-id'));
    });
    zone.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleFeatureSelection(zone.getAttribute('data-feature-id'));
      }
    });
  });

  dom.mapLocationsList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-select-feature]');
    if (btn) handleFeatureSelection(btn.getAttribute('data-select-feature'));
  });

  dom.mapDetailContent.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-copy-coords]');
    if (!btn) return;
    const coords = btn.getAttribute('data-copy-coords');
    copyTextToClipboard(coords, `Copied coordinates: ${coords}`, btn);
  });

  // Volunteer / Admin Mode Toggle
  dom.volunteerModeToggle.addEventListener('click', () => {
    state.volunteerMode = !state.volunteerMode;
    persist();
    renderFeed();
    showToast(
      state.volunteerMode
        ? 'Volunteer / Admin moderation tools enabled'
        : 'Volunteer / Admin mode disabled'
    );
  });

  // Post Ground Update Form
  dom.postReportForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const payload = {
      category: dom.reportCategory.value,
      location: dom.reportLocation.value.trim(),
      description: dom.reportDescription.value.trim(),
    };
    const check = validateReportInput(payload);
    if (!check.valid) {
      dom.reportFormError.textContent = check.error;
      dom.reportFormError.hidden = false;
      return;
    }

    dom.reportFormError.hidden = true;
    const authorName =
      state.userSafeCheck && state.userSafeCheck.name
        ? state.userSafeCheck.name
        : state.volunteerMode
          ? 'Ward 14 Volunteer'
          : 'Local Resident';

    const newReport = {
      id: `rep-${Date.now()}`,
      category: payload.category,
      location: payload.location,
      description: payload.description,
      author: authorName,
      timestamp: `Just now (${formatCurrentTime()})`,
      upvotes: 1,
      official: state.volunteerMode,
    };

    state.reports = [newReport, ...state.reports];
    state.upvotedReportIds = [...state.upvotedReportIds, newReport.id];
    persist();
    dom.postReportForm.reset();
    renderFeed();
    showToast('Ground update posted to community feed');
  });

  // Feed Category Filter & Search
  dom.feedFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentFeedFilter = btn.getAttribute('data-feed-filter') || 'all';
      dom.feedFilterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderFeed();
    });
  });

  dom.feedSearch.addEventListener('input', (e) => {
    currentFeedSearch = e.target.value;
    renderFeed();
  });

  // Feed Item Actions (Upvote, Mark Official, Delete Rumor)
  dom.groundReportsList.addEventListener('click', (e) => {
    const upvoteBtn = e.target.closest('[data-upvote-id]');
    if (upvoteBtn) {
      const id = upvoteBtn.getAttribute('data-upvote-id');
      const result = toggleReportUpvote(state.reports, id, state.upvotedReportIds);
      state.reports = result.reports;
      state.upvotedReportIds = result.upvotedReportIds;
      persist();
      renderFeed();
      return;
    }

    const officialBtn = e.target.closest('[data-official-id]');
    if (officialBtn) {
      const id = officialBtn.getAttribute('data-official-id');
      state.reports = toggleReportOfficial(state.reports, id);
      persist();
      renderFeed();
      showToast('Updated official verification status');
      return;
    }

    const deleteBtn = e.target.closest('[data-delete-report-id]');
    if (deleteBtn) {
      const id = deleteBtn.getAttribute('data-delete-report-id');
      state.reports = removeReportById(state.reports, id);
      state.upvotedReportIds = state.upvotedReportIds.filter((uid) => uid !== id);
      persist();
      renderFeed();
      showToast('Report removed from feed');
    }
  });

  // Checklist Filter Tabs
  dom.checklistFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentChecklistFilter = btn.getAttribute('data-checklist-filter') || 'all';
      dom.checklistFilterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderChecklist();
    });
  });

  // Checklist Toggle & Delete
  dom.checklistGroups.addEventListener('change', (e) => {
    const checkbox = e.target.closest('[data-check-id]');
    if (!checkbox) return;
    const id = checkbox.getAttribute('data-check-id');
    state.checklist = state.checklist.map((item) =>
      item.id === id ? { ...item, checked: checkbox.checked } : item
    );
    persist();
    renderChecklist();
  });

  dom.checklistGroups.addEventListener('click', (e) => {
    const delBtn = e.target.closest('[data-delete-item-id]');
    if (!delBtn) return;
    const id = delBtn.getAttribute('data-delete-item-id');
    state.checklist = state.checklist.filter((item) => item.id !== id);
    persist();
    renderChecklist();
    showToast('Custom item removed');
  });

  // Add Custom Household Checklist Item
  dom.addChecklistForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const payload = {
      text: dom.customItemText.value.trim(),
      category: dom.customItemCategory.value,
    };
    const check = validateChecklistInput(payload);
    if (!check.valid) {
      dom.checklistFormError.textContent = check.error;
      dom.checklistFormError.hidden = false;
      return;
    }

    dom.checklistFormError.hidden = true;
    state.checklist = [
      ...state.checklist,
      {
        id: `chk-custom-${Date.now()}`,
        category: payload.category,
        text: payload.text,
        checked: false,
        custom: true,
      },
    ];
    persist();
    dom.customItemText.value = '';
    renderChecklist();
    showToast(`Added to ${payload.category}`);
  });

  // Directory Tabs
  function activateDirectoryTab(tabName) {
    const isContacts = tabName === 'contacts';
    dom.tabContacts.classList.toggle('is-active', isContacts);
    dom.tabContacts.setAttribute('aria-selected', String(isContacts));
    dom.panelContacts.hidden = !isContacts;

    dom.tabFirstAid.classList.toggle('is-active', !isContacts);
    dom.tabFirstAid.setAttribute('aria-selected', String(!isContacts));
    dom.panelFirstAid.hidden = isContacts;
  }

  dom.tabContacts.addEventListener('click', () => activateDirectoryTab('contacts'));
  dom.tabFirstAid.addEventListener('click', () => activateDirectoryTab('first-aid'));

  // Directory Copy Number
  dom.contactsGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-copy-number]');
    if (!btn) return;
    const num = btn.getAttribute('data-copy-number');
    const agency = btn.getAttribute('data-copy-label');
    copyTextToClipboard(num, `Copied ${agency} number (${num})`, btn);
  });

  // First-Aid Accordions
  dom.firstAidAccordions.addEventListener('click', (e) => {
    const trigger = e.target.closest('.accordion-trigger');
    if (!trigger) return;
    const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
    const bodyId = trigger.getAttribute('aria-controls');
    const bodyEl = document.getElementById(bodyId);
    trigger.setAttribute('aria-expanded', String(!isExpanded));
    if (bodyEl) {
      bodyEl.hidden = isExpanded;
    }
  });

  // Reset Demo Data
  dom.resetDemoBtn.addEventListener('click', () => {
    state = createDefaultState();
    persist();
    currentMapFilter = 'all';
    selectedFeatureId = 'shelter-govt-school';
    currentFeedFilter = 'all';
    currentFeedSearch = '';
    dom.feedSearch.value = '';
    currentChecklistFilter = 'all';
    renderAll();
    showToast('Demo data restored');
  });

  function renderAll() {
    renderThemeMode();
    renderLiteMode();
    renderAlertBanner();
    renderSafeAndSosSummary();
    renderMap();
    renderFeed();
    renderChecklist();
    renderDirectory();
  }

  renderAll();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
}
