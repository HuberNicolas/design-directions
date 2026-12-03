// IBM 80-column punched card with Hollerith encoding: 12 rows (12, 11, 0–9), one character per column.
// Digits punch their row; A–I = 12 + 1–9, J–R = 11 + 1–9, S–Z = 0 + 2–9.
export const meta = {
  slug: "lochkarte",
  title: "Lochkarte",
  origin: "IBM-80-Spalten-Karte, 1928, Hollerith-Code",
  rules: [
    "80 Spalten, 12 Zeilen, ein Zeichen pro Spalte",
    "Abgeschrägte Ecke oben links zeigt die Lage",
    "Klartext oben, Ziffern 0–9 vorgedruckt",
  ],
};

const ROWS = [12, 11, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
function code(ch) {
  if (/[0-9]/.test(ch)) return [Number(ch)];
  const c = ch.charCodeAt(0);
  if (ch >= "A" && ch <= "I") return [12, c - 64];
  if (ch >= "J" && ch <= "R") return [11, c - 73];
  if (ch >= "S" && ch <= "Z") return [0, c - 81];
  if (ch === "-") return [11];
  if (ch === "/") return [0, 1];
  if (ch === ".") return [12, 3, 8];
  return [];
}

export function draw({ text = "FORMENATLAS TAFEL 11 LOCHKARTE 80 SPALTEN HOLLERITH 1928" } = {}) {
  const x0 = 10;
  const y0 = 11;
  const W = 380;
  const H = 168;
  const cw = 4.5;
  const cx0 = x0 + 10;
  const rh = 12.4;
  const ry0 = y0 + 16;
  const chars = text.toUpperCase().padEnd(80).slice(0, 80);
  let holes = "";
  let printed = "";
  [...chars].forEach((ch, i) => {
    const x = cx0 + i * cw;
    for (const row of code(ch)) {
      const ri = ROWS.indexOf(row);
      holes += `<rect x="${(x + 0.6).toFixed(2)}" y="${(ry0 + ri * rh - 3).toFixed(2)}" width="2.6" height="6" fill="#2a2a28"/>`;
    }
    if (ch !== " ")
      printed += `<text x="${(x + 2).toFixed(2)}" y="${y0 + 10}" text-anchor="middle" font-family="Geist Mono, monospace" font-size="5.5" fill="#2a2a28">${ch}</text>`;
  });
  const digits = ROWS.slice(2)
    .map(
      (d, k) =>
        `<text x="${cx0}" y="${(ry0 + (k + 2) * rh + 2).toFixed(2)}" textLength="${(80 * cw - 0.6).toFixed(1)}" lengthAdjust="spacing" font-family="Geist Mono, monospace" font-size="5" fill="#6f6247">${String(d).repeat(80)}</text>`,
    )
    .join("");
  return `<svg viewBox="0 0 400 190" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="190" fill="#2a2a28"/>
    <path d="M${x0 + 14} ${y0}H${x0 + W}V${y0 + H}H${x0}V${y0 + 22}Z" fill="#efe3c4"/>
    ${digits}${printed}${holes}</svg>`;
}
