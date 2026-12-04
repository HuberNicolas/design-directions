// Tide curve: water level over three days at a semidiurnal coast, two highs and two lows a day,
// each about 50 minutes later than the day before. A slow envelope from spring to neap tide.
// Times and heights are written at every turn. Invented place, invented values.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "gezeiten",
  title: "Gezeitenkurve",
  origin: "Gezeitentafeln der Häfen; Pegelschreiber ab dem 19. Jahrhundert",
  rules: [
    "Zweimal Hoch- und zweimal Niedrigwasser pro Tag",
    "Jeden Tag rund 50 Minuten später",
    "Zeit und Höhe an jedem Wendepunkt",
  ],
  seeded: true,
  note: "Ort und Werte erfunden",
};

const HOURS = 72;
const PERIOD = 12.42;
const DAYS = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];

export function draw({ seed = 4 } = {}) {
  const r = rng(seed);
  const phase = r() * PERIOD;
  const mean = 2.2 + r() * 0.6;
  const amp = 1.4 + r() * 0.6;
  const spring = r() * 6;
  const day0 = Math.floor(r() * 7);
  const level = (t) =>
    mean +
    amp *
      (1 + 0.25 * Math.cos((t / 24) * 0.9 + spring)) *
      Math.cos(((t - phase) / PERIOD) * 2 * Math.PI) +
    0.18 * Math.cos(((t - phase) / 24.8) * 2 * Math.PI);
  const X0 = 30;
  const X1 = 388;
  const Y0 = 236;
  const Y1 = 50;
  const X = (t) => X0 + (t / HOURS) * (X1 - X0);
  const Y = (h) => Y0 - (h / 5) * (Y0 - Y1);
  let d = `M${X0} ${Y0}`;
  const pts = [];
  for (let i = 0; i <= HOURS * 4; i++) {
    const t = i / 4;
    pts.push([t, level(t)]);
    d += `L${f1(X(t))} ${f1(Y(level(t)))}`;
  }
  d += `L${X1} ${Y0}Z`;
  let grid = "";
  for (let k = 0; k <= 3; k++) {
    grid += `<path d="M${f1(X(k * 24))} ${Y1 - 12}V${Y0}" stroke="#7d93a3" stroke-width="${k % 3 ? 1 : 0}"/>`;
    if (k < 3)
      grid += `<text x="${f1(X(k * 24 + 12))}" y="${Y0 + 30}" text-anchor="middle" font-family="Source Sans 3, sans-serif" font-weight="600" font-size="11" fill="#1d2a33">${DAYS[(day0 + k) % 7]}</text>`;
  }
  for (let t = 6; t < HOURS; t += 6)
    if (t % 24)
      grid += `<path d="M${f1(X(t))} ${Y0}v4" stroke="#55626b"/><text x="${f1(X(t))}" y="${Y0 + 14}" text-anchor="middle" font-family="Source Sans 3, sans-serif" font-size="9" fill="#55626b">${String(t % 24).padStart(2, "0")}</text>`;
  for (let h = 1; h <= 4; h++)
    grid += `<path d="M${X0} ${f1(Y(h))}H${X1}" stroke="#c4d2da" stroke-dasharray="2 3"/><text x="${X0 - 4}" y="${f1(Y(h) + 3)}" text-anchor="end" font-family="Source Sans 3, sans-serif" font-size="9" fill="#55626b">${h} m</text>`;
  let marks = "";
  for (let i = 1; i < pts.length - 1; i++) {
    const [t, h] = pts[i];
    const hi = h > pts[i - 1][1] && h >= pts[i + 1][1];
    const lo = h < pts[i - 1][1] && h <= pts[i + 1][1];
    if (!hi && !lo) continue;
    const hh = Math.floor(t % 24);
    const mm = Math.round((t % 1) * 60);
    const y = Y(h) + (hi ? -8 : 15);
    marks += `<circle cx="${f1(X(t))}" cy="${f1(Y(h))}" r="2" fill="#1d2a33"/><text x="${f1(X(t))}" y="${f1(y)}" text-anchor="middle" font-family="Source Sans 3, sans-serif" font-size="8.5" fill="#1d2a33">${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}<tspan x="${f1(X(t))}" dy="${hi ? -9 : 9}" font-weight="700">${h.toFixed(1).replace(".", ",")}</tspan></text>`;
  }
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#f4f7f8"/>${grid}
    <path d="${d}" fill="#9cc3d6" fill-opacity=".55" stroke="#1f5c7a" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M${X0} ${Y0}H${X1}" stroke="#1d2a33"/>${marks}
    <text x="${X0}" y="22" font-family="Source Sans 3, sans-serif" font-weight="700" font-size="12" fill="#1d2a33">Pegel Port Exemple</text></svg>`;
}
