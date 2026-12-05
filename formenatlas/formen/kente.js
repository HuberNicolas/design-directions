// Kente cloth: narrow strips woven on a horizontal strip loom, then sewn edge to edge. Along each
// strip, warp-faced stretches with fine lengthwise stripes alternate with weft-faced blocks woven
// across. Neighbouring strips are offset by half a block, so the blocks form a checkerboard.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "kente",
  title: "Kente",
  origin: "Asante und Ewe, Ghana und Togo; Streifenweberei seit dem 17. Jahrhundert belegt",
  rules: [
    "Schmale Streifen, Kante an Kante vernäht",
    "Längsgestreifte Abschnitte wechseln mit quer gewebten Blöcken",
    "Nachbarstreifen versetzt: die Blöcke bilden ein Schachbrett",
  ],
  seeded: true,
  note: "Generiert; benannte Kente-Muster tragen Bedeutung und sind nicht nachgebildet",
};

const GOLD = "#e8b524";
const GREEN = "#1d7a3e";
const RED = "#c22a22";
const BLACK = "#151515";
const BLUE = "#1f4f9a";

export function draw({ seed = 53 } = {}) {
  const r = rng(seed);
  r();
  const sw = 40;
  const bh = 50 + Math.floor(r() * 3) * 10;
  const main = r() < 0.7 ? GOLD : GREEN;
  const pal = [main === GOLD ? GREEN : GOLD, RED, BLACK, BLUE];
  // Two strip designs, each with its own warp stripes and block pattern, used in alternation.
  const design = () => {
    const warp = [];
    let x = 0;
    while (x < sw) {
      const w = [2, 3, 5, 8][Math.floor(r() * 4)];
      warp.push([x, Math.min(w, sw - x), r() < 0.45 ? main : pal[Math.floor(r() * pal.length)]]);
      x += w;
    }
    const bars = Array.from(
      { length: 5 + Math.floor(r() * 4) },
      () => pal[Math.floor(r() * pal.length)],
    );
    const motif = Math.floor(r() * 3);
    return { warp, bars, motif };
  };
  const designs = [design(), design()];
  let out = "";
  for (let s = 0; s * sw < 400; s++) {
    const d = designs[s % 2];
    const x0 = s * sw;
    out += d.warp
      .map(([x, w, c]) => `<rect x="${x0 + x}" y="0" width="${w}" height="300" fill="${c}"/>`)
      .join("");
    const off = s % 2 ? bh : 0;
    for (let y = -2 * bh + off; y < 300; y += 2 * bh) {
      out += `<rect x="${x0}" y="${y}" width="${sw}" height="${bh}" fill="${main}"/>`;
      const n = d.bars.length;
      const step = bh / (n * 2 + 1);
      d.bars.forEach((c, i) => {
        out += `<rect x="${x0}" y="${f1(y + step * (2 * i + 1))}" width="${sw}" height="${f1(step)}" fill="${c}"/>`;
      });
      if (d.motif === 1)
        out += `<path d="M${x0 + 8} ${y + bh / 2}L${x0 + 20} ${y + bh / 2 - 12}L${x0 + 32} ${y + bh / 2}L${x0 + 20} ${y + bh / 2 + 12}Z" fill="${BLACK}" stroke="${main}" stroke-width="3"/>`;
      if (d.motif === 2)
        out += `<rect x="${x0 + 14}" y="${f1(y + 6)}" width="12" height="${bh - 12}" fill="${RED}" stroke="${BLACK}" stroke-width="2"/>`;
    }
    out += `<path d="M${x0} 0V300" stroke="#000" stroke-opacity="0.35" stroke-width="1" stroke-dasharray="2 2"/>`;
  }
  // Weave texture: faint weft picks across the whole cloth.
  let picks = "";
  for (let y = 1; y < 300; y += 3) picks += `M0 ${y}H400`;
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="${main}"/>${out}<path d="${picks}" stroke="#000" stroke-opacity="0.07" stroke-width="1"/></svg>`;
}
