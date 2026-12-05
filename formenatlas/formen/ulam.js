// Ulam spiral: the whole numbers written in a square spiral, primes marked. They gather on
// diagonals, because a diagonal holds the values of a quadratic polynomial and some polynomials
// produce many primes. Primes in a diagonal run of four or more are drawn in the accent colour.
// The seed picks the start number; from 41 the main diagonal is Euler's n² + n + 41.
import { rng } from "./rng.js";

export const meta = {
  slug: "ulam",
  title: "Ulam-Spirale",
  origin: "Stanisław Ulam, 1963, aus Langeweile während eines Vortrags",
  rules: [
    "Die Zahlen laufen in einer eckigen Spirale nach aussen",
    "Nur die Primzahlen werden markiert",
    "Diagonalen erscheinen, weil sie quadratische Polynome sind",
  ],
  seeded: true,
};

const STARTS = [1, 1, 41, 17, 11];

export function draw({ seed = 9 } = {}) {
  const r = rng(seed);
  r();
  const start = STARTS[Math.floor(r() * STARTS.length)];
  const c = 4;
  const W = 100;
  const Hn = 75;
  const count = W * Hn;
  const max = start + count + W * 4;
  const sieve = new Uint8Array(max + 1).fill(1);
  sieve[0] = sieve[1] = 0;
  for (let i = 2; i * i <= max; i++)
    if (sieve[i]) for (let j = i * i; j <= max; j += i) sieve[j] = 0;
  const grid = new Int32Array(W * Hn).fill(-1);
  let x = 50;
  let y = 37;
  let n = start;
  let len = 1;
  const dirs = [
    [1, 0],
    [0, -1],
    [-1, 0],
    [0, 1],
  ];
  let dir = 0;
  const put = () => {
    if (x >= 0 && x < W && y >= 0 && y < Hn) grid[y * W + x] = n;
  };
  put();
  outer: for (let leg = 0; leg < 400; leg++) {
    for (let s = 0; s < len; s++) {
      x += dirs[dir][0];
      y += dirs[dir][1];
      n++;
      put();
      if (n > max) break outer;
    }
    dir = (dir + 1) % 4;
    if (dir % 2 === 0) len++;
  }
  const prime = (i, j) =>
    i >= 0 && i < W && j >= 0 && j < Hn && grid[j * W + i] > 0 && sieve[grid[j * W + i]];
  const run = (i, j, dx, dy) => {
    let k = 1;
    while (prime(i + k * dx, j + k * dy)) k++;
    let m = 1;
    while (prime(i - m * dx, j - m * dy)) m++;
    return k + m - 1;
  };
  let plain = "";
  let accent = "";
  for (let j = 0; j < Hn; j++)
    for (let i = 0; i < W; i++) {
      if (!prime(i, j)) continue;
      const d = `M${i * c + 0.5} ${j * c + 0.5}h3v3h-3z`;
      if (run(i, j, 1, 1) >= 4 || run(i, j, 1, -1) >= 4) accent += d;
      else plain += d;
    }
  const note = start === 41 ? "Start bei 41: Diagonale n² + n + 41" : `Start bei ${start}`;
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#f4f1e8"/>
    <path d="${plain}" fill="#26303c"/><path d="${accent}" fill="#c4452f"/>
    <rect x="${50 * c - 1.5}" y="${37 * c - 1.5}" width="7" height="7" fill="none" stroke="#c4452f" stroke-width="1.2"/>
    <rect x="8" y="279" width="${note.length * 5.2 + 12}" height="16" fill="#f4f1e8"/>
    <text x="14" y="291" font-family="Source Sans 3, sans-serif" font-size="10" fill="#26303c">${note}</text></svg>`;
}
