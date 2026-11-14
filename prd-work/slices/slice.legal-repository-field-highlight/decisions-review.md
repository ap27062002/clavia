---
slice: slice.legal-repository-field-highlight
kind: decision-review
round: 1
reviewer: fresh reviewer, no decision and no question of this slice
judged: 4c5151405c103bca5352a0e7d396ea808c8a1a3a5dea5b0c249040481036759c
skill_version: git:a264ba28 files:829bc25f
---

# Decision review, round 1: slice.legal-repository-field-highlight

| measure | count |
|---|---|
| outcomes checked | 3 |
| reference quotes opened | 0 |
| two-way doors re-tested | 2 |
| pre-mortems written | 3 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| dec.2026-11-14.legal-repository-field-highlight-clears-on-switch | no, `hlKey` is page-level `useState` only, never saved to the server | no, a custom field has no part-way/status concept (`legal-repository-field/00-about.md` section 4) | no, nothing is removed | no, nothing leaves the one page open | no, nothing is charged | no, only changes what the one page shows to the person who clicked; no personal data shown differently | no, the same people may view and click a custom field as today |
| dec.2026-11-14.legal-repository-field-highlight-doc-file-kind-note | no, the note is drawn from the already-known file kind, never stored | no, same as above | no, nothing is removed | no, the note shows only on the one page open to the person who clicked | no, nothing is charged | no, the note names only a file format, no personal data | no, same people may view and click as today |

