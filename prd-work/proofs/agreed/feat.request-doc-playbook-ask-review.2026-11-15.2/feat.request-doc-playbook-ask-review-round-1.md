---
id: proof-review.request-doc-playbook-ask.round-1
kind: proof-review
slice: feat.request-doc-playbook-ask
reviewed_by: proof-reviewer-lb-840-skill-library-round-1
round: 1
status: done
---

# Proof review: feat.request-doc-playbook-ask, round 1 (slice.legal-document-ask-skill-library)

A fresh reviewer: wrote no row, no book page and no earlier round for these 7 proofs. Read from the
book only: `feature_proofs.py list` for the feature and slice, the 7 draft rows under
`legal-document.ask-in-pane.r.slash-opens-the-skill-library` and
`legal-document.ask-in-pane.r.a-picked-skill-is-loaded` in `prd/proofs.md`, the two rules' full text and
their examples (`legal-document.ask-in-pane.x.ana-opens-the-skill-library`,
`...x.the-skill-library-cannot-be-read`, `...x.ana-asks-with-the-nda-skill`), the
`legal-document.ask-in-pane.r.who-may-ask` and `...r.the-tab-for-non-legal` rules the shared row also
proves, the `screen.request-doc-ask*` screen rows and states table, `dec.2026-11-15.the-skill-library-
shows-the-14-legal-skills.md`, and `prd-work/slices/slice.legal-document-ask-skill-library/cases.md`. No
code was read, and this is the first round for this batch of rows (a pre-existing
`feat.request-doc-playbook-ask-review-round-4.md`/`.md` in this folder is an earlier, unrelated review
of other rules of this same feature; it names none of these 7 proofs).

