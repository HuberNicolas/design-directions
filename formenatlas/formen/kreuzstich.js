// Cross-stitch on Aida cloth: a motif on a square grid, mirrored on both axes like folk embroidery
// samplers. Every cell is one X of two diagonal stitches, the top stitch always in the same
// direction. Two thread colours and a border.
import { rng } from "./rng.js";

export const meta = {
  slug: "kreuzstich",
  title: "Kreuzstich",
  origin: "Mustertücher der Volksstickerei, seit dem 16. Jahrhundert",
  rules: [
    "Ein Kreuz pro Gewebeloch, auf festem Raster",
    "Der obere Stich liegt immer gleich",
    "Motiv gespiegelt um beide Achsen",
  ],
  seeded: true,
};

const PALETTES = [
  ["#b3202a", "#1f3f73"],
  ["#b3202a", "#2c6b3f"],
  ["#1f3f73", "#c58a1c"],
  ["#7a1f3d", "#2c6b3f"],
];

export function draw({ seed = 3 } = {}) {
  const r = rng(seed);
  const C = 9;
  const N = 15; // motif size, odd so it has a centre
  const h = (N + 1) / 2;
  const [main, second] = PALETTES[Math.floor(r() * PALETTES.length)];
  // One quarter, symmetric along its diagonal too, grown from the centre so the motif holds together.
  const q = Array.from({ length: h }, () => Array(h).fill(0));
  q[0][0] = 1;
  for (let step = 0; step < 900; step++) {
    const i = Math.floor(r() * h);
    const j = Math.floor(r() * (i + 1));
    const nb =
      (q[i - 1]?.[j] || 0) + (q[i]?.[j - 1] || 0) + (q[i + 1]?.[j] || 0) + (q[i]?.[j + 1] || 0);
    if (nb === 1 && !q[i][j] && r() < 0.35) q[i][j] = q[j][i] = i + j > h ? 2 : 1;
  }
  const cells = [];
  for (let i = 0; i < N; i++)
    for (let j = 0; j < N; j++) {
      const v = q[Math.abs(i - h + 1)][Math.abs(j - h + 1)];
      if (v) cells.push([i, j, v === 1 ? main : second]);
    }
  const W = 400;
  const H = 300;
  const cols = Math.floor(W / C);
  const rows = Math.floor(H / C);
  const ox = (W - cols * C) / 2;
  const oy = (H - rows * C) / 2;
  let holes = "";
  for (let y = 0; y <= rows; y++)
    for (let x = 0; x <= cols; x++)
      holes += `<rect x="${ox + x * C - 0.9}" y="${oy + y * C - 0.9}" width="1.8" height="1.8" fill="#d8d0bd"/>`;
  const stitch = (gx, gy, c) => {
    const x = ox + gx * C;
    const y = oy + gy * C;
    return `<path d="M${x + 1} ${y + C - 1}L${x + C - 1} ${y + 1}" stroke="${c}" stroke-width="2.6" stroke-linecap="round" opacity=".88"/><path d="M${x + 1} ${y + 1}L${x + C - 1} ${y + C - 1}" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>`;
  };
  let xs = "";
  const reps = [
    [Math.floor(cols / 2) - 22, Math.floor(rows / 2) - 7],
    [Math.floor(cols / 2) - 7, Math.floor(rows / 2) - 7],
    [Math.floor(cols / 2) + 8, Math.floor(rows / 2) - 7],
  ];
  for (const [bx, by] of reps) for (const [i, j, c] of cells) xs += stitch(bx + j, by + i, c);
  for (let x = 2; x < cols - 2; x++)
    if (x % 4 !== 1) {
      xs += stitch(x, 3, main) + stitch(x, rows - 4, main);
    }
  for (let x = 3; x < cols - 2; x += 4) xs += stitch(x, 5, second) + stitch(x, rows - 6, second);
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#f3eee2"/>${holes}${xs}</svg>`;
}
