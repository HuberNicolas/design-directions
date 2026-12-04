// Ätherfahrt: a voyage plan drawn as an eighteenth-century sea chart of the aether. Straight legs
// (rhumb lines) between ports, soundings in the empty water, a hatched reef, two compass roses with
// their line network. The day slider moves the ship; the instruments and the log follow.
const $ = (s) => document.querySelector(s);
const svgNS = "http://www.w3.org/2000/svg";

const PORTS = [
  { name: "Silberbucht", day: 1, x: 96, y: 404, kind: "planet", note: "Heimathafen" },
  { name: "Hesperfeuer", day: 7, x: 236, y: 226, kind: "light", note: "Leuchtfeuer" },
  { name: "Zwillingsbojen", day: 15, x: 392, y: 306, kind: "buoys", note: "Fahrwasser" },
  { name: "Glasriff, Einfahrt", day: 21, x: 500, y: 246, kind: "mark", note: "Engstelle" },
  { name: "Glasriff, Ausfahrt", day: 24, x: 612, y: 258, kind: "mark", note: "Engstelle" },
  { name: "Ankerstation Orme", day: 30, x: 706, y: 384, kind: "station", note: "Poststation" },
  { name: "Kap Morgen", day: 42, x: 826, y: 168, kind: "cape", note: "Ziel" },
];
const WIND = [
  [4, "aus Südwest"],
  [5, "aus Südwest"],
  [3, "aus West"],
  [2, "umlaufend"],
  [4, "aus West"],
  [6, "aus Nordwest"],
];
const LOG = [
  [
    1,
    "Silberbucht, Morgenwache",
    "Leinen los. Sonnensegel voll, Sternwind 4 aus Südwest. Geladen: 40 Fass Lampenöl, Saatgut, Post für Orme.",
  ],
  [
    4,
    "Auf See, zweite Wache",
    "Ein Kometenschweif an Steuerbord. Wir halten zwei Strich Abstand, bis sein Staub sich gelegt hat.",
  ],
  [
    7,
    "Hesperfeuer",
    "Proviant und frische Zellen für die Segel übernommen. Der Wärter sagt, das Glasriff sei seit dem Frühjahr gewandert.",
  ],
  [
    15,
    "Zwillingsbojen",
    "Zwischen den Bojen hindurch, wie im Handbuch: die rote an Backbord, die grüne an Steuerbord.",
  ],
  [
    21,
    "Vor dem Glasriff",
    "Segel gerefft. Wir loten jede halbe Stunde, die Strömungszahlen fallen auf drei.",
  ],
  [
    24,
    "Hinter dem Glasriff",
    "Das Riff liegt achteraus. Ein Riss im Besansegel, bis zum Abend geflickt.",
  ],
  [
    30,
    "Ankerstation Orme",
    "Post abgegeben. Die Station bittet um Nachricht, falls wir am Kap Wetter sehen.",
  ],
  [
    36,
    "Auf See, Hundewache",
    "Der Sternwind dreht auf Nordwest und frischt auf. Wir kreuzen gegen an.",
  ],
  [42, "Kap Morgen", "Kap Morgen in Sicht zur ersten Wache. Fahrt beendet, alle Mann wohlauf."],
];
const MILES = 7400;

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const f1 = (n) => n.toFixed(1);
const fmt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, "’");

// Leg lengths in chart units, cumulative.
const legs = PORTS.slice(1).map((p, i) => Math.hypot(p.x - PORTS[i].x, p.y - PORTS[i].y));
const total = legs.reduce((a, b) => a + b, 0);

function at(day) {
  let i = PORTS.findIndex((p) => p.day >= day);
  if (i <= 0) i = 1;
  const a = PORTS[i - 1];
  const b = PORTS[i];
  const u = Math.max(0, Math.min(1, (day - a.day) / (b.day - a.day)));
  const done = legs.slice(0, i - 1).reduce((s, l) => s + l, 0) + legs[i - 1] * u;
  const course = (Math.atan2(b.x - a.x, -(b.y - a.y)) * 180) / Math.PI;
  return {
    leg: i - 1,
    x: a.x + (b.x - a.x) * u,
    y: a.y + (b.y - a.y) * u,
    course: (course + 360) % 360,
    miles: (done / total) * MILES,
  };
}

