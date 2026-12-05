// The atlas order: every form module, grouped. Used by the atlas page and the catalogue build.
import * as metrolinien from "./formen/metrolinien.js";
import * as taktknoten from "./formen/taktknoten.js";
import * as gleisbild from "./formen/gleisbild.js";
import * as chromatogramm from "./formen/chromatogramm.js";
import * as doppelhelix from "./formen/doppelhelix.js";
import * as ekg from "./formen/ekg.js";
import * as feynman from "./formen/feynman.js";
import * as oszilloskop from "./formen/oszilloskop.js";
import * as spektrallinien from "./formen/spektrallinien.js";
import * as periodensystem from "./formen/periodensystem.js";
import * as blasenkammer from "./formen/blasenkammer.js";
import * as jahresringe from "./formen/jahresringe.js";
import * as phyllotaxis from "./formen/phyllotaxis.js";
import * as schneeflocke from "./formen/schneeflocke.js";
import * as blitz from "./formen/blitz.js";
import * as isobaren from "./formen/isobaren.js";
import * as sternkarte from "./formen/sternkarte.js";
import * as destijl from "./formen/destijl.js";
import * as opart from "./formen/opart.js";
import * as achtstern from "./formen/achtstern.js";
import * as truchet from "./formen/truchet.js";
import * as parlament from "./formen/parlament.js";
import * as spinne from "./formen/spinne.js";
import * as kantonskarte from "./formen/kantonskarte.js";
import * as portolan from "./formen/portolan.js";
import * as histomap from "./formen/histomap.js";
import * as quipu from "./formen/quipu.js";
import * as lochkarte from "./formen/lochkarte.js";
import * as wegweiser from "./formen/wegweiser.js";
import * as tartan from "./formen/tartan.js";
import * as signalflaggen from "./formen/signalflaggen.js";
import * as azulejo from "./formen/azulejo.js";
import * as flussband from "./formen/flussband.js";
import * as nightingale from "./formen/nightingale.js";
import * as isotype from "./formen/isotype.js";
import * as kammlinien from "./formen/kammlinien.js";
import * as etappenprofil from "./formen/etappenprofil.js";
import * as hertzsprung from "./formen/hertzsprung.js";
import * as seismogramm from "./formen/seismogramm.js";
import * as gezeiten from "./formen/gezeiten.js";
import * as giraffe from "./formen/giraffe.js";
import * as kreuzstich from "./formen/kreuzstich.js";
import * as westminster from "./formen/westminster.js";
import * as neumen from "./formen/neumen.js";
import * as morsestreifen from "./formen/morsestreifen.js";
import * as ean13 from "./formen/ean13.js";
import * as waermestreifen from "./formen/waermestreifen.js";
import * as pyramide from "./formen/pyramide.js";
import * as bauhaus from "./formen/bauhaus.js";
import * as konstruktivismus from "./formen/konstruktivismus.js";
import * as albers from "./formen/albers.js";
import * as penrose from "./formen/penrose.js";
import * as seigaiha from "./formen/seigaiha.js";
import * as scherenschnitt from "./formen/scherenschnitt.js";
import * as nordkreuz from "./formen/nordkreuz.js";
import * as wappen from "./formen/wappen.js";
import * as kente from "./formen/kente.js";
import * as satzspiegel from "./formen/satzspiegel.js";
import * as marmorpapier from "./formen/marmorpapier.js";
import * as buecherregal from "./formen/buecherregal.js";
import * as halbton from "./formen/halbton.js";
import * as katalogkarte from "./formen/katalogkarte.js";
import * as qrcode from "./formen/qrcode.js";
import * as leiterplatte from "./formen/leiterplatte.js";
import * as wafer from "./formen/wafer.js";
import * as zeitdiagramm from "./formen/zeitdiagramm.js";
import * as schaltplan from "./formen/schaltplan.js";
import * as testbild from "./formen/testbild.js";
import * as lorenz from "./formen/lorenz.js";
import * as mandelbrot from "./formen/mandelbrot.js";
import * as byrne from "./formen/byrne.js";
import * as hutkachel from "./formen/hutkachel.js";
import * as sierpinski from "./formen/sierpinski.js";
import * as hilbert from "./formen/hilbert.js";
import * as ulam from "./formen/ulam.js";
import * as feigenbaum from "./formen/feigenbaum.js";
import * as galton from "./formen/galton.js";
import * as voronoi from "./formen/voronoi.js";
import * as chladni from "./formen/chladni.js";
import * as bohr from "./formen/bohr.js";
import * as feldlinien from "./formen/feldlinien.js";
import * as doppelspalt from "./formen/doppelspalt.js";
import * as raumzeit from "./formen/raumzeit.js";
import * as orbitale from "./formen/orbitale.js";
import * as minkowski from "./formen/minkowski.js";
import * as kepler from "./formen/kepler.js";
import * as schwarzesloch from "./formen/schwarzesloch.js";
import * as benzol from "./formen/benzol.js";

export const GROUPS = [
  ["Netze und Wege", [metrolinien, taktknoten, gleisbild, etappenprofil]],
  [
    "Wissenschaft",
    [
      chromatogramm,
      doppelhelix,
      ekg,
      feynman,
      oszilloskop,
      spektrallinien,
      periodensystem,
      blasenkammer,
      hertzsprung,
      seismogramm,
    ],
  ],
  [
    "Natur",
    [jahresringe, phyllotaxis, schneeflocke, blitz, isobaren, sternkarte, gezeiten, giraffe],
  ],
  [
    "Kunst",
    [destijl, opart, achtstern, truchet, kreuzstich, bauhaus, konstruktivismus, albers, penrose],
  ],
  ["Politik", [parlament, spinne, kantonskarte, westminster]],
  ["Geschichte", [portolan, histomap, quipu, lochkarte, neumen, morsestreifen, ean13]],
  [
    "Länder",
    [wegweiser, tartan, signalflaggen, azulejo, seigaiha, scherenschnitt, nordkreuz, wappen, kente],
  ],
  ["Bücher und Druck", [satzspiegel, marmorpapier, buecherregal, halbton, katalogkarte]],
  ["Technik", [qrcode, leiterplatte, wafer, zeitdiagramm, schaltplan, testbild]],
  [
    "Mathematik",
    [lorenz, mandelbrot, byrne, hutkachel, sierpinski, hilbert, ulam, feigenbaum, galton, voronoi],
  ],
  [
    "Physik und Chemie",
    [
      chladni,
      bohr,
      feldlinien,
      doppelspalt,
      raumzeit,
      orbitale,
      minkowski,
      kepler,
      schwarzesloch,
      benzol,
    ],
  ],
  ["Zahlen zeigen", [flussband, nightingale, isotype, kammlinien, waermestreifen, pyramide]],
];
