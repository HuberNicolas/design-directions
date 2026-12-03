// Tree rings: one ring per year, its width is the year's growth. Wet years wide, dry years narrow;
// the dark line is the latewood. A crack runs from the pith to the bark.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "jahresringe",
  title: "Jahresringe",
  origin: "Dendrochronologie, A. E. Douglass, ab 1904",
  rules: [
    "Ein Ring pro Jahr, Breite = Wachstum",
    "Spätholz als dunkle Linie",
    "Leicht exzentrisch: der Baum stand am Hang",
  ],
  seeded: true,
};

export function draw({ seed = 5 } = {}) {
  const r = rng(seed);
  const cx = 205;
  const cy = 150;
  const years = 38;
  const widths = Array.from(
    { length: years },
    (_, i) => 1.5 + r() * 1.9 + (i < 8 ? 1.4 : 0) - (r() < 0.12 ? 1.1 : 0),
  );
  const wob = Array.from({ length: 6 }, () => r() * 2 * Math.PI);
  let rad = 3;
  let rings = "";
  const ring = (R, i) => {
    let d = "";
    for (let a = 0; a <= 360; a += 6) {
      const t = (a * Math.PI) / 180;
      const rr =
        R *
          (1 +
            0.06 * Math.sin(t + wob[0]) +
            0.03 * Math.sin(3 * t + wob[1]) +
            0.012 * Math.sin(7 * t + wob[2])) +
        R * 0.12 * Math.cos(t - 0.4);
      d += `${d ? "L" : "M"}${f1(cx + rr * Math.cos(t))} ${f1(cy + rr * Math.sin(t) * 0.92)}`;
    }
    return d + "Z";
  };
  for (let i = 0; i < years; i++) {
    rad += widths[i];
    rings += `<path d="${ring(rad, i)}" fill="none" stroke="#7a4b24" stroke-width="${widths[i] < 1.2 ? 1.6 : 0.9}" opacity=".85"/>`;
  }
  const bark = ring(rad + 9, years);
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#f3efe6"/>
    <path d="${bark}" fill="#5a3a22"/>
    <path d="${ring(rad + 1, years)}" fill="#e7c99a"/>
    ${rings}
    <circle cx="${cx}" cy="${cy}" r="2.5" fill="#5a3a22"/>
    <path d="M${cx + 4} ${cy - 2}L${cx + 60} ${cy - 30}L${cx + 92} ${cy - 38}" fill="none" stroke="#3f2816" stroke-width="2"/></svg>`;
}
