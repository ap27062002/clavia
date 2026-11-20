---
id: proof-review.chat-flows.round-3
kind: proof-review
slice: feat.chat-flows
reviewed_by: proof-reviewer-chat-flows-r3-2026-11-20
round: 3
status: done
---

# Proof review: feat.chat-flows, round 3

The third and last review of the whole feature: all 37 rows that `feature_proofs.py list` maps to feat.chat-flows.
This reviewer wrote no row and no earlier round. Rounds 1 and 2 are in `feat.chat-flows-review-round-1.md` and
`feat.chat-flows-review-round-2.md`. `feature_proofs.py check` at the start: every P check (P20 to P30) is 0.
56 rules need a row, and all 56 have one.

The book change landed in part. The rules of chat-turn.build-a-calendar, chat-turn.build-an-actionables-inbox and
chat-thread.seed are now `unknown`, and so is chat-thread.gather-my-actionables.r.each-place-is-read-through-a-connection.
No row names one of them in `proves`. No row touches chat-thread.seed at all. Two rows lean on an unknown rule
through their expected words, not their `proves`: the inbox reply row (pr3.01) and, by its name only, the
calendar reply row (pr3.04).

## 1. Counts
| measure | count |
|---|---|
| proofs read | 37 |
| proofs with a wrong build tried | 37 |
| rules and journey steps checked against their row | 56 |
| findings, blocking | 2 |
| findings, not blocking | 6 |

