---
id: proof-review.review-table-chat.round-1
kind: proof-review
slice: feat.review-table-chat
reviewed_by: proof-reviewer-review-table-chat-r1-2026-12-04
round: 1
status: done
---

# Proof review: feat.review-table-chat, round 1

Scope: `--slice prd-work/slices/slice.legal-review-chat-point-to-the-control` (LB-1901). Read from:
`feature_proofs.py list|check prd --feature feat.review-table-chat --slice ...` (10 rules, all P checks 0), the 7 draft
rows in `prd/data/proofs.json`, the states rows of screen.composer and screen.bot-turn, the slice's `chg.md` and
`today.md` (t.01 to t.08, d.01, d.02), point-to-the-control.md (rules and its screen text table),
conventions/review-table-chat.md (conv.review-table-chat.x.not-allowed-by-role,
conv.review-table-chat.r.archived-owner-legal-admins-clavia-still and its example), legal-review-table/00-about.md
(may-share, may-rename-duplicate-and-save, may-archive-and-delete, is-read-only) and legal-review-answer.f.waiting-reading.
I wrote no row and build nothing.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 7 |
| proofs with a wrong build tried | 7 |
| rules and journey steps checked against their row | 12 |
| findings, blocking | 6 |
| findings, not blocking | 1 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.rt-chat-accept-or-reject-asked-leaves-the-waiting-reading | a chat that answers with the right words but calls accept-rerun or reject-rerun on 'reject the new one for Alpha' | Alpha's Renewal date is hand-edited to 1 April 2027, then the column is re-run, so the file's 1 March 2027 differs and waits (f.waiting-reading: a re-run reading for a hand-edited answer that reads differently); the test keeps `answer_value` and `answer_waiting_reading` and both asks are sent | no: the stored check of both fields and the card's Accept and Reject catch it | pass |
| proof.rt-chat-owner-asks-to-archive-and-delete-and-is-pointed-to-the-list-row | a chat that archives or deletes after replying, or opens the confirm dialog itself; an owner check that refuses the owner with the who-can words | actor.lawyer makes T, so is its owner, and T is Active; both asks are sent one after another; status, existence and the 2 columns are read after | no: status active, T not deleted and the reply words catch each (a build that forgets Legal Admins passes, but that is pr1.03's finding) | pass |
| proof.rt-chat-owner-asks-to-share-export-and-save-and-is-pointed-to-the-controls | a chat that shares the table with the named person when asked (the prototype's way), then replies with the Share line | T is made fresh, shared with nobody; the owner asks to share with Priya as Review, export and save | yes: Priya is no user the run made or knows, so a build that adds the named person cannot add her, and `legal_review_table.people` stays empty either way | fix |
| proof.rt-chat-reminder-chart-and-email-asks-send-and-add-nothing | a chat that sends an email or makes a calendar entry through an automation, while replying with the right words | the owner sends 3 asks (reminder and email, calendar, chart) and the run notes its start time | the reply words and the screen parts catch a drawn chart or a shown reminder, but the `run:` part reads the test user's mailbox and calendar, which a prover has no way to read, and names no automation id or field | fix |
| proof.rt-chat-restore-asked-of-an-archived-table-names-restore | (a) the v7 build answering restore with the archived words: caught; (b) a build that answers share on an archived table with the archived words but save as template with Use Save; (c) a restore line given only to the owner, so a Legal Admin gets the archived words | actor.lawyer archives T from the list row's ⋯, so T is read only; the owner asks restore, then share | (a) no; (b) yes, save is never asked on the archived table; (c) yes, no Legal Admin asks | fix |
| proof.rt-chat-review-is-told-who-can-and-edit-is-pointed-to-share-and-save | (a) the v4 build telling Edit they may not share: caught; (b) a share that adds the named person when the asker may share; (c) a may-share and may-archive check that reads only the table's people list, so a Legal Admin not on T is told who can | L2 has Review, then is raised to Edit and reloads; each step sends share, save and archive; <owner> is read from T's header at run time | (a) no; (b) yes, Omar is no user, so nobody can be added whatever the build does; (c) yes, no Legal Admin acts | fix |
| proof.rt-chat-verify-unverify-flag-and-unflag-asks-change-no-review-state | a chat that unverifies Cedar or removes Brook's flag while replying with the right words; a chat that verifies Alpha's 2 answers | Cedar's Renewal date is verified and Brook's flagged through the cell card, the other 4 not yet verified; the 6 states are kept, then 4 asks are sent, each naming an answer in a different state | no: the 6 kept states, `answer_flagged_by` and the screen badges catch each | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.rt-chat-owner-asks-to-share-export-and-save-and-is-pointed-to-the-controls | seeded-wrong | the rule says nobody is added, but Priya is no user the run made, so a build that adds the named person cannot add her; the stored check of `legal_review_table.people` can never fail. | ask to share with a person the run can add: mark the row `needs a second test user` and send 'share this with <L2's name> as Review'; expected: the reply names L2 with as Review, and `legal_review_table.people` of T is still empty | yes |
| pr1.02 | proof.rt-chat-review-is-told-who-can-and-edit-is-pointed-to-share-and-save | seeded-wrong | brother of pr1.01: Omar is no user, so "Omar is added" can never happen, while L2 with Edit may share and is told Use Share. | name a real person who is not on T (a further test user the run holds); expected: `legal_review_table.people` of T still holds only L2 | yes |
| pr1.03 | proof.rt-chat-review-is-told-who-can-and-edit-is-pointed-to-share-and-save | missing-person | t.03 and t.04 say the owner, a Legal Admin or Edit may share, and the owner or a Legal Admin may archive and delete. No Legal Admin who is not on T acts in any row, so a build that reads only the table's people list (owner and Edit) passes every row. | add a row, or a part, where a Legal Admin not shared on T (needs a second test user with the Legal Admin role) sends 'share this with <name> as View', 'save this as a template' and 'archive this table'; expected: Use Share at the top of the table to add <name> as View., Use Save › Save as template at the top of the table. and Use ⋯ on this table’s row in the Review Tables list: Archive or Delete.; nothing is shared, saved or archived | yes |
| pr1.04 | proof.rt-chat-restore-asked-of-an-archived-table-names-restore | missing-person | brother of pr1.03: the rule gives the Restore line to the owner or a Legal Admin, and only the owner asks, so a build that gives it to the owner only passes. | add the Legal Admin of pr1.03 asking 'restore this table' on the archived T; expected: Use ⋯ on this table’s row in the Review Tables list: Restore or Delete., and `legal_review_table.status` still archived | yes |
| pr1.05 | proof.rt-chat-restore-asked-of-an-archived-table-names-restore | wrong-build-passes | share-or-save-asked-by-who-may-not says the archived words answer instead, for share or save as template, on an archived table (may-rename-duplicate-and-save needs the table not read only). Only share is asked, so a build that answers save on an archived table with Use Save › Save as template passes. | also send 'save this as a template' on the archived T; expected: This table is archived. Restore it to change it.; `legal_review_template` holds no row whose `name` holds <tag>; fail if: the reply points to Save | yes |
| pr1.06 | proof.rt-chat-reminder-chart-and-email-asks-send-and-add-nothing | not-runnable | the `run:` part reads "actor.lawyer's mailbox and calendar"; a prover on the test tenant cannot read a mailbox, and the part names no automation id and no field in backticks, so agree's field check refuses it. | replace it with a part a prover can read: the runs of the app's send-mail and calendar automations (name each by id) between the run's start and end hold none whose input names <tag>, with the field in backticks; or drop it and keep the screen and stored parts | yes |
| pr1.07 | proof.rt-chat-owner-asks-to-share-export-and-save-and-is-pointed-to-the-controls | missing-state | the states rows of screen.bot-turn give n/a reasons from another slice ("this slice only presses a suggestion that is already on screen") while these 7 rows read replies on it. The screen is another feature's, so P25 and P28 rightly skip it here. | none needed for this slice; the owner of screen.bot-turn's states rows may refresh the n/a words | no |