## 1. Counts
| measure | count |
|---|---|
| proofs read | 7 |
| proofs with a wrong build tried | 7 |
| rules and journey steps checked against their row | 4 (legal-document.ask-in-pane.r.slash-opens-the-skill-library, r.a-picked-skill-is-loaded, r.who-may-ask, r.the-tab-for-non-legal; no journey step proves these rules) |
| findings, blocking | 4 |
| findings, not blocking | 1 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.ana-opens-the-skill-library | (a) a build with no up/down-arrow handling at all, where the description card shows on a row only because it is the lone item left after filtering, not because the arrow key moved anything; (b) a build that fills the chip and clears the typed text on Enter but never closes the "/" menu, and never wires chip-hover to show the description | the setup offers exactly 3 skills (legal-nda-triage, legal-contract-summary, legal-dpa-review) and the action types "nda", which the row's own second screen check says narrows the list to legal-nda-triage alone before the down-arrow step runs; the row never reopens a 2+-item list to press the arrow on, and it never checks menu-closed or chip-hover-description, which the row's own example (`x.ana-opens-the-skill-library`) names in its read-back | (a) yes: with one row left, that row is already the default highlight, so the card shows whether or not the arrow key does anything; "the arrow keys do not move the card" in fail-if can never fire because there is nowhere to move to; (b) yes: no cell checks the menu is shut or that hovering the new chip shows its description | fix |
| proof.the-skill-library-cannot-be-read | a build that shows the exact same generic "no skill is offered" wording for both a failed read and a truly empty list, with no distinct "could not be loaded" message | the setup intercepts the call and forces it to fail, but the row's expected gives no exact quoted words for the menu's text, only "says the skills could not be loaded" in paraphrase | yes, under the row's own wording, since no literal string is pinned down; not blocking on its own, but it is a brother of the same gap in proof.the-skill-library-has-nothing-to-show (see pr1.05) | pass |
| proof.the-skill-library-has-nothing-to-show | the same generic "no skills offered" build as above, reused for the true-empty-list case | the setup forces a true empty list from the server with no change to clavia_agent's config, and the row's expected is likewise a paraphrase ("says no skill is offered") with no exact words | yes, for the same reason; see pr1.05 | pass |
| proof.ana-asks-with-the-nda-skill | a build that attaches the picked skill to the whole chat session (or to the conversation record) rather than to one turn, so every later turn in that chat keeps carrying legal-nda-triage until something explicitly clears it | Ana sends the first message with the chip, waits for Clavia's answer (so the two turns cannot race), then sends a second message, "and the term?", with no chip | no: the row's own stored check requires "the run of the second turn ... carries no skill id", which a session-sticky build would fail | pass |
| proof.priya-cannot-open-the-skill-library | a build that disables Priya's composer and refuses the ask-send call carrying a skill id (both tested here), but leaves whatever call reads clavia_agent's offered-skills list open to any signed-in user, so Priya could call that list-read directly and get back the 14 skill names even though she never sees a "/" menu | Priya is seeded as the request's own creator, not legal, so she is a real signed-in user who could call any endpoint the UI calls; the row's action only tries (1) the UI, which has no composer for her to type "/" into, and (2) the ask-send call carrying a skill id sent straight to the server; it never makes the separate call that would actually populate the skill-library menu | yes: the row's own fail-if, "any skill name is listed to her", is never put to the test, because the setup/action never makes that call as Priya; a build that leaks the list over that endpoint still passes every check this row runs | fix |
| proof.the-skill-library-lists-only-the-legal-skills | a build that shows a different, shorter, or differently ordered subset of the 14 legal skills the next time the menu opens, or on a second document, because the rule's own words say "the same list everywhere" and no row in the feature reopens the menu a second time to compare | the setup names 14 legal skills plus 5 hidden ones on the one agent and the action opens the menu once, on one document; nothing reopens it on a second document, a second session, or after a reload | yes: no row anywhere in the feature's 7 proofs checks the list is the same a second time, so a build whose list drifts between opens (for example, one read live each time vs. one cached and stale) still passes every row | fix |
| proof.the-composer-stays-one-row-on-the-side-pane | a build that keeps the box at one row and keeps the menu and its description card inside the pane at exactly 1280 px and 1024 px, by chance, while breaking at an in-between width such as 1100 px | the row only measures the two widths P28 asks for; trying a third, in-between width is outside what this row claims to prove | no additional defect beyond P28's own 2-width rule; none found | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.ana-opens-the-skill-library | wrong-build-passes | after typing "nda" only one skill is left, so pressing the down arrow has nothing to move to; a build with no arrow-key handling still shows the card on the sole remaining row | add a second action step before narrowing fully: with 2+ rows still showing (for example right after "/", before "nda" is typed, or search on a shared prefix that still matches 2 skills), press the down arrow once and check the description card moves from the first row to the second, then narrow to legal-nda-triage and continue as written | yes |
| pr1.02 | proof.ana-opens-the-skill-library | weak-expected | the row's own example (`x.ana-opens-the-skill-library`) reads back "Ana hovers the chip; its description shows, and the menu is shut", but the row's expected never checks the menu closes on Enter or that the new chip's hover shows its description | add, after the Enter step: "screen: the "/" menu is shut; screen: Ana hovers the "/legal-nda-triage" chip and its description shows", with a fail-if for the menu staying open | yes |
| pr1.03 | proof.priya-cannot-open-the-skill-library | not-runnable | the row's fail-if says "any skill name is listed to her", but the action never makes the call that actually returns the skill list to a client; it only tries the UI (no composer for Priya) and the ask-send call carrying a skill id, so that fail-if condition can never be exercised | add to the action: "the call that reads clavia_agent's offered skills is sent as Priya, straight to the server"; add to expected: "api: that call is refused" (or, if it is meant to be allowed but return nothing skill-specific, say exactly what it returns) | yes |
| pr1.04 | proof.the-skill-library-lists-only-the-legal-skills | missing-proof | the rule's own words, "the same list everywhere", are never shown by any row of the feature: every row opens the menu once, on one document, in one sitting | add a step to this row (or a new row) that reopens the "/" menu a second time — on a second document, after a reload, or in a fresh session — and checks the list is unchanged | yes |
| pr1.05 | proof.the-skill-library-cannot-be-read; proof.the-skill-library-has-nothing-to-show | weak-expected | both rows describe the menu's text in paraphrase ("says the skills could not be loaded" / "says no skill is offered") with no exact quoted words, so one generic message could satisfy both and a reader cannot tell the two states are meant to read differently | give each row the exact words the menu is meant to show (in quotes), or say plainly in the rule/example that one shared message is fine for both | no |

## Open findings
None: round 1, no finding has reached round 3.
