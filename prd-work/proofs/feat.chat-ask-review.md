---
id: proof-review.chat-ask.round-3
kind: proof-review
slice: feat.chat-ask
reviewed_by: proof-reviewer-chat-ask-r3-2026-11-20
round: 3
status: done
---

# Proof review: feat.chat-ask, round 3

Read from: `feature_proofs.py list prd --feature feat.chat-ask`, `feature_proofs.py check prd --feature feat.chat-ask`, the 46 rows `rows_of_feature` gives for this feature in `prd/proofs.md`, the states table rows of every screen they name, chat-thread/ask.md (with q.chat-ask-no-screen-reaches-the-chat-store-flows), chat-thread/00-about.md, screens/part-1-chat.md, screens/part-4-requests.md, chg.2026-11-20.chat-rules-no-proof-can-test, dec.2026-10-31.chat-sharing-follows-the-enterprise-chat and round 2's file.

The book moved while this review ran. A write-prd change set chat-thread.ask.r.one-typed-message-at-a-time and chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs to `unknown`, with the open question q.chat-ask-no-screen-reaches-the-chat-store-flows. The list went from 39 rules that need a row to 37. The last check: P20 1 (chat-thread.r.when-the-words-are-read-wrongly), every other P check 0. P27 on screen.intake-list is gone.

A test on a copy of the book: removing the 3 rows of the chat store (the Submit row, the refusal row and the suggestion row) makes P29 fire for screen.bot-turn.suggestion and screen.request-artifact.submit, P27 fire for chat-thread.ask.r.appends-and-runs on screen.bot-turn, and P25 fire for 2 states rows. So the writer cannot just delete them.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 46 |
| proofs with a wrong build tried | 46 |
| rules and journey steps checked against their row | 39 |
| findings, blocking | 4 |
| findings, not blocking | 10 |

39 is the 36 rules that need a row and have one, the 2 rules now `unknown` that rows still name, and the decision dec.2026-10-31.chat-sharing-follows-the-enterprise-chat. No row names a journey step in `proves`.

