// The hero sky of Aurelia: a sea of clouds, three floating islands at three depths,
// a sky-line with a gondola and an airship. Everything drawn here, deterministic.

let seed = 7;
const STORM = document.body.dataset.mood === "storm";
// Two moods share one drawing: golden noon, and the storm season at dusk
const M = STORM
  ? {
      sky: ["#141a28", "#2e3446", "#7a4a33"],
      sun: ["#ff9a5a", 0.55],
      far: ["#5a6072", "#3a3f50"],
      mid: ["#555b6d", "#383d4e"],
      near: ["#5e6476", "#3c4153"],
      top: 0.12,
      win: "#ffcf6b",
      stone: ["#6e6252", "#3a3128"],
    }
  : {
      sky: ["#6fa6c9", "#bcd9e6", "#f6e1b5"],
      sun: ["#fffaf0", 0.95],
      far: ["#fff7e8", "#e2eaf0"],
      mid: ["#fff7e8", "#d6e2ea"],
      near: ["#fffaf0", "#dbe5ec"],
      top: 0.55,
      win: "#9cc0d3",
      stone: ["#bfae94", "#76634c"],
    };
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

function cloudBank(y, count, rMin, rMax, spread, light, shade) {
  const puffs = [];
  for (let i = 0; i < count; i++) {
    const x = -100 + (i / count) * 1800 + rnd() * spread;
    const r = rMin + rnd() * (rMax - rMin);
    puffs.push([x, y + rnd() * 36 - 18, r]);
  }
  // one shaded base under the whole bank, then the lit puffs on top, then a soft top light
  const base = puffs
    .map(
      ([x, yy, r]) =>
        `<ellipse cx="${x.toFixed(0)}" cy="${(yy + r * 0.45).toFixed(0)}" rx="${(r * 1.3).toFixed(0)}" ry="${(r * 0.6).toFixed(0)}" fill="${shade}"/>`,
    )
    .join("");
  const lit = puffs
    .map(
      ([x, yy, r]) =>
        `<circle cx="${x.toFixed(0)}" cy="${(yy - r * 0.05).toFixed(0)}" r="${(r * 0.95).toFixed(0)}" fill="${light}"/>`,
    )
    .join("");
  const top = puffs
    .map(
      ([x, yy, r]) =>
        `<circle cx="${(x - r * 0.2).toFixed(0)}" cy="${(yy - r * 0.3).toFixed(0)}" r="${(r * 0.55).toFixed(0)}" fill="#ffffff" opacity="${M.top}"/>`,
    )
    .join("");
  return (
    base +
    `<rect x="-100" y="${y + rMax * 0.5}" width="1800" height="${900 - y}" fill="${shade}"/>` +
    lit +
    top
  );
}

// Underside of an island: stone hull, iron band, two propeller pods
function hull(w) {
  const h = w * 0.32;
  return `
    <path d="M${-w / 2} 0 C${-w / 2} ${h * 0.7} ${-w * 0.18} ${h} 0 ${h * 1.15} C${w * 0.18} ${h} ${w / 2} ${h * 0.7} ${w / 2} 0Z" fill="url(#au-stone)"/>
    <path d="M${-w / 2 + 6} 10 Q0 ${h * 0.5} ${w / 2 - 6} 10" fill="none" stroke="#5b4a36" stroke-width="3" opacity=".6"/>
    ${[-0.32, 0.32]
      .map(
        (k) => `
      <g transform="translate(${w * k} ${h * 0.55})">
        <rect x="-14" y="-6" width="28" height="22" rx="6" fill="#6b5a44"/>
        <path d="M0 16v10" stroke="#3e3226" stroke-width="3"/>
        <ellipse cx="0" cy="30" rx="34" ry="4" fill="#3e3226" opacity=".55"/>
      </g>`,
      )
      .join("")}
    <rect x="${-w / 2 - 8}" y="-6" width="${w + 16}" height="12" fill="url(#au-gilt)"/>
    ${Array.from({ length: Math.floor(w / 14) }, (_, i) => `<rect x="${-w / 2 + i * 14}" y="-20" width="3" height="14" fill="#8f6a26"/>`).join("")}
    <rect x="${-w / 2}" y="-22" width="${w}" height="3" fill="#8f6a26"/>`;
}

