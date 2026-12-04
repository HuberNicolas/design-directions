---
name: Wellenbericht
target: free study (surf forecast)
mode: operate
description: A surf forecast where every slot is drawn as a real wave. Height is height, period is wavelength, spray leans with the wind.
colors:
  foam: "#f1f5f4"
  sand: "#eadfc6"
  deep: "#0d3b4a"
  sea: "#1f6f84"
  shallow: "#7fbcc4"
  ink: "#10252c"
  ink-dim: "#4a6066"
  good: "#1d8a6e"
  fair: "#c99712"
  poor: "#c4553b"
typography:
  verdict:
    fontFamily: "'Sofia Sans Extra Condensed', sans-serif"
    fontSize: "clamp(52px, 9vw, 128px)"
    fontWeight: 800
    textTransform: uppercase
  ui:
    fontFamily: "'Sofia Sans', sans-serif"
    fontSize: "16px"
  numbers:
    fontFamily: "'Sofia Sans', sans-serif"
    fontFeature: "'tnum'"
rounded:
  none: "0"
---

# Design System: Wellenbericht

## Overview

**North Star: "Read the Sea from the Beach."** Light foam ground for bright sunlight, deep sea
blue for the water drawings, three condition colours (good, fair, poor) always paired with a word.
The first viewport is the verdict, one condensed line, and the reason in a sentence. Below it, the
horizon: the whole week as one continuous sea, 21 drawn waves on one shared height scale, the days
standing in the sand underneath and the best session marked on its wave. The same numbers follow
as a tide table.

## Rules

- Wave drawing: amplitude = height (shared scale), wavelength = period, spray angle = wind
  direction relative to the shore. One shared axis, labelled in metres.
- Condition always as word + colour (`gut`, `ok`, `schwach`).
- Verdict and tide table in Sofia Sans Extra Condensed, everything else Sofia Sans; numbers with tabular figures.
- No cards, no pills, no stat boxes: the drawing is the container. Days are separated by thin
  groynes, not by boxes.
- The verdict carries its numbers in the sentence, not in a row of metric tiles.
- Phone: the horizon scrolls sideways; the page itself never does.

## Motion

The waves roll once on load (a slow horizontal phase shift, 1.2s). Reduced motion: still.

## Type choice (December 2026)

Sofia Sans Extra Condensed for the verdict and the tide table, Sofia Sans for text and numbers (tabular figures): tide tables are narrow and tabular.
