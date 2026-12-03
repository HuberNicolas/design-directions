# Idea: Packungsbeilage

## The clou

**A model card is a package insert.** The Swiss _Patienteninformation_ answers, in a fixed order
that every adult has read at the kitchen table, exactly the questions a model card should answer:
what is it and when is it used, when must it not be used, how to use it, what side effects it can
have and how often, how to store it and until when it is good, what it contains. For an ML model
that is purpose, out-of-scope use, input contract, failure modes with frequencies, drift and
retraining, training data. The form forces honesty: a leaflet without side effects looks suspicious.

It also quietly continues your portfolio's wonder-remedy joke, from advertisement to the small
print that comes with it.

## Good for

- Model cards and data product documentation (you run workshops on data products)
- README sections "Limitations" and "Intended use"
- Internal handover documents for ML services

## What we considered and dropped

| Option                                      | Why not                                                                             |
| ------------------------------------------- | ----------------------------------------------------------------------------------- |
| The standard Hugging Face model card layout | Correct but unread; nobody remembers its sections.                                  |
| Nutrition label                             | Already a known ML meme (dataset nutrition labels) and too short for failure modes. |
| Copying a real drug brand's packaging       | Off limits; the box here is invented and generic.                                   |

## Risks

- Must not look like real medication: the box carries no real brand, no Swissmedic number, and
  says "Modell" everywhere.
- Long text; the leaflet columns need good typography to stay readable.

## Next steps if chosen

1. Generate the leaflet from a YAML model card (same sections, same order).
2. Add an "Ärztliche Rückfrage" (ask the owner) contact block linked to the team channel.
