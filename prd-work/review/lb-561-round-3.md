# Review round 3 (last): LB-561, feat.every-version-editable (chg.2026-11-10.every-version-editable)

Fresh reviewer: I wrote no page of this book and did not do rounds 1 or 2. Scope: the round-2 fixes (commit 14bfd74c) and the round-2 findings, on the diff from e04b909e on prd/ and prd-work/ (not prd/answers, prd/generated, prd/00-contents.md, prd/proofs.md or prd-work/proofs/).
`check.py prd`: 0 blocking beyond main's known K83, K87, K92 (each 1, all screen.* rows outside this change).

- passes done: 7 (round-2 findings), then 5, 8 and 12 on what round 2 changed, as asked
- action pages checked: 6 of 6 touched by 14bfd74c (edit-in-place, reclaim-as-version, propose-edits-by-chat, open-in-editor, run-playbook, legal-document/00-about), plus the feature page and the change note; read for context: reconnect-editor, add (case table), the two approval decisions
- `started_from` sources opened: 0 new (round 2 added no started_from)
- automations checked for version: 0 new (round 2 cites no new automation)
today rows sampled: 0 of 25
- pass 4 was not asked of this round; round 1 read 25 of 25 and round 2 re-read 10
- cases tried: 7
- `pm:` quotes opened: 5 of 5 added or relied on by round 2, each found word for word: answers.md:104 "the send itself is refused while anybody has the document open for editing"; answers.md:367 "editing an approved version clears its approval, and a waiting approval asks to restart"; answers.md:366 "each version opens as its own working Word file, and edits come back into that version"; answers.md:114 "editing in Word does not disturb a pending approval"; request-2026-11-10-every-version-editable.md:16 "every version is editable and user can perform all the actions as in the latest version"
- eye-read controls checked: 0 of 0
- "silent" claims searched again: 0 of 0
- change note (pass 12): every id in `added:`, `changed:` and `removed:` (72, 24, 1) has a §2 row with the same verb and exists in the book; the round-2 additions (2 questions, 2 unknown rules, the send rule, 4 changed rules, l.artifact) are in both. §2 also lists 4 earlier rows twice (added, then changed: feat.every-version-editable, q.every-version-editable-depth, q.every-version-editable-playbook-and-ask) and 2 decisions only in `decisions:`; that is the note's history, not a fault. §1 and §3 now say eleven questions, seven one-way, and §3 lists the burst and Word-approval questions under one-way and the chat question under two-way, matching the pages.
- open questions (shape): all 11 in the note have options, recommended, default, door and level; every one-way door defaults to `wait`. Two option lists split wrongly (r3.01).

## Round-2 findings (pass 7)
| id | status | note |
|---|---|---|
| r2.01 | fixed | the change note §2 row says "open, one-way, edge" and §3 lists q.legal-document-edit-in-place-burst-per-version under one-way doors; the page has `door: one-way`, `default_if_no_answer: wait` |
| r2.02 | fixed | the send rule now quotes pm:answers.md "the send itself is refused while anybody has the document open for editing" (answers.md:104, q.legal-document-reclaim-while-locking). Reading "the document" as every version is fair: the PM's words name the document, not a version |
| r2.03 | fixed | legal-document.reclaim-as-version.r.a-session-on-any-version-refuses-the-send is in §2 and in `added:` |
| r2.04 | fixed | an-edit-clears-the-versions-approval now covers saves "made on the request page" only, and the restart ask goes to "the person who edited it on the page"; a Word edit on an approved version is the new unknown rule legal-document.edit-in-place.r.a-word-edit-and-an-approved-version with one-way question q.legal-document-edit-in-place-a-word-edit-and-an-approval (default wait). Neither approval decision says a Word edit clears an approval, so nothing contradicts it |
| r2.05 | fixed | unknown rule legal-document.propose-edits-by-chat.r.which-version-a-chat-proposes-into with two-way q.legal-document-propose-edits-by-chat-which-version (default: the newest, as today). Two-way is right: which version takes a tracked proposal is reversible and touches no stored shape, message or history. Its option list is mis-split (r3.01) |
| r2.06 | fixed | reclaim a-session-close-makes-no-version and open-in-editor the-page-re-reads-while-word-has-the-file both add "once every version is editable, on the (editable doc of the) version the file was made from"; both in the note's `changed:`. The remaining "newest version's live doc" lines (reclaim-as-version.md:30, :40, :112; open-in-editor.md:344) are §1 today text or a today example, fine |
| r2.07 | mostly fixed, non-blocking | 00-about now points at the ordered read-only rule, but adds "which for a legal reader is "Out for signature or signed, so it is read only."", still not true for a version stored before the feature on a locked document, whose first line is "This is an older version. Go back to the latest to edit." (edit-in-place.md:144). Wording only |
| r2.08 | open, non-blocking is right | ask-in-pane, apply-suggestion and undo-suggestion §1 still describe the pane as not built; the fault is LB-551/LB-553's, and every rule this change edited carries its own "Not built yet" |
| r2.09 | fixed | run-playbook §1: "the built pane always reads the newest version, and writes only while the newest is on show" |
| r2.10 | open, non-blocking is right | reconnect-editor's rule says the catch-up carries "every file change" with no version named, and reclaim-as-version.r.a-files-words-come-back-to-its-own-version decides where a file's words land; only the example's read back (reconnect-editor.md:97 "the queued edits already folded into the latest version") reads as today. A planner will find the version routing on the reclaim page |
| r2.11 | open, non-blocking is right | add.md:385 legal-document.add.k.changed-while-open still says only "n/a: settled by dec.2026-10-29.a-stale-write-is-refused" while add.r.the-last-version-stored-before carries case changed-while-open. A cross-reference gap, the case is answered; a one-line fix worth making |

