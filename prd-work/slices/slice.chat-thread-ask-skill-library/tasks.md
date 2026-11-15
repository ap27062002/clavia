---
id: tasks.chat-thread-ask-skill-library
kind: tasks
slice: slice.chat-thread-ask-skill-library
change: chg.2026-11-15.new-chat-skill-library
planned_by: task-planner-clever-feynman
status: draft
skill_version: git:c887d863 files:882d9a07
---

# Tasks: slice.chat-thread-ask-skill-library

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.chat-ask | features.md row whose part holds the touched action |
| depth | full | features.md |
| rows to cover | 6 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 6 | section 4 |
| rows to build | 0 | rows to cover minus section 4 |
| proofs | 9 | <book>/proofs.md |
| build items | 0 | section 2 |
| layers | 0 | none |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 9 to 10 | weigh.py, the size sum in SKILL.md |
| first range | 10 to 11 | size-first.json |

## 2. Build items
<!-- LAYERS, KINDS AND AGENTS (start.py, from scripts/common.py). A task's layer, side, entity kind
     and agent come from one line here: <layer> (<side>): <kind> <agent>, ...
     object (backend): object ua:fde-agent, env-variable ua:fde-agent, api ua:fde-agent, connector ua:fde-agent, governance ua:fde-agent
     automation (backend): automation ua:automation-agent
     ai agent (backend): ai-agent ua:agent-builder, dataset ua:agent-builder, metric ua:agent-builder, experiment ua:agent-builder
     page (frontend): code-app ua:code-app-agent, app ua:app-agent, page ua:app-agent
     data move (move): record ua:fde-agent, automation ua:automation-agent
     test (test): test: the agent "Which agent runs a test" in SKILL.md picks
