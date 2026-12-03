// A graphical timetable for an invented single-track line with passing loops.
const STATIONS = [
  { name: "Hafen", km: 0 },
  { name: "Mühle", km: 7 },
  { name: "Kirchberg", km: 15 },
  { name: "Passhöhe", km: 24 },
  { name: "Talboden", km: 33 },
  { name: "Endstation", km: 40 },
];
// Single-track sections between these station indices
const SINGLE = [
  [1, 2],
  [3, 4],
];
const T0 = 6 * 60;
const T1 = 9 * 60;

// Trains: list of [stationIndex, minute] in running order. "off" is the planner's shift.
const TRAINS = [
  {
    no: "IC 3",
    type: "ic",
    off: 0,
    stops: [
      [0, 375],
      [1, 382],
      [2, 389],
      [3, 397],
      [4, 405],
      [5, 411],
    ],
  },
  {
    no: "R 12",
    type: "regio",
    off: 0,
    stops: [
      [5, 380],
      [4, 388],
      [3, 399],
      [2, 410],
      [1, 421],
      [0, 430],
    ],
  },
  {
    no: "G 41",
    type: "freight",
    off: 0,
    stops: [
      [0, 440],
      [1, 454],
      [2, 472],
      [3, 490],
      [4, 508],
      [5, 520],
    ],
  },
  {
    no: "R 14",
    type: "regio",
    off: 0,
    stops: [
      [5, 440],
      [4, 448],
      [3, 459],
      [2, 470],
      [1, 481],
      [0, 490],
    ],
  },
  {
    no: "IC 5",
    type: "ic",
    off: 0,
    stops: [
      [0, 495],
      [1, 502],
      [2, 509],
      [3, 517],
      [4, 525],
      [5, 531],
    ],
  },
];

