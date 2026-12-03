// Parliament hemicycle: every seat a dot, rows of growing length, parties filled in order from
// left to right by angle. A dashed line marks the absolute majority. Parties and seats invented.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "parlament",
  title: "Parlamentshalbrund",
  origin: "Sitzverteilung als Halbkreis, nach der Sitzordnung im Plenarsaal",
  rules: [
    "Ein Punkt pro Sitz",
    "Fraktionen nach Winkel, von links nach rechts",
    "Die Mehrheitslinie steht in der Mitte",
  ],
  seeded: true,
  note: "Fraktionen und Sitze erfunden",
};
const COLORS = ["#7b4ea3", "#2f6db5", "#3b9a8f", "#9aa53a", "#e0a32e", "#d0632f", "#a8323a"];
const NAMES = ["A", "B", "C", "D", "E", "F", "G"];

export function draw({ seed = 4 } = {}) {
  const r = rng(seed);
  const N = 200;
  const weights = COLORS.map(() => 0.2 + r());
  const sum = weights.reduce((a, b) => a + b, 0);
  const seats = weights.map((w) => Math.floor((w / sum) * N));
  let left = N - seats.reduce((a, b) => a + b, 0);
  for (let i = 0; left > 0; i = (i + 1) % seats.length, left--) seats[i]++;
  const cx = 200;
  const cy = 250;
  const R0 = 78;
  const R1 = 186;
  const rows = 8;
  const radii = Array.from({ length: rows }, (_, i) => R0 + ((R1 - R0) * i) / (rows - 1));
  const total = radii.reduce((a, b) => a + b, 0);
  const perRow = radii.map((rr) => Math.round((N * rr) / total));
  perRow[rows - 1] += N - perRow.reduce((a, b) => a + b, 0);
  const all = [];
  radii.forEach((rr, i) => {
    for (let k = 0; k < perRow[i]; k++) {
      const a = Math.PI - (Math.PI * (k + 0.5)) / perRow[i];
      all.push([a, cx + rr * Math.cos(a), cy - rr * Math.sin(a)]);
    }
  });
  all.sort((p, q) => q[0] - p[0]);
  let p = 0;
  let used = 0;
  const dots = all
    .map(([, x, y]) => {
      while (used >= seats[p]) {
        p++;
        used = 0;
      }
      used++;
      return `<circle cx="${f1(x)}" cy="${f1(y)}" r="5.3" fill="${COLORS[p]}"/>`;
    })
    .join("");
  const legend = seats
    .map(
      (s, i) =>
        `<g transform="translate(${30 + i * 50} 284)"><circle cx="0" cy="-4" r="5" fill="${COLORS[i]}"/><text x="9" y="0" font-family="Geist Mono, monospace" font-size="11" fill="#1d1d1b">${NAMES[i]} ${s}</text></g>`,
    )
    .join("");
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#f6f4ef"/>${dots}
    <path d="M200 52V252" stroke="#1d1d1b" stroke-width="1.2" stroke-dasharray="3 3"/>
    <text x="200" y="238" text-anchor="middle" font-family="Inter Tight, sans-serif" font-weight="700" font-size="22" fill="#1d1d1b">${N}</text>
    <text x="200" y="44" text-anchor="middle" font-family="Source Sans 3, sans-serif" font-size="11" fill="#55524b">Mehrheit ${N / 2 + 1}</text>${legend}</svg>`;
}
