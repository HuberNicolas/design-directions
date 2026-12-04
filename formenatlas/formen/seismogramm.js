// Drum seismogram (helicorder): one trace per quarter hour, written left to right and stacked top to
// bottom like lines of text. Microseism everywhere; one earthquake with P wave, S wave and a long
// coda spills over the following lines. Synthetic signal.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "seismogramm",
  title: "Seismogramm",
  origin: "Trommelseismograf, ab 1900; Helikorder der Erdbebendienste",
  rules: [
    "Eine Zeile pro Zeitabschnitt, gelesen wie Text",
    "Erst die P-Welle, dann die stärkere S-Welle",
    "Die Koda klingt über mehrere Zeilen aus",
  ],
  seeded: true,
  note: "Signal erfunden",
};

export function draw({ seed = 9 } = {}) {
  const r = rng(seed);
  const LINES = 12;
  const X0 = 30;
  const X1 = 388;
  const STEP = 1.2;
  const per = Math.floor((X1 - X0) / STEP);
  const quakeLine = 3 + Math.floor(r() * 4);
  const tP = quakeLine * per + Math.floor(per * (0.15 + r() * 0.4));
  const tS = tP + 40 + Math.floor(r() * 40);
  const big = 16 + r() * 10;
  const ph = [r() * 6, r() * 6, r() * 6];
  const colours = ["#1d1d1b", "#b8321f", "#1d3f8a"];
  let out = "";
  for (let li = 0; li < LINES; li++) {
    const y0 = 34 + li * 21;
    let d = "";
    for (let i = 0; i <= per; i++) {
      const t = li * per + i;
      let v = 1.3 * Math.sin(t / 3.1 + ph[0]) + 0.9 * Math.sin(t / 1.7 + ph[1]) + (r() - 0.5) * 1.4;
      if (t >= tP) {
        const a = t < tS ? 0.25 * big * Math.exp(-(t - tP) / 90) : 0;
        const b = t >= tS ? big * Math.exp(-(t - tS) / 160) * Math.min(1, (t - tS) / 6) : 0;
        v += (a + b) * Math.sin(t * (t < tS ? 1.9 : 1.15) + ph[2]) * (0.6 + r() * 0.4);
      }
      d += `${i ? "L" : "M"}${f1(X0 + i * STEP)} ${f1(y0 + Math.max(-34, Math.min(34, v)))}`;
    }
    out += `<path d="${d}" fill="none" stroke="${colours[li % 3]}" stroke-width=".7" stroke-linejoin="round"/>`;
    out += `<text x="${X0 - 6}" y="${y0 + 3}" text-anchor="end" font-family="Source Sans 3, sans-serif" font-size="8.5" fill="#6b675e">${String(Math.floor(li / 4)).padStart(2, "0")}:${String((li % 4) * 15).padStart(2, "0")}</text>`;
  }
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="fa-seismogramm-clip"><rect x="0" y="8" width="400" height="284"/></clipPath></defs><rect width="400" height="300" fill="#f7f6f1"/>
    <g clip-path="url(#fa-seismogramm-clip)">${out}</g></svg>`;
}
