// Polar-area ("coxcomb") diagram after Florence Nightingale (1858): equal angles per month,
// the wedge's area (not its radius) carries the value, series overlaid from largest to smallest.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "nightingale",
  title: "Polardiagramm",
  origin: "Florence Nightingale, 1858",
  rules: [
    "Zwölf gleiche Winkel, einer pro Monat",
    "Fläche trägt den Wert: Radius = √Wert",
    "Reihen überlagert, die grösste hinten",
  ],
  seeded: true,
  note: "Werte erfunden",
};
const MONTHS = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"];
const SERIES = [
  ["#93b5c9", 1],
  ["#d47c6a", 0.45],
  ["#3a3a3a", 0.22],
];

export function draw({ seed = 9 } = {}) {
  const r = rng(seed);
  const cx = 200;
  const cy = 150;
  const base = MONTHS.map(
    (_, i) => 200 + 800 * Math.max(0, Math.sin((i / 12) * Math.PI * 1.4 + r() * 0.6)) + r() * 150,
  );
  const wedge = (i, v, c) => {
    const R = Math.sqrt(v) * k;
    const a1 = (i / 12) * 2 * Math.PI - Math.PI / 2;
    const a2 = ((i + 1) / 12) * 2 * Math.PI - Math.PI / 2;
    return `<path d="M${cx} ${cy}L${f1(cx + R * Math.cos(a1))} ${f1(cy + R * Math.sin(a1))}A${f1(R)} ${f1(R)} 0 0 1 ${f1(cx + R * Math.cos(a2))} ${f1(cy + R * Math.sin(a2))}Z" fill="${c}" stroke="#faf7f0" stroke-width="1"/>`;
  };
  const vals = SERIES.map(([c, share]) => [c, base.map((v) => v * share * (0.7 + r() * 0.6))]);
  const k = 104 / Math.sqrt(Math.max(...vals.flatMap(([, v]) => v)));
  const out = vals.map(([c, v]) => v.map((x, i) => wedge(i, x, c)).join("")).join("");
  const labels = MONTHS.map((m, i) => {
    const a = ((i + 0.5) / 12) * 2 * Math.PI - Math.PI / 2;
    return `<text x="${f1(cx + 122 * Math.cos(a))}" y="${f1(cy + 122 * Math.sin(a) + 4)}" text-anchor="middle" font-family="Crimson Pro, serif" font-size="12" fill="#3a3a3a">${m}</text>`;
  }).join("");
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#faf7f0"/>${out}${labels}</svg>`;
}
