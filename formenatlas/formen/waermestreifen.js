// Warming stripes after Ed Hawkins (2018): one vertical stripe per year, coloured by the deviation
// from the long-term mean, blue cooler, red warmer. No axes, no numbers: the colour is the data.
// The series here is synthetic, a flat start, a rise and year-to-year noise.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "waermestreifen",
  title: "Wärmestreifen",
  origin: "Ed Hawkins, University of Reading, 2018",
  rules: [
    "Ein Streifen pro Jahr, ohne Lücke",
    "Blau kühler, Rot wärmer als das Mittel",
    "Keine Achsen, keine Zahlen",
  ],
  seeded: true,
  note: "Reihe erfunden",
};

// ColorBrewer RdBu, 8 blues and 8 reds, as in the original stripes.
const SCALE = [
  "#08306b",
  "#08519c",
  "#2171b5",
  "#4292c6",
  "#6baed6",
  "#9ecae1",
  "#c6dbef",
  "#deebf7",
  "#fee0d2",
  "#fcbba1",
  "#fc9272",
  "#fb6a4a",
  "#ef3b2c",
  "#cb181d",
  "#a50f15",
  "#67000d",
];

export function draw({ seed = 1 } = {}) {
  const r = rng(seed);
  const years = 146;
  const turn = 0.5 + r() * 0.2;
  const rise = 1.1 + r() * 0.5;
  let prev = 0;
  const v = Array.from({ length: years }, (_, i) => {
    const u = i / (years - 1);
    const trend =
      u < turn ? -0.25 + 0.1 * u : -0.25 + rise * Math.pow((u - turn) / (1 - turn), 1.6);
    prev = 0.45 * prev + (r() - 0.5) * 0.4;
    return trend + prev;
  });
  const mean = v.reduce((a, b) => a + b, 0) / years;
  const dev = v.map((x) => x - mean);
  const lim = Math.max(...dev.map(Math.abs));
  const w = 400 / years;
  const stripes = dev
    .map((x, i) => {
      const k = Math.max(0, Math.min(15, Math.floor(((x / lim + 1) / 2) * 16)));
      return `<rect x="${f1(i * w)}" y="0" width="${(w + 0.4).toFixed(2)}" height="300" fill="${SCALE[k]}"/>`;
    })
    .join("");
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">${stripes}</svg>`;
}
