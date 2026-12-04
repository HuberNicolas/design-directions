// Kunstkammer: a small point-and-click auction in an opera house.
// Nine design patterns are nine lots, hidden in three rooms. Answer the riddle, win the lot.
// All scenes are drawn here as SVG; nothing is taken from the games that inspired the mood.

const REPO = "https://github.com/HuberNicolas/design-patterns-cheatsheet/blob/main/";

const LOTS = {
  builder: {
    room: "foyer",
    no: 1,
    object: "Die Staffelei mit dem Bauplan",
    price: 600,
    look: "Ein Bauplan, Stockwerk für Stockwerk gezeichnet. Ganz unten steht: «Erst das Fundament, dann die Wände, zuletzt das Dach.»",
    q: "Ein Architekt, ein Haus, viele Schritte, und erst am Ende steht es. Welches Muster?",
    options: ["Builder", "Facade", "Singleton"],
    answer: "Builder",
    intent: "Ein komplexes Objekt Schritt für Schritt bauen.",
    repo: "Ein Architekt lässt einen HouseBuilder ein Haus errichten.",
    file: "creational/builder.py",
  },
  factory: {
    room: "foyer",
    no: 2,
    object: "Der Billettschalter",
    price: 500,
    look: "Hinter dem Glas liegen Billette für Parkett, Loge und Galerie. Man sagt nur, welche Art man will, der Schalter druckt das Richtige.",
    q: "Wer bestellt, nennt nur die Art. Welche Klasse entsteht, entscheidet ein anderer. Welches Muster?",
    options: ["Strategy", "Factory", "Adapter"],
    answer: "Factory",
    intent: "Objekte über eine Methode erzeugen, damit Aufrufer keine konkreten Klassen kennen.",
    repo: "Eine HouseFactory baut Baumhäuser und Wolkenkratzer.",
    file: "creational/factory.py",
  },
  singleton: {
    room: "foyer",
    no: 3,
    object: "Der Kronleuchter",
    price: 900,
    look: "Es gibt im ganzen Haus nur diesen einen Kronleuchter. Wer Licht will, wendet sich an ihn.",
    q: "Genau eine Instanz, ein globaler Zugriffspunkt. Welches Muster?",
    options: ["Observer", "Decorator", "Singleton"],
    answer: "Singleton",
    intent: "Genau eine Instanz, mit einem globalen Zugriffspunkt.",
    repo: "Die RadioSettings, die es im ganzen Haus nur einmal gibt.",
    file: "creational/singleton.py",
  },
  adapter: {
    room: "galerie",
    no: 4,
    object: "Stillleben mit Stecker",
    price: 700,
    look: "Ein Schweizer Stecker liegt neben einer fremden Steckdose. Dazwischen ein kleines Messingteil, das beide versteht.",
    q: "Ein Schweizer Stecker, eine europäische Steckdose. Wer vermittelt?",
    options: ["Adapter", "Facade", "Iterator"],
    answer: "Adapter",
    intent: "Eine Schnittstelle in die übersetzen, die ein Client erwartet.",
    repo: "Ein SwissToEuropeanAdapter für eine europäische Steckdose.",
    file: "structural/adapter.py",
  },
  decorator: {
    room: "galerie",
    no: 5,
    object: "Kaffeetafel am Morgen",
    price: 800,
    look: "Eine Tasse Kaffee, erst mit Milch, dann mit Zucker. Der Kaffee selbst ist derselbe geblieben.",
    q: "Milch, dann Zucker, und der Kaffee weiss von nichts. Welches Muster?",
    options: ["Builder", "Decorator", "Strategy"],
    answer: "Decorator",
    intent: "Verhalten hinzufügen, indem man ein Objekt umhüllt, ohne seine Klasse zu ändern.",
    repo: "Ein BasicCoffee, in Milch und Zucker gehüllt.",
    file: "structural/decorator.py",
  },
  facade: {
    room: "galerie",
    no: 6,
    object: "Fassade am Kanal",
    price: 1100,
    look: "Eine schmale Hausfront mit einer einzigen Tür. Dahinter, so heisst es, liegen hundert Zimmer.",
    q: "Vorne nur eine Tür, dahinter ein ganzes Haus. Welches Muster?",
    options: ["Facade", "Factory", "Observer"],
    answer: "Facade",
    intent: "Eine einfache Schnittstelle vor ein komplexes Subsystem stellen.",
    repo: "Ein Stack mit push und pop vor einem dynamischen Array.",
    file: "structural/facade.py",
  },
  observer: {
    room: "buehne",
    no: 7,
    object: "Das Dirigentenpult",
    price: 1200,
    look: "Hebt der Dirigent den Taktstock, setzen alle Musiker ein. Niemand muss nachfragen.",
    q: "Einer ändert sich, alle Abonnenten erfahren es automatisch. Welches Muster?",
    options: ["Singleton", "Iterator", "Observer"],
    answer: "Observer",
    intent: "Ändert sich ein Objekt, erfahren es alle Abonnenten automatisch.",
    repo: "Ein TwitchChannel benachrichtigt seine TwitchSubscriber.",
    file: "behavioural/observer.py",
  },
  iterator: {
    room: "buehne",
    no: 8,
    object: "Der Notenständer",
    price: 700,
    look: "Die Partitur liegt aufgeschlagen. Man blättert Seite um Seite, ohne zu wissen, wie das Buch gebunden ist.",
    q: "Element für Element durchgehen, ohne die Struktur zu kennen. Welches Muster?",
    options: ["Iterator", "Adapter", "Builder"],
    answer: "Iterator",
    intent: "Die Elemente einer Sammlung einzeln durchgehen, ohne ihre Struktur offenzulegen.",
    repo: "Ein BinaryTreeIterator wandert durch einen Baum.",
    file: "behavioural/iterator.py",
  },
  strategy: {
    room: "buehne",
    no: 9,
    object: "Der Maskentisch",
    price: 900,
    look: "Drei Masken für dieselbe Rolle: heiter, ernst, listig. Der Sänger wählt jeden Abend neu.",
    q: "Austauschbare Verfahren, zur Laufzeit gewählt. Welches Muster?",
    options: ["Decorator", "Strategy", "Facade"],
    answer: "Strategy",
    intent: "Austauschbare Algorithmen in eigene Klassen packen und zur Laufzeit wählen.",
    repo: "Filter, die negative, gerade oder ungerade Werte entfernen.",
    file: "behavioural/strategy.py",
  },
};

