---
name: Höhenkurven
target: reusable (data maps, projections, data stories)
mode: read
description: Density plots drawn as a Swiss hiking map. Clusters are summits, missing data is a lake, outliers are huts, the route between clusters is a marked trail.
colors:
  paper: "#fbfbf9"
  paper-edge: "#dfe2df"
  ink: "#22201b"
  ink-dim: "#5b564b"
  contour: "#b07a43"
  contour-index: "#8a5a2b"
  water: "#235d91"
  water-fill: "#cfe3f1"
  trail: "#d1352b"
  forest: "#dfe8cf"
typography:
  title:
    fontFamily: "'Source Sans 3', sans-serif"
    fontSize: "clamp(30px, 3.6vw, 48px)"
    fontWeight: 800
    letterSpacing: "-0.01em"
  summit:
    fontFamily: "'Source Sans 3', sans-serif"
    fontSize: "15px"
    fontWeight: 700
  water-name:
    fontFamily: "'Source Sans 3', sans-serif"
    fontStyle: italic
    fontSize: "16px"
    color: "{colors.water}"
  contour-label:
    fontFamily: "'Source Sans 3', sans-serif"
    fontSize: "10px"
    color: "{colors.contour-index}"
  body:
    fontFamily: "'Source Sans 3', sans-serif"
    fontSize: "18px"
    lineHeight: 1.55
rounded:
  none: "0"
components:
  map-sheet:
    border: "1px ink neatline, coordinate ticks every 100px"
  contour:
    stroke: "{colors.contour} 0.9px, every 5th {colors.contour-index} 1.8px"
  trail:
    stroke: "white 5px casing, red 2.5px dashed"
  legend:
    layout: "map margin column"
---

# Design System: Höhenkurven

## Overview

**Creative North Star: "Blatt 842"**

A printed map sheet. The neatline, coordinate ticks, a title block and a margin legend frame a
landscape that is actually a density estimate. Everything follows national-map conventions: brown
contours, a thicker index contour every fifth line with its value, water in blue with italic names,
summits in bold upright type, marked trails in red on a white casing.

## Colors

Paper ground and ink; brown only for contours, blue only for water (missing data), red only for
the trail. Black and white printing must still work: line weight and type style carry the meaning,
colour confirms it.

## Typography

Source Sans 3 throughout, by cartographic convention: upright bold for summits (clusters), italic
for water, small brown numerals on index contours, regular for prose.

## Layout

Two columns: the sheet (3fr) and the margin (1fr: title block, legend, scale, sheet number). Below
900px the margin moves under the sheet.

## Components

- **Sheet**: SVG with neatline and ticks; contours computed from the data.
- **Summit**: triangle marker, cluster name and point count.
- **Lake**: region with no data, blue fill, italic name.
- **Hut**: small black square for an outlier.
- **Trail**: route between summits.
- **Legend**: each symbol drawn exactly as on the map, with a plain-language meaning.

## Motion

Contours draw in once from the summits outward (stroke-dashoffset). Reduced motion: drawn.

## Do's and Don'ts

**Do** state that height is density. **Do** name things from the data.
**Don't** use hillshade gradients or 3D. **Don't** use swisstopo symbols or typefaces verbatim.

## Ground (December 2026)

White map paper on a grey map table: Swiss national maps are printed on white, so the contours carry the brown, not the paper. The sheet number now sits under the title, as in a map's title block, not as a label above it.
