# Formenatlas

Eine Sammlung ikonischer grafischer Formen: Formen, die man auf einen Blick erkennt, auch ohne
Beschriftung. Sie ist kein Website-Look, sondern ein Vorrat an Bausteinen für neue Projekte: ein
Taktknoten als Navigation, ein Chromatogramm als Ladebalken, ein Wegweiser als Breadcrumb.

Jede Form ist ein kleines ES-Modul in `formen/`, das einen SVG-String zurückgibt. Keine
Abhängigkeiten, kein Build.

```js
import { draw, meta } from "./formen/ekg.js";

document.querySelector("#puls").innerHTML = draw({ seed: 42 });
console.log(meta.title, meta.rules);
```

- `draw({ seed })` gibt ein vollständiges `<svg>` mit `viewBox` zurück (meist 400 × 300, die
  Lochkarte 400 × 190). Generative Formen sind mit `seed` reproduzierbar.
- `meta` enthält `title`, `origin`, drei `rules` (die Grammatik der Form), `seeded` und, wo nötig,
  `note` mit dem Hinweis, was erfunden ist.
- `rng.js` ist ein kleiner deterministischer Zufallsgenerator (mulberry32).

Die Seite `index.html` zeigt alle Formen als Tafeln eines Musterbuchs, mit Knöpfen zum Neu-Würfeln
und zum Herunterladen als SVG. Lokal starten mit `npm run dev` im Repo und
`http://localhost:4321/formenatlas/` öffnen.

Die SVGs verwenden die Schriften aus `../assets/fonts.css` (Inter Tight, Source Sans 3, Geist Mono,
Crimson Pro) mit Systemschriften als Ersatz. Wer ein SVG ausserhalb dieser Seite verwendet, bindet
die Schriften selbst ein oder wandelt den Text in Pfade um.

Herkunft, Grammatik, Einsatzideen und Vorsicht je Form stehen im [Katalog](KATALOG.md).

## Formen

| Nr. | Form                                         | Gruppe            | Generativ |
| --- | -------------------------------------------- | ----------------- | --------- |
| 01  | [Metrolinien](formen/metrolinien.js)         | Netze und Wege    | nein      |
| 02  | [Taktknoten](formen/taktknoten.js)           | Netze und Wege    | nein      |
| 03  | [Gleisbild](formen/gleisbild.js)             | Netze und Wege    | nein      |
| 04  | [Wanderwegweiser](formen/wegweiser.js)       | Netze und Wege    | nein      |
| 05  | [DNA-Chromatogramm](formen/chromatogramm.js) | Leben             | ja        |
| 06  | [Doppelhelix](formen/doppelhelix.js)         | Leben             | ja        |
| 07  | [Jahresringe](formen/jahresringe.js)         | Leben             | ja        |
| 08  | [EKG-Streifen](formen/ekg.js)                | Leben             | ja        |
| 09  | [Isobaren und Fronten](formen/isobaren.js)   | Messen und Physik | ja        |
| 10  | [Feynman-Diagramm](formen/feynman.js)        | Messen und Physik | nein      |
| 11  | [Lissajous-Figur](formen/oszilloskop.js)     | Messen und Physik | ja        |
| 12  | [Kammlinien](formen/kammlinien.js)           | Messen und Physik | ja        |
| 13  | [Sternkarte](formen/sternkarte.js)           | Messen und Physik | ja        |
| 14  | [Flussband](formen/flussband.js)             | Zahlen zeigen     | nein      |
| 15  | [Polardiagramm](formen/nightingale.js)       | Zahlen zeigen     | ja        |
| 16  | [Isotype](formen/isotype.js)                 | Zahlen zeigen     | nein      |
| 17  | [Lochkarte](formen/lochkarte.js)             | Muster und Code   | nein      |
| 18  | [Truchet-Kacheln](formen/truchet.js)         | Muster und Code   | ja        |

## Neue Form hinzufügen

1. `formen/<slug>.js` mit `meta` und `draw()` anlegen. Farben fest im SVG, damit die Datei allein
   funktioniert. IDs innerhalb des SVG mit `fa-<slug>-` beginnen, weil alle Tafeln in einem
   Dokument stehen.
2. In `atlas.js` importieren und einer Gruppe zuordnen.
3. Im Katalog einen Eintrag ergänzen.
