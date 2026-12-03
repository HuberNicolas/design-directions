// Star chart: dot size by magnitude, constellation lines thin, a coordinate grid behind.
// The Big Dipper is drawn from approximate positions; the faint field stars are generated.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "sternkarte",
  title: "Sternkarte",
  origin: "Himmelsatlanten seit Bayer, Uranometria 1603",
  rules: [
    "Punktgrösse nach Helligkeit, nicht nach Grösse",
    "Sternbildlinien dünn, unter den Sternen",
    "Koordinatennetz als Untergrund",
  ],
  seeded: true,
};
// Approximate chart positions for the Big Dipper (Grosser Wagen) and its magnitude.
const WAGEN = [
  ["Alkaid", 70, 190, 1.9],
  ["Mizar", 118, 160, 2.2],
  ["Alioth", 158, 150, 1.8],
  ["Megrez", 200, 152, 3.3],
  ["Phecda", 212, 200, 2.4],
  ["Merak", 288, 196, 2.3],
  ["Dubhe", 280, 132, 1.8],
];
const LINKS = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 3],
];
const rad = (m) => 1 + (5.5 - m) * 0.85;

export function draw({ seed = 8 } = {}) {
  const r = rng(seed);
  let grid = "";
  for (let i = 0; i <= 8; i++)
    grid += `<path d="M${i * 50} 0Q${i * 50 + 18} 150 ${i * 50} 300" fill="none" stroke="#22334d" stroke-width="1"/>`;
  for (let j = 1; j < 6; j++)
    grid += `<path d="M0 ${j * 50}Q200 ${j * 50 - 14} 400 ${j * 50}" fill="none" stroke="#22334d" stroke-width="1"/>`;
  let field = "";
  for (let i = 0; i < 90; i++)
    field += `<circle cx="${f1(r() * 400)}" cy="${f1(r() * 300)}" r="${f1(rad(4.2 + r() * 1.3))}" fill="#c5d2e6"/>`;
  const lines = LINKS.map(
    ([a, b]) =>
      `<path d="M${WAGEN[a][1]} ${WAGEN[a][2]}L${WAGEN[b][1]} ${WAGEN[b][2]}" stroke="#7f95b5" stroke-width="1.2"/>`,
  ).join("");
  const stars = WAGEN.map(
    ([, x, y, m]) => `<circle cx="${x}" cy="${y}" r="${f1(rad(m))}" fill="#f4f7fc"/>`,
  ).join("");
  const [, mx, my] = WAGEN[5];
  const [, dx, dy] = WAGEN[6];
  const tx = dx + (dx - mx) * 1.7;
  const ty = dy + (dy - my) * 1.7;
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#0f1b2d"/>${grid}${field}
    <path d="M${dx} ${dy - 8}L${f1(tx)} ${f1(ty)}" stroke="#7f95b5" stroke-width="1" stroke-dasharray="3 4"/>
    <path d="M${f1(tx - 4)} ${f1(ty + 6)}L${f1(tx)} ${f1(ty)}L${f1(tx + 4)} ${f1(ty + 6)}" fill="none" stroke="#7f95b5" stroke-width="1.2"/>
    <text x="${f1(tx + 10)}" y="${f1(ty + 10)}" font-family="Crimson Pro, serif" font-style="italic" font-size="13" fill="#b9c7dc">zum Polarstern</text>
    ${lines}${stars}
    <text x="70" y="250" font-family="Crimson Pro, serif" font-style="italic" font-size="16" fill="#dfe7f2">Grosser Wagen</text></svg>`;
}
