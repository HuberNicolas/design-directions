// Bohr model: a nucleus of protons and neutrons, electrons on circular shells. The shell counts come
// from the real ground-state configuration (Madelung rule, with copper and chromium as exceptions),
// the neutron count from the most common isotope. The seed picks an element from hydrogen to krypton.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "bohr",
  title: "Bohrsches Atommodell",
  origin: "Niels Bohr, 1913, nach Ernest Rutherford, 1911",
  rules: [
    "Kern in der Mitte, Elektronen auf festen Bahnen",
    "Jede Schale fasst höchstens 2n² Elektronen",
    "Nicht massstäblich: der Kern wäre unsichtbar klein",
  ],
  seeded: true,
};

const EL =
  "H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr".split(
    " ",
  );
const NAME =
  "Wasserstoff Helium Lithium Beryllium Bor Kohlenstoff Stickstoff Sauerstoff Fluor Neon Natrium Magnesium Aluminium Silicium Phosphor Schwefel Chlor Argon Kalium Calcium Scandium Titan Vanadium Chrom Mangan Eisen Cobalt Nickel Kupfer Zink Gallium Germanium Arsen Selen Brom Krypton".split(
    " ",
  );
const MASS = [
  1, 4, 7, 9, 11, 12, 14, 16, 19, 20, 23, 24, 27, 28, 31, 32, 35, 40, 39, 40, 45, 48, 51, 52, 55,
  56, 59, 58, 63, 64, 69, 74, 75, 80, 79, 84,
];
// Subshells in Madelung order: [n, capacity].
const ORDER = [
  [1, 2],
  [2, 2],
  [2, 6],
  [3, 2],
  [3, 6],
  [4, 2],
  [3, 10],
  [4, 6],
];

function shells(z) {
  const out = [0, 0, 0, 0];
  let left = z;
  for (const [n, cap] of ORDER) {
    const k = Math.min(cap, left);
    out[n - 1] += k;
    left -= k;
  }
  // Half-filled and filled d shells win one 4s electron.
  if (z === 24 || z === 29) {
    out[2]++;
    out[3]--;
  }
  return out.filter((k) => k > 0);
}

export function draw({ seed = 11 } = {}) {
  const r = rng(seed);
  r();
  const z = 1 + Math.floor(r() * EL.length);
  const sh = shells(z);
  const a = MASS[z - 1];
  const cx = 138;
  const cy = 150;
  // Nucleus: protons and neutrons packed on a sunflower spiral, shuffled.
  const kinds = [...Array(z).fill(1), ...Array(a - z).fill(0)];
  for (let i = kinds.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [kinds[i], kinds[j]] = [kinds[j], kinds[i]];
  }
  const pr = 3.6;
  let nuc = "";
  kinds.forEach((k, i) => {
    const rad = pr * 0.95 * Math.sqrt(i + 0.5);
    const ang = i * 2.39996;
    nuc += `<circle cx="${f1(cx + rad * Math.cos(ang))}" cy="${f1(cy + rad * Math.sin(ang))}" r="${pr}" fill="${k ? "#c8463a" : "#8d96a3"}" stroke="#14181f" stroke-width="0.6"/>`;
  });
  const core = pr * Math.sqrt(a) + 6;
  const gap = Math.min(30, (128 - core) / sh.length);
  let orbits = "";
  let electrons = "";
  sh.forEach((k, s) => {
    const R = core + gap * (s + 1);
    orbits += `<circle cx="${cx}" cy="${cy}" r="${f1(R)}"/>`;
    const off = r() * Math.PI * 2;
    for (let e = 0; e < k; e++) {
      const ang = off + (e * Math.PI * 2) / k;
      electrons += `<circle cx="${f1(cx + R * Math.cos(ang))}" cy="${f1(cy + R * Math.sin(ang))}" r="3.4"/>`;
    }
  });
  const t = `font-family="Source Sans 3, sans-serif" fill="#d9dee6"`;
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#14181f"/>
    <g fill="none" stroke="#4a5566" stroke-width="1">${orbits}</g>${nuc}<g fill="#7fc4ff">${electrons}</g>
    <text x="282" y="98" font-family="Inter Tight, sans-serif" font-weight="700" font-size="44" fill="#f2f4f7">${EL[z - 1]}</text>
    <text x="282" y="52" font-size="12" ${t}>${z}</text>
    <text x="282" y="118" font-size="12" ${t}>${NAME[z - 1]}</text>
    <text x="282" y="148" font-size="10" ${t}>${sh.length === 1 ? "Schale" : "Schalen"} ${sh.join(" · ")}</text>
    <text x="282" y="164" font-size="10" ${t}>${z} ${z === 1 ? "Proton" : "Protonen"}</text><text x="282" y="178" font-size="10" ${t}>${a - z} ${a - z === 1 ? "Neutron" : "Neutronen"}</text>
    <circle cx="286" cy="206" r="3.6" fill="#c8463a"/><text x="296" y="209" font-size="10" ${t}>Proton</text>
    <circle cx="286" cy="222" r="3.6" fill="#8d96a3"/><text x="296" y="225" font-size="10" ${t}>Neutron</text>
    <circle cx="286" cy="238" r="3.4" fill="#7fc4ff"/><text x="296" y="241" font-size="10" ${t}>Elektron</text></svg>`;
}
