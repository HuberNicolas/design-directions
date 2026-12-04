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

Die Seite `index.html` zeigt alle Formen als Tafeln eines Tafelwerks: weisses Kunstdruckpapier, jede Figur in einem Plattenrand, gesetzt in Source Serif 4. Farbe gehört den Tafeln, die Seite selbst ist nur Tinte. Sie zeigt alle Formen mit Knöpfen zum Neu-Würfeln
und zum Herunterladen als SVG. Lokal starten mit `npm run dev` im Repo und
`http://localhost:4321/formenatlas/` öffnen.

Die SVGs verwenden die Schriften aus `../assets/fonts.css` (Inter Tight, Source Sans 3, Geist Mono,
Crimson Pro, Libre Caslon Text, Caveat) mit Systemschriften als Ersatz. Wer ein SVG ausserhalb dieser Seite verwendet, bindet
die Schriften selbst ein oder wandelt den Text in Pfade um.

Herkunft, Grammatik, Einsatzideen und Vorsicht je Form stehen im Katalog: als Seite `katalog.html` (im Browser) und als Quelle `KATALOG.md`. Nach Änderungen an `KATALOG.md` die Seite mit `npm run build:katalog` neu erzeugen.

## Formen

| Nr. | Form                                                  | Gruppe         | Generativ |
| --- | ----------------------------------------------------- | -------------- | --------- |
| 01  | [Metrolinien](formen/metrolinien.js)                  | Netze und Wege | nein      |
| 02  | [Taktknoten](formen/taktknoten.js)                    | Netze und Wege | nein      |
| 03  | [Gleisbild](formen/gleisbild.js)                      | Netze und Wege | nein      |
| 04  | [Etappenprofil](formen/etappenprofil.js)              | Netze und Wege | ja        |
| 05  | [DNA-Chromatogramm](formen/chromatogramm.js)          | Wissenschaft   | ja        |
| 06  | [Doppelhelix](formen/doppelhelix.js)                  | Wissenschaft   | ja        |
| 07  | [EKG-Streifen](formen/ekg.js)                         | Wissenschaft   | ja        |
| 08  | [Feynman-Diagramm](formen/feynman.js)                 | Wissenschaft   | nein      |
| 09  | [Lissajous-Figur](formen/oszilloskop.js)              | Wissenschaft   | ja        |
| 10  | [Spektrallinien](formen/spektrallinien.js)            | Wissenschaft   | nein      |
| 11  | [Periodensystem](formen/periodensystem.js)            | Wissenschaft   | nein      |
| 12  | [Blasenkammer](formen/blasenkammer.js)                | Wissenschaft   | ja        |
| 13  | [Hertzsprung-Russell-Diagramm](formen/hertzsprung.js) | Wissenschaft   | ja        |
| 14  | [Seismogramm](formen/seismogramm.js)                  | Wissenschaft   | ja        |
| 15  | [Jahresringe](formen/jahresringe.js)                  | Natur          | ja        |
| 16  | [Phyllotaxis](formen/phyllotaxis.js)                  | Natur          | ja        |
| 17  | [Schneekristall](formen/schneeflocke.js)              | Natur          | ja        |
| 18  | [Blitz](formen/blitz.js)                              | Natur          | ja        |
| 19  | [Isobaren und Fronten](formen/isobaren.js)            | Natur          | ja        |
| 20  | [Sternkarte](formen/sternkarte.js)                    | Natur          | ja        |
| 21  | [Gezeitenkurve](formen/gezeiten.js)                   | Natur          | ja        |
| 22  | [Giraffenfell](formen/giraffe.js)                     | Natur          | ja        |
| 23  | [De Stijl](formen/destijl.js)                         | Kunst          | ja        |
| 24  | [Op-Art](formen/opart.js)                             | Kunst          | ja        |
| 25  | [Achtstern](formen/achtstern.js)                      | Kunst          | ja        |
| 26  | [Truchet-Kacheln](formen/truchet.js)                  | Kunst          | ja        |
| 27  | [Kreuzstich](formen/kreuzstich.js)                    | Kunst          | ja        |
| 28  | [Parlamentshalbrund](formen/parlament.js)             | Politik        | ja        |
| 29  | [Politspinne](formen/spinne.js)                       | Politik        | ja        |
| 30  | [Abstimmungskarte](formen/kantonskarte.js)            | Politik        | ja        |
| 31  | [Westminster-Bänke](formen/westminster.js)            | Politik        | ja        |
| 32  | [Portolankarte](formen/portolan.js)                   | Geschichte     | ja        |
| 33  | [Histomap](formen/histomap.js)                        | Geschichte     | ja        |
| 34  | [Quipu](formen/quipu.js)                              | Geschichte     | ja        |
| 35  | [Lochkarte](formen/lochkarte.js)                      | Geschichte     | nein      |
| 36  | [Neumen auf vier Linien](formen/neumen.js)            | Geschichte     | ja        |
| 37  | [Morsestreifen](formen/morsestreifen.js)              | Geschichte     | ja        |
| 38  | [Strichcode EAN-13](formen/ean13.js)                  | Geschichte     | ja        |
| 39  | [Wanderwegweiser](formen/wegweiser.js)                | Länder         | nein      |
| 40  | [Tartan](formen/tartan.js)                            | Länder         | ja        |
| 41  | [Signalflaggen](formen/signalflaggen.js)              | Länder         | ja        |
| 42  | [Azulejo](formen/azulejo.js)                          | Länder         | ja        |
| 43  | [Flussband](formen/flussband.js)                      | Zahlen zeigen  | nein      |
| 44  | [Polardiagramm](formen/nightingale.js)                | Zahlen zeigen  | ja        |
| 45  | [Isotype](formen/isotype.js)                          | Zahlen zeigen  | nein      |
| 46  | [Kammlinien](formen/kammlinien.js)                    | Zahlen zeigen  | ja        |
| 47  | [Wärmestreifen](formen/waermestreifen.js)             | Zahlen zeigen  | ja        |
| 48  | [Bevölkerungspyramide](formen/pyramide.js)            | Zahlen zeigen  | ja        |

## Neue Form hinzufügen

1. `formen/<slug>.js` mit `meta` und `draw()` anlegen. Farben fest im SVG, damit die Datei allein
   funktioniert. IDs innerhalb des SVG mit `fa-<slug>-` beginnen, weil alle Tafeln in einem
   Dokument stehen.
2. In `groups.js` importieren und einer Gruppe zuordnen.
3. In `KATALOG.md` einen Eintrag an derselben Stelle ergänzen und `npm run build:katalog` ausführen.
