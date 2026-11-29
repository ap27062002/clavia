---
id: tasks.chat-thread-attach-context
kind: tasks
slice: slice.chat-thread-attach-context
change: chg.2026-11-29.chat-thread-attach-context
planned_by: planner-attach
status: draft
skill_version: git:37cdd11a5 files:882d9a07
---

# Tasks: slice.chat-thread-attach-context

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.chat-composer | features.md row whose part holds the touched action |
| depth | full | features.md |
| rows to cover | 30 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 6 | section 4 |
| rows to build | 24 | rows to cover minus section 4 |
| proofs | 11 | <book>/proofs.md |
| build items | 1 | section 2 |
| layers | 1 | page |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 19 to 36 | weigh.py, the size sum in SKILL.md |
| first range | 19 to 34 | size-first.json |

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
| code-app: Clavia app | page | the composer, its Add menu, its pickers and its attachment upload are all in the one React app; done on lb-1434: the bar order, docking, Dictate off, the Add menu with disk, Repository and SharePoint, the Repository picker; still to change: Tag on the docked line, Backspace across files, the type list, the fetch after the box goes, and every row that waits on a person | fe:clavia/chat/Composer.tsx "const DICTATION = false" | fe |

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     chat-thread.attach-context~chat-turn.s.running  (cases.md)
     chat-thread.attach-context.k.who-may-the-bar  (cases.md)
     chat-thread.attach-context.k.upload-on-pick  (cases.md)
     chat-thread.attach-context.k.attachment-readers  (cases.md)
     chat-thread.attach-context.k.repository-copy-readers  (cases.md)
     chat-thread.attach-context.k.repository-row-for-non-legal  (cases.md)
     chat-thread.attach-context.k.cloud-pickers  (cases.md)
     chat-thread.attach-context.k.size-ceiling  (cases.md)
     chat-thread.attach-context.k.repository-read-cap  (cases.md)
     chat-thread.attach-context.k.any-type  (cases.md)
     chat-thread.attach-context.k.picker-read-fails  (cases.md)
     chat-thread.attach-context.k.fetch-after-box-gone  (cases.md)
     chat-thread.attach-context.k.which-chip-is-last  (cases.md)
     chat-thread.attach-context.k.tag-in-the-docked-bar  (cases.md)
     chat-thread.attach-context.k.docked-menu-placement  (cases.md)
     chat-thread.attach-context.k.which-boxes  (cases.md)
     chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves  (chg.md changed)
     chat-thread.attach-context.r.every-attachment-is-the-same-chip  (chg.md changed)
     chat-thread.attach-context.r.a-group-heading-takes-the-whole-group  (chg.md changed)
     chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard  (chg.md changed)
     chat-thread.attach-context.k.outside  (chg.md changed)
     chat-thread.attach-context.k.outside-value  (chg.md changed)
     chat-thread.attach-context.k.deleted-link  (chg.md changed)
     chat-thread.attach-context.k.read-cap  (chg.md changed)
     chat-thread.attach-context.k.wrong-file  (chg.md changed)
     chat-thread.attach-context.k.same-time  (chg.md changed)
     chat-thread.attach-context.k.copy  (chg.md changed)
     chat-thread.attach-context.k.who-may  (chg.md changed)
     chat-thread.attach-context.k.time  (chg.md changed)
     chat-thread.attach-context.k.empty-input  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
     proof.repository-only-legal-roles-and-where-it-sits  proves: legal-repository-document.r.only-legal-roles-use-the-repository, legal-repository-document.r.where-the-repository-sits, legal-repository-document.r.every-call-is-checked-at-the-server
     proof.composer-the-bar-keeps-its-order-and-nothing-moves-while-typing  proves: chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves
     proof.composer-the-bar-docks-once-the-conversation-starts  proves: chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves
     proof.composer-every-origin-lands-as-one-chip-and-backspace-takes-the-last  proves: chat-thread.attach-context.r.every-attachment-is-the-same-chip
     proof.composer-a-group-heading-takes-its-whole-group-and-shows-a-dash  proves: chat-thread.attach-context.r.a-group-heading-takes-the-whole-group
     proof.composer-menus-open-downward-and-pin-and-scroll-in-a-short-window  proves: chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard
     proof.composer-every-list-takes-the-arrows-enter-and-escape-with-no-hints  proves: chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard
     proof.composer-lists-narrow-by-tabs-all-first-and-counts-sit-right-with-no-badges  proves: chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard
     proof.composer-reduced-motion-turns-off-every-animation  proves: chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard
     proof.composer-a-running-reply-keeps-drawing-while-the-box-is-used  proves: chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why, chat-thread.attach-context~chat-turn.s.running, chat-thread.tag-in-an-ask~chat-turn.s.running, chat-thread.improve-an-ask~chat-turn.s.running
     proof.composer-long-names-and-many-chips-and-prompts-stay-inside-at-two-widths  proves: chat-thread.attach-context.r.every-attachment-is-the-same-chip, chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:bar-controls-follow-who-may | open, not built: in clavia/chat/Composer.tsx, Add, Tag and Improve Prompt are drawn in a box only for the people the PM answer names (today every box draws them, Submit with AI included); callers: <Composer in app/src/clavia: AssistantScreen.tsx, ThreadScreen.tsx, CopilotDock.tsx, ProjectPage.tsx, PlaybookCreateScreen.tsx | frontend | code-app: Clavia app | chat-thread.attach-context.k.who-may-the-bar, chat-thread.attach-context.k.who-may, chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | proof.composer-the-bar-keeps-its-order-and-nothing-moves-while-typing | none | page | ua:code-app-agent | none: one check of the signed-in person's side role, reads no list | q.chat-composer-who-may-use-the-bar-controls |