function hall(w) {
  // Exposition hall: colonnade, pediment, patina dome, pennant
  const cols = 8;
  return `
    <rect x="${-w * 0.36}" y="-150" width="${w * 0.72}" height="128" fill="#fbf1dc"/>
    ${Array.from({ length: cols }, (_, i) => `<rect x="${-w * 0.33 + i * ((w * 0.66) / (cols - 1)) - 4}" y="-132" width="8" height="110" fill="#e6d6b4"/>`).join("")}
    <path d="M${-w * 0.4} -150 L0 -196 L${w * 0.4} -150Z" fill="#efe1c2" stroke="#c9b48e" stroke-width="2"/>
    <rect x="${-w * 0.4}" y="-154" width="${w * 0.8}" height="8" fill="url(#au-gilt)"/>
    <path d="M${-w * 0.16} -196 A${w * 0.16} ${w * 0.15} 0 0 1 ${w * 0.16} -196Z" fill="url(#au-patina)"/>
    <rect x="-6" y="${-196 - w * 0.15 - 18}" width="12" height="18" fill="url(#au-gilt)"/>
    <path d="M0 ${-196 - w * 0.15 - 18}v-36" stroke="#5b4a36" stroke-width="2"/>
    <path d="M0 ${-196 - w * 0.15 - 54}l34 7-34 7z" fill="#a8322b"/>`;
}

function tower(w) {
  return `
    <rect x="${-w * 0.3}" y="-90" width="${w * 0.6}" height="68" fill="#f3e5c7"/>
    ${Array.from({ length: 5 }, (_, i) => `<path d="M${-w * 0.26 + i * w * 0.13} -40v-26a${w * 0.04} ${w * 0.04} 0 0 1 ${w * 0.08} 0v26z" fill="${M.win}"/>`).join("")}
    <rect x="${-w * 0.1}" y="-250" width="${w * 0.2}" height="162" fill="#fbf1dc"/>
    <circle cx="0" cy="-206" r="${w * 0.07}" fill="#fff" stroke="url(#au-gilt)" stroke-width="4"/>
    <path d="M0 -206v-${w * 0.05}M0 -206l${w * 0.035} 0" stroke="#1f2f4a" stroke-width="2"/>
    <path d="M${-w * 0.12} -250 L0 -320 L${w * 0.12} -250Z" fill="url(#au-patina)"/>
    <path d="M0 -320v-20" stroke="#5b4a36" stroke-width="2"/><path d="M0 -340l26 6-26 6z" fill="#3f7d75"/>`;
}

function arcade(w) {
  return `
    <rect x="${-w * 0.42}" y="-120" width="${w * 0.84}" height="98" fill="#f6e8cb"/>
    <path d="M${-w * 0.46} -120 L${-w * 0.38} -160 H${w * 0.38} L${w * 0.46} -120Z" fill="url(#au-patina)"/>
    ${Array.from({ length: 7 }, (_, i) => `<path d="M${-w * 0.36 + i * w * 0.12} -30v-40a${w * 0.035} ${w * 0.035} 0 0 1 ${w * 0.07} 0v40z" fill="${M.win}"/>`).join("")}
    ${Array.from({ length: 7 }, (_, i) => `<rect x="${-w * 0.35 + i * w * 0.12}" y="-108" width="${w * 0.05}" height="22" fill="${M.win}"/>`).join("")}
    <rect x="${-w * 0.36}" y="-180" width="${w * 0.72}" height="24" fill="#1f2f4a"/>
    <text x="0" y="-162" text-anchor="middle" class="sky-sign">GRAND HOTEL</text>`;
}

function island(x, y, w, kind, depth) {
  const body = { hall, tower, arcade }[kind](w);
  const fog =
    depth === 2
      ? 'style="filter:saturate(.55) brightness(1.08) contrast(.8)" opacity=".8"'
      : depth === 1
        ? 'style="filter:saturate(.8) brightness(1.03)"'
        : "";
  return `<g class="island d${depth}" transform="translate(${x} ${y})"><g ${fog}>${body}${hull(w)}</g></g>`;
}

