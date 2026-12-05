// Penrose tiling (P3) with thick and thin rhombs, built by deflation: a wheel of ten Robinson
// triangles is cut again and again by the golden ratio. Each rhomb is two triangles joined at their
// base, so only the two outer sides of each triangle are stroked.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "penrose",
  title: "Penrose-Parkett",
  origin: "Roger Penrose, 1974",
  rules: [
    "Zwei Rauten: die dicke mit 72°, die dünne mit 36°",
    "Nie periodisch, aber überall fünfzählig",
    "Entsteht durch wiederholtes Teilen im Goldenen Schnitt",
  ],
  seeded: true,
};

const PHI = (1 + Math.sqrt(5)) / 2;
const PALETTES = [
  ["#1f3a5f", "#e6c35c", "#f4efe2"],
  ["#7a2e2a", "#e9dcc3", "#f4efe2"],
  ["#20463a", "#d7b56d", "#f1ece0"],
  ["#2b2b2b", "#c9c2b2", "#f6f3ec"],
];

export function draw({ seed = 11 } = {}) {
  const r = rng(seed);
  const rot = r() * 36;
  const [thick, thin, line] = PALETTES[Math.floor(r() * PALETTES.length)];
  const R = 330;
  // Triangles as [kind, A, B, C], points as [x, y]; kind 0 thin, 1 thick.
  let tris = [];
  for (let i = 0; i < 10; i++) {
    const b = ((2 * i - 1) * Math.PI) / 10 + (rot * Math.PI) / 180;
    const c = ((2 * i + 1) * Math.PI) / 10 + (rot * Math.PI) / 180;
    let B = [R * Math.cos(b), R * Math.sin(b)];
    let C = [R * Math.cos(c), R * Math.sin(c)];
    if (i % 2 === 0) [B, C] = [C, B];
    tris.push([0, [0, 0], B, C]);
  }
  const lerp = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  for (let k = 0; k < 6; k++) {
    const next = [];
    for (const [kind, A, B, C] of tris) {
      if (kind === 0) {
        const P = lerp(A, B, 1 / PHI);
        next.push([0, C, P, B], [1, P, C, A]);
      } else {
        const Q = lerp(B, A, 1 / PHI);
        const Rr = lerp(B, C, 1 / PHI);
        next.push([1, Rr, C, A], [1, Q, Rr, B], [0, Rr, Q, A]);
      }
    }
    tris = next;
  }
  const ox = (r() - 0.5) * 120;
  const oy = (r() - 0.5) * 80;
  const inView = ([, A, B, C]) =>
    [A, B, C].some(([x, y]) => Math.abs(x + ox) < 215 && Math.abs(y + oy) < 165);
  const pt = ([x, y]) => `${f1(x)} ${f1(y)}`;
  const fill = ["", ""];
  let edges = "";
  for (const [kind, A, B, C] of tris.filter(inView)) {
    fill[kind] += `M${pt(A)}L${pt(B)}L${pt(C)}Z`;
    edges += `M${pt(C)}L${pt(A)}L${pt(B)}`;
  }
  const fills = [thin, thick]
    .map((c, k) => `<path d="${fill[k]}" fill="${c}" stroke="${c}" stroke-width="0.6"/>`)
    .join("");
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="${line}"/>
    <g transform="translate(${f1(200 + ox)} ${f1(150 + oy)})">${fills}<path d="${edges}" fill="none" stroke="${line}" stroke-width="1.6" stroke-linejoin="round"/></g></svg>`;
}
