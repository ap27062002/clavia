---
id: hard-parts.slice.legal-review-answer-unverify
kind: hard-parts
slice: slice.legal-review-answer-unverify
change: chg.2026-12-04.legal-review-answer-unverify
status: draft
---

# Hard parts: slice.legal-review-answer-unverify

The change takes the verification off an answer: the control's own words, the emptied verified-by and
verified-on, the message with Undo, History's line, and Undo putting the verification back by the person
and on the date it had before. Everything reads and writes the one sample store. The finders found four
code hard parts and no book, reference, findings or scale one; the real ones are the missing verified-on
and the copy of who verified it that Undo needs.

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched thing and action | finders/book.md | 0 |
| code | the code of the touched action, at the newest version | finders/code.md | 4 |
| reference | the reference product docs (none: Legal Brain copies no product; the prototype is the screens source) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.verified-on | An answer carries no verified-on, so an unverify has no date to empty and Undo has none to put back | the rule empties verified-on and Undo restores "by the person and on the date it had before"; the sample answer holds verifiedBy alone, so the field must be added to the sample answer and written by every verify path | code.1 | fe:data/reviewTablesSample.ts "verifiedBy?: string" | proof: an unverify empties verified-by and verified-on, and Undo puts both back as they were | kept |
| hp.undo-needs-a-copy | The store's one write returns the answer itself and keeps no copy of who verified it or when | the unverify path must hand Undo the person and the date it took off, so it must return them, and Undo must write them back without making the person who pressed Undo the verifier | code.2 | fe:data/reviewTables.ts "return { ...a }" | proof: Undo verifies the answer again by Grace on the date she verified it, not by whoever pressed Undo | kept |
| hp.one-message-area | The card's message area is the screen's own `rv-toast`, and today an unverify only calls a plain toast | "Verification removed" with Undo for 10 seconds must use the one message area the row and column removals already use, or the same message shows in two places | code.3 | fe:clavia/reviewTables/ReviewTableScreen.tsx "await undoRemove(undo.removed)" | proof: Verification removed shows in the one message area with Undo, and it stays 10 seconds | kept |
| hp.one-control | The card's Verified control already toggles, so its pressed state and its words live in one place | the book gives Verified its own control id (screen.review-cell-card.verified) and its own words, and the control must not grow a second behaviour beside it | code.4 | fe:clavia/reviewTables/ReviewTableScreen.tsx "onClick={() => onVerify(!answer?.verified)}" | proof: the card shows one control, pressed on a verified answer, reading Verified · click to unverify, and pressing it takes the verification off | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | hp.verified-on: the verified-on the unverify empties is a new field on the sample answer, in memory for the session; no stored shape, object or automation changes |
| Scale and read limits | does not apply: one answer and its one row are read to know who may act, and no list is read |
| Abuse | does not apply: nothing here is reachable by a caller who skips the screen, and the who-may check is the book's own condition (legal-review-table.c.may-review-the-row) |
| Who may do it | hp.one-control: the control shows only to who may review the row, so a wrong reading shows an act to someone who may not |
| How it reaches people | does not apply: no message is sent, no timer runs beyond the Undo's 10 seconds, and no outside client reads anything |
| Links to other things | does not apply: the book's own Ripple section says an unverify changes only the answer's own review fields and no link |
| History that must survive a delete | hp.undo-needs-a-copy: the line the unverify writes names the person, and it goes with the answer, its row or its table as before |
| People part way through | does not apply: an answer has no part-way state and no reach row names one |
| Different behaviour per kind | does not apply: the message, the line and the state are one kind of thing each, and the kind row already exists |
| Two things at the same time | does not apply: the store is one in-memory copy in one browser tab, so two people cannot reach it at once |
| A trigger or timer that runs twice | does not apply: nothing is triggered; the only timer is the Undo's own 10 seconds, which is cleared and re-armed on each message |
| Old data and the move to the new rule | does not apply: there is no stored review table anywhere to move, and the verified-on is added to the sample only |