const ROOMS = {
  foyer: {
    name: "Das Foyer",
    group: "Erzeugungsmuster",
    lots: ["builder", "factory", "singleton"],
    needs: null,
  },
  galerie: {
    name: "Der Auktionssaal",
    group: "Strukturmuster",
    lots: ["adapter", "decorator", "facade"],
    needs: "foyer",
  },
  buehne: {
    name: "Die Bühne",
    group: "Verhaltensmuster",
    lots: ["observer", "iterator", "strategy"],
    needs: "galerie",
  },
};
const ORDER = ["foyer", "galerie", "buehne"];

// Small line icons for the inventory, one stroke weight, drawn in currentColor
const ICONS = {
  builder: '<path d="M4 20h16M6 20V10l6-5 6 5v10M10 20v-5h4v5"/>',
  factory: '<path d="M4 8h16v9H4zM8 8V5h8v3M8 12h8M8 15h5"/>',
  singleton:
    '<path d="M12 2v4M5 9h14l-2 5H7zM9 14v4M15 14v4M12 14v6"/><circle cx="12" cy="7" r="1"/>',
  adapter: '<path d="M3 12h4M17 12h4M7 8h10v8H7zM10 6v2M14 6v2"/>',
  decorator:
    '<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h2a2 2 0 0 1 0 4h-2M8 3v3M11 3v3"/>',
  facade: '<path d="M6 21V7l3-3h6l3 3v14zM10 21v-5h4v5M9 9h2M13 9h2M9 12h2M13 12h2"/>',
  observer: '<path d="M4 20l9-9M13 11l4-7M12 20h8M16 14v6"/><circle cx="18" cy="5" r="1.5"/>',
  iterator: '<path d="M5 4h10l4 4v12H5zM15 4v4h4M8 11h8M8 14h8M8 17h5"/>',
  strategy:
    '<path d="M4 6c3-2 6-2 8 0 2-2 5-2 8 0v5c0 5-4 8-8 8s-8-3-8-8z"/><path d="M8 11h2M14 11h2M9 15c2 1 4 1 6 0"/>',
};

const state = {
  room: "foyer",
  owned: new Set(),
  money: 6000,
  minutes: 20 * 60 + 40, // 20:40, the night before the premiere
  selected: null,
};

// ---------- Scenes ----------
function grad(id, stops, x2 = 0, y2 = 1) {
  return `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient>`;
}

