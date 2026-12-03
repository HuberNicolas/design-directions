// Octilinear transit diagram (after the 1933 London Underground diagram by Harry Beck):
// lines only at 0°, 45° and 90°, even station spacing, ticks for stations, rings for interchanges.
export const meta = {
  slug: "metrolinien",
  title: "Metrolinien",
  origin: "Liniennetzplan, Harry Beck, London 1933",
  rules: [
    "Nur 0°, 45° und 90°",
    "Abstände gleichmässig, nicht massstäblich",
    "Striche für Halte, Ringe für Umsteigen",
  ],
};

const LINES = [
  {
    c: "#d62f2f",
    d: [
      [30, 150],
      [120, 150],
      [170, 100],
      [290, 100],
      [340, 50],
    ],
  },
  {
    c: "#2a6fdb",
    d: [
      [60, 40],
      [60, 90],
      [170, 200],
      [370, 200],
    ],
  },
  {
    c: "#1f9d55",
    d: [
      [200, 30],
      [200, 270],
    ],
  },
  {
    c: "#f2a900",
    d: [
      [30, 250],
      [110, 250],
      [170, 190],
      [170, 100],
      [230, 40],
    ],
  },
  {
    c: "#7a3fb0",
    d: [
      [260, 280],
      [260, 230],
      [320, 170],
      [370, 170],
    ],
  },
];
const RINGS = [
  [170, 100],
  [200, 100],
  [200, 200],
  [170, 200],
  [260, 200],
];

function ticks(pts, color) {
  let out = "";
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[i + 1];
    const len = Math.hypot(x2 - x1, y2 - y1);
    const n = Math.floor(len / 30);
    const nx = -(y2 - y1) / len;
    const ny = (x2 - x1) / len;
    for (let k = 1; k < n; k++) {
      const x = x1 + ((x2 - x1) * k) / n;
      const y = y1 + ((y2 - y1) * k) / n;
      out += `<path d="M${x} ${y}l${nx * 7} ${ny * 7}" stroke="${color}" stroke-width="4"/>`;
    }
  }
  return out;
}

export function draw() {
  const lines = LINES.map(
    (l) =>
      `<polyline points="${l.d.map((p) => p.join(",")).join(" ")}" fill="none" stroke="${l.c}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>${ticks(l.d, l.c)}`,
  ).join("");
  const rings = RINGS.map(
    ([x, y]) =>
      `<circle cx="${x}" cy="${y}" r="8" fill="#fff" stroke="#1a1a1a" stroke-width="3.5"/>`,
  ).join("");
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#fbfaf7"/>${lines}${rings}</svg>`;
}
