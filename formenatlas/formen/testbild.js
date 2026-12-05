// TV test card, an own composition after the grammar of the classic cards: a white grid on grey for
// convergence, a large circle for geometry, 75 % colour bars, a grey staircase and line groups of
// rising frequency for resolution, a centre cross. Not a copy of any broadcaster's card.
export const meta = {
  slug: "testbild",
  title: "Testbild",
  origin: "Fernseh-Testbilder ab den 1950er-Jahren; Farbbalken nach EBU",
  rules: [
    "Der Kreis zeigt die Geometrie: wird er oval, stimmt das Format nicht",
    "Gitter für Konvergenz, Graustufen für Helligkeit, Balken für Farbe",
    "Strichgruppen steigender Frequenz zeigen die Auflösung",
  ],
  note: "Eigene Komposition",
};

// EBU 75 % bars: white, yellow, cyan, green, magenta, red, blue, black.
const BARS = [
  "#bfbfbf",
  "#bfbf00",
  "#00bfbf",
  "#00bf00",
  "#bf00bf",
  "#bf0000",
  "#0000bf",
  "#101010",
];

export function draw() {
  const g = 25;
  let grid = "";
  for (let x = 12.5; x < 400; x += g) grid += `M${x} 0V300`;
  for (let y = 12.5; y < 300; y += g) grid += `M0 ${y}H400`;
  const cx = 200;
  const cy = 150;
  const R = 125;
  const bw = 200 / 8;
  const bars = BARS.map(
    (c, i) => `<rect x="${100 + i * bw}" y="62" width="${bw}" height="50" fill="${c}"/>`,
  ).join("");
  const steps = [0, 1, 2, 3, 4, 5]
    .map((i) => {
      const v = Math.round(16 + (i * (235 - 16)) / 5);
      const h = v.toString(16).padStart(2, "0");
      return `<rect x="${100 + (i * 200) / 6}" y="188" width="${200 / 6 + 0.5}" height="34" fill="#${h}${h}${h}"/>`;
    })
    .join("");
  // Frequency gratings: five groups, line pitch halves step by step.
  let grat = "";
  [8, 6, 4, 3, 2].forEach((p, k) => {
    const x0 = 100 + k * 40;
    let d = "";
    for (let x = x0; x < x0 + 40 - p / 2; x += p) d += `M${x + p / 4} 140h${p / 2}v34h-${p / 2}Z`;
    grat += `<rect x="${x0}" y="140" width="40" height="34" fill="#101010"/><path d="${d}" fill="#ebebeb"/>`;
  });
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="fa-testbild-c"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath></defs>
    <rect width="400" height="300" fill="#6e6e6e"/><path d="${grid}" stroke="#ebebeb" stroke-width="1.5"/>
    <rect x="0" y="0" width="12.5" height="300" fill="#101010"/><rect x="387.5" y="0" width="12.5" height="300" fill="#101010"/>
    <circle cx="${cx}" cy="${cy}" r="${R}" fill="#6e6e6e"/>
    <g clip-path="url(#fa-testbild-c)">
      <rect x="0" y="25" width="400" height="37" fill="#101010"/><rect x="0" y="62" width="400" height="50" fill="#6e6e6e"/>${bars}
      <rect x="0" y="112" width="400" height="28" fill="#ebebeb"/><rect x="185" y="112" width="30" height="28" fill="#101010"/>
      ${grat}<rect x="0" y="174" width="400" height="14" fill="#6e6e6e"/>${steps}
      <rect x="0" y="222" width="400" height="53" fill="#101010"/>
      <rect x="150" y="232" width="100" height="22" fill="#ebebeb"/>
      <text x="200" y="248" text-anchor="middle" font-family="Inter Tight, sans-serif" font-weight="700" font-size="14" letter-spacing="2" fill="#101010">TAFEL</text>
    </g>
    <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#ebebeb" stroke-width="2.5"/>
    <path d="M${cx - 12} ${cy - 24}h24M${cx} ${cy - 36}v24" stroke="#101010" stroke-width="2"/></svg>`;
}
