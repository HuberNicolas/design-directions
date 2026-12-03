// De Stijl composition: a rectangle split again and again by black horizontals and verticals,
// a few fields in red, yellow and blue, the rest white. Generated, not a copy of any painting.
import { rng } from "./rng.js";

export const meta = {
  slug: "destijl",
  title: "De Stijl",
  origin: "De Stijl, Niederlande ab 1917",
  rules: [
    "Nur Senkrechte und Waagrechte",
    "Rot, Gelb, Blau, dazu Weiss, Grau, Schwarz",
    "Gleichgewicht ohne Symmetrie",
  ],
  seeded: true,
  note: "Generiert, kein bestimmtes Gemälde",
};

export function draw({ seed = 31 } = {}) {
  const r = rng(seed);
  const rects = [];
  const snap = (v) => Math.round(v / 5) * 5;
  function split(x, y, w, h, depth) {
    const big = w * h > 14000;
    if (depth > 0 && (w < 70 || h < 60 || (!big && r() < 0.35))) return rects.push([x, y, w, h]);
    if (w > h * (0.8 + r() * 0.6)) {
      const s = snap(w * (0.28 + r() * 0.44));
      split(x, y, s, h, depth + 1);
      split(x + s, y, w - s, h, depth + 1);
    } else {
      const s = snap(h * (0.28 + r() * 0.44));
      split(x, y, w, s, depth + 1);
      split(x, y + s, w, h - s, depth + 1);
    }
  }
  split(0, 0, 400, 300, 0);
  const order = rects.map((_, i) => i).sort(() => r() - 0.5);
  const fill = rects.map(() => (r() < 0.25 ? "#e6e3dc" : "#f6f4ef"));
  const largest = order.reduce(
    (m, i) => (rects[i][2] * rects[i][3] > rects[m][2] * rects[m][3] ? i : m),
    order[0],
  );
  fill[largest] = "#d22a1e";
  const rest = order.filter((i) => i !== largest);
  if (rest[0] !== undefined) fill[rest[0]] = "#1d4fa3";
  if (rest[1] !== undefined) fill[rest[1]] = "#f2c318";
  if (rest[2] !== undefined && r() < 0.5) fill[rest[2]] = "#141414";
  const out = rects
    .map(
      ([x, y, w, h], i) =>
        `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill[i]}" stroke="#141414" stroke-width="7"/>`,
    )
    .join("");
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#f6f4ef"/>${out}</svg>`;
}
