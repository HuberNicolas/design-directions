// Azulejo pattern: one square tile, drawn as a quarter motif rotated four times. Shapes on the tile
// edges and corners are cut in half or in quarters, so neighbouring tiles complete them and a
// second ornament appears where four tiles meet.
import { rng, f1 } from "./rng.js";

export const meta = {
  slug: "azulejo",
  title: "Azulejo",
  origin: "Portugiesische Wandfliesen, Musterfliesen ab dem 17. Jahrhundert",
  rules: [
    "Eine Fliese, vierfach drehsymmetrisch",
    "Formen an Kanten und Ecken werden geteilt",
    "Wo vier Fliesen sich treffen, entsteht ein zweites Ornament",
  ],
  seeded: true,
};

export function draw({ seed = 7 } = {}) {
  const r = rng(seed);
  const blue = "#1f4e9a";
  const accent = r() < 0.4 ? "#d79a2b" : blue;
  const glaze = "#f6f4ee";
  const T = 100;
  const c = T / 2;
  const pL = 18 + r() * 16;
  const pW = 6 + r() * 6;
  const ring = 26 + r() * 8;
  const corner = 14 + r() * 12;
  const edge = 7 + r() * 9;
  const edgeKind = r() < 0.5 ? "circle" : "diamond";
  const petal = (len, wid, rot, fill) =>
    `<path d="M${c} ${c}Q${f1(c - wid)} ${f1(c - len / 2)} ${c} ${f1(c - len)}Q${f1(c + wid)} ${f1(c - len / 2)} ${c} ${c}Z" fill="${fill}" transform="rotate(${rot} ${c} ${c})"/>`;
  let quarter = petal(pL, pW, -45, blue) + petal(pL * 0.7, pW * 0.7, 0, accent);
  quarter += `<circle cx="0" cy="0" r="${f1(corner)}" fill="${blue}"/><circle cx="0" cy="0" r="${f1(corner * 0.5)}" fill="${glaze}"/>`;
  quarter +=
    edgeKind === "circle"
      ? `<circle cx="0" cy="${c}" r="${f1(edge)}" fill="${accent}"/>`
      : `<path d="M${f1(-edge)} ${c}L0 ${f1(c - edge * 1.4)}L${f1(edge)} ${c}L0 ${f1(c + edge * 1.4)}Z" fill="${accent}"/>`;
  quarter += `<path d="M${f1(c - ring)} ${c}A${f1(ring)} ${f1(ring)} 0 0 1 ${c} ${f1(c - ring)}" fill="none" stroke="${blue}" stroke-width="2.4"/>`;
  quarter += `<path d="M${f1(corner + 6)} 0Q${f1(c - 8)} ${f1(c * 0.3)} ${f1(c - ring * 0.75)} ${f1(c - ring * 0.75)}" fill="none" stroke="${blue}" stroke-width="2"/>`;
  const tile = `<g id="fa-azu-tile">${[0, 90, 180, 270].map((a) => `<g transform="rotate(${a} ${c} ${c})">${quarter}</g>`).join("")}<circle cx="${c}" cy="${c}" r="${f1(pW * 0.9)}" fill="${glaze}" stroke="${blue}" stroke-width="2"/></g>`;
  let tiles = "";
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 4; i++)
      tiles += `<g transform="translate(${i * T} ${j * T})" clip-path="url(#fa-azu-clip)"><rect width="${T}" height="${T}" fill="${glaze}"/>${i + j === 0 ? tile : `<use href="#fa-azu-tile"/>`}</g>`;
  let grout = "";
  for (let i = 1; i < 4; i++)
    grout += `<path d="M${i * T} 0V300" stroke="#d9d4c7" stroke-width="1.2"/>`;
  for (let j = 1; j < 3; j++)
    grout += `<path d="M0 ${j * T}H400" stroke="#d9d4c7" stroke-width="1.2"/>`;
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="fa-azu-clip"><rect width="${T}" height="${T}"/></clipPath></defs>${tiles}${grout}</svg>`;
}