function checkerFloor(y0, y1, vx, cols, rows, a, b) {
  // Perspective tiles towards a vanishing point at (vx, y0 - 220)
  let out = "";
  const vy = y0 - 220;
  const rowY = (r) => y0 + (y1 - y0) * Math.pow(r / rows, 1.6);
  const colX = (c, y) => vx + ((c / cols) * 1600 - 800 - 0) * ((y - vy) / (y1 - vy));
  for (let r = 0; r < rows; r++) {
    const ya = rowY(r),
      yb = rowY(r + 1);
    for (let c = 0; c < cols; c++) {
      const p = [
        [colX(c, ya), ya],
        [colX(c + 1, ya), ya],
        [colX(c + 1, yb), yb],
        [colX(c, yb), yb],
      ];
      out += `<path d="M${p.map((q) => q.map((n) => n.toFixed(1)).join(" ")).join("L")}Z" fill="${(r + c) % 2 ? a : b}"/>`;
    }
  }
  return out;
}

function boards(y0, y1, vx, n, fill, line) {
  let out = `<rect x="0" y="${y0}" width="800" height="${y1 - y0}" fill="${fill}"/>`;
  for (let i = -n; i <= n; i++) {
    const xb = 400 + i * (800 / n) * 1.2;
    out += `<path d="M${vx + i * 18} ${y0}L${xb} ${y1}" stroke="${line}" stroke-width="1.5"/>`;
  }
  for (let k = 1; k < 6; k++) {
    const y = y0 + (y1 - y0) * Math.pow(k / 6, 1.5);
    out += `<path d="M0 ${y}H800" stroke="${line}" stroke-width="1" opacity=".5"/>`;
  }
  return out;
}

