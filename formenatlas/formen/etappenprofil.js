// Stage profile from a cycling road book: height over distance, strongly exaggerated, every
// five kilometres coloured by gradient. Climbs carry name, height and category. All invented.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "etappenprofil",
  title: "Etappenprofil",
  origin: "Streckenprofile der grossen Radrundfahrten, Roadbook seit den 1930er-Jahren",
  rules: [
    "Höhe über Distanz, stark überhöht",
    "Jeder Abschnitt gefärbt nach Steigung",
    "Pässe mit Name, Höhe und Kategorie",
  ],
  seeded: true,
  note: "Strecke und Namen erfunden",
};

const NAMES = [
  "Nebelsattel",
  "Ziegengrat",
  "Kesseljoch",
  "Lärchenpass",
  "Steinbockfurgge",
  "Wolkenjoch",
];
// Gradient classes: under 3 %, 3–6 %, 6–9 %, 9 % and more (downhill counts as flat).
const STEPS = [
  [3, "#d9dccf"],
  [6, "#f0c43a"],
  [9, "#e3812b"],
  [Infinity, "#b8321f"],
];
const KM = 180;
const fmt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, "’");

export function draw({ seed = 3 } = {}) {
  const r = rng(seed);
  const n = 2 + Math.floor(r() * 2);
  const climbs = Array.from({ length: n }, (_, i) => ({
    c: 30 + ((i + 0.5) / n) * 140 + (r() - 0.5) * 20,
    w: 9 + r() * 10,
    h: 700 + r() * 1300,
  }));
  if (r() < 0.5) climbs[n - 1].c = KM - 2; // summit finish
  const waves = [r() * 6, r() * 6, r() * 6];
  const h = Array.from({ length: KM + 1 }, (_, k) => {
    let v = 420 + k * 1.2 + 60 * Math.sin(k / 9 + waves[0]) + 35 * Math.sin(k / 4 + waves[1]);
    for (const { c, w, h: hh } of climbs) {
      const d = (k - c) / w;
      v += hh * Math.exp(-d * d * (d < 0 ? 0.55 : 1.4));
    }
    return v;
  });
  const top = Math.max(...h);
  const X0 = 40;
  const X1 = 384;
  const Y0 = 248;
  const Y1 = 78;
  const X = (k) => X0 + (k / KM) * (X1 - X0);
  const Y = (v) => Y0 - (v / (Math.ceil(top / 500) * 500)) * (Y0 - Y1);
  let fill = "";
  for (let k = 0; k < KM; k += 5) {
    const g = ((h[k + 5] - h[k]) / 5000) * 100;
    const col = STEPS.find(([lim]) => g < lim)[1];
    let d = `M${f1(X(k))} ${Y0}`;
    for (let j = k; j <= k + 5; j++) d += `L${f1(X(j))} ${f1(Y(h[j]))}`;
    fill += `<path d="${d}L${f1(X(k + 5))} ${Y0}Z" fill="${col}"/>`;
  }
  const line = h.map((v, k) => `${k ? "L" : "M"}${f1(X(k))} ${f1(Y(v))}`).join("");
  let grid = "";
  for (let v = 500; v <= top + 200; v += 500)
    grid += `<path d="M${X0} ${f1(Y(v))}H${X1}" stroke="#c9ccc2" stroke-dasharray="2 3"/><text x="${X0 - 5}" y="${f1(Y(v) + 3.5)}" text-anchor="end" font-family="Source Sans 3, sans-serif" font-size="10" fill="#55524b">${fmt(v)}</text>`;
  for (let k = 0; k <= KM; k += 30)
    grid += `<text x="${f1(X(k))}" y="${Y0 + 15}" text-anchor="middle" font-family="Source Sans 3, sans-serif" font-size="10" fill="#55524b">${k}</text>`;
  const names = [...NAMES].sort(() => r() - 0.5);
  const tags = climbs
    .map(({ c, h: hh }, i) => {
      const k = Math.max(0, Math.min(KM, Math.round(c)));
      let m = k;
      for (let j = Math.max(0, k - 6); j <= Math.min(KM, k + 6); j++) if (h[j] > h[m]) m = j;
      const cat = hh > 1500 ? "HC" : hh > 1100 ? "1. Kat." : hh > 850 ? "2. Kat." : "3. Kat.";
      const x = X(m);
      const y = Y(h[m]);
      const ty = Math.min(y - 14, 60 + (i % 2) * 2);
      const anchor = x > 330 ? "end" : x < 80 ? "start" : "middle";
      return `<path d="M${f1(x)} ${f1(y - 3)}V${f1(ty + 6)}" stroke="#1d1d1b" stroke-width=".8"/>
        <text x="${f1(x)}" y="${f1(ty - 12)}" text-anchor="${anchor}" font-family="Source Sans 3, sans-serif" font-weight="700" font-size="12" fill="#1d1d1b">${names[i]}</text>
        <text x="${f1(x)}" y="${f1(ty + 1)}" text-anchor="${anchor}" font-family="Source Sans 3, sans-serif" font-size="10.5" fill="#1d1d1b">${fmt(h[m])} m · ${cat}</text>`;
    })
    .join("");
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#fbfbf8"/>${grid}${fill}
    <path d="${line}" fill="none" stroke="#1d1d1b" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M${X0} ${Y0}H${X1}" stroke="#1d1d1b"/>${tags}
    <text x="${X1}" y="${Y0 + 30}" text-anchor="end" font-family="Source Sans 3, sans-serif" font-size="10" fill="#55524b">km</text>
    <g font-family="Source Sans 3, sans-serif" font-size="10" fill="#1d1d1b">${STEPS.map(
      ([, c], i) =>
        `<rect x="${X0 + i * 52}" y="${Y0 + 24}" width="10" height="8" fill="${c}"/><text x="${X0 + 14 + i * 52}" y="${Y0 + 32}">${["&lt; 3 %", "3–6 %", "6–9 %", "≥ 9 %"][i]}</text>`,
    ).join("")}</g></svg>`;
}