const W = 1000;
const H = 460;
const PAD = { l: 96, r: 16, t: 34, b: 16 };
const x = (m) => PAD.l + ((m - T0) / (T1 - T0)) * (W - PAD.l - PAD.r);
const y = (km) => PAD.t + (km / 40) * (H - PAD.t - PAD.b);
const fmt = (m) =>
  `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

const svg = document.querySelector("#graph");
const list = document.querySelector("#conflicts");
const controls = document.querySelector("#trains");

function segments(t) {
  const s = [];
  for (let i = 0; i < t.stops.length - 1; i++) {
    const [a, ta] = t.stops[i];
    const [b, tb] = t.stops[i + 1];
    s.push({ a, b, ta: ta + t.off, tb: tb + t.off });
  }
  return s;
}

function conflicts() {
  const out = [];
  for (const [p, q] of SINGLE) {
    for (let i = 0; i < TRAINS.length; i++) {
      for (let j = i + 1; j < TRAINS.length; j++) {
        const si = segments(TRAINS[i]).find(
          (s) => Math.min(s.a, s.b) === p && Math.max(s.a, s.b) === q,
        );
        const sj = segments(TRAINS[j]).find(
          (s) => Math.min(s.a, s.b) === p && Math.max(s.a, s.b) === q,
        );
        if (!si || !sj) continue;
        // positions as km over time; opposite directions meet if the time windows overlap
        const kmA = (s, m) =>
          STATIONS[s.a].km + ((m - s.ta) / (s.tb - s.ta)) * (STATIONS[s.b].km - STATIONS[s.a].km);
        const lo = Math.max(si.ta, sj.ta);
        const hi = Math.min(si.tb, sj.tb);
        if (lo >= hi) continue;
        const d0 = kmA(si, lo) - kmA(sj, lo);
        const d1 = kmA(si, hi) - kmA(sj, hi);
        if (d0 * d1 <= 0) {
          const m = lo + (d0 / (d0 - d1)) * (hi - lo);
          out.push({
            a: TRAINS[i].no,
            b: TRAINS[j].no,
            m,
            km: kmA(si, m),
            section: `${STATIONS[p].name}–${STATIONS[q].name}`,
          });
        }
      }
    }
  }
  return out;
}

function draw() {
  let g = `<rect width="${W}" height="${H}" fill="var(--paper)"/>`;
  for (const [p, q] of SINGLE) {
    g += `<rect x="${PAD.l}" y="${y(STATIONS[p].km)}" width="${W - PAD.l - PAD.r}" height="${y(STATIONS[q].km) - y(STATIONS[p].km)}" fill="var(--single)"/>`;
    g += `<text x="${W - PAD.r - 6}" y="${(y(STATIONS[p].km) + y(STATIONS[q].km)) / 2 + 4}" text-anchor="end" class="band">eingleisig</text>`;
  }
  for (let m = T0; m <= T1; m += 10) {
    const hour = m % 60 === 0;
    g += `<path d="M${x(m)} ${PAD.t}V${H - PAD.b}" stroke="${hour ? "var(--grid-hour)" : "var(--grid)"}" stroke-width="${hour ? 1.2 : 1}"/>`;
    if (m % 30 === 0)
      g += `<text x="${x(m)}" y="${PAD.t - 12}" text-anchor="middle" class="time">${fmt(m)}</text>`;
  }
  for (const s of STATIONS) {
    g += `<path d="M${PAD.l} ${y(s.km)}H${W - PAD.r}" stroke="var(--grid-hour)"/>`;
    g += `<text x="${PAD.l - 10}" y="${y(s.km) + 4}" text-anchor="end" class="station">${s.name}</text>`;
  }
  for (const t of TRAINS) {
    const pts = t.stops
      .map(([si, m]) => `${x(m + t.off).toFixed(1)},${y(STATIONS[si].km).toFixed(1)}`)
      .join(" ");
    const [s0, m0] = t.stops[0];
    g += `<polyline class="train ${t.type}" points="${pts}"/>`;
    g += `<text x="${x(m0 + t.off) + 10}" y="${y(STATIONS[s0].km) + (s0 === 0 ? 14 : -6)}" class="no ${t.type}">${t.no}</text>`;
  }
  const cs = conflicts();
  cs.forEach((c, i) => {
    g += `<circle cx="${x(c.m)}" cy="${y(c.km)}" r="11" class="conflict"/><text x="${x(c.m)}" y="${y(c.km) - 16}" text-anchor="middle" class="cno">${i + 1}</text>`;
  });
  svg.innerHTML = g;
  list.innerHTML = cs.length
    ? cs
        .map(
          (c, i) =>
            `<li><span class="badge">${i + 1}</span><div><b>${c.a} und ${c.b}</b> treffen sich um ${fmt(Math.round(c.m))} auf dem eingleisigen Abschnitt ${c.section}.</div></li>`,
        )
        .join("")
    : `<li class="ok">Keine Konflikte. Alle Kreuzungen liegen in Bahnhöfen.</li>`;
  document.querySelector("#summary").textContent =
    `${TRAINS.length} Züge zwischen 06:00 und 09:00, ${cs.length} Konflikt${cs.length === 1 ? "" : "e"}.`;
  for (const t of TRAINS)
    document.querySelector(`[data-off="${t.no}"]`).textContent = t.off
      ? `${t.off > 0 ? "+" : ""}${t.off} min`
      : "planmässig";
}

controls.innerHTML = TRAINS.map(
  (t) => `
  <li><span class="swatch ${t.type}" aria-hidden="true"></span><b>${t.no}</b><span class="off" data-off="${t.no}"></span>
    <button type="button" data-train="${t.no}" data-d="-5" aria-label="${t.no} fünf Minuten früher">−5</button>
    <button type="button" data-train="${t.no}" data-d="5" aria-label="${t.no} fünf Minuten später">+5</button></li>`,
).join("");
controls.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-train]");
  if (!b) return;
  const t = TRAINS.find((tr) => tr.no === b.dataset.train);
  t.off = Math.max(-30, Math.min(30, t.off + Number(b.dataset.d)));
  draw();
});
draw();