const SCENES = {
  foyer: () => `
  <defs>
    ${grad("f-wall", [
      [0, "#f6e4b9"],
      [1, "#e3c387"],
    ])}
    ${grad("f-sky", [
      [0, "#16213d"],
      [1, "#3c5383"],
    ])}
    ${grad(
      "f-gold",
      [
        [0, "#f6d77e"],
        [0.5, "#c8922f"],
        [1, "#f0cf74"],
      ],
      1,
      0,
    )}
    ${grad(
      "f-col",
      [
        [0, "#efe3cc"],
        [0.5, "#fffaf0"],
        [1, "#d7c6a6"],
      ],
      1,
      0,
    )}
    ${grad("f-wood", [
      [0, "#8a4f2a"],
      [1, "#4f2a15"],
    ])}
    ${grad("f-carpet", [
      [0, "#b51f33"],
      [1, "#7c1021"],
    ])}
    <radialGradient id="f-light" cx="0.5" cy="0.2" r="0.6"><stop offset="0" stop-color="#fff2c4" stop-opacity=".75"/><stop offset="1" stop-color="#fff2c4" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="800" height="600" fill="url(#f-wall)"/>
  <rect y="300" width="800" height="80" fill="#8e2433"/>
  <path d="M0 300H800M0 306H800" stroke="url(#f-gold)" stroke-width="3"/>
  <g>${checkerFloor(380, 600, 400, 16, 6, "#f1e7d2", "#5b4a5e")}</g>
  ${[90, 620]
    .map(
      (x) => `
    <path d="M${x} 270V140a45 45 0 0 1 90 0V270Z" fill="url(#f-sky)" stroke="url(#f-gold)" stroke-width="6"/>
    <path d="M${x + 45} 95V270M${x} 180H${x + 90}" stroke="#c8922f" stroke-width="3"/>
    <path d="M${x + 58} 112l-10 26h9l-8 24" fill="none" stroke="#fff6c8" stroke-width="2"/>
    <circle cx="${x + 24}" cy="130" r="1.5" fill="#fff"/><circle cx="${x + 70}" cy="210" r="1.2" fill="#fff"/>`,
    )
    .join("")}
  <!-- staircase -->
  ${Array.from({ length: 8 }, (_, i) => {
    const y = 380 - i * 18,
      w = 300 - i * 22;
    return `<rect x="${400 - w / 2}" y="${y - 18}" width="${w}" height="18" fill="${i % 2 ? "#e8dcc5" : "#d8c9ad"}"/><rect x="${400 - w / 6}" y="${y - 18}" width="${w / 3}" height="18" fill="url(#f-carpet)"/>`;
  }).join("")}
  <path d="M250 380L300 236M550 380L500 236" stroke="url(#f-gold)" stroke-width="6" stroke-linecap="round"/>
  <!-- columns -->
  ${[205, 555].map((x) => `<rect x="${x}" y="70" width="40" height="310" fill="url(#f-col)"/><rect x="${x - 8}" y="60" width="56" height="16" fill="url(#f-gold)"/><rect x="${x - 8}" y="372" width="56" height="12" fill="url(#f-gold)"/>`).join("")}
  <rect width="800" height="600" fill="url(#f-light)"/>
  <!-- ticket booth (Factory) -->
  <g id="obj-factory">
    <rect x="30" y="250" width="160" height="200" fill="url(#f-wood)" stroke="#2e170b" stroke-width="2"/>
    <path d="M55 360V300a55 30 0 0 1 110 0V360Z" fill="#cfe3e8" stroke="url(#f-gold)" stroke-width="4"/>
    <rect x="48" y="258" width="124" height="26" fill="#2e170b"/>
    <text x="110" y="277" text-anchor="middle" class="sign">KASSE</text>
    <rect x="70" y="372" width="80" height="10" fill="url(#f-gold)"/>
    <g transform="rotate(-8 100 340)"><rect x="80" y="330" width="34" height="18" fill="#f8e6a8" stroke="#8a5f1f"/><rect x="112" y="334" width="34" height="18" fill="#f4b9b0" stroke="#8a5f1f"/></g>
  </g>
  <!-- easel (Builder) -->
  <g id="obj-builder">
    <path d="M640 470L670 250M720 470L690 250M680 470V250" stroke="#5a3218" stroke-width="7" stroke-linecap="round"/>
    <rect x="620" y="270" width="120" height="96" fill="#2c5aa0" stroke="#5a3218" stroke-width="5"/>
    <path d="M640 345h80M650 345v-34h60v34M650 311l30-22 30 22M672 345v-16h16v16" fill="none" stroke="#e8f1ff" stroke-width="2"/>
  </g>
  <!-- chandelier (Singleton) -->
  <g id="obj-singleton">
    <path d="M400 0V48" stroke="#8a5f1f" stroke-width="3"/>
    <ellipse cx="400" cy="92" rx="92" ry="20" fill="none" stroke="url(#f-gold)" stroke-width="6"/>
    <ellipse cx="400" cy="70" rx="50" ry="12" fill="none" stroke="url(#f-gold)" stroke-width="5"/>
    <path d="M400 48V112" stroke="url(#f-gold)" stroke-width="5"/>
    ${[-84, -56, -28, 0, 28, 56, 84].map((dx) => `<rect x="${397 + dx}" y="${76 + Math.abs(dx) / 14}" width="6" height="14" fill="#fff8e6"/><ellipse cx="${400 + dx}" cy="${70 + Math.abs(dx) / 14}" rx="4" ry="7" fill="#ffd36b"/><circle cx="${400 + dx}" cy="${116 - Math.abs(dx) / 10}" r="3" fill="#dff3ff" opacity=".9"/>`).join("")}
  </g>`,

  galerie: () => `
  <defs>
    ${grad("g-wall", [
      [0, "#24605f"],
      [1, "#173f42"],
    ])}
    ${grad(
      "g-gold",
      [
        [0, "#f6d77e"],
        [0.5, "#c8922f"],
        [1, "#f0cf74"],
      ],
      1,
      1,
    )}
    ${grad("g-win", [
      [0, "#e9f3f5"],
      [1, "#b9d2d8"],
    ])}
    ${grad("g-wood", [
      [0, "#9a5a2e"],
      [1, "#5a3018"],
    ])}
    <linearGradient id="g-beam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff4d6" stop-opacity=".55"/><stop offset="1" stop-color="#fff4d6" stop-opacity="0"/></linearGradient>
  </defs>
  <rect width="800" height="600" fill="url(#g-wall)"/>
  <rect y="330" width="800" height="60" fill="#123134"/>
  <path d="M0 90H800M0 330H800" stroke="url(#g-gold)" stroke-width="4"/>
  <g>${boards(390, 600, 400, 10, "#7a4322", "#4a2512")}</g>
  <!-- the window on the left: light from the left, as in the old Dutch rooms -->
  <rect x="24" y="70" width="104" height="270" fill="url(#g-win)" stroke="#e4c27a" stroke-width="6"/>
  <path d="M76 70V340M24 160H128M24 250H128" stroke="#cfa95c" stroke-width="3"/>
  <path d="M128 80L128 340L560 600L330 600Z" fill="url(#g-beam)"/>
  <!-- Lot 4: still life with plug (Adapter) -->
  <g id="obj-adapter">
    <rect x="160" y="120" width="160" height="128" fill="url(#g-gold)"/>
    <rect x="172" y="132" width="136" height="104" fill="#2a2018"/>
    <rect x="172" y="200" width="136" height="36" fill="#6b4a2e"/>
    <path d="M196 186h28l8 14-8 14h-28l-8-14z" fill="#c4302b"/>
    <circle cx="202" cy="196" r="2.5" fill="#f3e4c0"/><circle cx="218" cy="196" r="2.5" fill="#f3e4c0"/><circle cx="210" cy="206" r="2.5" fill="#f3e4c0"/>
    <rect x="240" y="190" width="22" height="20" fill="#d9a441"/>
    <circle cx="286" cy="200" r="16" fill="#2b4a9b"/><circle cx="280" cy="200" r="3" fill="#f3e4c0"/><circle cx="292" cy="200" r="3" fill="#f3e4c0"/>
    <rect x="200" y="252" width="80" height="22" fill="#f3e4c0"/><text x="240" y="268" text-anchor="middle" class="lot">Los 4</text>
  </g>
  <!-- Lot 5: coffee table (Decorator) -->
  <g id="obj-decorator">
    <rect x="345" y="104" width="130" height="176" fill="url(#g-gold)"/>
    <rect x="357" y="116" width="106" height="152" fill="#efe2c4"/>
    <path d="M357 116h50v152h-50z" fill="#fff6dc" opacity=".6"/>
    <rect x="357" y="216" width="106" height="52" fill="#8e5a33"/>
    <path d="M384 176h46l-6 40h-34z" fill="#f4f0e6" stroke="#3b2414" stroke-width="2"/>
    <path d="M390 184h34l-4 26h-26z" fill="#6b3a1c"/>
    <path d="M430 184c14 0 14 18 0 18" fill="none" stroke="#3b2414" stroke-width="3"/>
    <path d="M398 168c-4-8 4-10 0-18M412 168c-4-8 4-10 0-18" fill="none" stroke="#9aa6b8" stroke-width="2" stroke-linecap="round"/>
    <rect x="370" y="284" width="80" height="22" fill="#f3e4c0"/><text x="410" y="300" text-anchor="middle" class="lot">Los 5</text>
  </g>
  <!-- Lot 6: house front on a canal (Facade) -->
  <g id="obj-facade">
    <rect x="500" y="120" width="160" height="128" fill="url(#g-gold)"/>
    <rect x="512" y="132" width="136" height="104" fill="#8fb7d6"/>
    <rect x="512" y="210" width="136" height="26" fill="#3f6f8a"/>
    <path d="M548 210V160l12-14h4v-8h12v8h4l12 14v50z" fill="#9c4a2c" stroke="#3b2414" stroke-width="1.5"/>
    <rect x="570" y="186" width="16" height="24" fill="#2a1a10"/>
    <path d="M558 168h10M590 168h10M558 182h8M592 182h8" stroke="#f3e4c0" stroke-width="5"/>
    <rect x="540" y="252" width="80" height="22" fill="#f3e4c0"/><text x="580" y="268" text-anchor="middle" class="lot">Los 6</text>
  </g>
  <rect x="690" y="140" width="80" height="100" fill="url(#g-gold)" opacity=".8"/><rect x="700" y="150" width="60" height="80" fill="#3a2a1e"/>
  <!-- auctioneer's lectern with gavel -->
  <path d="M330 420h140l-12 110H342z" fill="url(#g-wood)" stroke="#2e170b" stroke-width="2"/>
  <rect x="318" y="410" width="164" height="16" fill="#5a3018"/>
  <rect x="360" y="400" width="44" height="12" rx="3" fill="#3b2414"/><path d="M398 406l30-6" stroke="#3b2414" stroke-width="5" stroke-linecap="round"/>
  <!-- backs of the chairs -->
  ${[60, 170, 280, 520, 630, 740].map((x) => `<path d="M${x - 40} 600V560a40 34 0 0 1 80 0V600" fill="#5c1520" stroke="#2e0a10" stroke-width="2"/>`).join("")}`,

  buehne: () => `
  <defs>
    ${grad("b-sky", [
      [0, "#13204a"],
      [1, "#3d5f8f"],
    ])}
    ${grad(
      "b-gold",
      [
        [0, "#f6d77e"],
        [0.5, "#c8922f"],
        [1, "#f0cf74"],
      ],
      1,
      0,
    )}
    ${grad(
      "b-curtain",
      [
        [0, "#7a0f1f"],
        [0.25, "#c42a3c"],
        [0.5, "#8a1424"],
        [0.75, "#c42a3c"],
        [1, "#7a0f1f"],
      ],
      1,
      0,
    )}
    ${grad("b-stage", [
      [0, "#9a6a3c"],
      [1, "#6a4224"],
    ])}
    <radialGradient id="b-foot" cx="0.5" cy="1" r="0.8"><stop offset="0" stop-color="#ffe7a0" stop-opacity=".5"/><stop offset="1" stop-color="#ffe7a0" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="800" height="600" fill="#1c0c10"/>
  <!-- painted backdrop: a moonlit garden -->
  <rect x="110" y="70" width="580" height="330" fill="url(#b-sky)"/>
  <circle cx="540" cy="140" r="30" fill="#fbf2cf"/>
  <path d="M110 330c60-40 120-50 180-20s120 20 170-10 140-30 230 10V400H110z" fill="#1f4636"/>
  <path d="M110 360c80-20 160-10 240 6s180 10 340-12V400H110z" fill="#163428"/>
  ${[180, 250, 610].map((x) => `<path d="M${x} 330c-30-20-24-70 0-90 24 20 30 70 0 90z" fill="#0f2a20"/><rect x="${x - 3}" y="320" width="6" height="30" fill="#0f2a20"/>`).join("")}
  <!-- stage floor -->
  <path d="M70 400H730L790 470H10Z" fill="url(#b-stage)"/>
  ${Array.from({ length: 9 }, (_, i) => `<path d="M${70 + i * 82} 400L${10 + i * 97.5} 470" stroke="#4e2f18" stroke-width="1.5"/>`).join("")}
  <!-- curtains and valance -->
  <path d="M60 40H250C230 160 220 300 260 400C200 410 130 410 60 400Z" fill="url(#b-curtain)"/>
  <path d="M740 40H550C570 160 580 300 540 400C600 410 670 410 740 400Z" fill="url(#b-curtain)"/>
  <path d="M60 40H740V96${Array.from({ length: 10 }, (_, i) => `q-34 30-68 0`).join("")}z" fill="#9c1f2e"/>
  <path d="M60 40H740" stroke="url(#b-gold)" stroke-width="10"/>
  <!-- proscenium -->
  <path d="M0 0H800V600H760V60H40V600H0Z" fill="url(#b-gold)"/>
  <path d="M40 60H760" stroke="#8a5f1f" stroke-width="3"/>
  <!-- footlights -->
  <rect x="10" y="440" width="780" height="60" fill="url(#b-foot)"/>
  ${Array.from({ length: 12 }, (_, i) => `<ellipse cx="${60 + i * 62}" cy="472" rx="12" ry="5" fill="#ffd36b"/>`).join("")}
  <rect x="10" y="476" width="780" height="10" fill="#3a1d10"/>
  <!-- orchestra pit -->
  <rect y="486" width="800" height="114" fill="#120709"/>
  <!-- masks on a props table (Strategy) -->
  <g id="obj-strategy">
    <rect x="600" y="372" width="110" height="10" fill="#5a3018"/><path d="M612 382v26M698 382v26" stroke="#5a3018" stroke-width="6"/>
    <path d="M612 352c8-6 16-6 22 0 0 16-6 22-11 22s-11-6-11-22z" fill="#f3e4c0" stroke="#3b2414" stroke-width="1.5"/>
    <path d="M642 350c8-6 16-6 22 0 0 16-6 22-11 22s-11-6-11-22z" fill="#d9a441" stroke="#3b2414" stroke-width="1.5"/>
    <path d="M672 352c8-6 16-6 22 0 0 16-6 22-11 22s-11-6-11-22z" fill="#2b4a9b" stroke="#3b2414" stroke-width="1.5"/>
    <path d="M617 358h4M627 358h4M647 356h4M657 356h4M677 358h4M687 358h4" stroke="#3b2414" stroke-width="2"/>
  </g>
  <!-- music stand with the score (Iterator) -->
  <g id="obj-iterator">
    <path d="M190 600V540M170 600h40" stroke="#2a2a2a" stroke-width="5"/>
    <path d="M150 548l80-6-8-56-70 6z" fill="#2a2a2a"/>
    <path d="M156 540l34-3-6-44-32 3zM192 537l34-3-6-44-32 3z" fill="#f8f0dc" stroke="#6b4a2e" stroke-width="1"/>
    <path d="M160 506l22-2M161 514l22-2M162 522l22-2M196 503l22-2M197 511l22-2M198 519l22-2" stroke="#3b2414" stroke-width="1.2"/>
  </g>
  <!-- conductor's podium with baton (Observer) -->
  <g id="obj-observer">
    <rect x="350" y="540" width="100" height="60" fill="#4a2a18" stroke="#2a150a" stroke-width="2"/>
    <path d="M362 538l76-6-4-28-68 6z" fill="#3b2414"/>
    <path d="M420 500l48-34" stroke="#f8f0dc" stroke-width="3" stroke-linecap="round"/>
    <circle cx="468" cy="466" r="3" fill="#ffd36b"/>
  </g>`,
};

// Hotspot shapes per lot, in scene coordinates (x, y, w, h)
const HOTSPOTS = {
  factory: [30, 250, 160, 200],
  builder: [612, 250, 136, 220],
  singleton: [300, 40, 200, 90],
  adapter: [160, 120, 160, 154],
  decorator: [345, 104, 130, 202],
  facade: [500, 120, 160, 154],
  strategy: [600, 340, 112, 70],
  iterator: [146, 486, 90, 114],
  observer: [346, 460, 130, 140],
};

// ---------- Rendering ----------
const $ = (s) => document.querySelector(s);
const fmtMoney = (n) => n.toLocaleString("de-CH").replace(/[,'’]/g, "’") + " Fr.";
const fmtTime = (m) =>
  `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
