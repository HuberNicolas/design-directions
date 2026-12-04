// Hertzsprung–Russell diagram: every star a dot, temperature falls to the right, luminosity rises
// on a log scale. The main sequence is the diagonal, giants sit top right, white dwarfs bottom
// left. The dot colour is the star's colour. A synthetic population, the Sun at its real place.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "hertzsprung",
  title: "Hertzsprung-Russell-Diagramm",
  origin: "Ejnar Hertzsprung und Henry Norris Russell, um 1910",
  rules: [
    "Temperatur nach rechts abnehmend, heiss steht links",
    "Leuchtkraft logarithmisch nach oben",
    "Farbe des Punkts ist die Farbe des Sterns",
  ],
  seeded: true,
  note: "Sterne erfunden, die Sonne an ihrem Ort",
};

// log T from 4.6 (40’000 K) to 3.4 (2’500 K); log L from −4 to 6.
const X0 = 46;
const X1 = 388;
const Y0 = 262;
const Y1 = 16;
const X = (lt) => X0 + ((4.6 - lt) / 1.2) * (X1 - X0);
const Y = (ll) => Y0 - ((ll + 4) / 10) * (Y0 - Y1);

// Star colour by temperature, interpolated between approximate blackbody colours.
const STOPS = [
  [2500, [255, 150, 70]],
  [3500, [255, 190, 120]],
  [5000, [255, 228, 190]],
  [6000, [255, 244, 234]],
  [7500, [236, 240, 255]],
  [10000, [202, 216, 255]],
  [40000, [155, 176, 255]],
];
function colour(t) {
  let i = 0;
  while (i < STOPS.length - 2 && t > STOPS[i + 1][0]) i++;
  const [ta, a] = STOPS[i];
  const [tb, b] = STOPS[i + 1];
  const u = Math.max(0, Math.min(1, (t - ta) / (tb - ta)));
  return `rgb(${a.map((v, k) => Math.round(v + (b[k] - v) * u)).join(",")})`;
}

export function draw({ seed = 2 } = {}) {
  const r = rng(seed);
  const g = () => (r() + r() + r() - 1.5) / 1.5; // rough normal, −1..1
  const stars = [];
  for (let i = 0; i < 420; i++) {
    const lt = 3.48 + Math.pow(r(), 1.8) * 1.05;
    stars.push([lt, 6.9 * (lt - 3.762) + g() * 0.35, 1.4 + r() * 0.8]);
  }
  for (let i = 0; i < 70; i++)
    stars.push([3.58 + r() * 0.17, 1.4 + r() * 1.6 + (3.75 - 3.66) * 4, 1.8 + r() * 0.9]);
  for (let i = 0; i < 16; i++) stars.push([3.55 + r() * 0.9, 4.5 + r() * 1.2, 2.6 + r() * 1.2]);
  for (let i = 0; i < 40; i++) {
    const lt = 3.75 + r() * 0.6;
    stars.push([lt, -3.6 + (lt - 3.75) * 3 + g() * 0.25, 1.2]);
  }
  const dots = stars
    .filter(([lt, ll]) => lt > 3.4 && lt < 4.6 && ll > -4 && ll < 6)
    .map(
      ([lt, ll, s]) =>
        `<circle cx="${f1(X(lt))}" cy="${f1(Y(ll))}" r="${s.toFixed(2)}" fill="${colour(Math.pow(10, lt))}"/>`,
    )
    .join("");
  let axes = "";
  for (const [t, label] of [
    [30000, "30’000"],
    [10000, "10’000"],
    [6000, "6’000"],
    [3000, "3’000"],
  ])
    axes += `<path d="M${f1(X(Math.log10(t)))} ${Y0}v5" stroke="#8a90a8"/><text x="${f1(X(Math.log10(t)))}" y="${Y0 + 16}" text-anchor="middle" font-family="Source Sans 3, sans-serif" font-size="10" fill="#b7bccd">${label}</text>`;
  for (let ll = -4; ll <= 6; ll += 2)
    axes += `<path d="M${X0 - 5} ${f1(Y(ll))}h5" stroke="#8a90a8"/><text x="${X0 - 8}" y="${f1(Y(ll) + 3.5)}" text-anchor="end" font-family="Source Sans 3, sans-serif" font-size="10" fill="#b7bccd">10<tspan dy="-4" font-size="7.5">${ll}</tspan></text>`;
  const sun = [X(3.762), Y(0)];
  const label = (x, y, t, a = "start") =>
    `<text x="${x}" y="${y}" text-anchor="${a}" font-family="Source Sans 3, sans-serif" font-style="italic" font-size="11.5" fill="#e3e6f0">${t}</text>`;
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#0e1120"/>
    <path d="M${X0} ${Y1}V${Y0}H${X1}" fill="none" stroke="#8a90a8"/>${axes}${dots}
    <circle cx="${f1(sun[0])}" cy="${f1(sun[1])}" r="5.5" fill="none" stroke="#ffe08a" stroke-width="1.2"/><circle cx="${f1(sun[0])}" cy="${f1(sun[1])}" r="1.3" fill="#ffe08a"/>
    ${label(f1(sun[0] + 9), f1(sun[1] + 4), "Sonne")}
    ${label(118, 96, "Hauptreihe")}${label(300, 66, "Riesen")}${label(170, 34, "Überriesen")}${label(70, 226, "Weisse Zwerge")}
    <text x="${X1}" y="296" text-anchor="end" font-family="Source Sans 3, sans-serif" font-size="10" fill="#b7bccd">Temperatur in K</text>
    <text x="10" y="${Y1 - 4 + 6}" font-family="Source Sans 3, sans-serif" font-size="10" fill="#b7bccd" transform="rotate(-90 10 ${Y1 + 2})" text-anchor="end">Leuchtkraft in Sonnen</text></svg>`;
}
