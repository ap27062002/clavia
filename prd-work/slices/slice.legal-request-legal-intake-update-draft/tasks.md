---
id: tasks.legal-request-legal-intake-update-draft
kind: tasks
slice: slice.legal-request-legal-intake-update-draft
change: chg.2026-11-05.a-draft-declares-its-fields
planned_by: lb-338 dev agent
status: done
---

# Tasks: slice.legal-request-legal-intake-update-draft

| id | what | rows | side | entity | order | state |
|---|---|---|---|---|---|---|
| t.01 | Save the Clavia agent export and its page | gap seed:legal-request-clavia-agent-has-the | backend | clavia_agent | 1 | done, PR #312 |
| t.02 | Declare `noDeal`, `draftFiles`, `heldFiles` on `legal_request` (v3 → v5); check old rows fit first | legal-request.f.no-deal, .f.draft-files, .f.held-files | backend | legal_request | 2 | done on UAT, export in PR #381 |
| t.03 | Test rows d1, d2, d3 for Update Draft | legal-request.legal-intake-update-draft | test | tests/automations/6adcfd7f230de622dde3affc.json | 3 | 3/3 pass, deployed, 2026-11-10 |
| t.04 | Book: field rows, decision pages, answer row | chg.2026-11-05.a-draft-declares-its-fields | book | prd/ | 0 | done |
