// Euclid I.47 in the manner of Oliver Byrne (1847): the theorem of Pythagoras told with coloured
// shapes instead of letters. The altitude from the right angle cuts the square on the hypotenuse into
// two rectangles, each as large as the square on one leg; Euclid's proof joins the corners with the
// two black lines. The seed sets the shape of the triangle.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "byrne",
  title: "Byrnes Euklid",
  origin: "Oliver Byrne, Die ersten sechs Bücher des Euklid, London 1847",
  rules: [
    "Farbe statt Buchstaben: Rot, Gelb, Blau und Schwarz",
    "Gleiche Flächen tragen die gleiche Farbe",
    "Der Beweis steht als Gleichung aus kleinen Figuren daneben",
  ],
  seeded: true,
};

const RED = "#c8322b";
const YELLOW = "#efb71f";
const BLUE = "#1f5b98";
const INK = "#16140f";

export function draw({ seed = 4 } = {}) {
  const r = rng(seed);
  r();
  const th = ((33 + r() * 24) * Math.PI) / 180;
  // Unit hypotenuse BC, right angle at A above it, square on BC below.
  const B = [0, 0];
  const C = [1, 0];
  const ab = Math.cos(th);
  const A = [ab * Math.cos(th), -ab * Math.sin(th)];
  const sub = (p, q) => [p[0] - q[0], p[1] - q[1]];
  const add = (p, q) => [p[0] + q[0], p[1] + q[1]];
  // Square on a side, built on the side away from the third point.
  const square = (p, q, away) => {
    const [dx, dy] = sub(q, p);
    let n = [dy, -dx];
    const s = (away[0] - p[0]) * n[0] + (away[1] - p[1]) * n[1];
    if (s > 0) n = [-dy, dx];
    return [p, q, add(q, n), add(p, n)];
  };
  const sqAB = square(B, A, C);
  const sqAC = square(A, C, B);
  const D = [0, 1];
  const E = [1, 1];
  const F = [A[0], 0];
  const G = [A[0], 1];
  const all = [...sqAB, ...sqAC, D, E];
  const minX = Math.min(...all.map((p) => p[0]));
  const maxX = Math.max(...all.map((p) => p[0]));
  const minY = Math.min(...all.map((p) => p[1]));
  const maxY = Math.max(...all.map((p) => p[1]));
  const k = Math.min(262 / (maxX - minX), 272 / (maxY - minY));
  const ox = 18 + (262 - (maxX - minX) * k) / 2 - minX * k;
  const oy = 14 + (272 - (maxY - minY) * k) / 2 - minY * k;
  const P = (p) => `${f1(ox + p[0] * k)} ${f1(oy + p[1] * k)}`;
  const poly = (pts, fill) => `<path d="M${pts.map(P).join("L")}Z" fill="${fill}"/>`;
  // The square on AB sits next to B, so its corner beyond B is sqAB[3].
  const lines = `M${P(C)}L${P(sqAB[3])}M${P(A)}L${P(D)}`;
  const outline = [sqAB, sqAC, [B, C, E, D], [B, A, C]]
    .map((q) => `M${q.map(P).join("L")}Z`)
    .join("");
  // The equation on the right: yellow square plus red square equals the split square.
  const ya = ab * ab;
  const s = 50;
  const eq = `<rect x="${345 - (s * ab) / 2}" y="${48 - (s * ab) / 2}" width="${f1(s * ab)}" height="${f1(s * ab)}" fill="${YELLOW}"/>
    <rect x="${f1(345 - (s * Math.sin(th)) / 2)}" y="${f1(128 - (s * Math.sin(th)) / 2)}" width="${f1(s * Math.sin(th))}" height="${f1(s * Math.sin(th))}" fill="${RED}"/>
    <rect x="320" y="198" width="${f1(s * ya)}" height="${s}" fill="${YELLOW}"/><rect x="${f1(320 + s * ya)}" y="198" width="${f1(s * (1 - ya))}" height="${s}" fill="${RED}"/>
    <path d="M335 88h20M345 78v20M335 163h20M335 171h20" stroke="${INK}" stroke-width="3"/>`;
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#f2e8d2"/>
    ${poly(sqAB, YELLOW)}${poly(sqAC, RED)}${poly([B, F, G, D], YELLOW)}${poly([F, C, E, G], RED)}${poly([B, A, C], BLUE)}
    <path d="${outline}M${P(A)}L${P(G)}" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="${lines}" stroke="${INK}" stroke-width="1.4" stroke-dasharray="7 4"/>
    ${eq}</svg>`;
}