### Round 2 findings, one by one
| round 2 | now | where |
|---|---|---|
| pr2.01 | fixed | proof.the-projects-ask-box-keeps-its-own-skill-list is removed; P25 is 0 |
| pr2.02 | open | pr3.01. The Submit row is unchanged: RQ-1750, a fixed key nothing makes |
| pr2.03 | open, and now worse | pr3.02 and pr3.03. Both rows now prove a rule that is `unknown` |
| pr2.04 | fixed | Mo, with no grant, opens the shared chat and must land on New Chat |
| pr2.05 | fixed | both rows press a suggestion and read the turn count N |
| pr2.06 | fixed | new row proof.chat-share-a-contributor-writes-and-an-invite-with-no-role-is-admin. Small gaps: pr3.13 |
| pr2.07 | fixed | the request is named with the tag, K is read at run time, 3 test users |
| pr2.08 | fixed | the stored part reads by maker and time made |
| pr2.09 | fixed | the read of the cases is held too |
| pr2.10 | fixed | the browser answers exactly 20 rows with no more; no View all |
| pr2.11 | fixed | 2 reads are expected: the load, and 1 for the conversation not listed. A small risk: pr3.14 |
| pr2.12 | fixed | a row with no time; its cell must be empty |
| pr2.13 | fixed | "a Worked on... list that a press opens and folds", with no state at the end |
| pr2.14 | open | pr3.05 |
| pr2.15 | open | pr3.06 |
| pr2.16 | open | pr3.07 |
| pr2.17 | open | pr3.08 |
| pr2.18 | open | pr3.09 |
| pr2.19 | half fixed | the twenty row now says no other row writes. The pinned row is still open: pr3.10 |
| pr2.20 | open | pr3.11 |
| pr2.21 | open | pr3.12 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.chat-link-never-shared-opens-a-new-chat | the Legal team or the Admin role reads every chat; or the chat is drawn for a frame, then the person is sent away | Apoorva shares with nobody and the link is restricted; Sujal is on the Legal team and Mo holds Admin, and neither holds a grant | no: both must land on New Chat with nothing drawn, not even for one frame | pass |
| proof.chat-link-removed-share-opens-a-new-chat | the grant is kept in the browser after the first read | Sujal reads C2 with a grant, Hk removes it, then Sujal opens the address again | no: the screen part catches a kept grant. Fixed names: pr3.09 | pass |
| proof.chat-link-commenter-share-reads-and-comments | 1) a share with anybody opens the chat to everybody; 2) a Commenter can still press a suggestion | Hk shares with Sujal only, as Commenter; Mo with no grant opens it after; the turn count N is read before, and the row is blocked when the reply has no suggestion | no: Mo must land on New Chat, and the chat must still hold N turns | pass |
| proof.chat-link-owner-always-reads | the owner's controls are hidden until the record is read | Hk owns a tagged chat shared with nobody; the header is read every 25 ms for 3 s from the first frame | no | pass |
| proof.ask-about-request-resumed-chat-needs-a-grant | any lawyer who may see the request may read its ask conversations | Priya files a tagged request, K is read at run time; Ana starts C3 from its Ask box; Ben holds no grant; 3 test users named | no | pass |
| proof.chat-link-removed-then-linked-reads-the-link-role | the link role is read as Contributor; or a Commenter can press a suggestion | Sujal's role row is left empty by Remove access, then the link is Shared via link, Commenter; N is read before | no: no composer, no Rename, and still N turns | pass |
| proof.chat-share-a-contributor-writes-and-an-invite-with-no-role-is-admin | a Contributor is treated as an Admin; or Commenter is the default for an invite | Sujal is invited as Contributor on C4; Ana is invited with no role on C5; 3 test users named | no: Sujal must see no Delete and no Share, and Ana must see Share and Delete. A turn the platform refuses but the screen draws is pr3.13 | pass |
| proof.chat-rename-a-long-typed-name-is-kept-whole-after-a-reload | a name cut at 38 characters, or a box that drops a key when typing is fast | Ben types the 70-character L70 with no pause, then reloads | no: all 70 characters must be there after the reload, at 2 widths | pass |
| proof.ana-opens-the-skill-library-in-new-chat | a fixed list of three skills in the code | the test sets clavia_agent's skills to exactly 3 and writes them back after; down arrow, then up arrow | no here; the live read is caught by proof.new-chat-skill-library-lists-live-and-not-capped | pass |
| proof.the-new-chat-skill-library-cannot-be-read | the failed read shows the same line as an empty list | the skills call is made to fail in the browser | no: the two lines must differ. "the written planner answers as usual" is pr3.08, not blocking | pass |
| proof.the-new-chat-skill-library-has-nothing-to-show | an empty answer leaves the menu loading for ever | the skills call answers an empty list | no | pass |
| proof.new-chat-skill-library-lists-live-and-not-capped | the menu stops at 50, or reads the list once and keeps it | 55 offered skills, 5 past a cap of 50; the 3rd open is made to answer 2 names | no | pass |
| proof.ana-asks-new-chat-with-the-nda-skill | the skill id is sent on every later turn too | the first turn has the chip; the second has none | no: the stored check of the second run catches it | pass |
| proof.new-chat-pills-flatten-while-the-skill-rides-as-its-own-chip | the line is drawn flat, but the run keeps a list of pills; or the order is the order of setting | the source is set before the agent on the first send and after it on the second | no: the stored part and the 2 orders catch both | pass |
| proof.refuses-a-second-typed-message-while-a-reply-runs | the box empties on refusal | "a chat-store conversation, not a playbook one" whose reply is 3 seconds in; no shown control makes one | cannot run, and it proves only chat-thread.ask.r.one-typed-message-at-a-time, which is now `unknown`: pr3.02 | fix |
| proof.new-chat-composer-stays-one-row-at-two-widths | a long skill name wraps onto a second line | 14 skills plus one 52-character name, read at 1280 px and 1024 px | no | pass |
| proof.a-suggestion-is-taken-even-while-a-newer-reply-runs | the suggestion is refused like a typed message | a chat-store conversation with fixed suggestion words; no shown control makes one | cannot run, and it proves chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs, now `unknown`: pr3.03 | fix |
| proof.submit-the-request-sends-it-as-a-typed-message | the words are added on the screen only | the setup names a draft RQ-1750 that nothing makes; no control reaches the request canvas since LB-99 | cannot run: pr3.01 | fix |
| proof.create-document-pill-adds-words-and-makes-nothing | picking Document makes an empty draft named Untitled document | T1 at the pick and T2 at the reply's end; the store is read by maker and time made, whatever the name | no | pass |
| proof.pills-alone-send-as-the-pill-line-and-a-dash | the dash is trimmed when the box is empty | one NDA Reviewer pill and an empty box; the run's input is read | no | pass |
| proof.apps-ticks-change-only-the-count | the tick is kept and carried to the next chat | SharePoint is unticked, then a new chat is opened | no. S0 is pr3.06; the developers' call is pr3.11 | pass |
| proof.model-pick-changes-only-the-button | the pick is kept for the next chat, or sent with the run | Qwen 3 is picked, a tagged message is sent, then a new chat is opened | no. The developers' call is pr3.11 | pass |
| proof.a-conversation-survives-closing-the-tab | the conversation is kept in sessionStorage, so it dies with the tab | Ana renames the chat, closes the tab and opens a new window | no. A localStorage build passes, and the rule allows a browser store | pass |
| proof.a-starter-pill-fills-the-box-and-runs-nothing | the press starts an agent run in the background | every call from the press until Send is recorded | no: the stored part catches a run or a new case | pass |
| proof.history-lists-pinned-apart-and-newest-first | rows are drawn before the read of their cases answers | both list calls and the case read are held, then let go one by one | no. "Brightline renewal <tag> as History's first row" is pr3.10, not blocking | pass |
| proof.a-new-person-sees-no-sample-chats-and-the-empty-line | the sample five are drawn; or the empty line shows while a call runs | the list calls are held and then answer empty, so every night reads the same | no | pass |
| proof.history-shows-twenty-and-a-view-all-row | View all is drawn whenever 20 rows show | 21 real questions, 1 past the cap; then the browser answers exactly 20 with no more | no: the 20-and-no-more read must show no View all | pass |
| proof.history-and-its-page-when-the-reads-fail | the page shows the empty line on a failed read, or swaps the two lines | both list reads fail; then the case list answers that the workspace has none | no | pass |
| proof.history-head-folds-and-opens-on-every-load | the fold is kept in sessionStorage, which survives a reload | the list is shut by a click on the word History, then the page is reloaded | no | pass |
| proof.a-history-row-opens-where-its-conversation-lives | every row opens in the home chat | one playbook conversation and one New Chat one, each case read at run time | no | pass |
| proof.row-menu-pins-unpins-and-the-page-menu-has-no-pin | a 2nd write is queued and runs once the 1st ends | the Unpin call is held while Pin is pressed on another row | no: Kestrel must stay unpinned on screen and in the store | pass |
| proof.delete-chat-asks-erases-it-and-goes-to-new-chat | every delete goes to New Chat, even of a chat that is not open | Brightline is deleted with Kestrel open, then Kestrel is deleted | no: the screen must stay on Kestrel the first time | pass |
| proof.lists-are-read-again-after-an-answer-and-on-focus | lists read on a timer, or read again and again for a chat not listed | every recent read leaves Brightline out; the reads from the page load are counted for 10 s | no: exactly 2 reads. A focus event at load is pr3.14, not blocking | pass |
| proof.a-chats-age-reads-short-on-the-history-page | days shown as "3 days ago"; Just now kept past a minute; "NaN ago" when the list gives no time | 7 times written as old data, from 20 s to 1 y; then the browser drops the time of age seven | no | pass |
| proof.history-page-pinned-table-and-recents-thirty-at-a-time | a 4th read after the end; the list empties on a new sort | 72 tagged chats, 2 pinned, so 70 in Recents; each read narrowed by the tag; the sorted read is held | no | pass |
| proof.history-page-sorts-four-ways-and-starts-on-most-recent | Most Recent sorts by name; the choice is kept | 3 renamed chats asked in an order that is not the name order | no | pass |
| proof.history-page-search-waits-shows-the-words-and-says-none | a read on each key, or the search sent with its spaces | 2 spaces at each end, typed with no pause; the reads are counted | no | pass |
| proof.a-hidden-section-address-opens-new-chat-also-after-sign-in | after sign-in every address goes to / | sign-in from /requests/new, then from /playbooks; typed addresses in between | no: /playbooks must open as addressed after sign-in | pass |
| proof.a-lawyer-sees-only-what-her-own-account-gives | Assign is taken away from everyone, legal admins too | Ana a lawyer and Mia a legal admin open the same tagged request | no: Mia must see Assign | pass |
| proof.one-conversation-builds-a-playbook-and-a-request | the request is left as a draft, or made by another action | Ana asks for a playbook, then a request, in A1; the status and the create action's run list are read | no | pass |
| proof.pin-unread-and-archive-survive-a-reload | Mark as unread draws no mark; Archive deletes the chat | 3 tagged chats; the mark is read before the reload; the case is read after it | no | pass |
| proof.a-redline-reply-has-its-five-parts-in-order | the parts out of order; a step list that cannot be folded | a tagged playbook and a file made for the row; the list's head is pressed 3 times | no | pass |
| proof.a-pressed-follow-up-is-sent-as-her-own-message | the follow-up is drawn as Clavia's turn | the redline is made again and Build the deal review pack is pressed | no. The fixed follow-up words are pr3.07, not blocking | pass |
| proof.a-memo-follow-up-shortens-the-memo-not-the-open-redline | the follow-up acts on whatever the panel shows | the redline card is pressed last; W and N are read at run time | no. Same words issue as pr3.07 | pass |
| proof.one-thread-holds-three-outputs-and-each-card-opens-its-own | a card opens the newest output of its kind | 2 memos, with their first lines read, and the row blocked when they are the same | no: the first memo's card must open M, not M2 | pass |
| proof.long-chat-names-stay-in-their-rows-at-two-widths | the age cell or the ⋮ cut off at 390 px | a 120-character name and 25 chats, read at 1280 px and 390 px and measured | no | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr3.01 | proof.submit-the-request-sends-it-as-a-typed-message | seeded-wrong | carries pr2.02. RQ-1750 is a fixed key that nothing makes. ask.md section 1 now says "No person reaches any of the three this phase": the Submit button sits on the request canvas, which only an rq-ses- conversation opens, and nothing hands one out since LB-99. But chat-thread.ask's started_from still names screen.request-artifact.submit, and the book has no way to mark a control as not reachable. So P29 needs a row that presses it (tested: removing the row makes P29 fire). The writer cannot fix this | a person decides: is the request conversation (Submit on the request canvas) part of this phase? If no, write-prd takes screen.request-artifact.submit out of chat-thread.ask's started_from (or the skill gets a way to mark a control as not reachable), and this row is removed. If yes, the PM names the screen that makes a request conversation, and the row makes its draft there, with a tag | yes |
| pr3.02 | proof.refuses-a-second-typed-message-while-a-reply-runs | wrong-answer | carries pr2.03. Its only rule, chat-thread.ask.r.one-typed-message-at-a-time, is now `unknown`, blocked by the open question q.chat-ask-no-screen-reaches-the-chat-store-flows. Its setup needs a chat-store conversation that no shown control makes. The row is still `agreed`: P24 does not see that its rule went `unknown`, because the hash holds the sentence, not the status | the PM answers q.chat-ask-no-screen-reaches-the-chat-store-flows. If the rules leave the target (the recommended answer), remove this row and take it out of the screen.composer and screen.thread-screen normal states rows. If they stay, the PM names the screen that makes a chat-store conversation, and the row starts from it | yes |
| pr3.03 | proof.a-suggestion-is-taken-even-while-a-newer-reply-runs | wrong-answer | brother of pr3.02. It proves chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs, now `unknown` under the same question, and it starts from a chat-store conversation nothing makes. It is also the only row that presses screen.bot-turn.suggestion, which chat-thread.ask still names in started_from. Removing it makes P29 fire for that control (tested), the same shape as pr3.01 | the same PM answer as pr3.02, and the same started_from choice as pr3.01, for screen.bot-turn.suggestion. If removed, the writer makes another row, such as proof.a-redline-reply-has-its-five-parts-in-order, read chat-thread.ask.r.appends-and-runs on screen.bot-turn, because P27 fires for it once this row is gone (tested) | yes |
| pr3.04 | new row (chat-thread.r.when-the-words-are-read-wrongly) | missing-proof | P20 still fires. The rule is `decided`, and the PM answer is in (pm:answers.md "ask which they meant before the flow runs, whenever the reading is not plain"). No row shows Clavia asking which flow before anything runs. A build that guesses a flow and makes a draft request passes every row | the writer adds a row: Ana writes "I need the supplier terms sorted out <tag>" in New Chat; screen: Clavia asks whether she means a request or a playbook; stored: no request and no playbook was made by actor.lawyer between the send and her answer, read by maker and time made; then she answers playbook; screen: the playbook flow runs in the same conversation, at the same address. Nothing for the PM to decide. The person decides only whether this row is agreed without a 4th review | yes |
| pr3.05 | states table: screen.thread-screen, screen.bot-turn | missing-state | carries pr2.14. The thread-screen empty reason still says both rows "start from an already-running reply", but proof.a-redline-reply-has-its-five-parts-in-order starts a new conversation. The bot-turn long-content reason still says "only presses one short suggestion", but that row reads up to 6 | write true reasons, or name rows that read those states | no |
| pr3.06 | proof.apps-ticks-change-only-the-count | weak-expected | carries pr2.15. S0 reads every connection in Settings, which the whole workspace shares. Another admin's change during the run fails a right build | compare only the connections the Apps menu names, or say no admin changes them during the run | no |
| pr3.07 | proof.a-pressed-follow-up-is-sent-as-her-own-message; proof.a-memo-follow-up-shortens-the-memo-not-the-open-redline | not-runnable | carries pr2.16. The agent writes the follow-up words, so "Build the deal review pack" and "Make it shorter" may not be offered | say the row stops as blocked when the follow-up is missing, as the Commenter rows now do, or press the one the reply offers | no |
| pr3.08 | proof.the-new-chat-skill-library-cannot-be-read | wrong-answer | carries pr2.17. It expects "the written planner answers as usual", but New Chat is answered by clavia_agent, and the written planner's own rules are now `unknown` under q.chat-ask-no-screen-reaches-the-chat-store-flows. The fail if part does not name the planner, so a right build still passes. The example of chat-thread.ask.r.slash-opens-the-skill-library holds the same words | send to write-prd: reword the example to "Clavia answers", then reword the row | no |
| pr3.09 | proof.chat-link-removed-share-opens-a-new-chat | weak-expected | carries pr2.18. Its chat ('create nda playbook') and playbook (Mutual NDA Negotiation Playbook) have fixed names, so each night adds one more of the same name to the shared playbook store | name both with the run's tag | no |
| pr3.10 | proof.history-lists-pinned-apart-and-newest-first | weak-expected | carries the half of pr2.19 still open. "Brightline renewal <tag> as History's first row" counts on no other row writing a chat on the one test user's account during the run | say the row runs while no other row writes on this account, as the twenty row now does, or read the <tag> rows' order only | no |
| pr3.11 | proof.apps-ticks-change-only-the-count; proof.model-pick-changes-only-the-button | weak-expected | carries pr2.20. The PM left the Apps menu and the model picker to the developers (pm:answers.md "the developers' call"). A legitimate change fails these rows | nothing now. When the developers change either, write-prd changes the rule first | no |
| pr3.12 | states table: screen.composer | missing-state | carries pr2.21. No rule says what a sent "/name" chip shows when its skill is no longer offered, so no row can read it | send to write-prd: what a sent "/name" chip shows when its skill is no longer offered | no |
| pr3.13 | proof.chat-share-a-contributor-writes-and-an-invite-with-no-role-is-admin | weak-expected | Sujal's message is read on the screen only. A build that draws his turn at once while the platform refuses his write still shows the turn. Rename is read in the menu, never pressed. The decision also gives a Contributor the right to comment, which no part reads | add: after a reload, C4 still holds contributor note <tag> and a reply under it; Sujal presses Rename and saves a new name, and it is kept after a reload | no |
| pr3.14 | proof.lists-are-read-again-after-an-answer-and-on-focus | weak-expected | the page is opened by typing its address. A window focus event can fire as the new page takes focus, and the rule reads the lists on focus. A right build could then read 3 times, and the row expects exactly 2 | count only the reads after the first focus event settles, or open the conversation with the tab already in focus and say no focus event is sent | no |

## Open findings
| finding | what | why left open |
|---|---|---|
| pr3.01 | F-2026-11-20-611217: Submit on a request conversation has no door this phase | whether the request conversation is part of this phase is the PM's choice |
| pr3.02 | F-2026-11-20-622558: the refusal row proves a rule that is now unknown | waits on the PM's answer to q.chat-ask-no-screen-reaches-the-chat-store-flows |
| pr3.03 | F-2026-11-20-206655: the suggestion row proves a rule that is now unknown | waits on the same PM answer, and on the started_from choice for screen.bot-turn.suggestion |
| pr3.04 | F-2026-11-20-767578: chat-thread.r.when-the-words-are-read-wrongly has no row | found in the last round; the row needs its own review, or write-prd sets the rule unknown |
