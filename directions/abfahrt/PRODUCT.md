# Product

<!-- impeccable:product-schema 1 -->

> A new product idea, not an existing repository.

## Platform

web (a read-only monitoring view, desktop and wall screen)

## Users

Data engineers and analysts in a small data team, plus the stakeholders who ask "is the report
updated yet?". They glance at it many times a day, often from across the room.

## Product Purpose

Show the next and recent runs of scheduled data pipelines, and whether each is on time, late or
failed, in a form anyone can read in two seconds. Drill into one run to see which task caused a
delay.

## Capabilities and Constraints

- Source: an orchestrator API (Airflow, Dagster). Read-only.
- Demo data in this prototype is synthetic.

## Product Principles

1. Freshness first: on time, late or failed, nothing else competes for attention.
2. Readable from three metres.
3. Calm when all is well; only problems move.
