---
name: Modell-Quartett
target: free study (comparisons as a card game)
mode: experience
description: ML models as 1980s quartet cards. Colour band with the card code, a drawn emblem, five stats with their winning direction; pick a stat, the opponent's card flips, the higher (or lower) value wins.
colors:
  table: "#e2b247"
  ink: "#1f1d1a"
  dim: "#3f3a32"
  card: "#ffffff"
  group-a: "#d23b2f"
  group-b: "#2456b8"
  group-c: "#1f8a4c"
  win: "#17703d"
  lose: "#b6372c"
  back: "#1f2a44"
typography:
  title:
    fontFamily: "'Saira Condensed', sans-serif"
    fontWeight: 800
  card-name:
    fontFamily: "'Saira Condensed', sans-serif"
    fontWeight: 800
    fontSize: "22px"
  stats:
    fontFamily: "'Saira Condensed', sans-serif"
    fontSize: "15px"
components:
  card:
    anatomy: "rounded card 300×440, colour band with code (A1…C2), emblem in a framed picture window across the card width, where a car quartet has its photo, name, five stat rows as buttons, footer with series name"
  stat-row:
    anatomy: "label, direction arrow (higher or lower wins), value; hover and focus highlight; chosen row stays marked on both cards"
  card-back:
    anatomy: "navy with a geometric pattern and the series name"
  scoreboard:
    anatomy: "two counts and a one-line result"
---

# Design System: Modell-Quartett

## Overview

**North Star: "The Back Seat, 1986."** Two cards on a mustard Formica table: yours face up, the opponent's
face down. Each card has a coloured band by group (A red, B blue, C green), a big code, an emblem
drawn for the model, five stats. Choosing a stat flips the other card (a short Y-rotation), marks
the row on both, and the scoreboard says who wins and why.

## Rules

- Directions: higher wins for accuracy and explainability; lower wins for latency, training time
  and cost. An arrow and the words "höher gewinnt" or "tiefer gewinnt" say it.
- Win and lose are always word + colour.
- One motion: the card flip (0.5s), replaced by a crossfade under reduced motion.

## Type choice (December 2026)

Saira Condensed for everything, numbers with tabular figures: a motorsport grotesk, the lettering of car quartets.

## Ground (December 2026)

The cards lie on a mustard-yellow Formica (Resopal) table, the kitchen table of 1986. Secondary text is darkened so it keeps 4.5:1 on it.