const unlocked = (room) =>
  !ROOMS[room].needs || ROOMS[ROOMS[room].needs].lots.some((l) => state.owned.has(l));

function renderScene() {
  const room = ROOMS[state.room];
  const svg = $("#scene");
  svg.innerHTML =
    SCENES[state.room]() +
    room.lots
      .map((id) => {
        const [x, y, w, h] = HOTSPOTS[id];
        const lot = LOTS[id];
        const owned = state.owned.has(id);
        return `<rect class="hot${owned ? " owned" : ""}" data-lot="${id}" x="${x}" y="${y}" width="${w}" height="${h}" rx="8" tabindex="0" role="button" aria-label="${lot.object}${owned ? ", ersteigert" : ", untersuchen"}"/>`;
      })
      .join("");
  svg.setAttribute("aria-label", `${room.name}. ${room.lots.length} Gegenstände zum Untersuchen.`);
  $("#room-name").textContent = room.name;
  $("#room-group").textContent = room.group;

  for (const btn of document.querySelectorAll(".room-btn")) {
    const r = btn.dataset.room;
    const open = unlocked(r);
    btn.disabled = !open;
    btn.setAttribute("aria-current", r === state.room ? "true" : "false");
    btn.querySelector(".lock").toggleAttribute("hidden", open);
  }
  svg.querySelectorAll(".hot").forEach((el) => {
    const id = el.dataset.lot;
    el.addEventListener("click", () => examine(id));
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        examine(id);
      }
    });
    el.addEventListener("mouseenter", () => hint(`${LOTS[id].object} untersuchen`));
    el.addEventListener("focus", () => hint(`${LOTS[id].object} untersuchen`));
    el.addEventListener("mouseleave", () => hint(""));
  });
}

