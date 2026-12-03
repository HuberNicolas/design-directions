# Product

<!-- impeccable:product-schema 1 -->

> Derived from `HuberNicolas/design-patterns-cheatsheet/README.md`.

## Platform

web (a small browser game that doubles as the reference page for the Python repository)

## Users

Developers revising the classic Gang of Four patterns, including Nicolas himself (the cheatsheet
started in July 2023 as personal revision). They read, look something up, and leave.

## Product Purpose

Common design patterns, each in one short runnable Python file with a concrete example and a
`demo()` function:

| Group       | Pattern   | Example in the repo                        |
| ----------- | --------- | ------------------------------------------ |
| Creational  | Builder   | an architect builds a house step by step   |
| Creational  | Factory   | a factory makes treehouses and skyscrapers |
| Creational  | Singleton | one set of radio settings                  |
| Structural  | Adapter   | a Swiss plug in a European outlet          |
| Structural  | Decorator | coffee with milk and sugar                 |
| Structural  | Facade    | a stack in front of a dynamic array        |
| Behavioural | Iterator  | walking a binary tree                      |
| Behavioural | Observer  | Twitch subscribers                         |
| Behavioural | Strategy  | interchangeable filters for values         |

Plus a basics note: abstract classes vs. interfaces.

## Capabilities and Constraints

- Python 3.10+, no dependencies, CI with Ruff. MIT licence.
- Examples are deliberately small; descriptions without warranty.

## Product Principles

1. Every riddle teaches one pattern; the library shows all nine at once for people who just want to read.
2. One sentence per pattern before any code.
3. Every pattern links to its runnable file.
4. Small, concrete, slightly playful examples.
