// EAN-13 barcode, encoded for real: the first digit picks the L/G pattern of the left half, the
// right half is R-coded, guard bars frame both halves and the last digit is the checksum.
// Seeded digits use the internal range 20–29, which is never assigned to real products.
import { rng } from "./rng.js";

export const meta = {
  slug: "ean13",
  title: "Strichcode EAN-13",
  origin: "Universal Product Code 1973, europäische Erweiterung EAN 1976",
  rules: [
    "95 Module: Randzeichen, 6 Ziffern, Mittelzeichen, 6 Ziffern, Randzeichen",
    "Die erste Ziffer steckt im Muster der linken Hälfte",
    "Die letzte Ziffer ist die Prüfziffer",
  ],
  seeded: true,
  note: "Nummer aus dem internen Bereich 20–29",
};

const L = [
  "0001101",
  "0011001",
  "0010011",
  "0111101",
  "0100011",
  "0110001",
  "0101111",
  "0111011",
  "0110111",
  "0001011",
];

const R = L.map((c) => [...c].map((b) => (b === "1" ? "0" : "1")).join(""));
const G = R.map((c) => [...c].reverse().join(""));
const FIRST = [
  "LLLLLL",
  "LLGLGG",
  "LLGGLG",
  "LLGGGL",
  "LGLLGG",
  "LGGLLG",
  "LGGGLL",
  "LGLGLG",
  "LGLGGL",
  "LGGLGL",
];

export function check(d12) {
  const s = [...d12].reduce((a, c, i) => a + Number(c) * (i % 2 ? 3 : 1), 0);
  return String((10 - (s % 10)) % 10);
}

export function draw({ seed = 1 } = {}) {
  const r = rng(seed);
  let d = `2${Math.floor(r() * 10)}`;
  while (d.length < 12) d += Math.floor(r() * 10);
  d += check(d);
  const parity = FIRST[Number(d[0])];
  let bits = "101";
  for (let i = 1; i <= 6; i++) bits += (parity[i - 1] === "L" ? L : G)[Number(d[i])];
  bits += "01010";
  for (let i = 7; i <= 12; i++) bits += R[Number(d[i])];
  bits += "101";
  const M = 2.6;
  const X0 = 200 - (95 * M) / 2;
  const guard = new Set([0, 1, 2, 45, 46, 47, 48, 49, 92, 93, 94]);
  let bars = "";
  for (let i = 0; i < 95; i++)
    if (bits[i] === "1")
      bars += `<rect x="${(X0 + i * M).toFixed(2)}" y="70" width="${M}" height="${guard.has(i) ? 150 : 138}" fill="#111"/>`;
  const digit = (ch, x) =>
    `<text x="${x.toFixed(1)}" y="228" text-anchor="middle" font-family="Geist Mono, monospace" font-size="17" fill="#111">${ch}</text>`;
  let text = digit(d[0], X0 - 12);
  for (let i = 1; i <= 6; i++) text += digit(d[i], X0 + (3 + (i - 0.5) * 7) * M);
  for (let i = 7; i <= 12; i++) text += digit(d[i], X0 + (50 + (i - 6.5) * 7) * M);
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#e9ecee"/>
    <rect x="${X0 - 30}" y="50" width="${95 * M + 52}" height="196" fill="#fff"/>${bars}${text}</svg>`;
}
