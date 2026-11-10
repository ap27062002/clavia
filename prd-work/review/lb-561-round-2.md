# Review round 2: LB-561, feat.every-version-editable (chg.2026-11-10.every-version-editable)

Fresh reviewer: I wrote no page of this book and did not do round 1. Scope: the diff from e04b909e on prd/ and prd-work/ (not prd/answers, prd/generated, prd/00-contents.md or prd/proofs.md), at 0ed3ca94.
`check.py prd`: 0 blocking beyond main's known K83, K87, K92 (each 1, all screen.* rows outside this change).

- passes done: 7 (round-1 findings), then 5, 8 and 12 on the changed pages, as asked
- action pages checked: 14 of 14 (legal-document: edit-in-place, add, track-changes, accept-reject-change, open-in-editor, reclaim-as-version, run-playbook, apply-suggestion, undo-suggestion, ask-in-pane, download, delete; legal-comment.sync-comment; plus the thing pages legal-document/00-about and legal-comment/00-about, the feature page and the six decisions in the change note); also read for pass 12: propose-edits-by-chat, reconnect-editor, save-version, refine-suggestion, update
- `started_from` sources opened: 0 new (the change adds no started_from; round 1 opened all 5)
- automations checked for version: 5 of 5 cited by changed rows (6add049ef14ba609d4f9200e_2, 6addd56ffabd1f57db884308_16, 6add049d4c0e205463f2d4de_10, 6add049cf14ba609d4f92000_27, 6ae5fdc8bd879d1920878b09_26); each has one version on disk, none stale
today rows sampled: 10 of 25
- pass 4 was not asked of this round; round 1 read 25 of 25. The 10 re-read here: f.locked and legal-document.r.the-signing-lock-covers-every-version ("locked: true"), the comparison rule's code sentence, f.artifact-id, keep.for-ever (delete permanent, "permanent (LB-329)"), delete.r.a-delete-erases-every-versions-editable-doc ("today the live doc stays": the delete automation has no artifact step), run-playbook §1 note (RequestPage.tsx, DocPlaybook.tsx), apply-suggestion's "the built pane writes the newest only", edit-in-place.r.a-read-only-document-says-why (order in fe:data/liveDoc.ts), screen.request-page.live-doc, reclaim-as-version.r.a-session-close-makes-no-version
- cases tried: 16
- `pm:` quotes opened: 24 of 24 (every pm: quote added by the diff is found word for word in its file)
- eye-read controls checked: 0 of 0
- "silent" claims searched again: 0 of 0
- decisions carried (pass 12): 6 of 6 in the change note; every id in each `changes` list exists on its page

## Round-1 findings (pass 7)
| id | status | note |
|---|---|---|
| r1.01 | fixed | reclaim rule now limits the close to "an older version that has no editable doc of its own" and sends the last stored-before version to legal-document.add.r.the-last-version-stored-before |
| r1.02 | fixed | edit-in-place §5: "Every version already stored then stays read only for good" |
| r1.03 | fixed | a-new-version-after-a-run: Re-run checks the version on show; decision `changes` lists it |
| r1.04 | fixed, with new faults | rule legal-document.reclaim-as-version.r.a-session-on-any-version-refuses-the-send added; its quotes do not say the refusal (r2.02) and the change note does not list it (r2.03) |
| r1.05 | fixed | l.artifact row and f.versions link cell updated |
| r1.06 | fixed | keep.for-ever: "A document's own delete has been permanent in the code since 2026-11-03" |
| r1.07 | fixed | "The code already reads the newest version as it is now and an older one as it was stored" |
| r1.08 | fixed | the tracked-changes and unsaved-words details are gone |
| r1.09 | fixed for this change's rows | run-playbook §1 has the LB-551 note; the four rules carry "not built yet". §1 of apply, undo and ask still stale from LB-551/553 (r2.08), and the note slightly overstates (r2.09); both non-blocking |
| r1.10 | fixed on the page, not in the change note | the question is one-way, default wait; the change note still says two-way with a running default (r2.01) |
| r1.11 | still open, non-blocking is right | the PM's words ("editing an approved version clears its approval") are general and the scope row says "once an approved version can be edited", so the newest is fairly covered |
| r1.12 | still open, now blocking | the Word half contradicts a live decision; see r2.04 |
| r1.13 | fixed | the 0B decision has a **Replaced.** paragraph; chg.2026-11-10.doc-playbook-ask now says the id was renamed |
| r1.14 | still open, now blocking | not right to leave it: propose-edits-by-chat is an inventory action on the newest version with no row; see r2.05. Approve and send for signature are covered by the signing lock, the send refusal and q.legal-document-download-an-edited-older-version |
| r1.15 | fixed | undo: "the version it was applied to", the version-on-show wording gone |
| r1.16 | still open, non-blocking is right | answers.md rows 356 to 369 still say "Her words" / "She skipped"; the PM's words are right, only the pronoun is wrong, and answers.md is the PM's file |
| r1.17 | fixed | the words cell now says "(once every version is editable, those of the version on show)" on all five screen pages |

