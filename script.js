/* ==========================================================================
   CivicShield — Ward 14 Emergency Information System
   Pure Vanilla ES6+ JavaScript | Role-Separated Citizen & Management Views
   localStorage Persistence | Zero External Dependencies
   ========================================================================== */

export const STORAGE_KEY = 'civicshield_ward14_state_v2';
export const BASE_SAFE_RESIDENTS = 418;
export const FALLBACK_COORDS = {
  lat: 12.9716,
  lng: 77.5946,
  label: '12.9716° N, 77.5946° E',
  source: 'Ward 14 fallback (GPS unavailable)',
};
export const FALLBACK_BATTERY = {
  percent: 74,
  label: '74% (Est.)',
  source: 'Battery API unavailable',
};

export const SOS_STATUSES = ['Pending', 'Dispatched', 'Resolved'];

/* ==========================================================================
   1. Static Domain Reference Data & Seed Datasets
   ========================================================================== */

export const ALERT_LEVELS = {
  normal: {
    id: 'normal',
    tierLabel: 'Green normal',
    title: 'All clear and routine monitoring — Ward 14',
    instructions:
      'River level is nominal at 2.1m and all relief roads are open. Review your household go-bag and keep emergency contacts up to date.',
    className: 'alert-normal',
    statusTextClass: 'status-normal',
    iconSvg:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>',
  },
  watch: {
    id: 'watch',
    tierLabel: 'Yellow watch',
    title: 'Heavy monsoon inflow watch — Ward 14',
    instructions:
      'Forecast indicates 65mm rainfall in the next 6 hours. Charge power banks, clear roof drains, and monitor official updates.',
    className: 'alert-watch',
    statusTextClass: 'status-watch',
    iconSvg:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
  },
  warning: {
    id: 'warning',
    tierLabel: 'Orange warning',
    title: 'Heavy rainfall and flood warning — Ward 14',
    instructions:
      'River level at 4.8m and rising. Move valuables upstairs, avoid Old Mill Bridge, and prepare go-bags for possible evacuation.',
    className: 'alert-warning',
    statusTextClass: 'status-warning',
    iconSvg:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  },
  emergency: {
    id: 'emergency',
    tierLabel: 'Red emergency',
    title: 'Immediate flash flood evacuation order — Ward 14',
    instructions:
      'Evacuate Lowland East Basin and Mill Creek Flats immediately via Highland Bypass. Proceed to Govt High School or Highland Community Hall.',
    className: 'alert-emergency',
    statusTextClass: 'status-emergency',
    iconSvg:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
  },
};

