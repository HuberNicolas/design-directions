---
name: Korrekturrand
target: free study (code review, feedback)
mode: read
description: Code review as a teacher's correction in a squared school notebook. Red wavy lines, circles and ticks on the code, category letters and comments in the margin, a Swiss grade at the end, the revision in blue ink.
colors:
  desk: "#c3cbc6"
  paper: "#fdfdf8"
  grid: "#cfdbe8"
  margin-line: "#e05a5a"
  ink: "#20242a"
  pen-red: "#c8231e"
  pen-blue: "#1f4fa8"
  dim: "#5b6068"
typography:
  code:
    fontFamily: "'Geist Mono', monospace"
    fontSize: "16px"
    lineHeight: "32px (two grid squares)"
  red-pen:
    fontFamily: "'Caveat', cursive"
    fontSize: "22px"
    use: "only for the teacher's marks and comments"
  ui:
    fontFamily: "'Andika', sans-serif"
components:
  page:
    anatomy: "squared paper (16px grid), red margin line on the right, two holes on the left"
  marks:
    anatomy: "wavy underline (bug), hand-drawn circle (readability), tick (good), all SVG or text-decoration in pen red"
  margin-note:
    anatomy: "category letter in a circle and a short comment, aligned to its line"
  grade:
    anatomy: "box with the grade in red pen, the scale 1 to 6 with 4 = genügend, one sentence, initials"
  revision:
    anatomy: "toggle that reveals the revised code in blue ink below"
---

# Design System: Korrekturrand

## Overview

**North Star: "Back from the Teacher."** A school notebook on a desk: squared paper, the red
margin line, the homework in neat monospace on the grid, and everything the teacher added in red
handwriting. Every code line sits exactly on two grid squares.

## Rules

- Red is the teacher, blue is the student's revision, black is the original. Nothing else is
  coloured.
- Each mark has a matching margin note with a category letter; a legend explains the letters.
- The grade is always shown with the scale.
- Hovering or focusing a margin note highlights its line.

## Type choice (December 2026)

Andika for the interface: SIL's face for beginning readers, so the page reads like a school exercise book.

## Ground (December 2026)

The notebook lies on grey-green desk linoleum, the surface of a Swiss school desk.
