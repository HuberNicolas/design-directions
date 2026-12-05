// Chladni figure: sand on a square metal plate that is bowed into resonance. The sand runs from the
// moving parts to the nodal lines, where the plate stands still. Ritz's approximation for a free
// square plate: cos(nπx) cos(mπy) ± cos(mπx) cos(nπy) = 0. The seed picks the mode (n, m, sign).
import { rng } from "./rng.js";
import { contour, pathOf } from "./kontur.js";

export const meta = {
  slug: "chladni",
  title: "Chladni-Figur",
  origin: "Ernst Florens Friedrich Chladni, Entdeckungen über die Theorie des Klanges, 1787",
  rules: [
    "Der Sand liegt, wo die Platte ruht: auf den Knotenlinien",
    "Jede Tonhöhe hat ihre eigene Figur",
    "Die Figur hat die Symmetrie der Platte",
  ],
  seeded: true,
};

export function draw({ seed = 12 } = {}) {
  const r = rng(seed);
  r();
  let n = 1 + Math.floor(r() * 7);
  let m = 1 + Math.floor(r() * 7);
  if (m === n) m = n + 2;
  if (m < n) [m, n] = [n, m];
  const sign = r() < 0.5 ? 1 : -1;
  const N = 150;
  const v = new Float64Array((N + 1) * (N + 1));
  for (let j = 0; j <= N; j++)
    for (let i = 0; i <= N; i++) {
      const x = i / N;
      const y = j / N;
      v[j * (N + 1) + i] =
        Math.cos(n * Math.PI * x) * Math.cos(m * Math.PI * y) +
        sign * Math.cos(m * Math.PI * x) * Math.cos(n * Math.PI * y);
    }
  const S = 264;
  const ox = 68;
  const oy = 18;
  const d = pathOf(contour(v, N, N, 1e-9), ([i, j]) => [ox + (i / N) * S, oy + (j / N) * S], 1);
  // Sand as three dotted passes of different grain over the same nodal lines.
  const pass = (w, gap, off, c) =>
    `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-dasharray="0 ${gap}" stroke-dashoffset="${off}"/>`;
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#181a1d"/>
    <defs><clipPath id="fa-chladni-plate"><rect x="${ox}" y="${oy}" width="${S}" height="${S}"/></clipPath></defs>
    <rect x="${ox}" y="${oy}" width="${S}" height="${S}" fill="#3a3d42"/>
    <g fill="none" stroke-linecap="round" clip-path="url(#fa-chladni-plate)">
      ${pass(4.2, 3.1, 0, "#cdbf9c")}${pass(2.6, 2.3, 1.1, "#e9dfc4")}${pass(1.4, 1.7, 0.4, "#f7f0dc")}
    </g>
    <rect x="${ox}" y="${oy}" width="${S}" height="${S}" fill="none" stroke="#5a5e65" stroke-width="1.5"/>
    <circle cx="${ox + S / 2}" cy="${oy + S / 2}" r="5" fill="#8a8f97" stroke="#181a1d" stroke-width="1.5"/>
    <text x="14" y="30" font-family="Source Sans 3, sans-serif" font-size="11" fill="#cdbf9c">n = ${n}</text>
    <text x="14" y="45" font-family="Source Sans 3, sans-serif" font-size="11" fill="#cdbf9c">m = ${m}</text>
    <text x="14" y="60" font-family="Source Sans 3, sans-serif" font-size="11" fill="#cdbf9c">${sign > 0 ? "plus" : "minus"}</text></svg>`;
}
