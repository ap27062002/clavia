---
id: proof-review.template-edit-with-chat.round-1
kind: proof-review
slice: feat.template-edit-with-chat
feature: feat.template-edit-with-chat
for_slice: slice.legal-template-list
reviewed_by: proof-reviewer-tpl-batch-a-r1
round: 1
status: done
---

# Proof review: feat.template-edit-with-chat, round 1

Scope: the rows `feature_proofs.py agree prd --feature feat.template-edit-with-chat --slice prd-work/slices/slice.legal-template-list` asks a section 2 row for (`rows_of_feature` with the slice's ids from `prove.slice_ids`, run by this reviewer): 4 rows, all `draft`. The slice asks rows for 2 rules: chat-thread.template-thread.r.a-template-with-no-conversation-gets-one and chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside. Edit with Chat is built by its own slice, not by slice.legal-template-list; each row is judged on whether a wrong build of that action still passes it, and whether it runs as written. The rows name screen.template-page, screen.templates-list, screen.template-clone-dialog and screen.thread-screen, all other features' screens, so no states row is this feature's.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 4 |
| proofs with a wrong build tried | 4 |
| rules and journey steps checked against their row | 2 |
| findings, blocking | 2 |
| findings, not blocking | 4 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.tpl-edit-with-chat-on-a-copy-opens-an-empty-chat-named-after-it-and-the-first-message-links-it | the chat is linked to the copy on open, not on the first message; the chat is named after the copy's name at clone time; Edit with Chat opens the Upload chat of the source template; an opening line from Clavia is posted; a second press makes a second chat | the clone keeps no conversation (read: empty), so the rule's 'no conversation' branch is the one that runs. The copy is renamed to a 72-character name before the press, so a chat named at clone time reads '<tag> MSA (UK) (copy)' and fails. The conversation is read before she sends, so a link on open fails. The source keeps its Upload chat, so opening it fails. After the first message a second press must open the same chat, and History must hold 1 | no for each of those. The copy is shared with no one, so 'shared with the template's share list as it stands' is seen only as Restricted (pr1.04, not blocking) | pass |
| proof.tpl-edit-with-chat-two-first-messages-at-once-keep-the-first-stored | last write wins, so E's chat overwrites the stored id; E's chat left behind; a server that reads the conversation and then writes with no guard | both pages press Edit with Chat on a copy with no conversation and see an empty chat. The test holds E's first-message call after his page read the empty conversation, lets actor.lawyer send and store, then lets E's call go. A blind write from E's call is caught by the stored conversation and History. But the hold is on E's call from the browser, so E's server-side read runs after actor.lawyer's write: a server that reads, then writes with no guard, reads her id and passes. No step makes both server reads come before either write (pr1.01) | yes: a check-then-write with no guard passes, since the order makes the race never happen on the server | fix |
| proof.tpl-edit-with-chat-a-kept-chat-whose-read-fails-opens-anyway | on a failed read, start a new empty chat; on a failed read, store a new conversation; show an error and open nothing | C1 is made by her own first message, so the copy keeps C1. A network rule answers the next read of C1 with a 500, once, so the press meets the rule's 'a conversation whose read fails'. Stored: the conversation is still C1; History holds 1 chat | no for a new stored chat. A new empty chat drawn in the browser and never stored is caught only by the first screen part, which names no mark that tells C1 from a new chat while its read fails (pr1.03, not blocking) | pass |
| proof.tpl-edit-with-chat-on-the-second-template-of-an-upload-chat-opens-it-beside | the canvas opens the first template the chat made; the change goes to the first template; a second device makes its own chat; the canvas opens the last template the chat made | one Upload makes MSA and NDA with one chat C, so the chat is the conversation of two templates. Edit with Chat is pressed on NDA, the second made, so a 'first made' build opens MSA and fails. The second browser, same person, must open C. MSA's clause 4 is read after, so a change to MSA fails. But only NDA is ever pressed: a build that always opens the last template the chat made opens NDA and passes (pr1.02) | yes: 'open the last-made template beside the chat' passes | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.tpl-edit-with-chat-two-first-messages-at-once-keep-the-first-stored | wrong-build-passes | the hold is on E's first-message call in the browser, after his page read the empty conversation; his server-side read then runs after actor.lawyer's write, so a server that reads the conversation and writes with no guard reads her id and passes. The rule's 'at the same moment' is never reached on the server | hold both first-message calls in the browser after both pages show the empty chat, then let both go in the same 50 ms; run it on 10 fresh copies (each '<tag> MSA (UK) (copy N)'); expected for each copy: stored, exactly 1 chat named after it and its conversation that chat's id; screen, after a reload both people open that chat; fail if: any copy ends with two chats named after it, or a conversation that is not one of the two chats | yes |
| pr1.02 | proof.tpl-edit-with-chat-on-the-second-template-of-an-upload-chat-opens-it-beside | wrong-build-passes | Edit with Chat is pressed on NDA only, the second template the chat made; a build that opens the last-made template beside the chat, whatever was pressed, passes | after the NDA part, press Edit with Chat on '<tag> MSA (UK)' as well and ask 'Change clause 5 to read: Notices are given by courier.'; expected: chat C opens with '<tag> MSA (UK)' beside it; after a reload MSA's clause 5 reads so and NDA has no clause 5 change; fail if: NDA opens beside the chat when MSA was pressed | yes |
| pr1.03 | proof.tpl-edit-with-chat-a-kept-chat-whose-read-fails-opens-anyway | weak-expected | 'C1 is the chat opened, not a new empty chat' names nothing a prover reads while C1's read fails; a build that draws a new empty chat in the browser (stored nothing, since no message is sent) fails only this part | name the marks: the chat's address holds C1's id, and the Clavia quill with 'Ask Clavia' of an empty new chat does not show | no |
| pr1.04 | proof.tpl-edit-with-chat-on-a-copy-opens-an-empty-chat-named-after-it-and-the-first-message-links-it | weak-expected | the copy is shared with no one, so 'shared with the template's share list as it stands' is seen only as Restricted; the only row with a person on the list is the two-at-once row, which needs a second test user | add to the copy row, or note it is shown by the two-at-once row: a person on the copy's list sees the new chat | no |
| pr1.05 | every row | not-runnable | the setup picks Edit in Clavia in Settings › Templates as actor.legal-admin when it is not picked, a second role, with no 'needs a second test user' on the rows that sign in as actor.lawyer alone; earlier reviews accepted these words (feat.templates-library, pr3.72) | say 'needs a second test user (actor.legal-admin) when the mode is not Edit in Clavia', or stop the run as blocked when M0 is not Edit in Clavia | no |
| pr1.06 | proof.tpl-edit-with-chat-two-first-messages-at-once-keep-the-first-stored | weak-expected | the rule says 'nothing is left behind of the second'; the row reads chats named after the copy, but not E's message 'Make clause 3 read on the first day.' or the copy's clause 3 | add stored: no chat holds E's message, and clause 3 still reads '3. Start. This agreement starts on signature.' | no |
