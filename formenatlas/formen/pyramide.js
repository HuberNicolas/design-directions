// Population pyramid: age on the vertical axis in five-year bands, men to the left, women to the
// right, bar length is the share. A young society is a pyramid, an ageing one a bell or an urn.
// The generator moves between both shapes. Values invented.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "pyramide",
  title: "Bevölkerungspyramide",
  origin: "Francis Amasa Walker, Statistischer Atlas der USA, 1874",
  rules: [
    "Alter nach oben, in gleichen Klassen",
    "Männer links, Frauen rechts, gleiche Skala",
    "Die Silhouette erzählt: Pyramide, Glocke, Urne",
  ],
  seeded: true,
  note: "Werte erfunden",
};

export function draw({ seed = 8 } = {}) {
  const r = rng(seed);
  const BANDS = 20; // 0–4 up to 95–99
  const ageing = r(); // 0 young, 1 old
  const boom = 6 + Math.floor(r() * 6);
  const shape = Array.from({ length: BANDS }, (_, i) => {
    const young = Math.exp(-i / 6.5);
    const old = i < 13 ? 0.85 + 0.15 * Math.sin(i / 3) : Math.exp(-(i - 13) / 2.6) * 0.95;
    const b = Math.exp(-((i - boom) ** 2) / 4) * 0.25 * ageing;
    return young * (1 - ageing) + old * ageing + b + (r() - 0.5) * 0.04;
  });
  const max = Math.max(...shape);
  const CX = 200;
  const W = 150;
  const H = 11;
  const Y0 = 262;
  let bars = "";
  shape.forEach((s, i) => {
    const y = Y0 - (i + 1) * H;
    const m = (s / max) * W * (i > 15 ? 0.8 : 1);
    const f = (s / max) * W * (i > 12 ? 1.1 : 1);
    bars += `<rect x="${f1(CX - 14 - m)}" y="${y}" width="${f1(m)}" height="${H - 1.6}" fill="#3e6d8e"/><rect x="${CX + 14}" y="${y}" width="${f1(Math.min(W + 18, f))}" height="${H - 1.6}" fill="#c8664a"/>`;
    if (i % 2 === 0)
      bars += `<text x="${CX}" y="${y + H - 3}" text-anchor="middle" font-family="Source Sans 3, sans-serif" font-size="8.5" fill="#55524b">${i * 5}</text>`;
  });
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#f6f5f1"/>${bars}
    <text x="${CX - 20}" y="${Y0 + 20}" text-anchor="end" font-family="Source Sans 3, sans-serif" font-weight="600" font-size="12" fill="#3e6d8e">Männer</text>
    <text x="${CX + 20}" y="${Y0 + 20}" font-family="Source Sans 3, sans-serif" font-weight="600" font-size="12" fill="#c8664a">Frauen</text>
    <text x="${CX}" y="30" text-anchor="middle" font-family="Source Sans 3, sans-serif" font-size="10" fill="#55524b">Alter</text></svg>`;
}
