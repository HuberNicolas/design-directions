---
name: Herbarium
target: free study (collections, data catalogues)
mode: read
description: Collection items as herbarium sheets. The specimen is mounted with paper strips, the label in the corner answers what, where, when, leg. and det., re-checks are dated slips.
colors:
  cabinet: "#e7e1d2"
  sheet: "#fbf8ef"
  ink: "#2b2a26"
  ink-dim: "#6b6455"
  specimen: "#5f7f4a"
  specimen-light: "#a9bf8f"
  tape: "#efe3c2"
  stamp: "#5b3f8c"
typography:
  label:
    fontFamily: "'Crimson Pro', serif"
    fontSize: "17px"
  binomial:
    fontFamily: "'Source Sans 3', sans-serif"
    fontStyle: italic
    fontSize: "22px"
    fontWeight: 600
  accession:
    fontFamily: "'Geist Mono', monospace"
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

**North Star: "Sheet 0417."** A grey cabinet holds sheets. One sheet is open: a tall cream page,
the specimen (histograms of the columns) mounted with flat paper strips, the label in the bottom
right corner with ruled fields, determination slips stacked above it, a violet accession stamp and
a barcode. A drawer list on the left shows the neighbouring sheets.

## Rules

- The sheet keeps the herbarium ratio and layout: specimen top and centre, label bottom right.
- Label fields in the classic order: family (domain), species (dataset), locality (source),
  date, leg. (owner), det. (steward). Real names always next to the Latin joke.
- Determination slips are append-only, newest on top.
- One stamp colour (violet), one specimen colour (green). No textures.
