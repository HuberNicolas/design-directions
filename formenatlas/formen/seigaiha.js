// Seigaiha, "waves of the blue sea": each wave is a set of concentric circles; rows are offset by
// half a wave and every row is laid over the one above, so only the upper halves stay visible and
// the circles read as scales or swells.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "seigaiha",
  title: "Seigaiha",
  origin: "Japanisches Wellenmuster, bekannt seit der Heian-Zeit",
  rules: [
    "Jede Welle aus Kreisen mit gleicher Mitte",
    "Reihen um eine halbe Welle versetzt, jede überdeckt die vorige",
    "Zwei Farben im Wechsel",
  ],
  seeded: true,
};

const PAIRS = [
  ["#1d3a6e", "#f2efe6"],
  ["#20304a", "#c9a24a"],
  ["#8a2a2a", "#f3ead8"],
  ["#2f5a50", "#ece6d6"],
];

export function draw({ seed = 37 } = {}) {
  const r = rng(seed);
  r();
  const [dark, light] = PAIRS[Math.floor(r() * PAIRS.length)];
  const R = 26 + Math.floor(r() * 3) * 6;
  const rings = 4 + Math.floor(r() * 2);
  const accent = r() < 0.5;
  let out = "";
  let row = 0;
  for (let y = -R / 2; y < 300 + R; y += R / 2, row++) {
    const off = row % 2 ? R : 0;
    for (let x = -R + off; x < 400 + 2 * R; x += 2 * R) {
      for (let k = 0; k < rings; k++) {
        const rad = R * (1 - k / rings);
        const fill = k % 2 ? light : dark;
        out += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(rad - (k === 0 ? 0 : 1.2))}" fill="${fill}"/>`;
      }
      if (accent)
        out += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(R / rings / 2)}" fill="${light}"/>`;
    }
  }
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="${light}"/>${out}</svg>`;
}
