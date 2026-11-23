---
nebula: 3
slug: "playbook-clause-fallbacks-list-lb-762"
name: "Playbook clause fallbacks list (LB-762)"
summary: "A playbook clause holds any number of fallbacks as one ordered list `fallbacks` of {text, drafting}; the four old columns are kept and filled alongside until a one-off move."
entities: [{"kind":"object","name":"LB Playbook Clause"},{"kind":"automation","name":"LB | playbook.create"},{"kind":"automation","name":"LB | playbook.edit"},{"kind":"automation","name":"LB | playbook.import_from_eb"},{"kind":"automation","name":"LB | playbook.restore_version"},{"kind":"automation","name":"LB | review.start"},{"kind":"automation","name":"LB | playbook.publish · LB-762 list snapshot (copy)"},{"kind":"automation","name":"LB | playbook.duplicate · LB-762 fallbacks list (copy)"},{"kind":"automation","name":"LB | playbook.fallback_move"}]
planIds: []
updatedAt: "2026-11-14T11:39:29.579Z"
---
## What it does
A playbook clause carries any number of fallbacks, in order (Atlas LB-762; book rows obj-lb-playbook-clause.f.fallbacks, .r.fallbacks-are-one-ordered-list, .r.any-number-of-fallbacks; decision dec.2026-11-14.clause-fallbacks-are-one-list).

## Store
`OBJ_lb_playbook_clause.fallbacks` (added 2026-11-14, object v6): array of `{text, drafting}`, no ceiling. Send and read it as a plain JSON list of maps. `fallback_1..4` and `fallback_N_drafting` are kept until the one-off move.

## Reading fallbacks (every reader, rule R)
1. A `fallbacks` list, when present, is used as is. In an editor-shape snapshot clause (`topic`/`preferred`), items are `{text, language}`: `language` is the drafting (dec.2026-11-14.an-editor-shape-snapshot-is-read-by-its-shape). Items with empty text and drafting are left out.
2. Otherwise the four columns/keys in order, empties left out so the rest close up (dec.2026-11-14.the-fallback-move-closes-up-and-reviews-keep-their-words). Fallback 4 is split at line breaks only when the playbook's `source_eb_playbook_id` is non-empty (dec.2026-11-14.a-folded-fourth-fallback-is-split-where-imported).
3. A stored row with an empty list but filled columns (not yet moved) is read from the columns.

## Writing fallbacks (fill both until the move)
Every row writer writes the whole list AND the first four items into the columns (blank past the list): dec.2026-11-14.writers-fill-both-shapes-until-the-move.
- LB | playbook.create (v7, deployed): the blank clause gets `fallbacks: []`.
- LB | playbook.edit (v6, deployed): edit_clause `fields` accepts `fallbacks` with a required `fallbacks_from` (the list the save started from); a stored list that no longer equals it is refused with "Another change came in to this clause's fallbacks. Reload it and try again. Nothing was written." (dec.2026-11-14.fallback-edit-refuses-a-stale-list). Sending `fallbacks` with any fallback_N key is refused. The old fallback_N keys still work, with no four-fallback ceiling, and keep the list in step. add_clause writes `fallbacks` (else []).
- LB | playbook.import_from_eb (v10, deployed): every Enterprise Brain fallback is its own item; nothing folded into fallback_4. It writes no version snapshot (LB-209: the version-row write is gated on an always-empty list).
- LB | playbook.restore_version (v8, deployed): restored rows get the snapshot's fallbacks by rule R, an empty list included.

## Snapshots
Readers ship before list writers (dec.2026-11-14.snapshot-readers-ship-before-list-writers). Deployed readers: LB | review.start (v11: rule.fallback joins 'Fallback N: text' over the closed-up list), LB | playbook.restore_version (v8).
Not yet switched (2026-11-14): Clavia | Read playbooks (agent tool, owned by the agent team), Legal Playbook | Refine With AI, LB | review.analyse_document, the app's version viewer and Word pane, Ask Clavia get_playbook_by_name.
List writers, built as copies and NOT deployed until every reader above reads the list: `LB | playbook.publish · LB-762 list snapshot (copy)` (6af83fd420fee3154361e22d) writes each snapshot clause's `fallbacks` as a JSON list, with no fallback_N keys; `LB | playbook.duplicate · LB-762 fallbacks list (copy)` (6af8406120fee31543620db7) copies the list from rows or any snapshot shape and writes list-only version-1 snapshots. Swapping them in means porting the copy's code into the original id (6ae185a10b29da15b96fce87 / 6ae185aef0959a6e5a716110) and deploying it there.

## The one-off move
`LB | playbook.fallback_move` (6af846b57286f67d88fa4015, not deployed) runs once per tenant from the builder (workflow_test). Inputs: `dry_run` (default true), `only_playbook_keys` (scope; empty = whole tenant), `page_size` (200). It pages OBJ_lb_playbook_clause to the end on clause_key, leaves a clause whose list is filled, otherwise writes only `fallbacks` (closed up, fold split for EB playbooks) straight to the store, writes no history row, writes nothing for a clause with no fallbacks, puts each touched playbook's `updated_at` back (LB | playbook.on_clause_change stamps it; the move waits and rechecks), and ends with a count check (`check_violations` must be 0). Tested on lb762-test-move-* only. Not run on QA real clauses yet: waits for Sujal.

## QA notes
On QA the standard (packaged) flag was cleared on 2026-11-14 for create, review.start, publish, duplicate (helper `LB-762 QA unstandard (temp)` 6af83ed8e9bfd92d845dbfc0, not deployed). A UAT->QA changeset of these would overwrite this work. Test rows use keys starting `lb762-test-` and `playbook-lb762testcreate1`.