function hint(text) {
  $("#hint").textContent = text || "Gegenstände im Bild anklicken. Taste H zeigt alle.";
}

function renderStatus() {
  $("#clock").textContent = fmtTime(state.minutes);
  $("#money").textContent = fmtMoney(state.money);
  $("#count").textContent = `${state.owned.size} / 9`;
  $("#inventory").innerHTML = Object.keys(LOTS)
    .map((id) => {
      const owned = state.owned.has(id);
      return `<li class="slot${owned ? " filled" : ""}" title="${owned ? `Los ${LOTS[id].no}: ${LOTS[id].answer}` : "Leerer Platz"}">
        <svg viewBox="0 0 24 24" aria-hidden="true">${owned ? ICONS[id] : ""}</svg>
        <span>${owned ? LOTS[id].answer : `Los ${LOTS[id].no}`}</span></li>`;
    })
    .join("");
}

function examine(id) {
  const lot = LOTS[id];
  state.selected = id;
  state.minutes += 5;
  const owned = state.owned.has(id);
  $("#book").innerHTML = `
    <p class="lot-no">Los ${lot.no} · Schätzwert ${fmtMoney(lot.price)}</p>
    <h2>${lot.object}</h2>
    <p class="look">${lot.look}</p>
    ${
      owned
        ? summary(lot, true)
        : `
    <p class="q">${lot.q}</p>
    <div class="bids" role="group" aria-label="Antworten">
      ${lot.options.map((o) => `<button type="button" class="plate" data-answer="${o}">${o}</button>`).join("")}
    </div>
    <p class="fee">Ein falsches Gebot kostet 100 Fr. Bietgebühr.</p>`
    }`;
  $("#book")
    .querySelectorAll("[data-answer]")
    .forEach((b) => b.addEventListener("click", () => bid(id, b.dataset.answer)));
  $("#book").focus({ preventScroll: true });
  renderStatus();
}

