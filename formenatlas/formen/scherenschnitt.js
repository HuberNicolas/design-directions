// Swiss paper cut in the manner of the Saanenland and the Pays-d'Enhaut: black paper folded once, so
// only the left half is drawn and the right is its mirror. A tree of life in the middle, a cattle
// procession on the ground line toward it, firs at the sides, all held together by the frame.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "scherenschnitt",
  title: "Scherenschnitt",
  origin: "Saanenland und Pays-d'Enhaut, ab dem frühen 19. Jahrhundert",
  rules: [
    "Einmal gefaltet: alles ist an der Mitte gespiegelt",
    "Schwarz auf Weiss, jede Form hängt mit den anderen zusammen",
    "Lebensbaum in der Mitte, Alpaufzug auf der Grundlinie",
  ],
  seeded: true,
  note: "Generiert, keine Vorlage",
};

const heart = (x, y, s, a) =>
  `<path transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})" d="M0 ${f1(s * 0.45)}C${f1(-s * 0.7)} ${f1(-s * 0.05)} ${f1(-s * 0.4)} ${f1(-s * 0.7)} 0 ${f1(-s * 0.28)}C${f1(s * 0.4)} ${f1(-s * 0.7)} ${f1(s * 0.7)} ${f1(-s * 0.05)} 0 ${f1(s * 0.45)}Z"/>`;
const leaf = (x, y, s, a) =>
  `<path transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})" d="M0 ${f1(s * 0.5)}Q${f1(-s * 0.55)} 0 0 ${f1(-s * 0.6)}Q${f1(s * 0.55)} 0 0 ${f1(s * 0.5)}Z"/>`;
const tulip = (x, y, s, a) =>
  `<path transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})" d="M0 ${f1(s * 0.45)}C${f1(-s * 0.5)} ${f1(s * 0.3)} ${f1(-s * 0.5)} ${f1(-s * 0.2)} ${f1(-s * 0.45)} ${f1(-s * 0.55)}L${f1(-s * 0.18)} ${f1(-s * 0.25)}L0 ${f1(-s * 0.6)}L${f1(s * 0.18)} ${f1(-s * 0.25)}L${f1(s * 0.45)} ${f1(-s * 0.55)}C${f1(s * 0.5)} ${f1(-s * 0.2)} ${f1(s * 0.5)} ${f1(s * 0.3)} 0 ${f1(s * 0.45)}Z"/>`;

function cow(x, y) {
  return `<rect x="${x}" y="${y - 19}" width="32" height="14" rx="5"/>
    <rect x="${x + 2}" y="${y - 8}" width="3.2" height="8"/><rect x="${x + 7}" y="${y - 8}" width="3.2" height="8"/>
    <rect x="${x + 22}" y="${y - 8}" width="3.2" height="8"/><rect x="${x + 27}" y="${y - 8}" width="3.2" height="8"/>
    <path d="M${x + 29} ${y - 18}L${x + 39} ${y - 16}L${x + 43} ${y - 10}L${x + 39} ${y - 8}L${x + 30} ${y - 9}Z"/>
    <path d="M${x + 35} ${y - 16}q-1 -5 -5 -6M${x + 37} ${y - 16}q2 -5 6 -5M${x + 1} ${y - 17}q-5 4 -3 12" fill="none" stroke="#141414" stroke-width="1.6"/>
    <circle cx="${x + 33}" cy="${y - 6}" r="2.4"/>`;
}

function fir(x, y, h) {
  let s = `<rect x="${f1(x - 2)}" y="${f1(y - 10)}" width="4" height="10"/>`;
  for (let i = 0; i < 3; i++) {
    const w = h * (0.42 - i * 0.1);
    const yb = y - 8 - i * h * 0.26;
    s += `<path d="M${f1(x - w)} ${f1(yb)}L${f1(x)} ${f1(yb - h * 0.42)}L${f1(x + w)} ${f1(yb)}Z"/>`;
  }
  return s;
}

export function draw({ seed = 43 } = {}) {
  const r = rng(seed);
  r();
  const ground = 246;
  const tip = [heart, leaf, tulip][Math.floor(r() * 3)];
  let half = "";
  // Trunk, tapering, rooted in the ground band.
  half += `<path d="M186 ${ground}C194 ${ground - 30} 195 150 197 70H200V${ground}Z"/>`;
  const levels = 3 + Math.floor(r() * 2);
  for (let i = 0; i < levels; i++) {
    const y0 = ground - 50 - i * (150 / levels);
    const reach = 92 - i * (55 / levels) + r() * 10;
    const lift = 28 + r() * 20;
    const ex = 198 - reach;
    const ey = y0 - lift;
    half += `<path d="M198 ${f1(y0)}Q${f1(198 - reach * 0.55)} ${f1(y0 + 6)} ${f1(ex)} ${f1(ey)}" fill="none" stroke="#141414" stroke-width="${f1(4.4 - i * 0.6)}" stroke-linecap="round"/>`;
    half += tip(ex - 2, ey - 9, 18 - i * 1.5, -30);
    // Small side shoots along the branch, each with its own tip.
    const mx = 198 - reach * 0.5;
    const my = y0 - lift * 0.25;
    half += `<path d="M${f1(mx)} ${f1(my)}q-4 -14 2 -24" fill="none" stroke="#141414" stroke-width="2"/>`;
    half += tip(mx + 2, my - 30, 11, 10);
  }
  half += heart(200, 60, 26, 0);
  // A bird on the lowest branch, perched toward the trunk.
  if (r() < 0.7) {
    const bx = 150;
    const by = ground - 62;
    half += `<path d="M${bx - 12} ${by}Q${bx - 6} ${by - 11} ${bx + 4} ${by - 9}L${bx + 10} ${by - 12}L${bx + 7} ${by - 7}Q${bx + 6} ${by + 1} ${bx - 4} ${by + 1}L${bx - 16} ${by - 5}Z"/><path d="M${bx - 2} ${by}v6" stroke="#141414" stroke-width="1.6"/>`;
  }
  // Procession: cows walk toward the tree.
  const big = r() < 0.5;
  const k = big ? 1.3 : 1.05;
  const xs = big ? [124, 70] : [140, 98, 56];
  for (const x of xs)
    half += `<g transform="translate(${x} ${ground}) scale(${k}) translate(0 ${-ground})">${cow(0, ground)}</g>`;
  half += big ? fir(44, ground, 48 + r() * 8) : fir(34, ground, 44 + r() * 10);
  // Grass tufts along the ground band.
  for (let x = 24; x < 200; x += 9 + r() * 7) half += `<path d="M${f1(x)} ${ground}l2 -6l2 6Z"/>`;
  const frame = `<path fill-rule="evenodd" d="M12 12H388V288H12ZM20 20V280H380V20Z"/>
    <rect x="20" y="${ground}" width="360" height="8"/><path d="M20 ${ground + 8}H380" stroke="#141414"/>
    <path d="M20 270H380" stroke="#141414" stroke-width="2"/>`;
  let scallops = "";
  for (let x = 20; x < 380; x += 12) scallops += `<path d="M${x} 20a6 6 0 0 0 12 0Z"/>`;
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#f5f1e8"/>
    <g fill="#141414">${frame}${scallops}<g id="fa-scherenschnitt-half">${half}</g><g transform="translate(400 0) scale(-1 1)">${half}</g></g></svg>`;
}
