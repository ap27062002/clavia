---
id: proof-review.chat-canvas.round-3
kind: proof-review
slice: feat.chat-canvas
reviewed_by: proof-reviewer-chat-canvas-r3-2026-11-20
round: 3
status: done
---

# Proof review: feat.chat-canvas, round 3

Read: the 46 rows of the feature, round 2's file, `feature_proofs.py list` and `check` (run at the
start and again just before writing, because a write-prd change landed on the canvas pages while
this round ran: P20 went from 1 to 0, P27 from 1 to 0, and the list from 59 rules to 55). Read as
they are now: the canvas action pages and `canvas/00-about.md`, the screens rows for /chat/pb-ses-
(screen.playbook-chat and its controls), the states table, the 26 journey steps,
`chat-thread/playbook-thread.md`, `lb-playbook-import-from-eb.md`, `lb-playbook-restore-version.md`,
`kinds-chat-job.md`, and the open questions the canvas rules now wait on.

Book facts this round leans on:
- /chat/pb-ses-<key> is screen.playbook-chat. It draws the agent's chat with the playbook docked
  (chat-thread.playbook-thread.r.the-address-names-the-playbook, today). Its only card is its own
  playbook's, under a reply that built or changed it. It has no header shortcut.
- A playbook delete has had no Undo since 2026-11-14. canvas.open-playbook.r.a-list-opens-it-full-screen
  now says "just deleted from this list, and the list still hides it".
- Templates is hidden, so a template comes into the chat as a file.
- 4 rules that rows prove are now `unknown`: canvas.set-version.r.with-nothing-open-it-changes-nothing
  (q.chat-ask-no-screen-reaches-the-chat-store-flows), canvas.r.nothing-stores-it and
  canvas.r.one-at-a-time (q.canvas-the-playbook-chat-cards-only-its-own-playbook), and
  canvas.open-request.r.an-empty-draft-says-the-request-takes-shape-here
  (q.canvas-open-request-no-screen-reaches-it).
- `check` still has P29 at 3 (screen.thread-screen.artifact-shortcut, screen.project-page.open-playbook,
  screen.thread-screen.request-canvas). `agree` refuses while any check fires, so a hand-off to the
  person does not clear it.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 46 |
| proofs with a wrong build tried | 46 |
| rules and journey steps checked against their row | 85 |
| findings, blocking | 6 |
| findings, not blocking | 8 |