function drawChart() {
  const r = rng(11);
  let s = `<defs>
    <radialGradient id="ae-violet"><stop offset="0" stop-color="#4a3a86" stop-opacity=".55"/><stop offset="1" stop-color="#4a3a86" stop-opacity="0"/></radialGradient>
    <radialGradient id="ae-teal"><stop offset="0" stop-color="#1f5f72" stop-opacity=".6"/><stop offset="1" stop-color="#1f5f72" stop-opacity="0"/></radialGradient>
    <radialGradient id="ae-sail"><stop offset="0" stop-color="#ffcf70" stop-opacity=".8"/><stop offset="1" stop-color="#ffcf70" stop-opacity="0"/></radialGradient>
    <pattern id="ae-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V7" stroke="#c8553d" stroke-width="1.2" opacity=".6"/></pattern>
  </defs>
  <rect width="900" height="560" fill="#121a3a"/>
  <ellipse cx="210" cy="150" rx="270" ry="150" fill="url(#ae-violet)"/>
  <ellipse cx="640" cy="330" rx="320" ry="170" fill="url(#ae-teal)"/>
  <ellipse cx="840" cy="500" rx="180" ry="110" fill="url(#ae-violet)"/>`;
  for (let i = 0; i < 260; i++)
    s += `<circle cx="${f1(r() * 900)}" cy="${f1(r() * 560)}" r="${(r() < 0.92 ? 0.5 + r() * 0.6 : 1.3 + r()).toFixed(2)}" fill="#f4ecd6" opacity="${(0.35 + r() * 0.6).toFixed(2)}"/>`;
  // Two compass roses and their rhumb-line network, as on a portolan or an eighteenth-century chart.
  const roses = [
    [300, 104],
    [560, 470],
  ];
  for (const [cx, cy] of roses)
    for (let k = 0; k < 32; k++) {
      const a = (k / 32) * 2 * Math.PI;
      s += `<path d="M${cx} ${cy}L${f1(cx + Math.cos(a) * 1100)} ${f1(cy + Math.sin(a) * 1100)}" stroke="#c9a45c" stroke-width="${k % 4 ? 0.4 : 0.8}" opacity="${k % 4 ? 0.16 : 0.3}"/>`;
    }
  for (const [cx, cy] of roses) {
    let pts = "";
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * 2 * Math.PI - Math.PI / 2;
      const len = k % 4 === 0 ? 34 : k % 2 === 0 ? 22 : 13;
      const b = a + Math.PI / 16;
      const c = a - Math.PI / 16;
      pts += `<path d="M${cx} ${cy}L${f1(cx + Math.cos(c) * 6)} ${f1(cy + Math.sin(c) * 6)}L${f1(cx + Math.cos(a) * len)} ${f1(cy + Math.sin(a) * len)}L${f1(cx + Math.cos(b) * 6)} ${f1(cy + Math.sin(b) * 6)}Z" fill="${k % 4 === 0 ? "#e8cf94" : "#8a6a2e"}"/>`;
    }
    s += `<g>${pts}<circle cx="${cx}" cy="${cy}" r="38" fill="none" stroke="#c9a45c" stroke-width=".8"/><circle cx="${cx}" cy="${cy}" r="2.5" fill="#121a3a" stroke="#e8cf94"/></g>`;
    s += `<text x="${cx}" y="${cy - 44}" text-anchor="middle" class="ae-n">N</text>`;
  }
  // The reef: a hatched shoal with rock crosses and a gap the route threads.
  s += `<path d="M470 120C520 96 590 104 640 140S690 214 652 236L606 236C584 206 530 210 512 226L470 214C446 180 440 140 470 120Z" fill="url(#ae-hatch)" stroke="#c8553d" stroke-width="1" stroke-dasharray="4 3"/>
    <path d="M500 280C530 268 592 272 640 290S676 340 640 352 540 352 512 330 474 292 500 280Z" fill="url(#ae-hatch)" stroke="#c8553d" stroke-width="1" stroke-dasharray="4 3"/>`;
  for (const [x, y] of [
    [520, 150],
    [560, 132],
    [600, 170],
    [540, 190],
    [620, 204],
    [560, 310],
    [600, 324],
    [530, 300],
    [626, 300],
  ])
    s += `<path d="M${x - 4} ${y}h8M${x} ${y - 4}v8" stroke="#e7a08e" stroke-width="1.3"/>`;
  s += `<text x="560" y="114" text-anchor="middle" class="ae-hazard">Glasriff</text><text x="566" y="376" text-anchor="middle" class="ae-sound">Strömung wechselt</text>`;
  // Soundings: current numbers in the open aether, low near the reef.
  for (let i = 0; i < 70; i++) {
    const x = 30 + r() * 840;
    const y = 30 + r() * 500;
    const near = PORTS.some((p) => Math.hypot(p.x - x, p.y - y) < 46);
    if (near || (x < 310 && y > 452)) continue;
    const reef = Math.hypot(x - 560, y - 230) < 140;
    const v = reef ? 2 + Math.floor(r() * 3) : 8 + Math.floor(r() * 18);
    s += `<text x="${f1(x)}" y="${f1(y)}" class="ae-sound">${v}</text>`;
  }
  // Route: rhumb legs, dashed ahead, solid behind (drawn by update()).
  s += `<path d="${PORTS.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join("")}" fill="none" stroke="#c9a45c" stroke-width="1.6" stroke-dasharray="6 5"/>
    <path id="sailed" fill="none" stroke="#ffcf70" stroke-width="2.6" stroke-linecap="round"/>`;
  // Ports.
  PORTS.forEach((p, i) => {
    let mark = "";
    if (p.kind === "planet")
      mark = `<circle r="17" fill="#3c5a86"/><path d="M0 -17A17 17 0 0 1 0 17A11 17 0 0 0 0 -17Z" fill="#0b1024" opacity=".55"/><ellipse rx="27" ry="6" fill="none" stroke="#e8cf94" stroke-width="1.2" transform="rotate(-14)"/>`;
    else if (p.kind === "light")
      mark = `<circle r="16" fill="url(#ae-sail)"/><path d="M-4 9L-2.5 -7H2.5L4 9Z" fill="#efe2c2"/><path d="M-5 -8H5L0 -13Z" fill="#c8553d"/>`;
    else if (p.kind === "buoys")
      mark = `<circle cx="-8" r="5" fill="#c8553d"/><circle cx="8" r="5" fill="#3f9a6a"/><path d="M-8 5v5M8 5v5" stroke="#e8cf94"/>`;
    else if (p.kind === "mark")
      mark = `<path d="M0 -7L6 4H-6Z" fill="none" stroke="#e8cf94" stroke-width="1.4"/>`;
    else if (p.kind === "station")
      mark = `<ellipse rx="16" ry="7" fill="none" stroke="#e8cf94" stroke-width="3"/><path d="M-16 0H16M0 -7V7" stroke="#e8cf94" stroke-width="1"/><circle r="3" fill="#ffcf70"/>`;
    else
      mark = `<path d="M0 -36A60 60 0 0 1 60 24" fill="none" stroke="#e8cf94" stroke-width="1.2"/><circle r="6" fill="#ffcf70"/>`;
    const below = p.kind === "light" || p.kind === "cape" ? -24 : 34;
    s += `<g class="port" data-port="${i}" transform="translate(${p.x} ${p.y})" tabindex="0" role="button" aria-label="${p.name}, Tag ${p.day}">${mark}
      <text y="${below}" text-anchor="middle" class="ae-port">${p.name}</text>
      <text y="${below + 13}" text-anchor="middle" class="ae-day">Tag ${p.day} · ${p.note}</text></g>`;
  });
  // Cartouche with scale bar.
  s += `<g transform="translate(26 470)"><rect width="264" height="72" fill="#0b1024" stroke="#c9a45c"/><rect x="4" y="4" width="256" height="64" fill="none" stroke="#8a6a2e"/>
    <text x="132" y="24" text-anchor="middle" class="ae-cart">Ätherkarte der Südpassage</text>
    <text x="132" y="40" text-anchor="middle" class="ae-sound">nach den Logbüchern der Morgenwind</text>
    <path d="M24 54h120" stroke="#e8cf94"/><path d="M24 50v8M84 50v8M144 50v8" stroke="#e8cf94"/><path d="M24 54h30M84 54h30" stroke="#e8cf94" stroke-width="4"/>
    <text x="152" y="58" class="ae-sound">${fmt((120 / total) * MILES)} Meilen</text></g>`;
  // The ship: hull, three masts, square sails and the glowing solar wings. Drawn facing east.
  s += `<g id="ship"><circle r="30" fill="url(#ae-sail)"/>
    <path d="M-28 4C-28 4-26 2-22 2H22C26 2 30 0 32 -2L28 9C20 13 -16 13 -24 9Z" fill="#8a6a2e" stroke="#e8cf94" stroke-width="1"/>
    <path d="M-12 2V-24M2 2V-30M16 2V-20" stroke="#e8cf94" stroke-width="1.2"/>
    <path d="M-11.4 -22C-4 -18 -4 -6 -11.4 -2ZM2.6 -28C11 -22 11 -8 2.6 -2ZM16.6 -18C22 -14 22 -6 16.6 -2Z" fill="#ffe2a3"/>
    <path d="M-30 -4C-40 -10 -48 -10 -54 -6C-46 -2 -38 0 -30 0ZM-30 6C-40 12 -48 12 -54 8C-46 4 -38 2 -30 2Z" fill="#ffcf70" opacity=".85"/></g>`;
  $("#chart").innerHTML = s;
}

