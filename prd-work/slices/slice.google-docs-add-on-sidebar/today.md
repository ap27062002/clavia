---
slice: slice.google-docs-add-on-sidebar
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory-2026-11-27/inventory.json
reader: today-reader-gdocs
made_at: 2026-11-27T09:17:25Z
status: draft
slice_kind: feature
book_change: chg.2026-11-26.google-docs-add-in
skill_version: git:37cdd11a5 files:882d9a07
---

# Today: Clavia's Playbook and Ask panes in a Google Docs sidebar

## 1. The ask
> Create google doc add - in

> can you check this ticket we need to scope it we have build word add in for sharepoint check from there how can this be achived

> is it completely working now do testing around it and build a final version which has all features supported in teh microsoft word add in

Quoted from prd-work/pm/request-2026-11-26-google-docs-add-in.md. The feature is feat.contract-review-in-editor; its rows came into the book through chg.2026-11-26.google-docs-add-in. "Today" is the code on branch feat/lb-1077-gdocs-engine: app/src/gdocs, gdocs-addon, and the Word pane code they call.

Seeds given to find_touched.py: google-docs-add-on, google-docs-add-on.sign-in, google-docs-add-on.run-playbook, google-docs-add-on.apply-suggestion, google-docs-add-on.undo-suggestion, google-docs-add-on.settle-their-suggestion, google-docs-add-on.refine-suggestion, google-docs-add-on.ask-clavia, google-docs-add-on.erase-a-run.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| google-docs-add-on | part-7-contracts/google-docs-add-on/00-about.md | changes | seed; thing of a seed; the code must change to follow it (d.10) | t.36 |
| google-docs-add-on.apply-suggestion | part-7-contracts/google-docs-add-on/apply-suggestion.md | reads | seed; seed action | t.18, t.36 |
| google-docs-add-on.apply-suggestion.k.copy | part-7-contracts/google-docs-add-on/apply-suggestion.md | reads | row of google-docs-add-on.apply-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.apply-suggestion.k.deleted-link | part-7-contracts/google-docs-add-on/apply-suggestion.md | reads | row of google-docs-add-on.apply-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.apply-suggestion.k.empty-input | part-7-contracts/google-docs-add-on/apply-suggestion.md | reads | row of google-docs-add-on.apply-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.apply-suggestion.k.input-while-busy | part-7-contracts/google-docs-add-on/apply-suggestion.md | reads | row of google-docs-add-on.apply-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.apply-suggestion.k.outside | part-7-contracts/google-docs-add-on/apply-suggestion.md | reads | row of google-docs-add-on.apply-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.apply-suggestion.k.outside-must-not-hold | part-7-contracts/google-docs-add-on/apply-suggestion.md | reads | row of google-docs-add-on.apply-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.apply-suggestion.k.outside-value | part-7-contracts/google-docs-add-on/apply-suggestion.md | reads | row of google-docs-add-on.apply-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.apply-suggestion.k.read-cap | part-7-contracts/google-docs-add-on/apply-suggestion.md | reads | row of google-docs-add-on.apply-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.apply-suggestion.k.same-time | part-7-contracts/google-docs-add-on/apply-suggestion.md | reads | row of google-docs-add-on.apply-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.apply-suggestion.k.server-check | part-7-contracts/google-docs-add-on/apply-suggestion.md | reads | row of google-docs-add-on.apply-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.apply-suggestion.k.time | part-7-contracts/google-docs-add-on/apply-suggestion.md | reads | row of google-docs-add-on.apply-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.apply-suggestion.k.who-may | part-7-contracts/google-docs-add-on/apply-suggestion.md | reads | row of google-docs-add-on.apply-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.apply-suggestion.r.a-changed-clause-is-refused | part-7-contracts/google-docs-add-on/apply-suggestion.md | reads | row of google-docs-add-on.apply-suggestion | t.23 |
| google-docs-add-on.apply-suggestion.r.add-a-missing-clause | part-7-contracts/google-docs-add-on/apply-suggestion.md | reads | row of google-docs-add-on.apply-suggestion | t.24 |
| google-docs-add-on.apply-suggestion.r.add-comment-on-an-applied-clause | part-7-contracts/google-docs-add-on/apply-suggestion.md | reads | row of google-docs-add-on.apply-suggestion | t.25 |
| google-docs-add-on.apply-suggestion.r.three-ways-to-apply | part-7-contracts/google-docs-add-on/apply-suggestion.md | reads | row of google-docs-add-on.apply-suggestion | t.18 |
| google-docs-add-on.apply-suggestion.r.under-whose-name | part-7-contracts/google-docs-add-on/apply-suggestion.md | reads | row of google-docs-add-on.apply-suggestion | t.19 |
| google-docs-add-on.apply-suggestion.r.where-a-suggestion-is-not-allowed | part-7-contracts/google-docs-add-on/apply-suggestion.md | changes | row of google-docs-add-on.apply-suggestion; the code must change to follow it (d.02, d.03, d.09) | t.20, t.21, t.22 |
| google-docs-add-on.ask-clavia | part-7-contracts/google-docs-add-on/ask-clavia.md | reads | seed; seed action | t.31, t.36 |
| google-docs-add-on.ask-clavia.k.copy | part-7-contracts/google-docs-add-on/ask-clavia.md | reads | row of google-docs-add-on.ask-clavia | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.ask-clavia.k.deleted-link | part-7-contracts/google-docs-add-on/ask-clavia.md | reads | row of google-docs-add-on.ask-clavia | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.ask-clavia.k.empty-input | part-7-contracts/google-docs-add-on/ask-clavia.md | reads | row of google-docs-add-on.ask-clavia | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.ask-clavia.k.input-while-busy | part-7-contracts/google-docs-add-on/ask-clavia.md | reads | row of google-docs-add-on.ask-clavia | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.ask-clavia.k.outside | part-7-contracts/google-docs-add-on/ask-clavia.md | reads | row of google-docs-add-on.ask-clavia | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.ask-clavia.k.same-time | part-7-contracts/google-docs-add-on/ask-clavia.md | reads | row of google-docs-add-on.ask-clavia | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.ask-clavia.k.server-check | part-7-contracts/google-docs-add-on/ask-clavia.md | reads | row of google-docs-add-on.ask-clavia | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.ask-clavia.k.time | part-7-contracts/google-docs-add-on/ask-clavia.md | reads | row of google-docs-add-on.ask-clavia | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.ask-clavia.k.who-may | part-7-contracts/google-docs-add-on/ask-clavia.md | reads | row of google-docs-add-on.ask-clavia | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.ask-clavia.r.a-document-tool-that-fails-or-stalls | part-7-contracts/google-docs-add-on/ask-clavia.md | reads | row of google-docs-add-on.ask-clavia | t.33 |
| google-docs-add-on.ask-clavia.r.clavia-answers-from-the-google-doc | part-7-contracts/google-docs-add-on/ask-clavia.md | reads | row of google-docs-add-on.ask-clavia | t.39 |
| google-docs-add-on.ask-clavia.r.edits-come-as-clause-cards | part-7-contracts/google-docs-add-on/ask-clavia.md | reads | row of google-docs-add-on.ask-clavia | t.31 |
| google-docs-add-on.ask-clavia.r.the-word-ask-tabs-way | part-7-contracts/google-docs-add-on/ask-clavia.md | reads | row of google-docs-add-on.ask-clavia | t.34 |
| google-docs-add-on.ask-clavia.r.what-the-document-text-is-sent-to | part-7-contracts/google-docs-add-on/ask-clavia.md | reads | row of google-docs-add-on.ask-clavia | n/a: no code reads or writes this row yet |
| google-docs-add-on.ask-clavia.r.where-the-chat-is-kept | part-7-contracts/google-docs-add-on/ask-clavia.md | reads | row of google-docs-add-on.ask-clavia | t.32 |
| google-docs-add-on.ask-clavia.r.who-may-ask | part-7-contracts/google-docs-add-on/ask-clavia.md | reads | row of google-docs-add-on.ask-clavia | n/a: no code reads or writes this row yet |
| google-docs-add-on.erase-a-run | part-7-contracts/google-docs-add-on/erase-a-run.md | reads | seed; seed action | t.35 |
| google-docs-add-on.erase-a-run.k.copy | part-7-contracts/google-docs-add-on/erase-a-run.md | reads | row of google-docs-add-on.erase-a-run | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.erase-a-run.k.deleted-link | part-7-contracts/google-docs-add-on/erase-a-run.md | reads | row of google-docs-add-on.erase-a-run | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.erase-a-run.k.empty-input | part-7-contracts/google-docs-add-on/erase-a-run.md | reads | row of google-docs-add-on.erase-a-run | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.erase-a-run.k.outside | part-7-contracts/google-docs-add-on/erase-a-run.md | reads | row of google-docs-add-on.erase-a-run | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.erase-a-run.k.read-cap | part-7-contracts/google-docs-add-on/erase-a-run.md | reads | row of google-docs-add-on.erase-a-run | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.erase-a-run.k.same-time | part-7-contracts/google-docs-add-on/erase-a-run.md | reads | row of google-docs-add-on.erase-a-run | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.erase-a-run.k.server-check | part-7-contracts/google-docs-add-on/erase-a-run.md | reads | row of google-docs-add-on.erase-a-run | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.erase-a-run.k.time | part-7-contracts/google-docs-add-on/erase-a-run.md | reads | row of google-docs-add-on.erase-a-run | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.erase-a-run.k.who-may | part-7-contracts/google-docs-add-on/erase-a-run.md | reads | row of google-docs-add-on.erase-a-run | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.erase-a-run.r.after-90-days-with-no-run | part-7-contracts/google-docs-add-on/erase-a-run.md | reads | row of google-docs-add-on.erase-a-run | t.35 |
| google-docs-add-on.erase-a-run.r.when-the-readers-account-is-removed | part-7-contracts/google-docs-add-on/erase-a-run.md | reads | row of google-docs-add-on.erase-a-run | t.35 |
| google-docs-add-on.history.run | part-7-contracts/google-docs-add-on/00-about.md | reads | history rule of google-docs-add-on; history row written by google-docs-add-on.run-playbook; history row written by google-docs-add-on.apply-suggestion; history row written by google-docs-add-on.undo-suggestion; history row written by google-docs-add-on.settle-their-suggestion | t.37 |
| google-docs-add-on.keep.a-run-and-the-document-text | part-7-contracts/google-docs-add-on/00-about.md | reads | keep rule of google-docs-add-on | t.13, t.38 |
| google-docs-add-on.refine-suggestion | part-7-contracts/google-docs-add-on/refine-suggestion.md | reads | seed; seed action | t.30, t.36 |
| google-docs-add-on.refine-suggestion.k.copy | part-7-contracts/google-docs-add-on/refine-suggestion.md | reads | row of google-docs-add-on.refine-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.refine-suggestion.k.deleted-link | part-7-contracts/google-docs-add-on/refine-suggestion.md | reads | row of google-docs-add-on.refine-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.refine-suggestion.k.empty-input | part-7-contracts/google-docs-add-on/refine-suggestion.md | reads | row of google-docs-add-on.refine-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.refine-suggestion.k.outside | part-7-contracts/google-docs-add-on/refine-suggestion.md | reads | row of google-docs-add-on.refine-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.refine-suggestion.k.read-cap | part-7-contracts/google-docs-add-on/refine-suggestion.md | reads | row of google-docs-add-on.refine-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.refine-suggestion.k.same-time | part-7-contracts/google-docs-add-on/refine-suggestion.md | reads | row of google-docs-add-on.refine-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.refine-suggestion.k.server-check | part-7-contracts/google-docs-add-on/refine-suggestion.md | reads | row of google-docs-add-on.refine-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.refine-suggestion.k.time | part-7-contracts/google-docs-add-on/refine-suggestion.md | reads | row of google-docs-add-on.refine-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.refine-suggestion.k.who-may | part-7-contracts/google-docs-add-on/refine-suggestion.md | reads | row of google-docs-add-on.refine-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.refine-suggestion.r.edit-with-ai-rewrites-the-card | part-7-contracts/google-docs-add-on/refine-suggestion.md | reads | row of google-docs-add-on.refine-suggestion | t.30 |
| google-docs-add-on.run-playbook | part-7-contracts/google-docs-add-on/run-playbook.md | reads | seed; seed action | t.10, t.12, t.36 |
| google-docs-add-on.run-playbook.k.copy | part-7-contracts/google-docs-add-on/run-playbook.md | reads | row of google-docs-add-on.run-playbook | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.run-playbook.k.deleted-link | part-7-contracts/google-docs-add-on/run-playbook.md | reads | row of google-docs-add-on.run-playbook | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.run-playbook.k.empty-input | part-7-contracts/google-docs-add-on/run-playbook.md | reads | row of google-docs-add-on.run-playbook | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.run-playbook.k.input-while-busy | part-7-contracts/google-docs-add-on/run-playbook.md | reads | row of google-docs-add-on.run-playbook | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.run-playbook.k.outside | part-7-contracts/google-docs-add-on/run-playbook.md | reads | row of google-docs-add-on.run-playbook | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.run-playbook.k.outside-must-not-hold | part-7-contracts/google-docs-add-on/run-playbook.md | reads | row of google-docs-add-on.run-playbook | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.run-playbook.k.outside-value | part-7-contracts/google-docs-add-on/run-playbook.md | reads | row of google-docs-add-on.run-playbook | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.run-playbook.k.read-cap | part-7-contracts/google-docs-add-on/run-playbook.md | reads | row of google-docs-add-on.run-playbook | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.run-playbook.k.same-time | part-7-contracts/google-docs-add-on/run-playbook.md | reads | row of google-docs-add-on.run-playbook | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.run-playbook.k.server-check | part-7-contracts/google-docs-add-on/run-playbook.md | reads | row of google-docs-add-on.run-playbook | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.run-playbook.k.time | part-7-contracts/google-docs-add-on/run-playbook.md | reads | row of google-docs-add-on.run-playbook | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.run-playbook.k.who-may | part-7-contracts/google-docs-add-on/run-playbook.md | reads | row of google-docs-add-on.run-playbook | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.run-playbook.r.a-long-run-is-heard-clause-by-clause | part-7-contracts/google-docs-add-on/run-playbook.md | reads | row of google-docs-add-on.run-playbook | t.15 |
| google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does | part-7-contracts/google-docs-add-on/run-playbook.md | changes | row of google-docs-add-on.run-playbook; the code must change to follow it (d.07) | t.10, t.11, t.12 |
| google-docs-add-on.run-playbook.r.go-to-clause | part-7-contracts/google-docs-add-on/run-playbook.md | reads | row of google-docs-add-on.run-playbook | t.17 |
| google-docs-add-on.run-playbook.r.no-playbook-to-run | part-7-contracts/google-docs-add-on/run-playbook.md | reads | row of google-docs-add-on.run-playbook | t.12 |
| google-docs-add-on.run-playbook.r.one-run-at-a-time-in-a-sidebar | part-7-contracts/google-docs-add-on/run-playbook.md | reads | row of google-docs-add-on.run-playbook | t.16 |
| google-docs-add-on.run-playbook.r.the-document-cannot-be-read | part-7-contracts/google-docs-add-on/run-playbook.md | reads | row of google-docs-add-on.run-playbook | t.12 |
| google-docs-add-on.run-playbook.r.the-word-panes-list-extras | part-7-contracts/google-docs-add-on/run-playbook.md | reads | row of google-docs-add-on.run-playbook | t.12 |
| google-docs-add-on.run-playbook.r.what-the-document-text-is-sent-to | part-7-contracts/google-docs-add-on/run-playbook.md | reads | row of google-docs-add-on.run-playbook | t.13, t.38 |
| google-docs-add-on.run-playbook.r.where-a-run-is-kept | part-7-contracts/google-docs-add-on/run-playbook.md | changes | row of google-docs-add-on.run-playbook; the code must change to follow it (d.04) | t.14 |
| google-docs-add-on.settle-their-suggestion | part-7-contracts/google-docs-add-on/settle-their-suggestion.md | reads | seed; seed action | t.28, t.36 |
| google-docs-add-on.settle-their-suggestion.k.copy | part-7-contracts/google-docs-add-on/settle-their-suggestion.md | reads | row of google-docs-add-on.settle-their-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.settle-their-suggestion.k.deleted-link | part-7-contracts/google-docs-add-on/settle-their-suggestion.md | reads | row of google-docs-add-on.settle-their-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.settle-their-suggestion.k.empty-input | part-7-contracts/google-docs-add-on/settle-their-suggestion.md | reads | row of google-docs-add-on.settle-their-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.settle-their-suggestion.k.input-while-busy | part-7-contracts/google-docs-add-on/settle-their-suggestion.md | reads | row of google-docs-add-on.settle-their-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.settle-their-suggestion.k.outside | part-7-contracts/google-docs-add-on/settle-their-suggestion.md | reads | row of google-docs-add-on.settle-their-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.settle-their-suggestion.k.outside-must-not-hold | part-7-contracts/google-docs-add-on/settle-their-suggestion.md | reads | row of google-docs-add-on.settle-their-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.settle-their-suggestion.k.outside-value | part-7-contracts/google-docs-add-on/settle-their-suggestion.md | reads | row of google-docs-add-on.settle-their-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.settle-their-suggestion.k.read-only | part-7-contracts/google-docs-add-on/settle-their-suggestion.md | reads | row of google-docs-add-on.settle-their-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.settle-their-suggestion.k.same-time | part-7-contracts/google-docs-add-on/settle-their-suggestion.md | reads | row of google-docs-add-on.settle-their-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.settle-their-suggestion.k.server-check | part-7-contracts/google-docs-add-on/settle-their-suggestion.md | reads | row of google-docs-add-on.settle-their-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.settle-their-suggestion.k.time | part-7-contracts/google-docs-add-on/settle-their-suggestion.md | reads | row of google-docs-add-on.settle-their-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.settle-their-suggestion.k.who-may | part-7-contracts/google-docs-add-on/settle-their-suggestion.md | reads | row of google-docs-add-on.settle-their-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.settle-their-suggestion.r.a-suggestion-already-gone | part-7-contracts/google-docs-add-on/settle-their-suggestion.md | reads | row of google-docs-add-on.settle-their-suggestion | n/a: no code reads or writes this row yet |
| google-docs-add-on.settle-their-suggestion.r.accept-changes-in-the-doc | part-7-contracts/google-docs-add-on/settle-their-suggestion.md | reads | row of google-docs-add-on.settle-their-suggestion | t.28 |
| google-docs-add-on.settle-their-suggestion.r.undo-an-accept | part-7-contracts/google-docs-add-on/settle-their-suggestion.md | reads | row of google-docs-add-on.settle-their-suggestion | t.29 |
| google-docs-add-on.sign-in | part-7-contracts/google-docs-add-on/sign-in.md | reads | seed; seed action | t.07, t.08 |
| google-docs-add-on.sign-in.k.copy | part-7-contracts/google-docs-add-on/sign-in.md | reads | row of google-docs-add-on.sign-in | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.sign-in.k.deleted-link | part-7-contracts/google-docs-add-on/sign-in.md | reads | row of google-docs-add-on.sign-in | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.sign-in.k.empty-input | part-7-contracts/google-docs-add-on/sign-in.md | reads | row of google-docs-add-on.sign-in | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.sign-in.k.input-while-busy | part-7-contracts/google-docs-add-on/sign-in.md | reads | row of google-docs-add-on.sign-in | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.sign-in.k.outside | part-7-contracts/google-docs-add-on/sign-in.md | reads | row of google-docs-add-on.sign-in | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.sign-in.k.outside-must-not-hold | part-7-contracts/google-docs-add-on/sign-in.md | reads | row of google-docs-add-on.sign-in | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.sign-in.k.outside-value | part-7-contracts/google-docs-add-on/sign-in.md | reads | row of google-docs-add-on.sign-in | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.sign-in.k.same-time | part-7-contracts/google-docs-add-on/sign-in.md | reads | row of google-docs-add-on.sign-in | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.sign-in.k.server-check | part-7-contracts/google-docs-add-on/sign-in.md | reads | row of google-docs-add-on.sign-in | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.sign-in.k.time | part-7-contracts/google-docs-add-on/sign-in.md | reads | row of google-docs-add-on.sign-in | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.sign-in.k.who-may | part-7-contracts/google-docs-add-on/sign-in.md | reads | row of google-docs-add-on.sign-in | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.sign-in.r.a-signed-out-sidebar | part-7-contracts/google-docs-add-on/sign-in.md | reads | row of google-docs-add-on.sign-in | n/a: no code reads or writes this row yet |
| google-docs-add-on.sign-in.r.signs-in-as-the-pm-settles | part-7-contracts/google-docs-add-on/sign-in.md | changes | row of google-docs-add-on.sign-in; the code must change to follow it (d.05) | t.07, t.08 |
| google-docs-add-on.undo-suggestion | part-7-contracts/google-docs-add-on/undo-suggestion.md | reads | seed; seed action | t.26, t.36 |
| google-docs-add-on.undo-suggestion.k.copy | part-7-contracts/google-docs-add-on/undo-suggestion.md | reads | row of google-docs-add-on.undo-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.undo-suggestion.k.deleted-link | part-7-contracts/google-docs-add-on/undo-suggestion.md | reads | row of google-docs-add-on.undo-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.undo-suggestion.k.empty-input | part-7-contracts/google-docs-add-on/undo-suggestion.md | reads | row of google-docs-add-on.undo-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.undo-suggestion.k.input-while-busy | part-7-contracts/google-docs-add-on/undo-suggestion.md | reads | row of google-docs-add-on.undo-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.undo-suggestion.k.outside | part-7-contracts/google-docs-add-on/undo-suggestion.md | reads | row of google-docs-add-on.undo-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.undo-suggestion.k.outside-must-not-hold | part-7-contracts/google-docs-add-on/undo-suggestion.md | reads | row of google-docs-add-on.undo-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.undo-suggestion.k.outside-value | part-7-contracts/google-docs-add-on/undo-suggestion.md | reads | row of google-docs-add-on.undo-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.undo-suggestion.k.same-time | part-7-contracts/google-docs-add-on/undo-suggestion.md | reads | row of google-docs-add-on.undo-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.undo-suggestion.k.server-check | part-7-contracts/google-docs-add-on/undo-suggestion.md | reads | row of google-docs-add-on.undo-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.undo-suggestion.k.time | part-7-contracts/google-docs-add-on/undo-suggestion.md | reads | row of google-docs-add-on.undo-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.undo-suggestion.k.who-may | part-7-contracts/google-docs-add-on/undo-suggestion.md | reads | row of google-docs-add-on.undo-suggestion | n/a: a case row; the rule it names carries the claim |
| google-docs-add-on.undo-suggestion.r.after-an-accept | part-7-contracts/google-docs-add-on/undo-suggestion.md | reads | row of google-docs-add-on.undo-suggestion | t.27 |
| google-docs-add-on.undo-suggestion.r.undo-takes-the-apply-back | part-7-contracts/google-docs-add-on/undo-suggestion.md | reads | row of google-docs-add-on.undo-suggestion | t.26 |
| screen.google-docs-sidebar.add-comment | screens/part-7-contracts.md | reads | control calls google-docs-add-on.apply-suggestion | t.25 |
| screen.google-docs-sidebar.add-missing | screens/part-7-contracts.md | reads | control calls google-docs-add-on.apply-suggestion | t.24 |
| screen.google-docs-sidebar.apply-tracked | screens/part-7-contracts.md | reads | control calls google-docs-add-on.apply-suggestion | t.18 |
| screen.google-docs-sidebar.apply-untracked | screens/part-7-contracts.md | reads | control calls google-docs-add-on.apply-suggestion | t.18 |
| screen.google-docs-sidebar.apply-with-comment | screens/part-7-contracts.md | reads | control calls google-docs-add-on.apply-suggestion | t.18 |
| screen.google-docs-sidebar.ask-card-apply | screens/part-7-contracts.md | reads | control calls google-docs-add-on.apply-suggestion | t.31 |
| screen.google-docs-sidebar.ask-card-undo | screens/part-7-contracts.md | reads | control calls google-docs-add-on.undo-suggestion | t.26 |
| screen.google-docs-sidebar.ask-send | screens/part-7-contracts.md | reads | control calls google-docs-add-on.ask-clavia | t.31 |
| screen.google-docs-sidebar.dismiss | screens/part-7-contracts.md | reads | control calls google-docs-add-on.run-playbook | t.12 |
| screen.google-docs-sidebar.edit-with-ai | screens/part-7-contracts.md | reads | control calls google-docs-add-on.refine-suggestion | t.30 |
| screen.google-docs-sidebar.filter | screens/part-7-contracts.md | reads | control calls google-docs-add-on.run-playbook | t.12 |
| screen.google-docs-sidebar.go-to-clause | screens/part-7-contracts.md | reads | control calls google-docs-add-on.run-playbook | t.17 |
| screen.google-docs-sidebar.rerun | screens/part-7-contracts.md | reads | control calls google-docs-add-on.run-playbook | t.12 |
| screen.google-docs-sidebar.run | screens/part-7-contracts.md | reads | control calls google-docs-add-on.run-playbook | t.12 |
| screen.google-docs-sidebar.run-another | screens/part-7-contracts.md | reads | control calls google-docs-add-on.run-playbook | t.12 |
| screen.google-docs-sidebar.sign-in | screens/part-7-contracts.md | reads | control calls google-docs-add-on.sign-in | t.07 |
| screen.google-docs-sidebar.their-accept | screens/part-7-contracts.md | reads | control calls google-docs-add-on.settle-their-suggestion | t.28 |
| screen.google-docs-sidebar.undo | screens/part-7-contracts.md | reads | control calls google-docs-add-on.undo-suggestion | t.26 |
| google-docs-add-on.r.opens-from-the-add-on-menu | part-7-contracts/google-docs-add-on/00-about.md | reads | added by reader: an always-true rule of the add-on the code builds (Code.gs onOpen) | t.01 |
| google-docs-add-on.r.who-may-use-the-sidebar | part-7-contracts/google-docs-add-on/00-about.md | reads | added by reader: the review automation the sidebar calls checks the Legal role | t.05 |
| google-docs-add-on.r.how-it-is-installed | part-7-contracts/google-docs-add-on/00-about.md | reads | added by reader: the install route of the add-on the code is | n/a: Google keeps the install (PUBLISHING.md); no code decides it |
| google-docs-add-on.r.how-customers-domains-get-it | part-7-contracts/google-docs-add-on/00-about.md | reads | added by reader: the install route for customers, split from how-it-is-installed | n/a: waits on the PM; no code decides it |
| google-docs-add-on.r.what-it-may-reach-in-google | part-7-contracts/google-docs-add-on/00-about.md | changes | added by reader: appsscript.json lists the scopes this rule settles; the code must change to follow it (d.01) | t.02, t.03 |
| google-docs-add-on.r.google-may-frame-the-app | part-7-contracts/google-docs-add-on/00-about.md | changes | added by reader: the sidebar frames the /gdocs page; config.ts lists who may frame it; the code must change to follow it (d.08) | t.06 |
| google-docs-add-on.r.the-pane-fits-the-sidebar | part-7-contracts/google-docs-add-on/00-about.md | reads | added by reader: GoogleDocsPaneFrame fits the Word pane to the sidebar | t.09 |
| google-docs-add-on.f.scopes | part-7-contracts/google-docs-add-on/00-about.md | changes | added by reader: the manifest oauthScopes is this field; the code must change to follow it (d.01) | t.02, t.03 |
| google-docs-add-on.f.menu-entry | part-7-contracts/google-docs-add-on/00-about.md | reads | added by reader: Code.gs onOpen writes this menu entry | t.01 |
| screen.google-docs-sidebar | screens/part-7-contracts.md | reads | added by reader: the screen GoogleDocsPane.tsx draws | t.12, t.36 |
| screen.google-docs-sidebar.open-clavia | screens/part-7-contracts.md | reads | added by reader: Code.gs addItem Open Clavia | t.01 |
| screen.google-docs-sidebar.playbook-pick | screens/part-7-contracts.md | reads | added by reader: the Word pane picker, drawn unchanged | t.12 |
| screen.google-docs-sidebar.position-pick | screens/part-7-contracts.md | reads | added by reader: the Word card position pick, drawn unchanged | t.12 |
| screen.google-docs-sidebar.tab-playbook | screens/part-7-contracts.md | reads | added by reader: WordTabBar at the sidebar foot | t.12 |
| screen.google-docs-sidebar.tab-ask | screens/part-7-contracts.md | reads | added by reader: WordTabBar at the sidebar foot | t.31 |
| screen.google-docs-sidebar.ask-skill-library | screens/part-7-contracts.md | reads | added by reader: the Ask composer drawn by AskScreen | t.34 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe2:Code.gs | n/a | n/a | yes | added by reader: the add-on server side: menu, sidebar, the Docs calls and their allow-list, selection, the token |
| fe2:Sidebar.html | n/a | n/a | yes | added by reader: the sidebar frame and its relay to Code.gs, for the app origin only |
| fe2:appsscript.json | n/a | n/a | yes | added by reader: the manifest: the Docs service and the four oauthScopes |
| fe2:README.md | n/a | n/a | yes | added by reader: the setup notes; says the manifest still lists two scopes the decision does not ask for |
| fe2:PUBLISHING.md | n/a | n/a | yes | added by reader: how the add-on is published; the scopes and their Google labels |
| fe:gdocs/GoogleDocsPane.tsx | n/a | n/a | yes | added by reader: the /gdocs page: the two tabs, not-connected state, the 300 px frame |
| fe:gdocs/useSidebar.ts | n/a | n/a | yes | added by reader: the hello with the sidebar and the token sent on platform calls |
| fe:gdocs/useGoogleDocsHost.ts | n/a | n/a | yes | added by reader: the host, made once per transport |
| fe:gdocs/googleDocsHost.ts | n/a | n/a | yes | added by reader: the Google host: reads, apply, undo, accept, the accept copies in memory |
| fe:gdocs/config.ts | n/a | n/a | yes | added by reader: the allowed sidebar origins, empty by default |
| fe:gdocs/bridge/googleDocsBridge.ts | n/a | n/a | yes | added by reader: document text, go to clause, select a paragraph |
| fe:gdocs/bridge/postMessageTransport.ts | n/a | n/a | yes | added by reader: the calls to the sidebar and their time limits |
| fe:gdocs/bridge/protocol.ts | n/a | n/a | yes | added by reader: the op names the sidebar relays |
| fe:gdocs/bridge/transport.ts | n/a | n/a | yes | added by reader: the transport type and its error |
| fe:gdocs/engine/apply.ts | n/a | n/a | yes | added by reader: apply three ways, add, comment on an applied clause, revision retry |
| fe:gdocs/engine/locate.ts | n/a | n/a | yes | added by reader: find the clause; refuse across a cell, tab or header; changed since the run |
| fe:gdocs/engine/requests/build.ts | n/a | n/a | yes | added by reader: every request; where a suggestion is held back |
| fe:gdocs/engine/requests/mapOps.ts | n/a | n/a | yes | added by reader: edits to Docs indexes |
| fe:gdocs/engine/docsApi.ts | n/a | n/a | yes | added by reader: the Docs request kinds; those suggest mode refuses |
| fe:gdocs/engine/errors.ts | n/a | n/a | yes | added by reader: what a Google refusal means for the card |
| fe:gdocs/engine/flags.ts | n/a | n/a | yes | added by reader: undo after accept and after untracked, both off |
| fe:gdocs/engine/undo.ts | n/a | n/a | yes | added by reader: undo of the sidebar own apply |
| fe:gdocs/engine/settle.ts | n/a | n/a | yes | added by reader: accept the other side suggestions; undo from the copy |
| fe:gdocs/engine/restore.ts | n/a | n/a | yes | added by reader: the saved copy for a flagged undo |
| fe:gdocs/engine/outcome.ts | n/a | n/a | yes | added by reader: the apply result as the card record |
| fe:gdocs/engine/types.ts | n/a | n/a | yes | added by reader: the Google codes as Word codes |
| fe:gdocs/engine/model/readModel.ts | n/a | n/a | yes | added by reader: the Doc as paragraphs: tabs, headers, footers, table cells |
| fe:gdocs/engine/model/docText.ts | n/a | n/a | yes | added by reader: the run text: body paragraphs only |
| fe:gdocs/engine/model/views.ts | n/a | n/a | yes | added by reader: current and display text of a paragraph |
| fe:gdocs/engine/model/sections.ts | n/a | n/a | yes | added by reader: section numbers counted by the sidebar |
| fe:gdocs/signIn/sidebarSignIn.ts | n/a | n/a | yes | added by reader: pop-up sign-in, the token header, the page copy of the token |
| fe:gdocs/signIn/GoogleDocsSignIn.tsx | n/a | n/a | yes | added by reader: the sign-in screen |
| fe:gdocs/signIn/GoogleSignedInPage.tsx | n/a | n/a | yes | added by reader: the pop-up landing page that posts the token back |
| fe:gdocs/ask/GoogleAsk.tsx | n/a | n/a | yes | added by reader: the Ask tab: chat tag, chat per Doc, the tools |
| fe:gdocs/ask/googleAskAccess.ts | n/a | n/a | yes | added by reader: the Ask tools on the Google Doc, read retried once |
| fe:gdocs/ask/googleTurnContext.ts | n/a | n/a | yes | added by reader: the context blocks each turn carries |
| fe:gdocs/ask/googleWebDoc.ts | n/a | n/a | yes | added by reader: the Doc as the Ask tools read it |
| fe:gdocs/ask/googleVerifyDoc.ts | n/a | n/a | yes | added by reader: verify_doc on the Google Doc |
| fe:documentHost/web/askTools.ts | n/a | n/a | yes | added by reader: the request document Ask tools the sidebar reuses |
| fe:documentHost/web/clientTools.ts | n/a | n/a | yes | added by reader: how the copilot tools are served |
| fe:review/session/useReviewSession.ts | n/a | n/a | yes | added by reader: the run: text sent, source, progress polled, one run at a time |
| fe:review/logic/documentHash.ts | n/a | n/a | yes | added by reader: the document identity and runSource |
| fe:review/logic/wordRecords.ts | n/a | n/a | yes | added by reader: when Accept changes is drawn |
| fe:review/PlaybookReviewScreen.tsx | n/a | n/a | yes | added by reader: the Playbook tab, shared with the Word pane |
| fe:data/wordPlaybooks.ts | n/a | n/a | yes | added by reader: the review and refine automations and the review lookup |
| fe:data/wordAsk.ts | n/a | n/a | yes | added by reader: which chats the app History leaves out |
| fe:word/unapplied/unapplied.ts | n/a | n/a | yes | added by reader: the card lines for the Google codes |
| be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_45.json | 45 | 45 | yes | added by reader: LB review.analyse_document: Legal role gate, source word or request |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Code.gs adds one item, Open Clavia, to the add-on's menu on every Google Doc it opens, and it opens the Clavia sidebar. | google-docs-add-on.r.opens-from-the-add-on-menu | fe2:Code.gs "createAddonMenu().addItem('Open Clavia', 'showSidebar')" | yes |
| t.02 | The manifest asks Google for four scopes: documents.currentonly, script.container.ui, drive.file and documents. The two the decision does not name, documents.currentonly and drive.file, are still listed. | google-docs-add-on.r.what-it-may-reach-in-google | fe2:appsscript.json "\"oauthScopes\": [" · fe2:README.md "also lists `documents.currentonly` and `drive.file`, which the decision does not ask for" | no |
| t.03 | The add-on's server side reads and writes the Doc only through the Docs service and DocumentApp. A grep of Code.gs for DriveApp, Drive. and UrlFetchApp finds nothing, so no call needs drive.file. | google-docs-add-on.f.scopes | fe2:Code.gs "return Docs.Documents.get(docId_(), picked);" · fe2:Code.gs "return Docs.Documents.batchUpdate(body, docId_());" | yes |
| t.05 | The review automation the sidebar's Run calls lets a person through only when they hold a Legal side role, read on the server on every call. | google-docs-add-on.r.who-may-use-the-sidebar | be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_45.json "a Legal user holds a Legal side role named in legal_intake_settings.legalAccess" | yes |
| t.06 | Only a sidebar origin on an exact allowed list may drive the page; both lists are empty by default, so with none listed every hello is refused and the pane shows Clavia is not connected. | google-docs-add-on.r.google-may-frame-the-app | fe:gdocs/config.ts "Both are empty by default, and with no origin listed every hello is refused" · fe:gdocs/useSidebar.ts "setState({ status: 'no-sidebar' })" · fe:gdocs/GoogleDocsPane.tsx "<SidebarNotConnected />" | not-in-book |
| t.07 | Sign in opens a pop-up on the app's own login page; the token it hands back is kept by the add-on for the Google user in user properties. | google-docs-add-on.sign-in.r.signs-in-as-the-pm-settles | fe:gdocs/signIn/sidebarSignIn.ts "win.open(url, 'clavia-gdocs-signin'" · fe2:Code.gs "PropertiesService.getUserProperties().setProperty(TOKEN_KEY, token);" | yes |
| t.08 | The page also keeps its own copy of the token in the browser's local storage of the Google Docs frame, and uses that copy when the add-on holds none. | google-docs-add-on.sign-in.r.signs-in-as-the-pm-settles | fe:gdocs/signIn/sidebarSignIn.ts "export const TOKEN_STORE_KEY = 'clavia-gdocs-at'" · fe:gdocs/signIn/sidebarSignIn.ts "return typeof window === 'undefined' ? null : window.localStorage" · fe:gdocs/useSidebar.ts "const kept = hello.token ?? tokenInFrame()" | no |
| t.09 | The sidebar draws the Word pane's page fitted to Google's 300 px sidebar. | google-docs-add-on.r.the-pane-fits-the-sidebar | fe:gdocs/GoogleDocsPane.tsx "fitted to Google's 300 px sidebar" · fe:gdocs/GoogleDocsPane.tsx "className={`word-pane gdocs-pane relative flex min-h-0 flex-col" | yes |
| t.10 | The text a run sends to the analysis is read with every suggestion shown as accepted, from the body of every tab. | google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does | fe:gdocs/bridge/googleDocsBridge.ts "suggestionsViewMode: 'PREVIEW_SUGGESTIONS_ACCEPTED'" · fe:gdocs/engine/model/docText.ts "return bodyParagraphs(model)" | yes |
| t.11 | A clause inside a table is read cell by cell: each paragraph of each cell is its own line of the run's text, tagged with its cell; headers and footers are left out of the text. | none | fe:gdocs/engine/model/readModel.ts "walk(cell.content, { ...at, cell:" · fe:gdocs/engine/model/docText.ts "return bodyParagraphs(model)" | not-in-book |
| t.12 | The Playbook tab is the Word pane's PlaybookReviewScreen, unchanged, on the Google host: its picker, Run, Re-run, Run another, risk bar, filter, dismiss, empty and failed states are the Word pane's. | google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does | fe:gdocs/GoogleDocsPane.tsx "{isPlaybook ? (children ?? <PlaybookReviewScreen />) : <GoogleAsk transport={transport} />}" | yes |
| t.13 | A run sends the document's text, title, address and hash to the review automation for that run. | google-docs-add-on.run-playbook.r.what-the-document-text-is-sent-to | fe:review/session/useReviewSession.ts "const contractKey = await reviewDocument({ documentText, playbook_key: row.id, ...identity, ...named })" | yes |
| t.14 | A run from Google is stored with source word, as a Word add-in run: the Google host names the Doc only by title and address, so runSource adds no source and the page falls back to word, and the review automation takes only word or request, word when none is sent. | google-docs-add-on.run-playbook.r.where-a-run-is-kept | fe:gdocs/googleDocsHost.ts "url: `https://docs.google.com/document/d/${document.documentId}/edit`" · fe:review/logic/documentHash.ts "source: 'request' as const," · fe:review/session/useReviewSession.ts "runFrom = named.source ?? 'word'" · be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_45.json "source must be word or request" · be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_45.json "if (src.isEmpty()) src = 'word'" | no |
| t.15 | The run is started by the sidebar's page and its clauses are heard as each batch lands, never through one Apps Script call. | google-docs-add-on.run-playbook.r.a-long-run-is-heard-clause-by-clause | fe:review/session/useReviewSession.ts "findProgress: async () => {" | yes |
| t.16 | A second Run while one goes is refused in the same sidebar. | google-docs-add-on.run-playbook.r.one-run-at-a-time-in-a-sidebar | fe:review/session/useReviewSession.ts "if (pressed === 'refuse') return" | yes |
| t.17 | Go to clause finds the clause's paragraphs and puts Google Docs' selection on them; it writes nothing. | google-docs-add-on.run-playbook.r.go-to-clause | fe:gdocs/bridge/googleDocsBridge.ts "await (docs as DocsTransport).select(rangeOf(model.paragraphs[hit.first], model.paragraphs[hit.last]))" · fe2:Code.gs "var builder = doc.newRange();" | yes |
| t.18 | Apply as tracked change writes with writeMode SUGGEST, Apply without tracking writes a plain edit, and Apply with comment adds an anchored comment in a batch of its own. | google-docs-add-on.apply-suggestion.r.three-ways-to-apply | fe:gdocs/engine/requests/build.ts "...(suggest ? { writeMode: 'SUGGEST' as const } : {})," · fe:gdocs/engine/apply.ts "[commentRequest(whereOf(first), first.start, end, run.mode.commentText)]," | yes |
| t.19 | Every write is a Docs service call the add-on makes as the Google user who opened it, so suggestions and comments carry that user's name. | google-docs-add-on.apply-suggestion.r.under-whose-name | fe2:Code.gs "return Docs.Documents.batchUpdate(body, docId_());" | yes |
| t.20 | A clause inside a table cell is written as a suggestion like any other: the engine holds back a suggestion only in a header or a footer, and says a table cell is not on that list. | google-docs-add-on.apply-suggestion.r.where-a-suggestion-is-not-allowed | fe:gdocs/engine/requests/build.ts "const NO_SUGGEST_PLACES = new Set<Place>(['header', 'footer']);" · fe:gdocs/engine/requests/build.ts "A table cell is not on the list" | no |
| t.21 | Where a suggestion is not written, the card does not turn the two tracked choices off beforehand: the press is refused with a line to apply without tracking instead. | google-docs-add-on.apply-suggestion.r.where-a-suggestion-is-not-allowed | fe:gdocs/engine/apply.ts "const refusal = suggestRefusal(requests, located.region[0].place);" · fe:word/unapplied/unapplied.ts "Google Docs takes no suggestion here, so nothing was changed." | no |
| t.22 | An apply whose clause runs across two table cells, two tabs or a header's edge is refused, and nothing is written. | none | fe:gdocs/engine/locate.ts "paragraph.cell !== first.cell" · fe:gdocs/engine/locate.ts "The clause crosses a tab, a header or a table cell" | not-in-book |
| t.23 | An apply on a clause whose words changed since the run is refused with the reason, and nothing is written. | google-docs-add-on.apply-suggestion.r.a-changed-clause-is-refused | fe:gdocs/engine/locate.ts "code: 'changed-since'," | yes |
| t.24 | Add on a missing clause writes only new paragraphs after the one it follows, and refuses when that paragraph reads differently. | google-docs-add-on.apply-suggestion.r.add-a-missing-clause | fe:gdocs/engine/apply.ts "if (run.clause.addsAfter && !mapped.edits.every((edit) => !edit.deletes.length && edit.text.startsWith('\n'))) {" | yes |
| t.25 | Add comment on a card already applied finds the applied wording and adds only the comment. | google-docs-add-on.apply-suggestion.r.add-comment-on-an-applied-clause | fe:gdocs/engine/apply.ts "trace.add('commentOnApplied', 'yes');" | yes |
| t.26 | Undo deletes the apply's own suggestions and its comment by the ids the apply kept; after Apply without tracking it writes nothing. | google-docs-add-on.undo-suggestion.r.undo-takes-the-apply-back | fe:gdocs/engine/requests/build.ts "...suggestionIds.map((suggestionId): DocsRequest => ({ deleteSuggestion: { suggestionId } }))," · fe:gdocs/engine/undo.ts "return finish({ code: 'untracked', reason: 'applied without tracking: nothing marks the change' });" | yes |
| t.27 | Once someone accepted the sidebar's suggestion, Undo answers accepted, writes nothing, and the record is marked accepted in the document, which hides Undo. | google-docs-add-on.undo-suggestion.r.after-an-accept | fe:gdocs/engine/undo.ts "return { code: 'accepted', reason: 'the suggestion was accepted in the document' }" · fe:gdocs/googleDocsHost.ts "records = { ...records, [clauseId]: { ...records[clauseId], acceptedInDocument: true } }" | yes |
| t.28 | Accept changes is drawn only where the analysis says accept, and accepts the other side's suggestions in the clause by id; no Reject is drawn. | google-docs-add-on.settle-their-suggestion.r.accept-changes-in-the-doc | fe:review/logic/wordRecords.ts "if (clause.recommendation?.toLowerCase() !== 'accept') return undefined" · fe:gdocs/engine/settle.ts "await docs.batchUpdate(settleRequests(acted, mode), writeControl(false, model.revisionId));" | yes |
| t.29 | Undo after Accept changes reads a copy of the clause kept in the sidebar's memory only. | google-docs-add-on.settle-their-suggestion.r.undo-an-accept | fe:gdocs/googleDocsHost.ts "const copies = new Map<string, SettleCopy>()" | yes |
| t.30 | Edit with AI is the Word pane's, on the same refine automation. | google-docs-add-on.refine-suggestion.r.edit-with-ai-rewrites-the-card | fe:data/wordPlaybooks.ts "export const REFINE_PLAYBOOK_CLAUSE = WORD_ADD_IN_REFINE_CLAUSE" · fe:gdocs/GoogleDocsPane.tsx "{isPlaybook ? (children ?? <PlaybookReviewScreen />) : <GoogleAsk transport={transport} />}" | yes |
| t.31 | Ask Clavia's propose tool only hands back a card; the tools that would edit the Doc directly are left out, so the person applies each card. | google-docs-add-on.ask-clavia.r.edits-come-as-clause-cards | fe:gdocs/ask/googleAskAccess.ts "if (tool.name === 'propose_doc_edits') return { ...tool, description: PROPOSE_ON_GOOGLE }" · fe:gdocs/ask/googleAskAccess.ts "the direct-edit ones stay out" | yes |
| t.32 | An Ask chat from the sidebar is tagged GOOGLE_DOCS and kept for the Doc's address only, so the app's History, which lists only untagged, new_chat and playbook chats, leaves it out. | google-docs-add-on.ask-clavia.r.where-the-chat-is-kept | fe:gdocs/ask/GoogleAsk.tsx "export const GOOGLE_CHAT_SOURCE = 'GOOGLE_DOCS'" · fe:gdocs/ask/GoogleAsk.tsx "keepOnlyThisDocumentsChat(GOOGLE_CHAT_KEY, doc.url)" · fe:data/wordAsk.ts "Word chats are tagged `EXTENSION` (AskScreen), so they stay out of the app's History" | yes |
| t.33 | A document tool's read that fails is asked once more; a call Google does not answer is given up after 30 seconds for a read and 60 for a write. | google-docs-add-on.ask-clavia.r.a-document-tool-that-fails-or-stalls | fe:gdocs/ask/googleAskAccess.ts "const document = await docs.get(INLINE).catch(() => docs.get(INLINE))" · fe:gdocs/bridge/postMessageTransport.ts "export const DEFAULT_TIMEOUTS: Timeouts = { hello: 10_000, read: 30_000, write: 60_000 }" | yes |
| t.34 | While the Ask tab is open, the selected words are asked for every 2 seconds, one Apps Script call each, so they can ride on the next question. | google-docs-add-on.ask-clavia.r.the-word-ask-tabs-way | fe:gdocs/GoogleDocsPane.tsx "const SELECTION_EVERY_MS = 2000" · fe:gdocs/googleDocsHost.ts "onSelection: sharedSelection(bridge.selectionText, options.selectionEveryMs ?? SELECTION_EVERY_MS)," | yes |
| t.35 | No erase of Google Docs runs is built: no automation picks runs by a Google source, and since every Google run is stored as word (t.14) there is no Google source to pick by. | google-docs-add-on.erase-a-run | be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_45.json "source must be word or request" | yes |
| t.36 | The sidebar's actions are built on this branch: sign in, run, go to clause, apply three ways, add, add comment, undo, accept changes, Edit with AI and Ask Clavia, while the thing page says nothing of it is built and every action page says ours: no-code-yet. | google-docs-add-on | fe:gdocs/GoogleDocsPane.tsx "{isPlaybook ? (children ?? <PlaybookReviewScreen />) : <GoogleAsk transport={transport} />}" · fe:gdocs/googleDocsHost.ts "apply: async (args) => (watched ? applyClause" | no |
| t.37 | The sidebar writes no history row of the app's own: apply, undo and accept go to the Google engine only. A grep of gdocs/ for activity and history finds only the Ask history drawer. | google-docs-add-on.history.run | fe:gdocs/googleDocsHost.ts "apply: async (args) => (watched ? applyClause" | yes |
| t.38 | The page keeps the text a run read in its own memory, to tell later whether a clause changed since the run; it is not stored. | google-docs-add-on.keep.a-run-and-the-document-text | fe:review/session/useReviewSession.ts "keepSessionReading(sessionKey, row.id, documentText)" | yes |
| t.39 | Ask Clavia's document tools are the request document's tools under the same names, each read from the open Google Doc through the sidebar. | google-docs-add-on.ask-clavia.r.clavia-answers-from-the-google-doc | fe:gdocs/ask/googleAskAccess.ts "...ASK_TOOLS.map((tool) => {" · fe:gdocs/ask/googleAskAccess.ts "const document = await docs.get(INLINE).catch(() => docs.get(INLINE))" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json has no JSON id path; read where an apply keeps Google ids (apply.ts details) and grepped review/session and word/engine for sessionStorage and localStorage | 1 |
| used-by | grepped app/src/gdocs and gdocs-addon for used_by and in-use checks; none | 0 |
| history | grepped app/src/gdocs for activity and history writes; only the Ask history drawer; the run path writes OBJ_lb_contract rows, which are the run, not history | 0 |
| timer | grepped gdocs for setInterval and setTimeout; grepped backend automations for a Google run erase (90 days); found the selection poll, no erase | 1 |
| shared-code | read what GoogleDocsPane, googleDocsHost and the engine import from word/, review/ and data/ | 2 |
| copy | read the comments that say keep two in step (Code.gs, Sidebar.html, protocol.ts, docsApi.ts) | 1 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | apply record | Google suggestion and comment | `details.suggestionIds[]`, `details.commentIds[]` in the sidebar's records, memory only | a reload loses the ids, so Undo is gone; Undo deletes only by these ids | google-docs-add-on.undo-suggestion.r.undo-takes-the-apply-back | fe:gdocs/engine/apply.ts "const ids = run.mode.track ? createdIds(reply) : [];" |
| h.02 | timer | Ask tab | Apps Script | selection poll every 2 s while the Ask tab is open | each poll is one Apps Script call on the person's quota | google-docs-add-on.ask-clavia.r.the-word-ask-tabs-way | fe:gdocs/GoogleDocsPane.tsx "const SELECTION_EVERY_MS = 2000" |
| h.03 | shared-code | Word pane | Google sidebar | PlaybookReviewScreen, useReviewSession, word/engine | a change to the Word pane changes the Google sidebar too | google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does | fe:gdocs/GoogleDocsPane.tsx "{isPlaybook ? (children ?? <PlaybookReviewScreen />) : <GoogleAsk transport={transport} />}" |
| h.04 | shared-code | review automation | Google run | OBJ_lb_contract `source`, one automation for Word, request and Google runs | a Google run cannot be told from a Word run by source; an erase by source google finds none | google-docs-add-on.run-playbook.r.where-a-run-is-kept | be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_45.json "source must be word or request" |
| h.05 | copy | Code.gs REQUEST_KINDS and Sidebar.html OPS | docsApi.ts and protocol.ts | two hand-kept lists | a request kind or op added on one side only is refused or never relayed | google-docs-add-on.r.what-it-may-reach-in-google | fe2:Code.gs "refuse_(400, 'Clavia does not make that change: '" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.02 | google-docs-add-on.r.what-it-may-reach-in-google | ask Google for `documents` and `script.container.ui`, and no wider scope (f.scopes lists the same two) | the manifest also lists documents.currentonly and drive.file | wrong-fact |
| d.02 | t.20 | google-docs-add-on.apply-suggestion.r.where-a-suggestion-is-not-allowed | its example x.a-clause-in-a-table-column: a clause in a table column is where Google allows no suggestion, so the two tracked choices are off | writes a suggestion into a table cell; only headers and footers are held back | wrong-fact |
| d.03 | t.21 | google-docs-add-on.apply-suggestion.r.where-a-suggestion-is-not-allowed | turn Apply as tracked change and Apply with comment off on that card, with the reason | both stay on; the press is refused after it, with a line to apply without tracking | wrong-fact |
| d.04 | t.14 | google-docs-add-on.run-playbook.r.where-a-run-is-kept | one OBJ_lb_contract per reader, Google document and playbook, marked source google | the run is stored with source word; the review automation takes only word or request | wrong-fact |
| d.05 | t.08 | google-docs-add-on.sign-in.r.signs-in-as-the-pm-settles | a token the add-on keeps for the sidebar's calls | the add-on keeps it, and the page also keeps a copy in the Google Docs frame's local storage | wrong-fact |
| d.07 | t.11 | google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does | nothing on how a table, its cells, a header or a footer is read | each table cell's paragraphs are lines of the run's text; headers and footers are left out | missing-in-book |
| d.08 | t.06 | google-docs-add-on.r.google-may-frame-the-app | Google's pages may frame the app, app-wide; nothing on which sidebars may drive it | only exact listed sidebar origins may drive the page; the lists are empty by default, so the pane shows not connected | missing-in-book |
| d.09 | t.22 | google-docs-add-on.apply-suggestion.r.where-a-suggestion-is-not-allowed | nothing on a clause spread over two table cells, tabs or a header's edge | such an apply is refused and nothing is written | missing-in-book |
| d.10 | t.36 | google-docs-add-on | nothing of it is built; every action is ours: no-code-yet | the sidebar's actions are built on this branch (only erase-a-run is not) | wrong-fact |

## 7. Already true?
Answer: part
- Most of the feature is built and does what the book says: menu, sign-in pop-up, run, go to clause, three ways to apply, add, comment, undo, accept changes, Edit with AI, Ask Clavia (t.01, t.07, t.10, t.12 to t.19, t.23 to t.34, t.39).
- Not as the book says: the manifest scopes (t.02), a run's source (t.14), a table cell and where a suggestion is not allowed (t.20, t.21), the page's copy of the token (t.08), and the book still says nothing is built (t.36).
- Not built: erase a run (t.35).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Does Google take a suggestion on the words of a table cell, and on a header's or footer's words? The book's example says a table column takes none; the engine tries a cell and holds back headers and footers untried. One real call in a Google Doc settles it before the code or the example changes. | no | t.20, t.21 |
| o.02 | Should the book say how a table is read and applied (each cell's paragraphs as lines of the text; a clause across cells refused), and that headers and footers are not read? | no | t.11, t.22 |
| o.03 | Who lists each add-on deployment's sidebar origin, and in which build? With none listed the pane shows Clavia is not connected. | no | t.06 |
