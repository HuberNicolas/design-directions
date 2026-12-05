// Constructivist composition: everything is laid on one steep main axis and its perpendicular, so
// the page leans. A circle, a red wedge driven into it, bars, and short words that run with the
// axis. Red, black and paper only. Generated, not a copy of any poster.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "konstruktivismus",
  title: "Konstruktivismus",
  origin: "Russische Avantgarde, Plakate und Typografie ab 1919",
  rules: [
    "Die Diagonale ersetzt die Waagrechte: eine Hauptachse und ihre Senkrechte",
    "Rot, Schwarz und Papier",
    "Kreis, Keil, Balken; Schrift läuft mit der Achse",
  ],
  seeded: true,
  note: "Generiert, Wörter neutral gewählt",
};

const WORDS = ["FORM", "KRAFT", "ACHSE", "BAU", "LINIE", "WERK", "RAUM", "PLAN"];

export function draw({ seed = 17 } = {}) {
  const r = rng(seed);
  const red = "#c8231d";
  const ink = "#151313";
  const paper = "#ece4d3";
  const a = (r() < 0.5 ? -1 : 1) * (22 + r() * 14);
  const cx = 150 + r() * 100;
  const cy = 120 + r() * 60;
  const R = 70 + r() * 25;
  const circleRed = r() < 0.5;
  // Bars: all at angle a or a + 90, placed in the rotated frame.
  let bars = "";
  const n = 4 + Math.floor(r() * 3);
  for (let i = 0; i < n; i++) {
    const across = r() < 0.3;
    const len = 60 + r() * 180;
    const w = [6, 10, 16, 28][Math.floor(r() * 4)];
    const x = -220 + r() * 300;
    const y = -140 + r() * 260;
    const fill = i === 0 ? red : ink;
    bars += across
      ? `<rect x="${f1(x)}" y="${f1(y)}" width="${w}" height="${f1(len)}" fill="${fill}"/>`
      : `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(len)}" height="${w}" fill="${fill}"/>`;
  }
  // The wedge points into the circle along the main axis.
  const wl = R * 1.9;
  const wedge = `<path d="M${f1(-wl - R * 0.4)} ${f1(-R * 0.42)}L${f1(-R * 0.15)} 0L${f1(-wl - R * 0.4)} ${f1(R * 0.42)}Z" fill="${circleRed ? ink : red}"/>`;
  const circle = `<circle cx="0" cy="0" r="${f1(R)}" fill="${circleRed ? red : ink}"/>`;
  const w1 = WORDS[Math.floor(r() * WORDS.length)];
  const w2 = WORDS[Math.floor(r() * WORDS.length)];
  const text = `<text x="${f1(R + 14)}" y="${f1(-8)}" font-family="Inter Tight, sans-serif" font-weight="800" font-size="34" fill="${ink}">${w1}</text>
    <text x="${f1(R + 16)}" y="${f1(14)}" font-family="Inter Tight, sans-serif" font-weight="600" font-size="13" letter-spacing="3" fill="${red}">${w2}</text>`;
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="${paper}"/>
    <g transform="translate(${f1(cx)} ${f1(cy)}) rotate(${f1(a)})">${bars}${circle}${wedge}${text}
    <rect x="${f1(-R)}" y="${f1(R + 18)}" width="${f1(R * 3.2)}" height="5" fill="${ink}"/></g></svg>`;
}
