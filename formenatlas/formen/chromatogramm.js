// Sanger sequencing chromatogram: four coloured traces, one peak per base, base calls on top.
// Colour convention of capillary sequencers: A green, C blue, G black, T red.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "chromatogramm",
  title: "DNA-Chromatogramm",
  origin: "Sanger-Sequenzierung, Kapillar-Sequenzer ab den 1990er-Jahren",
  rules: [
    "Vier Spuren, eine Farbe pro Base",
    "Ein Peak pro Position, Höhe schwankt",
    "Basenaufrufe in Spurfarbe darüber",
  ],
  seeded: true,
};
const COL = { A: "#2e9d48", C: "#2a62c9", G: "#1a1a1a", T: "#d33a2f" };

export function draw({ seed = 7 } = {}) {
  const r = rng(seed);
  const n = 26;
  const seq = Array.from({ length: n }, () => "ACGT"[Math.floor(r() * 4)]);
  const peaks = seq.map((b, i) => ({
    b,
    x: 20 + i * 14.5 + (r() - 0.5) * 3,
    h: 90 + r() * 110,
    w: 4.5 + r() * 1.5,
  }));
  const traces = Object.keys(COL)
    .map((base) => {
      let d = "";
      for (let x = 10; x <= 395; x += 1.5) {
        let y = 0;
        for (const p of peaks) {
          const amp = p.b === base ? p.h : p.h * 0.05 * r();
          y += amp * Math.exp(-((x - p.x) ** 2) / (2 * p.w * p.w));
        }
        d += `${d ? "L" : "M"}${f1(x)} ${f1(270 - Math.min(y, 215))}`;
      }
      return `<path d="${d}" fill="none" stroke="${COL[base]}" stroke-width="1.6" stroke-linejoin="round"/>`;
    })
    .join("");
  const calls = peaks
    .map(
      (p) =>
        `<text x="${f1(p.x)}" y="38" text-anchor="middle" font-family="Geist Mono, monospace" font-size="12" font-weight="600" fill="${COL[p.b]}">${p.b}</text>`,
    )
    .join("");
  const ticks = peaks
    .filter((_, i) => i % 10 === 0)
    .map(
      (p, i) =>
        `<text x="${f1(p.x)}" y="20" text-anchor="middle" font-family="Geist Mono, monospace" font-size="9" fill="#6b6b6b">${i * 10 + 1}</text>`,
    )
    .join("");
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#fff"/>${ticks}${calls}${traces}<path d="M10 270.5H395" stroke="#999"/></svg>`;
}
