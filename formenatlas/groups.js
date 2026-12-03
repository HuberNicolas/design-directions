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

export const GROUPS = [
  ["Netze und Wege", [metrolinien, taktknoten, gleisbild]],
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
    ],
  ],
  ["Natur", [jahresringe, phyllotaxis, schneeflocke, blitz, isobaren, sternkarte]],
  ["Kunst", [destijl, opart, achtstern, truchet]],
  ["Politik", [parlament, spinne, kantonskarte]],
  ["Geschichte", [portolan, histomap, quipu, lochkarte]],
  ["Länder", [wegweiser, tartan, signalflaggen, azulejo]],
  ["Zahlen zeigen", [flussband, nightingale, isotype, kammlinien]],
];
