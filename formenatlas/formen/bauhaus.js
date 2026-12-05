// Bauhaus basic forms: Kandinsky's 1923 questionnaire paired the triangle with yellow, the square
// with red and the circle with blue. Here they sit on a grid, whole, halved or quartered, on black
// and off-white ground. Generated, not a copy of any poster.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "bauhaus",
  title: "Bauhaus-Grundformen",
  origin: "Bauhaus Weimar, Fragebogen von Wassily Kandinsky, 1923",
  rules: [
    "Dreieck gelb, Quadrat rot, Kreis blau",
    "Nur Grundformen, ganz, halbiert oder geviertelt",
    "Ein Raster, Schwarz und Weiss als Grund",
  ],
  seeded: true,
  note: "Generiert, kein bestimmtes Plakat",
};

const YELLOW = "#f1c21b";
const RED = "#d3302a";
const BLUE = "#1f4fa0";
const INK = "#161616";
const PAPER = "#f2eee4";

function cell(kind, x, y, s, rot) {
  const c = s / 2;
  const t = `translate(${x + c} ${y + c}) rotate(${rot * 90}) translate(${-c} ${-c})`;
  let shape = "";
  if (kind === 0) shape = `<circle cx="${c}" cy="${c}" r="${c - 8}" fill="${BLUE}"/>`;
  if (kind === 1) shape = `<path d="M0 ${s}A${c} ${c} 0 0 1 ${s} ${s}Z" fill="${BLUE}"/>`;
  if (kind === 2) shape = `<path d="M0 0H${s}A${s} ${s} 0 0 1 0 ${s}Z" fill="${BLUE}"/>`;
  if (kind === 3)
    shape = `<rect x="14" y="14" width="${s - 28}" height="${s - 28}" fill="${RED}"/>`;
  if (kind === 4) shape = `<rect x="0" y="0" width="${c}" height="${s}" fill="${RED}"/>`;
  if (kind === 5) shape = `<path d="M0 ${s}L${c} 6L${s} ${s}Z" fill="${YELLOW}"/>`;
  if (kind === 6) shape = `<path d="M0 0L${s} 0L0 ${s}Z" fill="${YELLOW}"/>`;
  return `<g transform="${t}">${shape}</g>`;
}

export function draw({ seed = 5 } = {}) {
  const r = rng(seed);
  const s = 100;
  const kinds = [0, 1, 2, 3, 4, 5, 6];
  // Every form appears at least once, the rest of the twelve cells are drawn at random.
  const pool = [0, 3, 5, ...Array.from({ length: 9 }, () => kinds[Math.floor(r() * 7)])];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  let out = "";
  pool.forEach((kind, i) => {
    const x = (i % 4) * s;
    const y = Math.floor(i / 4) * s;
    const dark = r() < 0.3;
    if (dark) out += `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${INK}"/>`;
    out += cell(kind, x, y, s, Math.floor(r() * 4));
  });
  const bar = Math.floor(r() * 2);
  const lines = `<path d="M0 ${f1(bar * s + s)}H400" stroke="${INK}" stroke-width="6"/><path d="M${100 + Math.floor(r() * 3) * 100} 0V300" stroke="${INK}" stroke-width="6"/>`;
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="${PAPER}"/>${out}${lines}</svg>`;
}
