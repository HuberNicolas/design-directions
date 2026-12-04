---
name: Rätselbuch
target: free study (in the genre of the puzzle adventures)
mode: experience
description: A puzzle inside a painted town. Story pane above, puzzle card below, a leather case book with the index beside them. Hint coins hide in the scene, a stamp marks the solve.
colors:
  leather: "#3a241b"
  leather-deep: "#2a1912"
  stitch: "#c9a46a"
  sky-top: "#6f9fa3"
  sky-low: "#f1cfa0"
  ochre: "#d9a15b"
  rose: "#c97b63"
  teal: "#3f7374"
  roof: "#7a3b2c"
  card: "#f3e7cb"
  card-deep: "#e6d3a8"
  ink: "#33241a"
  ink-dim: "#6a5442"
  seal: "#9c3326"
  coin: "#d8a933"
  lamp: "#ffcf5a"
typography:
  title:
    fontFamily: "'IM Fell English', Georgia, serif"
    use: "puzzle titles, place names, the book's title, the stamp, speaker tags"
  text:
    fontFamily: "'Gelasio', Georgia, serif"
    fontSize: "17px"
    lineHeight: 1.5
    use: "every sentence, buttons, numbers (lining, tabular)"
rounded:
  frame: "10px"
  card: "6px"
components:
  scene:
    anatomy: "painted SVG town with ink outlines, a place tag top left, a dialogue box with a speaker tab overlapping the bottom edge"
  puzzle-card:
    anatomy: "seal-red header band with number and title, a value medallion with a double rule, rules text, the board, hint and restart buttons, the coin count"
  case-book:
    anatomy: "parchment index on the leather: number, title, value, status stamp; the current puzzle highlighted in coin gold"
---

# Design System: Rätselbuch

## Overview

**North Star: "A Puzzle Lives in a Place."** A leather case book with stitched edges holds two
framed panes: the town above, the puzzle below. Beside them, the book's index. The scene is
painted with flat washes and ink outlines, the puzzle card is parchment with a seal-red band.

## Rules

- One puzzle at a time. Its number, title and value sit in the red band; its rules fit on the card.
- Hints are earned: three coins hide in the scene. Each coin opens one of three hints, the last one
  is computed from the board.
- The stamp is the only authored motion (it lands once). Under reduced motion it simply appears.
- Status words in the book are words, not colours alone: gelöst, verpasst, offen, jetzt.
- Ink outlines on everything drawn; no paper texture, no grain.

## Type choice (December 2026)

IM Fell English for titles, the stamp and names: a revival of seventeenth-century English
printing types, with the uneven, inked feel of an old storybook. Gelasio for reading and numbers:
a calm book face with lining figures, so values and counts stay legible.
