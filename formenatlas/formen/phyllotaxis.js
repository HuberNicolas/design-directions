// Phyllotaxis of a sunflower head: seed n sits at angle n × 137.5° and radius √n (Vogel's model).
// Seeds that share a remainder modulo a Fibonacci number line up into the visible spirals.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "phyllotaxis",
  title: "Phyllotaxis",
  origin: "Sonnenblumenkopf; Modell von Helmut Vogel, 1979",
  rules: [
    "Jeder Kern um den goldenen Winkel 137,5° weiter",
    "Abstand zur Mitte wächst mit √n",
    "Spiralen zählen Fibonacci-Zahlen: 21, 34, 55",
  ],
  seeded: true,
};
const PAIRS = [
  [13, 21],
  [21, 34],
  [34, 55],
];

export function draw({ seed = 1 } = {}) {
  const r = rng(seed);
  const [a, b] = PAIRS[Math.floor(r() * PAIRS.length)];
  const N = 520;
  const golden = Math.PI * (3 - Math.sqrt(5));
  const c = 5.9;
  let out = "";
  for (let n = 1; n <= N; n++) {
    const rad = c * Math.sqrt(n);
    const t = n * golden;
    const x = 200 + rad * Math.cos(t);
    const y = 150 + rad * Math.sin(t);
    const s = 1.4 + (n / N) * 2.6;
    const fill =
      n % b === 0 ? "#b8412b" : n % a === 0 ? "#2f5d8a" : n < N * 0.55 ? "#4a3016" : "#7a5426";
    out += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(s)}" fill="${fill}"/>`;
  }
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#f3ecd9"/>${out}
    <text x="14" y="284" font-family="Geist Mono, monospace" font-size="11" fill="#2f5d8a">${a}</text><text x="40" y="284" font-family="Geist Mono, monospace" font-size="11" fill="#b8412b">${b}</text></svg>`;
}
