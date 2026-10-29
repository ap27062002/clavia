---
id: chg.2026-10-29.create-routes-on-the-server
kind: change
title: A submission is routed on the server, and a submission that breaks part way is taken back
status: open
---

# A submission is routed on the server, and a submission that breaks part way is taken back

## 1. Why

LB-113 and LB-93. Both land on `Legal Intake | Create Request (gated)`
(6ae307518ca2527ac1dab5bb), the entry point the app calls, because `Legal Intake | Create Request`
itself cannot be opened as code.

**Routing.** Since LB-72 the form ran Settings › Routing rules in the browser and handed its answer to
Create Request as `route`, which Create Request took as given. The wrapper now ignores that `route`,
gives Create Request a fixed placeholder, and runs `Legal Intake | Route Request` on the new row, with
`again` false. Create Request never sets `triaged`, so that first run is never refused. Create
Request's own first routing line is removed, so the thread keeps two lines: the ask and Route
Request's routing line. `delegatedTo` follows Route Request's handling. The form no longer computes a
route, and `routeByRules` is gone from the app.

**A broken run.** The decided rule `…r.a-failed-run-leaves-nothing-behind` had no code. The wrapper now
treats three things as a broken run after something is stored: Create Request stopping part way, a
document it said it made that does not exist, and routing that fails. It then deletes the documents
and thread lines that run wrote, deletes the request it made (or puts a submitted draft back as it
was), gives the number back by compare-and-set, and answers `error` "The submission failed, …" with
an `undo` summary. Create Request's own refusals that store nothing pass straight through.

**What this note does not change.** The assistant's `submit_request` tool is bound to
`Legal Intake | Create Request` directly, not to the wrapper, so a chat draft submitted from the
assistant is still routed by Create Request's older rules on the settings row and is not taken back
on a failure. Re-binding that tool is the agent team's (LB-68). The form still adds its documents in
separate calls after the submission, outside the run. Neither is a new rule; both are stated where
the book already describes them.

## 2. Rows

| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-intake-settings.legal-intake-create-request | changed | part-9-settings/legal-intake-settings/legal-intake-create-request.md | §1 says the wrapper routes through Route Request and takes back a broken run, and that the assistant's tool still calls Create Request directly |
| legal-intake-settings.legal-intake-create-request.r.routes-by-the-first-rule-that-fits | changed | part-9-settings/legal-intake-settings/legal-intake-create-request.md | nothing fitting is No routing rule fits, not Everything else; sources move from Create Request's own rules to the wrapper and Route Request |
| legal-intake-settings.legal-intake-create-request.r.writes-two-lines | changed | part-9-settings/legal-intake-settings/legal-intake-create-request.md | the second line is Route Request's routing line; Create Request's first one is removed |
| legal-intake-settings.legal-intake-create-request.r.a-failed-run-leaves-nothing-behind | changed | part-9-settings/legal-intake-settings/legal-intake-create-request.md | its "Today" sentence says what the wrapper now takes back, and the one gap left (a number claimed by a run that stopped before its row was stored); code sources added. Still `decided` |
| legal-intake-settings.legal-intake-create-request.r.no-second-routing-of-a-triaged-request | changed | part-9-settings/legal-intake-settings/legal-intake-create-request.md | its "Today" sentence: Route Request sets `triaged`, the wrapper runs it once without `again` |
| word.routing-rule | changed | part-0-front/glossary.md | the list is run on the server, not by the screen |
| feat.intake-triage.scope.route | changed | part-4-requests/feature-intake-triage.md | source moves from the removed browser code to Route Request |
| feat.intake-triage.scope.no-rule-fits | changed | part-4-requests/feature-intake-triage.md | there is no handover left to survive; the answer is the server's |
| feat.intake-submit.scope.key-and-draft | changed | part-4-requests/feature-intake-submit.md | routing and the due date are the server's again; the conversation path is named as the one still not the same |
| obj-lb-request.lb-intake-create-request.r.a-date-the-person-asked-for-must-be-captured | changed | part-4-requests/obj-lb-request/lb-intake-create-request.md | a removed page's source quote re-pointed to the form's new comment |

## 3. New and changed rows in full

The rows are written in full on their pages; this note lists them by id. The proof is
`tests/automations/6ae307518ca2527ac1dab5bb.json`, 11 rows run by `run_tests.py`: before the build
(wrapper v2) 2 pass, 7 fail, 1 error; after (v6, deployed) 11 pass.

```change
id: chg.2026-10-29.create-routes-on-the-server
why: LB-113 moved routing at submission from the browser to Route Request, run by the gated Create Request wrapper; LB-93 made that wrapper take back a submission that breaks part way
decisions: [dec.2026-10-27.pm-is-the-reference]
added: []
changed: [legal-intake-settings.legal-intake-create-request, legal-intake-settings.legal-intake-create-request.r.routes-by-the-first-rule-that-fits, legal-intake-settings.legal-intake-create-request.r.writes-two-lines, legal-intake-settings.legal-intake-create-request.r.a-failed-run-leaves-nothing-behind, legal-intake-settings.legal-intake-create-request.r.no-second-routing-of-a-triaged-request, word.routing-rule, feat.intake-triage.scope.route, feat.intake-triage.scope.no-rule-fits, feat.intake-submit.scope.key-and-draft, obj-lb-request.lb-intake-create-request.r.a-date-the-person-asked-for-must-be-captured]
removed: []
```
