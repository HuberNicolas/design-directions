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
  Lochkarte 400 × 190). Generative Formen sind mit `seed` reproduzierbar. Lochkarte und QR-Code
  nehmen auch `draw({ text })`.
- `meta` enthält `title`, `origin`, drei `rules` (die Grammatik der Form), `seeded` und, wo nötig,
  `note` mit dem Hinweis, was erfunden ist.
- `rng.js` ist ein kleiner deterministischer Zufallsgenerator (mulberry32), `kontur.js` zieht Höhenlinien
  durch ein berechnetes Feld (Marching Squares). Beide sind Hilfsmodule, keine Formen.

Die Seite `index.html` zeigt alle Formen als Tafeln eines Tafelwerks: weisses Kunstdruckpapier, jede Figur in einem Plattenrand, gesetzt in Source Serif 4. Farbe gehört den Tafeln, die Seite selbst ist nur Tinte. Sie zeigt alle Formen mit Knöpfen zum Neu-Würfeln
und zum Herunterladen als SVG. Lokal starten mit `npm run dev` im Repo und
`http://localhost:4321/formenatlas/` öffnen.

Die SVGs verwenden die Schriften aus `../assets/fonts.css` (Inter Tight, Source Sans 3, Geist Mono,
Crimson Pro, Libre Caslon Text, Caveat) mit Systemschriften als Ersatz. Wer ein SVG ausserhalb dieser Seite verwendet, bindet
die Schriften selbst ein oder wandelt den Text in Pfade um.

Herkunft, Grammatik, Einsatzideen und Vorsicht je Form stehen im Katalog: als Seite `katalog.html` (im Browser) und als Quelle `KATALOG.md`. Nach Änderungen an `KATALOG.md` die Seite mit `npm run build:katalog` neu erzeugen.

## Formen

