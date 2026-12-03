# Idea: Abfahrt

## The clou

**Every pipeline run is a train.** It has a scheduled departure, a line (the DAG), a destination
(the table or dataset it fills), a platform (the worker pool) and, all too often, a delay. Every
Swiss commuter reads a departure board in two seconds: which train, when, late or not. Monitoring
UIs make the same question hard. Borrow the board, and "is my data fresh?" becomes "is my train on
time?".

The detail view goes one step further: a run's **task instances are the stops** on its route
(`extract`, `validate`, `dbt run`, `dbt test`, `publish`), each with a planned and an actual time,
so a slow task shows up as the station where the delay started.

## Good for

- Pipeline and job monitoring (Airflow, Dagster, dbt Cloud, cron), status pages
- Any queue of scheduled things with a due time: deployments, model retrains, report deliveries
- A wall screen in the team room

## Why it fits you

You build pipelines for a living (dbt, Dagster, Airflow at Migros and Digitec Galaxus), you live in
Zürich with the densest timetable culture in the world, and your portfolio already speaks transit.
This takes the transit idea from metaphor to working tool.

## What we considered and dropped

| Option                                      | Why not                                                                |
| ------------------------------------------- | ---------------------------------------------------------------------- |
| Classic dashboard with cards and sparklines | The category default; decorative charts hide the one question.         |
| Real SBB look (clock, logo, typeface)       | Brand-protected. This uses the generic European board grammar instead. |
| Split-flap animation on every update        | Charming once, tiring all day. One flip on load, then calm.            |

## Risks

- German board vocabulary (Abfahrt, Gleis, Hinweis) needs an English toggle for international teams.
- The metaphor stops at real lineage graphs; for those, link out to the orchestrator.

## Next steps if chosen

1. Read runs from the Airflow REST API (`/dags/~/dagRuns`) or Dagster GraphQL.
2. Map `state` to board notes: success = no note, running late = `+n min`, failed = `fällt aus`,
   retried = `Ersatzverkehr`.
