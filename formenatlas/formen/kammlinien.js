// Ridgeline plot: many series stacked with an offset, each line hides the ones behind it.
// The form became famous through stacked radio-pulsar plots (1970); this is a generic ridgeline.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "kammlinien",
  title: "Kammlinien",
  origin: "Gestapelte Pulsar-Messungen, 1970; heute Ridgeline-Plot",
  rules: [
    "Viele Reihen mit festem Versatz gestapelt",
    "Jede Linie verdeckt, was hinter ihr liegt",
    "Der Gipfel wandert: Veränderung über die Reihen",
  ],
  seeded: true,
};

export function draw({ seed = 11 } = {}) {
  const r = rng(seed);
  const rows = 26;
  let out = "";
  for (let i = 0; i < rows; i++) {
    const base = 50 + i * 9.4;
    const drift = 120 + i * 6 + (r() - 0.5) * 14;
    const c1 = drift - 10 + r() * 10;
    const c2 = drift + 18 + r() * 14;
    let d = `M60 ${f1(base)}`;
    for (let x = 60; x <= 340; x += 3) {
      const centre = Math.exp(-((x - drift) ** 2) / 3200);
      const y =
        base -
        (r() * 3 +
          centre *
            (18 * Math.exp(-((x - c1) ** 2) / 120) +
              26 * Math.exp(-((x - c2) ** 2) / 200) +
              r() * 10));
      d += `L${x} ${f1(y)}`;
    }
    out += `<path d="${d}L340 ${f1(base + 40)}L60 ${f1(base + 40)}Z" fill="#f4f1ea" stroke="none"/><path d="${d}" fill="none" stroke="#1d2433" stroke-width="1.4" stroke-linejoin="round"/>`;
  }
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#f4f1ea"/>${out}</svg>`;
}
