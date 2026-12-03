# Idea: Bildfahrplan

## The clou

**A schedule is easiest to judge as a picture of time against distance.** Railways have planned
with the graphical timetable since the 19th century (Étienne-Jules Marey printed the Paris–Lyon
one in 1885): time runs left to right, stations top to bottom, every train is a line. The slope is
speed, a flat piece is a stop, and two lines crossing on a single-track section is a collision
waiting to happen. You see conflicts before anyone computes them.

The demo is a small single-track line with two passing loops. Shift one train by five minutes and
the red conflict mark disappears: planning becomes a visual negotiation.

## Good for

- Any planning of things that move through stages over time: trains and buses, deliveries,
  pipeline runs through stages, production lines, shift plans
- Teaching schedules and capacity: the picture explains bottlenecks

## What we considered and dropped

| Option                              | Why not                                                  |
| ----------------------------------- | -------------------------------------------------------- |
| A Gantt chart                       | Shows durations, hides the route and the meeting points. |
| A timetable table                   | Precise, but conflicts are invisible until computed.     |
| A real operator's line and branding | The line, stations and trains are invented.              |

## Risks

- Dense graphs get noisy: line styles by train type, conflicts as the only red.
- The grid is the actual canvas of the notation, not decoration.
