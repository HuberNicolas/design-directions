// Electrocardiogram on pink grid paper: 1 mm = 4 px, 25 mm/s, 10 mm/mV, PQRST complex per beat,
// with the 1 mV calibration pulse at the start of the strip.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "ekg",
  title: "EKG-Streifen",
  origin: "Elektrokardiogramm, Willem Einthoven, 1903",
  rules: [
    "Raster 1 mm fein, 5 mm kräftig",
    "25 mm/s, 10 mm pro Millivolt",
    "P, QRS, T: der Rhythmus ist die Form",
  ],
  seeded: true,
};
const G = (t, mu, s, a) => a * Math.exp(-((t - mu) ** 2) / (2 * s * s));
const beat = (t) =>
  G(t, 0.1, 0.025, 0.15) +
  G(t, 0.2, 0.01, -0.1) +
  G(t, 0.23, 0.012, 1.4) +
  G(t, 0.26, 0.012, -0.3) +
  G(t, 0.45, 0.045, 0.3);

export function draw({ seed = 2 } = {}) {
  const r = rng(seed);
  let grid = "";
  for (let x = 0; x <= 400; x += 4)
    grid += `<path d="M${x} 0V300" stroke="${x % 20 ? "#f5c1c1" : "#e58f8f"}" stroke-width="${x % 20 ? 0.5 : 1}"/>`;
  for (let y = 0; y <= 300; y += 4)
    grid += `<path d="M0 ${y}H400" stroke="${y % 20 ? "#f5c1c1" : "#e58f8f"}" stroke-width="${y % 20 ? 0.5 : 1}"/>`;
  const base = 180;
  const mv = 40;
  let d = `M0 ${base}H12V${base - mv}H32V${base}H44`;
  const starts = [];
  let s = 0.12;
  while (s < 3.6) {
    starts.push(s);
    s += 0.8 + (r() - 0.5) * 0.06;
  }
  for (let x = 44; x <= 400; x += 1) {
    const t = (x - 44) / 100;
    let v = 0;
    for (const b of starts) if (t >= b - 0.1 && t < b + 0.8) v += beat(t - b);
    d += `L${x} ${f1(base - v * mv + (r() - 0.5) * 0.6)}`;
  }
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#fdecec"/>${grid}
    <path d="${d}" fill="none" stroke="#1a1a1a" stroke-width="1.7" stroke-linejoin="round"/>
    <text x="8" y="26" font-family="Geist Mono, monospace" font-size="13" font-weight="600" fill="#1a1a1a">II</text>
    <text x="392" y="290" text-anchor="end" font-family="Geist Mono, monospace" font-size="11" fill="#1a1a1a">25 mm/s  10 mm/mV</text></svg>`;
}
