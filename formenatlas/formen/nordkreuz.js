// Nordic cross flags: the cross is shifted toward the hoist, so the field before it is square and
// the one after it longer (Danish proportions 12 : 4 : 21 across, 12 : 4 : 12 down). A second,
// narrower cross may sit inside the first. Four invented flags; combinations of real flags are left out.
import { rng } from "./rng.js";

export const meta = {
  slug: "nordkreuz",
  title: "Nordisches Kreuz",
  origin: "Dannebrog, belegt seit dem 14. Jahrhundert; Vorbild der nordischen Flaggen",
  rules: [
    "Kreuz zum Mast verschoben: vorne Quadrat, hinten länger",
    "Ein zweites, schmaleres Kreuz darf im ersten liegen",
    "Zwei oder drei Farben",
  ],
  seeded: true,
  note: "Flaggen erfunden, bestehende Farbfolgen ausgeschlossen",
};

const C = {
  red: "#c8102e",
  blue: "#0b4f9c",
  yellow: "#f4c300",
  white: "#ffffff",
  green: "#1f6b3a",
  black: "#151515",
};
// Field, cross, inner cross: national and regional flags that already use them.
const TAKEN = new Set([
  "red/white/",
  "blue/yellow/",
  "white/blue/",
  "red/white/blue",
  "blue/white/red",
  "white/blue/red",
  "blue/yellow/red",
  "red/yellow/",
  "blue/white/",
  "green/white/",
  "white/red/",
  "green/yellow/",
  "red/yellow/blue",
  "red/green/",
]);
// Pairs too weak in contrast to sit next to each other.
const DULL = {
  black: ["blue", "green", "red"],
  blue: ["black", "green"],
  green: ["black", "blue", "red"],
  red: ["black", "green"],
};

function flag(x, y, field, cross, inner) {
  const u = 4;
  const W = 37 * u;
  const H = 28 * u;
  const cx = x + 12 * u;
  const cy = y + 12 * u;
  let s = `<rect x="${x}" y="${y}" width="${W}" height="${H}" fill="${C[field]}"/>`;
  s += `<rect x="${cx}" y="${y}" width="${4 * u}" height="${H}" fill="${C[cross]}"/><rect x="${x}" y="${cy}" width="${W}" height="${4 * u}" fill="${C[cross]}"/>`;
  if (inner)
    s += `<rect x="${cx + u}" y="${y}" width="${2 * u}" height="${H}" fill="${C[inner]}"/><rect x="${x}" y="${cy + u}" width="${W}" height="${2 * u}" fill="${C[inner]}"/>`;
  return s + `<rect x="${x}" y="${y}" width="${W}" height="${H}" fill="none" stroke="#00000022"/>`;
}

export function draw({ seed = 41 } = {}) {
  const r = rng(seed);
  r();
  const names = Object.keys(C);
  const pick = (not) => {
    let c;
    do c = names[Math.floor(r() * names.length)];
    while (not.includes(c));
    return c;
  };
  const flags = [];
  const seen = new Set();
  while (flags.length < 4) {
    const field = pick([]);
    const cross = pick([field, ...(DULL[field] || [])]);
    const inner = r() < 0.5 ? pick([field, cross, ...(DULL[cross] || [])]) : "";
    const key = `${field}/${cross}/${inner}`;
    // A real flag with its two crosses swapped still reads as that flag.
    const swapped = `${field}/${inner}/${cross}`;
    if (TAKEN.has(key) || (inner && TAKEN.has(swapped)) || seen.has(key)) continue;
    seen.add(key);
    flags.push([field, cross, inner]);
  }
  const pos = [
    [44, 26],
    [208, 26],
    [44, 162],
    [208, 162],
  ];
  const body = flags.map((f, i) => flag(pos[i][0], pos[i][1], ...f)).join("");
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#dfe3e6"/>${body}</svg>`;
}
