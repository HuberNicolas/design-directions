// Histomap: the full height is all power in the world at a moment, each stream a people or
// empire whose share swells and shrinks; streams rise from nothing and run out. Streams and
// names are invented.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "histomap",
  title: "Histomap",
  origin: "John B. Sparks, Histomap, 1931",
  rules: [
    "Volle Höhe = 100 % zu jedem Zeitpunkt",
    "Ströme entstehen, schwellen an, versiegen",
    "Namen im Strom, wo er breit genug ist",
  ],
  seeded: true,
  note: "Ströme und Namen erfunden",
};
const COLS = [
  "#e7b7a6",
  "#b9d3a6",
  "#f1d58a",
  "#a9c7de",
  "#d4b8de",
  "#f0c09a",
  "#b8ded4",
  "#e4a9b6",
];
const NAMES = [
  "Nordbund",
  "Seereich",
  "Talvolk",
  "Steppenland",
  "Inselmark",
  "Flussreich",
  "Bergbund",
  "Küstenstadt",
];

export function draw({ seed = 14 } = {}) {
  const r = rng(seed);
  const K = COLS.length;
  const bumps = COLS.map(() =>
    Array.from({ length: 2 + Math.floor(r() * 2) }, () => [r() * 400, 30 + r() * 80, 0.4 + r()]),
  );
  const xs = [];
  for (let x = 0; x <= 400; x += 5) xs.push(x);
  const T = 16;
  const H = 260;
  const vals = xs.map((x) => {
    const v = bumps.map(
      (bs) =>
        0.002 + bs.reduce((s, [m, w, a]) => s + a * Math.exp(-((x - m) ** 2) / (2 * w * w)), 0),
    );
    const sum = v.reduce((a, b) => a + b, 0);
    return v.map((q) => q / sum);
  });
  let out = "";
  let labels = "";
  const base = xs.map(() => 0);
  for (let k = 0; k < K; k++) {
    const top = xs.map((x, i) => [x, T + base[i] * H]);
    const bot = xs.map((x, i) => [x, T + (base[i] + vals[i][k]) * H]);
    out += `<path d="M${top.map(([x, y]) => `${x} ${f1(y)}`).join("L")}L${bot
      .reverse()
      .map(([x, y]) => `${x} ${f1(y)}`)
      .join("L")}Z" fill="${COLS[k]}" stroke="#4a4038" stroke-width=".6"/>`;
    let best = 0;
    xs.forEach((_, i) => {
      if (vals[i][k] > vals[best][k]) best = i;
    });
    if (vals[best][k] * H > 20) {
      const x = Math.max(36, Math.min(364, xs[best]));
      const bi = xs.indexOf(xs.reduce((m, v) => (Math.abs(v - x) < Math.abs(m - x) ? v : m)));
      labels += `<text x="${x}" y="${f1(T + (base[bi] + vals[bi][k] / 2) * H + 4)}" text-anchor="middle" font-family="Cormorant SC, serif" font-weight="600" font-size="12" fill="#2e2620">${NAMES[k]}</text>`;
    }
    xs.forEach((_, i) => (base[i] += vals[i][k]));
  }
  let axis = "";
  for (let i = 0; i <= 8; i++) axis += `<path d="M${i * 50} ${T + H}v5" stroke="#4a4038"/>`;
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#f5efe1"/>${out}${labels}${axis}
    <text x="200" y="294" text-anchor="middle" font-family="Source Sans 3, sans-serif" font-size="11" fill="#4a4038">Zeit</text></svg>`;
}
