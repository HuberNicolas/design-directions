---
name: Abfahrt
target: new product (pipeline monitoring)
mode: operate
description: Pipeline runs as a station departure board. DAGs are lines, tables are destinations, task instances are stops, delays are delays.
colors:
  board: "#0f1f47"
  board-row: "#132654"
  board-line: "rgba(255, 255, 255, 0.12)"
  text: "#f4f6ff"
  text-dim: "#aab4d6"
  note: "#ffd23c"
  cancel: "#ff7a6b"
  hall: "#e9ebf0"
  hall-ink: "#121a2e"
  hall-dim: "#4e5770"
typography:
  board:
    fontFamily: "'Overpass', sans-serif"
    fontSize: "clamp(18px, 1.6vw, 24px)"
    fontWeight: 600
    fontFeature: "'tnum'"
  board-label:
    fontFamily: "'Overpass', sans-serif"
    fontSize: "13px"
    fontWeight: 700
    letterSpacing: "0.06em"
  ui:
    fontFamily: "'Overpass', sans-serif"
    fontSize: "16px"
  log:
    fontFamily: "'Geist Mono', monospace"
    fontSize: "13px"
rounded:
  board: "10px"
  line-badge: "4px"
components:
  board-row:
    columns: "Abfahrt · Linie · Nach · Gleis · Hinweis"
  line-badge:
    shape: "rounded rectangle, white outline, DAG short code"
  route:
    stops: "task instances with planned and actual time"
---

# Design System: Abfahrt

## Overview

**Creative North Star: "The Hall Board"**

A station hall with one big board. The board is dark blue with white type; notes are yellow;
cancellations are coral. Below the board, on the light hall wall, the route of the selected train:
its stops (tasks) with planned and actual times. The generic grammar of European departure boards,
without any operator's branding.

## Colors

- **Board blue** with **white** type for the board only. **Note yellow** for delays and notes,
  **Coral** for cancelled (failed) runs; never colour alone: the note text always says it.
- **Hall** (light grey) and **hall ink** for everything off the board.

## Typography

Overpass (a highway-signage grotesk) for everything, tabular numerals for times. Geist Mono only
for log lines.

## Layout

Board on top (full width, max 1280px), then a two-column hall: route (1.4fr) and notices (1fr).

## Components

- **Board row**: time, line badge, destination, platform, note. Click selects and shows its route.
- **Line badge**: short code in a white-outlined box (`PRM`, `CLF`).
- **Route**: vertical line through stop dots; a delay turns the line yellow from that stop on.
- **Notice** (Störung): plain text card with a coral left label, not a stripe.

## Motion

On load each row flips in once (clip from the top, 40ms stagger). Reduced motion: no flip.

## Do's and Don'ts

**Do** keep the five columns in this order. **Do** say every status in words.
**Don't** use any railway operator's logo, clock or typeface.
**Don't** add sparklines or donut charts to the board.