| Nr. | Form                                                      | Gruppe            | Generativ |
| --- | --------------------------------------------------------- | ----------------- | --------- |
| 01  | [Metrolinien](formen/metrolinien.js)                      | Netze und Wege    | nein      |
| 02  | [Taktknoten](formen/taktknoten.js)                        | Netze und Wege    | nein      |
| 03  | [Gleisbild](formen/gleisbild.js)                          | Netze und Wege    | nein      |
| 04  | [Etappenprofil](formen/etappenprofil.js)                  | Netze und Wege    | ja        |
| 05  | [DNA-Chromatogramm](formen/chromatogramm.js)              | Wissenschaft      | ja        |
| 06  | [Doppelhelix](formen/doppelhelix.js)                      | Wissenschaft      | ja        |
| 07  | [EKG-Streifen](formen/ekg.js)                             | Wissenschaft      | ja        |
| 08  | [Feynman-Diagramm](formen/feynman.js)                     | Wissenschaft      | nein      |
| 09  | [Lissajous-Figur](formen/oszilloskop.js)                  | Wissenschaft      | ja        |
| 10  | [Spektrallinien](formen/spektrallinien.js)                | Wissenschaft      | nein      |
| 11  | [Periodensystem](formen/periodensystem.js)                | Wissenschaft      | nein      |
| 12  | [Blasenkammer](formen/blasenkammer.js)                    | Wissenschaft      | ja        |
| 13  | [Hertzsprung-Russell-Diagramm](formen/hertzsprung.js)     | Wissenschaft      | ja        |
| 14  | [Seismogramm](formen/seismogramm.js)                      | Wissenschaft      | ja        |
| 15  | [Jahresringe](formen/jahresringe.js)                      | Natur             | ja        |
| 16  | [Phyllotaxis](formen/phyllotaxis.js)                      | Natur             | ja        |
| 17  | [Schneekristall](formen/schneeflocke.js)                  | Natur             | ja        |
| 18  | [Blitz](formen/blitz.js)                                  | Natur             | ja        |
| 19  | [Isobaren und Fronten](formen/isobaren.js)                | Natur             | ja        |
| 20  | [Sternkarte](formen/sternkarte.js)                        | Natur             | ja        |
| 21  | [Gezeitenkurve](formen/gezeiten.js)                       | Natur             | ja        |
| 22  | [Giraffenfell](formen/giraffe.js)                         | Natur             | ja        |
| 23  | [De Stijl](formen/destijl.js)                             | Kunst             | ja        |
| 24  | [Op-Art](formen/opart.js)                                 | Kunst             | ja        |
| 25  | [Achtstern](formen/achtstern.js)                          | Kunst             | ja        |
| 26  | [Truchet-Kacheln](formen/truchet.js)                      | Kunst             | ja        |
| 27  | [Kreuzstich](formen/kreuzstich.js)                        | Kunst             | ja        |
| 28  | [Bauhaus-Grundformen](formen/bauhaus.js)                  | Kunst             | ja        |
| 29  | [Konstruktivismus](formen/konstruktivismus.js)            | Kunst             | ja        |
| 30  | [Hommage an das Quadrat](formen/albers.js)                | Kunst             | ja        |
| 31  | [Penrose-Parkett](formen/penrose.js)                      | Kunst             | ja        |
| 32  | [Parlamentshalbrund](formen/parlament.js)                 | Politik           | ja        |
| 33  | [Politspinne](formen/spinne.js)                           | Politik           | ja        |
| 34  | [Abstimmungskarte](formen/kantonskarte.js)                | Politik           | ja        |
| 35  | [Westminster-Bänke](formen/westminster.js)                | Politik           | ja        |
| 36  | [Portolankarte](formen/portolan.js)                       | Geschichte        | ja        |
| 37  | [Histomap](formen/histomap.js)                            | Geschichte        | ja        |
| 38  | [Quipu](formen/quipu.js)                                  | Geschichte        | ja        |
| 39  | [Lochkarte](formen/lochkarte.js)                          | Geschichte        | nein      |
| 40  | [Neumen auf vier Linien](formen/neumen.js)                | Geschichte        | ja        |
| 41  | [Morsestreifen](formen/morsestreifen.js)                  | Geschichte        | ja        |
| 42  | [Strichcode EAN-13](formen/ean13.js)                      | Geschichte        | ja        |
| 43  | [Wanderwegweiser](formen/wegweiser.js)                    | Länder            | nein      |
| 44  | [Tartan](formen/tartan.js)                                | Länder            | ja        |
| 45  | [Signalflaggen](formen/signalflaggen.js)                  | Länder            | ja        |
| 46  | [Azulejo](formen/azulejo.js)                              | Länder            | ja        |
| 47  | [Seigaiha](formen/seigaiha.js)                            | Länder            | ja        |
| 48  | [Scherenschnitt](formen/scherenschnitt.js)                | Länder            | ja        |
| 49  | [Nordisches Kreuz](formen/nordkreuz.js)                   | Länder            | ja        |
| 50  | [Wappen](formen/wappen.js)                                | Länder            | ja        |
| 51  | [Kente](formen/kente.js)                                  | Länder            | ja        |
| 52  | [Satzspiegel](formen/satzspiegel.js)                      | Bücher und Druck  | nein      |
| 53  | [Marmorpapier](formen/marmorpapier.js)                    | Bücher und Druck  | ja        |
| 54  | [Buchrücken](formen/buecherregal.js)                      | Bücher und Druck  | ja        |
| 55  | [Halbtonraster](formen/halbton.js)                        | Bücher und Druck  | ja        |
| 56  | [Katalogkarte](formen/katalogkarte.js)                    | Bücher und Druck  | ja        |
| 57  | [QR-Code](formen/qrcode.js)                               | Technik           | ja        |
| 58  | [Leiterplatte](formen/leiterplatte.js)                    | Technik           | ja        |
| 59  | [Wafer-Karte](formen/wafer.js)                            | Technik           | ja        |
| 60  | [Zeitdiagramm](formen/zeitdiagramm.js)                    | Technik           | ja        |
| 61  | [Schaltplan](formen/schaltplan.js)                        | Technik           | nein      |
| 62  | [Testbild](formen/testbild.js)                            | Technik           | nein      |
| 63  | [Lorenz-Attraktor](formen/lorenz.js)                      | Mathematik        | ja        |
| 64  | [Mandelbrot-Menge](formen/mandelbrot.js)                  | Mathematik        | ja        |
| 65  | [Byrnes Euklid](formen/byrne.js)                          | Mathematik        | ja        |
| 66  | [Hutkachel](formen/hutkachel.js)                          | Mathematik        | ja        |
| 67  | [Sierpinski-Dreieck](formen/sierpinski.js)                | Mathematik        | nein      |
| 68  | [Hilbert-Kurve](formen/hilbert.js)                        | Mathematik        | ja        |
| 69  | [Ulam-Spirale](formen/ulam.js)                            | Mathematik        | ja        |
| 70  | [Feigenbaum-Diagramm](formen/feigenbaum.js)               | Mathematik        | nein      |
| 71  | [Galtonbrett](formen/galton.js)                           | Mathematik        | ja        |
| 72  | [Voronoi-Diagramm](formen/voronoi.js)                     | Mathematik        | ja        |
| 73  | [Chladni-Figur](formen/chladni.js)                        | Physik und Chemie | ja        |
| 74  | [Bohrsches Atommodell](formen/bohr.js)                    | Physik und Chemie | ja        |
| 75  | [Feldlinien](formen/feldlinien.js)                        | Physik und Chemie | ja        |
| 76  | [Doppelspalt](formen/doppelspalt.js)                      | Physik und Chemie | ja        |
| 77  | [Raumzeit-Trichter](formen/raumzeit.js)                   | Physik und Chemie | ja        |
| 78  | [Orbitale](formen/orbitale.js)                            | Physik und Chemie | nein      |
| 79  | [Minkowski-Diagramm](formen/minkowski.js)                 | Physik und Chemie | ja        |
| 80  | [Keplerbahn](formen/kepler.js)                            | Physik und Chemie | ja        |
| 81  | [Schatten eines Schwarzen Lochs](formen/schwarzesloch.js) | Physik und Chemie | ja        |
| 82  | [Benzolring](formen/benzol.js)                            | Physik und Chemie | nein      |
| 83  | [Flussband](formen/flussband.js)                          | Zahlen zeigen     | nein      |
| 84  | [Polardiagramm](formen/nightingale.js)                    | Zahlen zeigen     | ja        |
| 85  | [Isotype](formen/isotype.js)                              | Zahlen zeigen     | nein      |
| 86  | [Kammlinien](formen/kammlinien.js)                        | Zahlen zeigen     | ja        |
| 87  | [Wärmestreifen](formen/waermestreifen.js)                 | Zahlen zeigen     | ja        |
| 88  | [Bevölkerungspyramide](formen/pyramide.js)                | Zahlen zeigen     | ja        |

## Neue Form hinzufügen

1. `formen/<slug>.js` mit `meta` und `draw()` anlegen. Farben fest im SVG, damit die Datei allein
   funktioniert. IDs innerhalb des SVG mit `fa-<slug>-` beginnen, weil alle Tafeln in einem
   Dokument stehen.
2. In `groups.js` importieren und einer Gruppe zuordnen.
3. In `KATALOG.md` einen Eintrag an derselben Stelle ergänzen und `npm run build:katalog` ausführen.
