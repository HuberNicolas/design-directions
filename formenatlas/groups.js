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
  ["Kunst", [destijl, opart, achtstern, truchet, kreuzstich]],
  ["Politik", [parlament, spinne, kantonskarte, westminster]],
  ["Geschichte", [portolan, histomap, quipu, lochkarte, neumen, morsestreifen, ean13]],
  ["Länder", [wegweiser, tartan, signalflaggen, azulejo]],
  ["Zahlen zeigen", [flussband, nightingale, isotype, kammlinien, waermestreifen, pyramide]],
];