-->
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
None: nothing to build; all 6 rows this slice covers already work (section 4), built ahead of this plan. The "+" menu's Skills cascade (`cascadeWrap('skills', ...)`) is drawn only in the Projects ask box's own branch (`cp ? ... : (...Skills cascade...)`), never in New Chat's; New Chat's "/" has always been its only door in, and the Projects box keeps its own written list unchanged, as `screen.composer.skills` (fixed) and `proof.the-projects-ask-box-keeps-its-own-skill-list` both say.

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     chat-thread.ask~chat-turn.s.running  (cases.md)
     chat-thread.ask.r.slash-opens-the-skill-library  (chg.md changed)
     chat-thread.ask.r.a-picked-skill-is-loaded  (chg.md changed)
     chat-thread.ask.k.empty-input  (chg.md changed)
     chat-thread.ask.k.call-fails  (chg.md changed)
     chat-thread.ask.r.pills-are-flattened-into-the-text  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
     proof.ana-opens-the-skill-library-in-new-chat  proves: chat-thread.ask.r.slash-opens-the-skill-library
     proof.the-new-chat-skill-library-cannot-be-read  proves: chat-thread.ask.r.slash-opens-the-skill-library
     proof.the-new-chat-skill-library-has-nothing-to-show  proves: chat-thread.ask.r.slash-opens-the-skill-library
     proof.new-chat-skill-library-lists-live-and-not-capped  proves: chat-thread.ask.r.slash-opens-the-skill-library
     proof.the-projects-ask-box-keeps-its-own-skill-list  proves: chat-thread.ask.r.slash-opens-the-skill-library
     proof.ana-asks-new-chat-with-the-nda-skill  proves: chat-thread.ask.r.a-picked-skill-is-loaded
     proof.new-chat-pills-flatten-while-the-skill-rides-as-its-own-chip  proves: chat-thread.ask.r.pills-are-flattened-into-the-text
     proof.refuses-a-second-typed-message-while-a-reply-runs  proves: chat-thread.ask.r.one-typed-message-at-a-time
     proof.new-chat-composer-stays-one-row-at-two-widths  proves: chat-thread.ask.r.slash-opens-the-skill-library
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:test-skill-library-opens-and-narrows | on "/" in New Chat's box the menu lists the agent's offered skills by name, narrows as more letters go in, highlights a row on hover or arrow-key and shows its description card over the menu; Enter pulls the "/" and typed text back out and leaves one "/name" chip whose own description shows on hover | test | test: proof.ana-opens-the-skill-library-in-new-chat (screen) | chat-thread.ask.r.slash-opens-the-skill-library | proof.ana-opens-the-skill-library-in-new-chat | none | test | ua:test-author-agent | none: a screen-only read of a live menu drawn from the agent's offered skills | none |
| task:test-skill-library-cannot-be-read | when the call that reads the agent's offered skills fails, "/" opens a menu that says the skills could not be loaded and lists none, and Send still works once the "/" is deleted | test | test: proof.the-new-chat-skill-library-cannot-be-read (screen) | chat-thread.ask.r.slash-opens-the-skill-library, chat-thread.ask.k.call-fails | proof.the-new-chat-skill-library-cannot-be-read | none | test | ua:test-author-agent | none: a screen-only read, the call is intercepted in the browser | none |
| task:test-skill-library-empty | when the agent's offered-skills call answers with an empty list, "/" opens a menu that says no skill is offered and lists none, and Send still works | test | test: proof.the-new-chat-skill-library-has-nothing-to-show (screen) | chat-thread.ask.r.slash-opens-the-skill-library, chat-thread.ask.k.empty-input | proof.the-new-chat-skill-library-has-nothing-to-show | none | test | ua:test-author-agent | none: a screen-only read, the empty answer is intercepted in the browser | none |
| task:test-skill-library-lists-live-and-not-capped | the "/" menu reads live from clavia_agent's own skill attachments and is never capped: with 55 offered skills attached, scrolling the menu reaches all 55, in the same order, on repeated opens, and an intercepted answer of only 2 names is reflected exactly | test | test: proof.new-chat-skill-library-lists-live-and-not-capped (screen) | chat-thread.ask.r.slash-opens-the-skill-library | proof.new-chat-skill-library-lists-live-and-not-capped | none | test | ua:test-author-agent | paging: the test sets 55 offered skills and confirms the menu reaches all 55 through `readAgentSkills`'s own loop (`page: { limit: SKILL_PAGE, offset }`, continued until `hasMore` is false), with no fixed cap on how many it reads | none |
| task:test-projects-box-keeps-its-own-list | the Kestrel Onboarding project page's own ask box still opens its own written skill-list menu on "/" (the Skills cascade of the "+" menu, Projects box only), with none of clavia_agent's offered skills in it, while New Chat's own box still opens the agent's live skill library | test | test: proof.the-projects-ask-box-keeps-its-own-skill-list (screen) | chat-thread.ask.r.slash-opens-the-skill-library | proof.the-projects-ask-box-keeps-its-own-skill-list | none | test | ua:test-author-agent | none: a screen-only read of two boxes' own "/" menus | none |
| task:test-composer-one-row-at-two-widths | at 1280px and 1024px wide, New Chat's empty message box draws as one row, its greeting draws with nothing cut off, and the "/" menu (with its description card drawn over it) fits inside the viewport and can be scrolled to every one of 14 offered skills with none of Clavia's own 5 hidden skills showing, and the longest skill name never spills or wraps | test | test: proof.new-chat-composer-stays-one-row-at-two-widths (screen) | chat-thread.ask.r.slash-opens-the-skill-library | proof.new-chat-composer-stays-one-row-at-two-widths | none | test | ua:test-author-agent | none: a layout read at two fixed widths, no paged list | none |
| task:test-picked-skill-chip-shown-screen | a message sent with a "/legal-nda-triage" chip and no other pill shows as "/legal-nda-triage can we sign this?", with the skill drawn as a chip rather than joined into the pill-labels-and-dash line an agent or source pill would use, and a later message sent with no chip carries none | test | test: proof.ana-asks-new-chat-with-the-nda-skill (screen) | chat-thread.ask.r.a-picked-skill-is-loaded | proof.ana-asks-new-chat-with-the-nda-skill | none | test | ua:test-author-agent | none: a screen-only read of the sent message and the steps line over the first turn | none |
| task:test-picked-skill-id-rides-stored | the clavia_agent run of a turn sent with a "/legal-nda-triage" chip carries skill id legal-nda-triage, and the run of the next turn, sent with no chip, carries no skill id | test | test: proof.ana-asks-new-chat-with-the-nda-skill (stored) | chat-thread.ask.r.a-picked-skill-is-loaded | proof.ana-asks-new-chat-with-the-nda-skill | none | test | ua:automation-agent | none: a stored read of the two runs the test itself makes, not a paged list | none |
| task:test-pills-flatten-skill-rides-as-chip | pills other than a skill still flatten into one dash-joined line in the fixed order ORDER defines, in both tick orders, with no pill left on screen after send and none in the box afterwards; a skill chip set beside them would ride as its own "/name" instead of joining that line | test | test: proof.new-chat-pills-flatten-while-the-skill-rides-as-its-own-chip (screen) | chat-thread.ask.r.pills-are-flattened-into-the-text | proof.new-chat-pills-flatten-while-the-skill-rides-as-its-own-chip | none | test | ua:test-author-agent | none: two sends, no paged list | none |
| task:test-second-message-refused-while-running | a second typed message pressed while New Chat's reply is still running adds no new turn, leaves the typed words in the box, and shows a message that Clavia is still answering — the same block a skill chip rides through unsent | test | test: proof.refuses-a-second-typed-message-while-a-reply-runs (screen) | chat-thread.ask~chat-turn.s.running, chat-thread.ask.r.one-typed-message-at-a-time | proof.refuses-a-second-typed-message-while-a-reply-runs | none | test | ua:test-author-agent | none: one running reply, no paged list | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| chat-thread.ask.r.slash-opens-the-skill-library | Composer already reads clavia_agent's own skills (`useAgentSkills`/`readAgentSkills`, paging until `hasMore` is false), draws them narrowing as the person types, highlights on hover and on the up/down arrows with a description card drawn over the menu (`.tokcard`, absolutely positioned above the list in clavia.css), and `tokChoose` pulls the "/" and typed text back out and leaves one "/name" chip; the "+" menu's Skills cascade (`cascadeWrap('skills', ...)`) is drawn only in the Projects ask box's own branch of the `cp ? ... : ...` split, never in New Chat's, so New Chat's "/" has always been its only door in and nothing needs removing (S1 had already flagged the earlier "+ menu still draws it" claim as wrong-fact, today.md d.04) | fe:clavia/chat/Composer.tsx "const agentSkills = useAgentSkills(copilot?.agentId)" | Ana, a lawyer, is in a New Chat conversation with the box docked under it; she types "/" then "nda" with the arrow keys and Enter, and separately opens the Kestrel Onboarding project's own ask box and types "/" there | task:test-skill-library-opens-and-narrows |
| chat-thread.ask~chat-turn.s.running | the box already refuses to send while a reply is running and leaves the typed words (and any skill chip) in the box, unchanged by this slice; this is the same code path `review-cases.md` (row r1.01) already read line by line | fe:clavia/chat/CopilotDock.tsx "if (isGenerating) return false" | Ana has just sent a message in New Chat, the reply is 3 seconds into its run, and she types a second message with a skill chip still set and presses Send | task:test-second-message-refused-while-running |
| chat-thread.ask.r.a-picked-skill-is-loaded | Composer.submit already sends the picked skill's id apart from the words (`extra.skillIds`), keeps the "/name" chip's label leading the sent words, and CopilotDock already passes `skillIds` through to the platform's `sendMessage` (`fe:clavia/chat/CopilotDock.tsx "...(extra?.skillIds?.length ? { skillIds: extra.skillIds } : {}),"`); a message sent with no chip carries no `skillIds` | fe:clavia/chat/Composer.tsx "...(skillIds.length ? { skillIds } : {})," | Ana has a "/legal-nda-triage" chip in the box with no other pill, types "can we sign this?" and presses Send; she then sends "and the term?" with no chip | task:test-picked-skill-chip-shown-screen |
| chat-thread.ask.k.empty-input | Composer already draws "No skills are offered here." when the agent's skill read answers with an empty list, and `canSend` never depends on that line, so Send still works | fe:clavia/chat/Composer.tsx "'No skills are offered here.'" | Ana types "/" in New Chat's empty box while clavia_agent's skill attachments answer an empty list | task:test-skill-library-empty |
| chat-thread.ask.k.call-fails | Composer already draws "Skills could not be loaded. You can still send your message." when the skill read errors, and `canSend` is unaffected | fe:clavia/chat/Composer.tsx "'Skills could not be loaded. You can still send your message.'" | Ana types "/" in New Chat's empty box while the call that reads clavia_agent's offered skills fails | task:test-skill-library-cannot-be-read |
| chat-thread.ask.r.pills-are-flattened-into-the-text | Composer.submit already keeps a skill chip out of the dash-joined pill line (`sorted.filter((p) => !p.skillId)`) and instead leads the sent words with the chip's own label, so a skill never joins the flattened line the way an agent or source pill does | fe:clavia/chat/Composer.tsx "const words = [...skillChips.map((p) => p.label), t].filter(Boolean).join(' ')" | Ana sets an agent pill and ticks a source, types words and presses Send; separately, Ana sends with a skill chip set | task:test-pills-flatten-skill-rides-as-chip |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
| limit | where | reads | handled by |
|---|---|---|---|
| 50 | fe:clavia/clavia.css:891 | unknown | left out: not a read limit — a CSS `position: absolute` offset in a dropdown's stylesheet rule, not a cap on a data read |
| 100 | fe:clavia/clavia.css:976 | unknown | left out: not a read limit — a CSS `position: absolute` offset in a dropdown's stylesheet rule, not a cap on a data read |
| 50 | fe:clavia/clavia.css:1819 | unknown | left out: not a read limit — a CSS `position: absolute` offset in a stylesheet rule, not a cap on a data read |
| 50 | fe:clavia/clavia.css:1859 | unknown | left out: not a read limit — a CSS `position: absolute` offset in a stylesheet rule, not a cap on a data read |
| 100 | fe:clavia/clavia.css:1941 | unknown | left out: not a read limit — a CSS `position: absolute` offset in a stylesheet rule (`.pbv-bar-sub`), not a cap on a data read |
| 50 | fe:clavia/clavia.css:2129 | unknown | left out: not a read limit — a CSS `position: absolute` offset in a stylesheet rule, not a cap on a data read |
| 50 | fe:clavia/clavia.css:2645 | unknown | left out: not a read limit — a CSS `position: absolute` offset in a stylesheet rule, not a cap on a data read |
| 50 | fe:clavia/clavia.css:3987 | unknown | left out: not a read limit — a CSS `position: absolute` offset in a stylesheet rule (`.rqp-dc.is-drop-on::after`), not a cap on a data read |
| 50 | fe:clavia/clavia.css:5094 | unknown | left out: not a read limit — a CSS `position: absolute` offset in a stylesheet rule (`.mx-cmp-col.is-old::after`), not a cap on a data read |
| 50 | fe:clavia/clavia.css:5360 | unknown | left out: not a read limit — a CSS `position: absolute` offset in a stylesheet rule (`.lb-quill-slot .cq.cq-s-work`), not a cap on a data read |
| 50 | fe:clavia/clavia.css:6223 | unknown | left out: not a read limit — a CSS `position: absolute` offset in a stylesheet rule, not a cap on a data read |
| 50 | fe:clavia/clavia.css:6273 | unknown | left out: not a read limit — a CSS `position: absolute` offset in a stylesheet rule (`.hx-more`), not a cap on a data read |
| 50 | fe:data/composerPlatform.ts:78 | unknown | left out: out of slice — this is `useAgentStandardTools`' own one-page read of `e_action_ai_agent` for the agent's standard-tool toggles, a different lookup this slice's touched action does not call; the skill-library read this slice touches (`readAgentSkills`) pages with its own `SKILL_PAGE` constant in a loop until the platform says `hasMore` is false (handled by task:test-skill-library-lists-live-and-not-capped), so no fixed cap sits on the skill read itself |

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
range changed: 10 to 11 → 9 to 10 — the build row (chat-thread.ask.r.slash-opens-the-skill-library) was traced to a wrong book claim, since fixed: the "+" menu's Skills cascade is drawn only in the Projects ask box's own branch of `Composer.tsx`'s `cp ? ... : ...` split, never in New Chat's, so there was never anything to remove from New Chat's "+" menu. The row moved from section 2/3 (build) to section 4 (no build), leaving 0 build items, 0 layers and 0 build tasks.