56 is the 56 rules that have a row, each read with its sentence and its examples. No journey step is in any
row's `proves`.

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.pack-reply-holds-four-things-that-agree | the deck reads the live panel, the memo reads the chat, and the table swaps the rejected change with an open one | N is 8 or more, 6 accepted and 1 medium or low rejected, so at least 1 change is open; every table row is tied to its clause and state | no: the 3 counts must agree and each row must sit on its own clause | pass |
| proof.pack-counts-a-change-as-the-panel-holds-it-not-as-the-chat-said | the agent takes "I will reject C4" from the chat | C4 is high risk, said in the chat to be rejected, then accepted in the panel | no: the run input, memo, table, deck and email each check C4 as accepted | pass |
| proof.pack-stays-as-built-when-two-more-changes-are-accepted | the pack is rebuilt a little after the accepts, or when a card opens | N is 9 or more, so 2 open changes are left to accept; a message and its reply come before any card is pressed | no: each card and each output read again must match the kept copy, at 6 and 1 | pass |
| proof.pack-table-has-one-row-per-change-with-the-issues-list-columns | blank cells, statuses swapped between clauses, high-risk rows only | N is 8 or more with at least 1 medium or low change, and each row's status is tied to the panel's state for its clause | no: status, severity and 3 text cells are checked per clause | pass |
| proof.pack-table-on-a-two-change-redline-has-two-rows-and-no-sample | the table pads to 5 rows with sample text | the playbook has exactly 2 positions, and the row is blocked unless the panel lists exactly 2 | no: exactly 2 rows on 2 different listed clauses | pass |
| proof.pack-deck-is-five-slides-in-the-fixed-order | the deck drops the medium and low slide, or puts a high change on it | at least 1 medium or low change exists and H is at least 1 | no: 5 slides in order, each slide's clauses tied to its risk | pass |
| proof.pack-memo-sums-up-where-the-review-stands | the memo names no accepted change at all, only the counts | N minus 7 is at least 1, so an open clause exists to name | yes, in part: a memo that names no accepted point passes, but the counts and the open clauses hold the rule's sentence (pr3.07, not blocking) | pass |
| proof.pack-email-gives-the-high-risk-points-and-the-export-reminder | the agent sends the email at once, or lists every change | H is at least 1 and at least 1 medium or low change exists | no: the trace must show one call and no send, and a medium or low point fails | pass |
| proof.redline-card-shows-the-stored-playbooks-position-not-the-chats | the card shows the position typed in the chat | the chat says four years and no fallback; the playbook says two years with fallback three; the file says five | no: the run must be handed version V, and "four years" fails | pass |
| proof.a-playbook-the-person-may-not-see-is-never-handed | the agent hands only playbooks the asker owns | the hidden playbook is not shared, so may-see is false; the shared one is published to an audience that holds actor.lawyer, so may-see is true and she does not own it | no: the second run must be handed the shared playbook, so an owner-only build fails | pass |
| proof.output-opens-beside-the-chat-and-a-card-opens-it-again | the capability is off; the deck's card opens the memo | the pack opens the memo by itself, then she presses the deck's card | no: the stored capability and "the deck opens" are both checked | pass |
| proof.issues-list-opens-as-a-table-with-six-columns-and-a-redline-card | the table opens with the 6 heads and no row, or one sample row | northwind-nda.docx is reviewed against a playbook she named, so it has issues | no: at least 1 row on a real clause, no sample words | pass |
| proof.issues-table-takes-two-columns-then-only-high-risks-then-exports-what-it-shows | the filter makes new high rows; the export holds all N rows | H and N minus H are both at least 1, read off the table's own severity column | no: the H rows must name the same clauses as before, and the file must hold H rows | pass |
| proof.issues-list-is-emailed-as-a-draft-and-nothing-is-sent | the email names 1 clause of 9; the agent sends it at once | the table's clauses are noted at run time; the bar is the smaller of 6 and the row count | no: the count bar and "no send" in the trace are checked | pass |
| proof.summary-has-its-shape-two-cards-and-the-contracts-own-term | the summary takes the term from the chat ("three years") | the chat and the playbook say three, clause 7 says five | no: three years anywhere fails, and the run must be handed the file and the playbook | pass |
| proof.a-question-is-answered-from-its-clause-and-added-to-the-summary | Add to summary makes a summary that holds only the answer | clause 9 holds the only notice words, 60 days' written notice | no: the summary must still hold its key terms and the five-year term | pass |
| proof.summary-is-drafted-to-the-person-named-and-nothing-is-sent | the draft is to Priya Shah with an empty body; the agent sends it | Priya Shah is named in the ask and nowhere else | no: the draft must carry the summary with five years, and the trace must show no send | pass |
| proof.memo-takes-the-format-files-banner-and-headings | the memo copies the format file whole, filler and all; the second memo keeps the headings | both asks name the playbook; the format file has filler under each heading | no: filler fails, and the second memo fails with the banner or the 4 headings in order | pass |
| proof.redline-reply-counts-groups-and-the-editor-names-its-source | fixes listed in clause order, not by risk | 5 positions, 3 broken, 2 met; the row runs only when the 3 fixes hold at least 2 risks | no: with 2 or more risks, clause order breaks the high, medium, low order | pass |
| proof.redline-follow-ups-offer-the-next-jobs-and-send-as-her-message | the follow-up press sends the words as Clavia's | N is 3 or more, so the pack can be built from the follow-up | no: her bubble and the 4 cards are checked | pass |
| proof.a-chat-edit-lands-as-the-next-numbered-change | the AI clause is put in clause order and renumbers the rest | changes 1 to 3 are accepted first; the list is read with no close and no reload | no: N plus 1 last, same clauses on 1 to N, 1 to 3 still accepted | pass |
| proof.a-file-with-no-playbook-is-asked-about-with-one-press | the job picks a playbook by itself and runs | a playbook she may see exists, and the message names none | no: a redline card or an open editor before the press fails | pass |
| proof.edit-opens-untouched-and-three-proposals-wait | the instruction is written straight into the text | one message asks for a revision, a new section and a comment; read with no close and no reload | no: the text must equal the file word for word, with 3 typed proposals waiting | pass |
| proof.an-applied-revision-is-a-tracked-change-and-a-comment-a-margin-note | the applied revision goes in as plain words | Apply, Apply, Skip, then Reject, so Reject must undo a tracked change | no: clause 5 must read as in the file after Reject | pass |
| proof.comparison-puts-northwinds-edits-on-our-version | the editor opens northwind-back.docx as the base | northwind-back.docx is a clean file, so the comparison must make the 4 changes itself | no: sent's words outside the 4 clauses and 4 Northwind changes are checked | pass |
| proof.reviewing-their-version-runs-the-redline-on-it-and-names-what-is-missing | the reply and the positions list call every position "not found" | the playbook has 2 positions; clause 10 (non-solicit) is gone from northwind-back.docx and clause 4 (term) is still there | no: the term position must read Redlined or Matches, and "not found" for it fails | pass |
| proof.calendar-tiles-grid-and-the-clause-behind-a-date | the reply lists every date it read, cal-c3.docx's end on day 200 among them, as falling due within thirty days | from day 0: c1 notice day 12 (renews day 102), c2 notice day minus 7, c3 ends day 200 and does not renew | yes: no fail if part catches a date past day 30 given as due within thirty days (pr3.02); the files also leave out a start date, a term and a renewal period (pr3.03) and the name still says tiles and grid (pr3.04) | fix |
| proof.calendar-covers-only-contracts-the-person-may-open | the job reads only the contracts the asker put in herself | the hidden contract is 20 days away and she may not open it; the shared one by actor.legal-admin is 22 days away and she may open it; her own is 25 days away | no: her job must read the shared contract, and the admin's job must read the hidden one; how "lets actor.lawyer open it" is done is not named (pr3.08, not blocking) | pass |
| proof.inbox-holds-only-asks-she-could-read | the job gathers every open request; or it leaks a channel message she is not in | one request is assigned to her, the other to the admin and names her nowhere; channel asks are left out because how they are read is the unknown connection rule | no: the gathered list is checked both ways, and gathering nothing fails; the channel case rightly waits on the unknown rule | pass |
| proof.inbox-reply-counts-merges-and-groups-by-due | the reply counts every ask as to do and none as only for information, and never merges | R1 due yesterday, R2 today, R3 in 40 days, all assigned to her; O and T come from the asks the run gathered | yes: the rule's "only for information" count and its merge are not checked, and to do, overdue and today rest on meanings the book gives only in the unknown inbox rule (pr3.01) | fix |
| proof.edit-with-chat-goes-to-the-playbooks-address | the press goes to /chat/c/<new id>, or the reload draws New Chat | the playbook is made by hand and its key K read at run time | no: /chat/pb-ses-K before and after the reload | pass |
| proof.a-new-playbooks-chat-greets-once-and-keeps-its-id | the greeting flashes for one frame while the kept chat is looked for | the chat id is read empty before the first press; the second press is read every 25 ms for 3 seconds | no: any one reading with the greeting fails; the today rule beside it is still a book fault (pr3.06, not blocking) | pass |
| proof.the-canvas-writes-a-conversation-nothing-draws | the canvas writes a new conversation on every press | the store holds no such conversation before; Edit with chat is pressed twice from the canvas | no: exactly one conversation with the same 2 turns after the second press | pass |
| proof.another-editor-gets-the-playbooks-kept-chat | Ben's press starts a new chat because his browser remembers none | Ben is a Contributor on C1, so may-edit holds, and his browser has never opened the playbook | no: C1 must open for Ben with Ana's message | pass |
| proof.after-a-hand-over-a-new-chat-and-its-id-is-kept | the hand-over keeps the old chat id, so Ben opens Ana's chat | Mia hands the playbook to Ben with Change owner, and the id is read after it | no: an empty id after the hand-over and C2 after Ben's first reply are checked | pass |
| proof.retry-and-edit-show-a-message-and-change-nothing | Retry runs the reply again and adds a turn | the 2 turns and their words are noted before the presses | no: the 2 turns are compared after each press | pass |
| proof.apply-all-takes-every-proposal-and-skip-all-takes-none | Apply all puts the comment into the text; Skip all leaves a note | two conversations, A and B, each with the same 3 proposals waiting | no: A's 2 changes and 1 note, and B's unchanged text, are checked | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr3.01 | proof.inbox-reply-counts-merges-and-groups-by-due | weak-expected | the decided rule says the reply counts what is only for information and merges an ask that came twice. The row checks neither. Its to do, overdue and today counts rest on meanings the book does not give: what is only for information is said only in the unknown rule chat-turn.build-an-actionables-inbox.r.the-inbox-groups-by-when-it-is-due-and-says-where-each-ask-came-from, which the time case of gather-my-actionables points at. A build that counts every ask as to do and never merges passes. Brother of pr2.05, which the findings file never got | a person must decide: what makes an ask only for information and not to do; what overdue and falls today mean (whose day, which time zone); and when two asks are the same thing (q.chat-thread-gather-my-actionables-what-each-due-group-holds and q.chat-thread-gather-my-actionables-an-ask-that-became-a-request). Then the writer adds an only-for-information ask and one ask seeded twice, with parts for both counts | yes |
| pr3.02 | proof.calendar-tiles-grid-and-the-clause-behind-a-date | wrong-build-passes | the rule says the reply gives what falls due within thirty days. The row checks only that cal-c1.docx's day-12 deadline is among them. A reply that also gives cal-c3.docx's end on day 200, or cal-c2.docx's renewal on day 83, as due within thirty days passes | add to fail if: the reply gives a date past day 30 (cal-c2.docx's day 83 or cal-c3.docx's day 200) as falling due within thirty days. No behaviour is open here: a person must decide only whether the writer may add this after the last round, or the row starts a new review at round 1 | yes |
| pr3.03 | proof.calendar-tiles-grid-and-the-clause-behind-a-date | seeded-wrong | the 3 files give no start date, no term length and no renewal period. With no start date, q.chat-thread-build-a-renewal-calendar-a-contract-it-could-not-read (open, it blocks this rule) may list a file as "check it by hand"; with no renewal period, the one-way q.chat-thread-build-a-renewal-calendar-a-renewal-with-no-period-stated applies | state in the setup each file's start date, its term, and for c1 and c2 a renewal period of 12 months, so the row keeps clear of both open questions | no |
| pr3.04 | proof.calendar-tiles-grid-and-the-clause-behind-a-date | weak-expected | carried from pr2.08: the name says tiles, grid and clause, which are now the unknown rule chat-turn.build-a-calendar.r.the-calendar-shows-tiles-a-grid-and-the-clause-behind-every-date. The row checks only the reply | rename it, for example proof.calendar-reply-leads-with-what-is-about-to-bite | no |
| pr3.05 | the states table | missing-state | carried from pr2.09, unchanged: screen.thread-screen's empty n/a still says "both rows of this feature", but most rows of this feature open it. Its long-content n/a says the clause names come from the test's own file, which is a reason a row could set them long, not one it cannot | give the two thread-screen rows a true reason | no |
| pr3.06 | proof.a-new-playbooks-chat-greets-once-and-keeps-its-id | missing-proof | carried from pr2.10: the today rule chat-thread.playbook-thread.r.today-each-browser-finds-the-chat still stands beside the decided chat-thread.playbook-thread.r.the-playbooks-chat-id-picks-the-chat, which goes against it. The row rightly proves only the branch both share | a book fault for write-prd: mark the today rule as replaced | no |
| pr3.07 | proof.pack-memo-sums-up-where-the-review-stands | weak-expected | carried part of pr2.07: "each accepted change it names carries its clause" passes a memo that names no accepted change | say the memo names at least 1 accepted change, with its clause | no |
| pr3.08 | proof.calendar-covers-only-contracts-the-person-may-open | not-runnable | "in a way that lets actor.lawyer open it" does not say which way (a team, a role or a share), so two provers may do it two ways | name the way, as the book's teams-and-roles rule gives it | no |

