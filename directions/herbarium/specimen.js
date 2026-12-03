// Draw the specimen: one histogram per column (synthetic values), plus a barcode.
const NS = "http://www.w3.org/2000/svg";

for (const fig of document.querySelectorAll("[data-hist]")) {
  const values = fig.dataset.hist.split(",").map(Number);
  const max = Math.max(...values);
  const w = 260;
  const h = 150;
  const bw = w / values.length;
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", `0 0 ${w} ${h + 2}`);
  svg.setAttribute("aria-hidden", "true");
  let d = "";
  values.forEach((v, i) => {
    const bh = (v / max) * h;
    d += `<rect x="${(i * bw + 1).toFixed(1)}" y="${(h - bh).toFixed(1)}" width="${(bw - 2).toFixed(1)}" height="${bh.toFixed(1)}"/>`;
  });
  svg.innerHTML = `<g fill="var(--specimen)">${d}</g><line x1="0" y1="${h + 1}" x2="${w}" y2="${h + 1}" stroke="var(--ink)" stroke-width="1"/>`;
  fig.prepend(svg);
}

// Barcode from the accession number (decorative, deterministic)
const code = document.querySelector("[data-barcode]");
if (code) {
  const s = code.dataset.barcode;
  let x = 0;
  let bars = "";
  for (const ch of s.repeat(3)) {
    const n = ch.charCodeAt(0);
    const w = 1 + (n % 3);
    bars += `<rect x="${x}" y="0" width="${w}" height="26" fill="var(--ink)"/>`;
    x += w + 1 + ((n >> 2) % 2);
  }
  code.innerHTML = `<svg viewBox="0 0 ${x} 26" preserveAspectRatio="none" aria-hidden="true">${bars}</svg>`;
}
