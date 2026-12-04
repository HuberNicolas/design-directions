---
name: Bildfahrplan
target: free study (scheduling with shared capacity)
mode: operate
description: A graphical timetable. Time left to right, stations top to bottom, trains as lines; single-track sections are shaded bands and crossings inside them are marked red.
colors:
  table: "#e1e5e8"
  paper: "#fcfcfb"
  ink: "#1d2125"
  dim: "#5a6168"
  grid: "#e2e5e7"
  grid-hour: "#b5bcc2"
  single-track: "#efe7cf"
  intercity: "#1f4e9c"
  regio: "#2c7a52"
  freight: "#1d2125"
  conflict: "#d0342c"
typography:
  ui:
    fontFamily: "'Barlow Semi Condensed', sans-serif"
  times:
    fontFamily: "'Barlow Semi Condensed', sans-serif"
    fontSize: "11px"
components:
  graph:
    anatomy: "SVG, 10-minute grid with hour lines, station lines, shaded single-track bands, train polylines with numbers at their start"
  conflict:
    anatomy: "red ring at the crossing point with a number; the same number in the conflict list"
  controls:
    anatomy: "per train: −5 / +5 minute buttons with the train number"
---

# Design System: Bildfahrplan

## Overview

**North Star: "The Planner's Sheet."** A wide sheet of planning paper. The graph fills it; a
narrow column on the right lists the trains with shift buttons and the conflicts in words.
Intercity lines are thick blue, regional trains green, freight black and dashed. Red belongs to
conflicts only.

## Rules

- Grid: 10-minute lines, stronger hour lines, labelled at the top.
- Single-track sections: a warm band across the full width with the section name.
- Conflict detection runs on every change; the list says which trains, where and when.
- Keyboard: every shift button is reachable; the graph has a text summary.

## Type choice (December 2026)

Barlow Semi Condensed for labels and times (tabular figures): narrow technical lettering, so station names and minute marks fit the dense graph like on a real timetable drawing.

## Ground (December 2026)

White planning paper on a cool grey drafting table, like a printed timetable drawing. The only warm colour is the single-track shading, because it marks something.
