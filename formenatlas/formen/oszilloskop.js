// Lissajous figure on an oscilloscope in X–Y mode: two sine signals, frequency ratio a:b and
// phase δ decide the figure. Graticule 10 × 8 divisions, green P31 phosphor.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "oszilloskop",
  title: "Lissajous-Figur",
  origin: "Jules Antoine Lissajous, 1857; Oszilloskop im X-Y-Betrieb",
  rules: [
    "x = sin(a·t + δ), y = sin(b·t)",
    "Verhältnis a:b bestimmt die Schleifen",
    "Raster 10 × 8 Teilungen, Mittelachsen fein unterteilt",
  ],
  seeded: true,
};
const RATIOS = [
  [1, 2],
  [3, 2],
  [3, 4],
  [5, 4],
  [2, 3],
  [5, 6],
];

export function draw({ seed = 6 } = {}) {
  const r = rng(seed);
  const [a, b] = RATIOS[Math.floor(r() * RATIOS.length)];
  // The figure collapses into an open curve when b·δ is an odd multiple of 90°. Keep b·δ within
  // ±54° of a multiple of 180°, so every seed draws open loops.
  const phase = (r() * 0.6 - 0.3) * Math.PI;
  const delta = (phase + 2 * Math.PI) / b;
  const X = 40;
  const Y = 22;
  const D = 32;
  let grat = "";
  for (let i = 0; i <= 10; i++)
    grat += `<path d="M${X + i * D} ${Y}V${Y + 8 * D}" stroke="#24452f" stroke-width="1"/>`;
  for (let j = 0; j <= 8; j++)
    grat += `<path d="M${X} ${Y + j * D}H${X + 10 * D}" stroke="#24452f" stroke-width="1"/>`;
  for (let k = 0; k <= 50; k++)
    grat += `<path d="M${X + k * 6.4} ${Y + 4 * D - 3}v6" stroke="#2f5c3e"/>`;
  for (let k = 0; k <= 40; k++)
    grat += `<path d="M${X + 5 * D - 3} ${Y + k * 6.4}h6" stroke="#2f5c3e"/>`;
  let d = "";
  for (let i = 0; i <= 1600; i++) {
    const t = (i / 1600) * 2 * Math.PI;
    d += `${d ? "L" : "M"}${f1(X + 5 * D + 3.4 * D * Math.sin(a * t + delta))} ${f1(Y + 4 * D - 3.2 * D * Math.sin(b * t))}`;
  }
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#0b120e"/>
    <rect x="${X - 8}" y="${Y - 8}" width="${10 * D + 16}" height="${8 * D + 16}" rx="14" fill="#0f1c14"/>${grat}
    <path d="${d}" fill="none" stroke="#6dfb9b" stroke-width="5" opacity=".14"/>
    <path d="${d}" fill="none" stroke="#8dffb4" stroke-width="1.5"/>
    <text x="${X}" y="294" font-family="Geist Mono, monospace" font-size="11" fill="#7fd99c">X-Y  ${a}:${b}  δ ${Math.round((delta * 180) / Math.PI) % 360}°</text></svg>`;
}
