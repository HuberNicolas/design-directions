// Heraldry: three shields, each a division of the field and one charge, with its blazon below.
// The rule of tincture holds throughout: metal (gold, silver) never touches metal, colour never
// touches colour. The charge always takes a tincture of the other class than the field it lies on.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "wappen",
  title: "Wappen",
  origin: "Europäische Heraldik ab dem 12. Jahrhundert",
  rules: [
    "Metall nie auf Metall, Farbe nie auf Farbe",
    "Heroldsbild teilt das Feld, ein gemeines Bild liegt darauf",
    "Die Blasonierung beschreibt das Wappen vollständig",
  ],
  seeded: true,
  note: "Wappen erfunden",
};

const METALS = [
  ["gold", "golden", "#e2b13c"],
  ["silber", "silbern", "#f6f4ee"],
];
const COLOURS = [
  ["rot", "rot", "#c4262e"],
  ["blau", "blau", "#1f4f9a"],
  ["grün", "grün", "#2e7a3c"],
  ["schwarz", "schwarz", "#1a1a1a"],
];
// Charges with grammatical gender for the blazon: m, f, n.
const CHARGES = [
  ["Stern", "m", "sechsstrahlig"],
  ["Ring", "m", ""],
  ["Kugel", "f", ""],
  ["Raute", "f", ""],
  ["Mondsichel", "f", "liegend"],
];

const SHIELD = "M0 0H100V62C100 96 76 114 50 122C24 114 0 96 0 62Z";

function chargeShape(name, x, y, s, fill) {
  const st = `fill="${fill}" stroke="#1a1a1a" stroke-width="1"`;
  if (name === "Stern") {
    let d = "";
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6 - Math.PI / 2;
      const rr = i % 2 ? s * 0.42 : s;
      d += `${i ? "L" : "M"}${f1(x + rr * Math.cos(a))} ${f1(y + rr * Math.sin(a))}`;
    }
    return `<path d="${d}Z" ${st}/>`;
  }
  if (name === "Ring")
    return `<path fill-rule="evenodd" d="M${f1(x - s)} ${f1(y)}a${f1(s)} ${f1(s)} 0 1 0 ${f1(2 * s)} 0a${f1(s)} ${f1(s)} 0 1 0 ${f1(-2 * s)} 0ZM${f1(x - s * 0.58)} ${f1(y)}a${f1(s * 0.58)} ${f1(s * 0.58)} 0 1 0 ${f1(1.16 * s)} 0a${f1(s * 0.58)} ${f1(s * 0.58)} 0 1 0 ${f1(-1.16 * s)} 0Z" ${st}/>`;
  if (name === "Kugel") return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(s * 0.75)}" ${st}/>`;
  if (name === "Raute")
    return `<path d="M${f1(x)} ${f1(y - s)}L${f1(x + s * 0.65)} ${f1(y)}L${f1(x)} ${f1(y + s)}L${f1(x - s * 0.65)} ${f1(y)}Z" ${st}/>`;
  return `<path d="M${f1(x - s)} ${f1(y - s * 0.3)}A${f1(s)} ${f1(s)} 0 0 0 ${f1(x + s)} ${f1(y - s * 0.3)}A${f1(s * 1.3)} ${f1(s * 1.3)} 0 0 1 ${f1(x - s)} ${f1(y - s * 0.3)}Z" ${st}/>`;
}

// Adjective endings after the indefinite article: nominative m -er, f -e; dative always -en.
const adj = (base, g, dat) => base + (dat ? "en" : g === "m" ? "er" : "e");
const art = (g, dat) => (dat ? (g === "f" ? "einer" : "einem") : g === "f" ? "eine" : "ein");
const cap = (t) => t[0][0].toUpperCase() + t[0].slice(1);