function summary(lot, owned) {
  return `
    <div class="won">
      <span class="seal" aria-hidden="true">Zu&shy;schlag</span>
      <div>
        <p class="won-title">${owned ? "In Ihrer Sammlung" : "Zugeschlagen"}: ${lot.answer}</p>
        <p>${lot.intent}</p>
        <p class="repo">Im Repository: ${lot.repo} <a href="${REPO}${lot.file}">${lot.file.split("/")[1]}</a></p>
      </div>
    </div>`;
}

function bid(id, answer) {
  const lot = LOTS[id];
  state.minutes += 10;
  if (answer === lot.answer) {
    state.owned.add(id);
    state.money -= lot.price;
    $("#book").querySelector(".bids").outerHTML = summary(lot, false);
    $("#book").querySelector(".fee")?.remove();
    announce(`Zuschlag: ${lot.answer} für ${fmtMoney(lot.price)}`);
    if (state.owned.size === 9) finale();
  } else {
    state.money -= 100;
    const btn = $(`#book [data-answer="${answer}"]`);
    btn.disabled = true;
    btn.classList.add("wrong");
    announce(`${answer} ist es nicht. 100 Fr. Bietgebühr.`);
  }
  renderStatus();
  renderScene();
}

function announce(text) {
  $("#announce").textContent = text;
}

