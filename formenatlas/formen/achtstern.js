// Khatam pattern: on a square lattice every point carries an eight-pointed star made of two
// overlapping squares; the spaces between four stars become crosses. Compass-and-ruler geometry.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "achtstern",
  title: "Achtstern",
  origin: "Islamische Geometrie, Khatam-Muster, von Isfahan bis Granada",
  rules: [
    "Konstruiert mit Zirkel und Lineal",
    "Achtstern aus zwei Quadraten",
    "Die Zwischenräume bilden Kreuze",
  ],
  seeded: true,
};
const PALETTES = [
  ["#1f4e79", "#2f8f8a", "#b5562e", "#f2ead8"],
  ["#20463c", "#c9a03a", "#7c2d2a", "#f1e9d6"],
  ["#2b2f6b", "#3f8fbf", "#d9a441", "#f4eee1"],
];

function star(cx, cy, h) {
  const pts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8;
    const rad = i % 2 === 0 ? h * Math.SQRT2 : h / Math.cos(Math.PI / 8);
    pts.push(`${f1(cx + rad * Math.cos(a))},${f1(cy + rad * Math.sin(a))}`);
  }
  return pts.join(" ");
}

export function draw({ seed = 2 } = {}) {
  const r = rng(seed);
  const [a, b, c, ground] = PALETTES[Math.floor(r() * PALETTES.length)];
  const s = 64;
  const h = s * 0.348;
  let out = "";
  for (let j = -1; j <= 6; j++)
    for (let i = -1; i <= 7; i++) {
      const cx = i * s + 8;
      const cy = j * s + 22;
      out += `<polygon points="${star(cx, cy, h)}" fill="${(i + j) % 2 === 0 ? a : b}" stroke="${ground}" stroke-width="2.5" stroke-linejoin="round"/>`;
      out += `<polygon points="${star(cx, cy, h * 0.42)}" fill="${c}"/>`;
      const mx = cx + s / 2;
      const my = cy + s / 2;
      out += `<rect x="${f1(mx - 4)}" y="${f1(my - 4)}" width="8" height="8" fill="${c}" transform="rotate(45 ${f1(mx)} ${f1(my)})"/>`;
    }
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="${ground}"/>${out}</svg>`;
}
