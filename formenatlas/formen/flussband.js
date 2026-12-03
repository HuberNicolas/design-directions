// Flow band after Charles Joseph Minard (1869): the band's width is the quantity, losses peel off
// and turn away. Here: rows through a data pipeline. Numbers are invented.
export const meta = {
  slug: "flussband",
  title: "Flussband",
  origin: "Charles Joseph Minard, Karte des Russlandfeldzugs, 1869",
  rules: [
    "Bandbreite ist die Menge, massstäblich",
    "Verluste biegen ab, in Kontrastfarbe",
    "Zahlen direkt am Band, keine Legende",
  ],
  note: "Zahlen erfunden",
};

const START = 12000;
const STAGES = [
  { x: 80, lost: 1800, why: "Dubletten" },
  { x: 170, lost: 2100, why: "ungültig" },
  { x: 260, lost: 600, why: "ohne Ort" },
];
const K = 0.01; // px per row
const TOP = 60;
const fmt = (n) => n.toLocaleString("de-CH").replace(/’|'/g, "’");

export function draw() {
  let w = START;
  const outline = [
    [10, TOP],
    [390, TOP],
  ];
  const bottom = [];
  let branches = "";
  let prevX = 10;
  for (const s of STAGES) {
    const yb = TOP + w * K;
    bottom.push([prevX, yb], [s.x, yb]);
    w -= s.lost;
    const ya = TOP + w * K;
    const rho = 12;
    const rw = s.lost * K;
    branches += `<path d="M${s.x} ${ya}A${rho + rw} ${rho + rw} 0 0 1 ${s.x + rho + rw} ${yb + rho}V250H${s.x + rho}V${yb + rho}A${rho} ${rho} 0 0 0 ${s.x} ${yb}Z" fill="#1d1d1b"/>
      <text x="${s.x + rho + rw / 2}" y="270" text-anchor="middle" font-family="Geist Mono, monospace" font-size="11" fill="#1d1d1b">−${fmt(s.lost)}</text>
      <text x="${s.x + rho + rw / 2}" y="285" text-anchor="middle" font-family="Source Sans 3, sans-serif" font-size="12" fill="#4a4a46">${s.why}</text>`;
    prevX = s.x;
  }
  const yEnd = TOP + w * K;
  bottom.push([prevX, yEnd], [390, yEnd]);
  const poly = [...outline, ...bottom.reverse()].map((p) => p.join(",")).join(" ");
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#f5efe3"/>
    <polygon points="${poly}" fill="#d6ad72" stroke="#8a6a3c" stroke-width="1"/>
    ${branches}
    <text x="10" y="48" font-family="Geist Mono, monospace" font-size="11" fill="#1d1d1b">${fmt(START)} Zeilen</text>
    <text x="384" y="${TOP + 22}" text-anchor="end" font-family="Geist Mono, monospace" font-size="11" fill="#1d1d1b">${fmt(w)}</text>
    <text x="384" y="${TOP + 37}" text-anchor="end" font-family="Source Sans 3, sans-serif" font-size="12" fill="#1d1d1b">sauber</text></svg>`;
}
