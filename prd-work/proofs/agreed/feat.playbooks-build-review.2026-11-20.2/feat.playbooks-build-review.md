---
id: proof-review.feat.playbooks-build.round-3
kind: proof-review
slice: feat.playbooks-build
reviewed_by: proof-reviewer-s3-1
round: 3
status: done
---

# Proof review: feat.playbooks-build, round 3

## 1. Counts
| measure | count |
|---|---|
| proofs read | 7 |
| proofs with a wrong build tried | 7 |
| rules and journey steps checked against their row | 11 |
| findings, blocking | 0 |
| findings, not blocking | 12 |

Read: the 7 rows agree will agree (rowsR); 4 are draft and reviewed in full (clause-add, clause-and-section-delete, clause-delete-keeps-versions, first-turn), 3 are agreed with a matching hash (build-manually, create matrix, create-refused-when-empty).
Rules checked: the 7 rules `list --slice` gives, plus add.r.a-new-section-is-one-blank-clause, add.r.undo-writes-the-deleted-clauses-again, remove.r.a-confirmed-delete-removes-the-rows and its example (Deleted “Payment” and its 3 clauses). The save delay is in the book: remove.k.time "the next save, 700 ms later"; add.md: the new row is saved "with the next save, typed into or not".
`feature_proofs.py check --slice` is 0 on every P check. Rounds 1 and 2 re-checked in section 3.

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.playbook-build-manually-makes-a-blank-draft-and-keeps-a-fast-typed-name | a title box that drops a key in a burst; a create that fills a name or writes 2 clauses; a list that shows the new row only after a reload | (agreed, hash matches) actor.lawyer placed in Legal Seniors types N64 without a pause; the list read with no reload, then after one; N0 counted before | no | pass |
| proof.playbook-clause-add-lands-where-asked-and-keeps-a-fast-typed-title | (1) + on a heading inserts at the top; (2) Add Clause under a clause appends at the section's end; (3) Add New Section always names it New section; (4) a blank clause not saved until typed into; (5) a title box that drops a key; (6) two rows sharing a clause key | Liability is 1.1 alone in General, so + on General must give 1.2; Add Clause under Liability must land at 1.2 and push T64 to 1.3, which (2) would not; Add New Section pressed twice, so the second must be New section 2; blank clauses left untyped and read after a reopen and a reload; T64 typed in one burst; 5 distinct keys starting with K | no: sheet order, the 3/1/1 section count, the 5 distinct keys and T64 after the reload catch each | pass |
| proof.playbook-clause-and-section-delete-undo-and-the-empty-sheet | (1) Undo writes under a new key or restores one clause only; (2) a delete that leaves a row; (3) a section delete that removes only the first clause, or a message that always says 1; (4) a section delete that also takes Term; (5) empty-sheet Add a clause outside General | New section now holds 2 clauses, Payment (KN1) and the blank after it (KN2), so "every clause of the section" and "its <n> clauses" are walked with n = 2; both keys read before; each stored read 3 seconds after its step, past the 700 ms save; (4) is caught because the row next presses Delete Clause on Term, which a right build still holds; the Term and section deletes empty the sheet so its controls show | no | pass |
| proof.playbook-clause-delete-keeps-versions-and-a-citing-review | (1) delete refused because a review cites the clause; (2) a cascade to the review clause or a rewrite of v1; (3) a review that reads live clause rows; (4) restore under a new key | v1 holds Liability with Cap at 12 months' fees; C1 <tag>'s review pins v1, so its review clause holds K1; V0 and R0 read before; restore v1 then reload | no | pass |
| proof.playbook-create-only-on-the-legal-side-matrix | a gate on the old markers, any Admin level or a chat share Admin; a header right while the empty list's offer or the server is coded | (agreed) Lena, Sara, Sam, Jay hold the side role through their teams; Nadia (Non-Legal Admin, every old marker), Dev (old markers only), Shay (share Admin on one chat) refused on header, empty list and hand call | no | pass |
| proof.playbook-create-refused-when-legal-access-is-empty | a fallback to coded ids or the old markers when legalAccess is empty or absent; a gate stuck shut after L0 is back | (agreed) Lena holds Legal Admins plus every old marker; Dev every old marker; legalAccess emptied then removed; L0 written back and Lena must see New Playbook | no | pass |
| proof.playbook-first-turn-stores-the-chat-for-every-device | (1) a chat id kept only in the browser; (2) a first turn that stores nothing; (3) a second open that overwrites chat_id | Build manually gives no chat id (read empty first); the first turn is sent from Edit with Chat; the second open is on a second browser, so local storage cannot carry it | no | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.playbook-chat-commenter-by-link-opens-the-stored-chat | not-runnable | fixed in round 2; the row now lives in feat.playbooks-archive-and-delete | none | no |
| pr1.02 | proof.playbook-chat-commenter-by-link-opens-the-stored-chat | wrong-answer | fixed in round 2 | none | no |
| pr1.03 | proof.playbook-clause-add-lands-where-asked-and-keeps-a-fast-typed-title | wrong-build-passes | fixed in round 2 (New section 2 reached) | none | no |
| pr1.04 | proof.playbook-clause-and-section-delete-undo-and-the-empty-sheet | weak-expected | fixed in round 2 (message words read) | none | no |
| pr1.05 | proof.playbook-clause-and-section-delete-undo-and-the-empty-sheet | wrong-answer | still open, not blocking: the 3-second wait only lets the 700 ms save land and does not change what the row asserts; it does assume the Deleted message is still open at 3 seconds, which the book does not give | optional: wait 1 second, or name how long the message stays in the book | no |
| pr1.06 | proof.playbook-clause-add-lands-where-asked-and-keeps-a-fast-typed-title | wrong-answer | partly fixed: a one-second wait now follows Add Clause under Liability, but after the second Add New Section she leaves for the list at once; the book does not say a leave flushes the next save | wait a second after each Add New Section too | no |
| pr1.07 | proof.playbook-first-turn-stores-the-chat-for-every-device | missing-person | still open: only the owner opens the stored chat on the second browser; the archive feature's Contributor rows cover another editor | optional | no |
| pr1.08 | proof.playbook-clause-delete-keeps-versions-and-a-citing-review | weak-expected | still open, book gap: "a screen that looks the clause up shows it as deleted" names no screen | write-prd: name the screen | no |
| pr1.09 | proof.playbook-clause-add-lands-where-asked-and-keeps-a-fast-typed-title | missing-state | still open: screen.playbook-view's `error` and `long-content` say n/a for rows "outside this slice", not a reason the screen cannot reach them | name the clause edit rows once written | no |
| pr2.01 | proof.playbook-clause-and-section-delete-undo-and-the-empty-sheet | wrong-build-passes | fixed: New section holds 2 clauses (KN1, KN2); the question and message say 2; 0 rows hold either after the save; Undo brings both back in order under their keys | none | no |
| pr2.02 | proof.playbook-clause-delete-keeps-versions-and-a-citing-review | not-runnable | still open, not blocking: "the way the contract Review screen does" names no screen id or control for the upload and review start | name the screen and control | no |
| pr2.03 | proof.playbook-url-case-fallback-admits-a-related-chat | seeded-wrong | still open; neither url-case row is in agree's set and no state names them. Book gap between save-chat-id.r.an-earlier-chat-still-opens-by-its-own-grant and editors-are-the-owner-and-chat-openers | write-prd first | no |

Not blocking: 7 still open (pr1.05 to pr1.09, pr2.02, pr2.03); 5 fixed (pr1.01 to pr1.04, pr2.01). No new finding in round 3.
