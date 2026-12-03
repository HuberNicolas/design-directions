# Idea: Lawinenbulletin

## The clou

**Operational risk already has a perfect public format: the avalanche bulletin.** Everyone in
Switzerland who goes into the mountains in winter reads it the same way: one danger level on the
European five-step scale, a rose that shows _where_ the danger sits (aspect and elevation), the
avalanche problems by name, and a plain behaviour recommendation. That is exactly what an on-call
team needs to say each morning, and what stakeholders need to understand.

The mapping is surprisingly exact:

| Bulletin                   | Platform                                           |
| -------------------------- | -------------------------------------------------- |
| Danger level 1–5           | Overall risk today                                 |
| Aspect sectors of the rose | Regions or tenants                                 |
| Elevation rings            | Layers: edge, API, database (deeper is steeper)    |
| New snow                   | Traffic spike                                      |
| Wind slab                  | Configuration drift                                |
| Persistent weak layer      | Technical debt under a critical path               |
| Behaviour advice           | "No migrations before 14:00, deploy one at a time" |

## Good for

- On-call handovers, ops status pages, risk briefings for management
- Any daily risk communication with a scale, a place and a reason

## What we considered and dropped

| Option                         | Why not                                                                             |
| ------------------------------ | ----------------------------------------------------------------------------------- |
| Traffic-light dashboards       | Three colours, no "where", no "why".                                                |
| Weather forecast               | Familiar, but has no notion of terrain or problems.                                 |
| The exact SLF layout and icons | Belongs to the institute; this uses the public European scale and its own drawings. |

## Risks

- The metaphor must stay honest: the level is a judgement, written by a person, like the real one.
- The danger colours (yellow, orange) are bright; text never sits on them below large sizes.
