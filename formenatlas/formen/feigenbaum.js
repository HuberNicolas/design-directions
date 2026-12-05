// Bifurcation diagram of the logistic map x → r x (1 − x): for each r the values x settles on.
// One value, then two, four, eight, until chaos at r ≈ 3.5699; the distances between the doublings
// shrink by Feigenbaum's constant δ ≈ 4.669. Inside the chaos open windows of order, the largest
// with period three at r = 1 + √8.
export const meta = {
  slug: "feigenbaum",
  title: "Feigenbaum-Diagramm",
  origin: "Robert May, 1976; Mitchell Feigenbaum, 1978",
  rules: [
    "Waagrecht der Parameter, senkrecht die Werte, die bleiben",
    "Die Äste verdoppeln sich, immer schneller, bis zum Chaos",
    "Im Chaos öffnen sich Fenster der Ordnung",
  ],
};

const INK = "#1c2430";

export function draw() {
  const x0 = 34;
  const x1 = 392;
  const y0 = 18;
  const y1 = 262;
  const r0 = 2.8;
  const r1 = 4;
  const R = (px) => r0 + ((px - x0) / (x1 - x0)) * (r1 - r0);
  const PX = (r) => x0 + ((r - r0) / (r1 - r0)) * (x1 - x0);
  let d = "";
  for (let px = x0; px <= x1; px += 1) {
    const r = R(px);
    let x = 0.5;
    for (let i = 0; i < 600; i++) x = r * x * (1 - x);
    const hits = new Uint8Array(y1 - y0 + 1);
    for (let i = 0; i < 500; i++) {
      x = r * x * (1 - x);
      hits[Math.round((1 - x) * (y1 - y0))]++;
    }
    let j = 0;
    while (j < hits.length) {
      if (!hits[j]) {
        j++;
        continue;
      }
      let k = j;
      while (k + 1 < hits.length && hits[k + 1]) k++;
      d += `M${px} ${y0 + j - 0.5}v${k - j + 1}`;
      j = k + 1;
    }
  }
  const marks = [
    [3, "r₁ = 3"],
    [1 + Math.sqrt(6), "r₂ ≈ 3,449"],
    [3.5699, "r∞ ≈ 3,570"],
    [1 + Math.sqrt(8), "Periode 3"],
  ];
  const label = `font-family="Source Sans 3, sans-serif" font-size="9" fill="#5d6673"`;
  const ticks = marks
    .map(
      ([r, t], i) =>
        `<path d="M${PX(r).toFixed(1)} ${y0}V${y1 + 4}" stroke="#c4452f" stroke-width="0.6" stroke-dasharray="2 3"/><text x="${PX(r).toFixed(1)}" y="${y1 + 15 + (i % 2) * 11}" text-anchor="middle" ${label}>${t}</text>`,
    )
    .join("");
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#f6f3ec"/>
    ${ticks}<path d="${d}" stroke="${INK}" stroke-width="1" opacity="0.85"/>
    <path d="M${x0} ${y0}V${y1}H${x1}" fill="none" stroke="${INK}" stroke-width="0.8"/>
    <text x="${x0 - 6}" y="${y0 + 4}" text-anchor="end" ${label}>1</text><text x="${x0 - 6}" y="${y1}" text-anchor="end" ${label}>0</text>
    <text x="${x0 - 6}" y="${(y0 + y1) / 2}" text-anchor="end" font-family="Source Sans 3, sans-serif" font-style="italic" font-size="11" fill="#5d6673">x</text>
    <text x="${x0}" y="${y1 + 15}" ${label}>2,8</text><text x="${x1}" y="${y1 + 15}" text-anchor="end" ${label}>4</text>
    <text x="${x0 + 8}" y="${y0 + 12}" font-family="Source Sans 3, sans-serif" font-size="11" fill="${INK}">x → r · x · (1 − x)</text>
    <text x="${x0 + 8}" y="${y0 + 26}" ${label}>δ ≈ 4,669</text></svg>`;
}
