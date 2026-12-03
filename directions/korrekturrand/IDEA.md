# Idea: Korrekturrand

## The clou

**Code review already has a format everyone learned at school: the teacher's correction.** Red ink,
a wavy line under a mistake, a circle around something clumsy, a tick for what is good, a letter
in the margin that names the kind of error, a comment that explains, and a grade at the end. Swiss
grades run from 1 to 6 with 4 as "sufficient", which is a usefully honest scale for a review:
"4.5, works, but think about empty lists" says more than "LGTM" or "changes requested".

The margin symbols map neatly onto review categories:

| School margin       | Review             |
| ------------------- | ------------------ |
| F (Fehler)          | Bug                |
| R (Rechtschreibung) | Naming             |
| A (Ausdruck)        | Readability, idiom |
| Gr (Grammatik)      | Types, style rules |
| tick                | Good, keep it      |

A switch shows the student's revised version in blue ink below, like a corrected homework.

## Good for

- Code review tools, teaching programming, coding bootcamps
- Writing feedback (essays, documentation reviews)
- Any feedback that needs severity, location and a summary

## What we considered and dropped

| Option                         | Why not                                                                     |
| ------------------------------ | --------------------------------------------------------------------------- |
| Diff view with comment bubbles | The default; flattens severity into threads.                                |
| Gamified review badges         | Rewards volume, not quality.                                                |
| Lined paper with photo texture | Fake material; the squared grid is drawn, it is the notebook's real canvas. |

## Risks

- A handwriting face only for the red pen; everything else stays readable.
- A grade can feel harsh; the scale is explained right next to it.