function drawLog() {
  $("#entries").innerHTML = LOG.map(
    ([day, place, text]) =>
      `<li data-day="${day}"><p class="when"><span class="d">Tag ${day}</span> ${place}</p><p class="what">${text}</p></li>`,
  ).join("");
}

function update(day) {
  const p = at(day);
  const ship = $("#ship");
  ship.setAttribute(
    "transform",
    `translate(${f1(p.x)} ${f1(p.y)}) rotate(${f1(p.course - 90)}) scale(.62)`,
  );
  const done = PORTS.slice(0, p.leg + 1).map((q) => `${q.x} ${q.y}`);
  $("#sailed").setAttribute("d", `M${[...done, `${f1(p.x)} ${f1(p.y)}`].join("L")}`);
  $("#r-day").textContent = day;
  $("#r-course").textContent = String(Math.round(p.course)).padStart(3, "0");
  $("#r-wind").textContent = WIND[p.leg][0];
  $("#r-wind-dir").textContent = WIND[p.leg][1];
  $("#r-dist").textContent = fmt(p.miles);
  let latest = null;
  document.querySelectorAll("#entries li").forEach((li) => {
    const d = Number(li.dataset.day);
    li.classList.toggle("ahead", d > day);
    li.classList.remove("now");
    if (d <= day) latest = li;
  });
  latest?.classList.add("now");
  document
    .querySelectorAll(".port")
    .forEach((g) => g.classList.toggle("passed", PORTS[g.dataset.port].day <= day));
}

drawChart();
drawLog();
const input = $("#day");
input.addEventListener("input", () => update(Number(input.value)));
document.querySelectorAll(".port").forEach((g) => {
  const go = () => {
    input.value = PORTS[g.dataset.port].day;
    update(Number(input.value));
  };
  g.addEventListener("click", go);
  g.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      go();
    }
  });
});
update(Number(input.value));
