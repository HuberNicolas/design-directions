// Swiss hiking signpost: a white location panel with altitude, yellow arrow signs with destination
// and walking time. A white–red–white tip marks a mountain trail. Names and times are invented.
export const meta = {
  slug: "wegweiser",
  title: "Wanderwegweiser",
  origin: "Schweizer Wanderwegnetz, gelbe Signalisation",
  rules: [
    "Gelb: Wanderweg, Spitze weiss-rot-weiss: Bergwanderweg",
    "Ziel links, Zeit rechts, in Stunden und Minuten",
    "Standort weiss mit Höhe über Meer",
  ],
  note: "Ortsnamen und Zeiten erfunden",
};

function sign(y, dir, dest, time, mountain) {
  const x0 = dir > 0 ? 202 : 196;
  const len = 160;
  const tip = 22;
  const hgt = 36;
  const xe = x0 + dir * len;
  const body = `M${x0} ${y}H${xe}L${xe + dir * tip} ${y + hgt / 2}L${xe} ${y + hgt}H${x0}Z`;
  let stripes = "";
  if (mountain) {
    const tipPoly = `${xe},${y} ${xe + dir * tip},${y + hgt / 2} ${xe},${y + hgt}`;
    const xa = Math.min(xe, xe + dir * tip);
    stripes = `<clipPath id="fa-ww-tip-${y}"><polygon points="${tipPoly}"/></clipPath>
      <g clip-path="url(#fa-ww-tip-${y})"><rect x="${xa}" y="${y}" width="${tip}" height="${hgt}" fill="#fff"/><rect x="${xa}" y="${y + 12}" width="${tip}" height="12" fill="#d52b1e"/></g>
      <path d="M${xe} ${y}V${y + hgt}" stroke="#1a1a1a" stroke-width="1"/><path d="${body}" fill="none" stroke="#1a1a1a" stroke-width="1.5"/>`;
  }
  const destX = dir > 0 ? x0 + 10 : xe + 10;
  const timeX = dir > 0 ? xe - 6 : x0 - 10;
  return `<path d="${body}" fill="#f7d417" stroke="#1a1a1a" stroke-width="1.5"/>${stripes}
    <text x="${destX}" y="${y + 23}" font-family="Source Sans 3, sans-serif" font-weight="700" font-size="15" fill="#1a1a1a">${dest}</text>
    <text x="${timeX}" y="${y + 23}" text-anchor="end" font-family="Source Sans 3, sans-serif" font-weight="600" font-size="13" fill="#1a1a1a">${time}</text>`;
}

export function draw() {
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#dfe6e3"/>
    <rect x="193" y="40" width="14" height="260" fill="#8a9198"/>
    <rect x="120" y="22" width="160" height="40" rx="3" fill="#fff" stroke="#1a1a1a" stroke-width="1.5"/>
    <text x="200" y="40" text-anchor="middle" font-family="Source Sans 3, sans-serif" font-weight="700" font-size="15" fill="#1a1a1a">Alp Sattel</text>
    <text x="200" y="56" text-anchor="middle" font-family="Source Sans 3, sans-serif" font-size="12" fill="#1a1a1a">1’742 m</text>
    ${sign(78, 1, "Seeli", "35 min", false)}
    ${sign(120, 1, "Rotgrat", "2 h 10 min", true)}
    ${sign(162, -1, "Talstation", "1 h 25 min", false)}</svg>`;
}
