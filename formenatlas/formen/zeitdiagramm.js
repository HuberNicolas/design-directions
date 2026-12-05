// Timing diagram as in a datasheet: one SPI transfer in mode 0. Chip select falls, eight clock
// pulses follow, data changes on the falling edge and is sampled on the rising edge, most
// significant bit first. The bus row shows the byte as a hexagon band. The bytes are seeded.
import { rng } from "./rng.js";

export const meta = {
  slug: "zeitdiagramm",
  title: "Zeitdiagramm",
  origin: "Datenblätter der Digitaltechnik; SPI von Motorola, Mitte der 1980er-Jahre",
  rules: [
    "Zeit läuft nach rechts, alle Signale an einem Takt",
    "Busse als Sechseckband: jede Kreuzung ist ein Wechsel",
    "Gestrichelte Linien markieren die Abtastflanke",
  ],
  seeded: true,
};

export function draw({ seed = 71 } = {}) {
  const r = rng(seed);
  r();
  const out = Math.floor(r() * 256);
  const back = Math.floor(r() * 256);
  const x0 = 92;
  const T = 30;
  const start = x0 + 22;
  const end = start + 8 * T + 10;
  const hi = (y) => y - 9;
  const lo = (y) => y + 9;
  const ink = "#1b1d20";
  const rows = { cs: 52, clk: 100, mosi: 148, miso: 196, bus: 244 };
  // CS: high, falls before the first clock, rises after the last.
  const cs = `M${x0} ${hi(rows.cs)}H${start - 10}V${lo(rows.cs)}H${end}V${hi(rows.cs)}H392`;
  // CLK, idle low (CPOL 0): rising edges at the middle of each bit.
  let clk = `M${x0} ${lo(rows.clk)}H${start}`;
  for (let i = 0; i < 8; i++) {
    const a = start + i * T + T / 2;
    clk += `H${a}V${hi(rows.clk)}H${a + T / 2}V${lo(rows.clk)}`;
  }
  clk += "H392";
  // Data lines: value of bit i over [start + i*T, start + (i+1)*T], MSB first.
  const line = (byte, y) => {
    let d = "";
    const b = (i) => (byte >> (7 - i)) & 1;
    let level = b(0);
    d += `M${start} ${level ? hi(y) : lo(y)}`;
    for (let i = 1; i < 8; i++) {
      const x = start + i * T;
      const v = b(i);
      d += `H${x}`;
      if (v !== level) d += `V${v ? hi(y) : lo(y)}`;
      level = v;
    }
    d += `H${start + 8 * T}`;
    return d;
  };
  const idle = (y) =>
    `<path d="M${x0} ${y}H${start - 2}M${start + 8 * T + 2} ${y}H392" stroke="${ink}" stroke-width="1.4" stroke-dasharray="3 3"/>`;
  const bits = (byte, y) =>
    Array.from(
      { length: 8 },
      (_, i) =>
        `<text x="${start + i * T + T / 2}" y="${y - 14}" text-anchor="middle" font-family="Geist Mono, monospace" font-size="9" fill="#6a6e75">${(byte >> (7 - i)) & 1}</text>`,
    ).join("");
  // Bus: hexagon band over the whole byte.
  const by = rows.bus;
  const a = start;
  const b = start + 8 * T;
  const bus = `<path d="M${x0} ${by}H${a - 5}L${a} ${hi(by)}H${b}L${b + 5} ${by}L${b} ${lo(by)}H${a}L${a - 5} ${by}M${b + 5} ${by}H392" fill="none" stroke="${ink}" stroke-width="1.6"/>
    <path d="M${a} ${hi(by)}H${b}L${b + 5} ${by}L${b} ${lo(by)}H${a}L${a - 5} ${by}Z" fill="#e3ecf6"/>
    <text x="${(a + b) / 2}" y="${by + 4}" text-anchor="middle" font-family="Geist Mono, monospace" font-size="11" fill="${ink}">MOSI 0x${out.toString(16).toUpperCase().padStart(2, "0")} · MISO 0x${back.toString(16).toUpperCase().padStart(2, "0")}</text>`;
  let sample = "";
  for (let i = 0; i < 8; i++) {
    const x = start + i * T + T / 2;
    sample += `M${x} 30V${rows.miso + 16}`;
  }
  const label = (t, y, over) =>
    `<text x="14" y="${y + 4}" font-family="Geist Mono, monospace" font-size="12" fill="${ink}">${t}</text>${over ? `<path d="M14 ${y - 8}H${14 + t.length * 7.3}" stroke="${ink}"/>` : ""}`;
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#fbfbf9"/>
    <path d="${sample}" stroke="#c0392b" stroke-width="0.8" stroke-dasharray="2 3"/>
    ${label("CS", rows.cs, true)}${label("SCLK", rows.clk)}${label("MOSI", rows.mosi)}${label("MISO", rows.miso)}${label("DATA", rows.bus)}
    <g fill="none" stroke="${ink}" stroke-width="1.6" stroke-linejoin="miter">
      <path d="${cs}"/><path d="${clk}"/><path d="${line(out, rows.mosi)}"/><path d="${line(back, rows.miso)}"/>
    </g>${idle(rows.mosi)}${idle(rows.miso)}${bits(out, rows.mosi)}${bits(back, rows.miso)}${bus}
    <text x="${start + T / 2 + 3}" y="28" font-family="Source Sans 3, sans-serif" font-size="10" fill="#c0392b">abtasten</text></svg>`;
}
