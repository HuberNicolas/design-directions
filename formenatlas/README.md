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

Herkunft, Grammatik, Einsatzideen und Vorsicht je Form stehen im Katalog: als Seite `katalog.html` (im Browser) und als Quelle `KATALOG.md`. Nach Änderungen an `KATALOG.md` die Seite mit `npm run build:katalog` neu erzeugen.

## Formen

| Nr. | Form                                         | Gruppe         | Generativ |
| --- | -------------------------------------------- | -------------- | --------- |
| 01  | [Metrolinien](formen/metrolinien.js)         | Netze und Wege | nein      |
| 02  | [Taktknoten](formen/taktknoten.js)           | Netze und Wege | nein      |
| 03  | [Gleisbild](formen/gleisbild.js)             | Netze und Wege | nein      |
| 04  | [DNA-Chromatogramm](formen/chromatogramm.js) | Wissenschaft   | ja        |
| 05  | [Doppelhelix](formen/doppelhelix.js)         | Wissenschaft   | ja        |
| 06  | [EKG-Streifen](formen/ekg.js)                | Wissenschaft   | ja        |
| 07  | [Feynman-Diagramm](formen/feynman.js)        | Wissenschaft   | nein      |
| 08  | [Lissajous-Figur](formen/oszilloskop.js)     | Wissenschaft   | ja        |
| 09  | [Spektrallinien](formen/spektrallinien.js)   | Wissenschaft   | nein      |
| 10  | [Periodensystem](formen/periodensystem.js)   | Wissenschaft   | nein      |
| 11  | [Blasenkammer](formen/blasenkammer.js)       | Wissenschaft   | ja        |
| 12  | [Jahresringe](formen/jahresringe.js)         | Natur          | ja        |
| 13  | [Phyllotaxis](formen/phyllotaxis.js)         | Natur          | ja        |
| 14  | [Schneekristall](formen/schneeflocke.js)     | Natur          | ja        |
| 15  | [Blitz](formen/blitz.js)                     | Natur          | ja        |
| 16  | [Isobaren und Fronten](formen/isobaren.js)   | Natur          | ja        |
| 17  | [Sternkarte](formen/sternkarte.js)           | Natur          | ja        |
| 18  | [De Stijl](formen/destijl.js)                | Kunst          | ja        |
| 19  | [Op-Art](formen/opart.js)                    | Kunst          | ja        |
| 20  | [Achtstern](formen/achtstern.js)             | Kunst          | ja        |
| 21  | [Truchet-Kacheln](formen/truchet.js)         | Kunst          | ja        |
| 22  | [Parlamentshalbrund](formen/parlament.js)    | Politik        | ja        |
| 23  | [Politspinne](formen/spinne.js)              | Politik        | ja        |
| 24  | [Abstimmungskarte](formen/kantonskarte.js)   | Politik        | ja        |
| 25  | [Portolankarte](formen/portolan.js)          | Geschichte     | ja        |
| 26  | [Histomap](formen/histomap.js)               | Geschichte     | ja        |
| 27  | [Quipu](formen/quipu.js)                     | Geschichte     | ja        |
| 28  | [Lochkarte](formen/lochkarte.js)             | Geschichte     | nein      |
| 29  | [Wanderwegweiser](formen/wegweiser.js)       | Länder         | nein      |
| 30  | [Tartan](formen/tartan.js)                   | Länder         | ja        |
| 31  | [Signalflaggen](formen/signalflaggen.js)     | Länder         | ja        |
| 32  | [Azulejo](formen/azulejo.js)                 | Länder         | ja        |
| 33  | [Flussband](formen/flussband.js)             | Zahlen zeigen  | nein      |
| 34  | [Polardiagramm](formen/nightingale.js)       | Zahlen zeigen  | ja        |
| 35  | [Isotype](formen/isotype.js)                 | Zahlen zeigen  | nein      |
| 36  | [Kammlinien](formen/kammlinien.js)           | Zahlen zeigen  | ja        |

## Neue Form hinzufügen

1. `formen/<slug>.js` mit `meta` und `draw()` anlegen. Farben fest im SVG, damit die Datei allein
   funktioniert. IDs innerhalb des SVG mit `fa-<slug>-` beginnen, weil alle Tafeln in einem
   Dokument stehen.
2. In `groups.js` importieren und einer Gruppe zuordnen.
3. In `KATALOG.md` einen Eintrag an derselben Stelle ergänzen und `npm run build:katalog` ausführen.
