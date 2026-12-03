// Tartan: one thread count (sett) used for both warp and weft, mirrored at its pivots. Woven in
// 2/2 twill, so where stripes cross each colour shows on half the threads, in diagonal steps.
// The setts here are invented, not registered tartans.
import { rng } from "./rng.js";

export const meta = {
  slug: "tartan",
  title: "Tartan",
  origin: "Schottische Weberei; Clan-Setts gesammelt ab dem frühen 19. Jahrhundert",
  rules: [
    "Kette und Schuss folgen derselben Fadenzählung",
    "Das Sett spiegelt sich an seinen Drehpunkten",
    "Köperbindung 2/2: Kreuzungen mischen sich diagonal",
  ],
  seeded: true,
  note: "Fadenzählungen erfunden",
};
const PALETTES = [
  ["#1d3b2a", "#1d2a4a", "#a8282c", "#141414", "#d8b43a"],
  ["#7a1f24", "#141414", "#1f3f6b", "#e9e1cc", "#3e6b3b"],
  ["#2d4f6c", "#e9e1cc", "#6b3b5a", "#141414", "#c98c2e"],
];
const COUNTS = [4, 6, 8, 12, 18, 24, 32, 44];

export function draw({ seed = 3 } = {}) {
  const r = rng(seed);
  const pal = PALETTES[Math.floor(r() * PALETTES.length)];
  const half = Array.from({ length: 5 + Math.floor(r() * 2) }, (_, i) => [
    pal[i === 0 ? 0 : Math.floor(r() * pal.length)],
    COUNTS[Math.floor(r() * COUNTS.length)],
  ]);
  const sett = [...half, ...half.slice(1, -1).reverse()];
  const px = 1.15;
  const stripes = [];
  let pos = 0;
  while (pos < 420)
    for (const [c, n] of sett) {
      stripes.push([pos, n * px, c]);
      pos += n * px;
    }
  const warp = stripes
    .map(
      ([p, w, c]) =>
        `<rect x="${p.toFixed(2)}" y="0" width="${(w + 0.6).toFixed(2)}" height="300" fill="${c}"/>`,
    )
    .join("");
  const weft = stripes
    .map(
      ([p, w, c]) =>
        `<rect x="0" y="${p.toFixed(2)}" width="400" height="${(w + 0.6).toFixed(2)}" fill="${c}"/>`,
    )
    .join("");
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><defs>
    <pattern id="fa-tartan-twill" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="2" height="4" fill="#fff"/></pattern>
    <mask id="fa-tartan-mask"><rect width="400" height="300" fill="url(#fa-tartan-twill)"/></mask></defs>
    ${warp}<g mask="url(#fa-tartan-mask)">${weft}</g></svg>`;
}
