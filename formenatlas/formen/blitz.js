// Lightning: a jagged main channel that forks, every fork thinner and shorter than its parent.
// The same branching shows in Lichtenberg figures burnt into wood or acrylic.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "blitz",
  title: "Blitz",
  origin: "Lichtenberg-Figuren, Georg Christoph Lichtenberg, 1777",
  rules: [
    "Ein Hauptkanal, zickzack nach unten",
    "Äste zweigen ab, dünner und kürzer",
    "Kein Ast wird breiter als sein Stamm",
  ],
  seeded: true,
};

export function draw({ seed = 21 } = {}) {
  const r = rng(seed);
  const segs = [];
  function grow(x, y, a, w, depth, steps) {
    for (let i = 0; i < steps; i++) {
      const len = 7 + r() * 9;
      a += (r() - 0.5) * 0.9;
      a = Math.max(0.35, Math.min(Math.PI - 0.35, a * 0.85 + (Math.PI / 2) * 0.15));
      const nx = x + Math.cos(a) * len;
      const ny = y + Math.sin(a) * len;
      segs.push([x, y, nx, ny, w]);
      if (depth < 4 && r() < 0.16 - depth * 0.02)
        grow(
          nx,
          ny,
          a + (r() < 0.5 ? -1 : 1) * (0.5 + r() * 0.6),
          w * 0.55,
          depth + 1,
          Math.floor(steps * (0.35 + r() * 0.3)),
        );
      x = nx;
      y = ny;
      w = Math.max(0.6, w * 0.985);
      if (y > 300) break;
    }
  }
  grow(160 + r() * 80, -5, Math.PI / 2, 4.2, 0, 40);
  const paths = segs
    .map(
      ([x1, y1, x2, y2, w]) =>
        `<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke-width="${f1(w)}"/>`,
    )
    .join("");
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#171a2e"/>
    <path d="M0 268Q100 252 200 262T400 258V300H0Z" fill="#0e1020"/>
    <g stroke="#eef0ff" stroke-linecap="round" fill="none">${paths}</g></svg>`;
}
