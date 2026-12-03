// Periodic table: 18 groups, 7 periods, lanthanides and actinides set below as two rows.
// The outline alone is recognisable; colour shows the s, p, d and f blocks.
export const meta = {
  slug: "periodensystem",
  title: "Periodensystem",
  origin: "Dmitri Mendelejew und Lothar Meyer, 1869",
  rules: [
    "18 Gruppen, 7 Perioden",
    "f-Block als zwei Reihen darunter",
    "Farbe nach Block: s, p, d, f",
  ],
};

const SYM =
  "H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og".split(
    " ",
  );
const BLOCK = { s: "#f0b45a", p: "#8fc4b6", d: "#a9b9d8", f: "#e5aaa2" };

// Group (column) and row for atomic number z; rows 9 and 10 are the f-block rows.
export function place(z) {
  if (z === 1) return [1, 1];
  if (z === 2) return [18, 1];
  const short = (start, period) =>
    z - start < 2 ? [z - start + 1, period] : [z - start + 11, period];
  if (z <= 10) return short(3, 2);
  if (z <= 18) return short(11, 3);
  if (z <= 36) return [z - 18, 4];
  if (z <= 54) return [z - 36, 5];
  if (z <= 56) return [z - 54, 6];
  if (z <= 71) return [z - 54, 9];
  if (z <= 86) return [z - 68, 6];
  if (z <= 88) return [z - 86, 7];
  if (z <= 103) return [z - 86, 10];
  return [z - 100, 7];
}
const block = (z, col, row) => (row >= 9 ? "f" : col <= 2 || z === 2 ? "s" : col >= 13 ? "p" : "d");

export function draw() {
  const C = 21;
  const X = 11;
  const Y = 12;
  const cells = SYM.map((s, i) => {
    const z = i + 1;
    const [col, row] = place(z);
    const x = X + (col - 1) * C;
    const y = Y + (row - 1) * C + (row >= 9 ? -C + 8 : 0);
    return `<rect x="${x + 0.5}" y="${y + 0.5}" width="${C - 1}" height="${C - 1}" fill="${BLOCK[block(z, col, row)]}"/>
      <text x="${x + 2.2}" y="${y + 6.6}" font-family="Geist Mono, monospace" font-size="4.6" fill="#2a2a28">${z}</text>
      <text x="${x + C / 2}" y="${y + 16}" text-anchor="middle" font-family="Inter Tight, sans-serif" font-weight="700" font-size="8.2" fill="#1d1d1b">${s}</text>`;
  }).join("");
  const marker = [6, 7]
    .map(
      (row) =>
        `<rect x="${X + 2 * C + 0.5}" y="${Y + (row - 1) * C + 0.5}" width="${C - 1}" height="${C - 1}" fill="none" stroke="#e5aaa2" stroke-width="1.5" stroke-dasharray="2 2"/>`,
    )
    .join("");
  return `<svg viewBox="0 0 400 230" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="230" fill="#faf8f3"/>${marker}${cells}</svg>`;
}
