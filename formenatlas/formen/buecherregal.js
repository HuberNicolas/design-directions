// Book spines on two shelves. Heights follow the old formats (octavo, quarto, folio), sets share
// cloth and number their volumes, bands and gilt rules divide the spine. Titles run bottom to top,
// as German-speaking publishers long did; English spines run top to bottom. Titles are invented.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "buecherregal",
  title: "Buchrücken",
  origin: "Bibliotheken und Verlagseinbände seit dem 19. Jahrhundert",
  rules: [
    "Höhe nach Format: Oktav, Quart, Folio",
    "Reihen in gleichem Leinen, mit Bandnummer",
    "Rückentitel von unten nach oben, wie im deutschen Sprachraum üblich",
  ],
  seeded: true,
  note: "Titel erfunden",
};

const CLOTH = [
  "#6d2a2a",
  "#2b3f5c",
  "#2f4a3a",
  "#7b5a2e",
  "#3a2f3f",
  "#8b7a5a",
  "#1f1f22",
  "#a0473a",
];
const TITLES = [
  "Chronik",
  "Briefe",
  "Atlas",
  "Register",
  "Gedichte",
  "Reisen",
  "Flora",
  "Tagebuch",
  "Lexikon",
  "Novellen",
  "Geometrie",
  "Nachlass",
];
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII"];

function spine(x, base, w, h, cloth, title, vol, r) {
  const top = base - h;
  const gold = "#d6b45a";
  const lt = cloth === "#8b7a5a" ? "#1f1f22" : gold;
  let s = `<rect x="${f1(x)}" y="${f1(top)}" width="${f1(w)}" height="${f1(h)}" rx="1.5" fill="${cloth}"/>`;
  s += `<rect x="${f1(x)}" y="${f1(top)}" width="${f1(w * 0.18)}" height="${f1(h)}" fill="#fff" opacity="0.07"/>`;
  // Raised bands or gilt rules near head and tail.
  const bands = r() < 0.5;
  for (const y of [top + 12, base - 12]) {
    s += bands
      ? `<rect x="${f1(x)}" y="${f1(y - 2)}" width="${f1(w)}" height="4" fill="#000" opacity="0.25"/>`
      : `<path d="M${f1(x + 2)} ${f1(y - 2)}H${f1(x + w - 2)}M${f1(x + 2)} ${f1(y + 1)}H${f1(x + w - 2)}" stroke="${lt}" stroke-width="0.8"/>`;
  }
  const fs = Math.min(11, w * 0.5);
  const cx = x + w / 2;
  const cy = top + h / 2 + (vol ? -6 : 0);
  s += `<text transform="translate(${f1(cx + fs * 0.35)} ${f1(cy)}) rotate(-90)" text-anchor="middle" font-family="Libre Caslon Text, serif" font-size="${f1(fs)}" fill="${lt}">${title}</text>`;
  if (vol)
    s += `<text x="${f1(cx)}" y="${f1(base - 20)}" text-anchor="middle" font-family="Libre Caslon Text, serif" font-size="${f1(Math.min(9, w * 0.42))}" fill="${lt}">${vol}</text>`;
  return s;
}

function shelf(base, r) {
  let out = "";
  let x = 18;
  let leaned = false;
  while (x < 360) {
    const set = r() < 0.16;
    const cloth = CLOTH[Math.floor(r() * CLOTH.length)];
    const format = r();
    const h = format < 0.6 ? 92 + r() * 14 : format < 0.88 ? 110 + r() * 10 : 124;
    if (set) {
      const n = 3 + Math.floor(r() * 2);
      const title = TITLES[Math.floor(r() * TITLES.length)];
      for (let i = 0; i < n && x < 370; i++) {
        out += spine(x, base, 22, h, cloth, title, ROMAN[i], r);
        x += 23;
      }
    } else if (!leaned && r() < 0.18 && x < 300) {
      // One book leans on its neighbour: rotated about its foot.
      const w = 20 + r() * 8;
      const a = 14 + r() * 8;
      const shift = Math.sin((a * Math.PI) / 180) * h;
      out += `<g transform="rotate(${f1(a)} ${f1(x + shift + w)} ${base})">${spine(x + shift, base, w, h, cloth, TITLES[Math.floor(r() * TITLES.length)], "", r)}</g>`;
      x += shift + w + 2;
      leaned = true;
    } else {
      const w = 16 + r() * 22;
      out += spine(x, base, w, h, cloth, TITLES[Math.floor(r() * TITLES.length)], "", r);
      x += w + 1;
    }
  }
  return out;
}

export function draw({ seed = 19 } = {}) {
  const r = rng(seed);
  r();
  const wood = "#b98e5c";
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="fa-regal-clip"><rect x="10" y="8" width="380" height="284"/></clipPath></defs>
    <rect width="400" height="300" fill="${wood}"/><rect x="10" y="8" width="380" height="284" fill="#4a3727"/>
    <g clip-path="url(#fa-regal-clip)">${shelf(140, r)}${shelf(278, r)}</g>
    <rect x="0" y="140" width="400" height="12" fill="${wood}"/><rect x="0" y="278" width="400" height="22" fill="${wood}"/>
    <rect x="0" y="152" width="400" height="3" fill="#000" opacity="0.18"/></svg>`;
}
