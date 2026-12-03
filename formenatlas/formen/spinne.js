// Spider (radar) chart: eight axes from 0 at the centre to 100 at the rim, a profile as a closed
// polygon, a second profile as an outline for comparison. Axes and values invented.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "spinne",
  title: "Politspinne",
  origin: "Netzdiagramm; in der Schweiz vertraut aus Online-Wahlhilfen",
  rules: [
    "Acht Achsen, 0 in der Mitte, 100 am Rand",
    "Ein Profil als Fläche, ein zweites als Linie",
    "Ringe in Viertelschritten als Mass",
  ],
  seeded: true,
  note: "Achsen und Werte erfunden",
};
const AXES = [
  "Digitalisierung",
  "Verkehr",
  "Umwelt",
  "Soziales",
  "Aussenpolitik",
  "Sicherheit",
  "Wirtschaft",
  "Bildung",
];

export function draw({ seed = 6 } = {}) {
  const r = rng(seed);
  const cx = 200;
  const cy = 152;
  const R = 98;
  const pt = (i, v) => {
    const a = (i / 8) * 2 * Math.PI - Math.PI / 2;
    return [cx + R * (v / 100) * Math.cos(a), cy + R * (v / 100) * Math.sin(a)];
  };
  let grid = "";
  for (const v of [25, 50, 75, 100])
    grid += `<polygon points="${AXES.map((_, i) => pt(i, v).map(f1).join(",")).join(" ")}" fill="none" stroke="#c9c2b3" stroke-width="${v === 100 ? 1.4 : 0.8}"/>`;
  grid += AXES.map(
    (_, i) =>
      `<path d="M${cx} ${cy}L${pt(i, 100).map(f1).join(" ")}" stroke="#c9c2b3" stroke-width="0.8"/>`,
  ).join("");
  const prof = () => AXES.map(() => 15 + r() * 80);
  const A = prof();
  const B = prof();
  const poly = (vals) => vals.map((v, i) => pt(i, v).map(f1).join(",")).join(" ");
  const labels = AXES.map((t, i) => {
    const [x, y] = pt(i, 116);
    const anchor = Math.abs(x - cx) < 4 ? "middle" : x > cx ? "start" : "end";
    return `<text x="${f1(x)}" y="${f1(y + 4)}" text-anchor="${anchor}" font-family="Source Sans 3, sans-serif" font-size="11.5" fill="#3a3833">${t}</text>`;
  }).join("");
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#faf8f3"/>${grid}
    <polygon points="${poly(A)}" fill="#c0392b" fill-opacity=".28" stroke="#a5301f" stroke-width="2" stroke-linejoin="round"/>
    <polygon points="${poly(B)}" fill="none" stroke="#1f4e79" stroke-width="2" stroke-dasharray="5 3" stroke-linejoin="round"/>
    ${labels}</svg>`;
}
