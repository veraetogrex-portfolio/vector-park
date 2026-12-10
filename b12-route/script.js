// VECTOR Park — zero dependencies.
// <section class="vp" data-assets="assets/"></section> becomes the parking app of Theo Lind on Thu, Dec 10, 17:46,
// with one reservation: Linden Garage · Level B2 · space B12 · East Ramp · 18:00–20:00.
// Garage: the plan of level B2. A click on B12 fills the space and draws the way in from East Ramp along the lanes —
// down the central lane, into row B, to the space — and opens Show approach.
// Directions: the street map from 18 Mercer St to the same East Ramp mark, the entrance photo, the last two turns,
// and the plan thumbnail that carries on from the ramp to B12. Open parking pass opens the pass.
// Parking pass: the pass with a DEMO code, the barrier photo, the entry steps, the vehicle and a fragment of the plan;
// B12 on the pass lights the space on that fragment. Back to garage returns to B2 and closes the route.
// Every space, level, time and address is taken from the lists below.
;(() => {
  'use strict';

  const svg = (d, o = {}) => `<svg width="${o.s || 18}" height="${o.s || 18}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${o.w || 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const P = {
    garage: '<path d="M3 20V9l9-5 9 5v11"/><path d="M7 20v-7h10v7M7 16.5h10"/>',
    dir: '<path d="M12 2.5 21.5 12 12 21.5 2.5 12z"/><path d="M9.5 14v-2.5a1.5 1.5 0 0 1 1.5-1.5h3.5M12.5 8l2 2-2 2"/>',
    pass: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M7 9h4M7 12.5h6M15.5 9.5h2v2h-2zM15.5 13h2v1.5"/>',
    ramp: '<path d="M3 7h5l8 10h5"/><path d="m17.5 14 3.5 3-3.5 3"/>',
    car: '<path d="M5 16.5V12l2-5h10l2 5v4.5"/><path d="M3.5 12h17v4.5h-17zM6.5 19v-2.5M17.5 19v-2.5"/><circle cx="7.5" cy="14.2" r=".9"/><circle cx="16.5" cy="14.2" r=".9"/>',
    clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
    pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    lift: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="m9 9 3-3 3 3M9 15l3 3 3-3"/>',
    bolt: '<path d="M13 2 5 13.5h6L10 22l8-11.5h-6z"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    rain: '<path d="M7 15a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 6.5a4.25 4.25 0 0 1-.5 8.5z"/><path d="M8.5 18.5 7.5 21M12.5 18.5l-1 2.5M16.5 18.5l-1 2.5"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 1 1 3.4 2.4c-.6.3-1 .8-1 1.5v.5"/><circle cx="12" cy="17" r=".6"/>',
    star: '<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"/>',
    turnL: '<path d="M17 20v-7a3 3 0 0 0-3-3H6"/><path d="m9.5 6.5-3.5 3.5 3.5 3.5"/>',
    back: '<path d="M19 12H5"/><path d="m11 6-6 6 6 6"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    scan: '<path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16M4 12h16"/>',
    down: '<path d="M12 4v14"/><path d="m6 12 6 6 6-6"/>',
    wallet: '<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10h18M16 14.5h2"/>',
    route: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h6.5a3.5 3.5 0 0 0 0-7h-5a3.5 3.5 0 0 1 0-7H16"/>',
    plusmin: '<circle cx="12" cy="12" r="8.5"/><path d="M12 8v8M8 12h8"/>',
    find: '<circle cx="12" cy="10" r="2.5"/><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/>',
    height: '<path d="M12 3v18M8 6.5 12 3l4 3.5M8 17.5l4 3.5 4-3.5"/>',
  };
  const NAV = [['garage', 'Garage'], ['dir', 'Directions'], ['pass', 'Pass']];

  // the one reservation the reel follows
  const R = { garage: 'Linden Garage', addr: '44 Alder St', level: 'B2', row: 'B', space: 'B12', ramp: 'East Ramp', from: '18 Mercer St',
    time: '18:00–20:00', day: 'Today', hours: '2 h', price: '$14.00', id: 'LG-1210-B12', now: 'Thu, Dec 10 · 17:46' };
  const CAR = { name: 'Grey estate', plate: '7LNK 482', h: '1.62 m', limit: '2.10 m' };
  const ME = { name: 'Theo Lind', pic: 'theo.jpg', role: 'Member since 2024' };
  const LEVELS = [['B1', 12, 96], ['B2', 38, 96], ['B3', 41, 96], ['Roof', 0, 40]];
  const DRIVE = { km: '1.4 km', min: '6 min', arrive: '17:52' };
  // the last two turns before the ramp, on the map and in the list
  const TURNS = [['turnL', 'Turn left onto Alder St', 'from Pine St · 150 m'], ['ramp', 'East Ramp on the left', 'after the crossing · 40 m']];
  const STEPS = [['ramp', 'Drive in at East Ramp', '44 Alder St · clearance 2.10 m'], ['scan', 'Scan the pass at the barrier', 'it opens for 7LNK 482'],
    ['down', 'Down to B2, row B', 'central lane, then the second right'], ['car', 'Park in B12', 'lift and stairs 30 m away']];
  const RECENT = [['Tue', 'B2 · B07', '1 h 40 min'], ['Sat', 'B1 · A04', '3 h 10 min'], ['Dec 2', 'B3 · B15', '55 min']];
  const BY_HOUR = [[15, 22], [16, 31], [17, 52], [18, 74], [19, 81], [20, 66], [21, 40]];   // % of B2 taken, 15:00–21:00

  // ——— the plan of level B2: 760 × 440 plan units ———
  const SW = 438 / 9;   // nine spaces a side between x 24 and 462
  // [row, first number, top, depth, direction]: north sides west → east, south sides east → west
  const SIDES = [['A', 1, 16, 76, 1], ['A', 10, 152, 70, -1], ['B', 1, 222, 70, 1], ['B', 10, 352, 72, -1]];
  const TAKEN = new Set(['A01', 'A02', 'A04', 'A05', 'A07', 'A08', 'A09', 'A10', 'A11', 'A13', 'A14', 'A16', 'A18',
    'B01', 'B03', 'B04', 'B06', 'B07', 'B09', 'B10', 'B11', 'B14', 'B15', 'B17']);
  const SPACES = [];
  SIDES.forEach(([row, n0, y, h, dir]) => { for (let i = 0; i < 9; i++) SPACES.push({ id: row + String(n0 + i).padStart(2, '0'), x: dir > 0 ? 24 + i * SW : 462 - (i + 1) * SW, y, h, north: dir > 0 }); });
  const MINE = SPACES.find(s => s.id === R.space);
  const MX = MINE.x + SW / 2;
  // the way in: from the ramp mark west along the entry, down the central lane, west along row B, into B12
  const ROUTE = `M744 56 H532 Q510 56 510 78 V300 Q510 322 488 322 H${MX + 22} Q${MX} 322 ${MX} 344 V382`;
  const PILLARS = [[160, 217], [306, 217], [461, 147], [461, 287], [549, 147], [549, 287], [640, 147], [640, 287]];
  const chev = (x, y, a) => `<path class="vp-arrow" d="M-5 -3 0 2 5 -3" transform="translate(${x} ${y}) rotate(${a})"/>`;
  const rampMark = (x, y, s = 1) => `<g class="vp-rampmark" transform="translate(${x} ${y}) scale(${s})"><rect x="-16" y="-16" width="32" height="32" rx="9"/><path d="M-9 -5h5l7 9h6"/><path d="m6 1 3.5 3-3.5 3"/></g>`;

  const VIEWBOX = { garage: '0 0 760 440', mini: '296 8 462 424', frag: '214 222 300 206' };
  const plan = (key) => {
    const spaces = SPACES.map(s => {
      // the number sits by the wall, a parked car fills the aisle end of the space
      const mine = s.id === R.space, ly = s.north ? s.y + 16 : s.y + s.h - 8, cy = s.north ? s.y + 22 : s.y + 6;
      const car = TAKEN.has(s.id) ? `<rect class="vp-car" x="${(s.x + 8).toFixed(1)}" y="${cy}" width="${(SW - 16).toFixed(1)}" height="${s.h - 28}" rx="7"/><rect class="vp-roof" x="${(s.x + 13).toFixed(1)}" y="${(cy + (s.h - 28) * .3).toFixed(1)}" width="${(SW - 26).toFixed(1)}" height="${((s.h - 28) * .4).toFixed(1)}" rx="4"/>` : '';
      return `<g class="vp-space${mine ? ' is-mine' : ''}"${mine ? ` data-spot="${s.id}"` : ''}><rect class="vp-bay" x="${s.x.toFixed(1)}" y="${s.y}" width="${SW.toFixed(1)}" height="${s.h}"/>${mine ? '' : car}<text class="vp-sid" x="${(s.x + SW / 2).toFixed(1)}" y="${ly}">${s.id}</text>${mine && key === 'garage' ? `<foreignObject x="${s.x.toFixed(1)}" y="${s.y}" width="${SW.toFixed(1)}" height="${s.h}"><button class="vp-spotb" aria-label="Space ${s.id}, your reservation: show the way in"></button></foreignObject>` : ''}</g>`;   // an html button over B12: keyboard, real clicks and the demo runner all click it
    }).join('');
    const lanes = [chev(132, 122, 90), chev(250, 122, 90), chev(368, 122, 90), chev(132, 322, 90), chev(250, 322, 90), chev(540, 120, 0), chev(540, 200, 0), chev(540, 280, 0), chev(580, 56, 90), chev(500, 40, 90)].join('');
    const route = `<g class="vp-route"><path class="vp-route-glow" d="${ROUTE}" pathLength="1"/><path class="vp-route-line" d="${ROUTE}" pathLength="1"/>${key === 'garage' ? `<path class="vp-route-flow" d="${ROUTE}" pathLength="1"/>` : ''}<circle class="vp-route-end" cx="${MX}" cy="382" r="6"/></g>`;
    return `<svg class="vp-plan-svg" viewBox="${VIEWBOX[key]}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Level B2 of Linden Garage: rows A and B, the central lane, East Ramp, the lift and space B12">
      <defs><pattern id="vp-hatch-${key}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V8" class="vp-hatch"/></pattern></defs>
      <rect class="vp-floor" x="16" y="16" width="728" height="408" rx="4"/>
      <rect class="vp-ramp" x="600" y="24" width="144" height="64" fill="url(#vp-hatch-${key})"/>
      ${spaces}
      <g class="vp-core"><rect x="596" y="336" width="68" height="76" rx="4"/><rect x="672" y="336" width="64" height="76" rx="4"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M680 ${346 + i * 11}H728"/>`).join('')}</g>
      <g class="vp-ev">${[0, 1, 2, 3].map(i => `<rect x="692" y="${112 + i * 46}" width="52" height="46"/><path class="vp-evbolt" d="M720 ${126 + i * 46} 714 ${136 + i * 46}h6l-2 8 7-11h-6l2-7z"/>`).join('')}</g>
      <g class="vp-pay"><rect x="592" y="168" width="52" height="30" rx="6"/></g>
      ${PILLARS.map(([x, y]) => `<rect class="vp-pillar" x="${x - 5}" y="${y - 5}" width="10" height="10" rx="1.5"/>`).join('')}
      ${lanes}
      <path class="vp-wall" d="M744 88V424H16V16H744V24"/>
      <text class="vp-pl" x="40" y="126">Row A</text><text class="vp-pl" x="40" y="326">Row B</text>
      <text class="vp-pl vp-pl-s" x="0" y="0" transform="translate(526 236) rotate(-90)">Central lane</text>
      <text class="vp-pl vp-pl-s" x="630" y="378" text-anchor="middle">Lift</text><text class="vp-pl vp-pl-s" x="704" y="330" text-anchor="middle">Stairs</text>
      <text class="vp-pl vp-pl-s" x="618" y="187" text-anchor="middle">Pay</text>
      ${route}
      ${rampMark(744, 56)}
      <text class="vp-pl vp-pl-ramp" x="736" y="114" text-anchor="end">East Ramp</text>
    </svg>`;
  };

  // ——— the street map: 720 × 560 map units ———
  const H_ST = [[110, 'Mercer St'], [260, 'Bay St'], [420, 'Alder St']], V_ST = [[150, 'Linden Ave'], [420, 'Pine St'], [600, 'Harbor St']];
  const MINOR_H = [185, 340, 500], MINOR_V = [285, 510, 690];
  const MROUTE = 'M96 110 H404 Q420 110 420 126 V404 Q420 420 436 420 H566';
  const RAMP_AT = [566, 420];
  const streetMap = () => {
    const xs = [0, ...[...V_ST.map(v => v[0]), ...MINOR_V].sort((a, b) => a - b), 720], ys = [0, ...[...H_ST.map(h => h[0]), ...MINOR_H].sort((a, b) => a - b), 560];
    let blocks = '';
    for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < ys.length - 1; j++) {
      const x = xs[i] + 9, y = ys[j] + 9, w = xs[i + 1] - xs[i] - 18, h = ys[j + 1] - ys[j] - 18;
      if (w < 8 || h < 8) continue;
      const park = xs[i] === 150 && (ys[j] === 260 || ys[j] === 340), mine = xs[i] === 420 && ys[j] === 340;
      blocks += `<rect class="vp-block${park ? ' is-park' : ''}${mine ? ' is-garage' : ''}" x="${x}" y="${y}" width="${w}" height="${h}" rx="5"/>`;
    }
    return `<svg class="vp-map-svg" viewBox="0 0 720 560" preserveAspectRatio="none" role="img" aria-label="The drive from 18 Mercer St to East Ramp at 44 Alder St">
      <rect class="vp-land" width="720" height="560"/>
      ${MINOR_H.map(y => `<path class="vp-st-minor" d="M0 ${y}H720"/>`).join('')}${MINOR_V.map(x => `<path class="vp-st-minor" d="M${x} 0V560"/>`).join('')}
      ${H_ST.map(([y]) => `<path class="vp-st" d="M0 ${y}H720"/>`).join('')}${V_ST.map(([x]) => `<path class="vp-st" d="M${x} 0V560"/>`).join('')}
      ${blocks}
      <path class="vp-crossing" d="M${RAMP_AT[0] - 34} 411v18M${RAMP_AT[0] - 30} 411v18M${RAMP_AT[0] - 26} 411v18M${RAMP_AT[0] - 22} 411v18"/>
      ${H_ST.map(([y, n]) => `<text class="vp-stn" x="${n === 'Alder St' ? 240 : 236}" y="${y - 7}">${n}</text>`).join('')}
      ${V_ST.map(([x, n]) => `<text class="vp-stn" x="0" y="0" transform="translate(${x - 7} ${n === 'Pine St' ? 236 : 520}) rotate(-90)">${n}</text>`).join('')}
      <text class="vp-mapl" x="220" y="330" text-anchor="middle">Linden Park</text>
      <text class="vp-mapl is-garage" x="505" y="370" text-anchor="middle">Linden Garage</text>
      <text class="vp-mapl" x="505" y="386" text-anchor="middle">44 Alder St · 4 levels</text>
      <g class="vp-mroute"><path class="vp-route-glow" d="${MROUTE}" pathLength="1"/><path class="vp-route-line" d="${MROUTE}" pathLength="1"/></g>
      <g class="vp-start"><circle cx="96" cy="110" r="11"/><circle cx="96" cy="110" r="4.5"/></g>
      <text class="vp-mapl is-strong" x="96" y="88" text-anchor="middle">18 Mercer St</text>
      ${rampMark(RAMP_AT[0], RAMP_AT[1], 1.05)}
      <text class="vp-mapl is-ramp" x="${RAMP_AT[0] + 22}" y="${RAMP_AT[1] + 30}">East Ramp</text>
    </svg>`;
  };

  // a DEMO stand-in for the entry code: a fixed pattern with three corner squares, never a working code
  const qr = () => {
    const n = 25, c = 6.4;
    let seed = 7, cells = '';
    const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
    const finder = (x, y) => x < 7 && y < 7 || x > n - 8 && y < 7 || x < 7 && y > n - 8;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const mid = x > 7 && x < 17 && y > 9 && y < 15;
      if (!finder(x, y) && !mid && rnd() < .46) cells += `<rect x="${x * c}" y="${y * c}" width="${c}" height="${c}"/>`;
    }
    const fs = [[0, 0], [n - 7, 0], [0, n - 7]].map(([x, y]) => `<rect x="${x * c + c / 2}" y="${y * c + c / 2}" width="${6 * c}" height="${6 * c}" rx="3" class="vp-qr-ring"/><rect x="${(x + 2) * c}" y="${(y + 2) * c}" width="${3 * c}" height="${3 * c}" rx="1.5"/>`).join('');
    return `<svg class="vp-qr" viewBox="0 0 ${n * c} ${n * c}" role="img" aria-label="DEMO code placeholder, not a working pass">${cells}${fs}<rect class="vp-qr-tag" x="${7.6 * c}" y="${10 * c}" width="${9.8 * c}" height="${5 * c}" rx="6"/><text x="${12.5 * c}" y="${13.35 * c}" text-anchor="middle">DEMO</text></svg>`;
  };

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const img = (cls, f, alt = '') => `<img class="${cls}" src="${esc(f)}" alt="${esc(alt)}" draggable="false">`;
  let A = 'assets/';
  const meta = rows => `<dl class="vp-meta">${rows.map(([i, k, v]) => `<div><dt>${svg(P[i], { s: 15 })}${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
  const resCard = (cls = '') => `<div class="vp-res ${cls}"><span class="vp-res-n">${R.space}</span><span class="vp-res-t"><b>Level ${R.level} · Row ${R.row}</b><i>${R.garage} · ${R.ramp}</i></span><span class="vp-res-time"><b>${R.time}</b><i>${R.day}</i></span></div>`;

  // ——— screens ———
  const side = () => `<aside class="vp-side">
    <div class="vp-brand"><span class="vp-logo">${svg('<path d="M4 6l8 13 8-13"/><path d="M8.5 6 12 12l3.5-6"/>', { s: 18, w: 2.2 })}</span><span><b>VECTOR</b><i>Park</i></span></div>
    <nav class="vp-nav" aria-label="Sections">${NAV.map(([id, l]) => `<button class="vp-nav-b" data-go="${id}">${svg(P[id], { s: 19 })}<span>${l}</span>${id === 'pass' ? `<em>${R.space}</em>` : ''}</button>`).join('')}</nav>
    <div class="vp-side-sec">
      <p class="vp-side-h">Saved garages</p>
      <button class="vp-quick is-here">${svg(P.star, { s: 16 })}<span>Linden Garage<i>44 Alder St</i></span></button>
      <button class="vp-quick">${svg(P.garage, { s: 16 })}<span>Quay Garage<i>9 Harbor St</i></span></button>
    </div>
    <div class="vp-side-sec">
      <p class="vp-side-h">Quick actions</p>
      <button class="vp-quick">${svg(P.plusmin, { s: 16 })}<span>Extend by 30 min</span></button>
      <button class="vp-quick">${svg(P.find, { s: 16 })}<span>Find my car</span></button>
    </div>
    <div class="vp-side-foot">
      <button class="vp-quick">${svg(P.help, { s: 16 })}<span>Help</span></button>
      <button class="vp-quick">${svg(P.settings, { s: 16 })}<span>Settings</span></button>
    </div>
  </aside>`;

  const top = () => `<header class="vp-top">
    <button class="vp-house"><span class="vp-house-i">${svg(P.garage, { s: 18 })}</span><span><b>${R.garage}</b><i>${R.addr} · open 24/7</i></span>${svg(P.chev, { s: 15 })}</button>
    <span class="vp-status"><i></i>Level ${R.level} · <b>${LEVELS[1][1]}</b> of ${LEVELS[1][2]} free</span>
    <label class="vp-search">${svg(P.search, { s: 16 })}<input type="search" placeholder="Search garages and streets" aria-label="Search garages and streets"></label>
    <span class="vp-chip">${svg(P.rain, { s: 16 })}11° · Rain</span>
    <span class="vp-time">${R.now}</span>
    <button class="vp-bell" aria-label="Notifications">${svg(P.bell, { s: 18 })}<i></i></button>
    <span class="vp-me">${img('vp-ava', A + ME.pic, ME.name)}<span><b>${ME.name}</b><i>${ME.role}</i></span></span>
  </header>`;

  const garage = () => `<section class="vp-view" data-v="garage" aria-label="Garage">
    <div class="vp-card vp-plancard">
      <div class="vp-ch"><div><h2>Level ${R.level} · plan</h2><p>${R.garage} · rows A and B · entry from ${R.ramp}</p></div>
        <span class="vp-count"><b>${LEVELS[1][1]}</b> free on ${R.level}</span>
        <span class="vp-legend"><i class="lg-free"></i>Free <i class="lg-taken"></i>Taken <i class="lg-mine"></i>Yours</span></div>
      <div class="vp-plan" data-plan="garage"></div>
      <div class="vp-approach">
        <span class="vp-hint">${svg(P.route, { s: 16 })}Tap ${R.space} to see the way in from ${R.ramp}</span>
        <span class="vp-routeinfo">${svg(P.route, { s: 16 })}<span><b>${R.ramp} → ${R.space}</b><i>Central lane, then row B · 2 turns · 160 m on ${R.level}</i></span></span>
        <button class="vp-btn" data-approach>${svg(P.dir, { s: 16 })}Show approach</button>
      </div>
    </div>
    <div class="vp-row3">
      <div class="vp-card vp-mini-c"><div class="vp-ch"><div><h2>Leave by 17:46</h2><p>From ${R.from}</p></div></div>
        <div class="vp-bignum"><b>${DRIVE.min}</b><i>${DRIVE.km} · arrive ${DRIVE.arrive}</i></div>
        <p class="vp-note">${svg(P.rain, { s: 14 })}Light rain · roads wet</p></div>
      <div class="vp-card vp-mini-c"><div class="vp-ch"><div><h2>${R.level} tonight</h2><p>Spaces taken by hour</p></div></div>
        <div class="vp-bars">${BY_HOUR.map(([h, v]) => `<span class="${h === 18 ? 'is-mine' : ''}" style="--v:${v / 100}"><i>${h}</i></span>`).join('')}</div></div>
      <div class="vp-card vp-mini-c"><div class="vp-ch"><div><h2>Recent visits</h2><p>Linden Garage</p></div></div>
        <ul class="vp-recent">${RECENT.map(([d, s, t]) => `<li><b>${d}</b><span>${s}</span><em>${t}</em></li>`).join('')}</ul></div>
    </div>
    <div class="vp-col">
      <div class="vp-card vp-book">
        <div class="vp-photo">${img('vp-ph', A + 'entrance.jpg', `${R.ramp} under the canopy at ${R.addr}`)}<span class="vp-photo-cap">${rampIcon()}<span><b>${R.ramp}</b><i>${R.addr}</i></span></span></div>
        <div class="vp-ch"><div><h2>Your reservation</h2><p>${R.id}</p></div><span class="vp-pill">${svg(P.check, { s: 13 })}Confirmed</span></div>
        ${resCard()}
        ${meta([['clock', 'Time', `${R.day} · ${R.time}`], ['ramp', 'Entrance', `${R.ramp} · ${R.addr}`], ['pass', 'Paid', `${R.price} · ${R.hours}`]])}
      </div>
      <div class="vp-card vp-levels"><div class="vp-ch"><div><h2>Levels</h2><p>Free now · of ${LEVELS.reduce((s, l) => s + l[2], 0)}</p></div></div>
        <ul>${LEVELS.map(([l, f, t]) => `<li class="${l === R.level ? 'is-on' : ''}${f === 0 ? ' is-full' : ''}"><b>${l}</b><span class="vp-lbar"><i style="--v:${(1 - f / t).toFixed(3)}"></i></span><em>${f === 0 ? 'Full' : f + ' free'}</em>${l === R.level ? `<span class="vp-lyou">${R.space}</span>` : ''}</li>`).join('')}</ul>
        ${meta([['height', 'Height limit', CAR.limit], ['bolt', 'EV chargers on B2', '2 of 4 free'], ['lift', 'Lift to Alder St', '24 h']])}</div>
      <div class="vp-card vp-veh"><span class="vp-tile-i">${svg(P.car, { s: 18 })}</span><span><b>${CAR.name}</b><i>${CAR.plate} · height ${CAR.h}</i></span><span class="vp-pill is-soft">Fits ${CAR.limit}</span></div>
    </div>
  </section>`;

  const rampIcon = () => `<span class="vp-rampi">${svg(P.ramp, { s: 15, w: 2 })}</span>`;

  const directions = () => `<section class="vp-view" data-v="dir" aria-label="Directions">
    <div class="vp-head"><div><p class="vp-crumbs"><button data-go="garage">Garage</button><span>/</span>Directions</p><h1>Drive to ${R.ramp}</h1><p>From ${R.from} · ${DRIVE.km} · ${DRIVE.min} · arrive ${DRIVE.arrive}</p></div>
      <span class="vp-seg"><button class="is-on">${svg(P.car, { s: 15 })}Drive</button><button>Walk from B12</button></span></div>
    <div class="vp-card vp-mapcard">
      <div class="vp-ch"><div><h2>Route</h2><p>${R.from} → ${R.ramp}, ${R.addr}</p></div><span class="vp-count"><b>${DRIVE.min}</b> · light traffic</span></div>
      <div class="vp-map">${streetMap()}
        <figure class="vp-callout">${img('vp-ph', A + 'street.jpg', `${R.garage} from across Alder St: the ramp under the canopy`)}<figcaption>${rampIcon()}<span><b>${R.ramp}</b><i>${R.addr}</i></span></figcaption></figure></div>
    </div>
    <div class="vp-col">
      <div class="vp-card vp-turns"><div class="vp-ch"><div><h2>Last two turns</h2><p>Then down the ramp to ${R.level}</p></div></div>
        <ol>${TURNS.map(([i, t, s], k) => `<li><span class="vp-turn-i${k === 1 ? ' is-ramp' : ''}">${svg(P[i], { s: 18 })}</span><span><b>${t}</b><i>${s}</i></span></li>`).join('')}</ol></div>
      <div class="vp-card vp-inside"><div class="vp-ch"><div><h2>Inside, on ${R.level}</h2><p>${R.ramp} → ${R.space} · 160 m</p></div></div>
        <div class="vp-plan vp-plan-mini" data-plan="mini"></div></div>
      <div class="vp-card vp-book2">${resCard('is-tight')}<button class="vp-btn vp-btn-wide" data-openpass>${svg(P.pass, { s: 16 })}Open parking pass</button></div>
    </div>
  </section>`;

  const pass = () => `<section class="vp-view" data-v="pass" aria-label="Parking pass">
    <div class="vp-head"><div><p class="vp-crumbs"><button data-go="garage">Garage</button><span>/</span>Parking pass</p><h1>Parking pass</h1><p>${R.garage} · ${R.day} ${R.time}</p></div>
      <button class="vp-ghost vp-backb" data-back>${svg(P.back, { s: 15 })}Back to garage</button></div>
    <div class="vp-card vp-ticket">
      <div class="vp-tk-top"><span class="vp-pill is-big">${svg(P.check, { s: 14 })}Reservation confirmed</span><span class="vp-tk-id">${R.id}</span></div>
      <div class="vp-tk-band">${svg(P.clock, { s: 16 })}<span><b>Starts in 14 min</b><i>The barrier opens for ${CAR.plate} from 17:45</i></span><span class="vp-tk-tl"><i style="width:${(14 / 134 * 100).toFixed(1)}%"></i></span><em>18:00 → 20:00</em></div>
      <div class="vp-tk-main">
        <div class="vp-tk-l">
          <p class="vp-tk-k">Space</p>
          <button class="vp-tk-space" data-passspot aria-pressed="false" aria-label="Show ${R.space} on the plan">${R.space}<i>${svg(P.pin, { s: 16 })}On the plan</i></button>
          <p class="vp-tk-lv">Level ${R.level} · Row ${R.row}</p>
          <dl class="vp-tk-grid">
            <div><dt>Entrance</dt><dd>${rampIcon()}${R.ramp}</dd></div><div><dt>Time</dt><dd>${R.time}</dd></div>
            <div><dt>Garage</dt><dd>${R.garage}</dd></div><div><dt>Date</dt><dd>${R.day} · Dec 10</dd></div>
          </dl>
        </div>
        <div class="vp-tk-r">${qr()}<p>Show at the barrier · ${R.ramp}</p></div>
      </div>
      <div class="vp-tk-foot"><span>${svg(P.car, { s: 16 })}${CAR.plate}</span><span>${svg(P.pass, { s: 16 })}${R.price} paid</span><button class="vp-ghost">${svg(P.wallet, { s: 15 })}Add to wallet</button></div>
    </div>
    <div class="vp-col">
      <div class="vp-card vp-photo vp-barrier">${img('vp-ph', A + 'barrier.jpg', `The barrier at the top of ${R.ramp}`)}<span class="vp-photo-cap">${svg(P.scan, { s: 15 })}<span><b>The barrier at ${R.ramp}</b><i>Scan the pass · it opens for ${CAR.plate}</i></span></span></div>
      <div class="vp-card vp-steps"><div class="vp-ch"><div><h2>Getting in</h2><p>4 steps · about 2 min</p></div></div>
        <ol>${STEPS.map(([i, t, s], k) => `<li><span class="vp-step-n">${k + 1}</span><span><b>${t}</b><i>${s}</i></span></li>`).join('')}</ol></div>
      <div class="vp-card vp-fragc"><div class="vp-ch"><div><h2>Row B on ${R.level}</h2><p>Lift and stairs 30 m away</p></div><span class="vp-veh-s">${svg(P.car, { s: 14 })}${CAR.name}</span></div>
        <div class="vp-plan vp-plan-frag" data-plan="frag"></div></div>
    </div>
  </section>`;

  // ——— state ———
  const mount = (root) => {
    A = root.dataset.assets || 'assets/';
    root.innerHTML = `${img('vp-bg', A + 'garage-bg.jpg')}<div class="vp-tint"></div><div class="vp-shell">${side()}<main class="vp-main">${top()}<div class="vp-views">${garage()}${directions()}${pass()}</div></main></div>`;
    root.querySelectorAll('[data-plan]').forEach(p => { p.innerHTML = plan(p.dataset.plan); });
    const st = { view: 'garage', picked: false, spot: false };
    let timers = [];
    const later = (fn, ms) => { timers.push(setTimeout(fn, ms)); };

    // B12 on Garage: the space fills at once, the way in draws from the ramp in 0.45 s, Show approach opens
    const pick = (on) => { st.picked = on; root.classList.toggle('is-picked', on); root.querySelector('[data-approach]').disabled = !on; };
    // B12 on the pass lights the same space on the plan fragment
    const spot = (on) => { st.spot = on; root.classList.toggle('is-spot', on); root.querySelector('[data-passspot]').setAttribute('aria-pressed', String(on)); };
    // a new section: the old one fades in 0.14 s, the new one's cards rise one after another
    const go = (v, enter = true) => {
      if (v === 'garage') pick(false);   // Back to garage: B2 again, the route closed
      if (v !== 'pass') spot(false);
      const prev = root.querySelector('.vp-view.is-on'), next = root.querySelector(`.vp-view[data-v="${v}"]`);
      st.view = v; root.dataset.view = v;
      root.querySelectorAll('.vp-view').forEach(e => e.classList.toggle('is-on', e === next));
      if (enter && prev && prev !== next) {
        prev.classList.add('is-out'); prev.inert = true; later(() => { prev.classList.remove('is-out'); prev.inert = false; }, 160);   // the fading view takes no clicks
        next.classList.remove('is-enter'); void next.offsetWidth; next.classList.add('is-enter'); later(() => next.classList.remove('is-enter'), v === 'dir' ? 1700 : 1200);   // Directions keeps its layer until the route and the photo are in
      }
      root.querySelectorAll('.vp-nav-b').forEach(b => b.setAttribute('aria-current', b.dataset.go === v ? 'page' : 'false'));
    };
    const reset = () => {
      timers.forEach(clearTimeout); timers = [];
      root.querySelectorAll('.is-out, .is-enter').forEach(e => e.classList.remove('is-out', 'is-enter'));
      go('garage', false);
    };

    root.addEventListener('click', e => {
      if (e.target.closest('[data-plan="garage"] [data-spot]')) return pick(true);
      if (e.target.closest('[data-approach]')) return go('dir');
      if (e.target.closest('[data-openpass]')) return go('pass');
      if (e.target.closest('[data-passspot]')) return spot(!st.spot);
      if (e.target.closest('[data-back]')) return go('garage');
      const g = e.target.closest('[data-go]'); if (g) return go(g.dataset.go);
    });

    root.querySelectorAll('.vp-view').forEach(v => [...v.children].forEach((c, k) => c.style.setProperty('--k', k)));
    reset();
    root.vp = { go, pick, spot, reset, state: st };
  };

  document.querySelectorAll('.vp').forEach(mount);
})();