## New findings
| id | page | kind | evidence (path "quote") | blocking |
|---|---|---|---|---|
| r3.01 | part-4-requests/legal-document/propose-edits-by-chat.md | unclear | q.legal-document-propose-edits-by-chat-which-version's recommended option holds a ";" ("the newest version, as today; to have Clavia change an older version, the person uses Ask Clavia in that version's side pane (recommended)"), and check.py's split_options splits options on ";", so the PM is shown 4 options, the first "the newest version, as today" and the second, marked recommended, "to have Clavia change an older version, ..." on its own; `recommended` matches no split option. Same fault on run-playbook.md q.legal-document-run-playbook-switching-versions ("...or the empty tab with Run when it has none; a run still going finishes on the version it read; a card always applies ... (recommended); ..." splits into 4, recommended matches none). Use " \| " as the separator, or "," inside an option. Fix before the PM's one round of questions, or a letter answer maps to the wrong option | no |
| r3.02 | part-4-requests/legal-document/edit-in-place.md | unclear | after r2.04 the decided rule an-edit-clears-the-versions-approval lists the page saves that clear an approval ("typed in place, applied or undone from a card, or settled by accepting or rejecting a change"); a Clavia chat proposal (propose-edits-by-chat.md "write Clavia's change into the newest version's live doc as tracked inserts and deletes") is in none of them. The case is answered by reading tracked inserts as not yet a change of the words until settled, which is listed; say so in one clause so the developer does not guess | no |

New findings by kind: unclear 2 (r3.01, r3.02). Blocking: 0.

## Cases tried (pass 5)
1. v2 approved, Roger edits v2 in Word: open one-way question, rule unknown, default wait (r2.04 fixed).
2. v2 has a waiting approval, Roger edits v2 in Word: answered, left as it is (dec.2026-11-03.an-edit-asks-before-restarting-an-approval).
3. v2 has a waiting approval, Ana types into v2 on the page and leaves: answered, asked to restart.
4. Ana has v1 open in Word; Priya sends v3 for signature: answered, refused, PM quote holds (r2.02 fixed).
5. Ana's Word session on v1 closes after v3 came: answered, words land on v1 (r2.06 fixed).
6. Ana on v1 asks the request page's Ask chat to change a clause: open two-way question, default the newest (r2.05 fixed); the PM would see a garbled option list (r3.01).
7. v2 is the newest and approved; Ana asks New Chat for a change, Clavia writes tracked changes into v2: answered only by reading (r3.02).

## Round-2 open findings judged
r2.08, r2.10 and r2.11 are rightly non-blocking: none is a decided rule that says the wrong thing, each case has an answer elsewhere in the book. r2.07 is now wording only.

## Blocking findings still open
None.

status: done
