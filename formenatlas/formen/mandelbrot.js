// Mandelbrot set as a contour map: z → z² + c from z = 0, the height is how slowly a point escapes
// (the logarithm of the Green potential), the bands are its level lines, the set itself is black.
// The seed picks the full view or a zoom onto a small copy of the set on the real axis.
import { rng } from "./rng.js";
import { contour, pathOf } from "./kontur.js";

export const meta = {
  slug: "mandelbrot",
  title: "Mandelbrot-Menge",
  origin: "Benoît Mandelbrot, 1980; erste Bilder von Brooks und Matelski, 1978",
  rules: [
    "Eine Regel: z → z² + c, beginnend bei null",
    "Schwarz bleibt beschränkt, die Bänder zeigen, wie schnell ein Punkt flieht",
    "Am Rand wiederholt sich die Figur in immer kleineren Kopien",
  ],
  seeded: true,
};

const VIEWS = [
  ["Gesamtansicht", -0.65, 0, 3.4, 120],
  ["Kleine Kopie bei −1,76", -1.762, 0, 0.05, 300],
];
const RAMP = [
  "#0f1b2d",
  "#14284a",
  "#1b3a66",
  "#255181",
  "#336b98",
  "#4a86aa",
  "#6aa2b8",
  "#93bec4",
  "#c0d8cf",
  "#e6ecd9",
  "#f6efd6",
];

export function draw({ seed = 2 } = {}) {
  const r = rng(seed);
  r();
  const v = r() < 0.6 ? 0 : 1;
  const [name, cx, cy, w, maxIt] = VIEWS[v];
  const nx = 200;
  const ny = 150;
  const h = (w * ny) / nx;
  const field = new Float64Array((nx + 1) * (ny + 1));
  const finite = [];
  for (let j = 0; j <= ny; j++)
    for (let i = 0; i <= nx; i++) {
      const re = cx - w / 2 + (i / nx) * w;
      const im = cy + h / 2 - (j / ny) * h;
      let x = 0;
      let y = 0;
      let n = 0;
      while (n < maxIt && x * x + y * y < 1e6) {
        const t = x * x - y * y + re;
        y = 2 * x * y + im;
        x = t;
        n++;
      }
      let val = Infinity;
      if (n < maxIt) {
        // Green potential G = log|z| / 2^n; its negative logarithm grows towards the set.
        val = -Math.log(Math.log(x * x + y * y) / 2) + n * Math.LN2;
        finite.push(val);
      }
      field[j * (nx + 1) + i] = val;
    }
  finite.sort((a, b) => a - b);
  const top = finite.at(-1) + 1;
  // Border forced low so every level line closes; the set sits above every level.
  for (let j = 0; j <= ny; j++)
    for (let i = 0; i <= nx; i++) {
      const k = j * (nx + 1) + i;
      if (field[k] === Infinity) field[k] = top;
      if (i === 0 || j === 0 || i === nx || j === ny) field[k] = -1e9;
    }
  const levels = RAMP.map((_, k) => finite[Math.floor(((k + 0.5) / RAMP.length) * finite.length)]);
  levels.push(top - 0.5);
  const map = ([i, j]) => [(i / nx) * 400, (j / ny) * 300];
  let bands = "";
  levels.forEach((L, k) => {
    const d = pathOf(contour(field, nx, ny, L), map, v ? 2.2 : 1.2);
    const fill = k < RAMP.length ? RAMP[k] : "#050608";
    if (d)
      bands += `<path d="${d}" fill="${fill}" stroke="${k < RAMP.length ? "#0b1220" : "none"}" stroke-width="0.5" fill-rule="nonzero"/>`;
  });
  const scale = w < 0.1 ? `Breite ${String(w).replace(".", ",")}` : "−2,35 bis 1,05";
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#0b1220"/>${bands}
    <rect x="10" y="270" width="${name.length * 5.6 + 70}" height="20" fill="#0b1220" opacity="0.8"/>
    <text x="16" y="284" font-family="Source Sans 3, sans-serif" font-size="11" fill="#e6ecd9">${name} · ${scale}</text></svg>`;
}