const svg = `
<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="au-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${M.sky[0]}"/><stop offset=".55" stop-color="${M.sky[1]}"/><stop offset=".82" stop-color="${M.sky[2]}"/>
    </linearGradient>
    <radialGradient id="au-sun" cx="${STORM ? 1150 : 1270}" cy="${STORM ? 640 : 210}" r="${STORM ? 620 : 420}" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="${M.sun[0]}" stop-opacity="${M.sun[1]}"/><stop offset=".25" stop-color="${M.sun[0]}" stop-opacity="${M.sun[1] * 0.6}"/><stop offset="1" stop-color="${M.sun[0]}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="au-stone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${M.stone[0]}"/><stop offset="1" stop-color="${M.stone[1]}"/></linearGradient>
    <linearGradient id="au-gilt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f1d18a"/><stop offset=".5" stop-color="#c8922f"/><stop offset="1" stop-color="#f1d18a"/></linearGradient>
    <linearGradient id="au-patina" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb3a8"/><stop offset="1" stop-color="#3f7d75"/></linearGradient>
  </defs>
  <rect width="1600" height="900" fill="url(#au-sky)"/>
  <rect width="1600" height="900" fill="url(#au-sun)"/>
  ${
    STORM
      ? `
  <path class="bolt" d="M1260 0 L1230 120 L1262 128 L1214 270 L1246 276 L1190 420" fill="none" stroke="#e8eeff" stroke-width="3" stroke-linejoin="round"/>
  <path d="M1230 120 L1180 170 M1214 270 L1270 330" fill="none" stroke="#c8d2f0" stroke-width="1.5" opacity=".8"/>
  <path d="M220 0 L236 60 L214 64 L240 150" fill="none" stroke="#c8d2f0" stroke-width="1.5" opacity=".5"/>`
      : ""
  }
  <g opacity=".75">${cloudBank(560, 34, 40, 80, 40, M.far[0], M.far[1])}</g>
  ${
    STORM
      ? `<g transform="rotate(4 1390 430)">${island(1390, 430, 190, "tower", 2)}</g><g fill="#3a3a44">${[
          [1330, 470, 16, 0.5],
          [1318, 430, 20, 0.42],
          [1300, 392, 25, 0.34],
          [1292, 350, 30, 0.27],
          [1280, 305, 36, 0.2],
          [1276, 255, 42, 0.14],
          [1282, 200, 48, 0.09],
        ]
          .map(([x, y, r, o]) => `<circle cx="${x}" cy="${y}" r="${r}" opacity="${o}"/>`)
          .join("")}</g>`
      : island(1390, 430, 190, "tower", 2)
  }
  ${island(600, 300, 230, "arcade", 2)}
  <!-- sky-line: a rail strung between islands, a gondola on its hook -->
  <path d="M620 310 C760 280 860 380 1000 360 S1300 400 1390 420" fill="none" stroke="#3e3226" stroke-width="3"/>
  <path d="M620 314 C760 284 860 384 1000 364 S1300 404 1390 424" fill="none" stroke="#8f6a26" stroke-width="1"/>
  <g transform="translate(1180 384)">
    <path d="M0 0v18" stroke="#3e3226" stroke-width="2"/><circle cx="0" cy="0" r="4" fill="#3e3226"/>
    <rect x="-22" y="18" width="44" height="24" rx="4" fill="#a8322b"/><rect x="-16" y="23" width="10" height="9" fill="#fbf1dc"/><rect x="6" y="23" width="10" height="9" fill="#fbf1dc"/>
    <rect x="-24" y="16" width="48" height="4" fill="url(#au-gilt)"/>
  </g>
  <!-- airship -->
  <g transform="translate(300 160) rotate(-3)">
    <ellipse cx="0" cy="0" rx="120" ry="30" fill="#d9c6a0"/>
    <path d="M-90 -18 Q0 -36 90 -18M-110 0H110M-90 18 Q0 36 90 18" fill="none" stroke="#a8936c" stroke-width="2"/>
    <path d="M100 -6l36-22v56l-36-22z" fill="#a8322b"/>
    <rect x="-30" y="30" width="60" height="14" rx="3" fill="#5b4a36"/><path d="M-20 30l-6-8M20 30l6-8" stroke="#5b4a36" stroke-width="2"/>
  </g>
  <g>${cloudBank(690, 26, 60, 110, 60, M.mid[0], M.mid[1])}</g>
  ${island(1010, 600, 380, "hall", 0)}
  <g>${cloudBank(860, 22, 80, 140, 80, M.near[0], M.near[1])}</g>
  ${
    STORM
      ? `
  <path d="M190 172 L20 620 L110 640 Z" fill="#ffe7a8" opacity=".12"/>
  <g stroke="#b9c3dc" stroke-width="1.2" opacity=".28">${Array.from({ length: 90 }, () => {
    const x = rnd() * 1700 - 50,
      y = rnd() * 900;
    return `<path d="M${x.toFixed(0)} ${y.toFixed(0)}l-10 26"/>`;
  }).join("")}</g>`
      : ""
  }
</svg>`;

document.querySelector("#sky").innerHTML = svg;