export const MAP_FEATURES = [
  {
    id: 'shelter-govt-school',
    name: 'Govt High School Relief Center',
    shortLabel: 'Govt School Shelter',
    type: 'shelter',
    filterGroup: 'shelters',
    categoryLabel: 'Relief shelter',
    status: 'Open · Accepting families',
    statusClass: 'status-normal',
    x: 245,
    y: 95,
    labelPos: 'right',
    occupied: 145,
    capacity: 200,
    capacityUnit: 'beds occupied',
    distance: '450 m (6 min walk)',
    coords: '12.9748° N, 77.5912° E',
    description:
      'Elevated two-story concrete school block along Highland Bypass with backup diesel generator and family dormitories.',
    supplies: [
      'Drinking water tanker (12,000L)',
      'Dry rations and hot meal kitchen',
      'Baby formula and sanitary kits',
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
    categoryLabel: 'Relief shelter',
    status: 'Open · High availability',
    statusClass: 'status-normal',
    x: 92,
    y: 78,
    labelPos: 'bottom',
    occupied: 68,
    capacity: 150,
    capacityUnit: 'beds occupied',
    distance: '1.1 km (14 min walk)',
    coords: '12.9771° N, 77.5864° E',
    description:
      'Primary high-ground municipal auditorium (+18m elevation). Wheelchair ramp access and sheltered pet annex available.',
    supplies: [
      'Folding cots and wool blankets',
      'Hot meal service (07:00, 13:00, 19:00)',
      'Backup generator and clean restrooms',
      'Pet-friendly covered annex',
    ],
  },
  {
    id: 'shelter-st-jude',
    name: 'St. Jude Parish Shelter',
    shortLabel: 'St. Jude Shelter',
    type: 'shelter',
    filterGroup: 'shelters',
    categoryLabel: 'Relief shelter',
    status: 'Nearly full',
    statusClass: 'status-warning',
    x: 562,
    y: 86,
    labelPos: 'right',
    occupied: 112,
    capacity: 120,
    capacityUnit: 'beds occupied',
    distance: '820 m (11 min walk)',
    coords: '12.9752° N, 77.6015° E',
    description:
      'Community parish hall prioritizing seniors, pregnant women, and residents with mobility needs from East Sector.',
    supplies: [
      'Drinking water cans and ORS packs',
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
    categoryLabel: 'Medical camp',
    status: '24/7 active · 2 ambulances',
    statusClass: 'status-info',
    x: 356,
    y: 142,
    labelPos: 'right',
    occupied: 18,
    capacity: 30,
    capacityUnit: 'treatment cots',
    distance: '600 m (8 min walk)',
    coords: '12.9739° N, 77.5958° E',
    description:
      'District Health medical tent stationed along Highland Bypass with trauma care, cold-chain insulin, and anti-venom.',
    supplies: [
      'Trauma dressings and tetanus shots',
      'IV fluids and oral rehydration salts',
      'Cold-chain insulin and asthma nebulizers',
      'Polyvalent anti-venom stock',
    ],
  },
  {
    id: 'medical-north-market',
    name: 'North Market Mobile Clinic',
    shortLabel: 'Mobile Clinic',
    type: 'medical',
    filterGroup: 'shelters',
    categoryLabel: 'Medical camp',
    status: 'Active · Walk-in care',
    statusClass: 'status-info',
    x: 174,
    y: 198,
    labelPos: 'right',
    occupied: 9,
    capacity: 20,
    capacityUnit: 'treatment cots',
    distance: '950 m (12 min walk)',
    coords: '12.9704° N, 77.5891° E',
    description:
      'Mobile Red Cross medical van providing wound cleaning, blood pressure monitoring, and emergency prescription refills.',
    supplies: [
      'Antiseptic wound care kits',
      'Blood pressure and glucose monitoring',
      'Essential chronic medication refills',
    ],
  },
  {
    id: 'roadblock-old-mill',
    name: 'Old Mill Bridge Crossing',
    shortLabel: 'Old Mill Bridge',
    type: 'roadblock',
    filterGroup: 'roadblocks',
    categoryLabel: 'Blocked road',
    status: 'Impassable · Submerged 1.1m',
    statusClass: 'status-emergency',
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
      'No vehicle or foot crossing permitted',
      'Rescue boat stationed at North Pier',
    ],
  },
  {
    id: 'roadblock-east-underpass',
    name: 'East Underpass & Railway Cut',
    shortLabel: 'East Underpass',
    type: 'roadblock',
    filterGroup: 'roadblocks',
    categoryLabel: 'Blocked road',
    status: 'Closed · Downed power line',
    statusClass: 'status-emergency',
    x: 655,
    y: 215,
    labelPos: 'right',
    occupied: null,
    capacity: null,
    distance: '1.3 km from Ward Center',
    coords: '12.9695° N, 77.6048° E',
    description:
      'Large banyan limb brought down a feeder cable into standing water. Keep at least 15 meters away until isolated.',
    supplies: [
      'Utility crew dispatched (ETA 35 min)',
      'Detour: Route north to Riverbank Rd and Highland Bypass',
    ],
  },
  {
    id: 'hazard-east-basin',
    name: 'Lowland East Basin',
    shortLabel: 'Lowland East Basin',
    type: 'hazard',
    filterGroup: 'hazards',
    categoryLabel: 'Flood-prone zone',
    status: 'High risk · 1.4m projected surge',
    statusClass: 'status-emergency',
    x: 625,
    y: 320,
    occupied: null,
    capacity: null,
    distance: 'Evacuate north to St. Jude or Govt School',
    coords: '12.9652° N, 77.6031° E',
    description:
      'Lowest drainage pocket in Ward 14. Storm drains are backflowing; ground-floor units face rapid inundation if rain persists.',
    supplies: [
      'Switch off main electrical breaker before leaving',
      'Avoid walking in moving water above ankles',
      'Volunteer transport staging at Riverbank Rd',
    ],
  },
  {
    id: 'hazard-mill-creek',
    name: 'Mill Creek Flats',
    shortLabel: 'Mill Creek Flats',
    type: 'hazard',
    filterGroup: 'hazards',
    categoryLabel: 'Flood-prone zone',
    status: 'Moderate risk · 0.6m waterlogging',
    statusClass: 'status-warning',
    x: 270,
    y: 345,
    occupied: null,
    capacity: null,
    distance: 'Evacuate north via Station Road',
    coords: '12.9648° N, 77.5920° E',
    description:
      'Creek overflow pooling along basement lanes and low cul-de-sacs. Two-wheelers and small sedans should not enter.',
    supplies: [
      'Move vehicles to Station Road elevated shoulder',
      'Watch for submerged manholes and displaced wildlife',
    ],
  },
];

export const INITIAL_REPORTS = [
  {
    id: 'rep-101',
    category: 'Road Status',
    location: 'Old Mill Bridge',
    description:
      'Main Bridge submerged with fast current. Barricades are up—avoid this route and use Highland Bypass.',
    author: 'Ramesh K. (Ward Volunteer)',
    timestamp: '14:08',
    upvotes: 24,
    official: true,
  },
  {
    id: 'rep-102',
    category: 'Shelter & Aid',
    location: 'Govt High School Relief Center',
    description:
      'Drinking water tanker (12,000L) arrived at Govt School Shelter. Hot meals and phone charging banks are open in Block B.',
    author: 'Meena Sundaram',
    timestamp: '14:01',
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
    timestamp: '13:52',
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
    timestamp: '13:39',
    upvotes: 12,
    official: true,
  },
  {
    id: 'rep-105',
    category: 'Hazard',
    location: 'Mill Creek Flats — Lane 3',
    description:
      'Unconfirmed message circulating that upstream dam gates opened fully—requesting confirmation on water release schedule.',
    author: 'Anonymous Resident',
    timestamp: '13:28',
    upvotes: 3,
    official: false,
  },
];

export const INITIAL_CHECKLIST = [
  { id: 'chk-1', category: 'Emergency Kit', text: 'Drinking water (3 liters per person per day for 3 days)', checked: true, custom: false },
  { id: 'chk-2', category: 'Emergency Kit', text: 'Non-perishable dry food and manual can opener', checked: true, custom: false },
  { id: 'chk-3', category: 'Emergency Kit', text: 'LED flashlight, spare batteries, and charged power bank', checked: true, custom: false },
  { id: 'chk-4', category: 'Emergency Kit', text: 'First-aid kit, antiseptics, and 7-day prescription medicines', checked: false, custom: false },
  { id: 'chk-5', category: 'Emergency Kit', text: 'Whistle, N95 masks, rain ponchos, and dry socks', checked: false, custom: false },
  { id: 'chk-6', category: 'Important Documents', text: 'Government IDs and health cards in waterproof zip pouch', checked: true, custom: false },
  { id: 'chk-7', category: 'Important Documents', text: 'Printed emergency contact card and blood group notes', checked: true, custom: false },
  { id: 'chk-8', category: 'Important Documents', text: 'Small denomination cash and insurance copies', checked: false, custom: false },
  { id: 'chk-9', category: 'Home Safety', text: 'Locate main electrical breaker, gas valve, and water shut-off', checked: false, custom: false },
  { id: 'chk-10', category: 'Home Safety', text: 'Move electronics and chemicals to upper shelves', checked: false, custom: false },
  { id: 'chk-11', category: 'Home Safety', text: 'Clear balcony drains and secure loose outdoor items', checked: false, custom: false },
  { id: 'chk-12', category: 'Home Safety', text: 'Confirm family reunification shelter (Govt High School)', checked: false, custom: false },
];

export const INITIAL_SOS_TICKETS = [
  {
    id: 'SOS-1402',
    callerName: 'Savitri Devi',
    type: 'Evacuation Needed',
    peopleCount: 2,
    coords: '12.9661° N, 77.6024° E',
    battery: '31%',
    notes: 'Ground floor water rising at East Basin Lane 4; wheelchair assistance needed.',
    timestamp: '14:04',
    status: 'Pending',
  },
  {
    id: 'SOS-1401',
    callerName: 'Devendra Rao',
    type: 'Medical',
    peopleCount: 1,
    coords: '12.9655° N, 77.5938° E',
    battery: '58%',
    notes: 'Dialysis patient at Mill Creek Lane 2 requires safe transport to Primary Triage Camp.',
    timestamp: '13:46',
    status: 'Dispatched',
  },
];

export const EMERGENCY_CONTACTS = [
  {
    agency: 'National Disaster Response',
    role: 'Flood rescue boats and heavy relief coordination',
    number: '1078',
    availability: '24/7 Toll-free',
  },
  {
    agency: 'Ward 14 Local Control Room',
    role: 'Shelter beds, tanker dispatch, and road closures',
    number: '1077',
    availability: '24/7 District EOC',
  },
  {
    agency: 'Emergency Ambulance',
    role: 'Trauma transport and critical medical triage',
    number: '108',
    availability: '24/7 Priority dispatch',
  },
  {
    agency: 'Fire & Technical Rescue',
    role: 'Trapped residents, fallen trees, and structural hazards',
    number: '101',
    availability: '24/7 Station 4',
  },
  {
    agency: 'District Blood Bank',
    role: 'Emergency blood units and cross-match desk',
    number: '1910',
    availability: '24/7 General Hospital',
  },
  {
    agency: 'Power & Downed Wire Desk',
    role: 'Transformer isolation and live-wire hazard reports',
    number: '1912',
    availability: '24/7 Rapid line crew',
  },
];

export const FIRST_AID_GUIDES = [
  {
    id: 'aid-flood',
    title: 'Flood safety and evacuation',
    summary: 'Water exposure, electrical shut-off, and safe wading guidance.',
    doSteps: [
      'Switch off the main electrical breaker and gas regulator before water reaches ground-floor outlets.',
      'Move immediately to upper floors or high-ground shelters via Highland Bypass.',
      'Wear closed rubber-soled shoes and use a stick to test hidden drains in shallow runoff.',
      'Boil drinking water for at least 1 minute if municipal water looks cloudy.',
    ],
    avoidSteps: [
      'Do not walk through moving floodwater deeper than 15 cm (6 inches).',
      'Do not drive across submerged bridges or underpasses.',
      'Do not touch wet breaker panels or appliances while standing in water.',
    ],
  },
  {
    id: 'aid-earthquake',
    title: 'Earthquake: Drop, cover, and hold on',
    summary: 'Immediate indoor protection and post-tremor safety checks.',
    doSteps: [
      'Drop to hands and knees immediately so shaking cannot throw you down.',
      'Cover your head and neck under a sturdy table or against an interior wall away from glass.',
      'Hold on until shaking stops completely, then wait 60 seconds before exiting calmly.',
      'Inspect for gas odor, sparking wires, and structural cracks; prepare for aftershocks.',
    ],
    avoidSteps: [
      'Do not run outdoors during active shaking due to falling glass and facade debris.',
      'Do not use elevators or stand beneath heavy shelving.',
      'Do not light matches or flip electrical switches if you smell gas.',
    ],
  },
  {
    id: 'aid-snakebite',
    title: 'Snakebite emergency protocol',
    summary: 'Limb immobilization and rapid anti-venom transfer steps.',
    doSteps: [
      'Keep the person calm, still, and lying down to slow venom circulation.',
      'Immobilize the bitten limb gently with a splint at or slightly below heart level.',
      'Remove rings, watches, and tight clothing near the bite before swelling begins.',
      'Transport immediately to Ward 14 Primary Triage Camp (polyvalent anti-venom stocked).',
    ],
    avoidSteps: [
      'Never cut the wound, attempt to suck out venom, or apply ice.',
      'Do not tie a tight tourniquet that blocks arterial blood flow.',
      'Do not waste time trying to catch or kill the snake.',
    ],
  },
  {
    id: 'aid-electrocution',
    title: 'Electrocution and downed power lines',
    summary: 'Safe scene isolation and immediate CPR instructions.',
    doSteps: [
      'Ensure power is cut at the main breaker or call 1912 before approaching a downed line.',
      'Stay at least 15 meters away from fallen overhead wires and adjacent puddles.',
      'If domestic low-voltage power cannot be cut, separate the person with a dry wooden pole while standing on dry wood or rubber.',
      'Once disconnected, check breathing and pulse; begin hands-only CPR (100–120/min) and call 108.',
    ],
    avoidSteps: [
      'Never touch someone still in contact with a live wire or energized floodwater.',
      'Do not apply ointments or break blisters on electrical burns; cover loosely with clean dry gauze.',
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

export function createInitialShelterOccupancy() {
  const map = {};
  MAP_FEATURES.forEach((f) => {
    if (typeof f.occupied === 'number' && typeof f.capacity === 'number') {
      map[f.id] = f.occupied;
    }
  });
  return map;
}

export function getEnrichedMapFeatures(shelterOccupancy = {}) {
  return MAP_FEATURES.map((feature) => {
    if (typeof feature.capacity !== 'number') return { ...feature };
    const rawOccupied =
      typeof shelterOccupancy[feature.id] === 'number'
        ? shelterOccupancy[feature.id]
        : feature.occupied;
    const occupied = Math.max(0, Math.min(feature.capacity, Math.round(rawOccupied)));
    const remaining = feature.capacity - occupied;
    const pct = Math.round((occupied / feature.capacity) * 100);

    let status = feature.status;
    let statusClass = feature.statusClass;
    if (feature.type === 'shelter') {
      if (remaining === 0) {
        status = 'Full · Redirect to Highland Hall';
        statusClass = 'status-emergency';
      } else if (pct >= 88) {
        status = `Nearly full (${remaining} beds left)`;
        statusClass = 'status-warning';
      } else if (pct <= 50) {
        status = `Open · High availability (${remaining} beds left)`;
        statusClass = 'status-normal';
      } else {
        status = `Open · Accepting families (${remaining} beds left)`;
        statusClass = 'status-normal';
      }
    }

    return {
      ...feature,
      occupied,
      status,
      statusClass,
    };
  });
}

export function updateShelterOccupancyValue(occupancyMap, featureId, nextValue) {
  const feature = MAP_FEATURES.find((f) => f.id === featureId);
  if (!feature || typeof feature.capacity !== 'number') {
    return { ...occupancyMap };
  }
  const numeric = Number(nextValue);
  const clamped = Number.isFinite(numeric)
    ? Math.max(0, Math.min(feature.capacity, Math.round(numeric)))
    : feature.occupied;
  return {
    ...occupancyMap,
    [featureId]: clamped,
  };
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

export function filterModerationReports(reports, modFilter) {
  const list = Array.isArray(reports) ? reports : [];
  if (modFilter === 'pending') return list.filter((r) => !r.official);
  if (modFilter === 'verified') return list.filter((r) => Boolean(r.official));
  return list;
}

export function filterSosTickets(tickets, statusFilter) {
  const list = Array.isArray(tickets) ? tickets : [];
  if (!statusFilter || statusFilter === 'all') return list;
  return list.filter((t) => normalizeSosStatus(t) === statusFilter);
}

export function normalizeSosStatus(ticket) {
  if (ticket && SOS_STATUSES.includes(ticket.status)) {
    return ticket.status;
  }
  if (ticket && ticket.resolved) return 'Resolved';
  return 'Pending';
}

export function updateSosTicketStatus(tickets, ticketId, nextStatus) {
  if (!SOS_STATUSES.includes(nextStatus)) return tickets;
  return tickets.map((t) =>
    t.id === ticketId ? { ...t, status: nextStatus, resolved: nextStatus === 'Resolved' } : t
  );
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
    return { valid: false, error: 'Please enter your full name to log your safety status.' };
  }
  if (!String(ward || '').trim()) {
    return { valid: false, error: 'Please select your neighborhood sector.' };
  }
  if (!String(status || '').trim()) {
    return { valid: false, error: 'Please select your current status.' };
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
    return { valid: false, error: 'Please enter your name for rescue responders.' };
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

export function validateAlertBroadcastInput({ alertLevel, alertTitle, alertInstructions }) {
  if (!ALERT_LEVELS[alertLevel]) {
    return { valid: false, error: 'Select a valid alert level.' };
  }
  if (String(alertTitle || '').trim().length < 5) {
    return { valid: false, error: 'Enter an official alert headline (at least 5 characters).' };
  }
  if (String(alertInstructions || '').trim().length < 10) {
    return { valid: false, error: 'Provide clear resident instructions (at least 10 characters).' };
  }
  return { valid: true, error: '' };
}

/* ==========================================================================
   3. State Management & localStorage Persistence
   ========================================================================== */

export function createDefaultState() {
  const defaultAlert = ALERT_LEVELS.warning;
  return {
    activeRole: 'citizen',
    activeCitizenTab: 'map',
    darkMode: false,
    alertLevel: defaultAlert.id,
    alertTitle: defaultAlert.title,
    alertInstructions: defaultAlert.instructions,
    alertUpdatedAt: '14:20',
    userSafeCheck: null,
    lastSubmittedSosId: null,
    sosTickets: INITIAL_SOS_TICKETS.map((t) => ({ ...t })),
    reports: INITIAL_REPORTS.map((r) => ({ ...r })),
    upvotedReportIds: [],
    checklist: INITIAL_CHECKLIST.map((item) => ({ ...item })),
    shelterOccupancy: createInitialShelterOccupancy(),
  };
}

export function loadState(storage = typeof localStorage !== 'undefined' ? localStorage : null) {
  const defaults = createDefaultState();
  if (!storage) return defaults;
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    const levelKey = ALERT_LEVELS[parsed.alertLevel] ? parsed.alertLevel : defaults.alertLevel;
    const tierDefaults = ALERT_LEVELS[levelKey];
    const validTabs = ['map', 'updates', 'preparedness', 'helplines'];

    return {
      activeRole: parsed.activeRole === 'management' ? 'management' : 'citizen',
      activeCitizenTab: validTabs.includes(parsed.activeCitizenTab) ? parsed.activeCitizenTab : 'map',
      darkMode: Boolean(parsed.darkMode),
      alertLevel: levelKey,
      alertTitle:
        typeof parsed.alertTitle === 'string' && parsed.alertTitle.trim()
          ? parsed.alertTitle
          : tierDefaults.title,
      alertInstructions:
        typeof parsed.alertInstructions === 'string' && parsed.alertInstructions.trim()
          ? parsed.alertInstructions
          : tierDefaults.instructions,
      alertUpdatedAt:
        typeof parsed.alertUpdatedAt === 'string' && parsed.alertUpdatedAt.trim()
          ? parsed.alertUpdatedAt
          : defaults.alertUpdatedAt,
      userSafeCheck:
        parsed.userSafeCheck && parsed.userSafeCheck.isSafe ? parsed.userSafeCheck : null,
      lastSubmittedSosId:
        typeof parsed.lastSubmittedSosId === 'string' ? parsed.lastSubmittedSosId : null,
      sosTickets: Array.isArray(parsed.sosTickets)
        ? parsed.sosTickets.map((t) => ({ ...t, status: normalizeSosStatus(t) }))
        : defaults.sosTickets,
      reports: Array.isArray(parsed.reports) ? parsed.reports : defaults.reports,
      upvotedReportIds: Array.isArray(parsed.upvotedReportIds) ? parsed.upvotedReportIds : [],
      checklist: Array.isArray(parsed.checklist) ? parsed.checklist : defaults.checklist,
      shelterOccupancy: {
        ...defaults.shelterOccupancy,
        ...(parsed.shelterOccupancy && typeof parsed.shelterOccupancy === 'object'
          ? parsed.shelterOccupancy
          : {}),
      },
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

const SUN_ICON =
  '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';

const MOON_ICON =
  '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

const CHECK_ICON =
  '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';

function initApp() {
  let state = loadState();
  let currentMapFilter = 'all';
  let selectedFeatureId = 'shelter-govt-school';
  let currentFeedFilter = 'all';
  let currentFeedSearch = '';
  let currentChecklistFilter = 'all';
  let currentSosFilter = 'all';
  let currentModFilter = 'all';

  let currentTelemetry = {
    coords: FALLBACK_COORDS.label,
    coordsSource: FALLBACK_COORDS.source,
    battery: FALLBACK_BATTERY.label,
    batterySource: FALLBACK_BATTERY.source,
  };

  // DOM References
  const dom = {
    roleCitizenBtn: document.getElementById('role-citizen-btn'),
    roleManagementBtn: document.getElementById('role-management-btn'),
    citizenPortalView: document.getElementById('citizen-portal-view'),
    managementConsoleView: document.getElementById('management-console-view'),

    themeToggleBtn: document.getElementById('theme-toggle-btn'),
    themeToggleIcon: document.getElementById('theme-toggle-icon'),
    themeToggleLabel: document.getElementById('theme-toggle-label'),

    // Citizen Alert Banner & Safe Check
    citizenAlertBanner: document.getElementById('citizen-alert-banner'),
    citizenAlertIcon: document.getElementById('citizen-alert-icon'),
    citizenAlertTier: document.getElementById('citizen-alert-tier'),
    citizenAlertUpdated: document.getElementById('citizen-alert-updated'),
    citizenAlertTitle: document.getElementById('citizen-alert-title'),
    citizenAlertInstructions: document.getElementById('citizen-alert-instructions'),
    citizenSafeCountText: document.getElementById('citizen-safe-count-text'),
    citizenOpenSheltersText: document.getElementById('citizen-open-shelters-text'),
    citizenSafeBtn: document.getElementById('citizen-safe-btn'),
    citizenSosBtn: document.getElementById('citizen-sos-btn'),
    citizenPersonalStatus: document.getElementById('citizen-personal-status'),

    safeCheckDrawer: document.getElementById('safe-check-drawer'),
    closeSafeDrawerBtn: document.getElementById('close-safe-drawer-btn'),
    safeCheckForm: document.getElementById('safe-check-form'),
    safeNameInput: document.getElementById('safe-name'),
    safeWardSelect: document.getElementById('safe-ward'),
    safeStatusSelect: document.getElementById('safe-status-select'),
    clearSafeBtn: document.getElementById('clear-safe-btn'),
    cancelSafeBtn: document.getElementById('cancel-safe-btn'),
    safeFormError: document.getElementById('safe-form-error'),

    // Citizen Tabs
    citizenTabBtns: document.querySelectorAll('[data-citizen-tab]'),
    tabPanels: {
      map: document.getElementById('tab-panel-map'),
      updates: document.getElementById('tab-panel-updates'),
      preparedness: document.getElementById('tab-panel-preparedness'),
      helplines: document.getElementById('tab-panel-helplines'),
    },

    // Tab 1: Map
    mapFilterBtns: document.querySelectorAll('[data-map-filter]'),
    mapPinsLayer: document.getElementById('map-pins-layer'),
    mapHazardZones: document.querySelectorAll('.map-hazard-zone'),
    mapDetailCard: document.getElementById('map-detail-card'),

    // Tab 2: Community Updates
    openReportModalBtn: document.getElementById('open-report-modal-btn'),
    reportModal: document.getElementById('report-modal'),
    closeReportModalBtn: document.getElementById('close-report-modal-btn'),
    cancelReportBtn: document.getElementById('cancel-report-btn'),
    postReportForm: document.getElementById('post-report-form'),
    reportCategory: document.getElementById('report-category'),
    reportLocation: document.getElementById('report-location'),
    reportDescription: document.getElementById('report-description'),
    reportFormError: document.getElementById('report-form-error'),
    feedFilterBtns: document.querySelectorAll('[data-feed-filter]'),
    feedSearch: document.getElementById('feed-search'),
    citizenReportsList: document.getElementById('citizen-reports-list'),

    // Tab 3: Preparedness & First-Aid
    readinessPercent: document.getElementById('readiness-percent'),
    readinessCountText: document.getElementById('readiness-count-text'),
    readinessStatusText: document.getElementById('readiness-status-text'),
    readinessProgressbar: document.getElementById('readiness-progressbar'),
    readinessBarFill: document.getElementById('readiness-bar-fill'),
    checklistFilterBtns: document.querySelectorAll('[data-checklist-filter]'),
    checklistGroups: document.getElementById('checklist-groups'),
    addChecklistForm: document.getElementById('add-checklist-form'),
    customItemText: document.getElementById('custom-item-text'),
    customItemCategory: document.getElementById('custom-item-category'),
    checklistFormError: document.getElementById('checklist-form-error'),
    firstAidAccordions: document.getElementById('first-aid-accordions'),

    // Tab 4: Helplines
    contactsGrid: document.getElementById('contacts-grid'),

    // SOS Modal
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

    // Management Console
    mgmtKpiAlert: document.getElementById('mgmt-kpi-alert'),
    mgmtKpiSos: document.getElementById('mgmt-kpi-sos'),
    mgmtKpiPendingReports: document.getElementById('mgmt-kpi-pending-reports'),
    mgmtKpiBeds: document.getElementById('mgmt-kpi-beds'),
    mgmtKpiSafe: document.getElementById('mgmt-kpi-safe'),

    broadcastLiveStatus: document.getElementById('broadcast-live-status'),
    broadcastForm: document.getElementById('broadcast-form'),
    mgmtAlertLevel: document.getElementById('mgmt-alert-level'),
    mgmtAlertTitle: document.getElementById('mgmt-alert-title'),
    mgmtAlertInstructions: document.getElementById('mgmt-alert-instructions'),
    broadcastPresetBtn: document.getElementById('broadcast-preset-btn'),
    broadcastFormError: document.getElementById('broadcast-form-error'),

    sosFilterBtns: document.querySelectorAll('[data-sos-filter]'),
    mgmtSosTbody: document.getElementById('mgmt-sos-tbody'),
    mgmtSafeCheckLog: document.getElementById('mgmt-safe-check-log'),

    modFilterBtns: document.querySelectorAll('[data-mod-filter]'),
    mgmtReportsList: document.getElementById('mgmt-reports-list'),
    mgmtSheltersList: document.getElementById('mgmt-shelters-list'),

    resetDemoBtn: document.getElementById('reset-demo-btn'),
    toastRegion: document.getElementById('toast-region'),
  };

  function persist() {
    saveState(state);
  }

  function formatCurrentTime() {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
  }

  let toastTimer = null;

  function showToast(message) {
    dom.toastRegion.innerHTML = '';
    const el = document.createElement('div');
    el.className = 'toast-message';
    el.textContent = message;
    dom.toastRegion.appendChild(el);
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      dom.toastRegion.innerHTML = '';
      toastTimer = null;
    }, 2600);
  }

  /* ---- Theme Rendering (Light / Dark) ---- */
  function renderTheme() {
    document.documentElement.classList.toggle('theme-dark', state.darkMode);
    document.body.classList.toggle('theme-dark', state.darkMode);
    dom.themeToggleBtn.setAttribute('aria-pressed', String(state.darkMode));
    dom.themeToggleIcon.innerHTML = state.darkMode ? SUN_ICON : MOON_ICON;
    dom.themeToggleLabel.textContent = state.darkMode ? 'Light' : 'Dark';
    dom.themeToggleBtn.setAttribute(
      'aria-label',
      state.darkMode ? 'Switch to Light mode' : 'Switch to Dark mode'
    );
  }

  /* ---- Role Switcher (Citizen Portal vs Management Console) ---- */
  function renderRoleView() {
    const isCitizen = state.activeRole === 'citizen';
    dom.roleCitizenBtn.classList.toggle('is-active', isCitizen);
    dom.roleCitizenBtn.setAttribute('aria-selected', String(isCitizen));
    dom.roleManagementBtn.classList.toggle('is-active', !isCitizen);
    dom.roleManagementBtn.setAttribute('aria-selected', String(!isCitizen));

    dom.citizenPortalView.hidden = !isCitizen;
    dom.managementConsoleView.hidden = isCitizen;
  }

  /* ---- Citizen Tab Navigation ---- */
  function renderCitizenTabs() {
    dom.citizenTabBtns.forEach((btn) => {
      const tabKey = btn.getAttribute('data-citizen-tab');
      const isActive = tabKey === state.activeCitizenTab;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });

    Object.entries(dom.tabPanels).forEach(([key, panelEl]) => {
      if (panelEl) {
        panelEl.hidden = key !== state.activeCitizenTab;
      }
    });
  }

  /* ---- Official Alert Banner (Read-Only in Citizen Portal) ---- */
  function renderCitizenAlertAndStatus() {
    const tier = ALERT_LEVELS[state.alertLevel] || ALERT_LEVELS.warning;
    dom.citizenAlertBanner.className = `alert-banner ${tier.className}`;
    dom.citizenAlertBanner.dataset.alertLevel = tier.id;
    dom.citizenAlertIcon.innerHTML = tier.iconSvg;
    dom.citizenAlertTier.textContent = tier.tierLabel;
    dom.citizenAlertUpdated.textContent = `Updated ${state.alertUpdatedAt}`;
    dom.citizenAlertTitle.textContent = state.alertTitle;
    dom.citizenAlertInstructions.textContent = state.alertInstructions;

    const safeCount = computeCommunitySafeCount(BASE_SAFE_RESIDENTS, state.userSafeCheck);
    dom.citizenSafeCountText.textContent = `${safeCount} residents checked in safe`;

    const enriched = getEnrichedMapFeatures(state.shelterOccupancy);
    const openShelters = enriched.filter(
      (f) => f.type === 'shelter' && f.occupied < f.capacity
    ).length;
    const totalShelters = enriched.filter((f) => f.type === 'shelter').length;
    dom.citizenOpenSheltersText.textContent = `${openShelters} of ${totalShelters} relief shelters accepting families`;

    // Safe button state
    if (state.userSafeCheck && state.userSafeCheck.isSafe) {
      dom.citizenSafeBtn.textContent = 'Marked Safe · Edit';
      dom.citizenSafeBtn.classList.add('is-safe');
      dom.clearSafeBtn.hidden = false;
      dom.safeNameInput.value = state.userSafeCheck.name;
      dom.safeWardSelect.value = state.userSafeCheck.ward;
      dom.safeStatusSelect.value = state.userSafeCheck.status;
    } else {
      dom.citizenSafeBtn.textContent = 'I Am Safe';
      dom.citizenSafeBtn.classList.remove('is-safe');
      dom.clearSafeBtn.hidden = true;
    }

    // Quiet personal confirmation strip (only shows this resident's own check-in or submitted SOS)
    const statusParts = [];
    if (state.userSafeCheck && state.userSafeCheck.isSafe) {
      statusParts.push(`
        <div class="personal-status-item">
          <span class="status-normal">Your safety check-in:</span>
          <span>${escapeHtml(state.userSafeCheck.name)} &middot; ${escapeHtml(state.userSafeCheck.ward)} &middot; ${escapeHtml(state.userSafeCheck.status)}</span>
          <span class="mono-text">(${escapeHtml(state.userSafeCheck.updatedAt)})</span>
        </div>
      `);
    }

    if (state.lastSubmittedSosId) {
      const ownTicket = state.sosTickets.find((t) => t.id === state.lastSubmittedSosId);
      if (ownTicket) {
        const statusClass =
          ownTicket.status === 'Resolved'
            ? 'status-normal'
            : ownTicket.status === 'Dispatched'
              ? 'status-info'
              : 'status-emergency';
        statusParts.push(`
          <div class="personal-status-item">
            <span class="${statusClass}">Your SOS request (${escapeHtml(ownTicket.id)}): ${escapeHtml(ownTicket.status)}</span>
            <span class="mono-text">${escapeHtml(ownTicket.coords)}</span>
          </div>
        `);
      }
    }

    if (statusParts.length > 0) {
      dom.citizenPersonalStatus.innerHTML = statusParts.join('');
      dom.citizenPersonalStatus.hidden = false;
    } else {
      dom.citizenPersonalStatus.hidden = true;
      dom.citizenPersonalStatus.innerHTML = '';
    }
  }

  /* ---- Tab 1: Interactive SVG Map & Detail Card ---- */
  function getPinGeometry(type) {
    if (type === 'shelter') {
      return {
        ringFill: 'var(--accent-normal)',
        shape: '<rect x="-11" y="-11" width="22" height="22" rx="4" fill="var(--surface)" stroke="var(--accent-normal)" stroke-width="2"></rect>',
        glyph: 'S',
        glyphFill: 'var(--accent-normal)',
        glyphY: '4',
      };
    }
    if (type === 'medical') {
      return {
        ringFill: 'var(--accent-info)',
        shape: '<circle r="11" fill="var(--surface)" stroke="var(--accent-info)" stroke-width="2"></circle>',
        glyph: '+',
        glyphFill: 'var(--accent-info)',
        glyphY: '4',
      };
    }
    return {
      ringFill: 'var(--accent-emergency)',
      shape: '<polygon points="0,-13 13,11 -13,11" fill="var(--accent-emergency)" stroke="var(--surface)" stroke-width="1.5"></polygon>',
      glyph: '!',
      glyphFill: '#FFFFFF',
      glyphY: '7.5',
    };
  }

  function renderMap() {
    const allFeatures = getEnrichedMapFeatures(state.shelterOccupancy);
    const visibleFeatures = filterMapFeatures(allFeatures, currentMapFilter);
    const visibleIds = new Set(visibleFeatures.map((f) => f.id));

    if (!visibleIds.has(selectedFeatureId) && visibleFeatures.length > 0) {
      selectedFeatureId = visibleFeatures[0].id;
    }

    dom.mapHazardZones.forEach((zoneEl) => {
      const id = zoneEl.getAttribute('data-feature-id');
      const isVisible = visibleIds.has(id);
      zoneEl.classList.toggle('is-hidden', !isVisible);
      zoneEl.classList.toggle('is-selected', id === selectedFeatureId);
    });

    const pinFeatures = allFeatures.filter((f) => f.type !== 'hazard');
    dom.mapPinsLayer.innerHTML = pinFeatures
      .map((feature) => {
        const isVisible = visibleIds.has(feature.id);
        const isSelected = feature.id === selectedFeatureId;
        const geo = getPinGeometry(feature.type);
        const labelWidth = Math.max(92, feature.shortLabel.length * 6.2 + 18);
        let labelX = 16;
        let labelY = -11;
        if (feature.labelPos === 'left') {
          labelX = -labelWidth - 16;
        } else if (feature.labelPos === 'bottom') {
          labelX = -Math.round(labelWidth / 2);
          labelY = 16;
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
            <circle class="map-pin-ring" r="19" fill="${geo.ringFill}"></circle>
            ${geo.shape}
            <text
              x="0"
              y="${geo.glyphY}"
              text-anchor="middle"
              fill="${geo.glyphFill}"
              font-family="var(--font-sans)"
              font-size="11"
              font-weight="600"
            >${geo.glyph}</text>
            <rect
              class="map-pin-label-bg"
              x="${labelX}"
              y="${labelY}"
              width="${labelWidth}"
              height="22"
              rx="4"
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

    renderMapDetailCard(allFeatures);
  }

  function renderMapDetailCard(allFeatures) {
    const feature = allFeatures.find((f) => f.id === selectedFeatureId) || allFeatures[0];
    if (!feature) return;

    let capacityMarkup = '';
    if (typeof feature.occupied === 'number' && typeof feature.capacity === 'number') {
      const pct = Math.min(100, Math.round((feature.occupied / feature.capacity) * 100));
      const barClass = pct >= 90 ? 'is-critical' : pct >= 70 ? 'is-high' : '';
      capacityMarkup = `
        <div class="capacity-block">
          <div class="capacity-header">
            <span class="quiet-meta">Current occupancy</span>
            <strong class="mono-text">${feature.occupied} / ${feature.capacity} ${escapeHtml(feature.capacityUnit)} (${pct}%)</strong>
          </div>
          <div class="capacity-track">
            <div class="capacity-fill ${barClass}" style="width: ${pct}%"></div>
          </div>
        </div>
      `;
    }

    const suppliesHeading =
      feature.type === 'roadblock' || feature.type === 'hazard'
        ? 'Advisory and detour notes'
        : 'Available supplies and facilities';

    dom.mapDetailCard.innerHTML = `
      <div class="detail-kicker">
        <span class="${escapeHtml(feature.statusClass)}">${escapeHtml(feature.categoryLabel)}</span>
        <span class="meta-sep" aria-hidden="true">&middot;</span>
        <span>${escapeHtml(feature.status)}</span>
      </div>
      <h3 class="detail-title">${escapeHtml(feature.name)}</h3>
      <p class="detail-description">${escapeHtml(feature.description)}</p>
      ${capacityMarkup}
      <div class="detail-facts">
        <div>
          <span class="fact-label">Distance / route</span>
          <span class="fact-value">${escapeHtml(feature.distance)}</span>
        </div>
        <div>
          <span class="fact-label">Coordinates</span>
          <span class="fact-value mono-text">${escapeHtml(feature.coords)}</span>
        </div>
      </div>
      <div>
        <div class="supplies-heading">${suppliesHeading}</div>
        <ul class="supplies-list">
          ${feature.supplies.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
        </ul>
      </div>
      <div class="detail-footer">
        <button
          type="button"
          class="btn btn-secondary btn-sm"
          data-copy-coords="${escapeHtml(feature.coords)}"
        >
          Copy coordinates
        </button>
      </div>
    `;
  }

  /* ---- Tab 2: Citizen Community Updates (Strictly No Admin Controls) ---- */
  function getCategoryColorClass(category) {
    if (category === 'Hazard') return 'status-emergency';
    if (category === 'Road Status') return 'status-warning';
    if (category === 'Shelter & Aid') return 'status-normal';
    return 'status-watch';
  }

  function renderCitizenFeed() {
    const filtered = filterReports(state.reports, currentFeedFilter, currentFeedSearch);
    const upvotedSet = new Set(state.upvotedReportIds);

    if (filtered.length === 0) {
      dom.citizenReportsList.innerHTML =
        '<li class="empty-state">No community updates match your filter. Use "+ Report an Issue" to share a factual local update.</li>';
      return;
    }

    dom.citizenReportsList.innerHTML = filtered
      .map((report) => {
        const hasUpvoted = upvotedSet.has(report.id);
        const verifiedMarkup = report.official
          ? `<span class="verified-label">${CHECK_ICON} Official verified</span>`
          : '';

        return `
          <li class="update-card">
            <div class="update-top-row">
              <div class="update-meta">
                <span class="${getCategoryColorClass(report.category)}">${escapeHtml(report.category)}</span>
                <span class="meta-sep" aria-hidden="true">&middot;</span>
                <span>${escapeHtml(report.location)}</span>
                <span class="meta-sep" aria-hidden="true">&middot;</span>
                <span class="mono-text">${escapeHtml(report.timestamp)}</span>
              </div>
              ${verifiedMarkup}
            </div>

            <p class="update-body">${escapeHtml(report.description)}</p>

            <div class="update-footer">
              <button
                type="button"
                class="verify-btn ${hasUpvoted ? 'is-verified' : ''}"
                data-upvote-id="${escapeHtml(report.id)}"
                aria-pressed="${hasUpvoted}"
              >
                <span>${hasUpvoted ? 'Verified by you' : 'Verify report'}</span>
                <span class="mono-text">(${report.upvotes})</span>
              </button>
              <span class="quiet-meta">Reported by ${escapeHtml(report.author)}</span>
            </div>
          </li>
        `;
      })
      .join('');
  }

  /* ---- Tab 3: Preparedness Checklist & First-Aid ---- */
  function renderChecklist() {
    const { completed, total, percent } = calculateReadiness(state.checklist);
    dom.readinessPercent.textContent = `${percent}%`;
    dom.readinessCountText.textContent = `${completed} of ${total} ready`;
    dom.readinessProgressbar.setAttribute('aria-valuenow', String(percent));
    dom.readinessBarFill.style.width = `${percent}%`;

    if (percent === 100 && total > 0) {
      dom.readinessStatusText.textContent = 'Household checklist complete';
    } else if (percent >= 70) {
      dom.readinessStatusText.textContent = 'Nearly ready for evacuation';
    } else if (percent >= 40) {
      dom.readinessStatusText.textContent = 'Good progress — continue preparing essentials';
    } else {
      dom.readinessStatusText.textContent = 'Prioritize water, documents, and lighting';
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
            ? '<p class="quiet-meta">No items in this category yet.</p>'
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
                          >&times;</button>`
                        : ''
                    }
                  </li>
                `
                  )
                  .join('')}
              </ul>`;

        return `
          <div class="checklist-group">
            <div class="checklist-group-header">
              <span>${escapeHtml(cat)}</span>
              <span class="mono-text quiet-meta">${catStats.completed}/${catStats.total}</span>
            </div>
            ${listMarkup}
          </div>
        `;
      })
      .join('');
  }

  function renderFirstAid() {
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
          <div>
            <h3 class="protocol-heading status-normal">Immediate actions (Do)</h3>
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
            <h3 class="protocol-heading status-emergency">Critical warnings (Avoid)</h3>
            <ul class="protocol-list">
              ${guide.avoidSteps
                .map(
                  (step) => `
                <li>
                  <span class="avoid-mark">&times;</span>
                  <span>${escapeHtml(step)}</span>
                </li>
              `
                )
                .join('')}
            </ul>
          </div>
        </div>
      </div>
    `
    ).join('');
  }

  /* ---- Tab 4: Emergency Helplines (3-Column Grid) ---- */
  function renderHelplines() {
    dom.contactsGrid.innerHTML = EMERGENCY_CONTACTS.map(
      (contact) => `
      <article class="contact-card">
        <div>
          <h3 class="contact-agency">${escapeHtml(contact.agency)}</h3>
          <p class="contact-role">${escapeHtml(contact.role)}</p>
          <div class="contact-number mono-text">${escapeHtml(contact.number)}</div>
          <span class="contact-availability">${escapeHtml(contact.availability)}</span>
        </div>
        <div class="contact-actions">
          <a href="tel:${escapeHtml(contact.number)}" class="btn btn-primary btn-sm">Call ${escapeHtml(contact.number)}</a>
          <button
            type="button"
            class="btn btn-ghost btn-sm"
            data-copy-number="${escapeHtml(contact.number)}"
            data-copy-label="${escapeHtml(contact.agency)}"
          >
            Copy
          </button>
        </div>
      </article>
    `
    ).join('');
  }

  /* ==========================================================================
     5. Management Console Rendering
     ========================================================================== */

  function renderManagementConsole() {
    const tier = ALERT_LEVELS[state.alertLevel] || ALERT_LEVELS.warning;
    const enriched = getEnrichedMapFeatures(state.shelterOccupancy);
    const shelterFeatures = enriched.filter((f) => f.type === 'shelter');
    const occupiedBeds = shelterFeatures.reduce((sum, f) => sum + (f.occupied || 0), 0);
    const totalBeds = shelterFeatures.reduce((sum, f) => sum + (f.capacity || 0), 0);

    const openSosCount = state.sosTickets.filter((t) => normalizeSosStatus(t) !== 'Resolved').length;
    const pendingReportsCount = state.reports.filter((r) => !r.official).length;
    const safeTotal = computeCommunitySafeCount(BASE_SAFE_RESIDENTS, state.userSafeCheck);

    // KPI Summary Strip
    dom.mgmtKpiAlert.textContent = tier.tierLabel;
    dom.mgmtKpiAlert.className = `kpi-value ${tier.statusTextClass}`;
    dom.mgmtKpiSos.textContent = String(openSosCount);
    dom.mgmtKpiPendingReports.textContent = String(pendingReportsCount);
    dom.mgmtKpiBeds.textContent = `${occupiedBeds} / ${totalBeds}`;
    dom.mgmtKpiSafe.textContent = String(safeTotal);

    // 1. Broadcast Control Panel
    dom.broadcastLiveStatus.textContent = `Live: ${tier.tierLabel} · ${state.alertUpdatedAt}`;
    dom.mgmtAlertLevel.value = state.alertLevel;
    dom.mgmtAlertTitle.value = state.alertTitle;
    dom.mgmtAlertInstructions.value = state.alertInstructions;

    // 2. Incoming SOS & Safe-Check Triage Table
    const visibleTickets = filterSosTickets(state.sosTickets, currentSosFilter);
    if (visibleTickets.length === 0) {
      dom.mgmtSosTbody.innerHTML =
        '<tr><td colspan="6" class="quiet-meta">No SOS requests match this status filter.</td></tr>';
    } else {
      dom.mgmtSosTbody.innerHTML = visibleTickets
        .map((ticket) => {
          const status = normalizeSosStatus(ticket);
          const statusClass =
            status === 'Resolved'
              ? 'status-normal'
              : status === 'Dispatched'
                ? 'status-info'
                : 'status-emergency';

          return `
            <tr>
              <td>
                <div class="table-citizen-name">
                  ${escapeHtml(ticket.callerName)}
                  <span class="mono-text quiet-meta">(${escapeHtml(ticket.id)})</span>
                </div>
                <div class="table-subline">
                  ${escapeHtml(ticket.peopleCount)} ${Number(ticket.peopleCount) === 1 ? 'person' : 'people'} &middot; ${escapeHtml(ticket.notes)}
                </div>
                <div class="table-subline mono-text">Logged ${escapeHtml(ticket.timestamp)}</div>
              </td>
              <td class="mono-text">${escapeHtml(ticket.coords)}</td>
              <td class="mono-text">${escapeHtml(ticket.battery)}</td>
              <td>${escapeHtml(ticket.type)}</td>
              <td><span class="${statusClass}">${escapeHtml(status)}</span></td>
              <td>
                <label class="sr-only" for="sos-status-${escapeHtml(ticket.id)}">Update status for ${escapeHtml(ticket.callerName)}</label>
                <select
                  id="sos-status-${escapeHtml(ticket.id)}"
                  class="table-select"
                  data-sos-status-select="${escapeHtml(ticket.id)}"
                >
                  ${SOS_STATUSES.map(
                    (opt) =>
                      `<option value="${opt}" ${opt === status ? 'selected' : ''}>${opt}</option>`
                  ).join('')}
                </select>
              </td>
            </tr>
          `;
        })
        .join('');
    }

    if (state.userSafeCheck && state.userSafeCheck.isSafe) {
      dom.mgmtSafeCheckLog.innerHTML = `
        <strong>Latest citizen safe check-in:</strong>
        ${escapeHtml(state.userSafeCheck.name)} (${escapeHtml(state.userSafeCheck.ward)}) —
        <span class="status-normal">${escapeHtml(state.userSafeCheck.status)}</span>
        <span class="mono-text">at ${escapeHtml(state.userSafeCheck.updatedAt)}</span>
        &middot; Total ward safe tally: <strong class="mono-text">${safeTotal}</strong>
      `;
    } else {
      dom.mgmtSafeCheckLog.innerHTML = `
        <strong>Community safe-check tally:</strong>
        <span class="mono-text">${safeTotal}</span> residents verified safe across Ward 14 sectors.
      `;
    }

    // 3. Crowd Report Verification Queue
    const modReports = filterModerationReports(state.reports, currentModFilter);
    if (modReports.length === 0) {
      dom.mgmtReportsList.innerHTML =
        '<li class="empty-state">No community reports in this moderation view.</li>';
    } else {
      dom.mgmtReportsList.innerHTML = modReports
        .map((report) => {
          const verifiedText = report.official
            ? `<span class="verified-label">${CHECK_ICON} Official verified</span>`
            : '<span class="status-watch">Pending review</span>';

          return `
            <li class="mod-report-item">
              <div class="update-top-row">
                <div class="update-meta">
                  <span class="${getCategoryColorClass(report.category)}">${escapeHtml(report.category)}</span>
                  <span class="meta-sep" aria-hidden="true">&middot;</span>
                  <span>${escapeHtml(report.location)}</span>
                  <span class="meta-sep" aria-hidden="true">&middot;</span>
                  <span class="mono-text">${escapeHtml(report.timestamp)}</span>
                </div>
                ${verifiedText}
              </div>

              <p class="update-body">${escapeHtml(report.description)}</p>

              <div class="mod-report-actions">
                <span class="quiet-meta">
                  ${escapeHtml(report.author)} &middot; <span class="mono-text">${report.upvotes}</span> resident verifications
                </span>
                <div class="mod-btn-group">
                  <button
                    type="button"
                    class="btn ${report.official ? 'btn-ghost' : 'btn-primary'} btn-sm"
                    data-mgmt-verify-id="${escapeHtml(report.id)}"
                  >
                    ${report.official ? 'Revoke verification' : 'Approve & verify'}
                  </button>
                  <button
                    type="button"
                    class="btn btn-danger-ghost btn-sm"
                    data-mgmt-dismiss-id="${escapeHtml(report.id)}"
                  >
                    Dismiss rumor
                  </button>
                </div>
              </div>
            </li>
          `;
        })
        .join('');
    }

    // 4. Shelter Occupancy Manager
    const capacityFacilities = enriched.filter((f) => typeof f.capacity === 'number');
    dom.mgmtSheltersList.innerHTML = capacityFacilities
      .map((facility) => {
        const pct = Math.min(100, Math.round((facility.occupied / facility.capacity) * 100));
        const barClass = pct >= 90 ? 'is-critical' : pct >= 70 ? 'is-high' : '';
        const unit = facility.type === 'medical' ? 'cots' : 'beds';

        return `
          <li class="shelter-mgr-item">
            <div class="shelter-mgr-top">
              <div>
                <div class="shelter-mgr-name">${escapeHtml(facility.name)}</div>
                <div class="quiet-meta">${escapeHtml(facility.categoryLabel)} &middot; ${escapeHtml(facility.status)}</div>
              </div>
              <strong class="mono-text">${facility.occupied} / ${facility.capacity} ${unit}</strong>
            </div>

            <div class="capacity-track">
              <div class="capacity-fill ${barClass}" style="width: ${pct}%"></div>
            </div>

            <div class="shelter-mgr-controls">
              <div class="shelter-stepper">
                <button
                  type="button"
                  class="btn btn-ghost btn-sm"
                  data-shelter-delta="-5"
                  data-shelter-id="${escapeHtml(facility.id)}"
                  aria-label="Decrease ${escapeHtml(facility.name)} occupancy by 5"
                >
                  -5
                </button>
                <button
                  type="button"
                  class="btn btn-ghost btn-sm"
                  data-shelter-delta="-1"
                  data-shelter-id="${escapeHtml(facility.id)}"
                  aria-label="Decrease ${escapeHtml(facility.name)} occupancy by 1"
                >
                  -1
                </button>
                <label class="sr-only" for="occ-input-${escapeHtml(facility.id)}">Occupied ${unit} at ${escapeHtml(facility.name)}</label>
                <input
                  type="number"
                  id="occ-input-${escapeHtml(facility.id)}"
                  class="shelter-num-input"
                  min="0"
                  max="${facility.capacity}"
                  value="${facility.occupied}"
                  data-shelter-input="${escapeHtml(facility.id)}"
                />
                <button
                  type="button"
                  class="btn btn-ghost btn-sm"
                  data-shelter-delta="1"
                  data-shelter-id="${escapeHtml(facility.id)}"
                  aria-label="Increase ${escapeHtml(facility.name)} occupancy by 1"
                >
                  +1
                </button>
                <button
                  type="button"
                  class="btn btn-ghost btn-sm"
                  data-shelter-delta="5"
                  data-shelter-id="${escapeHtml(facility.id)}"
                  aria-label="Increase ${escapeHtml(facility.name)} occupancy by 5"
                >
                  +5
                </button>
              </div>
              <span class="mono-text quiet-meta">${pct}% full</span>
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
          currentTelemetry.batterySource = 'Live device battery';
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

  /* ---- Clipboard Utility ---- */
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
      // Ignore fallback error
    }
    temp.remove();
  }

  function openDialog(dialogEl) {
    if (typeof dialogEl.showModal === 'function') {
      dialogEl.showModal();
    } else {
      dialogEl.setAttribute('open', '');
    }
  }

  function closeDialog(dialogEl) {
    if (typeof dialogEl.close === 'function') {
      dialogEl.close();
    } else {
      dialogEl.removeAttribute('open');
    }
  }

  /* ==========================================================================
     6. Event Listeners
     ========================================================================== */

  // Role Switcher
  function setActiveRole(role) {
    state.activeRole = role === 'management' ? 'management' : 'citizen';
    persist();
    renderRoleView();
    if (state.activeRole === 'management') {
      renderManagementConsole();
    } else {
      renderCitizenAlertAndStatus();
      renderMap();
      renderCitizenFeed();
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  dom.roleCitizenBtn.addEventListener('click', () => setActiveRole('citizen'));
  dom.roleManagementBtn.addEventListener('click', () => setActiveRole('management'));

  // Theme Toggle (Light / Dark)
  dom.themeToggleBtn.addEventListener('click', () => {
    state.darkMode = !state.darkMode;
    persist();
    renderTheme();
    showToast(state.darkMode ? 'Dark mode enabled' : 'Light mode enabled');
  });

  // Citizen Tabs
  dom.citizenTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextTab = btn.getAttribute('data-citizen-tab');
      if (!nextTab) return;
      state.activeCitizenTab = nextTab;
      persist();
      renderCitizenTabs();
    });
  });

  // Safe-Check Drawer
  function setSafeDrawerOpen(isOpen) {
    dom.safeCheckDrawer.hidden = !isOpen;
    dom.citizenSafeBtn.setAttribute('aria-expanded', String(isOpen));
    dom.safeFormError.hidden = true;
    if (isOpen) {
      dom.safeNameInput.focus();
    }
  }

  dom.citizenSafeBtn.addEventListener('click', () => {
    setSafeDrawerOpen(dom.safeCheckDrawer.hidden);
  });
  dom.closeSafeDrawerBtn.addEventListener('click', () => setSafeDrawerOpen(false));
  dom.cancelSafeBtn.addEventListener('click', () => setSafeDrawerOpen(false));

  dom.clearSafeBtn.addEventListener('click', () => {
    state.userSafeCheck = null;
    persist();
    dom.safeCheckForm.reset();
    setSafeDrawerOpen(false);
    renderCitizenAlertAndStatus();
    renderManagementConsole();
    showToast('Safety check-in cleared');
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
    renderCitizenAlertAndStatus();
    renderManagementConsole();
    showToast(`${payload.name} marked safe`);
  });

  // SOS Help Modal
  dom.citizenSosBtn.addEventListener('click', () => {
    dom.sosFormError.hidden = true;
    if (state.userSafeCheck && !dom.sosCallerName.value) {
      dom.sosCallerName.value = state.userSafeCheck.name;
    }
    captureSosTelemetry();
    openDialog(dom.sosModal);
  });

  dom.closeSosModalBtn.addEventListener('click', () => closeDialog(dom.sosModal));
  dom.cancelSosBtn.addEventListener('click', () => closeDialog(dom.sosModal));
  dom.refreshTelemetryBtn.addEventListener('click', captureSosTelemetry);
  dom.sosModal.addEventListener('click', (e) => {
    if (e.target === dom.sosModal) closeDialog(dom.sosModal);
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
      timestamp: formatCurrentTime(),
      status: 'Pending',
    };

    state.sosTickets = [newTicket, ...state.sosTickets];
    state.lastSubmittedSosId = ticketId;
    persist();
    dom.sosForm.reset();
    dom.sosPeopleCount.value = '1';
    closeDialog(dom.sosModal);
    renderCitizenAlertAndStatus();
    renderManagementConsole();
    showToast(`SOS request ${ticketId} submitted to Ward 14 dispatch`);
  });

  // Tab 1: Map Filters & Pin Selection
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

  function selectMapFeature(featureId) {
    if (!featureId) return;
    selectedFeatureId = featureId;
    renderMap();
  }

  dom.mapPinsLayer.addEventListener('click', (e) => {
    const pin = e.target.closest('[data-feature-id]');
    if (pin) selectMapFeature(pin.getAttribute('data-feature-id'));
  });

  dom.mapPinsLayer.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const pin = e.target.closest('[data-feature-id]');
    if (pin) {
      e.preventDefault();
      selectMapFeature(pin.getAttribute('data-feature-id'));
    }
  });

  dom.mapHazardZones.forEach((zone) => {
    zone.addEventListener('click', () => selectMapFeature(zone.getAttribute('data-feature-id')));
    zone.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectMapFeature(zone.getAttribute('data-feature-id'));
      }
    });
  });

  dom.mapDetailCard.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-copy-coords]');
    if (!btn) return;
    const coords = btn.getAttribute('data-copy-coords');
    copyTextToClipboard(coords, `Copied coordinates: ${coords}`, btn);
  });

  // Tab 2: Community Updates Modal, Filters & Upvotes
  dom.openReportModalBtn.addEventListener('click', () => {
    dom.reportFormError.hidden = true;
    openDialog(dom.reportModal);
    dom.reportLocation.focus();
  });

  dom.closeReportModalBtn.addEventListener('click', () => closeDialog(dom.reportModal));
  dom.cancelReportBtn.addEventListener('click', () => closeDialog(dom.reportModal));
  dom.reportModal.addEventListener('click', (e) => {
    if (e.target === dom.reportModal) closeDialog(dom.reportModal);
  });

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
        : 'Ward 14 Resident';

    const newReport = {
      id: `rep-${Date.now()}`,
      category: payload.category,
      location: payload.location,
      description: payload.description,
      author: authorName,
      timestamp: formatCurrentTime(),
      upvotes: 1,
      official: false,
    };

    state.reports = [newReport, ...state.reports];
    state.upvotedReportIds = [...state.upvotedReportIds, newReport.id];
    persist();
    dom.postReportForm.reset();
    closeDialog(dom.reportModal);
    renderCitizenFeed();
    renderManagementConsole();
    showToast('Community update posted');
  });

  dom.feedFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentFeedFilter = btn.getAttribute('data-feed-filter') || 'all';
      dom.feedFilterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderCitizenFeed();
    });
  });

  dom.feedSearch.addEventListener('input', (e) => {
    currentFeedSearch = e.target.value;
    renderCitizenFeed();
  });

  dom.citizenReportsList.addEventListener('click', (e) => {
    const upvoteBtn = e.target.closest('[data-upvote-id]');
    if (!upvoteBtn) return;
    const id = upvoteBtn.getAttribute('data-upvote-id');
    const result = toggleReportUpvote(state.reports, id, state.upvotedReportIds);
    state.reports = result.reports;
    state.upvotedReportIds = result.upvotedReportIds;
    persist();
    renderCitizenFeed();
    renderManagementConsole();
  });

  // Tab 3: Preparedness Checklist & First-Aid Accordions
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

  // Tab 4: Emergency Helplines Copy
  dom.contactsGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-copy-number]');
    if (!btn) return;
    const num = btn.getAttribute('data-copy-number');
    const agency = btn.getAttribute('data-copy-label');
    copyTextToClipboard(num, `Copied ${agency} number (${num})`, btn);
  });

  // Management Console: Broadcast Control Panel
  function applyAlertTierTemplate(levelKey) {
    const tier = ALERT_LEVELS[levelKey];
    if (!tier) return;
    dom.mgmtAlertTitle.value = tier.title;
    dom.mgmtAlertInstructions.value = tier.instructions;
  }

  dom.mgmtAlertLevel.addEventListener('change', (e) => {
    applyAlertTierTemplate(e.target.value);
  });

  dom.broadcastPresetBtn.addEventListener('click', () => {
    applyAlertTierTemplate(dom.mgmtAlertLevel.value);
    dom.broadcastFormError.hidden = true;
    showToast('Loaded standard advisory template');
  });

  dom.broadcastForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const payload = {
      alertLevel: dom.mgmtAlertLevel.value,
      alertTitle: dom.mgmtAlertTitle.value.trim(),
      alertInstructions: dom.mgmtAlertInstructions.value.trim(),
    };
    const check = validateAlertBroadcastInput(payload);
    if (!check.valid) {
      dom.broadcastFormError.textContent = check.error;
      dom.broadcastFormError.hidden = false;
      return;
    }

    dom.broadcastFormError.hidden = true;
    state.alertLevel = payload.alertLevel;
    state.alertTitle = payload.alertTitle;
    state.alertInstructions = payload.alertInstructions;
    state.alertUpdatedAt = formatCurrentTime();
    persist();
    renderCitizenAlertAndStatus();
    renderManagementConsole();
    showToast(`Published ${ALERT_LEVELS[state.alertLevel].tierLabel} to Citizen Portal`);
  });

  // Management Console: SOS Triage Filter & Status Updates
  dom.sosFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentSosFilter = btn.getAttribute('data-sos-filter') || 'all';
      dom.sosFilterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderManagementConsole();
    });
  });

  dom.mgmtSosTbody.addEventListener('change', (e) => {
    const sel = e.target.closest('[data-sos-status-select]');
    if (!sel) return;
    const ticketId = sel.getAttribute('data-sos-status-select');
    const nextStatus = sel.value;
    state.sosTickets = updateSosTicketStatus(state.sosTickets, ticketId, nextStatus);
    persist();
    renderManagementConsole();
    renderCitizenAlertAndStatus();
    showToast(`${ticketId} marked as ${nextStatus}`);
  });

  // Management Console: Crowd Report Moderation
  dom.modFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentModFilter = btn.getAttribute('data-mod-filter') || 'all';
      dom.modFilterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderManagementConsole();
    });
  });

  dom.mgmtReportsList.addEventListener('click', (e) => {
    const verifyBtn = e.target.closest('[data-mgmt-verify-id]');
    if (verifyBtn) {
      const id = verifyBtn.getAttribute('data-mgmt-verify-id');
      state.reports = toggleReportOfficial(state.reports, id);
      persist();
      renderManagementConsole();
      renderCitizenFeed();
      showToast('Updated report verification status');
      return;
    }

    const dismissBtn = e.target.closest('[data-mgmt-dismiss-id]');
    if (dismissBtn) {
      const id = dismissBtn.getAttribute('data-mgmt-dismiss-id');
      state.reports = removeReportById(state.reports, id);
      state.upvotedReportIds = state.upvotedReportIds.filter((uid) => uid !== id);
      persist();
      renderManagementConsole();
      renderCitizenFeed();
      showToast('Report dismissed from public feed');
    }
  });

  // Management Console: Shelter Occupancy Manager
  dom.mgmtSheltersList.addEventListener('click', (e) => {
    const deltaBtn = e.target.closest('[data-shelter-delta]');
    if (!deltaBtn) return;
    const id = deltaBtn.getAttribute('data-shelter-id');
    const delta = Number(deltaBtn.getAttribute('data-shelter-delta'));
    const current = state.shelterOccupancy[id] ?? 0;
    state.shelterOccupancy = updateShelterOccupancyValue(state.shelterOccupancy, id, current + delta);
    persist();
    renderManagementConsole();
    renderMap();
    renderCitizenAlertAndStatus();
  });

  dom.mgmtSheltersList.addEventListener('change', (e) => {
    const input = e.target.closest('[data-shelter-input]');
    if (!input) return;
    const id = input.getAttribute('data-shelter-input');
    state.shelterOccupancy = updateShelterOccupancyValue(state.shelterOccupancy, id, input.value);
    persist();
    renderManagementConsole();
    renderMap();
    renderCitizenAlertAndStatus();
    showToast('Updated shelter occupancy');
  });

  // Reset Demo Data
  dom.resetDemoBtn.addEventListener('click', () => {
    const currentRole = state.activeRole;
    state = createDefaultState();
    state.activeRole = currentRole;
    persist();
    currentMapFilter = 'all';
    selectedFeatureId = 'shelter-govt-school';
    currentFeedFilter = 'all';
    currentFeedSearch = '';
    dom.feedSearch.value = '';
    currentChecklistFilter = 'all';
    currentSosFilter = 'all';
    currentModFilter = 'all';
    renderAll();
    showToast('Demo data restored');
  });

  function renderAll() {
    renderTheme();
    renderRoleView();
    renderCitizenTabs();
    renderCitizenAlertAndStatus();
    renderMap();
    renderCitizenFeed();
    renderChecklist();
    renderFirstAid();
    renderHelplines();
    renderManagementConsole();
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
