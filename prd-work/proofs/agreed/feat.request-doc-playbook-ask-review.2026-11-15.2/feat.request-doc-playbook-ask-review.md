---
id: proof-review.request-doc-playbook-ask.round-3
kind: proof-review
slice: feat.request-doc-playbook-ask
reviewed_by: proof-reviewer-lb-840-skill-library-round-3
round: 3
status: done
---

# Proof review: feat.request-doc-playbook-ask, round 3 (slice.legal-document-ask-skill-library)

A fresh reviewer: wrote no row, no book page, and no earlier round of this batch. Read from the book
only: `feature_proofs.py list` and `check` for the feature and this slice (P20-P30 all 0), the 7 rows
under `legal-document.ask-in-pane.r.slash-opens-the-skill-library` and
`legal-document.ask-in-pane.r.a-picked-skill-is-loaded` in `prd/proofs.md` as they stand now, the two
rules' full text and examples, the `legal-document.ask-in-pane.r.who-may-ask` and
`...r.the-tab-for-non-legal` rules the shared row also proves, the `legal-document.ask-in-pane` action
page's own words ("It is the Word add-in's Ask tab, drawn on the request page"), the
`screen.request-doc-ask*` rows and their states table, `dec.2026-11-15.the-skill-library-shows-the-14-
legal-skills.md`,
`prd-work/slices/slice.legal-document-ask-skill-library/{chg.md,cases.md,hard-parts.md}` (hard parts
`hp.two-mounts`, `hp.only-legal`, `hp.list-on-the-agent`, `hp.one-row-box`, all `kept`), and rounds 1 and
2 of this review (`pr1.01`-`pr1.05`, `pr2.01`-`pr2.03`). No code was read.

Every round-2 finding, and round 1's still-open `pr1.05`, was re-checked against the rows as they stand
now:
- **pr2.01** (wrong-build-passes, only the down arrow was ever pressed): fixed. The row now presses the
  down arrow once, then the up arrow once, while all 3 rows are still listed, and checks the highlight
  and its card move forward and then back, before narrowing to "nda".
- **pr2.02** (missing-state, the long-content row never stressed the real 14-skill menu): fixed. The row
  now seeds the same 14 legal skills (and the 5 hidden working skills) as
  `proof.the-skill-library-lists-only-the-legal-skills`, and checks all 14 show with nothing cut off and
  nothing scrolled past.
- **pr2.03** (missing-proof, nothing distinguished a live read from a hard-coded array): fixed. The row
  now reopens the menu a 4th time with the browser's own read of `clavia_agent`'s offered skills
  intercepted to answer only 2 names, and checks the menu shows exactly those 2, then a 5th time with the
  call let through again, checking the full 14 return. A build that caches the parsed list in memory
  across opens, rather than reading it live each time, would ignore the 4th open's intercepted answer
  and still show the old 14 (or the 5th open's un-intercepted answer would not differ from the 4th if the
  cache were genuinely stuck) - either way this row's checks would catch it.
- **pr1.05** (weak-expected, no exact quoted wording for the two "no skill" messages; non-blocking):
  still open, but narrower than stated in rounds 1-2. The book's own worked example
  (`x.the-skill-library-cannot-be-read`) reads, word for word, "the menu under the box says the skills
  could not be loaded, and lists none" - and the row for `proof.the-skill-library-cannot-be-read` quotes
  that example verbatim, so that row already has exact book wording, not a paraphrase. Only
  `proof.the-skill-library-has-nothing-to-show`'s "says no skill is offered" is still the writer's own
  paraphrase; the rule's text for that case ("When no skill is offered it says so") gives no exact words
  to quote. Still non-blocking, carried forward for the one row that still lacks book wording.

