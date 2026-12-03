# Product

<!-- impeccable:product-schema 1 -->

> Derived from `HuberNicolas/sdg-tag-heroes/README.md`. That repository has no PRODUCT.md yet;
> this one can be moved there.

## Platform

web (Nuxt 3 + Vue 3 frontend, FastAPI backend)

## Users

Researchers and students at a university ("heroes") who review machine predictions of which UN
Sustainable Development Goals a scientific publication addresses. They work at a desk, in short
sessions, often between other tasks.

## Product Purpose

Map scientific publications to the 17 SDGs. Models predict goals and targets with an uncertainty
(entropy, standard deviation). Players vote, annotate and earn XP and coins per goal. Once a
publication has enough votes it gets a **scenario**:

| Scenario    | Situation                            |
| ----------- | ------------------------------------ |
| Confirm     | A clear favourite needs confirmation |
| Tiebreaker  | Two goals are tied                   |
| Investigate | Votes spread across several goals    |
| Explore     | No agreement at all                  |

At consensus a label decision is stored (majority, technocratic consensus or expert).

## Capabilities and Constraints

- UMAP exploration maps, similarity search (Qdrant), word-level explanations, GPT assistance.
- Gamification: XP and coins per goal, ranks, leaderboard, quests, profiles.
- The original ZORA dataset is not public: demos use the dummy dataset or synthetic samples.
- SDG icons are under UN usage rules; colours and numbers are safe to use.

## Product Principles

1. A human decides; the model suggests.
2. Uncertainty is shown, never hidden.
3. Every reward follows real work (a vote, an annotation).
