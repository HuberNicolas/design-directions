// Sierpinski triangle, built twice: on the left by cutting the middle out of every triangle, step by
// step; on the right as the odd numbers in the first 64 rows of Pascal's triangle. Both give the
// same figure, because a binomial coefficient C(n, k) is odd exactly when k and n − k share no bit.
import { f1 } from "./rng.js";

export const meta = {
  slug: "sierpinski",
  title: "Sierpinski-Dreieck",
  origin: "Wacław Sierpiński, 1915; als Muster schon in Mosaiken des 13. Jahrhunderts",
  rules: [
    "Aus jedem Dreieck wird die Mitte entfernt, immer wieder",
    "Jedes der drei Teile ist das Ganze im halben Massstab",
    "Die ungeraden Zahlen im Pascalschen Dreieck ergeben dieselbe Figur",
  ],
};

const H = Math.sqrt(3) / 2;
const INK = "#1d2a3a";

// Upward triangles of a Sierpinski triangle of a given depth, apex (x, y), side s.
function steps(x, y, s, depth) {
  if (depth === 0) return `M${f1(x)} ${f1(y)}l${f1(s / 2)} ${f1(s * H)}h${f1(-s)}Z`;
  const h = s / 2;
  return (
    steps(x, y, h, depth - 1) +
    steps(x - h / 2, y + h * H, h, depth - 1) +
    steps(x + h / 2, y + h * H, h, depth - 1)
  );
}

export function draw() {
  const N = 64;
  const side = 296;
  const s = side / N;
  const x0 = 240;
  const y0 = 22;
  let cells = "";
  for (let n = 0; n < N; n++)
    for (let k = 0; k <= n; k++) {
      if ((k & (n - k)) !== 0) continue;
      const cx = x0 + (k - n / 2) * s;
      const y = y0 + n * s * H;
      cells += `M${f1(cx)} ${f1(y)}l${f1(s / 2)} ${f1(s * H)}h${f1(-s)}Z`;
    }
  let small = "";
  let labels = "";
  for (let d = 0; d < 4; d++) {
    const y = 18 + d * 68;
    small += steps(44, y, 54, d);
    labels += `<text x="44" y="${y + 60}" text-anchor="middle" font-family="Source Sans 3, sans-serif" font-size="9" fill="#5b6675">Stufe ${d}</text>`;
  }
  const rows = [1, 1, 1, 1, 2, 1, 1, 3, 3, 1];
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#f3f0e8"/>
    <path d="M${x0} ${y0}l${side / 2} ${f1(side * H)}h${-side}Z" fill="#e4ddcb"/>
    <path d="${small}" fill="${INK}"/><path d="${cells}" fill="${INK}"/>${labels}
    <path d="M88 10V290" stroke="#c9c0aa" stroke-width="1"/>
    ${rows
      .map((v, i) => {
        const row = [0, 1, 1, 2, 2, 2, 3, 3, 3, 3][i];
        const k = i - [0, 1, 3, 6][row];
        return `<text x="${362 + (k - row / 2) * 13}" y="${40 + row * 12}" text-anchor="middle" font-family="Geist Mono, monospace" font-size="9" fill="${v % 2 ? INK : "#b3a98f"}">${v}</text>`;
      })
      .join("")}
    <text x="388" y="94" text-anchor="end" font-family="Source Sans 3, sans-serif" font-size="9" fill="#5b6675">ungerade Zahlen</text>
    <text x="388" y="105" text-anchor="end" font-family="Source Sans 3, sans-serif" font-size="9" fill="#5b6675">in 64 Zeilen Pascal</text></svg>`;
}
