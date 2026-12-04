---
name: Packungsbeilage
target: reusable (model cards, data product docs)
mode: read
description: ML model cards as a Swiss package insert: a folding box with the essentials, and a folded leaflet with the six standard sections, side effects with frequencies.
colors:
  paper: "#ffffff"
  table: "#e1e5e8"
  ink: "#151515"
  ink-dim: "#55524c"
  rule: "#151515"
  fold: "rgba(21, 21, 21, 0.18)"
  box-band: "#1f5fa8"
  box-accent: "#e2382b"
typography:
  box-name:
    fontFamily: "'Arimo', sans-serif"
    fontSize: "clamp(28px, 3vw, 40px)"
    fontWeight: 800
  leaflet-heading:
    fontFamily: "'Arimo', sans-serif"
    fontSize: "17px"
    fontWeight: 700
  leaflet-body:
    fontFamily: "'Arimo', sans-serif"
    fontSize: "16px"
    lineHeight: 1.45
rounded:
  box: "2px"
components:
  box:
    faces: "front only, with band, name, active ingredient, strength, pack size"
  leaflet:
    columns: "3 on desktop with dashed fold lines, 1 on phone"
  frequency-table:
    rows: "häufig, gelegentlich, selten"
---

# Design System: Packungsbeilage

## Overview

**North Star: "The Small Print, Done Right."** A kitchen table: on the left the folding box, on
the right the unfolded leaflet. The box gives the essentials at a glance (name, version, active
ingredient = algorithm, strength = key metric, pack size = training rows). The leaflet carries the
six sections of a Swiss patient information leaflet in their legal order, set tight in two type
sizes, with fold lines between columns.

## Rules

- Section numbers are allowed here: the order 1–6 is the convention readers rely on.
- Frequencies follow the leaflet convention (häufig > 1/10, gelegentlich 1/100–1/10, selten
  < 1/100) and map to measured error rates.
- One blue band and one red mark on the box; the leaflet is black on white.
- Print stylesheet: A4, leaflet only.

## Don'ts

No real brand, no regulatory number, no pill imagery. The word "Modell" is always visible.

## Type choice (December 2026)

Arimo throughout: metric-compatible with Arial, the face real package inserts are set in.

## Ground (December 2026)

Box and insert lie on a cool grey surface, closer to a pharmacy counter than a warm kitchen table.