function finale() {
  $("#book").insertAdjacentHTML(
    "beforeend",
    `<div class="finale"><h3>Die Sammlung ist vollständig</h3><p>Alle neun Muster sind ersteigert. Der Vorhang kann aufgehen.</p></div>`,
  );
}

function go(room) {
  if (!unlocked(room)) return;
  state.room = room;
  state.minutes += 3;
  renderScene();
  renderStatus();
  const first = ROOMS[room];
  $("#book").innerHTML =
    `<p class="lot-no">${first.group}</p><h2>${first.name}</h2><p class="look">${intro[room]}</p>`;
}

const intro = {
  foyer:
    "Kurz vor neun am Abend vor der Premiere. Die Sammlung des verstorbenen Hausherrn wird heute versteigert, Stück für Stück, irgendwo in diesem Haus. Im Foyer brennt nur der grosse Leuchter. Sehen Sie sich um.",
  galerie:
    "Im Auktionssaal hängen drei Bilder. Das Licht fällt vom Fenster links herein, die Stühle sind leer. Wer bieten will, muss wissen, was er vor sich hat.",
  buehne:
    "Auf der Bühne steht noch die Gartendekoration der Generalprobe. Im Graben liegen die Noten, auf dem Tisch die Masken.",
};

// Library: the reference, like the in-game library
function renderLibrary() {
  $("#library-list").innerHTML = ORDER.map(
    (r) => `
    <li><h3>${ROOMS[r].group}</h3><dl>${ROOMS[r].lots.map((id) => `<dt>${LOTS[id].answer}</dt><dd>${LOTS[id].intent}</dd>`).join("")}</dl></li>`,
  ).join("");
}

document
  .querySelectorAll(".room-btn")
  .forEach((b) => b.addEventListener("click", () => go(b.dataset.room)));
$("#btn-library").addEventListener("click", () => {
  const lib = $("#library");
  lib.hidden = !lib.hidden;
  $("#btn-library").setAttribute("aria-expanded", String(!lib.hidden));
  if (!lib.hidden) lib.focus();
});
$("#library-close").addEventListener("click", () => {
  $("#library").hidden = true;
  $("#btn-library").setAttribute("aria-expanded", "false");
  $("#btn-library").focus();
});
$("#btn-hints").addEventListener("click", () => toggleHints());
function toggleHints(force) {
  const on = force ?? !document.body.classList.contains("show-hot");
  document.body.classList.toggle("show-hot", on);
  $("#btn-hints").setAttribute("aria-pressed", String(on));
}
document.addEventListener("keydown", (e) => {
  if (e.target.closest("input, textarea")) return;
  if (e.key === "h" || e.key === "H") toggleHints();
  if (e.key === "Escape" && !$("#library").hidden) $("#library-close").click();
});

renderLibrary();
go("foyer");
hint("");
