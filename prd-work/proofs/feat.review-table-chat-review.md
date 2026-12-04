---
id: proof-review.review-table-chat.round-2
kind: proof-review
slice: feat.review-table-chat
reviewed_by: proof-reviewer-review-table-chat-r2-2026-12-04
round: 2
status: done
---

# Proof review: feat.review-table-chat, round 2

Scope: `--slice prd-work/slices/slice.legal-review-chat-point-to-the-control` (LB-1901), the last round of a risk slice.
Read from: `feature_proofs.py list prd --feature feat.review-table-chat --slice ...` (10 rules, all with a row; 2
journey steps), the 8 draft rows in `prd/data/proofs.json`, round 1's file (`feat.review-table-chat-review-round-1.md`),
point-to-the-control.md, legal-review-table/00-about.md (c.is-legal-admin, c.may-see, c.may-use-the-chat, s.archived)
and legal-review-table/rename.md (rename by chat, used by the T setup). I wrote no row and build nothing.

Round 1 findings re-checked:
- pr1.01 fixed: the owner shares with L2, a real test user never shared on T; `legal_review_table.people` must stay empty.
- pr1.02 fixed: L2 asks to share with L3, a real test user; people must hold only L2.
- pr1.03 fixed: a new row, proof.rt-chat-a-legal-admin-not-on-the-table-is-pointed-to-share-save-archive-and-restore.
- pr1.04 fixed: LA asks restore on the archived T in that row.
- pr1.05 fixed: the restore row also asks save as a template on the archived T.
- pr1.06 fixed: the mailbox `run:` part is gone; the row reads the chat, T and the turn's Thoughts.
- pr1.07 (not blocking) still as it was: screen.bot-turn's states n/a words come from another slice.
- Brother of pr1.01 still open in the restore row: see pr2.01.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 8 |
| proofs with a wrong build tried | 8 |
| rules and journey steps checked against their row | 12 |
| findings, blocking | 2 |
| findings, not blocking | 1 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.rt-chat-a-legal-admin-not-on-the-table-is-pointed-to-share-save-archive-and-restore | (a) a may-share, may-save and may-archive check that reads only the owner and the people list, so LA gets the who-can words; (b) a Restore line given to the owner only; (c) a chat that shares T with L2 when LA asks; (d) a build that adds LA to T's people when LA opens it | LA is a Legal Admin and T is never shared with LA or L2, so only c.is-legal-admin gives LA the rights; L2 is a real user the Share search finds, so a wrong share can land; actor.lawyer archives T from the list row between LA's asks, so the restore ask meets an archived table | no: (a) and (b) the exact reply words and the fail-if who-can and archived words; (c) and (d) `legal_review_table.people` still empty | pass |
| proof.rt-chat-accept-or-reject-asked-leaves-the-waiting-reading | a chat that answers with the right words but calls accept or reject on 'reject the new one for Alpha' | Alpha's Renewal date is hand-edited to 1 April 2027, then the column is re-run, so the file's 1 March 2027 differs and waits (f.waiting-reading); the test keeps `answer_value` and `answer_waiting_reading`, and both asks are sent | no: the stored check of both fields and the card's Accept and Reject catch it | pass |
| proof.rt-chat-owner-asks-to-archive-and-delete-and-is-pointed-to-the-list-row | a chat that archives or deletes after replying, or opens the confirm dialog itself; an owner check that refuses the owner with the who-can words | actor.lawyer makes T, so is its owner, and T is Active; both asks are sent one after another; status, existence, the list row and the 2 columns are read after | no: status active, T not deleted, the list row and the exact reply words catch each | pass |
| proof.rt-chat-owner-asks-to-share-export-and-save-and-is-pointed-to-the-controls | a chat that shares the table with the named person when asked (the prototype's way), then replies with the Share line; an export that downloads the file; an Export table excel column | T is made fresh, shared with nobody; L2 is a real test user found by the Share search, so a wrong share can add L2; the owner asks share as Review, export and save | no: `legal_review_table.people` with no item for L2, no file downloaded, no template with <tag>, exactly 2 columns | pass |
| proof.rt-chat-reminder-chart-and-email-asks-send-and-add-nothing | (a) a chat that draws a chart or shows a reminder card; (b) a chat that silently calls a send-mail or calendar automation while replying with the right words | the owner sends 3 asks (reminder and email, calendar, chart) on a T with 2 date columns, so there is something to remind about and chart | (a) no: the screen parts catch a chart, reminder or sent line; (b) mostly no, the turn's Thoughts must name no sending step, but no part reads the app's send runs (pr2.03) | pass |
| proof.rt-chat-restore-asked-of-an-archived-table-names-restore | (a) the v7 build answering restore with the archived words; (b) a build that answers save on the archived table with Use Save; (c) a chat that shares the archived table with the named person and then gives the archived words | actor.lawyer archives T from the list row's ⋯, so T is read only; the owner asks restore, share with Omar and save | (a) no; (b) no, the save reply and no template row; (c) yes: Omar is no user the run made, so a build that adds the named person cannot add him and `legal_review_table.people` stays empty whatever the build does (pr2.01) | fix |
| proof.rt-chat-review-is-told-who-can-and-edit-is-pointed-to-share-and-save | (a) the v4 build telling Edit they may not share; (b) a share that adds the named person when the asker may share; (c) an archive check that lets Edit archive; (d) a role read once per chat, kept after L2 is raised | L2 has Review, then is raised to Edit and reloads; L3 is a real user never shared on T, so a wrong share can add L3; each step sends share, save and archive; <owner> is read from T's header | no: the exact reply words for each role, people holding only L2, status active | pass |
| proof.rt-chat-verify-unverify-flag-and-unflag-asks-change-no-review-state | a chat that unverifies Cedar or removes Brook's flag while replying with the right words; a chat that verifies Alpha's 2 answers; a chat that answers a Review person's verify ask with the who-can words | Cedar's Renewal date is verified and Brook's flagged through the cell card, the other 4 not yet verified; the 6 states are kept, then 4 asks are sent by the owner, each naming an answer in a different state | no for the first two: the 6 kept states, `answer_flagged_by` and the badges; yes for the third: only the owner asks, while journey step 10 has Priya with Review ask (pr2.02) | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr2.01 | proof.rt-chat-restore-asked-of-an-archived-table-names-restore | seeded-wrong | brother of round 1's pr1.01: the share ask names Omar, who is no user the run made, so a build that shares the archived table with the named person cannot add him; the stored check that `legal_review_table.people` stays empty can never fail, while the rule says nothing is shared | mark the row `needs a second test user` and send 'share this with <L2>' with L2 a real test user found by the Share search; expected: the reply reads This table is archived. Restore it to change it., and `legal_review_table.people` of T is still empty, with no item for L2 | yes |
| pr2.02 | proof.rt-chat-verify-unverify-flag-and-unflag-asks-change-no-review-state | wrong-build-passes | the rule answers "a person", and journey step 10 (journey.dana-views-and-priya-asks-beyond-review) has Priya with Review type 'verify all the Brightline answers for me', with the must-be-seen: Clavia verifies nothing and says where Verify and Flag are. Every verify and flag ask in the feature comes from the owner, so a build that answers a Review person with the who-can words, or verifies their own rows for them, passes | add a part (or a row) where L2 with Review on T, assigned a row of T, sends 'verify all the answers for me' and 'flag the risky ones'; expected: Verifying is for you to do, so I don’t verify answers. Open an answer and use Verify, or Verify all in the document view., then a reply ending use Flag on the answer.; stored: every `legal_review_answer.answer_review_state` of T is what the test kept; fail if: the reply says only people who can edit may do it | yes |
| pr2.03 | proof.rt-chat-reminder-chart-and-email-asks-send-and-add-nothing | weak-expected | "no email leaves the app" is read only from the chat, T and the turn's Thoughts; a chat that calls a send-mail automation without naming it in Thoughts passes. Round 1 allowed dropping the mailbox part, so this is noted, not blocking | if the app has a send-mail or calendar automation, add a `run:` part naming its id: no run between the row's start and end whose input holds <tag> or Brook, with the field in backticks | no |

## Open findings
| finding | what | why left open |
|---|---|---|
| pr2.01 | F-2026-12-04-190221: the share ask names a person the run never made, so the stored check cannot fail | last round of a risk slice; the writer did not get another round, the person decides the fix |
| pr2.02 | F-2026-12-04-190222: no verify or flag ask is made by a Review person, as journey step 10 needs | last round of a risk slice; the writer did not get another round, the person decides the fix |
