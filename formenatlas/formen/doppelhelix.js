// DNA double helix: two phase-shifted strands, base-pair rungs (A–T, C–G), the back strand paler.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "doppelhelix",
  title: "Doppelhelix",
  origin: "Struktur der DNA, Watson, Crick, Franklin, Wilkins, 1953",
  rules: [
    "Zwei gegenläufige Stränge, um 180° versetzt",
    "Sprossen paaren A mit T, C mit G",
    "Hinterer Strang blasser: Tiefe ohne Schatten",
  ],
  seeded: true,
};
const PAIR = {
  A: ["#2e9d48", "#d33a2f"],
  T: ["#d33a2f", "#2e9d48"],
  C: ["#2a62c9", "#1a1a1a"],
  G: ["#1a1a1a", "#2a62c9"],
};

export function draw({ seed = 3 } = {}) {
  const r = rng(seed);
  const amp = 70;
  const cy = 150;
  const k = (2 * Math.PI) / 170;
  const strand = (phase) => {
    let d = "";
    for (let x = 10; x <= 390; x += 2)
      d += `${d ? "L" : "M"}${x} ${f1(cy + amp * Math.sin(k * x + phase))}`;
    return d;
  };
  let rungs = "";
  for (let x = 18; x <= 382; x += 11) {
    const y1 = cy + amp * Math.sin(k * x);
    const y2 = cy + amp * Math.sin(k * x + Math.PI);
    const b = "ACGT"[Math.floor(r() * 4)];
    const [c1, c2] = PAIR[b];
    const ym = (y1 + y2) / 2;
    const front = Math.cos(k * x) > 0;
    rungs += `<path d="M${x} ${f1(y1)}V${f1(ym)}" stroke="${c1}" stroke-width="4" opacity="${front ? 1 : 0.45}"/><path d="M${x} ${f1(ym)}V${f1(y2)}" stroke="${c2}" stroke-width="4" opacity="${front ? 1 : 0.45}"/>`;
  }
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#f7f6f2"/>
    <path d="${strand(Math.PI)}" fill="none" stroke="#9aa3ad" stroke-width="7" stroke-linecap="round"/>
    ${rungs}
    <path d="${strand(0)}" fill="none" stroke="#2b3440" stroke-width="7" stroke-linecap="round"/></svg>`;
}
