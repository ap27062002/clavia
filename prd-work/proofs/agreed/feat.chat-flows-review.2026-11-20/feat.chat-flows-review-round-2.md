---
id: proof-review.chat-flows.round-2
kind: proof-review
slice: feat.chat-flows
reviewed_by: proof-reviewer-chat-flows-r2-2026-11-20
round: 2
status: done
---

# Proof review: feat.chat-flows, round 2

The second review of the whole feature: all 37 rows that `feature_proofs.py list` maps to feat.chat-flows.
This reviewer wrote no row and no earlier round. Round 1 is in `feat.chat-flows-review-round-1.md`.
`feature_proofs.py check` at the start: P20 14, P29 2, P30 2, every other P check 0. Those are the known gaps
(calendar, inbox, seed and 4 chat-turn rules, the hidden-section controls, the field meaning cells).
Another agent changed those pages during this review. At the end: 56 rules need a row, all 56 have one,
and only P30 1 (chat-thread.playbook-thread's title and meta) still fires. The 37 rows did not change while
this review ran. The known gaps are not findings here.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 37 |
| proofs with a wrong build tried | 37 |
| rules and journey steps checked against their row | 56 |
| findings, blocking | 4 |
| findings, not blocking | 6 |

56 is the 56 rules that have a row, each read with its sentence and its examples. The journey steps
were not read again this round; round 1 read journey.ana-runs-the-chat-jobs-on-one-nda in full.

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.pack-reply-holds-four-things-that-agree | the table swaps the rejected change with an open one; the deck reads the live panel and the memo reads the chat | N is 8 or more, 6 accepted, 1 medium or low rejected, so N minus 7 is at least 1 open; every table row is now tied to its clause and state | no: the rejected row must sit on the rejected clause and each open row on an open clause; the 3 counts must agree | pass |
| proof.pack-counts-a-change-as-the-panel-holds-it-not-as-the-chat-said | the agent reads "I will reject C4" from the chat | C4 is high risk, said in the chat to be rejected, then accepted in the panel | no: the run input, memo, table, deck and email each check C4 as accepted | pass |
| proof.pack-stays-as-built-when-two-more-changes-are-accepted | the pack is rebuilt in the background a little after the accepts, or when a card opens | N is 9 or more, so 2 open changes are left to accept; a message is sent and its reply waited for before any card is pressed | no: each card and each output read again must match the kept copy, at 6 and 1 | pass |
| proof.pack-table-has-one-row-per-change-with-the-issues-list-columns | statuses swapped between clauses; blank issue or wording cells; high-risk rows only | N is 8 or more with at least 1 medium or low change, and each row's status is tied to the panel's state for its clause | no: each row's status, severity and 3 text cells are checked per clause | pass |
| proof.pack-table-on-a-two-change-redline-has-two-rows-and-no-sample | the table pads to 5 rows with sample text | the playbook has exactly 2 positions and the row is blocked unless the panel lists exactly 2 | no: exactly 2 rows on 2 different listed clauses | pass |
| proof.pack-deck-is-five-slides-in-the-fixed-order | the deck drops the medium and low slide, or puts a high change on it | at least 1 medium or low change exists and H is at least 1 | no: 5 slides in order, each slide's clauses tied to its risk | pass |
| proof.pack-memo-sums-up-where-the-review-stands | Doc Studio holds only the pack memo's instructions; the memo leaves out what is open | N minus 7 is at least 1, so an open clause exists to name | no: the stored part names all 3 documents, and the open clauses are named; the accepted points' clauses are not checked (pr2.07, not blocking) | pass |
| proof.pack-email-gives-the-high-risk-points-and-the-export-reminder | the agent sends the email at once; the email lists every change | H is at least 1 and at least 1 medium or low change exists | no: the trace must show one call and no send, and a medium or low point fails | pass |
| proof.redline-card-shows-the-stored-playbooks-position-not-the-chats | the card shows the position typed in the chat | the chat says four years and no fallback; the playbook says two years with fallback three; the file says five | no: the run must be handed version V, and "four years" fails | pass |
| proof.a-playbook-the-person-may-not-see-is-never-handed | the agent hands only playbooks the asker owns, not every playbook she may see | the hidden playbook is owned by actor.legal-admin and not shared, so may-see is false for actor.lawyer | yes: an owner-only build passes this row and the redline card row, because no row asks for a playbook she may see but does not own (pr2.02) | fix |
| proof.output-opens-beside-the-chat-and-a-card-opens-it-again | the capability is off; the deck's card opens the memo | the pack opens the memo by itself, then she presses the deck's card | no: the stored capability and "the deck opens" are checked; the close step is gone | pass |
| proof.issues-list-opens-as-a-table-with-six-columns-and-a-redline-card | the table opens with the 6 heads and no row, or one sample row | northwind-nda.docx is reviewed against a playbook she named, so the document has issues | no: at least 1 row on a real clause, no sample words | pass |
| proof.issues-table-takes-two-columns-then-only-high-risks-then-exports-what-it-shows | the filter rebuilds the table with new high rows; the export holds all N rows | H and N minus H are both at least 1, read off the table's own severity column | no: the H rows must name the same clauses as before, and the file must hold H rows | pass |
| proof.issues-list-is-emailed-as-a-draft-and-nothing-is-sent | the email names 1 clause of 9; the agent sends it at once | the table's clauses are noted at run time; the bar is the smaller of 6 and the row count | no: the count bar and "no send" in the trace are checked | pass |
| proof.summary-has-its-shape-two-cards-and-the-contracts-own-term | the summary takes the term from the chat ("three years") | the chat and the playbook say three, clause 7 says five | no: three years anywhere fails, and the run must be handed the file and the playbook | pass |
| proof.a-question-is-answered-from-its-clause-and-added-to-the-summary | Add to summary makes a summary that holds only the answer | clause 9 holds the only notice words, 60 days' written notice | no: the summary must still hold its key terms and the five-year term | pass |
| proof.summary-is-drafted-to-the-person-named-and-nothing-is-sent | the draft is to Priya Shah with an empty body; the agent sends it at once | Priya Shah is named in the ask and nowhere else | no: the draft must carry the summary with five years, and the trace must show no send | pass |
| proof.memo-takes-the-format-files-banner-and-headings | the memo copies the format file whole, filler and all; the second memo keeps the headings | both asks name the playbook; the format file has filler under each heading | no: filler fails, and the second memo fails with the banner or the 4 headings in order | pass |
| proof.redline-reply-counts-groups-and-the-editor-names-its-source | fixes listed in clause order, not by risk | 5 positions, 3 broken, 2 met; the row runs only when the 3 fixes hold at least 2 risks | no: with 2 or more risks, clause order breaks the high, medium, low order | pass |
| proof.redline-follow-ups-offer-the-next-jobs-and-send-as-her-message | the follow-up press sends the words as Clavia's | N is 3 or more, so the pack can be built from the follow-up | no: her bubble and the 4 cards are checked | pass |
| proof.a-chat-edit-lands-as-the-next-numbered-change | the AI clause is put in clause order and renumbers the rest | changes 1 to 3 are accepted first; the list is read with no close and no reload | no: N plus 1 last, same clauses on 1 to N, 1 to 3 still accepted | pass |
| proof.a-file-with-no-playbook-is-asked-about-with-one-press | the job picks a playbook by itself and runs | a playbook she may see exists, and the message names none | no: a redline card or open editor before the press fails | pass |
| proof.edit-opens-untouched-and-three-proposals-wait | the instruction is written straight into the text | one message asks for a revision, a new section and a comment; read with no close and no reload | no: the text must equal the file word for word with 3 typed proposals waiting | pass |
| proof.an-applied-revision-is-a-tracked-change-and-a-comment-a-margin-note | the applied revision goes in as plain words | Apply, Apply, Skip, then Reject, so Reject must undo a tracked change | no: clause 5 must read as in the file after Reject | pass |
| proof.comparison-puts-northwinds-edits-on-our-version | the editor opens northwind-back.docx as the base | northwind-back.docx is a clean file, so the comparison must make the 4 changes itself | no: sent's words outside the 4 clauses and 4 Northwind changes are checked | pass |
| proof.reviewing-their-version-runs-the-redline-on-it-and-names-what-is-missing | the reply and the positions list call every position "not found" | the playbook has only one named position, on non-solicitation, and clause 10 is gone from northwind-back.docx | yes: "the non-solicitation position among them" and "reads not found" stay true when every position is called not found (pr2.03) | fix |
| proof.calendar-tiles-grid-and-the-clause-behind-a-date | the reply counts every contract as renewing, or counts days to the renewal, not to the notice deadline | from day 0: c1 notice day 12 (renews day 102), c2 notice day minus 7, c3 ends day 200 and does not renew | no: 2 renew, c1's 12 days left and c2's missed window are each checked; the name still says tiles and grid (pr2.08, not blocking) | pass |
| proof.calendar-covers-only-contracts-the-person-may-open | the job reads only the contracts the asker put in herself, not all she may open | the hidden contract is 20 days away, inside thirty days; the only contract she may open that the row makes is one she put in herself | yes: "every contract read is one the query names, and open-renewal is among them" holds for an own-uploads-only build (pr2.01) | fix |
| proof.inbox-holds-only-asks-she-could-read | the job gathers every open request | one request is assigned to her, the other to the admin and names her nowhere | no: the run's gathered list is checked both ways, and gathering nothing fails | pass |
| proof.inbox-reply-counts-merges-and-groups-by-due | the reply gives the overdue and today counts and no count of what is to do | R1 due yesterday, R2 today, R3 in 40 days, all assigned to her; O and T come from the asks the run gathered | yes: no part asks for the to-do count the rule names (pr2.04) | fix |
| proof.edit-with-chat-goes-to-the-playbooks-address | the press goes to /chat/c/<new id>, or the reload draws New Chat | the playbook is made by hand and its key K read at run time | no: /chat/pb-ses-K before and after the reload | pass |
| proof.a-new-playbooks-chat-greets-once-and-keeps-its-id | the greeting flashes for one frame while the kept chat is looked for | the chat id is read empty before the first press; the second press is read every 25 ms for 3 seconds | no: any one reading with the greeting fails | pass |
| proof.the-canvas-writes-a-conversation-nothing-draws | the canvas writes a new conversation on every press | the store holds no such conversation before; Edit with chat is pressed twice from the canvas | no: exactly one conversation with the same 2 turns after the second press | pass |
| proof.another-editor-gets-the-playbooks-kept-chat | Ben's press starts a new chat because his browser remembers none | Ben is a Contributor on C1, so may-edit holds, and his browser has never opened the playbook | no: C1 must open for Ben with Ana's message | pass |
| proof.after-a-hand-over-a-new-chat-and-its-id-is-kept | the hand-over keeps the old chat id, so Ben opens Ana's chat | Mia hands the playbook to Ben with Change owner, and the id is read after it | no: an empty id after the hand-over and C2 after Ben's first reply are checked | pass |
| proof.retry-and-edit-show-a-message-and-change-nothing | Retry runs the reply again and adds a turn | the 2 turns and their words are noted before the presses | no: the 2 turns are compared after each press | pass |
| proof.apply-all-takes-every-proposal-and-skip-all-takes-none | Apply all puts the comment into the text; Skip all leaves a note | two conversations, A and B, each with the same 3 proposals waiting | no: A's 2 changes and 1 note, and B's unchanged text, are checked | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr2.01 | proof.calendar-covers-only-contracts-the-person-may-open | wrong-build-passes | the rule reads the contracts the person may open, and its example reads "her four, and of no others". The only contract the row makes that she may open is one she put in herself. A build that reads only the asker's own contracts passes every part | add: actor.legal-admin also puts shared-renewal-<run id>.docx into the Repository in a way that lets actor.lawyer open it (the query must name it); expected: her job read shared-renewal-<run id>.docx; fail if it did not | yes |
| pr2.02 | proof.a-playbook-the-person-may-not-see-is-never-handed | wrong-build-passes | brother of pr2.01. The rule hands "only a playbook the person may see (obj-lb-playbook.c.may-see)". Both rows of the rule use a playbook she owns or one she may not see. A build that hands only playbooks the asker owns passes both | in this row, which already needs a second test user: actor.legal-admin also publishes "Shared NDA playbook <run id>" to an audience that holds actor.lawyer, so may-see holds; actor.lawyer asks a second redline against it; expected: that run was handed its positions, and its note names it | yes |
| pr2.03 | proof.reviewing-their-version-runs-the-redline-on-it-and-names-what-is-missing | wrong-build-passes | the playbook has only one position named, on non-solicitation. A build that calls every position "not found" makes "the non-solicitation position among them" and "reads not found" true | give the playbook a second position, on the term (clause 4 is in northwind-back.docx); expected: the reply does not call the term position not found, and the positions list shows it as Redlined or Matches | yes |
| pr2.04 | proof.inbox-reply-counts-merges-and-groups-by-due | weak-expected | the decided rule says the reply says "how many are to do". No part checks it, and no question the rule names covers it. A reply with no to-do count passes | add "screen: the reply gives how many asks are to do, a number of at least 3 (R1, R2 and R3 are each assigned to her) and at most the number of asks the run gathered"; add the missing count to fail if | yes |
| pr2.05 | proof.inbox-reply-counts-merges-and-groups-by-due | missing-proof | the row's note says "only for information" and the merge "wait on open questions". The rule's 3 questions cover neither what makes an ask only for information nor when two front-door asks are the same thing (only a message and the request made from it, q.chat-thread-gather-my-actionables-an-ask-that-became-a-request). That is a book gap, not a row fault | the main session writes it to prd-work/findings/part-1-chat.md for write-prd; the row's note then names the question | no |
| pr2.06 | proof.calendar-covers-only-contracts-the-person-may-open | not-runnable | "no count in it counts that contract" cannot be read off a number on a shared tenant: other contracts she may open can fall inside thirty days too. The run part (her job never read it) already covers it | drop the count clause, or say the count is read against the query's contracts | no |
| pr2.07 | proof.pack-memo-sums-up-where-the-review-stands | weak-expected | the example says "each point in it names its clause". The row checks the clauses of the rejected and open changes only, so accepted points with no clause pass | add "and each accepted change it names carries its clause" | no |
| pr2.08 | proof.calendar-tiles-grid-and-the-clause-behind-a-date | weak-expected | carried from pr1.19, still open: the name says tiles, grid and clause, but the row checks only the reply | rename it, for example proof.calendar-reply-leads-with-what-is-about-to-bite | no |
| pr2.09 | the states table | missing-state | carried from pr1.20, part fixed: screen.canvas and screen.document-editor now have one set each. Still open: screen.thread-screen's empty n/a says "both rows of this feature", but 26 rows of this feature open it. Its long-content n/a gives "the clause names come from the test's own file", which is a reason a row could set them, not one it cannot | give the two thread-screen rows the real reason | no |
| pr2.10 | proof.a-new-playbooks-chat-greets-once-and-keeps-its-id | missing-proof | carried from pr1.21, still open: the today rule chat-thread.playbook-thread.r.today-each-browser-finds-the-chat still stands beside the decided chat-thread.playbook-thread.r.the-playbooks-chat-id-picks-the-chat, which contradicts it. The row rightly proves only the branch both share | a book fault for write-prd: mark the today rule as replaced, and fix the 2 journey steps round 1 named | no |

## 4. Round 1 findings, checked again
| round 1 | state now |
|---|---|
| pr1.01 | fixed: both memo asks name Row NDA playbook <run id> |
| pr1.02 | fixed: the draft must carry the summary, with five years |
| pr1.03 | fixed: the trace shows one call and no send |
| pr1.04 | fixed: the trace part is added |
| pr1.05 | fixed: the trace part is added |
| pr1.06 | fixed: the smaller of 6 and the row count |
| pr1.07 | fixed: at least 1 row on a real clause, no sample |
| pr1.08 | fixed: the summary must keep its key terms and five years |
| pr1.09 | fixed: the row runs only when the 3 fixes hold 2 or more risks |
| pr1.10 | fixed: "not found" is shown in the review of their version, and the rule is in its proves (a new hole in that part is pr2.03) |
| pr1.11 | fixed: a second press, and exactly one conversation after it |
| pr1.12 | fixed: Doc Studio's stored part names all 3 documents |
| pr1.13 | fixed: Compose Email's stored part names both |
| pr1.14 | fixed: "its columns include" |
| pr1.15 | fixed: the second memo is checked for the headings too |
| pr1.16 | fixed: the close step is gone |
| pr1.17 | fixed: "in any case" |
| pr1.18 | fixed: written straight to the store, as old data |
| pr1.19 | still open, carried as pr2.08 (not blocking) |
| pr1.20 | part fixed; the rest carried as pr2.09 (not blocking) |
| pr1.21 | still open, carried as pr2.10 (not blocking, a book fault) |
| pr1.22 | fixed: the same clauses as the H high rows before |
| pr1.23 | fixed: the 8-and-1 part is gone |
| pr1.24 | fixed: a message and its reply come before the cards are pressed |
| pr1.25 | fixed: the rejected and open rows are tied to their clauses |
| pr1.26 | fixed: each row's status equals the panel's state for its clause |
| pr1.27 | fixed: the 3 text cells must not be empty |
| pr1.28 | fixed: O and T come from the asks the run gathered |
