---
name: Rohrpost
target: free study (async messaging, handoffs)
mode: operate
description: An inbox as a 1930s pneumatic tube station. Brass tubes connect enamel station plates, capsules travel with a red or green band, typed slips land in a basket.
colors:
  wall: "#d9e4dc"
  wall-dim: "#c4d3c8"
  enamel: "#2e5b4f"
  enamel-text: "#f3ecd8"
  brass: "#b8893a"
  brass-light: "#e6c27a"
  brass-dark: "#7a5520"
  urgent: "#b03a2e"
  normal: "#2f7a4b"
  slip: "#fbf7ec"
  ink: "#26241f"
  ink-dim: "#5d574b"
typography:
  plate:
    fontFamily: "'Overpass', sans-serif"
    fontWeight: 800
    textTransform: uppercase
    letterSpacing: "0.08em"
  ui:
    fontFamily: "'Overpass', sans-serif"
    fontSize: "17px"
  slip:
    fontFamily: "'Courier Prime', monospace"
    fontSize: "14px"
    use: "only for typed slips, the typewriter is the real tool here"
rounded:
  plate: "6px"
  capsule: "999px"
components:
  network:
    anatomy: "SVG, 14px brass tubes with a light highlight, rounded bends, enamel plates at stations, the sender's station marked 'Sie sind hier'"
  capsule:
    anatomy: "brass pill with a coloured band: red urgent, green normal; travels along the tube in about 1.5 s"
  slip:
    anatomy: "paper slip with typed header (from, to, time), message, a stamp 'Eingegangen' with time"
---

# Design System: Rohrpost

## Overview

**North Star: "The Central Station."** A pale green tiled office wall with a brass tube network and
green enamel station plates. On the right, the dispatch slip; below, the basket of incoming
slips. Sending rolls the slip into a capsule that travels to its station; an empty capsule comes
back and drops a receipt into the basket.

## Rules

- Urgency is always shown as band colour _and_ the word "Dringend".
- The network shows where a capsule is at every moment; the hint line says it in words.
- Slips use the typewriter face (Courier Prime); plates and controls use Overpass.
- Motion: capsule travel only, 1.5 s ease-in-out; reduced motion delivers instantly.

## Type choice (December 2026)

Overpass for plates and controls (enamel signage). Courier Prime only for typed slips: a real typewriter face.

## Ground (December 2026)

The wall is the pale green of 1950s post office tiles, a tint of the enamel signs, instead of plaster beige.
