---
id: proof-review.request-doc-playbook-ask.round-2
kind: proof-review
slice: feat.request-doc-playbook-ask
reviewed_by: proof-reviewer-lb-840-skill-library-round-2
round: 2
status: done
---

# Proof review: feat.request-doc-playbook-ask, round 2 (slice.legal-document-ask-skill-library)

A fresh reviewer: wrote no row, no book page, and no earlier round of this batch. Read from the book
only: `feature_proofs.py list` and `check` for the feature and this slice (P20-P30 all 0), the 7 rows
under `legal-document.ask-in-pane.r.slash-opens-the-skill-library` and
`legal-document.ask-in-pane.r.a-picked-skill-is-loaded` in `prd/proofs.md` as they stand now, the two
rules' full text and examples, the `legal-document.ask-in-pane.r.who-may-ask` and
`...r.the-tab-for-non-legal` rules the shared row also proves, the `screen.request-doc-ask*` rows and
their states table (including the other screen states `screen.request-doc-ask` holds, to look for a
proof already covering a point), `dec.2026-11-15.the-skill-library-shows-the-14-legal-skills.md`,
`prd-work/slices/slice.legal-document-ask-skill-library/{chg.md,cases.md,hard-parts.md}`, and round 1's
review (`pr1.01`-`pr1.05`). No code was read.

Every round-1 finding was re-checked against the rows as they stand now:
- **pr1.01** (wrong-build-passes, down-arrow had nothing to move to): fixed. The row now presses the
  down arrow once while all 3 skills are still listed and checks the highlight and its card move off
  legal-contract-summary onto legal-dpa-review, before narrowing to "nda" and pressing it again.
- **pr1.02** (weak-expected, no check that Enter shuts the menu or that the new chip's hover shows its
  description): fixed. The row's expected now has both.
- **pr1.03** (not-runnable, fail-if asked for a call the action never made): fixed, by narrowing scope
  rather than by the fix pr1.03 suggested. The row's fail-if no longer says "any skill name is listed to
  her"; it now checks only that no "/" menu opens for Priya and that the skill-id-carrying send is
  refused. This matches the main session's instruction that the skill list's platform-wide readability
  is a separate sharing-setting question, raised with the people apart from this rule, and is not blocked
  on here.
- **pr1.04** (missing-proof, "the same list everywhere" never shown): fixed. The row now opens the menu
  3 times - before a reload, after it, and on a second document - and checks the same 14 names, same
  order, each time.
- **pr1.05** (weak-expected, no exact quoted wording for the two "no skill" messages; not blocking):
  still open. The two rows now at least phrase the two states differently in their own words and forbid
  a word-for-word match between them, but neither row gives the exact text the menu is meant to show.
  Carried forward below, still non-blocking.