function shield(r, x, y, id) {
  const metalFirst = r() < 0.5;
  const M = METALS[Math.floor(r() * 2)];
  const Cc = COLOURS[Math.floor(r() * 4)];
  const [A, B] = metalFirst ? [M, Cc] : [Cc, M];
  const [cn, cg, cpre] = CHARGES[Math.floor(r() * CHARGES.length)];
  const kind = Math.floor(r() * 6);
  let field = "";
  let cx = 50;
  let cy = 52;
  let cs = 18;
  let on = A;
  const chargeName = (t, dat) =>
    `${art(cg, dat)} ${cpre ? `${adj(cpre, cg, dat)} ` : ""}${adj(t[1], cg, dat)} ${cn}`;
  let blazon = "";
  if (kind === 0) {
    field = `<rect width="100" height="122" fill="${A[2]}"/>`;
    cs = 26;
    cy = 56;
    blazon = `In ${cap(A)} ${chargeName(B)}`;
    on = A;
  } else if (kind === 1) {
    field = `<rect width="100" height="56" fill="${A[2]}"/><rect y="56" width="100" height="66" fill="${B[2]}"/>`;
    cy = 28;
    cs = 16;
    blazon = `Geteilt von ${cap(A)} und ${cap(B)}, oben ${chargeName(B)}`;
  } else if (kind === 2) {
    field = `<rect width="50" height="122" fill="${A[2]}"/><rect x="50" width="50" height="122" fill="${B[2]}"/>`;
    cx = 25;
    cs = 15;
    blazon = `Gespalten von ${cap(A)} und ${cap(B)}, vorne ${chargeName(B)}`;
  } else if (kind === 3) {
    field = `<rect width="100" height="122" fill="${A[2]}"/><path d="M0 62L50 18L100 62V88L50 44L0 88Z" fill="${B[2]}"/>`;
    cy = 92;
    cs = 14;
    blazon = `In ${cap(A)} ein ${adj(B[1], "m")} Sparren, unten ${chargeName(B)}`;
  } else if (kind === 4) {
    field = `<rect width="100" height="122" fill="${A[2]}"/><path d="M0 0L100 122" stroke="${B[2]}" stroke-width="28"/>`;
    cx = 72;
    cy = 32;
    cs = 14;
    blazon = `In ${cap(A)} ein ${adj(B[1], "m")} Schrägbalken, oben ${chargeName(B)}`;
  } else {
    field = `<rect width="100" height="122" fill="${A[2]}"/><rect x="36" width="28" height="122" fill="${B[2]}"/>`;
    on = B;
    cs = 12;
    cy = 56;
    blazon = `In ${cap(A)} ein ${adj(B[1], "m")} Pfahl, belegt mit ${chargeName(A, true)}`;
  }
  const chargeFill = on === A ? B[2] : A[2];
  return {
    svg: `<g transform="translate(${x} ${y}) scale(1.15)"><clipPath id="fa-wappen-${id}"><path d="${SHIELD}"/></clipPath>
      <g clip-path="url(#fa-wappen-${id})">${field}${chargeShape(cn, cx, cy, cs, chargeFill)}</g>
      <path d="${SHIELD}" fill="none" stroke="#1a1a1a" stroke-width="2"/></g>`,
    blazon: blazon + ".",
  };
}

function wrap(text, x, y, max) {
  const words = text.split(" ");
  const lines = [];
  let line = "";
  for (const w of words) {
    if (line && (line + " " + w).length > max) {
      lines.push(line);
      line = w;
    } else line = line ? `${line} ${w}` : w;
  }
  lines.push(line);
  return lines
    .map(
      (l, i) =>
        `<text x="${x}" y="${y + i * 13}" text-anchor="middle" font-family="Crimson Pro, serif" font-style="italic" font-size="12" fill="#2a2622">${l}</text>`,
    )
    .join("");
}

export function draw({ seed = 47 } = {}) {
  const r = rng(seed);
  r();
  let out = "";
  for (let i = 0; i < 3; i++) {
    const x = 14 + i * 128;
    const { svg, blazon } = shield(r, x, 34, i);
    out += svg + wrap(blazon, x + 57, 200, 24);
  }
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#efeadf"/>${out}</svg>`;
}
