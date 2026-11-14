---
slice: slice.legal-repository-details-switcher
kind: decision-review
round: 1
reviewer: fresh-reviewer-lb757
judged: b14648e096803946242e35df3058f342d7fb3f3cf2460dca33e777841d230b4c
skill_version: git:a264ba28 files:829bc25f
---

# Decision review, round 1: slice.legal-repository-details-switcher

## 1. Job done
This slice has 0 open questions and 0 decisions (S3 made-decisions found nothing to decide or ask).
`blind_doors.py` confirms: "wrote 0 blind copies" — there is no two-way decision to blind-test.
This review's real job, per make-decisions SKILL.md step 5, is to independently verify that
"0 open questions" is correct rather than a miss.

## 2. What I checked

1. **cases.md section 8** — read directly: "None: no questions yet." Section 1 explains why: the
   slice's only action, `feat.repository-details.step.switch`, declares `verb: open`,
   `writes_fields: []`, `writes_history: none`, `touches: []`. With no write and no touched link,
   `list_rows.py` produced 0 ripple, part-way, step-kind, history or field-link rows — so there was
   nothing in the grid to generate a question from. Confirmed independently against
   `feature-repository-details.md`'s own quote ("n/a: it opens that document's details page and
   writes nothing").

2. **hard-parts.md section 2** — 6 hard parts found, 5 kept (all `becomes: proof: ...`), 1 dropped
   (`hp.no-write-action-stays-no-write`, correctly dropped as generic-to-any-no-write-action with
   no evidence this change itself adds an undecided write). Re-judged each kept one on the merits,
   against the door words in SKILL.md ("Door words decide too"): stored data shape, a data move,
   personal/private data, a right/role/who-may change, a new limit or approval step, lost history,
   a send that leaves the app.

   - `hp.rule-differs-is-not-yet-built`: not a decision at all — it is a note that the gap row is
     the ordinary "not built yet" shape, not the closeTo/highlight-closeness code-vs-book conflict.
     No door word touched. Becomes a proof only. Verified against `today.md` t.03 (`agree: yes`)
     and `touched.json` (only the List automation and two frontend files are touched — the Get
     automation and closeness/highlight rules are untouched). No hidden one-way door.
   - `hp.switcher-empty-input-no-example`: the missing worked example is for UI copy only
     ("No documents match."). No stored data, no send, no permission, no history. Build-only.
   - `hp.switcher-limit-not-enforced-at-25`: picking "always request limit: 25" is the frontend
     hook following the book's already-decided rule (`legal-repository-document.r.what-the-switcher-lists`,
     "25 at a time") against a backend that merely clamps 1-100. This is not a new choice about how
     much people may do (the cap already exists in the book) — it is choosing where that existing
     cap is enforced. No new permission or quota is created; nothing for the person to decide.
   - `hp.switcher-search-needs-debounce`: debounce value and pattern ("as Intake's does") already
     exist in the code and are explicitly reused, not re-decided. No door word (no stored-data
     change, no send, no permission). Build-only, performance/scale concern.
   - `hp.switcher-row-opens-since-deleted-doc`: checked for the "two things at the same time" /
     deletion door carefully, since deletion is a named one-way-door category. The target behaviour
     is not a new deletion rule — `RepositoryDocumentPage.tsx` and `data/repository.ts` already
     treat a deleted/held document as an answer, not a refusal, and already render "This document
     was deleted." That decision was made elsewhere, outside this slice. This slice's proof only
     confirms the switcher's stale row lands on that *existing* state rather than a crash. No new
     one-way door is being decided here; it would only become one if the proof failed and someone
     tried to invent new delete-handling behaviour to fix it.

   None of the 5 kept hard parts rewrites stored data shape, sends anything to real people, changes
   a permission/role/who-may, touches money or law, or decides what happens to history on a delete.
   All 5 are genuinely two-way (or not decisions at all, just proof targets for existing book rules
   and existing code behaviour) — consistent with the "does not apply" reasoning already given for
   every door-word prompt in hard-parts.md section 3 (storage, abuse, who-may, links, history,
   part-way, kinds, triggers).

3. **`blind_doors.py`** — ran it; output: `wrote 0 blind copies in
   prd-work/slices/slice.legal-repository-details-switcher/blind-doors`. Matches the expectation of
   0 two-way decisions to blind-test.

## 3. Measures

| measure | count |
|---|---|
| outcomes checked | 0 |
| reference quotes opened | 0 |
| two-way doors re-tested | 0 |
| pre-mortems written | 5 |

(0 outcomes exist to check reference quotes or re-test door tests against — there are no decision
pages and no questions. The 5 pre-mortems below cover the 5 kept hard parts' proof targets instead,
since those are the only forward-looking claims this slice makes.)

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

(No two-way decisions exist in this slice, so there is nothing to blind-test. Table intentionally empty.)

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|

(No findings. The "0 open questions" claim held up under independent re-check: section 1 above.)

## Pre-mortems

- It is 3 months later and `hp.rule-differs-is-not-yet-built` failed: a later agent mistook this
  slice's rule-differs gap for the closeTo/highlight-closeness point and tried to "fix" a
  closeness rule that was never touched here. Guarded: `cases.md` section 1 and this hard part both
  spell out explicitly which automation and rules are in scope (List `6af6f0d52b51f02afcc9084b`)
  and which are not (Get `6af6f0d72b51f02afcc908f1` and closeness/highlighting), with the source
  quotes. Guard present.

- It is 3 months later and `hp.switcher-empty-input-no-example` failed: the built empty state shows
  different text (e.g. a generic "No results" or an error state) because there was no worked
  example to build against. Guarded partially: the proof target pins the exact text ("No documents
  match."), but the rule's declared case list and the example gap mean a builder could still miss
  it if they skip the proof. The proof row itself is the guard; no further finding needed since the
  proof exists and names the exact string.

- It is 3 months later and `hp.switcher-limit-not-enforced-at-25` failed: a future change to the
  backend's default (today 25) silently changes the switcher's page size too, since the frontend
  must always pass `limit: 25` explicitly rather than relying on the backend default. Guarded: the
  hard part and its proof both call out that the frontend, not the backend, must hold this number,
  so a reviewer checking the proof will catch a hook that omits `limit: 25`.

- It is 3 months later and `hp.switcher-search-needs-debounce` failed: a builder wires the search
  box straight to the List call with no debounce, since the switcher UI is new and has nothing to
  "inherit" the fix from by copy-paste. Guarded: the proof target is specific and measurable
  ("no more than once per pause in typing"), and names the existing pattern to copy
  (`SEARCH_PAUSE_MS = 300` in `RepositoryListScreen.tsx`). A tester can run the proof against the
  shipped hook.

- It is 3 months later and `hp.switcher-row-opens-since-deleted-doc` failed: picking a stale
  switcher row throws an unhandled error instead of landing on the existing deleted/held state,
  because the switcher's own click handler does something other than navigate through the normal
  `useRepositoryDocument` path. Guarded: the proof target is phrased as "lands on the existing
  deleted/held state, not a broken page," which a tester can verify by deleting a document after
  opening the switcher and then picking its row.

## Last step. What went wrong in this run
Nothing to report for this run as a fresh reviewer: `list_open.py`'s and `blind_doors.py`'s outputs
both matched the slice's own account of itself (0 open questions, 0 decisions), and the hard parts'
`becomes` column matched what decide-cases already classified them as (proof or dropped). No skill
check fired wrongly and no fault was missed.
