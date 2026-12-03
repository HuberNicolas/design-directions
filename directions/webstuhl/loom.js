// A four-shaft, four-treadle weaving draft. drawdown[row][col] = OR over treadles t of
// treadling[row][t] AND tieup[shaft(col)][t]  ->  Boolean matrix product.
const N = 24; // warp threads and weft rows
const S = 4; // shafts and treadles

const YARNS = {
  indigo: "#22306e",
  madder: "#b2392b",
  saffron: "#d9a21b",
  flax: "#e8dcc0",
  moss: "#4f6b3a",
  charcoal: "#2b2b2b",
};

const straight = Array.from({ length: N }, (_, i) => i % S);
const point = Array.from({ length: N }, (_, i) => {
  const k = i % 6;
  return k < 4 ? k : 6 - k;
});
const twillTie = [
  [1, 1, 0, 0],
  [0, 1, 1, 0],
  [0, 0, 1, 1],
  [1, 0, 0, 1],
];

const PRESETS = {
  Leinwand: {
    threading: straight,
    tieup: [
      [1, 0, 1, 0],
      [0, 1, 0, 1],
      [1, 0, 1, 0],
      [0, 1, 0, 1],
    ],
    treadling: Array.from({ length: N }, (_, i) => i % 2),
  },
  Köper: {
    threading: straight,
    tieup: twillTie,
    treadling: Array.from({ length: N }, (_, i) => i % S),
  },
  Fischgrat: {
    threading: straight,
    tieup: twillTie,
    treadling: Array.from({ length: N }, (_, i) => {
      const k = i % 8;
      return k < 4 ? k : 7 - k;
    }),
  },
  Gänseauge: { threading: point, tieup: twillTie, treadling: point },
  Panama: {
    threading: Array.from({ length: N }, (_, i) => Math.floor(i / 2) % 2),
    tieup: [
      [1, 0, 0, 0],
      [0, 1, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
    treadling: Array.from({ length: N }, (_, i) => Math.floor(i / 2) % 2),
  },
};

const state = { warp: "indigo", weft: "flax", ...clone(PRESETS["Köper"]), preset: "Köper" };
function clone(p) {
  return {
    threading: [...p.threading],
    tieup: p.tieup.map((r) => [...r]),
    treadling: [...p.treadling],
  };
}

const $ = (s) => document.querySelector(s);

function up(row, col) {
  const t = state.treadling[row];
  return t != null && state.tieup[state.threading[col]][t] === 1;
}

function cells(rows, cols, filled, cls, data) {
  let h = "";
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const on = filled(r, c);
      const d = data ? data(r, c) : "";
      h += `<button type="button" class="cell ${cls}${on ? " on" : ""}${(c + 1) % 4 === 0 ? " r4" : ""}${(r + 1) % 4 === 0 ? " b4" : ""}" ${d} aria-pressed="${on}"></button>`;
    }
  }
  return h;
}

function render() {
  // Threading: S rows (shaft 4 at top), N columns; warp 1 on the right as weavers draw it
  $("#threading").innerHTML = cells(
    S,
    N,
    (r, c) => state.threading[N - 1 - c] === S - 1 - r,
    "edit",
    (r, c) =>
      `data-part="threading" data-a="${N - 1 - c}" data-b="${S - 1 - r}" aria-label="Kettfaden ${N - c}, Schaft ${S - r}"`,
  );
  $("#tieup").innerHTML = cells(
    S,
    S,
    (r, c) => state.tieup[S - 1 - r][c] === 1,
    "edit",
    (r, c) =>
      `data-part="tieup" data-a="${S - 1 - r}" data-b="${c}" aria-label="Schaft ${S - r}, Tritt ${c + 1}"`,
  );
  $("#treadling").innerHTML = cells(
    N,
    S,
    (r, c) => state.treadling[r] === c,
    "edit",
    (r, c) =>
      `data-part="treadling" data-a="${r}" data-b="${c}" aria-label="Schuss ${r + 1}, Tritt ${c + 1}"`,
  );
  // Drawdown: computed, not editable
  let dd = "";
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      const col = N - 1 - c;
      dd += `<span class="cell dd${(c + 1) % 4 === 0 ? " r4" : ""}${(r + 1) % 4 === 0 ? " b4" : ""}" style="background:${YARNS[up(r, col) ? state.warp : state.weft]}"></span>`;
    }
  }
  $("#drawdown").innerHTML = dd;
  swatch();
  document
    .querySelectorAll(".preset")
    .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.preset === state.preset)));
  document
    .querySelectorAll(".yarn")
    .forEach((b) =>
      b.setAttribute("aria-pressed", String(state[b.dataset.role] === b.dataset.yarn)),
    );
  $("#formula").textContent = `${countUp()} von ${N * N} Kreuzungen zeigen die Kette`;
}

function countUp() {
  let n = 0;
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (up(r, c)) n++;
  return n;
}

function swatch() {
  const cv = $("#swatch");
  const ctx = cv.getContext("2d");
  const px = 4;
  const w = cv.width;
  const h = cv.height;
  for (let y = 0; y < h / px; y++) {
    for (let x = 0; x < w / px; x++) {
      const r = y % N;
      const c = N - 1 - (x % N);
      const warpUp = up(r, c);
      ctx.fillStyle = YARNS[warpUp ? state.warp : state.weft];
      ctx.fillRect(x * px, y * px, px, px);
      // a thread-like shade: darker edge along the direction of the visible yarn
      ctx.fillStyle = "rgba(0,0,0,0.12)";
      if (warpUp) ctx.fillRect(x * px + px - 1, y * px, 1, px);
      else ctx.fillRect(x * px, y * px + px - 1, px, 1);
    }
  }
  cv.classList.remove("fresh");
  void cv.offsetWidth;
  cv.classList.add("fresh");
}

document.addEventListener("click", (e) => {
  const cell = e.target.closest("[data-part]");
  if (cell) {
    const a = Number(cell.dataset.a);
    const b = Number(cell.dataset.b);
    if (cell.dataset.part === "threading") state.threading[a] = b;
    if (cell.dataset.part === "tieup") state.tieup[a][b] = state.tieup[a][b] ? 0 : 1;
    if (cell.dataset.part === "treadling") state.treadling[a] = state.treadling[a] === b ? null : b;
    state.preset = null;
    return render();
  }
  const p = e.target.closest(".preset");
  if (p) {
    Object.assign(state, clone(PRESETS[p.dataset.preset]), { preset: p.dataset.preset });
    return render();
  }
  const y = e.target.closest(".yarn");
  if (y) {
    state[y.dataset.role] = y.dataset.yarn;
    render();
  }
});

// Build preset and yarn controls
$("#presets").innerHTML = Object.keys(PRESETS)
  .map((k) => `<button type="button" class="preset" data-preset="${k}">${k}</button>`)
  .join("");
for (const role of ["warp", "weft"]) {
  $(`#yarns-${role}`).innerHTML = Object.entries(YARNS)
    .map(
      ([k, v]) =>
        `<button type="button" class="yarn" data-role="${role}" data-yarn="${k}" style="--y:${v}" aria-label="${k}"></button>`,
    )
    .join("");
}
render();
