// Library catalogue card in the standard 7.5 × 12.5 cm format: call number top left, author as main
// entry, title, imprint, collation, then numbered subject headings (tracings). A hole at the foot
// for the drawer rod. Typed, with the cards behind it in the drawer. Books and authors invented.
import { rng } from "./rng.js";

export const meta = {
  slug: "katalogkarte",
  title: "Katalogkarte",
  origin:
    "Zettelkatalog; Kartenformat nach Melvil Dewey, 1876, gedruckte Karten der Library of Congress ab 1901",
  rules: [
    "Format 7,5 × 12,5 cm, Loch unten in der Mitte",
    "Signatur oben links, Haupteintrag unter dem Autor",
    "Kollation und Schlagwörter am Schluss",
  ],
  seeded: true,
  note: "Bücher und Personen erfunden",
};

const BOOKS = [
  [
    "686.2",
    "Brändli, Verena",
    "Satz und Spiegel :",
    "vom Umgang mit Rändern",
    "Basel : Kesselring, 1961",
    "214 S. : Ill. ; 24 cm",
    ["Typografie", "Buchgestaltung"],
  ],
  [
    "912.09",
    "Oswald, Hans Peter",
    "Karten ohne Land :",
    "eine Geschichte der Seekarte",
    "Zürich : Am Hang, 1974",
    "388 S. : Kt. ; 27 cm",
    ["Kartografie -- Geschichte", "Seefahrt"],
  ],
  [
    "581.4",
    "Gerber-Lutz, Anna",
    "Das Blatt und die Zahl",
    "",
    "Bern : Haupt & Sohn, 1958",
    "156 S. : Ill. ; 21 cm",
    ["Botanik", "Phyllotaxis"],
  ],
  [
    "025.4",
    "Imhof, Kaspar",
    "Ordnung der Zettel :",
    "Handbuch für kleine Bibliotheken",
    "Luzern : Rex, 1949",
    "96 S. ; 19 cm",
    ["Katalogisierung", "Bibliothekswesen"],
  ],
  [
    "745.54",
    "Marti, Elsbeth",
    "Gefaltet und geschnitten",
    "",
    "Thun : Aare, 1982",
    "128 S. : zahlr. Ill. ; 23 cm",
    ["Scherenschnitt", "Volkskunst -- Schweiz"],
  ],
];

export function draw({ seed = 29 } = {}) {
  const r = rng(seed);
  r();
  const [call, author, title, sub, imprint, coll, subjects] = BOOKS[Math.floor(r() * BOOKS.length)];
  const W = 312;
  const H = 187;
  const X = 44;
  const Y = 74;
  const ink = "#2a2622";
  const font = `font-family="Courier Prime, Courier New, monospace" fill="${ink}"`;
  const esc = (v) => v.replace(/&/g, "&amp;");
  const t = (x, y, v) =>
    `<text x="${X + x}" y="${Y + y}" ${font} font-size="10.5">${esc(v)}</text>`;
  const ind1 = 58;
  const ind2 = 72;
  const CH = 6.3;
  // Card paragraphs start at the second indent and wrap back to the first, as typed cards do.
  let y = 30;
  let lines = t(10, y, call) + t(10, y + 14, imprint.slice(-4)) + t(ind1, y, author);
  const para = (text, gap) => {
    y += gap;
    let x = ind2;
    let line = "";
    for (const word of text.split(" ")) {
      const max = Math.floor((W - x - 12) / CH);
      if (line && (line + " " + word).length > max) {
        lines += t(x, y, line);
        y += 14;
        x = ind1;
        line = word;
      } else line = line ? `${line} ${word}` : word;
    }
    lines += t(x, y, line);
  };
  const by = author.split(", ").reverse().join(" ");
  para(`${title}${sub ? ` ${sub}` : ""} / ${by}. -- ${imprint}.`, 18);
  para(`${coll}.`, 14);
  para(subjects.map((v, i) => `${i + 1}. ${v}.`).join(" ") + " I. Titel.", 24);
  // Cards behind, with a guide card's tab.
  let back = "";
  for (let i = 4; i >= 1; i--)
    back += `<rect x="${X + i * 1.5}" y="${Y - i * 9}" width="${W}" height="${H}" rx="3" fill="${i === 3 ? "#d9cfae" : "#f1ead7"}" stroke="#b9ad8c" stroke-width="0.6"/>`;
  back += `<path d="M${X + 210} ${Y - 27}v-14a3 3 0 0 1 3-3h56a3 3 0 0 1 3 3v14Z" fill="#d9cfae" stroke="#b9ad8c" stroke-width="0.6"/>
    <text x="${X + 241}" y="${Y - 33}" text-anchor="middle" ${font} font-size="9">${call.slice(0, 3)}</text>`;
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#6b4a2f"/>
    <rect x="30" y="18" width="340" height="282" fill="#4d3422"/>${back}
    <rect x="${X}" y="${Y}" width="${W}" height="${H}" rx="3" fill="#fbf7ec" stroke="#b9ad8c" stroke-width="0.6"/>
    <path d="M${X} ${Y + 15}H${X + W}" stroke="#d98a8a" stroke-width="0.8"/>
    <path d="M${X + ind1 - 4} ${Y + 15}V${Y + H}M${X + ind2 - 4} ${Y + 15}V${Y + H}" stroke="#a9c4dc" stroke-width="0.6"/>
    ${lines}
    <circle cx="${X + W / 2}" cy="${Y + H - 14}" r="5" fill="#4d3422"/></svg>`;
}
