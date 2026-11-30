---
id: proof-review.feature-chat-composer.round-1
kind: proof-review
slice: feat.chat-composer
reviewed_by: proof-reviewer-lb1562-fresh
round: 1
status: done
---

# Proof review: feat.chat-composer, round 1

Scope: `feature_proofs.py list prd --feature feat.chat-composer` names 25 rules (main and edge open, 0 targets, 5 journey
steps). The feature has 40 rows in prd/proofs.md: 28 draft and 12 agreed, 5 of them stale under P24 because the rule
sentence of chat-thread.improve-an-ask.r.a-rewrite-is-five-parts-as-prose (and of improve-prompt-is-never-dead) changed
on 2026-11-30. `check` before the review: P20 to P30 at 0 but P24 5. Rules judged by their sentences today, and by the
agreed decisions that still stand: dec.2026-11-29.a-docked-menu-sits-just-above-its-line (a docked menu's foot sits just
above its line), dec.2026-11-29.improve-prompt-while-dictating-shakes-and-says-to-finish (a press during an upload
rewrites; Send waits for the upload as today). dec.2026-11-29.a-rewrite-keeps-the-persons-own-ask is read as no longer
in the rule: its rule_text sentence is gone from the five-parts rule, its may_change_if ("a real model rewrites
prompts") has come true with pm:answers.md "whatever we receive from the backend, just fill in that prompt as it is",
and its chip clause is ended by dec.2026-11-30.a-rewrite-lands-as-it-is-returned. So rows that hold the rewrite to the
person's exact words, list lines or a kind's set steps ask more than the rule says.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 40 |
| proofs with a wrong build tried | 40 |
| rules and journey steps checked against their row | 30 |
| findings, blocking | 8 |
| findings, not blocking | 1 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.composer-the-bar-keeps-its-order-and-nothing-moves-while-typing | the docked line re-lays out while the box grows and Add context jumps a few px each new line | Q is 303 characters at 1280 px, so the box grows to 3 lines or more in all three boxes while bounding boxes are read every 25 ms | yes: the docked reading names Send, Add files, Improve Prompt and Prompts but not Add context | fix |
| proof.composer-the-bar-docks-once-the-conversation-starts | the four controls dock above the box, or Save as prompt stays on the docked bar | a real send of a 70-character question starts the conversation, and the same words are typed again in the docked box so Save as prompt would qualify on length | no: below-the-box, order and no-Save-as-prompt parts catch both | pass |
| proof.composer-every-origin-lands-as-one-chip-and-backspace-takes-the-last | Backspace at the start removes the pill (first thing in the words) or the first chip | the pill sits at the very start of the words and L1 is uploaded after the pill, so last-added chip and pill differ; selection Backspace and two empty-box presses follow | no: each Backspace names exactly which chip goes and that the pill stays | pass |
| proof.composer-a-group-heading-takes-its-whole-group-and-shows-a-dash | the search matches the name only, so counterparty and type searches miss D | D is chosen so its name holds neither C's name nor its type's words, and the row is blocked without such a D | no: the counterparty and type searches must hold D | pass |
| proof.composer-menus-open-downward-and-pin-and-scroll-in-a-short-window | the undocked menu flips upward when room is short | the short height is set so the room below Add is smaller than the menu's measured height, on the undocked new chat, then on the docked line | no: top at or below Add's bottom, inside the window, scrolling inside | pass |
| proof.composer-every-list-takes-the-arrows-enter-and-escape-with-no-hints | arrows move focus but the list never scrolls the focused row into view | 480 px tall window, but nothing makes the Repository list or the library longer than its visible part | yes: if every list fits, "wholly inside the visible part" holds with no scrolling at all | fix |
| proof.composer-lists-narrow-by-tabs-all-first-and-counts-sit-right-with-no-badges | All in the Add context window lists every playbook | four playbooks a minute apart on a tenant nobody else writes to, so All's three and the tab's four differ | no: exactly three with Tabs 4 first, four on the tab | pass |
| proof.composer-reduced-motion-turns-off-every-animation | the crossfade keeps a 600 ms opacity transition under reduced motion | prefers-reduced-motion is emulated, and readings every 25 ms from each press read animation and transition durations and getAnimations() | no: any non-zero duration or running animation fails | pass |
| proof.improve-prompt-is-never-greyed-shakes-and-says-why-and-undoes | the box is not read-only during the run, or Cmd+Z restores the rewrite | the x is typed during a reading that shows the working state and progress line; Cmd+Z right after the second Cmd+J | no: the x must never land and Cmd+Z must give back the typed line | pass |
| proof.improve-a-rough-line-becomes-five-parts-as-prose | the rewrite puts Context: and Task: headers on the five parts | a 63-character rough line is typed and improved once | no on headers; but a right build that phrases the legal task in its own words fails, since the row asks for her exact words | fix |
| proof.write-with-ai-builds-the-same-five-parts-as-prose | Write with AI hands back the description with small edits | the description names an NDA term clause, a junior lawyer and a short table, so each part has a word to look for | no: five parts in order and "description handed back" fails it | pass |
| proof.improve-an-edited-rewrite-is-already-improved-and-a-hand-written-long-ask-is-not | already-improved is a flag in page memory, so pasted-back text is wrapped again | a reload and New Chat clear page state before the pasted rewrite is improved | no on the flag; but the long ask must keep each of its three lines on its own line, which the rule no longer asks | fix |
| proof.improve-keeps-the-persons-own-ask-the-picked-web-source-and-every-chip | a rewrite with headers, or one that drops the file chip | Web search and an uploaded file are on the box before the press; @nobody<tag> is typed but never picked | yes for headers: the row never checks the five parts; and a right build fails on her exact sentence, the web wording and keeping @nobody as words | fix |
| proof.improve-keeps-a-long-review-asks-list-and-its-kinds-steps | past a length the rewrite folds into one generic line | the ask is over 600 characters, counted by the test | no on the fold; but the row asks for playbook, quote and risk steps and list lines that no rule sentence names | fix |
| proof.improve-while-dictating-shakes-and-during-an-upload-rewrites | Improve Prompt is disabled while an upload runs | a 4 MB upload slowed to at least 5 s, and the press lands while the chip still uploads | no: disabled attribute read every 50 ms, rewrite must land before the upload ends | pass |
| proof.tag-at-the-cursor-lists-no-people-no-web-and-leaves-agents-out | the @ menu lists the two newest playbooks on the tenant, Delta included | Delta is Tom's, unpublished and changed last, and Echo is published to Grace but older; a tag2 search proves Echo is reachable | no: exactly Alpha then Charlie, Delta nowhere | pass |
| proof.library-a-pinned-prompt-fills-the-box-and-selects-its-first-placeholder | the pin is kept only in the browser | a fresh browser profile reads the library after the pin | no: H must still sit above the divider there | pass |
| proof.library-editing-a-house-prompt-saves-the-persons-own-copy-in-its-place | the edit writes over the house prompt for everyone | Kai is new and edits H2; Grace, who never edited it, reloads and reads | no: Grace must still see T2 | pass |
| proof.library-a-restricted-prompt-is-set-in-one-window-and-shared-to-use-only | Only me clears the Restricted list | Tom is added, then Only me, then a save and reload before Restricted is picked again | no: Tom must still be listed | pass |
| proof.library-a-juniors-shared-copy-replaces-the-house-prompt-and-the-last-share-wins | the first share made wins, not the last share | Gus makes her copy first but shares last; Rae reads after each share | no: Rae must see Gus's text after her later share | pass |
| proof.library-a-reply-to-a-shared-prompt-names-what-the-reader-could-not-open | the reply silently answers from what Tom may read and says nothing of the private playbook | Private NDA is unpublished and unshared, and the test sees Tom cannot list it | no: the reply must name it and the access reason | pass |
| proof.library-the-delete-card-focuses-cancel-and-no-key-confirms-it | Return on the focused Delete prompt button deletes | Tab moves focus onto the delete button before Return and Space | no: both must leave the card open | pass |
| proof.library-the-save-offer-waits-for-the-send-and-takes-the-first-long-new-message-once | the offer counts characters only, or waits for the reply | 21 chars/4 words, 26 chars/3 words, a library body, then 22 chars/4 words; readings every 100 ms while the reply draws | no: each boundary message and the timing are read | pass |
| proof.journey-grace-keeps-the-acme-question-as-a-prompt-she-shares | a name made up from the first sentence on a blank-Name Cmd+Return | Cmd+Return is pressed with the Name blank and the library is read | no on the name; but the row lists editing-a-house-prompt in proves and never edits a house prompt | fix |
| proof.journey-grace-reuses-her-pinned-prompt-in-a-later-session | the library shows the firm's prompt in place of her pinned copy | Gwen edits and pins her copy, signs out, and reads on a fresh profile | no: the click must fill T6 with ' Journey <tag>.' | pass |
| proof.composer-a-running-reply-keeps-drawing-while-the-box-is-used | a rewrite or a chip pick restarts the stream | a 600-word reply is asked for, and the row runs again unless the rewrite lands before it ends | no: text read every 100 ms must only grow | pass |
| proof.composer-long-names-and-many-chips-and-prompts-stay-inside-at-two-widths | at 390 px Add context is pushed out of the window | 12 files of 200-character names and 13 prompts, read at 1280 px and 390 px | yes: the whole-controls part leaves Add context out | fix |
| proof.tag-a-picked-item-is-a-pill-in-the-words-and-a-file-a-chip-above | the tag lands as a chip above the box | a playbook picked mid-sentence, then a file uploaded | no: chip row must be empty after the pick | pass |
| proof.add-context-opens-the-window-with-five-tabs-and-three-of-each-on-all | Add context writes an @ and opens the @ menu | the box's words are read right after the press | no: no @ in the words and a window titled Add context | pass |
| proof.add-context-search-stays-in-the-open-tab-and-the-confirm-counts | the search on Playbooks also shows templates | a template sharing the tag in its name is made | no: the Playbooks search must not show Find T | pass |
| proof.improve-a-rewrite-lands-as-returned-and-files-stay | Drop is put back as a pill, or Other becomes a pill | the test supplies the returned words, naming Keep as the person had it, Renamed with a new label, and Other never tagged | no on the behaviour; the setup's "answers the call in place of the server" sits badly beside k.call-fails | pass |
| proof.save-as-prompt-shows-at-twenty-characters-and-opens-new-prompt | the count is taken before trimming | 'Check <tag> 123456' is 19, a trailing space makes 20 raw and 19 trimmed, '7' makes 20 | no: the 20-raw case must not show it | pass |
| proof.a-prompt-needs-a-name-and-write-with-ai-leaves-it-empty | three spaces count as a name | Name holds three spaces and Create is pressed | no: nothing may be saved | pass |
| proof.the-prompt-window-turns-over-and-escape-steps-back | the share screens stack a second window | windows are counted at every step | no: one window at every step | pass |
| proof.each-prompt-change-says-so-in-a-toast | Edit with AI shows Prompt written | each of six steps reads its own toast in turn | no: the words differ | pass |
| proof.tag-another-box-lists-the-threads-people-first | the people list shows in New Chat too | both boxes are read; the row is blocked while no agentless box exists | no: New Chat must list no person | pass |
| proof.tag-backspace-takes-a-whole-pill-in-one-press | Backspace after the pill's trailing space takes only the space | the pick is followed by exactly one space and the cursor after it | no: the pill and the space must go together | pass |
| proof.add-context-escape-clears-the-search-then-closes | the first Escape closes the window | search holds words before the first Escape | no: the window must stay open with an empty search | pass |
| proof.add-context-every-kind-is-listed-newest-first-on-every-tab | playbooks are listed by creation, not last change | Pb1 is made first but changed last | no: Pb1 must lead | pass |
| proof.composer-backspace-in-an-empty-box-takes-off-the-newest-chip | Backspace takes the first chip | two chips added in order, then Backspace in an empty box | no: Second must go first | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.composer-the-bar-keeps-its-order-and-nothing-moves-while-typing | wrong-build-passes | the docked line is read without Add context, which dec.2026-11-29.tag-moves-to-the-docked-line-with-add and the rule put on that line | read Add context (screen.composer.tag) on the docked line every 25 ms too, and expect it to keep its place | yes |
| pr1.02 | proof.composer-every-list-takes-the-arrows-enter-and-escape-with-no-hints | wrong-build-passes | nothing makes a list longer than its visible part, so a build that never scrolls the focused row into view passes | block the row unless at 480 px the Repository list and the library each have scrollHeight above clientHeight | yes |
| pr1.03 | proof.improve-a-rough-line-becomes-five-parts-as-prose | wrong-answer | asks for her exact words as the legal task; the rule today asks only for the five parts as prose, and the rewrite comes from the backend as it is | expect the legal task as a check of that MSA for what is bad about termination, not her exact words | yes |
| pr1.04 | proof.improve-keeps-the-persons-own-ask-the-picked-web-source-and-every-chip | wrong-answer | checks her exact sentence, web wording and @nobody kept as words, none of which a rule says; and it never checks the five parts it claims to prove | expect five parts as prose in order, non-competes and California kept, the file chip kept (add a-rewrite-lands-as-it-is-returned to proves), and no pill or chip for @nobody | yes |
| pr1.05 | proof.improve-an-edited-rewrite-is-already-improved-and-a-hand-written-long-ask-is-not | wrong-answer | asks the long ask's three points to stay as numbered lines in order, each on its own line, which no rule sentence says | expect the new text to still name the three points | yes |
| pr1.06 | proof.improve-keeps-a-long-review-asks-list-and-its-kinds-steps | wrong-answer | asks for playbook, quote and risk steps and the list lines; the rule says only five parts as prose | expect five parts as prose in order and the three points still named, whatever the length | yes |
| pr1.07 | proof.journey-grace-keeps-the-acme-question-as-a-prompt-she-shares | weak-expected | proves names editing-a-house-prompt-makes-the-persons-own-copy, but no step edits a house prompt, so a build that breaks it passes this row | drop that rule from proves; proof.library-editing-a-house-prompt-saves-the-persons-own-copy-in-its-place proves it | yes |
| pr1.08 | proof.composer-long-names-and-many-chips-and-prompts-stay-inside-at-two-widths | wrong-build-passes | the whole-controls part leaves out Add context, so a 390 px build that pushes it out passes | add Add context to the controls read whole at both widths | yes |
| pr1.09 | proof.improve-a-rewrite-lands-as-returned-and-files-stay | weak-expected | the setup says the test answers the call in place of the server, while improve-an-ask's k.call-fails says nothing is called | say the test replaces the rewrite Improve Prompt brings back, citing pm:answers.md | no |
