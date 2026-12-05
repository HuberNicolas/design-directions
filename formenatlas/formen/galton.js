// Galton board: balls fall through twelve rows of pins, each pin sends a ball left or right with even
// odds, and the bins fill up into the binomial distribution, close to the bell curve drawn over it.
// One ball's path is traced in red. The seed decides every bounce.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "galton",
  title: "Galtonbrett",
  origin: "Francis Galton, 1873, beschrieben in Natural Inheritance, 1889",
  rules: [
    "An jedem Stift halb links, halb rechts",
    "Viele kleine Zufälle addieren sich zur Glockenkurve",
    "Die Mitte ist voll, die Ränder fast leer",
  ],
  seeded: true,
};

const INK = "#232a33";

export function draw({ seed = 10 } = {}) {
  const r = rng(seed);
  r();
  const rows = 12;
  const N = 520;
  const dx = 22;
  const dy = 11.5;
  const top = 28;
  const binTop = top + rows * dy + 10;
  const bottom = 292;
  const cols = 5;
  const br = 2;
  const counts = new Array(rows + 1).fill(0);
  let path = [];
  let last = 0;
  for (let b = 0; b < N; b++) {
    let k = 0;
    const steps = [];
    for (let i = 0; i < rows; i++) {
      const right = r() < 0.5 ? 1 : 0;
      steps.push(right);
      k += right;
    }
    counts[k]++;
    if (b === N - 1) {
      path = steps;
      last = k;
    }
  }
  const bx = (k) => 200 + (k - rows / 2) * dx;
  let pins = "";
  for (let i = 0; i < rows; i++)
    for (let j = 0; j <= i; j++)
      pins += `<circle cx="${f1(200 + (j - i / 2) * dx)}" cy="${f1(top + i * dy)}" r="1.8"/>`;
  let balls = "";
  let mark = "";
  counts.forEach((n, k) => {
    for (let m = 0; m < n; m++) {
      const cx = bx(k) - (cols - 1) * br + (m % cols) * 2 * br;
      const cy = bottom - br - Math.floor(m / cols) * 2 * br * 0.95;
      const c = `M${f1(cx - br + 0.2)} ${f1(cy)}a${br - 0.2} ${br - 0.2} 0 1 0 ${2 * br - 0.4} 0a${br - 0.2} ${br - 0.2} 0 1 0 ${-(2 * br - 0.4)} 0`;
      if (k === last && m === n - 1) mark = c;
      else balls += c;
    }
  });
  // The red ball: from above the first pin, half a step left or right at every row.
  let x = 200;
  let pd = `M200 ${top - 14}L200 ${top - 3}`;
  path.forEach((right, i) => {
    x += (right ? 1 : -1) * (dx / 2);
    pd += `L${f1(x)} ${f1(top + i * dy + dy * 0.75)}`;
  });
  pd += `L${f1(x)} ${binTop + 4}`;
  // Expected stack height as a smooth curve: normal density, mean 6, variance 3.
  const sd = Math.sqrt(rows / 4);
  let curve = "";
  for (let px = 50; px <= 350; px += 4) {
    const k = (px - 200) / dx + rows / 2;
    const n =
      (N / (sd * Math.sqrt(2 * Math.PI))) * Math.exp(-((k - rows / 2) ** 2) / (2 * sd * sd));
    curve += `${px === 50 ? "M" : "L"}${px} ${f1(bottom - (n / cols) * 2 * br * 0.95)}`;
  }
  let walls = "";
  for (let k = 0; k <= rows + 1; k++) walls += `M${f1(bx(k) - dx / 2)} ${binTop}V${bottom}`;
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#f3efe4"/>
    <path d="M150 6L194 ${top - 10}M250 6L206 ${top - 10}" stroke="${INK}" stroke-width="1.6"/>
    <g fill="${INK}">${pins}</g>
    <path d="${walls}M${f1(bx(0) - dx / 2)} ${bottom}H${f1(bx(rows) + dx / 2)}" stroke="${INK}" stroke-width="1.2"/>
    <path d="${balls}" fill="#3a6f9e"/><path d="${mark}" fill="#c4452f"/>
    <path d="${pd}" fill="none" stroke="#c4452f" stroke-width="1.3" stroke-linejoin="round"/>
    <path d="${curve}" fill="none" stroke="${INK}" stroke-width="1.2" stroke-dasharray="4 3"/>
    <text x="388" y="20" text-anchor="end" font-family="Source Sans 3, sans-serif" font-size="10" fill="#5d6673">${N} Kugeln, ${rows} Reihen</text></svg>`;
}