Rules: 59 rules named in the rows' proves (4 of them now `unknown`). Journey steps: 26.

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.canvas-edit-with-chat-moves-the-canvas-to-the-playbooks-conversation | Edit with chat changes the address and opens no canvas, or the canvas follows Ana into another conversation | the playbook is new, so the press must make its conversation; it starts full screen from the list, so "beside" can only come from the move; Canvas chat <run id> is made on screen.home-screen and is on the rail; the reload of /chat/pb-ses- docks it by chat-thread.playbook-thread.r.the-address-names-the-playbook (today) | no: beside, no Back arrow, the reload, the copied address and the other conversation are read | pass |
| proof.canvas-from-the-list-opens-full-screen-and-back-returns-to-the-list | Back uses browser history and lands on Ana's conversation | the page before the list is Canvas chat <run id>, made on screen.home-screen, so history-back and "go to the list" give two different pages | no: Back to the conversation is a fail-if, and the reload of /playbooks is read | pass |
| proof.canvas-close-from-the-list-leaves-the-second-tab-as-it-was | the close is sent to every tab through browser storage | tab 2 is set to 600 px beside its conversation before tab 1 closes, so any change shows as a moved width or a closed canvas | no: tab 2's width, place and version tag are read with no reload | pass |
| proof.canvas-a-reply-card-ties-the-canvas-to-its-conversation | the canvas is not tied to a page, so it follows Ana to C2 <run id> | Ana asks for a change, so the reply carries the card (screen.playbook-chat.reply-card); she closes the canvas before the press; C2 <run id> is made on screen.home-screen. If the turn (an unknown rule) reopened the canvas, the route part still shows: the move to C2 must close it | no: the move to C2 and the copied address are read. No part checks the canvas is closed right before the card press (pr3.12) | pass |
| proof.canvas-close-asks-nothing-and-the-typed-clause-is-saved | Close asks "discard changes?", drops the typed words, or keeps the canvas in browser storage | the words are typed with no pause right before Close, so only a flush as the editor leaves saves them; full screen is on before Close | no: a question, lost words, full screen, a storage key and a call naming the canvas are fail-ifs | pass |
| proof.canvas-older-version-is-read-only-for-the-owner | a pick writes a "last version read" row, or v3 takes typing | 5 publishes, each after a change, give v1 to v5; the owner picks v3 of 5, then Latest | no: typing, the tag and writes are read both ways. "No restore" may catch the title menu's Restore version (pr3.13); the clause name is pr3.07 | pass |
| proof.canvas-a-viewer-sees-every-version-read-only | the viewer is shown the owner's latest draft, read only | after the 5th Publish Ana changes Confidentiality to six years and does not publish, so the latest draft and v5 differ; Ben is a non-admin lawyer shared as a viewer | no: six years anywhere is a fail-if, and v5 then v2 are read | pass |
| proof.canvas-a-playbook-not-shared-shows-the-no-access-page | the canvas checks nothing and draws the clauses | Lena keeps it Restricted to herself; Ana is a lawyer, not an admin | no: any clause text is a fail-if, and the list's missing row is read | pass |
| proof.canvas-a-version-that-cannot-be-read-is-not-opened | a failed read leaves the tag on v2 and a blank canvas | 3 publishes after 3 changes give v1 to v3; v2 is written unreadable as old data and written back | no: tag v2, blank clauses and read-only are fail-ifs | pass |
| proof.canvas-a-turn-puts-the-canvas-back-to-the-latest | the turn changes a local copy in the panel, not the stored clause; or it makes v6 | 5 publishes after 5 changes; the canvas sits read-only at v3 before the turn; journey steps 4 and 5 (Ben's turn) say the canvas goes back to the latest, the clause is marked, and the import writes no version | no: the reopen from the list reads two years, and v6 is a fail-if. The rule's sources are the store's flow (pr3.11); the screen ids name the store's page (pr3.08) | pass |
| proof.canvas-with-no-canvas-open-a-turn-changes-nothing | the turn opens the canvas | Ana closes the canvas before she asks; but the rule it proves is now `unknown`, and on /chat/pb-ses- the reply-done import writes our clause canvas or not | the expected rests on an unknown rule, so no right build is defined (pr3.01) | fix |
| proof.canvas-full-screen-and-back-with-one-control | the line takes a pointer with nothing open or while full screen | the width is set to 700 px first, so any drag that writes shows as another width; the line press with nothing open comes before any turn; the reopen is by the reply card, which the page has. If the turn reopened the canvas, the full-screen parts still show | no: both line presses, 700 px and the control's words are read | pass |
| proof.canvas-two-quick-full-screen-presses-end-where-they-started | both presses read the same stale value, so both set full screen | no pause between the presses, then a reading every 25 ms for 2 s; tab 2 is open on the same address | no: any full-screen reading fails it, and tab 2 is read | pass |
| proof.canvas-escape-does-nothing | Escape leaves full screen (the old code) | full screen is on and no box has the focus, so the old handler would answer | no: every reading for 2 s must stay full screen, then still open | pass |
| proof.canvas-a-drag-is-held-at-each-limit-and-the-width-outlives-the-canvas | the width is kept per playbook, or put back on close | drags go past both edges of a 1600 px window; PB2 is another playbook, opened after the close through its own Edit with chat | no: 380 and 360 px are read, and PB2 must open at 700 px with its list hidden | pass |
| proof.canvas-each-tab-keeps-its-own-width | the width is saved in browser storage and read by tab 2 | tab 2's width W is measured first; tab 1 drags to 600 px | no: tab 2 must still be W with no reload | pass |
| proof.canvas-the-keyboard-moves-the-line | arrows move the line past a limit, or the focus is lost | keys only: two arrows, then End and Home, so both limits are reached from the keyboard | no: equal steps, both limits and the focus are read | pass |
| proof.canvas-a-reload-keeps-no-width-and-no-hidden-clause-list | the open canvas and its width are kept in sessionStorage | 500 px and the hidden list are set before the reload; storage is read right before it; but the only rule it proves, canvas.r.nothing-stores-it, is now `unknown` | the expected rests on an unknown rule (pr3.02) | fix |
| proof.canvas-a-narrow-window-covers-the-conversation | at 900 px the dragged width is read, so the conversation comes back | 900 px is under the 1000 px line; nobody presses Full screen; the card is the reply card, which the page has; the book says the line still takes a pointer here | no: every reading during and after the drag must give the conversation 0 px. No part checks the canvas is closed before the card press (pr3.12) | pass |
| proof.canvas-a-deleted-playbooks-address-opens-and-says-it-is-gone | the canvas checks the record first and closes, or the list's hidden set is kept in storage and sends Ana to the list | Ana deletes it on the list, then types the address, which is a full page load, so the list hides nothing and the canvas opens on a handle with no record (journey step 26) | no: no canvas, a close within 10 s, a blank, a raw key or not found are fail-ifs | pass |
| proof.canvas-a-deleted-playbook-waiting-on-undo-goes-to-the-list | the canvas opens on the deleted playbook because the list's hidden set is not read on a move with no reload | Ana deletes it on the list and presses the browser's Back with no reload, so the list still hides it, which is the rule's new sentence | no: a canvas on it or a blank page fails. The setup still names an Undo the book no longer has (pr3.06) | pass |
| proof.canvas-a-second-playbook-replaces-the-first-at-its-latest | PB2 opens at v3, PB's number | PB sits at v3 of 5; PB2 has 2 versions, so v3 cannot be PB2's; but the card for PB2 never comes on /chat/pb-ses-, and canvas.r.one-at-a-time is now `unknown` | the row cannot run, and half of it rests on an unknown rule (pr3.03) | fix |
| proof.canvas-a-non-owner-gets-no-edit-with-chat | Edit with chat drawn for every viewer | Ben is a non-admin lawyer shared as a viewer, so the admin rule does not reach him; the chat address exists because Ana made it | no: the header, the row menu and the chat address are each read | pass |
| proof.canvas-the-copilot-canvas-wears-the-ruled-sheet | the copilot canvas shows the blue image, or the list and the header differ | Ana asks on screen.home-screen, the copilot's own box; the row is blocked, not passed, when no canvas opens | no: the blue image anywhere and a mismatch are fail-ifs | pass |
| proof.request-submit-with-ai-shows-the-working-card-then-the-draft | the working card stays after the reply, or sits at the top | Submit with AI opens the request beside the chat before typing; readings every 100 ms; but its first part and its last words rest on canvas.open-request.r.an-empty-draft-says-the-request-takes-shape-here, now `unknown` | the working-card parts hold; the empty-draft parts rest on an unknown rule (pr3.04) | fix |
| proof.panel-a-redline-card-opens-the-editor-and-the-chat-narrows | the chat is kept at a fixed 520 px | 1440 px gives 547 px at 38%, so the 520 cap must bite; 1200 px gives 456 px, so the 38% must bite; the test makes its own playbook and file | no: both widths are read. It starts on screen.thread-screen (pr3.08) | pass |
| proof.panel-a-narrow-window-shows-the-panel-as-a-sheet | at 820 px the panel squeezes into a column | 820 px is under 960 px; widening to 1440 px reads the way back | no: the rail, the sheet and the cards are read | pass |
| proof.panel-each-pack-card-opens-its-own-output | every card opens the last output made | deck, table, deck again, memo, email, so a "last made" build opens the wrong one at least once | no: each press is read, and the build times sit between T1 and T2 | pass |
| proof.panel-a-built-deck-keeps-its-time-and-downloads-as-shown | the deck is rebuilt when the redline moves | one more change is accepted after the build | no: time B and the words are read on screen and in the file | pass |
| proof.panel-no-card-for-a-doc-never-made | a card is drawn for a summary that was never made | no file is given, so no summary can exist | no: any card is a fail-if, after a reload too | pass |
| proof.panel-a-clause-chip-opens-its-clause | the chip opens the top of the redline, not §k | §k is read at run time from the reply's own chip | no: §k's words must be in view, and the deck's and email's chips are read | pass |
| proof.editor-view-playbook-clause-shows-the-position-and-fallback | the card shows another clause's position | the test's own playbook has three years with fallback four for Confidentiality, and England and Wales with no fallback for Governing law | no: both cards are quoted. Use fallback is pressed and nothing reads it (pr3.09) | pass |
| proof.editor-accept-undo-and-reject-one-change | Reject keeps Clavia's words, or Undo is missing | §j's words in the sent file are noted first; the note names the test's own playbook at v1 | no: each step and the reopen are read | pass |
| proof.editor-accept-all-reset-review-and-reject-all | Accept all skips the last change | all N changes are open and nothing is typed | no: all N folds, Reset after a reopen, Reject all reads as the file | pass |
| proof.editor-show-changes-and-the-clean-copy-settle-nothing | the toggle rejects the open changes | exactly 1 accepted and N minus 1 open before the toggles | no: the count is read at the end | pass |
| proof.editor-copy-clean-draft-and-issues-summary | Copy issues summary copies one line, such as the title | the file differs from the playbook in §3, §5 and §8, so the redline changes them; but 1 of the changes is accepted first, and the book does not say an accepted change stays in the issues summary | a right build that lists only open issues fails if the accepted change is §3, §5 or §8 (pr3.05) | fix |
| proof.editor-own-edits-are-a-second-author-and-export-as-word-revisions | her sentence is put under Clavia's name in the file | Track changes on; a 64-character sentence typed with no pause | no: the author and every character are read in Word | pass |
| proof.editor-clean-word-and-pdf-hold-the-settled-wording | the clean Word file keeps the revisions | all N changes are accepted first | no: a revision or a mark is a fail-if | pass |
| proof.editor-a-never-reviewed-summary-says-nothing-about-changes | the column says "No changes" | the file is summarised with no playbook, so nothing was compared | no: "no changes" and "matches" are fail-ifs | pass |
| proof.draft-a-template-from-one-sentence | the values go in as settled text, or the title changes only after an accept | the template comes as a file with 4 bracketed fields (Templates is hidden), sent with the book's own words "Pull up this template and draft it with me."; one sentence names all 4 values | no: 4 tracked changes from the chat and the title are read | pass |
| proof.draft-from-a-precedent-asks-for-the-date | every negotiated term is flagged off position | template Confidentiality three years and Governing law New York; playbook positions three years and England and Wales; the precedent has five years and England and Wales, so one term is off position and one is the position | no: flag-everything fails on England and Wales, flag-nothing fails on five years, and 1 June 2023 is a fail-if | pass |
| proof.draft-made-one-way-is-tracked-changes | one-way is made as a new document | the 4 fields are accepted first, so they must survive Reject all and Accept all | no: a second card, settled text and a lost field are fail-ifs | pass |
| proof.template-from-a-redline-keeps-the-reviewed-wording | the template is built from the sent file, not the reviewed page | all but one change accepted and one rejected, so the two pages differ | no: an accepted change missing or the rejected one in fails. It starts on screen.thread-screen (pr3.08) | pass |
| proof.template-from-three-precedents-starts-from-the-newest | it starts from the oldest file | 2022 and 2023 hold four years, 2025 holds two, so a wrong base shows four years as settled text | no: four years settled is a fail-if | pass |
| proof.canvas-long-names-and-many-versions-stay-inside-at-two-widths | Close or the version time is cut at 390 px | the name is as long as the field allows; 12 publishes after 12 changes give 12 versions; it opens from the list row, then Edit with chat | no: every control and the 12 rows are measured at both widths | pass |
| proof.panel-long-titles-and-many-changes-stay-inside-at-two-widths | the change column does not scroll and cuts the last card | a 200-character name and 20 or more changes, at 1280 px and 390 px | no: every control and card are measured | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr3.01 | proof.canvas-with-no-canvas-open-a-turn-changes-nothing | wrong-answer | (carries pr2.12) its only rule, canvas.set-version.r.with-nothing-open-it-changes-nothing, is now `unknown` on q.chat-ask-no-screen-reaches-the-chat-store-flows. The expected ("not open beside the chat yet", "still says five years") comes from the store's flow, which no screen reaches; on /chat/pb-ses- the reply-done import writes our clause canvas or not | a person answers the question. If the rule is removed (the recommended answer), drop the row and its name in the screen.canvas empty states row. If it stays, the book must say what the agent's playbook chat does when its canvas is closed, and the row is written again from that | yes |
| pr3.02 | proof.canvas-a-reload-keeps-no-width-and-no-hidden-clause-list | wrong-answer | (carries pr2.16) its only rule, canvas.r.nothing-stores-it, is now `unknown` on q.canvas-the-playbook-chat-cards-only-its-own-playbook. Every part of the expected rests on it, the width and hidden-list parts too | a person answers the question. If the rule is removed, drop the row. If it stays, the book names a canvas page a reload leaves empty, and the row reads that page | yes |
| pr3.03 | proof.canvas-a-second-playbook-replaces-the-first-at-its-latest | not-runnable | (carries pr2.18) it presses a card for Canvas PB2 on screen.thread-screen (screen.bot-turn.artifact-card). On /chat/pb-ses- the only card is its own playbook's, so the card never comes. canvas.r.one-at-a-time is now `unknown`. It is the only row for canvas.open-playbook.r.always-starts-at-the-latest-version (today), so dropping it makes P20 fire, and P29 adds screen.bot-turn.artifact-card | one-at-a-time waits on the person's answer. The writer can keep the latest-version rule now, with no person: in PB's own chat, after a reply that changed PB ends, Ana picks v3, then presses the card of that reply (screen.playbook-chat.reply-card); expected: the tag reads v5 (Latest) and Confidentiality takes typing; fail if: the tag stays v3 or the canvas is read-only | yes |
| pr3.04 | proof.request-submit-with-ai-shows-the-working-card-then-the-draft | wrong-answer | (carries pr2.27) it proves canvas.open-request.r.an-empty-draft-says-the-request-takes-shape-here, now `unknown` on q.canvas-open-request-no-screen-reaches-it. The first screen part ("Your request takes shape here" before typing) and the end words rest on it. The working-card parts rest on decided canvas.open-request.r.building-the-request-shows-the-working-card. Note: that decided rule says the Submit with AI chat has a draft beside it, so a screen does reach a request canvas, against the question's own words "nothing can reach it" | a person answers the question, told that Submit with AI (/assistant) shows a draft beside its chat. Then the writer keeps the working-card parts under the decided rule, and keeps or drops the empty-draft parts by the answer. Name the /assistant screen once the book has it | yes |
| pr3.05 | proof.editor-copy-clean-draft-and-issues-summary | wrong-answer | the setup accepts 1 change first, then expects the issues summary to name §3, §5 and §8. The book says only "a summary of the issues". It does not say an accepted change is still an issue. A right build that lists only open issues fails when the accepted change is one of those three | either the writer loosens it: the summary names every clause with an open change, and no clause with no change; the accepted one may be in or out. Or a person decides: does Copy issues summary list a change already accepted? | yes |
| pr3.06 | proof.canvas-a-deleted-playbook-waiting-on-undo-goes-to-the-list | weak-expected | (carries pr2.17, whose book part is fixed) the rule now says "just deleted from this list, and the list still hides it". The setup still says "so it waits out its Undo", the action says "before the Undo time runs out", and the id names an Undo. A delete has no Undo | say: she deletes it on the list and confirms, so it is gone and the list hides it; then, with no reload, she presses the browser's Back. Drop every Undo word | no |
| pr3.07 | proof.canvas-older-version-is-read-only-for-the-owner, proof.canvas-a-viewer-sees-every-version-read-only, proof.canvas-a-version-that-cannot-be-read-is-not-opened, proof.canvas-a-turn-puts-the-canvas-back-to-the-latest, proof.canvas-long-names-and-many-versions-stay-inside-at-two-widths | weak-expected | (carries pr2.23) the setups change "the Confidentiality clause" without saying how the blank playbook's one clause gets that name and a Starting Position | say: she names its one clause Confidentiality and gives it a Starting Position | no |
| pr3.08 | proof.canvas-a-turn-puts-the-canvas-back-to-the-latest, proof.canvas-with-no-canvas-open-a-turn-changes-nothing, proof.panel-a-redline-card-opens-the-editor-and-the-chat-narrows, proof.panel-no-card-for-a-doc-never-made, proof.template-from-a-redline-keeps-the-reviewed-wording, proof.template-from-three-precedents-starts-from-the-newest | weak-expected | (carries pr2.25) two rows send on /chat/pb-ses- with screen.composer.send on screen.thread-screen, where the book has screen.playbook-chat and its composer. Four rows start a new conversation on screen.thread-screen, the store's page; the template rows start on screen.home-screen | name screen.playbook-chat and its composer for /chat/pb-ses-, and screen.home-screen for a new conversation | no |
| pr3.09 | proof.editor-view-playbook-clause-shows-the-position-and-fallback | weak-expected | (carries pr2.29) the action presses Use fallback on §3, and no expected part reads what it did | read it, or drop the press | no |
| pr3.10 | (book) | wrong-answer | (carries the rest of pr2.28; its Escape part is fixed) step 3 of Lena's journey says a Legal Admin reads a draft "read only", with no Publish, Archive or Delete, against decided obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook. No canvas row proves that step | send to write-prd (part-2): settle the step against the decided rule | no |
| pr3.11 | proof.canvas-a-turn-puts-the-canvas-back-to-the-latest | weak-expected | canvas.set-version.r.the-chat-puts-it-back-to-the-latest is `today`, but every code source is the store's flow (chatStore.ts, playbookChat.ts), the same reason its brother with-nothing-open became `unknown`. Journey steps 4 and 5 (the agent's chat) back it, and no today rule goes against it, so the row stands | send to write-prd: source the rule to the agent's chat and the import, or put it on q.chat-ask-no-screen-reaches-the-chat-store-flows with its brother | no |
| pr3.12 | proof.canvas-a-reply-card-ties-the-canvas-to-its-conversation, proof.canvas-a-narrow-window-covers-the-conversation | weak-expected | no part checks the canvas is closed right before the card press. A card that does nothing passes if the page docks the playbook again after Close. The line press in proof.canvas-full-screen-and-back-with-one-control catches that dock, so no wrong build passes the feature | add: screen: after Close and before the card press, no canvas is open | no |
| pr3.13 | proof.canvas-older-version-is-read-only-for-the-owner | weak-expected | "no Restore this version" and the fail-if "a restore control shows" may catch the title menu's Restore version, which obj-lb-playbook.lb-playbook-restore-version.r.which-version-is-restored (today) shows while an older version is on screen. The canvas rule means no restore beside the clauses | say: no banner and no restore control beside the clauses; the title menu is not read here | no |
| pr3.14 | (check P29: screen.thread-screen.artifact-shortcut, screen.project-page.open-playbook, screen.thread-screen.request-canvas) | missing-proof | `check` has P29 at 3, so `agree` refuses even with every finding handed on. These controls are in started_from of canvas.open-playbook and canvas.open-request, and no person reaches them this phase: the shortcut and the request canvas are on the store's page, and Projects is hidden. When pr3.03's row goes, screen.bot-turn.artifact-card joins them | a person decides, with the answers to q.chat-ask-no-screen-reaches-the-chat-store-flows and q.canvas-the-playbook-chat-cards-only-its-own-playbook: take these ways in out of started_from this phase (write-prd), or keep them and name a screen that reaches them | yes |

