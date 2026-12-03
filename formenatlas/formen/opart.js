// Op Art: black and white stripes of equal width whose edges swell into waves. The amplitude grows
// across the field and the phase shifts per stripe, so the eye reads motion in a still image.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "opart",
  title: "Op-Art",
  origin: "Op-Art, 1960er-Jahre",
  rules: [
    "Nur Schwarz und Weiss",
    "Gleiche Elemente, stetig verändert",
    "Die Bewegung entsteht im Auge",
  ],
  seeded: true,
  note: "Generiert, kein bestimmtes Werk",
};

export function draw({ seed = 5 } = {}) {
  const r = rng(seed);
  const rows = 26;
  const h = 300 / rows;
  const freq = 0.018 + r() * 0.02;
  const shift = 0.15 + r() * 0.35;
  const ampMax = h * (0.9 + r() * 0.7);
  const edge = (i) => {
    const pts = [];
    for (let x = 0; x <= 400; x += 4) {
      const amp = ampMax * Math.pow(Math.sin((x / 400) * Math.PI), 1.6);
      pts.push([x, i * h + amp * Math.sin(x * freq + i * shift)]);
    }
    return pts;
  };
  let out = "";
  for (let i = -2; i < rows + 2; i += 2) {
    const top = edge(i);
    const bot = edge(i + 1).reverse();
    out += `<path d="M${[...top, ...bot].map(([x, y]) => `${x} ${f1(y)}`).join("L")}Z"/>`;
  }
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#f7f6f2"/><g fill="#121212">${out}</g></svg>`;
}
