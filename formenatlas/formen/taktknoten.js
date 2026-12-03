// Clock-face timetable node system (Taktfahrplan, Swiss "Bahn 2000"): trains meet at hubs on the
// full or half hour, so travel times between hubs are planned just under 30 or 60 minutes.
export const meta = {
  slug: "taktknoten",
  title: "Taktknoten",
  origin: "Taktfahrplan und Knotenprinzip, Schweiz ab 1982, Bahn 2000",
  note: "Fahrzeiten gerundet, zur Illustration",
  rules: [
    "Knoten treffen sich zur vollen oder halben Stunde",
    "Kantenzeit knapp unter 30 oder 60 Minuten",
    "Die Uhr im Knoten zeigt die Symmetrieminute",
  ],
};

// Approximate, rounded travel times for illustration.
const NODES = {
  bs: [90, 70, "Basel", [0, 30]],
  zh: [320, 80, "Zürich", [0, 30], true],
  ol: [180, 150, "Olten", [0, 30]],
  be: [90, 240, "Bern", [0, 30]],
  lu: [290, 230, "Luzern", [0]],
};
const EDGES = [
  ["bs", "zh", 53],
  ["bs", "ol", 24],
  ["ol", "zh", 27],
  ["ol", "be", 26],
  ["ol", "lu", 28],
  ["zh", "lu", 41],
];

function clock(x, y, mins, label, above) {
  const hands = mins
    .map((m) => {
      const a = (m / 60) * 2 * Math.PI - Math.PI / 2;
      return `<path d="M${x} ${y}L${(x + Math.cos(a) * 15).toFixed(1)} ${(y + Math.sin(a) * 15).toFixed(1)}" stroke="#c8102e" stroke-width="3" stroke-linecap="round"/>`;
    })
    .join("");
  return `<circle cx="${x}" cy="${y}" r="20" fill="#fff" stroke="#1d1d1b" stroke-width="3"/>
    ${[0, 15, 30, 45]
      .map((m) => {
        const a = (m / 60) * 2 * Math.PI - Math.PI / 2;
        return `<path d="M${(x + Math.cos(a) * 16).toFixed(1)} ${(y + Math.sin(a) * 16).toFixed(1)}L${(x + Math.cos(a) * 19).toFixed(1)} ${(y + Math.sin(a) * 19).toFixed(1)}" stroke="#1d1d1b" stroke-width="2"/>`;
      })
      .join("")}
    ${hands}<circle cx="${x}" cy="${y}" r="2.5" fill="#1d1d1b"/>
    <text x="${x}" y="${above ? y - 28 : y + 36}" text-anchor="middle" font-family="Inter Tight, sans-serif" font-weight="700" font-size="13" fill="#1d1d1b" stroke="#fbfaf7" stroke-width="4" paint-order="stroke">${label}</text>`;
}

export function draw() {
  const edges = EDGES.map(([a, b, t]) => {
    const [x1, y1] = NODES[a];
    const [x2, y2] = NODES[b];
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#1d1d1b" stroke-width="5"/>
      <rect x="${mx - 15}" y="${my - 10}" width="30" height="20" rx="10" fill="#fbfaf7" stroke="#1d1d1b" stroke-width="1.5"/>
      <text x="${mx}" y="${my + 4.5}" text-anchor="middle" font-family="Geist Mono, monospace" font-size="12" fill="#1d1d1b">${t}′</text>`;
  }).join("");
  const nodes = Object.values(NODES)
    .map(([x, y, l, m, up]) => clock(x, y, m, l, up))
    .join("");
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#fbfaf7"/>${edges}${nodes}</svg>`;
}
