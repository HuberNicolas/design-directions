// Isotype (Otto Neurath, Gerd Arntz, Vienna 1925–1934): one pictogram stands for a fixed amount;
// more means more figures, never bigger figures. Numbers are invented.
export const meta = {
  slug: "isotype",
  title: "Isotype",
  origin: "Otto Neurath und Gerd Arntz, Wien ab 1925",
  rules: [
    "Eine Figur = feste Menge",
    "Mehr heisst mehr Figuren, nie grössere",
    "Flache Silhouetten, eine Farbe pro Gruppe",
  ],
  note: "Werte erfunden",
};
const ROWS = [
  ["zu Fuss", 7, "#1d1d1b"],
  ["Velo", 4, "#b8412b"],
  ["Tram und Bus", 6, "#2f5d8a"],
  ["Auto", 3, "#6d5f49"],
];

export function draw() {
  const person = `<symbol id="fa-iso-person" viewBox="0 0 16 34"><circle cx="8" cy="5" r="4.6"/><path d="M2.5 11.5h11l1.5 11h-2.6l-1-6.5v17h-3v-10h-0.8v10h-3v-17l-1 6.5H1z"/></symbol>`;
  const rows = ROWS.map(([label, n, c], j) => {
    const y = 40 + j * 56;
    const figs = Array.from(
      { length: n },
      (_, i) =>
        `<use href="#fa-iso-person" x="${120 + i * 22}" y="${y}" width="16" height="34" fill="${c}"/>`,
    ).join("");
    return `<text x="108" y="${y + 23}" text-anchor="end" font-family="Source Sans 3, sans-serif" font-weight="600" font-size="13" fill="#1d1d1b">${label}</text>${figs}`;
  }).join("");
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><defs>${person}</defs><rect width="400" height="300" fill="#f2efe6"/>${rows}
    <text x="120" y="282" font-family="Source Sans 3, sans-serif" font-size="12" fill="#4a4a46">1 Figur = 5 % der Wege</text></svg>`;
}
