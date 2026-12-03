# Idea: Modell-Quartett

## The clou

**A comparison table is a trump card game.** German kids grew up with _Autoquartett_: each card a
car, each row a stat (top speed, horsepower, displacement), and you win a round by choosing the
stat where your card beats the other one. That is exactly how people should compare ML models:
not "which is best?" but "best at what?". Latency where lower wins, accuracy where higher wins,
explainability, training time, cost. Playing it teaches the trade-offs better than any matrix.

## Good for

- Comparing models, tools, cloud services, phones, anything with five comparable stats
- Workshops and onboarding ("pick the stat that matters for your use case")
- Product comparison pages that should feel like a game, not a spreadsheet

## What we considered and dropped

| Option                           | Why not                                                          |
| -------------------------------- | ---------------------------------------------------------------- |
| A feature matrix with checkmarks | Hides direction ("is lower better?") and invites "best overall". |
| A radar chart                    | Hard to read, areas lie.                                         |
| A real card brand's design       | The look is a generic 80s quartet; nothing is copied.            |

## Risks

- The values are illustrative ranges, not benchmarks; the cards say so.
- Each stat must show its direction (higher or lower wins) next to the label.