## Round 2 findings, checked again
| round 2 finding | state now |
|---|---|
| pr2.01 | fixed: Canvas chat <run id> is made on screen.home-screen |
| pr2.02 | fixed: made the same way |
| pr2.03 | fixed: C2 <run id> is made the same way |
| pr2.04 | fixed: Ana asks for a change and presses screen.playbook-chat.reply-card |
| pr2.05 | fixed: the row is replaced by proof.canvas-a-deleted-playbooks-address-opens-and-says-it-is-gone, which opens the address (journey step 26) |
| pr2.06 | fixed: the row is dropped, and the book put canvas.r.it-takes-two-of-the-five-kinds-a-turn-can-card on a question; P20 is 0 |
| pr2.07 | fixed: the row is dropped |
| pr2.08 | fixed: the template comes as a file to screen.home-screen |
| pr2.09 | fixed: the same way |
| pr2.10 | fixed: it follows pr2.08 |
| pr2.11 | fixed: an unpublished six years after v5 |
| pr2.12 | still open as pr3.01: the book set the rule `unknown`, and the row is still there |
| pr2.13 | fixed: the reopen is by the reply card |
| pr2.14 | fixed: the same way |
| pr2.15 | fixed: the header step is dropped |
| pr2.16 | still open as pr3.02: the book set the rule `unknown`, and the row is still there |
| pr2.17 | book part fixed (the rule now says "the list still hides it"); the row's Undo words are pr3.06, not blocking |
| pr2.18 | still open as pr3.03: the book set one-at-a-time `unknown`, and the row still presses a card that never comes |
| pr2.19 | fixed: the row is dropped, and its rule waits on a question |
| pr2.20 | fixed: the summary must name §3, §5 and §8. That fix brings pr3.05 |
| pr2.21 | fixed: England and Wales is now the playbook's own position |
| pr2.22 | fixed: screen.canvas deleted-item names the new address row, and P27 is 0 |
| pr2.23 | still open as pr3.07 (not blocking) |
| pr2.24 | fixed: no call may name the canvas |
| pr2.25 | part fixed: screen.playbook-chat.reply-card is now in started_from, and the card rows name it. The other names are pr3.08 (not blocking) |
| pr2.26 | fixed: the reply must say saved and not yet published |
| pr2.27 | still open as pr3.04, now blocking: the row rests on a rule that became `unknown` |
| pr2.28 | Escape part fixed; Lena's step 3 is pr3.10 (not blocking) |
| pr2.29 | still open as pr3.09 (not blocking) |
| pr2.30 | fixed: "the canvas header after Edit with chat" |

## Open findings
| finding | what | why left open |
|---|---|---|
| pr3.01 | F-2026-11-20-423090: the closed-canvas turn row proves a rule now unknown | waits on the PM's answer to q.chat-ask-no-screen-reaches-the-chat-store-flows |
| pr3.02 | F-2026-11-20-568920: the reload row proves a rule now unknown | waits on the PM's answer to q.canvas-the-playbook-chat-cards-only-its-own-playbook |
| pr3.03 | F-2026-11-20-630110: the second-playbook row presses a card that never comes | waits on the same PM answer; the latest-version part is fixed in the next review |
| pr3.04 | F-2026-11-20-101459: the Submit with AI row's empty-draft parts rest on a rule now unknown | waits on the PM's answer to q.canvas-open-request-no-screen-reaches-it |
| pr3.05 | F-2026-11-20-745786: the issues summary row expects an accepted change to stay listed | the book does not say; a PM choice, or a looser row in the next review |
| pr3.14 | F-2026-11-20-720629: 3 controls no person can reach keep P29 at 3 | whether they leave started_from this phase is a book choice made with the PM's answers |
