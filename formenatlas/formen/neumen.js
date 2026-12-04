// Square notation of Gregorian chant: four red staff lines, black square notes, a C or F clef at
// the start, a custos at the end of the line that points to the next note. Groups of notes on one
// syllable (podatus, clivis) stand close together. The melody is invented.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "neumen",
  title: "Neumen auf vier Linien",
  origin:
    "Quadratnotation des gregorianischen Chorals, ab dem 12. Jahrhundert; Liniensystem nach Guido von Arezzo",
  rules: [
    "Vier rote Linien, schwarze quadratische Noten",
    "C- oder F-Schlüssel am Anfang, Custos am Ende",
    "Noten einer Silbe stehen eng beisammen",
  ],
  seeded: true,
  note: "Melodie und Silben erfunden",
};

const SYL = [
  "Al",
  "le",
  "lu",
  "ia",
  "glo",
  "ri",
  "a",
  "san",
  "ctus",
  "do",
  "mi",
  "ne",
  "lux",
  "pa",
  "cis",
  "in",
  "ex",
  "cel",
  "sis",
];

export function draw({ seed = 6 } = {}) {
  const r = rng(seed);
  const GAP = 15;
  const SQ = 11;
  let out = "";
  for (const top of [62, 176]) {
    out += [0, 1, 2, 3]
      .map((i) => `<path d="M24 ${top + i * GAP}H382" stroke="#c0392b" stroke-width="1.3"/>`)
      .join("");
    // C clef on the second line from the top: two small squares joined by a stem.
    const cy = top + GAP;
    out += `<path d="M30 ${cy - 7}h6v14h-6z" fill="#1a1612"/><rect x="36" y="${cy - 7}" width="6" height="5" fill="#1a1612"/><rect x="36" y="${cy + 2}" width="6" height="5" fill="#1a1612"/>`;
    let x = 56;
    let pos = 4 + Math.floor(r() * 3); // half-steps below the top line
    let last = pos;
    while (x < 324) {
      const kind = r();
      const n = kind < 0.55 ? 1 : 2;
      const notes = [];
      for (let i = 0; i < n; i++) {
        pos = Math.max(0, Math.min(8, pos + Math.round((r() - 0.5) * 4)));
        notes.push(pos);
      }
      if (n === 2 && notes[0] === notes[1]) notes[1] = Math.max(0, notes[0] - 2);
      const y = (p) => top + (p * GAP) / 2 - SQ / 2;
      if (n === 2 && notes[1] < notes[0]) {
        // Podatus: the lower note first, the upper one stacked directly above it.
        out += `<rect x="${f1(x)}" y="${f1(y(notes[0]))}" width="${SQ}" height="${SQ}" fill="#1a1612"/><rect x="${f1(x)}" y="${f1(y(notes[1]))}" width="${SQ}" height="${SQ}" fill="#1a1612"/><path d="M${f1(x + SQ - 1)} ${f1(y(notes[1]) + SQ)}V${f1(y(notes[0]))}" stroke="#1a1612" stroke-width="1.6"/>`;
      } else if (n === 2) {
        // Clivis: high then low, a stem on the left of the first note.
        out += `<path d="M${f1(x + 0.8)} ${f1(y(notes[0]))}V${f1(y(notes[0]) + SQ + 9)}" stroke="#1a1612" stroke-width="1.6"/><rect x="${f1(x)}" y="${f1(y(notes[0]))}" width="${SQ}" height="${SQ}" fill="#1a1612"/><rect x="${f1(x + SQ)}" y="${f1(y(notes[1]))}" width="${SQ}" height="${SQ}" fill="#1a1612"/>`;
      } else {
        out += `<rect x="${f1(x)}" y="${f1(y(notes[0]))}" width="${SQ}" height="${SQ}" fill="#1a1612"/>`;
      }
      out += `<text x="${f1(x + SQ / 2)}" y="${top + 3 * GAP + 26}" text-anchor="middle" font-family="Libre Caslon Text, serif" font-size="11.5" fill="#1a1612">${SYL[Math.floor(r() * SYL.length)]}</text>`;
      last = notes[n - 1];
      x += n === 2 && notes[1] > notes[0] ? 44 : 34;
    }
    // Custos: a small note with a tail, showing where the next line begins.
    const cyc = top + (last * GAP) / 2;
    out += `<path d="M366 ${cyc - 2}l3 4 3-4 3 4" fill="none" stroke="#1a1612" stroke-width="1.6"/><path d="M375 ${cyc + 2}v-10" stroke="#1a1612" stroke-width="1.2"/>`;
  }
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#efe6d0"/>
    <text x="24" y="38" font-family="Libre Caslon Text, serif" font-size="30" fill="#c0392b">A</text>${out}</svg>`;
}
