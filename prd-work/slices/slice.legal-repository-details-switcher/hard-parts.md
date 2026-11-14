---
id: hard-parts.slice.legal-repository-details-switcher
kind: hard-parts
slice: slice.legal-repository-details-switcher
change: chg.2026-11-14.legal-repository-details-switcher
status: done
skill_version: git:a264ba28 files:829bc25f
---
<!-- TEMPLATE for <book>-work/slices/slice.legal-repository-details-switcher/hard-parts.md. The hard-part judge writes it.
     Section 1: one row per finder file. rows: how many rows the file has.
     Section 2: id hp.<slug>. found by: finder row ids (book.1, scale.2). Every finder row appears here once.
     becomes: one or more targets split by "; ". Each is a row id in cases.md, a q. id, "proof: <what to prove>", or "out of slice: <slice id>" (a risk left for later: the slice that will take it).
     Example: "label.delete~task.l.labels; proof: a label on task 501 is gone after the delete". check.py H05 checks each target.
     status: kept, or dropped (reason in becomes). Two finder rows of one fault go in one kept row's found by.
     (Older files may have a merged row, "same as hp.<id>" in becomes; H02 counts it with its kept row.)
     Section 3: every prompt, with the hard parts it led to, or "does not apply: <reason>". -->

# Hard parts: slice.legal-repository-details-switcher

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 3 |
| code | the code of the touched actions, at the newest version | finders/code.md | 3 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 2 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.rule-differs-is-not-yet-built | The rule-differs gap row could be mistaken for the known closeTo/highlight-closeness code-vs-book point, or re-opened as an unresolved disagreement. | The gap's own code_does says plainly "the app has no Repository details page and no switcher" (already confirmed in today.md, t.03, agree: yes). The closeTo/highlight-closeness point (book's 70% text-similarity highlight rule vs. the Get automation's equal/contains/Levenshtein clamp) is a different fault: that automation and every closeness or highlighting rule sit outside this slice's touched.json. A reviewer who only reads the gap id could wrongly re-open it as a disagreement, or confuse it with the closeTo point. | book.3 | legal-repository-document.r.the-switcher-opens-another-document-in-place; prd-work/slices/slice.legal-repository-details-switcher/today.md "t.03 ... agree: yes" | proof: picking a document in the switcher opens its details page in place (the route's id changes, reusing the same page, not a fresh load), as legal-repository-document.r.the-switcher-opens-another-document-in-place requires | kept |
| hp.switcher-empty-input-no-example | The switcher's "No documents match." text has no worked example in the book. | legal-repository-document.r.the-switcher-opens-another-document-in-place declares cases: [empty-input], but its one example (legal-repository-document.x.switch-to-the-dpa) is case: state; no example anywhere names this rule with case: empty-input. This slice builds the switcher's search box for the first time, so there is nothing worked out in the book to build the empty state against. | book.1 | legal-repository-document.r.the-switcher-opens-another-document-in-place (cases: [empty-input], examples: [legal-repository-document.x.switch-to-the-dpa], which is case: state) | proof: typing a search with no match in the switcher shows "No documents match." | kept |
| hp.switcher-limit-not-enforced-at-25 | The backend does not enforce "25 at a time"; it only clamps the switcher's page size to 1-100. | The List automation's `mode: 'switcher'` branch defaults `limit` to 25 only when it is missing or out of the 1-100 range. "25 at a time" (legal-repository-document.r.what-the-switcher-lists) is a page size the new frontend hook must choose and keep on its own; the backend does not hold it for it. | code.1, scale.2 | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json "int lim = (int) (num(p.limit) ?: 25); if (lim < 1 \|\| lim > 100) lim = 25" | proof: the switcher hook always requests `limit: 25`, so it pages 25 at a time as it scrolls, matching legal-repository-document.r.what-the-switcher-lists | kept |
| hp.switcher-search-needs-debounce | A switcher search box built with no debounce would re-scan every document in the Repository on each keystroke. | The List automation reads every `legal_repository_document` row (counted, then paged 5000 at a time) before the switcher branch filters, sorts and slices in memory, so each call costs the whole Repository's size, not the 25 rows shown. The switcher has no UI yet, so it has nothing yet to inherit the main list's own fix: a 300ms wait after the last keystroke, built "as Intake's does". | code.3, scale.1 | fe:clavia/repository/RepositoryListScreen.tsx "const SEARCH_PAUSE_MS = 300" and "How long the search box waits after the last keystroke before it reads, as Intake's does."; be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json "for (int o = 0; o < n; o += size) offsets << o" | proof: typing in the switcher search calls List no more than once per pause in typing, not once per keystroke | kept |
| hp.switcher-row-opens-since-deleted-doc | A Legal user can still see and pick a switcher row for a document that was deleted or put on legal hold since the switcher opened. | RepositoryDocumentPage.tsx already shows a graceful "This document was deleted." state when useRepositoryDocument answers deleted: true (the Get automation treats a deleted or held document as an answer, not a refusal) — but that path is not part of this slice. This slice's own switcher list has nothing that drops a row the instant its document is deleted or held elsewhere, so the stale row can still be picked; it lands on the existing graceful state, not a broken page, but nothing proves that yet for the switcher specifically. | code.2 | fe:clavia/repository/RepositoryDocumentPage.tsx "This document was deleted." under `doc.data?.deleted`; fe:data/repository.ts "a deleted or held document is an answer, not a refusal" | proof: picking a switcher row for a document deleted or held since the switcher opened lands on the existing deleted/held state, not a broken page | kept |
| hp.no-write-action-stays-no-write | A build could quietly add a write (a "recently viewed" list, a history row) that the grid has no row to catch. | feat.repository-details.step.switch and its rule declare writes_fields: [] and uses: [], which is exactly why this slice has 0 required grid rows; true of any no-write, no-touch action, and chg.md/touched.json show no field, link or part-way state the build reaches beyond that, so there is no evidence this change actually adds an undecided write. | book.2 | feat.repository-details.step.switch; legal-repository-document.r.the-switcher-opens-another-document-in-place | dropped: generic to any no-write action; no evidence this change itself adds an undecided write | dropped |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: the switch action writes nothing (`feat.repository-details.step.switch`); no field or table shape changes |
| Scale and read limits | hp.switcher-limit-not-enforced-at-25, hp.switcher-search-needs-debounce |
| Abuse | does not apply: the switcher is read-only and gated the same as the Repository list already is (Legal roles only, `n_gate` in the List automation); this change adds no new write or role check to abuse |
| Who may do it | does not apply: the switcher reuses the List automation's existing Legal-role gate; this slice adds no new `who_may` surface |
| How it reaches people | does not apply: the switcher sends nothing to anyone; it is a screen read by the person using it |
| Links to other things | does not apply: `list_rows.py` found 0 ripple or field-link rows; the switch action touches no link (see cases.md section 1) |
| History that must survive a delete | does not apply: `writes_history: none` on the switch action; no history row is written |
| People part way through | does not apply: the switcher is new and no one is part way through it yet; see cases.md section 1 line on 0 required rows |
| Different behaviour per kind | does not apply: the switcher edits no list of kinds |
| Two things at the same time | hp.switcher-row-opens-since-deleted-doc (a document can be deleted or held between the switcher opening and a row being picked) |
| A trigger or timer that runs twice | does not apply: the switch action fires no trigger and writes no history kind a trigger listens to |
| Old data and the move to the new rule | hp.rule-differs-is-not-yet-built (the only "old vs new" question this change meets is that the feature does not exist in code yet, not a stored-data migration) |