This round also re-ran passes 1-7 of the method fresh against all 7 rows (not only the round-1 findings),
hunting for brothers of each kind of fault, and found 3 new blocking gaps that round 1 did not reach:
one in the arrow-key coverage of `proof.ana-opens-the-skill-library` itself (round 1's own fix only
exercises the down arrow), one in the long-content row never stressing the pane with the feature's real,
decided 14-skill menu, and one central gap - no row anywhere in the feature ever changes what is
attached to the agent and re-opens the menu, so a build that hard-codes the 14 names read nothing live
and the point of `hp.list-on-the-agent` and the decision behind this rule go unproven.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 7 |
| proofs with a wrong build tried | 7 |
| rules and journey steps checked against their row | 4 (legal-document.ask-in-pane.r.slash-opens-the-skill-library, r.a-picked-skill-is-loaded, r.who-may-ask, r.the-tab-for-non-legal; no journey step proves these rules) |
| findings, blocking | 3 |
| findings, not blocking | 1 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.ana-opens-the-skill-library | a build that wires only the ArrowDown key (`e.key === 'ArrowDown'`) and ignores ArrowUp entirely, so the highlight and its description card can only ever move forward through the list, never back | the row's action presses the down arrow twice (once with all 3 rows listed, once on the lone row left after "nda") and never once presses the up arrow; its expected never names the up key either | yes: nothing in the row's setup, action or expected ever exercises ArrowUp, so a build with no up-arrow handling at all satisfies every check the row runs, even though the rule's own words are "the up and down arrow keys" | fix |
| proof.the-skill-library-cannot-be-read | a build that shows no distinct wording at all on a failed read - a bare, empty-looking menu with no "could not be loaded" text, just nothing listed | the setup forces the read to fail, and the row's expected is a positive check ("the menu under the box says the skills could not be loaded"), not only a fail-if, so a silent empty menu fails this check outright | no: the positive screen check for the "could not be loaded" wording catches a silent build; pr1.05 (exact wording between this row and the empty-list row) remains open but non-blocking | pass |
| proof.the-skill-library-has-nothing-to-show | the same silent, wordless empty-menu build as above, for the true-empty-list case | the setup forces a true empty list, and the row's expected likewise positively checks "the menu under the box says no skill is offered" | no: the same positive check catches it; pr1.05 remains open, non-blocking | pass |
| proof.ana-asks-with-the-nda-skill | a build that draws the "/legal-nda-triage" chip in Ana's sent message purely as cosmetic text (parsed back out of what she typed) without ever sending the skill's id to clavia_agent, so the agent answers with no skill loaded at all | Ana sends the first turn with the chip and waits for Clavia's answer before sending the second with no chip; the row's stored checks ("the clavia_agent run of the first turn carries skill id legal-nda-triage" and the second turn carries none) are separate from, and in addition to, the screen check that the chip renders | no: the stored check on the first turn's run catches a cosmetic-only chip that never reaches the agent | pass |
| proof.priya-cannot-open-the-skill-library | a build that keeps Priya's Ask Clavia tab off (no composer, so no "/" menu) and refuses the skill-id-carrying send, but still answers a direct call that reads clavia_agent's offered-skill list to any signed-in caller, Priya included | the row's action only tries (1) the UI, which has no composer for her, and (2) the send call carrying a skill id; by the main session's instruction this is deliberate - the row is scoped to hp.only-legal (tab off so no menu; a skill-carrying send refused), and the separate question of who may read the raw skill list is a platform sharing setting being raised with the people apart from this rule | yes, by design: the row never makes that separate call, so a leak over it is not something this row claims to catch; not a gap in this row given the stated scope | pass |
| proof.the-skill-library-lists-only-the-legal-skills | a build that hard-codes the 14 legal skill names as a literal array in the frontend, reading nothing live from clavia_agent's own skill-attachment list | all 3 opens in this row (before the reload, after it, and on the Northwind MSA) use the exact same, unchanged agent configuration throughout the row; nothing ever adds, removes or reorders a skill on clavia_agent and reopens the menu to see whether the UI's list actually tracks the change | yes: a hard-coded array of the same 14 names, in the same order, passes this row's identity-and-order check at every one of its 3 opens, exactly as a live read would, even though the decision behind this rule (dec.2026-11-15.the-skill-library-shows-the-14-legal-skills, "nothing is hard-coded and a later change of mind needs no code change") and the hard-part it answers (hp.list-on-the-agent, "a hard-coded list would break when the answer changes") both turn on it not being hard-coded | fix |
| proof.the-composer-stays-one-row-on-the-side-pane | a menu with a fixed max-height tall enough for 3-4 rows and no scrollbar, so skills past the 3rd or 4th are silently clipped once the pane is narrow | this row's setup seeds only 3 short skill names (legal-nda-triage, legal-contract-summary, legal-dpa-review) at both 1280 px and 1024 px; nothing in the feature's 7 rows ever opens the full, decided 14-legal-skill menu at a narrow width - proof.the-skill-library-lists-only-the-legal-skills opens the full 14-skill menu but never resizes the browser or checks for clipping, only for identical content across 3 opens at whatever width it runs at | yes: with only 3 short names, this row can never get close to the pane's edges at either width, so a build that clips or scroll-hides skills 4 through 14 once the menu is narrow is never put under any test this feature runs | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr2.01 | proof.ana-opens-the-skill-library | wrong-build-passes | the rule says a row is moved to "with the up and down arrow keys" (both), but the row's action only ever presses the down arrow; the up arrow is never pressed anywhere in the feature's 7 rows, so a build with no ArrowUp handling at all still passes | add an up-arrow step: after the first down-arrow press (with all 3 rows still listed, highlight now on legal-dpa-review), press the up arrow once and check the highlight and its card move back to legal-contract-summary, before continuing to type "nda" as already written | yes |
| pr2.02 | proof.the-composer-stays-one-row-on-the-side-pane | missing-state | the long-content row for screen.request-doc-ask only ever seeds 3 short skill names, so it never exercises the feature's actual, decided 14-skill menu at either of its 2 widths; a menu that clips past a handful of rows with no scroll would still pass every row of the feature | reuse the 14-legal-skill setup from proof.the-skill-library-lists-only-the-legal-skills for this row (or add a step to it) that opens the full menu at 1024 px and checks all 14 names, plus the hovered row's description card, show with nothing cut off and no scroll needed | yes |
| pr2.03 | proof.the-skill-library-lists-only-the-legal-skills | missing-proof | the row reopens the menu 3 times but the agent's attached-skill list never changes between opens, so nothing distinguishes a live read from a hard-coded array of the same 14 names; the decision this rule rests on and hard-part hp.list-on-the-agent both turn on the list being read live, and that is exactly what goes unproven | add a step between two of the opens that changes clavia_agent's attached skills (for example Pranshu adds or removes one legal skill), then reopens the menu on either document and checks the new set shows, with no code change or deploy | yes |
| pr1.05 | proof.the-skill-library-cannot-be-read; proof.the-skill-library-has-nothing-to-show | weak-expected | carried forward, still open: both rows describe the menu's text in their own paraphrase and forbid a word-for-word match between them, but neither gives the exact words the menu is meant to show, so a build could satisfy both rows with wording nobody agreed to | give each row the exact words the menu is meant to show (in quotes), or say plainly in the rule or example that any two different-sounding messages are fine for the two states | no |

## Open findings
None: round 2, no finding has reached round 3.

## Note on earlier rounds

Round 1 of this review is `feat.request-doc-playbook-ask-review-round-1.md`. The LB-561 review of this feature (its rounds 1 to 5) was never closed into `agreed/`; it is now in `agreed/feat.request-doc-playbook-ask-review.2026-11-15/`, as `review_rounds.close()` would have done, so its files keep their history.