| task:upload-on-pick-follows-the-answer | open, not built: in clavia/chat/useComposerAttachments.ts, a picked file goes up at the time the PM answer names (today at the pick, kept by the workspace whether or not the message is sent), and a running reply is still untouched while it does; callers: useComposerAttachments in app/src: Composer.tsx only | frontend | code-app: Clavia app | chat-thread.attach-context.k.upload-on-pick, chat-thread.attach-context.k.outside-value, chat-thread.attach-context~chat-turn.s.running | proof.composer-a-running-reply-keeps-drawing-while-the-box-is-used | none | page | ua:code-app-agent | none: one upload per picked file, no list is read | q.chat-thread-attach-context-upload-on-pick |
| task:attachment-readers-follow-the-answer | open, not built: in data/composerAttachments.ts, an attached file and a Repository copy are readable only by the people the PM answers name, not under the ALL_USERS scope every attachment uses today; callers: composerAttachments imports in app/src: Composer.tsx, useComposerAttachments.ts, SharePointPicker.tsx, ThreadScreen.tsx, AssistantScreen.tsx, CopilotDock.tsx, MediaViewer.tsx, PlaybookCreateScreen.tsx, PlaybookAgentThread.tsx | frontend | code-app: Clavia app | chat-thread.attach-context.k.attachment-readers, chat-thread.attach-context.k.repository-copy-readers, legal-repository-document.r.every-call-is-checked-at-the-server | proof.repository-only-legal-roles-and-where-it-sits | none | page | ua:code-app-agent | none: a scope on each upload, no list is read | q.chat-thread-attach-context-attachment-readers, q.chat-thread-attach-context-repository-copy-readers |
| task:repository-row-only-for-legal | open, not built: in clavia/chat/Composer.tsx, the Add from Repository row is drawn only for the people the PM answer names (today every box draws it, Submit with AI included); callers: <Composer in app/src/clavia: AssistantScreen.tsx, ThreadScreen.tsx, CopilotDock.tsx, ProjectPage.tsx, PlaybookCreateScreen.tsx | frontend | code-app: Clavia app | chat-thread.attach-context.k.repository-row-for-non-legal, legal-repository-document.r.only-legal-roles-use-the-repository | proof.repository-only-legal-roles-and-where-it-sits | none | page | ua:code-app-agent | none: one check of the signed-in person's side role | q.chat-thread-attach-context-repository-row-for-non-legal |
| task:cloud-picker-rows | open, not built: in a new clavia/chat/CloudFilePicker.tsx, the Add menu offers the Google Drive, OneDrive and Dropbox rows the PM answer names, each landing as the same chip, and SharePoint stays the real picker done on lb-1434 or becomes what the answer says; searched: CloudPicker, GoogleDrive, OneDrive, Dropbox in app/src/clavia, none found, SharePointPicker.tsx is the one to copy; callers: <Composer in app/src/clavia: AssistantScreen.tsx, ThreadScreen.tsx, CopilotDock.tsx, ProjectPage.tsx, PlaybookCreateScreen.tsx | frontend | code-app: Clavia app | chat-thread.attach-context.k.cloud-pickers, chat-thread.attach-context.k.outside, chat-thread.attach-context.r.every-attachment-is-the-same-chip | proof.composer-every-origin-lands-as-one-chip-and-backspace-takes-the-last | none | page | ua:code-app-agent | a written-out list has no read; a real read pages the service the way SharePointPicker.tsx does | q.chat-thread-attach-context-cloud-pickers |
| task:repository-read-cap-follows-the-figure | open, not built: in clavia/chat/repositoryPickerModel.ts, the picker reads up to the figure engineering gives, so a group heading ticks the whole group and its count is whole; callers: repositoryPickerModel in app/src: RepositoryPicker.tsx only | frontend | code-app: Clavia app | chat-thread.attach-context.k.repository-read-cap, chat-thread.attach-context.k.read-cap, chat-thread.attach-context.r.a-group-heading-takes-the-whole-group | proof.composer-a-group-heading-takes-its-whole-group-and-shows-a-dash | none | page | ua:code-app-agent | READ_CAP 200 rows read 25 a page today; replaced by the figure q.chat-composer-load-in-numbers gives, or a server count per group | q.chat-composer-load-in-numbers |
| task:size-ceiling-follows-the-figure | open, not built: in clavia/chat/useComposerAttachments.ts, the uploader refuses a file over the ceiling engineering gives, in place of the 50 MB, 7 MB and 30 files the build chose; callers: useComposerAttachments in app/src: Composer.tsx only | frontend | code-app: Clavia app | chat-thread.attach-context.k.size-ceiling, chat-thread.attach-context.r.every-attachment-is-the-same-chip | proof.composer-every-origin-lands-as-one-chip-and-backspace-takes-the-last | none | page | ua:code-app-agent | MAX_FILE_MB 50, MAX_IMAGE_MB 7 and MAX_FILES 30 today; replaced by the figures q.chat-composer-load-in-numbers gives | q.chat-composer-load-in-numbers |
| task:projects-box-add-follows-the-answer | open, not built: in clavia/projects/ProjectPage.tsx, the Projects ask box draws the Add the PM answer names (today the old no-agent menu, whose Upload file attaches nothing); New Chat, a conversation and Build with AI are done on lb-1434: Composer.tsx; callers: <Composer in app/src/clavia: AssistantScreen.tsx, ThreadScreen.tsx, CopilotDock.tsx, ProjectPage.tsx, PlaybookCreateScreen.tsx | frontend | code-app: Clavia app | chat-thread.attach-context.k.which-boxes, chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | proof.composer-the-bar-keeps-its-order-and-nothing-moves-while-typing | none | page | ua:code-app-agent | none: one box on one page, reads no list | q.chat-thread-attach-context-projects-box |
| task:upload-takes-any-type | done on lb-1434 (57081c312): in data/composerAttachments.ts, the 35-type list goes, so a file of any type is taken under the size ceiling and a Repository document is never turned away after it was fetched, as dec.2026-11-28.an-upload-takes-any-type-under-a-size-ceiling says; the file input in the composer and the uploader drop their type filter with it; callers: composerAttachments imports in app/src: Composer.tsx, useComposerAttachments.ts, SharePointPicker.tsx, ThreadScreen.tsx, AssistantScreen.tsx, CopilotDock.tsx, MediaViewer.tsx, PlaybookCreateScreen.tsx, PlaybookAgentThread.tsx | frontend | code-app: Clavia app | chat-thread.attach-context.k.any-type, chat-thread.attach-context.k.wrong-file, chat-thread.attach-context.r.every-attachment-is-the-same-chip | proof.composer-every-origin-lands-as-one-chip-and-backspace-takes-the-last | none | page | ua:code-app-agent | none: a check on each picked file, reads no list | none |
| task:backspace-and-fetch-after-box-gone | done on lb-1434 (57081c312): in clavia/chat/Composer.tsx, Backspace at the start takes off the chip added last whatever its kind, a pill or a file (today only pills), as dec.2026-11-29.backspace-takes-off-the-chip-added-last says; and a Repository add still being fetched when its box goes away stops and uploads nothing; searched: AbortController, unmounted in app/src/clavia/chat, none in the composer; callers: <Composer in app/src/clavia: AssistantScreen.tsx, ThreadScreen.tsx, CopilotDock.tsx, ProjectPage.tsx, PlaybookCreateScreen.tsx | frontend | code-app: Clavia app | chat-thread.attach-context.k.which-chip-is-last, chat-thread.attach-context.k.fetch-after-box-gone, chat-thread.attach-context.r.every-attachment-is-the-same-chip | proof.composer-every-origin-lands-as-one-chip-and-backspace-takes-the-last | none | page | ua:code-app-agent | none: one fetch per ticked document, already in parallel, reads no list | none |
| task:tag-on-the-docked-line | done on lb-1434 (57081c312): in clavia/chat/composer-plus.css, Tag is drawn on the docked line with Add, Improve Prompt and Prompts in place of being hidden, as dec.2026-11-29.tag-moves-to-the-docked-line-with-add says; the rest of the docked bar is done on lb-1434: clavia/chat/composer-plus.css; callers: composer-plus.css in app/src: Composer.tsx, RepositoryPicker.tsx | frontend | code-app: Clavia app | chat-thread.attach-context.k.tag-in-the-docked-bar, chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | proof.composer-the-bar-docks-once-the-conversation-starts | none | page | ua:code-app-agent | none: a layout rule, reads no data | none |
| task:docked-menu-sits-above-docked-line | done on lb-1434 (57081c312): in clavia/chat/Composer.tsx, placeDown reads the docked line, so a menu opened from it sits with its foot just above that line, over the box, and scrolls inside itself when taller than the room, as dec.2026-11-29.a-docked-menu-sits-just-above-its-line says (today it clamps to the window foot and never reads the line); menus in an undocked box still open downward and pin; callers: placeDown in app/src/clavia/chat: Composer.tsx only, used by the Add menu and its pickers | frontend | code-app: Clavia app | chat-thread.attach-context.k.docked-menu-placement, chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard | proof.composer-menus-open-downward-and-pin-and-scroll-in-a-short-window | none | page | ua:code-app-agent | none: a position from the anchor and the window, reads no data | none |
| task:test-bar-keeps-its-order | a screen test proves the bar reads Add, Tag, Improve Prompt, a gap and Send with a tooltip each, and that no control moves while a long question is typed | test | test: the bar keeps its order while typing | chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | proof.composer-the-bar-keeps-its-order-and-nothing-moves-while-typing | task:bar-controls-follow-who-may, task:projects-box-add-follows-the-answer, task:tag-on-the-docked-line | test | ua:test-author-agent | none: one box, one typed question | none |
| task:test-bar-docks | a screen test proves that once the conversation shows, the box holds only the text and Send, Add, Tag, Improve Prompt and Prompts sit on one line below it, and no Dictate is drawn | test | test: the bar docks after the send | chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves, chat-thread.attach-context.k.tag-in-the-docked-bar | proof.composer-the-bar-docks-once-the-conversation-starts | task:tag-on-the-docked-line, task:bar-controls-follow-who-may, task:projects-box-add-follows-the-answer | test | ua:test-author-agent | none: one conversation | none |
| task:test-every-origin-lands-as-one-chip | a screen test proves a disk file, a Repository document and the cloud files land as chips of one shape naming no origin, one toast counts the three that arrive together, and Backspace takes off the chip added last; it re-checks the deleted-link and same-time rows | test | test: every origin lands as one chip | chat-thread.attach-context.r.every-attachment-is-the-same-chip, chat-thread.attach-context.k.which-chip-is-last, chat-thread.attach-context.k.any-type, chat-thread.attach-context.k.wrong-file, chat-thread.attach-context.k.deleted-link, chat-thread.attach-context.k.same-time | proof.composer-every-origin-lands-as-one-chip-and-backspace-takes-the-last | task:cloud-picker-rows, task:size-ceiling-follows-the-figure, task:upload-takes-any-type, task:backspace-and-fetch-after-box-gone | test | ua:test-author-agent | none: a handful of files picked by hand | none |
| task:test-group-heading-takes-whole-group | a screen test proves a group heading ticks its whole group, a part-ticked group shows a dash, the confirm is dead with nothing ticked and names the count, searches show a flat list, and no match has its own words; it re-checks the read-fails and empty rows | test | test: a group heading takes its whole group | chat-thread.attach-context.r.a-group-heading-takes-the-whole-group, chat-thread.attach-context.k.picker-read-fails, chat-thread.attach-context.k.empty-input, chat-thread.attach-context.k.fetch-after-box-gone | proof.composer-a-group-heading-takes-its-whole-group-and-shows-a-dash | task:repository-read-cap-follows-the-figure, task:backspace-and-fetch-after-box-gone | test | ua:test-author-agent | none: one group of the Repository as it is | none |
| task:test-menus-open-downward-and-pin | a screen test proves the Add menu opens downward with room, pins and scrolls inside itself in a short window, and from the docked line sits just above that line | test | test: menus open downward and pin | chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard, chat-thread.attach-context.k.docked-menu-placement | proof.composer-menus-open-downward-and-pin-and-scroll-in-a-short-window | task:docked-menu-sits-above-docked-line | test | ua:test-author-agent | none: one menu, two window heights | none |
| task:test-every-list-takes-the-keyboard | a screen test proves the arrows move the focus and keep it in view, Enter selects, Escape steps back before it closes, and no key hint is drawn | test | test: every list takes the keyboard | chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard | proof.composer-every-list-takes-the-arrows-enter-and-escape-with-no-hints | task:docked-menu-sits-above-docked-line | test | ua:test-author-agent | none: one picker walked by keys | none |
| task:test-lists-narrow-by-tabs | a screen test proves the picker narrows by tabs with All first showing a sample, counts sit right-aligned, and no coloured badge is drawn | test | test: lists narrow by tabs | chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard | proof.composer-lists-narrow-by-tabs-all-first-and-counts-sit-right-with-no-badges | task:docked-menu-sits-above-docked-line | test | ua:test-author-agent | none: one picker | none |
| task:test-reduced-motion | a screen test proves that with reduced motion asked for, nothing in the composer animates, the crossfade and the gold flash included | test | test: reduced motion turns animation off | chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard | proof.composer-reduced-motion-turns-off-every-animation | task:docked-menu-sits-above-docked-line | test | ua:test-author-agent | none: one box | none |
| task:test-running-reply-keeps-drawing | a screen test proves a running reply only grows and is never cut while Add, Tag and Improve Prompt take their presses, and the chip, the tag and the rewrite stay in the box | test | test: a running reply keeps drawing | chat-thread.attach-context~chat-turn.s.running | proof.composer-a-running-reply-keeps-drawing-while-the-box-is-used | task:upload-on-pick-follows-the-answer | test | ua:test-author-agent | none: one reply | none |
| task:test-long-names-stay-inside | a screen test proves at two widths that every control is whole, every chip stays inside the box with an ellipsis and its whole name on hover or folds into a correct more count, and one toast counts the files; it re-checks the copy and time rows | test | test: long names stay inside | chat-thread.attach-context.r.every-attachment-is-the-same-chip, chat-thread.attach-context.k.copy, chat-thread.attach-context.k.time | proof.composer-long-names-and-many-chips-and-prompts-stay-inside-at-two-widths | task:cloud-picker-rows, task:size-ceiling-follows-the-figure, task:upload-takes-any-type, task:backspace-and-fetch-after-box-gone | test | ua:test-author-agent | none: a dozen files and prompts made by the test | none |
| task:test-repository-row-legal-only-screen | a screen test proves a Non-Legal person sees no Repository on the rail and no Add from Repository row, and a legal person does | test | test: the Repository only for legal roles, on screen | legal-repository-document.r.only-legal-roles-use-the-repository, chat-thread.attach-context.k.repository-row-for-non-legal | proof.repository-only-legal-roles-and-where-it-sits | task:repository-row-only-for-legal, task:attachment-readers-follow-the-answer | test | ua:test-author-agent | none: the shared fixture of six teams | none |
| task:test-repository-calls-checked-at-server | a test run proves every Repository call and every attached copy is refused at the server for a person the answer leaves out, whatever old marker they hold | test | test: the Repository only for legal roles, at the server | legal-repository-document.r.every-call-is-checked-at-the-server, chat-thread.attach-context.k.repository-copy-readers, chat-thread.attach-context.k.attachment-readers | proof.repository-only-legal-roles-and-where-it-sits | task:attachment-readers-follow-the-answer, task:repository-row-only-for-legal | test | ua:automation-agent | none: the shared fixture of six teams | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| chat-thread.attach-context.k.picker-read-fails | done on lb-1434: clavia/chat/RepositoryPicker.tsx; a failed Repository read draws "The Repository could not be read." with Try again, the confirm stays dead, and the box still sends | fe:clavia/chat/RepositoryPicker.tsx "const failed = !!base && !base.data" | route /chat with a conversation open, Add, Add from Repository while the Repository list read is refused; and repositoryPickerModel.test.ts | task:test-group-heading-takes-whole-group |
| chat-thread.attach-context.k.empty-input | done on lb-1434: clavia/chat/RepositoryPicker.tsx; the confirm is dead until something is ticked, and an empty Repository and a search with no match have their own words | fe:clavia/chat/RepositoryPicker.tsx "disabled={!count}" | route /chat, Add, Add from Repository with nothing ticked, then a search for a word that matches nothing | task:test-group-heading-takes-whole-group |
| chat-thread.attach-context.k.deleted-link | done on lb-1434: clavia/chat/Composer.tsx; Add from Repository fetches the document once and puts the file itself in the chip, so the chip holds no Repository id that is read again | fe:clavia/chat/Composer.tsx "return new File([blob], withExtension(" | route /chat, Add from Repository, tick one document, confirm, then delete that document in the Repository | task:test-every-origin-lands-as-one-chip |
| chat-thread.attach-context.k.same-time | done before lb-1434 (on main): clavia/chat/useComposerAttachments.ts; the chips are state of one composer in one person's browser, so nobody else can write over them | fe:clavia/chat/useComposerAttachments.ts "export function useComposerAttachments() {" | route /chat in two browsers as two people, each adding a file to their own box | task:test-every-origin-lands-as-one-chip |
| chat-thread.attach-context.k.copy | done on lb-1434: clavia/chat/Composer.tsx; attaching writes no record of its own, it only adds a chip, so there is nothing to copy | fe:clavia/chat/Composer.tsx "const n = files.addFiles(list)" | route /chat, Add, upload from disk several files at once | task:test-long-names-stay-inside |
| chat-thread.attach-context.k.time | done on lb-1434: clavia/chat/Composer.tsx; the count toast is drawing only and nothing here waits on a timer | fe:clavia/chat/Composer.tsx "if (n > 1) toast(" | route /chat, Add, upload from disk several files at once | task:test-long-names-stay-inside |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
| limit | where | reads | handled by |
|---|---|---|---|
| 50 | fe:clavia/clavia.css:904 | unknown | left out: a CSS position, reads no data |
| 100 | fe:clavia/clavia.css:989 | unknown | left out: a CSS position, reads no data |
| 50 | fe:clavia/clavia.css:1853 | unknown | left out: a CSS position, reads no data |
| 50 | fe:clavia/clavia.css:1893 | unknown | left out: a CSS position, reads no data |
| 100 | fe:clavia/clavia.css:1975 | unknown | left out: a CSS position, reads no data |
| 50 | fe:clavia/clavia.css:2163 | unknown | left out: a CSS position, reads no data |
| 50 | fe:clavia/clavia.css:2691 | unknown | left out: a CSS position, reads no data |
| 50 | fe:clavia/clavia.css:4086 | unknown | left out: a CSS position, reads no data |
| 50 | fe:clavia/clavia.css:5194 | unknown | left out: a CSS position, reads no data |
| 50 | fe:clavia/clavia.css:5401 | unknown | left out: a CSS position, reads no data |
| 50 | fe:clavia/clavia.css:6308 | unknown | left out: a CSS position, reads no data |
| 50 | fe:clavia/clavia.css:6358 | unknown | left out: a CSS position, reads no data |
| 200 | fe:data/bindings.ts:113 | unknown | left out: the default page of the shared paging helper; the Repository picker's own cap is handled by task:repository-read-cap-follows-the-figure |
| 500 | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json:838 | legal_request | left out: out of slice, an intake or document automation the composer never calls |
| 50 | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json:938 | legal_template | left out: out of slice, an intake or document automation the composer never calls |
| 50 | be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json:992 | legal_template | left out: out of slice, an intake or document automation the composer never calls |
| 50 | be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json:1041 | service_hub_attachment | left out: out of slice, an intake or document automation the composer never calls |
| 200 | be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json:1347 | OBJ_lb_routing_rule | left out: out of slice, an intake or document automation the composer never calls |
| 100 | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_49.json:4273 | legal_activity | left out: out of slice, an intake or document automation the composer never calls |
| 50 | be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json:148 | legal_template | left out: out of slice, an intake or document automation the composer never calls |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json:464 | legal_template | left out: out of slice, an intake or document automation the composer never calls |
| 100 | be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json:4219 | legal_activity | left out: out of slice, an intake or document automation the composer never calls |
| 100 | be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json:545 | legal_template | left out: out of slice, an intake or document automation the composer never calls |
| 100 | be:entities/WORKFLOW_DEFINITION/6b04817441f6a14c91d040e4_0.json:203 | legal_template | left out: out of slice, an intake or document automation the composer never calls |
| 100 | be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json:330 | legal_template | left out: out of slice, an intake or document automation the composer never calls |

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
- Depth full, chosen by the PM in features.md. range changed: 19 to 34 became 19 to 36 after size-check round 1 moved 2 rows (docked menu placement, menus open downward) from section 4 to a build task.
- One-way doors, each waiting on the PM: task:attachment-readers-follow-the-answer (privacy, two questions), task:repository-row-only-for-legal (permission), task:bar-controls-follow-who-may (permission), task:upload-on-pick-follows-the-answer (stored data), task:cloud-picker-rows (an outside system), task:projects-box-add-follows-the-answer (stored data, privacy); engineering owes the figures for task:repository-read-cap-follows-the-figure and task:size-ceiling-follows-the-figure.
- Five decided changes are not built on lb-1434 though they were listed as done: Tag is still hidden in the docked box (composer-plus.css), Backspace takes off pills only, never a file (Composer.tsx), the 35-type list still refuses files (composerAttachments.ts), a Repository fetch is not stopped when its box goes away (Composer.tsx), and a docked menu clamps to the window foot rather than sitting just above the docked line (placeDown, Composer.tsx; found by the size checker, round 1). They are open tasks with no wait.
- Every test of a rule with an open task waits behind that task, so no test can run before its build task lands.
- No tenant sync was run: the brief forbids sync_items.py and the Headless CLI in this worktree, so prd-work/inventory.json and backend/entities/ were used as they are. The one build item is the code app, which the tenant does not hold.