This round also ran passes 1-7 of the method fresh against all 7 rows, hunting for brothers of each kind
of fault, not only the carried-forward findings. It found 2 new blocking gaps that neither round 1 nor
round 2 reached, both rooted in the same hard part: `hp.two-mounts` in `hard-parts.md` is `kept`, not
`dropped`, and names its own proof target in full - "typing / in the Word pane's Ask Clavia and in the
request document side pane's Ask Clavia both open the skill library" - because the two mounts share one
component (`fe:word/WordPane.tsx "import('@/ask/AskScreen')"`) but a change made for one can still break
only the other. Every one of this feature's 7 rows opens Ask Clavia solely through the request page's
side pane (`screen.request-doc-ask.*`); none opens it from inside Word. The rule's own worked example
(`x.ana-opens-the-skill-library`) is in fact set with the document "open in Word", which this slice's
rows reinterpreted as the side pane without ever adding a row for the Word pane itself. The same gap
shows twice: once as a missing proof of the Word pane opening the menu at all (pr3.02), and once as a
hard part with its own stated target width going untested (`hp.one-row-box`: "at 340 by 600 and 340 by
400", the Word add-in task pane's narrow size) while the one row that exists for this risk tests only
1280 px and 1024 px, the side pane's own wide desktop sizes (pr3.01).

## 1. Counts
| measure | count |
|---|---|
| proofs read | 7 |
| proofs with a wrong build tried | 7 |
| rules and journey steps checked against their row | 4 (legal-document.ask-in-pane.r.slash-opens-the-skill-library, r.a-picked-skill-is-loaded, r.who-may-ask, r.the-tab-for-non-legal; no journey step proves these rules) |
| findings, blocking | 2 |
| findings, not blocking | 1 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.ana-opens-the-skill-library | a build that wires the "/" menu, the up/down arrows, the hover-description card and the chip-insert only inside the request-document side pane's own composer component, leaving the Word add-in's separate task-pane mount (the already-shipped LB-840 code path) untouched by this feature's own change - so a later shared-component refactor this feature's PR makes could silently break the Word pane's arrow handling, hover card or chip-insert, or simply never extend the newly-decided 14-skill list to it, with no row anywhere noticing | every step of this row opens Ask Clavia only from `screen.request-doc-ask.tab`, the side pane; nothing in the row, or in any of the other 6, ever opens Ask Clavia from inside Word itself. The rule's own worked example (`x.ana-opens-the-skill-library`) is given with the document "open in Word", and `hp.two-mounts` in this slice's own `hard-parts.md` is `kept`, naming exactly this risk and its proof target: both mounts open the menu | yes: a build that only touches, or only correctly extends, the side pane passes every row of this feature; nothing here ever opens the Word pane to check it still works, or now shows the same 14 skills | fix |
| proof.the-skill-library-cannot-be-read | a build that shows no distinct wording at all on a failed read - a bare, empty-looking menu with no "could not be loaded" text | the setup forces the read to fail, and the row's expected positively checks "the menu under the box says the skills could not be loaded", words quoted verbatim from the rule's own worked example `x.the-skill-library-cannot-be-read` | no: the positive screen check for that exact, book-given wording catches a silent build | pass |
| proof.the-skill-library-has-nothing-to-show | the same silent, wordless empty-menu build, for the true-empty-list case | the setup forces a true empty list, and the row's expected positively checks "the menu under the box says no skill is offered" - the writer's own words, since the rule gives no exact wording for this case ("it says so") | no: the positive check still catches a silent build; but the exact wording itself is the writer's invention, not a book quote (pr1.05, non-blocking) | pass |
| proof.ana-asks-with-the-nda-skill | a build that draws the "/legal-nda-triage" chip in Ana's sent message purely as cosmetic text, parsed back out of what she typed, without ever sending the skill's id to clavia_agent | Ana sends the first turn with the chip and waits for Clavia's answer before sending the second with no chip; the row's stored checks on each turn's run are separate from, and in addition to, the screen check that the chip renders | no: the stored check on the first turn's run catches a cosmetic-only chip that never reaches the agent | pass |
| proof.priya-cannot-open-the-skill-library | a build that keeps Priya's Ask Clavia tab off (no composer, so no "/" menu) and refuses the skill-id-carrying send, but still answers a direct call that reads clavia_agent's offered-skill list to any signed-in caller, Priya included | the row's action only tries (1) the UI, which has no composer for her, and (2) the send call carrying a skill id; by the main session's instruction this is deliberate - the row is scoped to `hp.only-legal` (tab off so no menu; a skill-carrying send refused), and the separate question of who may read the raw skill list is a platform sharing setting raised with the people apart from this rule | yes, by design: the row never makes that separate call, so a leak over it is not something this row claims to catch; not a gap in this row given its stated scope | pass |
| proof.the-skill-library-lists-only-the-legal-skills | a build that hard-codes the 14 legal skill names as a literal array, reading nothing live from clavia_agent's own skill-attachment list, or one that caches the parsed list in memory across opens instead of reading it live each time | the row opens the menu 5 times; the 4th has the browser's own read of clavia_agent's offered skills intercepted to answer with only 2 names, and the 5th lets the real answer through again - a hard-coded or stuck-cached build would keep showing all 14 (or the same 2) through both opens instead of tracking the intercepted answer and then the real one | no: the 4th open's check that exactly the 2 intercepted names show, and the 5th open's check that the full 14 return, together catch a hard-coded or cache-stuck build | pass |
| proof.the-composer-stays-one-row-on-the-side-pane | a build that keeps the empty box one row and the full "/" menu fitting, with nothing clipped, at 1280 px and 1024 px, but wraps the box to two rows, or clips or cannot scroll to some of the 14 skill names, once the pane is as narrow as the Word add-in's own task pane (about 340 px wide) | the row's action only ever resizes to 1280 px and then 1024 px; `hard-parts.md`'s `hp.one-row-box` is `kept` and states its own proof target in full - "at 340 by 600 and 340 by 400 the empty box stays one row and the / menu fits" - a width this row never reaches | yes: nothing in this row, or any other row of the feature, ever opens the composer or the "/" menu at 340 px wide, so a build that only holds up at the two wide desktop widths this row tests passes every row of the feature | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr3.01 | proof.the-composer-stays-one-row-on-the-side-pane | wrong-build-passes | the row tests the one-row box and the "/" menu's fit only at 1280 px and 1024 px; `hard-parts.md`'s own `hp.one-row-box` (status `kept`) names its proof target as "at 340 by 600 and 340 by 400", the Word add-in task pane's narrow width, where the one-row risk is real - a build that keeps the box one row and the menu intact at the two wide desktop widths tested here but wraps or clips at 340 px wide still passes every row of this feature | add two more opens of this row at 340x600 and 340x400 (as `hp.one-row-box` asks), checking the same one-row empty box and the same full, unclipped, scrollable 14-skill menu there too | yes |
| pr3.02 | proof.ana-opens-the-skill-library | missing-proof | `hp.two-mounts` (`hard-parts.md`, `kept`) asks a proof that typing "/" opens the skill library both in the Word add-in's own Ask Clavia tab and in the request document's side pane; every one of this feature's 7 rows opens Ask Clavia only from the side pane (`screen.request-doc-ask.*`), none from inside Word itself, even though the rule's own worked example is given with the document "open in Word". A build that implements the menu, arrows, hover card and chip-insert only in the side pane, never touching or breaking the already-shipped Word pane (LB-840) code path, passes every row here | add a step, in this row or a new one, that opens the same document's Ask Clavia tab inside Word itself (the add-in's task pane) and repeats the "/" open, narrowing and pick steps there, checking the same menu, arrow behaviour and chip insert | yes |
| pr1.05 | proof.the-skill-library-has-nothing-to-show | weak-expected | carried forward, narrowed: `proof.the-skill-library-cannot-be-read`'s wording is now an exact quote of the book's own worked example, so it no longer belongs to this finding. `proof.the-skill-library-has-nothing-to-show` still reads "says no skill is offered" in the writer's own paraphrase; the rule gives no exact wording for this case ("it says so"), so a build could use different wording than this and no reader could tell whether it is right | give this row the exact words the menu is meant to show once the book states them, or say plainly in the rule or example that any wording along these lines is fine for this case | no |

## Open findings
| finding | what | why left open |
|---|---|---|
| pr3.01 | F-2026-11-15-984429: `proof.the-composer-stays-one-row-on-the-side-pane` only tests 1280 px and 1024 px, never the 340x600/340x400 the hard part names as this risk's real proof target | the row still needs a step at the Word add-in's own narrow width; not fixed by round 3 |
| pr3.02 | F-2026-11-15-217076: no row of this feature ever opens Ask Clavia's "/" menu from inside the Word add-in itself, only from the request document's side pane, though `hp.two-mounts` asks for both | a row (or a new one) needs a Word-pane open added; not fixed by round 3 |

## Note on earlier rounds

Round 1 of this review is `feat.request-doc-playbook-ask-review-round-1.md`; round 2 is
`feat.request-doc-playbook-ask-review-round-2.md`. The LB-561 review of this feature (its rounds 1 to 5)
was never closed into `agreed/`; it is now in `agreed/feat.request-doc-playbook-ask-review.2026-11-15/`,
as `review_rounds.close()` would have done, so its files keep their history.