## New findings
| id | page | kind | evidence (path "quote") | blocking |
|---|---|---|---|---|
| r2.01 | changes/open/chg.2026-11-10.every-version-editable.md | not-carried | r1.10's fix made q.legal-document-edit-in-place-burst-per-version `door: one-way`, `default_if_no_answer: wait` (edit-in-place.md), but the change note's §2 row still says "open, two-way, edge" and its §3 list puts it under "Two-way doors (run on their default if nobody answers)": "q.legal-document-edit-in-place-burst-per-version (edge): one edited line per person per version per 10 minutes". A reader of the note would let it run on its default | yes |
| r2.02 | part-4-requests/legal-document/reclaim-as-version.md | decorative-quote | rule legal-document.reclaim-as-version.r.a-session-on-any-version-refuses-the-send is a refusal, but its two quotes are the lock ("every version of that document is locked") and the per-version file ("each version opens as its own working Word file"); neither says a send is refused. The PM line that does is pm:answers.md "the send itself is refused while anybody has the document open for editing" (row q.legal-document-reclaim-while-locking). Quote it, or mark the rule unknown | yes |
| r2.03 | changes/open/chg.2026-11-10.every-version-editable.md | missing | the decided rule legal-document.reclaim-as-version.r.a-session-on-any-version-refuses-the-send and its example legal-document.reclaim-as-version.x.v1-in-word-stops-v3-going-out, added by 0ed3ca94, are in neither §2 nor the `added:` list of §3, so the note no longer lists every row this change adds and plan-tasks would miss it | yes |
| r2.04 | part-4-requests/legal-document/edit-in-place.md | wrong-fact | legal-document.edit-in-place.r.an-edit-clears-the-versions-approval counts edits "brought in from a Word session" and says, for a waiting approval, "the person who edited it **shall** be asked to restart it when they leave the document". The live decision dec.2026-11-03.an-edit-asks-before-restarting-an-approval §1 says "A Word edit does not disturb it (pm:answers.md "editing in Word does not disturb a pending approval")", and a Word editor never leaves the request page's document, so the ask cannot reach them. The PM's 7 A ("a waiting approval asks to restart") does not say Word edits are in. Take the Word path out of the waiting-approval half, or ask (the cleared-approval half for an approved version stands). Replaces r1.12 | yes |
| r2.05 | part-4-requests/feature-every-version-editable.md | missing | the request says pm:request-2026-11-10-every-version-editable.md "user can perform all the actions as in the latest version". legal-document.propose-edits-by-chat is one of those actions on the newest today: propose-edits-by-chat.md "write Clavia's change into the newest version's live doc as tracked inserts and deletes". Given Ana is on v1 (added after the feature) and asks the request page's Ask chat to change its term clause, then which version gets Clavia's tracked changes? No rule, no scope row and no question answers it. Add an in or out row with a reason, or a question. Replaces r1.14 | yes |
| r2.06 | part-4-requests/legal-document/reclaim-as-version.md | not-carried | legal-document.reclaim-as-version.r.a-session-close-makes-no-version (decided) still says "the session's edits land on the newest version's live doc as the session closes", and open-in-editor.md's re-read rule repeats it "(a session's edits land on the newest version's live doc, never as a version". Under 6 A (pm:answers.md "each version opens as its own working Word file, and edits come back into that version") a session on v1's file lands on v1. f.editor-file got an "Once every version is editable" sentence; these two did not | yes |
| r2.07 | part-4-requests/legal-document/00-about.md | unclear | legal-document.r.the-signing-lock-covers-every-version says each version "**shall** show "Out for signature or signed, so it is read only."", but legal-document.edit-in-place.r.a-read-only-document-says-why shows "the first that applies", with the older-version line before the signing line (fe:data/liveDoc.ts "if (!g.latest) return 'This is an older version. Go back to the latest to edit.'" comes before the locked check). On a locked document, a version stored before the feature shows the older-version line. Say "unless an earlier reason applies" | no |
| r2.08 | part-4-requests/legal-document/ask-in-pane.md | unclear | §1 of ask-in-pane still says "today the pane draws the Ask Clavia tab turned off", and apply-suggestion and undo-suggestion §1 say nothing on the request page does it; the pane is built (fe:clavia/intake/CommentsPane.tsx "Ask Clavia is open to this person (the legal side, LB-553)"; RequestPage.tsx "<DocPlaybook"). The fault came from LB-551/LB-553, not this change, and the rules this change edited carry their own "not built yet"; it belongs to those tickets | no |
| r2.09 | part-4-requests/legal-document/run-playbook.md | unclear | the new §1 note says "the built pane reads and writes the newest version whatever version is on show". It reads the newest, but writes only while the newest is on show: fe:clavia/intake/DocPlaybook.tsx "the version on show is the document's newest: only then can the pane write (LB-542 0B)". apply-suggestion's own parenthetical has it right | no |
| r2.10 | part-4-requests/legal-document/reconnect-editor.md | missing | a reconnect after an expired token carries over "every file change" made during the pause, and its example reads "the queued edits already folded into the latest version". Once each version has its own Word file, the paused changes of v1's file should go to v1 (6 A). Not a decided rule that is wrong (the rule's own words are general), but the page was not looked at by this change | no |
| r2.11 | part-4-requests/legal-document/add.md | unclear | legal-document.add.r.the-last-version-stored-before carries case `changed-while-open`, while the case table row legal-document.add.k.changed-while-open says "n/a: settled by dec.2026-10-29.a-stale-write-is-refused". Point the row at the new rule too | no |

