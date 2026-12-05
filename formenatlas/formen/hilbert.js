// Hilbert curve: one unbroken line that visits every cell of a 2ⁿ × 2ⁿ grid, never crossing itself.
// Each order replaces every cell by the four-cell U of the order before, turned so the ends meet.
// Points close on the line stay close in the square, which is why it orders maps and databases.
// The colour runs along the line; the seed picks the order and the palette.
import { rng } from "./rng.js";

export const meta = {
  slug: "hilbert",
  title: "Hilbert-Kurve",
  origin: "David Hilbert, 1891, nach Giuseppe Peano, 1890",
  rules: [
    "Eine einzige Linie besucht jedes Feld genau einmal",
    "Jede Stufe setzt vier gedrehte Kopien der vorigen zusammen",
    "Was auf der Linie nah ist, liegt auch im Quadrat nah",
  ],
  seeded: true,
};

const PALETTES = [
  ["#1e3d59", "#2b6777", "#3f8f8a", "#7dbb86", "#d6c55a", "#f0953a", "#e0583c", "#a8324a"],
  ["#2d1e3e", "#4b2c6b", "#6f3f8f", "#9a5aa5", "#c27aa8", "#e09fa0", "#f1c49a", "#f6e7a8"],
  ["#14213d", "#14213d", "#3a3f58", "#3a3f58", "#fca311", "#fca311", "#c1121f", "#c1121f"],
];

function d2xy(n, d) {
  let x = 0;
  let y = 0;
  let t = d;
  for (let s = 1; s < n; s *= 2) {
    const rx = 1 & (t >> 1);
    const ry = 1 & (t ^ rx);
    if (ry === 0) {
      if (rx === 1) {
        x = s - 1 - x;
        y = s - 1 - y;
      }
      [x, y] = [y, x];
    }
    x += s * rx;
    y += s * ry;
    t >>= 2;
  }
  return [x, y];
}

// Path of an order-o curve in a square at (x0, y0) with side size, cut into parts.
function curve(o, x0, y0, size, parts) {
  const n = 1 << o;
  const c = size / n;
  const out = Array.from({ length: parts }, () => "");
  for (let d = 0; d < n * n; d++) {
    const [x, y] = d2xy(n, d);
    const px = +(x0 + (x + 0.5) * c).toFixed(1);
    const py = +(y0 + size - (y + 0.5) * c).toFixed(1);
    const p = Math.floor((d * parts) / (n * n));
    const prev = Math.floor(((d - 1) * parts) / (n * n));
    if (d === 0 || p !== prev) {
      if (d > 0) out[prev] += `L${px} ${py}`;
      out[p] += `M${px} ${py}`;
    } else out[p] += `L${px} ${py}`;
  }
  return out;
}

export function draw({ seed = 8 } = {}) {
  const r = rng(seed);
  r();
  const order = 4 + Math.floor(r() * 3);
  const pal = PALETTES[Math.floor(r() * PALETTES.length)];
  const main = curve(order, 14, 14, 272, pal.length)
    .map((d, i) => `<path d="${d}" stroke="${pal[i]}"/>`)
    .join("");
  let small = "";
  for (let o = 1; o <= 3; o++) {
    const y = 14 + (o - 1) * 92;
    small += `<rect x="314" y="${y}" width="72" height="72" fill="none" stroke="#c9c3b5" stroke-width="0.8"/><path d="${curve(o, 314, y, 72, 1)[0]}" stroke="#2a2a2a"/>
      <text x="350" y="${y + 84}" text-anchor="middle" font-family="Source Sans 3, sans-serif" font-size="9" fill="#6a665d">Stufe ${o}</text>`;
  }
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#f5f2ea"/>
    <g fill="none" stroke-width="${[0, 0, 0, 0, 3.2, 2.2, 1.3][order]}" stroke-linecap="square" stroke-linejoin="miter">${main}</g>
    <g fill="none" stroke-width="1.4">${small}</g>
    <text x="14" y="296" font-family="Source Sans 3, sans-serif" font-size="9" fill="#6a665d">Stufe ${order}: ${(1 << order) ** 2} Felder</text></svg>`;
}
