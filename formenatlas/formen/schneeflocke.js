// Snow crystal: six identical arms at 60°, side branches at 60° to the arm, mirrored on both sides.
// Every arm grew under the same conditions, so one profile is enough.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "schneeflocke",
  title: "Schneekristall",
  origin: "Wilson Bentley, erste Fotografien 1885; Ukichiro Nakaya, ab 1932",
  rules: [
    "Sechs gleiche Arme, 60° auseinander",
    "Seitenäste im Winkel von 60°, gespiegelt",
    "Ein Wachstumsprofil gilt für alle Arme",
  ],
  seeded: true,
};

export function draw({ seed = 17 } = {}) {
  const r = rng(seed);
  const L = 122;
  const branches = [];
  const n = 4 + Math.floor(r() * 4);
  for (let i = 0; i < n; i++) {
    const t = 0.18 + (i / n) * 0.72 + r() * 0.05;
    const len = (0.12 + r() * 0.34) * L * (1 - t * 0.55);
    branches.push([t * L, len, r() < 0.45]);
  }
  const plate = 10 + r() * 14;
  let arm = `M0 0H${L}`;
  const s60 = Math.sin(Math.PI / 3);
  const c60 = Math.cos(Math.PI / 3);
  for (const [p, len, sub] of branches) {
    for (const sgn of [1, -1]) {
      const ex = p + c60 * len;
      const ey = sgn * s60 * len;
      arm += `M${f1(p)} 0L${f1(ex)} ${f1(ey)}`;
      if (sub) {
        const q = 0.5;
        const mx = p + c60 * len * q;
        const my = sgn * s60 * len * q;
        const sl = len * 0.35;
        arm += `M${f1(mx)} ${f1(my)}l${f1(sl)} 0`;
      }
    }
  }
  const tip = `M${L} 0l-7 -5M${L} 0l-7 5`;
  const arms = [0, 60, 120, 180, 240, 300]
    .map((a) => `<path d="${arm}${tip}" transform="rotate(${a})"/>`)
    .join("");
  const hex = Array.from(
    { length: 6 },
    (_, i) =>
      `${f1(plate * Math.cos((i * Math.PI) / 3))},${f1(plate * Math.sin((i * Math.PI) / 3))}`,
  ).join(" ");
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#e9f0f5"/>
    <g transform="translate(200 150) rotate(-90)" stroke="#24507a" stroke-width="3.2" stroke-linecap="round" fill="none">${arms}<polygon points="${hex}" fill="#e9f0f5"/></g></svg>`;
}
