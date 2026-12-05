// Circuit diagram of the classic two-transistor blinker (astable multivibrator) in IEC symbols:
// each collector drives an LED through a resistor, each base is fed through a resistor and
// coupled by a capacitor to the other collector. Junctions are dots, crossings without a dot are
// not connected. f ≈ 1 / (1.38 · R · C) = 1 / (1.38 · 47 kΩ · 10 µF) ≈ 1.5 Hz.
export const meta = {
  slug: "schaltplan",
  title: "Schaltplan",
  origin: "Elektrotechnik; Symbole nach IEC 60617, Multivibrator nach Abraham und Bloch, 1919",
  rules: [
    "Nur waagrechte und senkrechte Leitungen",
    "Verbindung als Punkt, Kreuzung ohne Punkt",
    "Genormte Symbole: Widerstand als Rechteck",
  ],
};

const INK = "#1b1d20";
const txt = (x, y, s, anchor = "start") =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="Source Sans 3, sans-serif" font-size="10" fill="${INK}">${s}</text>`;
const res = (x, y1, name, val) =>
  `<rect x="${x - 5}" y="${y1}" width="10" height="34" fill="#fbfbf9" stroke="${INK}" stroke-width="1.6"/>${txt(x + 9, y1 + 15, name)}${txt(x + 9, y1 + 27, val)}`;
// LED pointing down (anode on top), with two arrows for light.
const led = (x, y, name, left) => {
  const ax = left ? x - 10 : x + 10;
  const dir = left ? -1 : 1;
  return `<path d="M${x - 8} ${y}H${x + 8}L${x} ${y + 13}Z" fill="#fbfbf9" stroke="${INK}" stroke-width="1.6"/><path d="M${x - 8} ${y + 13}H${x + 8}" stroke="${INK}" stroke-width="1.6"/>
    <path d="M${ax} ${y + 2}l${dir * 8} -6M${ax + dir * 2} ${y + 8}l${dir * 8} -6" stroke="${INK}" stroke-width="1"/>
    <path d="M${ax + dir * 8} ${y - 4}l${dir * -3.5} 0.2l1.6 2.4ZM${ax + dir * 10} ${y + 2}l${dir * -3.5} 0.2l1.6 2.4Z" fill="${INK}"/>
    ${txt(left ? x + 12 : x - 12, y + 10, name, left ? "start" : "end")}`;
};
// Polarised capacitor on a horizontal wire: plus side open plate, minus side filled plate.
const cap = (x, y, name, plusLeft) => {
  const p = plusLeft ? x - 3 : x + 3;
  const m = plusLeft ? x + 3 : x - 3;
  return `<rect x="${x - 7}" y="${y - 12}" width="14" height="24" fill="#fbfbf9"/>
    <path d="M${p} ${y - 11}V${y + 11}" stroke="${INK}" stroke-width="1.6"/><rect x="${m - 1.6}" y="${y - 11}" width="3.2" height="22" fill="${INK}"/>
    ${txt(plusLeft ? x - 10 : x + 10, y - 6, "+", "middle")}${txt(x, y - 16, name, "middle")}${txt(x, y + 24, "10 µF", "middle")}`;
};
// NPN transistor with base lead on the side facing the centre.
const npn = (bx, y, face, name) => {
  const s = face;
  const cx = bx - s * 12;
  return `<circle cx="${bx - s * 6}" cy="${y}" r="15" fill="#fbfbf9" stroke="${INK}" stroke-width="1.4"/>
    <path d="M${bx} ${y - 9}V${y + 9}" stroke="${INK}" stroke-width="2.6"/>
    <path d="M${bx} ${y - 4}L${cx} ${y - 14}V${y - 20}M${bx} ${y + 4}L${cx} ${y + 14}V${y + 20}" fill="none" stroke="${INK}" stroke-width="1.6"/>
    <path d="M${cx} ${y + 14}l${s * 7} -1.5l${s * -2.5} -5Z" fill="${INK}"/>
    ${txt(bx + s * 8, y + 28, name, s > 0 ? "start" : "end")}${txt(bx + s * 8, y + 39, "BC547", s > 0 ? "start" : "end")}`;
};
const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="2.8" fill="${INK}"/>`;

export function draw() {
  const wires = [
    "M70 40H340",
    "M70 40V60M70 94V112M70 125V190",
    "M150 40V70M150 104V210H82",
    "M250 40V70M250 104V210H318",
    "M330 40V60M330 94V112M330 125V190",
    "M70 160H250",
    "M330 180H150",
    "M70 230V262M330 230V262",
    "M60 262H340",
  ].join("");
  const gnd = `<path d="M188 262V270M178 270H198M182 274H194M186 278H190" stroke="${INK}" stroke-width="1.6"/>`;
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#fbfbf9"/>
    <path d="${wires}" fill="none" stroke="${INK}" stroke-width="1.6"/>
    ${res(70, 60, "R1", "470 Ω")}${res(150, 70, "R2", "47 kΩ")}${res(250, 70, "R3", "47 kΩ")}${res(330, 60, "R4", "470 Ω")}
    ${led(70, 112, "D1", true)}${led(330, 112, "D2", false)}
    ${cap(110, 160, "C1", true)}${cap(290, 180, "C2", false)}
    ${npn(82, 210, 1, "Q1")}${npn(318, 210, -1, "Q2")}
    ${dot(70, 160)}${dot(330, 180)}${dot(150, 180)}${dot(250, 160)}${dot(150, 40)}${dot(250, 40)}${dot(188, 262)}
    ${gnd}${txt(20, 44, "+9 V")}<circle cx="64" cy="40" r="3" fill="#fbfbf9" stroke="${INK}" stroke-width="1.4"/>
    ${txt(392, 290, "f ≈ 1,5 Hz", "end")}</svg>`;
}