New findings by kind: not-carried 2 (r2.01, r2.06), decorative-quote 1 (r2.02), missing 3 (r2.03, r2.05, r2.10), wrong-fact 1 (r2.04), unclear 4 (r2.07, r2.08, r2.09, r2.11). Blocking: 6.

## Cases tried (pass 5)
1. Ana on v1 asks the request page's Ask chat to change the term clause: not answered (r2.05).
2. A waiting approval on v2, and Roger edits v2 in Word: contradicted (r2.04).
3. A Word session on v1 when v3 is sent for signature: answered, by a rule with a decorative quote (r2.02).
4. Ana's v1 Word session closes after v3 came: answered by the new reclaim rule, contradicted by the older one (r2.06).
5. A locked document; Ana opens a version stored before the feature: two rules give two lines (r2.07).
6. The token expires while v1's Word file is open; reconnect: unclear (r2.10).
7. Run on v2, switch to v1, press Apply: open question, two-way, fine.
8. Two people on two versions at once: answered.
9. Two people on the same new older version: answered (clash rule).
10. Approved newest version typed into: answered, general PM words (r1.11, non-blocking).
11. Upload v5 while Ana types into v4: answered (add §5).
12. The first version after ship lands on a stored-before newest with typed words: open question, one-way, main, fine.
13. Making v5's editable doc fails after its file is stored: open question, two-way, fine.
14. Delete with v1 and v3 open in Word: open question, one-way, fine.
15. Download or email an edited v1: open question, one-way, main, fine.
16. A thread on v1 when v1 is typed into: answered (stays on v1, keeps its quote).

## Open questions (shape)
All nine new questions have options, a recommended option, a default, a door and a level. The doors are right on the pages: one-way for the stored shape (add-the-last-version-stored-before), history (burst-per-version, after r1.10), messages and history (cleared-approval-who-is-told), people's typed words (a-kept-comparison-follows-later-edits), deleting data (delete-each-versions-word-file) and words that leave the app (download-an-edited-older-version). The change note's summary does not match one of them (r2.01).
