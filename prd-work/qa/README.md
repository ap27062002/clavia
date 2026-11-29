# QA: the derived test cases and their runs

The book's own tests are `prd/proofs.md` (one agreed row per rule). This folder holds the broader, cheaper
layer a tester adds on top: every screen in every state, every feature step with its case grid, every actor,
ripple and corner. Agents derive it from the book, the prototype and the code; a script refuses a case whose
expected is not backed by words on a book, convention or prototype page (those cases are `review: pm` and
their failures are questions, not bugs).

| what | where | made by |
|---|---|---|
| the surface (features, screens, actions, routes) | `inventory.json` | `qa_inventory.py` |
| the cases, one file per feature | `cases/<part>/<feature>.json` | `/lb-generate-test-loop` |
| the human view and the coverage matrix | `cases/INDEX.md`, `cases/coverage.md` | `qa_cases.py index` |
| when each feature was last generated | `state.json` | `qa_cases.py stamp` |
| one run: plan, results, evidence of failures, report | `runs/<date-time>/` | `/lb-validate-test-loop` |
| judgement findings waiting for the PM | `findings.md` | `qa_report.py` |

Rules, schema and grids: `.claude/lb-loops/references/qa.md`. Nothing here is edited by hand except
ticking a line in `findings.md` once the PM has answered.
