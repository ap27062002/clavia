---
slice: slice.b4-1-one-run-at-a-time
bug: bug.second-run-silently-dropped-the-first
finder: finder-c
angle: by step kind
kind_of_miss: "a control that can start a pane-wide busy job (a playbook run) is not wired to the pane's own 'a run is going' reason, so it stays visually on, or only checks a narrower condition than the pane-wide one, while a run of a DIFFERENT thing is going"
---

| place | why it may be the same miss |
|---|---|
| legal-document.run-playbook.r.one-run-at-a-time | code: `ReviewHead`'s Re-run icon button (step kind: start a run) — `disabled={isRunning}` only, never `session.runGoingWhy`; same step kind the bug's own fix (sheet Run/Re-run) already covers, missed at this third control. |
| legal-document.run-playbook.r.one-run-at-a-time | code: the inline "Run" button in the not-run-yet note, and the "Re-run playbook" `Placeholder` action after a failed run (step kind: start a run) — both call `session.onRerun` with no `disabled` prop at all. |
| legal-document.apply-suggestion.r.how-a-missing-clause-is-inserted | code: `SuggestionCard.tsx`'s Apply menu (step kind: start a write into the document) — already disabled per-card by its own `isRewriting`/`isPending`, matching the book's own per-card scope ("the card's Apply menu shall be off while its write runs"); no pane-wide job to miss a second control for. |
| obj-lb-contract-review-clause.accept-suggestion.r.accept-takes-the-change | code: `AcceptChangesButton.tsx` (step kind: start a write into the document) — same per-button `isBusy`, same per-clause scope as Apply; no pane-wide job. |
| legal-document.ask-in-pane.r.clavia-answers-from-the-document | code: `ThreadScreen.tsx`'s wrapped `onSend` (step kind: start an agent turn) — refuses with a toast while `busy`, which the book's own `input-while-busy` case for this action already marks `n/a` because the composer is meant to wait, not to show an off button with a reason. |
