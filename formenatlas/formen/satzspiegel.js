// Page canon after Villard and Van de Graaf, as Jan Tschichold reconstructed it: a spread of two
// 2:3 pages, the diagonals of the spread and of each page, a vertical and one more line find the
// text block. Margins come out inner : top : outer : bottom = 2 : 3 : 4 : 6, without measuring.
export const meta = {
  slug: "satzspiegel",
  title: "Satzspiegel",
  origin: "Villard de Honnecourt, um 1230; rekonstruiert von Jan Tschichold, 1953",
  rules: [
    "Seite und Satzspiegel im Verhältnis 2 : 3",
    "Ränder innen, oben, aussen, unten wie 2 : 3 : 4 : 6",
    "Gefunden mit Diagonalen, ohne Massstab",
  ],
};

export function draw() {
  const W = 152;
  const H = 228;
  const X = 200 - W;
  const Y = 36;
  const red = "#c0392b";
  const ink = "#1c1b19";
  const L = (x1, y1, x2, y2) =>
    `<path d="M${(X + x1).toFixed(1)} ${(Y + y1).toFixed(1)}L${(X + x2).toFixed(1)} ${(Y + y2).toFixed(1)}"/>`;
  // Construction for the left page (spine at x = W); the right page mirrors it at 2W - x.
  const lines = [
    L(0, 0, 2 * W, H),
    L(0, H, 2 * W, 0),
    L(W, 0, 0, H),
    L(W, 0, 2 * W, H),
    L((2 * W) / 3, H / 3, (2 * W) / 3, 0),
    L((4 * W) / 3, H / 3, (4 * W) / 3, 0),
    L((2 * W) / 3, 0, (4 * W) / 3, H / 3),
    L((4 * W) / 3, 0, (2 * W) / 3, H / 3),
  ].join("");
  const block = (x0) => {
    const bx = X + x0;
    const by = Y + H / 9;
    const bw = (6 * W) / 9;
    const bh = (6 * H) / 9;
    let rows = "";
    const lead = 6.2;
    for (let y = by + 5; y < by + bh - 1; y += lead) {
      const para = Math.round((y - by) / lead) % 9 === 8;
      rows += `<rect x="${bx.toFixed(1)}" y="${y.toFixed(1)}" width="${(para ? bw * 0.55 : bw).toFixed(1)}" height="2.2" fill="#8d8a82"/>`;
    }
    return `<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" fill="none" stroke="${red}" stroke-width="1.2"/>${rows}`;
  };
  const dot = (x, y) =>
    `<circle cx="${(X + x).toFixed(1)}" cy="${(Y + y).toFixed(1)}" r="2.4" fill="${red}"/>`;
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#e7e5df"/>
    <rect x="${X}" y="${Y}" width="${2 * W}" height="${H}" fill="#fbfaf6" stroke="#b9b5aa"/>
    <path d="M200 ${Y}V${Y + H}" stroke="#b9b5aa"/>
    ${block((2 * W) / 9)}${block(W + W / 9)}
    <g stroke="${red}" stroke-width="0.7" fill="none">${lines}</g>
    ${dot((8 * W) / 9, H / 9)}${dot((2 * W) / 9, H / 9)}${dot((2 * W) / 3, H / 3)}${dot((10 * W) / 9, H / 9)}${dot((16 * W) / 9, H / 9)}${dot((4 * W) / 3, H / 3)}
    <text x="${X + W / 2}" y="${Y + H - 9}" text-anchor="middle" font-family="Crimson Pro, serif" font-size="10" fill="${ink}">12</text>
    <text x="${X + W * 1.5}" y="${Y + H - 9}" text-anchor="middle" font-family="Crimson Pro, serif" font-size="10" fill="${ink}">13</text></svg>`;
}
