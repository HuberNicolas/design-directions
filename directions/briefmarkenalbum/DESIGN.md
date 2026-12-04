---
name: Briefmarkenalbum
target: free study (galleries, collections, badges)
mode: experience
description: A collection as a black stockbook page. Perforated stamps sit in clear strips, some cancelled, some missing; a cream catalogue card shows the selected stamp's entry.
colors:
  page: "#1c1d22"
  strip: "rgba(255, 255, 255, 0.07)"
  strip-edge: "rgba(255, 255, 255, 0.18)"
  card: "#f6f0e1"
  ink: "#23201b"
  ink-dim: "#5e574b"
  text-on-page: "#ece6d8"
  text-on-page-dim: "#a9a397"
  postmark: "rgba(20, 20, 24, 0.72)"
  issue-inks: "prussian #1f4e79, vermilion #c8452c, olive #6b7a2e, violet #5a3f86, ochre #c08a1e, teal #237a77"
typography:
  album:
    fontFamily: "'Spectral SC', serif"
    fontWeight: 600
    letterSpacing: "0.12em"
  card-title:
    fontFamily: "'Spectral', serif"
    fontStyle: italic
    fontSize: "30px"
  body:
    fontFamily: "'Spectral', serif"
    fontSize: "18px"
  catalogue:
    fontFamily: "'Spectral', serif"
    fontSize: "13px"
components:
  stamp:
    anatomy: "white paper with a perforated edge (CSS mask), a tinted frame, engraving-style SVG picture in one ink, country line, value numeral, title"
  postmark:
    anatomy: "SVG circle date stamp with wavy cancellation lines, semi-transparent ink, rotated per stamp"
  gap:
    anatomy: "dashed outline in the strip with the catalogue number and title"
  catalogue-card:
    anatomy: "cream card, enlarged stamp, definition list: issue, value, perforation, printing, print run, condition"
---

# Design System: Briefmarkenalbum

## Overview

**North Star: "The Stockbook."** A black page with clear strips. Stamps of an invented island's
post sit in the strips in two series (lighthouses and clouds). Some carry a postmark, two places
are empty and labelled. Selecting a stamp lifts it slightly and opens its catalogue card on the
right, where the stamp is shown large and every fact repeated as text.

## Rules

- Stamps are always perforated, always one ink per picture, always with value and country line.
- Postmarks overlap the stamp's corner, never the value.
- Selection: the stamp lifts 4px and gets a cream ring; the card updates. Keyboard: every stamp
  is a button.
- One motion: the lift. Off under reduced motion.

## Type choice (December 2026)

Spectral SC for the album headings, Spectral for titles, text and catalogue numbers (tabular figures): sharp, fine serifs that echo intaglio engraving. Its own family, so the album no longer shares Kunstkammer's type.