Both rows were written from the blind copies in `blind-doors/` before I opened either real decision
page. Compared against the maker's own `door_tests:` on the real pages: identical on all 7 cells
for both outcomes. No `yes` where the maker wrote `no`; no `wrong-door` finding.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | dec.2026-11-14.legal-repository-field-highlight-doc-file-kind-note | unclear | `app/src/components/FileViewer.tsx:454-463`: for `kind === 'office'` (what `.doc` maps to, `FileViewer.tsx:101`), `DownloadCard` already renders a note ("Preview isn't available for this Office file yet.") unconditionally, before any field is ever clicked — `highlightText` is a no-op for `office`/`unknown` kinds. The decision's own step 9 citation of "the app's existing convention" quotes a source comment (`FileViewer.tsx:97`, never rendered), not the text actually shown on screen. A sloppy test could see *some* note already present and wrongly call the ticket done with nothing built. | no | open |
| rv1.02 | dec.2026-11-14.legal-repository-field-highlight-clears-on-switch | unclear | Re-tested the same root cause this decision fixes (`RepositoryDocumentPage` not remounted on a switcher-driven document change, confirmed at `App.tsx:171-177`, no `key` prop) against the custom-field **editors**, not just the highlight: `CustomTextField`/`CustomDateField` are keyed only by `f.key` (`RepositoryDocumentPage.tsx:597,606`), and `TextMenu`'s own draft (`Menus.tsx:703`, `useState(value ?? '')`) reads its starting value once, at mount. An editor left open on D1's "Term" field with a half-typed draft stays open and un-reset across a switcher-driven move to D2; `run('field', v, f.key)` (`RepositoryDocumentPage.tsx:605-611`) re-reads `documentId` fresh each render, so hitting Save after the switch writes D1's stale draft into D2's same-named field. Confirmed by direct code read, not assumed. | no | open |
| rv1.03 | dec.2026-11-14.legal-repository-field-highlight-clears-on-switch | unclear | The pick and `rule_text` are scoped to "a different document is opened through the in-page switcher" only (per the decided `options`/`chosen`/`q.legal-repository-field-highlight-clears-on-switch`'s own wording). `hlKey` is not keyed on `documentId` at all, so the same stale-highlight bug this decision fixes for the switcher is, by the identical mechanism (no remount, `useParams()` re-read on render), equally reachable via the browser's Back/Forward buttons landing on a different `/repository/:documentId` route, which this decision's own options never named or tested. | no | open |

Both are real, confirmed-by-code observations, but I judge neither blocking **for these two
outcomes as scoped**, for reasons recorded below — not a rubber stamp; see the reasoning under each.

- **rv1.01, why not blocking:** the decision's own proof text (step 10) does not merely say "a
  note is shown" — it specifies wording that ties the note to the highlight failure ("...so
  nothing can be highlighted"), language absent from today's existing, unconditional download-card
  note ("Preview isn't available for this Office file yet."). A proof built and tested against that
  specified wording, not against "is any text visible on the card," would correctly fail today and
  correctly pass once the click-tied note is added — so the pick is falsifiable, just loosely
  worded ("something like") pending write-proofs' exact phrasing. That precision belongs to
  write-proofs (the next step after S3), not to a re-pick here. Residual risk worth naming (not a
  finding): whoever builds this must make the new note distinguishable from the pre-existing
  download-card note, or the two will look identical and the "is it built" question stays
  unanswerable at a glance — flagged for the build task, not for this decision.
- **rv1.02, why not blocking:** this is a real, separate bug (an open custom-field editor
  surviving a switcher-driven document change and silently overwriting the new document's field on
  Save) sharing this decision's root cause (no remount on switch) but not its hard part. The hard
  part this decision answers, `hp.highlight-state-not-reset-on-document-switch`, and its case,
  `screen.repository-details.custom-field.k.switch-document`, are both written in terms of `hlKey`
  only; `hard-parts.md` never named a field-editor-persistence hard part, so this is a hard part S2
  (decide-cases) missed, not an incomplete option on the two this decision's own `cases.md` row
  asks about (clear the highlight on switch, or don't). Re-scoping this decision to also reset
  every open field editor would silently grow `chg.md`'s own `why` (named only
  `missing-screen-control:screen.repository-details.custom-field`, the highlight gap) past what
  this slice was asked to cover. It is flagged here, and separately as a background task for a
  developer to fix (not blocked on, and not silently dropped), because it is a genuine data-write
  risk, more serious than the highlight glitch this slice does fix.
- **rv1.03, why not blocking:** real, same reasoning as rv1.02 — reachable by the same root cause
  (no remount, `useParams()` re-read on render), but the decided question and its two options were
  both written narrowly around the in-page switcher, and `cases.md`'s own row
  (`screen.repository-details.custom-field.k.switch-document`) names only that control. Widening
  the pick to also cover browser Back/Forward now would be picking an option the person was never
  asked about. Flagged for a developer to fix directly (most simply, by keying the reset on
  `documentId` changing rather than on which control changed it), not blocked on here.

## Pre-mortems

- **dec.2026-11-14.legal-repository-field-highlight-clears-on-switch**: it is three months from
  now and this fails because the fix only ever reset `hlKey`, never anything else keyed the same
  way. A Legal user has "Term" highlighted on D1, switches to D2 (also with a "Term" field), and
  the highlight-clear decision works exactly as decided — no highlight leaks across. Guarded: yes,
  for the highlight itself. Not guarded: the sibling editor-persistence bug (rv1.02) can still
  corrupt D2's field if an editor, not just a highlight, was open at the moment of the switch; that
  risk is real but outside this decision's own stated scope (see rv1.02).
- **dec.2026-11-14.legal-repository-field-highlight-doc-file-kind-note**: it is three months from
  now and this fails because the build adds no new, click-tied text and the ticket is marked done
  anyway, since a note of some kind was already on screen before the fix. Guarded: partially — the
  decision's own specified wording ("...so nothing can be highlighted") is distinguishable from
  today's note, so a proof tested against that exact language would catch an unbuilt fix; the risk
  is a sloppy test, not a flaw in the pick itself (see rv1.01).
- **dec.2026-11-14.legal-repository-field-how-close-an-edit-is** (person's book decision reused,
  no fresh pick made here): it is three months from now and this fails because the PM's "70% or
  more" wording and the shipped `closeTo` formula (equality, containment, or a bounded Levenshtein
  distance; `be:...6af6f0d72b51f02afcc908f1_8.json`) disagree on some paraphrases, confusing a
  Legal user whose edit "feels" close but stops highlighting, or the reverse. Guarded: this
  decision correctly does not try to fix that mismatch — `hp.closeto-vs-70-percent` stays `kept`,
  routed to the PM team rather than silently resolved by an agent. Checked `prd-work/pm/answers.md`
  directly: the matching row is there verbatim, so the reused outcome is used correctly (no
  `slice:` key, `status: agreed`, `decided_by: person: ...`), not re-litigated.

## Conclusion

Round 1 has no blocking finding. Both real observations found during independent re-derivation
(rv1.01, rv1.02) are logged `unclear`/non-blocking with full reasoning rather than silently
dropped: rv1.01 because the decision's own specified proof wording already distinguishes built
from unbuilt; rv1.02 because it is a genuine, separate, more severe bug sharing this decision's
root cause but not its hard part or its slice's own stated scope, so it is flagged for a developer
to fix directly rather than re-scoping an already-decided, narrower outcome. Both two-way decisions'
door tests were re-derived blind and matched the maker's exactly (no `wrong-door`); both silent
reference claims held up against a direct grep of the PM request files; the reused person decision
(`how-close-an-edit-is`) is used correctly, not re-litigated.
