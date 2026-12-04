---
name: Herbarium
target: free study (collections, data catalogues)
mode: read
description: Collection items as herbarium sheets. The specimen is mounted with paper strips, the label in the corner answers what, where, when, leg. and det., re-checks are dated slips.
colors:
  cabinet: "#c4ccc1"
  sheet: "#fbf8ef"
  ink: "#2b2a26"
  ink-dim: "#575144"
  specimen: "#5f7f4a"
  specimen-light: "#a9bf8f"
  tape: "#efe3c2"
  stamp: "#5b3f8c"
typography:
  label:
    fontFamily: "'Old Standard TT', serif"
    fontSize: "17px"
  binomial:
    fontFamily: "'Old Standard TT', serif"
    fontStyle: italic
    fontSize: "22px"
    fontWeight: 400
  accession:
    fontFamily: "'Cutive Mono', monospace"
    fontSize: "12px"
rounded:
  none: "0"
components:
  sheet:
    ratio: "29:42, like a herbarium sheet"
  mount-strip:
    shape: "flat rectangle, tape colour, slight rotation"
  label:
    position: "bottom right, ruled fields"
  det-slip:
    shape: "small ruled paper above the label, dated"
  stamp:
    colour: "{colors.stamp}"
---

# Design System: Herbarium

## Overview

**North Star: "Sheet 0417."** A grey-green steel cabinet holds sheets. One sheet is open: a tall cream page,
the specimen (histograms of the columns) mounted with flat paper strips, the label in the bottom
right corner with ruled fields, determination slips stacked above it, a violet accession stamp and
a barcode. A drawer list on the left shows the neighbouring sheets.

## Rules

- The sheet keeps the herbarium ratio and layout: specimen top and centre, label bottom right.
- Label fields in the classic order: family (domain), species (dataset), locality (source),
  date, leg. (owner), det. (steward). Real names always next to the Latin joke.
- Determination slips are append-only, newest on top.
- One stamp colour (violet), one specimen colour (green). No textures.

## Type choice (December 2026)

Old Standard TT for labels and binomials: the modern-style roman of 19th-century scientific books, the age of the herbarium sheet. Binomials in its italic, by botanical convention. Cutive Mono only for accession numbers, as if typed onto the label.

## Ground (December 2026)

The cabinet is grey-green painted steel, as herbarium cabinets are. Only the sheet keeps its aged cream, because old mounting paper really is that colour.
