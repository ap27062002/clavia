# planner notes (2026-10-28)

Way 2, part-4-requests only. Output: `prd-work/plan.md`. Nothing in `prd/` was touched.

## Judgement calls I made alone

1. **Two thing folders, not five.** `obj-lb-request` and `obj-lb-request-activity` only. The Intake
   flow touches ten things, but eight of them fail the split rule *for this part*: no Intake control
   acts on them by itself and nothing in this run writes them. `obj-lb-request-document` and
   `obj-lb-document-version` are the closest call — `create_request` really does write both — but
   documents are out this run by the owner's own scope, so they stay not-written with a corrected
   reason (plan §9 row 2) rather than becoming folders nobody writes rules for.
2. **Four target actions, four target rules.** I split the nine prototype-only behaviours by whether
   they write a record. Follow, Delete, assign and Add a stakeholder write one, so each gets an action
   page. Cancelled, Needs My Approval, the Due filter and the five-step tracker write nothing, so each
   is a rule or a state on a page that already exists. Inventing action pages for reads would have put
   four pages in the book that INV1 skips and that no rule could ever cite.
3. **Clavia's first pass is a start, not an action.** Writing it as an action would duplicate
   create-request, check-details and route-request. It is `started_by` rows of kind actor on those
   three plus post-activity.
4. **The verified control list wins over the feature pages.** `screen-controls.md` has 84 rows, each
   pinned to a line. The feature pages named 28 ids and 15 of them do not exist. I renamed the 15
   rather than asking the screens writer to define ids with no line behind them.
5. **No sixth part-4 folder for the deal team.** The Deal Team tab stores nothing; a folder would be a
   thing invented from a tab heading. It is a question on the target action instead.

## Why part-4 is not split, even with two owners

The size rule splits a part over 20 actions. Part-4 has 9 action pages. The two owners come from the
two thing folders, which the split rule gives one owner each — not from size. If
`q.intake-documents-in-or-out` is later answered "in", `obj-lb-request-document` and
`obj-lb-document-version` become folders and a third owner, and the count is still well under 20.

## Where screens-writer is on the critical path

15 of 18 inventory actions have an empty `started_from` (`f.reader-missed-controls`), so every
`started_from` in part-4 is a book id that only `prd/screens/part-4-requests.md` defines. If that page
is late or renames anything, K44 fails on all nine action pages at once. That is why it is wave 1 and
why its ids are frozen to `screen-controls.md` verbatim.

## New findings this run

| id | kind | what | evidence | what it blocks |
|---|---|---|---|---|
| f.reader-missed-pick-lists | skill | The unifyapps reader emitted 31 kinds from 5 pick lists and missed 8 more on `OBJ_lb_request` alone: pipeline, stage, request status, from, paper, waiting_on, handled_by, signing_order. | `backend/entities/ENTITY_TYPE/OBJ_lb_request_2.json:129, :157, :206, :250, :395, :423, :443, :512` against `prd-work/inventory.json` `kinds` (no row for any of them) | Nothing blocking: the plan gives status and stage to the thing page as states and the other six to the fields table. But a reader that misses a pick list will miss one on a part where nobody notices. |
| f.feature-pages-name-15-absent-controls | book | The six feature pages name 28 `screen.*` ids; 15 of them are not controls of the app. One (`screen.request-artifact.answer`) has no control at all behind it. | `prd/part-4-requests/feature-*.md` against the 84 verified rows of `prd-work/notes/screen-controls.md` | K03 and K44 on all six feature pages. The rename map is `prd-work/plan.md` §8. |
| f.no-stakeholder-store | code | "Add a stakeholder" has nowhere to write. `OBJ_lb_request` declares no stakeholder or deal-team field, and the Deal Team tab renders the assignee and the submitter from fields that already exist. | `backend/entities/ENTITY_TYPE/OBJ_lb_request_2.json` (no match for `stakeholder` or `deal_team`); `app/src/clavia/intake/RequestPage.tsx:703-716` | `obj-lb-request.add-stakeholder`. Carried as `q.intake-stakeholder-store`. |
| f.approvals-fields-with-no-view | code | `approvals_requested_at` and `approvals_requested_on` are stored fields, but there is no "Needs My Approval" view and nothing writes either field. The store is ahead of the screen here, the opposite way round from Follow. | `backend/entities/ENTITY_TYPE/OBJ_lb_request_2.json:499` and `:505`; the five views at `app/src/clavia/intake/IntakeListScreen.tsx:41-45` | Nothing: it is evidence *for* the Needs My Approval target, not against it. |
| f.features-not-written-holds-part-names | book | Eight rows of the Not written table on `features.md` are part folder names, not inventory ids, in a column the build copies into `generated/coverage.md` for the INV checks. | `prd/part-0-front/features.md:28-35` | Nothing today (the INV checks look up inventory ids, and these match none). Plan §9 row 3 moves them to prose. |
| f.owner-answers-not-in-the-book | book | The owner answered `q.intake-depth`, `q.intake-documents-in-or-out` and `q.intake-prototype-is-the-target` in chat on 2026-10-28 (step: recommended). All three still read `status: open`, `answer: none`. | `prd/part-0-front/features.md:76-77, :89-90, :102-103` | D1 on `--done`; R20 lists every `ours: no-code-yet` rule as unconfirmed; K51 blocks any target rule written `decided` while these stay open. Wave 2 (front-pages) must close them against a decision page whose `decided_by` is the owner. |

## Questions this plan creates, for whoever owns the page

| id | on | ask | door |
|---|---|---|---|
| q.intake-stakeholder-store | obj-lb-request.add-stakeholder | Where does a deal-team stakeholder live: a repeating field on the request, or its own thing with its own folder? | one-way (a thing cannot be un-split cheaply) |
| q.intake-split-ids-target | obj-lb-request/00-about.md | What does `split_ids[]` point at — other requests, or the one message they came from? | two-way |
| q.intake-thread-ref-target | obj-lb-request/00-about.md | `thread_ref.thread_id` and `.message_id` name a thread in an outside system. Which system, and is the pair unique across channels? | two-way |
| q.intake-review-complete-page | features.md | `obj-lb-request-activity.lb-review-complete` writes a part-4 thing from a part-7 job. Page in the Intake folder, or stay not-written? Default: stay not-written. | two-way |

## What I did not do

- Did not read anything under `.claude/skills/write-prd/eval/`.
- Did not touch `prd/`. Every change this plan asks for is assigned to an owner in §8 and §9.
- Did not re-cut the features. The six feature ids and the six actor ids in `part-0-front` stand as
  the front-pages writer made them; the plan reuses them unchanged.