## 4. Round 2 findings, checked again
| round 2 | state now |
|---|---|
| pr2.01 | fixed: shared-renewal-<run id>.docx is added, and her job must read it (a small wording gap is pr3.08) |
| pr2.02 | fixed: Shared NDA playbook <run id> is published to an audience that holds her, and the second run must be handed it |
| pr2.03 | fixed: the playbook has a term position too, and "not found" for it fails |
| pr2.04 | fixed in the row: a to-do count is checked. But its meaning rests on what the book does not say (pr3.01) |
| pr2.05 | still open: no line in prd-work/findings/part-1-chat.md. Now part of pr3.01, blocking |
| pr2.06 | fixed: the count clause is gone |
| pr2.07 | part fixed: the accepted-change part is added; a memo that names none still passes (pr3.07) |
| pr2.08 | still open, carried as pr3.04 |
| pr2.09 | still open, carried as pr3.05 |
| pr2.10 | still open, carried as pr3.06 |

## Open findings
| finding | what | why left open |
|---|---|---|
| pr3.01 | F-2026-11-20-371971: the inbox reply row cannot check the for-information count, the merge of a repeated ask, or what overdue and today mean | those meanings live only in an unknown inbox rule and two open PM questions; the PM must answer them before a row can check them |
| pr3.02 | F-2026-11-20-770024: the calendar reply row lets a date past day 30 pass as due within thirty days | found in round 3, the last round, so it is not fixed without a review; the next review of the feature adds the fail-if part |
