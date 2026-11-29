---
slice: slice.chat-thread-attach-context
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-attach-context
made_at: 2026-11-29T10:40:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-29.split-compose-an-ask
skill_version: git:37cdd11a5 files:882d9a07
---

# Today: what the chat box's Add menu, its bar and its menus do on main, against the book's attach-context page

## 1. The ask
The three confirmed gap rows of this slice (ticket LB-1437, parent LB-1434). The book already holds
every row of chat-thread.attach-context, decided; chg.2026-11-29.split-compose-an-ask put the page in
the book. The code lacks them.

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:chat-thread.attach-context | missing-action | chat-thread.attach-context | The + menu of the chat box offers only Add photos & files, Upload folder and Add from SharePoint (plus the agent's tools). There is no Repository row or Repository picker (search, tabs, group headings with a dash, counted confirm), and no Google Drive, OneDrive or Dropbox row, so a file can be brought in from a disk or SharePoint only. |
| rule-differs:chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard | rule-differs | chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard | In the chat thread (an agent answers) the + menu always opens upward above +, and elsewhere it flips up when the window is short. Escape closes whatever is open at once rather than stepping back, and the + menu rows take no arrow keys (only the / list does). |
| rule-differs:chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | rule-differs | chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | The thread's chat box still draws the model picker in the bar (ThreadScreen passes no noModel), has no Tag and no Improve Prompt control, and the mic is switched off (DICTATION = false), so the bar is +, pills, model picker, Send rather than the six decided controls. In the agent's chat box Send is drawn only once there is text (or a kept send), so Send appears and disappears as the person types, against Send staying fixed at the far right. |

Seeds given to find_touched.py: chat-thread.attach-context,
chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard,
chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-thread | part-1-chat/chat-thread/00-about.md | changes | thing named changed by chg.2026-11-29.split-compose-an-ask (its actions now hold this one) | t.01 |
| chat-thread.attach-context | part-1-chat/chat-thread/attach-context.md | changes | the action of the missing-action gap; seed | t.01, t.02, t.03 |
| chat-thread.attach-context.k.copy | part-1-chat/chat-thread/attach-context.md | changes | case row the book_change adds | t.21 |
| chat-thread.attach-context.k.deleted-link | part-1-chat/chat-thread/attach-context.md | changes | case row the book_change moves here | t.04 |
| chat-thread.attach-context.k.empty-input | part-1-chat/chat-thread/attach-context.md | changes | case row the book_change adds | t.03 |
| chat-thread.attach-context.k.outside | part-1-chat/chat-thread/attach-context.md | changes | case row the book_change moves here | t.19 |
| chat-thread.attach-context.k.outside-value | part-1-chat/chat-thread/attach-context.md | changes | case row the book_change moves here | t.20 |
| chat-thread.attach-context.k.read-cap | part-1-chat/chat-thread/attach-context.md | changes | case row the book_change moves here | t.07 |
| chat-thread.attach-context.k.same-time | part-1-chat/chat-thread/attach-context.md | changes | case row the book_change adds | t.21 |
| chat-thread.attach-context.k.time | part-1-chat/chat-thread/attach-context.md | changes | case row the book_change adds | t.23 |
| chat-thread.attach-context.k.who-may | part-1-chat/chat-thread/attach-context.md | changes | case row the book_change adds | t.22 |
| chat-thread.attach-context.k.wrong-file | part-1-chat/chat-thread/attach-context.md | changes | case row the book_change moves here | t.07 |
| chat-thread.attach-context.r.a-group-heading-takes-the-whole-group | part-1-chat/chat-thread/attach-context.md | changes | rule of the missing action, moved here by the book_change | t.03 |
| chat-thread.attach-context.r.every-attachment-is-the-same-chip | part-1-chat/chat-thread/attach-context.md | changes | rule of the missing action, moved here by the book_change | t.04, t.05, t.06 |
| chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard | part-1-chat/chat-thread/attach-context.md | changes | rule of a rule-differs gap; seed | t.08, t.09, t.10, t.11, t.12, t.13 |
| chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | part-1-chat/chat-thread/attach-context.md | changes | rule of a rule-differs gap; seed | t.14, t.15, t.16, t.17, t.18 |
| chat-thread.attach-context.x.a-short-window-pins-the-menu-and-scrolls-it | part-1-chat/chat-thread/attach-context.md | changes | example of a seed rule, moved here by the book_change | t.08, t.11, t.13 |
| chat-thread.attach-context.x.the-bar-docks-once-a-conversation-starts | part-1-chat/chat-thread/attach-context.md | changes | example of a seed rule, moved here by the book_change | t.14, t.17, t.18 |
| chat-thread.attach-context~chat-turn.s.running | part-1-chat/chat-thread/attach-context.md | changes | part-way row the book_change adds | t.24 |
| chat-thread.c.runs-a-flow | part-1-chat/chat-thread/00-about.md | reads | condition of the thing; nothing here runs a flow from the box | n/a: context only |
| chat-thread.c.there-is-something-to-send | part-1-chat/chat-thread/00-about.md | reads | condition the bar's Send reads (canSend) | n/a: context only |
| chat-thread.history.none | part-1-chat/chat-thread/00-about.md | reads | the thing writes no history; attaching writes none either | n/a: context only |
| chat-thread.keep.until-the-page-reloads | part-1-chat/chat-thread/00-about.md | reads | what the box keeps; chips live in the box until it reloads | n/a: context only |
| chat-thread.l.draft | part-1-chat/chat-thread/00-about.md | reads | link of the thing; attaching does not change it | n/a: context only |
| chat-thread.l.playbook | part-1-chat/chat-thread/00-about.md | reads | link of the thing; attaching does not change it | n/a: context only |
| chat-thread.reach.running-turn | part-1-chat/chat-thread/00-about.md | reads | who is part way through; the part-way row rests on it | n/a: context only |
| chat-thread.remove | part-1-chat/chat-thread/remove.md | not touched | reached through a link to chat-thread (templates, remove); attaching to the box changes no link | n/a: not touched |
| chat-thread.remove~chat-turn.l.artifact-thread | part-1-chat/chat-thread/remove.md | not touched | reached through a link to chat-thread (templates, remove); attaching to the box changes no link | n/a: not touched |
| chat-thread.remove~legal-template.l.conversation | part-1-chat/chat-thread/remove.md | not touched | reached through a link to chat-thread (templates, remove); attaching to the box changes no link | n/a: not touched |
| chat-thread.template-thread | part-1-chat/chat-thread/template-thread.md | not touched | reached through a link to chat-thread (templates, remove); attaching to the box changes no link | n/a: not touched |
| chat-thread.template-thread~legal-template.l.conversation | part-1-chat/chat-thread/template-thread.md | not touched | reached through a link to chat-thread (templates, remove); attaching to the box changes no link | n/a: not touched |
| chat-turn.l.artifact-thread | part-1-chat/chat-turn/00-about.md | not touched | reached through a link to chat-thread (templates, remove); attaching to the box changes no link | n/a: not touched |
| chat-turn.s.running | part-1-chat/chat-turn/00-about.md | reads | the part-way state the part-way row names | n/a: context only |
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | reads | decision two seeded rules cite | n/a: context only |
| dec.2026-11-28.the-new-composer-replaces-the-old-one | decisions/dec.2026-11-28.the-new-composer-replaces-the-old-one.md | reads | decision the bar rule cites: the model picker and Apps come out | n/a: context only |
| legal-template.clone | part-3-templates/legal-template/clone.md | not touched | reached through a link to chat-thread (templates, remove); attaching to the box changes no link | n/a: not touched |
| legal-template.clone~legal-template.l.conversation | part-3-templates/legal-template/clone.md | not touched | reached through a link to chat-thread (templates, remove); attaching to the box changes no link | n/a: not touched |
| legal-template.delete | part-3-templates/legal-template/delete.md | not touched | reached through a link to chat-thread (templates, remove); attaching to the box changes no link | n/a: not touched |
| legal-template.delete~legal-template.l.conversation | part-3-templates/legal-template/delete.md | not touched | reached through a link to chat-thread (templates, remove); attaching to the box changes no link | n/a: not touched |
| legal-template.describe | part-3-templates/legal-template/describe.md | not touched | reached through a link to chat-thread (templates, remove); attaching to the box changes no link | n/a: not touched |
| legal-template.describe~legal-template.l.conversation | part-3-templates/legal-template/describe.md | not touched | reached through a link to chat-thread (templates, remove); attaching to the box changes no link | n/a: not touched |
| legal-template.extract | part-3-templates/legal-template/extract.md | not touched | reached through a link to chat-thread (templates, remove); attaching to the box changes no link | n/a: not touched |
| legal-template.extract~legal-template.l.conversation | part-3-templates/legal-template/extract.md | not touched | reached through a link to chat-thread (templates, remove); attaching to the box changes no link | n/a: not touched |
| legal-template.l.conversation | part-3-templates/legal-template/00-about.md | not touched | reached through a link to chat-thread (templates, remove); attaching to the box changes no link | n/a: not touched |
| legal-template.upload | part-3-templates/legal-template/upload.md | not touched | reached through a link to chat-thread (templates, remove); attaching to the box changes no link | n/a: not touched |
| legal-template.upload~legal-template.l.conversation | part-3-templates/legal-template/upload.md | not touched | reached through a link to chat-thread (templates, remove); attaching to the box changes no link | n/a: not touched |
| q.chat-composer-replaces-the-model-picker-and-apps | part-1-chat/feature-chat-composer.md | reads | answered question the bar rule cites | n/a: context only |
| screen.composer.add | screens/part-1-chat.md | changes | the control that starts the action; named changed by the book_change | t.25 |
| chat-thread.attach-context.x.a-drive-file-and-a-repository-paper-look-alike | part-1-chat/chat-thread/attach-context.md | changes | added by reader: an example of the missing action that the book_change moved here; find_touched.py lists only examples a seed rule names | t.03, t.04, t.05, t.06 |
| chat-thread.attach-context.x.a-counterpartys-whole-file-in-one-click | part-1-chat/chat-thread/attach-context.md | changes | added by reader: same reason as the row above; the Repository picker example | t.03 |
| feat.chat-composer.step.attach | part-1-chat/feature-chat-composer.md | changes | added by reader: the feature step the book_change points at this action; the slice builds it | t.01, t.02 |
| feat.chat-composer.step.pick-from-repository | part-1-chat/feature-chat-composer.md | changes | added by reader: the Repository picker step the book_change points at this action | t.03 |
| feat.chat-composer.scope.one-chip | part-1-chat/feature-chat-composer.md | reads | added by reader: the home feature row of the action and of all three gap rows | n/a: context only |
| dec.2026-11-28.an-upload-takes-any-type-under-a-size-ceiling | decisions/dec.2026-11-28.an-upload-takes-any-type-under-a-size-ceiling.md | reads | added by reader: the agreed decision k.wrong-file and the chip rule rest on; it says "anything, as today" | n/a: context only |

## 3. Code read
The fe code was read at origin/main d9c79ed7 (app/src is the same at origin/main 37ad5fb4), from an
export of that commit, before the uncommitted build of this slice in the worktree's app/. The be
root is the worktree's backend/.

| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/legal_template_12.json | 12 | 12 | yes | listed for the legal_template table (a link to chat-thread); holds no field the chat box reads or writes |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | yes | Legal Intake, Create Request: names legal_template; no part of the chat box |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | yes | Legal Intake, Update Draft: names legal_template; no part of the chat box |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_49.json | 49 | 49 | yes | Legal Document, Add: names legal_template; no part of the chat box |
| be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json | 18 | 18 | yes | Legal Intake, List Templates: names legal_template; no part of the chat box |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | yes | Legal Intake, Show Request: names legal_template; no part of the chat box |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | yes | Legal Document, Add (LB-561 test): names legal_template; no part of the chat box |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | yes | Legal Intake, Slack Form Submit: names legal_template; no part of the chat box |
| be:entities/WORKFLOW_DEFINITION/6b04817441f6a14c91d040e4_0.json | 0 | 0 | yes | Legal Intake, Slack Form Step: names legal_template; no part of the chat box |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | yes | Legal Intake, Slack Form Views: names legal_template; no part of the chat box |
| fe:data/automationTypes.ts | n/a | n/a | yes | names legal_template.properties_key for intake; no part of the chat box |
| fe:data/bindings.ts | n/a | n/a | yes | maps legalTemplate to the legal_template table; no part of the chat box |
| fe:data/intakeActions.ts | n/a | n/a | yes | intake template keys; no part of the chat box |
| fe:clavia/chat/Composer.tsx | n/a | n/a | yes | added by reader: the whole chat box: the + menu (both branches), the bar, Escape and outside-click closing, the + menu's placement, the "/" list and its keys, Backspace, Send |
| fe:clavia/chat/composer-plus.css | n/a | n/a | yes | added by reader: the enterprise + menu's rows and the attachment cards; nothing in it places or opens a menu |
| fe:clavia/clavia.css | n/a | n/a | yes | added by reader: where .plusmenu, .plusmenu.up, .pmc and .tokmenu are placed, and the menus' opening animation |
| fe:index.css | n/a | n/a | yes | added by reader: the app-wide reduced-motion fallback |
| fe:main.tsx | n/a | n/a | yes | added by reader: loads index.css for the whole app |
| fe:clavia/chat/CopilotDock.tsx | n/a | n/a | yes | added by reader: New Chat's box: passes copilot, keepSend only on the opening, mini once started, no noModel |
| fe:clavia/chat/ThreadScreen.tsx | n/a | n/a | yes | added by reader: a conversation's own box (when no agent dock is handed in): mini, no noModel; hidden for a Commenter |
| fe:clavia/chat/useComposerAttachments.ts | n/a | n/a | yes | added by reader: each picked file goes up at once through uppy; refused files and failures toast |
| fe:data/composerAttachments.ts | n/a | n/a | yes | added by reader: the accepted types, the 30-file and 50 MB / 7 MB limits, the upload scope and the 15-day warning |
| fe:clavia/projects/ProjectPage.tsx | n/a | n/a | yes | added by reader: a third mount of the same Composer, no copilot, noModel |
| fe:clavia/playbooks/PlaybookCreateScreen.tsx | n/a | n/a | yes | added by reader: a fourth mount, copilot and noModel |
| fe:clavia/assistant/AssistantScreen.tsx | n/a | n/a | yes | added by reader: a fifth mount, copilot, mini, no noModel |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Where an agent answers (New Chat, a conversation, Submit with AI, Build with AI), the + menu holds three add rows only: Add photos & files, Upload folder, and the SharePoint row, then the agent's tools. There is no Repository, Google Drive, OneDrive or Dropbox row: grepped clavia/chat and data/composer* for OneDrive and Dropbox (no hits) and Google Drive (only the old Apps toggle list and the trace's source labels). | chat-thread.attach-context | fe:clavia/chat/Composer.tsx "row('attach', 'Add photos & files', null" · fe:clavia/chat/Composer.tsx "row('folderup', 'Upload folder', null" · fe:clavia/chat/Composer.tsx "<span className=\"nmm\">{SHAREPOINT_ROW_TEXT[sp.row]}</span>" | no |
| t.02 | Where no agent answers (the Projects ask box, a plain thread), the + menu's only add row is Upload file, a stub that shows a toast and attaches nothing; the rest of that menu is web and deep research ticks, the Apps, Skills and Projects cascades, and the Create rows. | chat-thread.attach-context | fe:clavia/chat/Composer.tsx "toast('File upload comes with the Vault, in a later phase.')" · fe:clavia/chat/Composer.tsx "{cascadeWrap('apps', 'artifact', 'Apps', (" | no |
| t.03 | No Repository picker exists: the + menu's add rows end at SharePoint, and nothing in app/src draws a picker of Repository documents with tabs, group headings, a dash for a part-ticked group, a counted confirm, or a no-match line of its own (grepped app/src for a repository picker by name; none). | chat-thread.attach-context.r.a-group-heading-takes-the-whole-group | fe:clavia/chat/Composer.tsx "disabled: files.slotsLeft <= 0," · fe:clavia/chat/Composer.tsx "else if (sp.row === 'add') setSpOpen(true)" | no |
| t.04 | A file from disk and a file from SharePoint go through the same addFiles (the SharePoint picker is handed files.addFiles as its onFiles) and draw as the same card, with nothing on it naming where it came from; the card's shape follows the file's type only (a picture is a 48px tile, any other file a card with its name and type). | chat-thread.attach-context.r.every-attachment-is-the-same-chip | fe:clavia/chat/useComposerAttachments.ts "const { take, refused } = checkFiles([...list], uppy.files.length)" · fe:clavia/chat/Composer.tsx "if (e.target.files?.length) files.addFiles(e.target.files)" · fe:clavia/chat/Composer.tsx "const image = f.type.startsWith('image/')" | yes |
| t.05 | Backspace with the cursor at the start of the box takes off the last pill of the mode row (a skill, a source tick, a Create chip), never an attached file: attached files are not in that list, and are taken off only by their own × button. | chat-thread.attach-context.r.every-attachment-is-the-same-chip | fe:clavia/chat/Composer.tsx "if (e.key === 'Backspace' && sorted.length" · fe:clavia/chat/Composer.tsx "removePill(sorted[sorted.length - 1]!)" · fe:clavia/chat/Composer.tsx "onClick={() => files.remove(f.id)}" | no |
| t.06 | No toast names the count when several files arrive at once; the only toasts on adding are for a refused file and a failed upload. | chat-thread.attach-context.r.every-attachment-is-the-same-chip | fe:clavia/chat/useComposerAttachments.ts "for (const r of refused) toast.error(r.reason)" · fe:clavia/chat/useComposerAttachments.ts "catch(() => toast.error('Upload failed, please try again'))" | no |
| t.07 | An upload takes only a fixed list of 35 file types, at most 50 MB a file (7 MB a picture) and at most 30 files on one message; anything else is refused with a toast. The decision the book cites says "anything, as today", but today is a named list. | chat-thread.attach-context.k.wrong-file | fe:data/composerAttachments.ts "export const MAX_FILE_MB = 50" · fe:data/composerAttachments.ts "export const MAX_FILES = 30" · fe:data/composerAttachments.ts "Selected file type not allowed, allowed file types are" | no |
| t.08 | Where an agent answers, the + menu always opens upward above +. Elsewhere it hangs below + and flips upward when the window has too little room below; either way its top is clamped into the window, and it scrolls only past the window's height. | chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard | fe:clavia/chat/Composer.tsx "if (cp \|\| innerHeight - r.bottom < h + 20) m.classList.add('up')" · fe:clavia/chat/Composer.tsx "const fit = Math.max(12, Math.min(want, innerHeight - 12 - h))" · fe:clavia/clavia.css "max-height: calc(100dvh - 24px);" | no |
| t.09 | The "/" list always opens upward, above the box: its stylesheet pins it by its bottom edge and no code moves it. The model menu hangs below and flips up when room runs out. | chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard | fe:clavia/clavia.css "position: absolute; left: 16px; bottom: calc(100% + 8px); z-index: 45;" · fe:clavia/chat/Composer.tsx "if (innerHeight - mdlBtn.current.getBoundingClientRect().bottom < m.offsetHeight + 20) m.classList.add('up')" | no |
| t.10 | Escape anywhere on the page closes the + menu, its open cascade and the model menu all at once, through one document listener; it does not step back from a cascade to the menu first. Only the "/" list takes Escape on its own, and closes just itself. | chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard | fe:clavia/chat/Composer.tsx "const esc = (e: KeyboardEvent) => e.key === 'Escape' && close()" · fe:clavia/chat/Composer.tsx "if (tok && e.key === 'Escape') {" | no |
| t.11 | The + menu's rows, its cascades and the model menu take no arrow keys and no Enter: the one key handler in the file is the text box's, and it moves the mark only in the "/" list (grepped Composer.tsx for onKeyDown: one hit). | chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard | fe:clavia/chat/Composer.tsx "if (tok && tokList.length) {" · fe:clavia/chat/Composer.tsx "if (e.key === 'ArrowDown' \|\| e.key === 'ArrowUp') {" | no |
| t.12 | In the "/" list the arrow keys move the mark, the marked row is kept scrolled into view, and Enter or Tab takes it. | chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard | fe:clavia/chat/Composer.tsx "row?.scrollIntoView?.({ block: 'nearest' })" · fe:clavia/chat/Composer.tsx "if (e.key === 'Enter' \|\| e.key === 'Tab') {" | yes |
| t.13 | When the system asks for reduced motion, the app-wide stylesheet cuts every animation and transition to almost nothing, which covers the menus' opening animation; the stylesheet is loaded for the whole app. | chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard | fe:index.css "animation-duration: 0.01ms !important;" · fe:main.tsx "import './index.css'" · fe:clavia/clavia.css ".plusmenu.opening { animation: menuIn .16s var(--ease) backwards; }" | yes |
| t.14 | The bar is +, the tool pills, the model picker (unless noModel), the mic (only where an agent answers, and DICTATION is false, so it never draws), then Send or Stop. There is no Tag control and no Improve Prompt control (grepped clavia/chat for both; none). | chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | fe:clavia/chat/Composer.tsx "{!noModel && <div className=\"mdl\">" · fe:clavia/chat/Composer.tsx "const DICTATION = false" · fe:clavia/chat/Composer.tsx "<span className=\"srcchips\">" | no |
| t.15 | New Chat's box and a conversation's own box both draw the model picker: neither passes noModel. Only the Projects ask box and Build with AI pass it (grepped app/src for noModel). | chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | fe:clavia/chat/ThreadScreen.tsx "copilot={agent?.agentId ? { agentId: agent.agentId } : undefined}" · fe:clavia/chat/CopilotDock.tsx "copilot={{ agentId: CLAVIA_AGENT_ID }}" | no |
| t.16 | Where an agent answers, Send is drawn only once there is something to send, and never while recording; only the opening Home box keeps it. So in a conversation Send appears with the first letter and goes when the box is emptied. | chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | fe:clavia/chat/Composer.tsx "(!cp \|\| ((keepSend \|\| canSend) && !dictation.listening))" · fe:clavia/chat/CopilotDock.tsx "the model picker and a send arrow that stays on the right" | no |
| t.17 | Once a conversation starts, New Chat's box becomes the one-line mini box with the same bar inside it; nothing moves Add to a line underneath (there is no Improve Prompt or prompt library to move). | chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | fe:clavia/chat/CopilotDock.tsx "const opening = showsOpening({ home, empty, started })" · fe:clavia/chat/Composer.tsx "rows={rows ?? (mini ? 1 : 2)}" | no |
| t.18 | The + button takes the class on while its menu is open, but no stylesheet styles that class on it, so its hover tint goes as soon as the pointer leaves, menu open or not (grepped clavia.css and composer-plus.css for iconbtn.on: none). | chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | fe:clavia/chat/Composer.tsx "plusOpen ? ' on' : ''" · fe:clavia/clavia.css ".askbar .iconbtn:hover { background: var(--cv-hover); color: var(--text); }" | no |
| t.19 | The SharePoint row reads the organization's real SharePoint: it opens Microsoft's own picker on the org connection, with a live access token, and its row waits on that connection. | chat-thread.attach-context.k.outside | fe:clavia/chat/Composer.tsx "if (sp.row === 'connect') sp.connect()" · fe:clavia/chat/Composer.tsx "const sp = useSharePoint(cp && plusOpen)" | no |
| t.20 | A picked file leaves the browser at once, before the message is sent: it goes up the moment it is picked, under an all-users access scope, and the box warns that uploads are kept up to 15 days. | chat-thread.attach-context.k.outside-value | fe:clavia/chat/useComposerAttachments.ts "if (take.length) void uppy.addFiles(take.map(renamed))" · fe:data/composerAttachments.ts "export const ATTACHMENT_SCOPE = 'ALL_USERS' as const" · fe:data/composerAttachments.ts "Uploaded files are stored for up to 15 days." | no |
| t.21 | The pills and the list of attached files live only in this one box's own state; the box writes no record of its own, so no other person or box sees them, and nothing copies them. | chat-thread.attach-context.k.same-time | fe:clavia/chat/Composer.tsx "const [pills, setPills] = useState<Pill[]>([])" · fe:clavia/chat/Composer.tsx "const files = useComposerAttachments()" | yes |
| t.22 | A person the conversation lets read and comment but not write gets no box at all, so no Add either. | chat-thread.attach-context.k.who-may | fe:clavia/chat/ThreadScreen.tsx "hidden={!!chatCase && !chatCase.can.canSend}" | yes |
| t.23 | The only timer near the Add menu is a drawing one: a cascade closes 260 ms after the pointer leaves it. Nothing is a deadline. | chat-thread.attach-context.k.time | fe:clavia/chat/Composer.tsx "(c === kind ? null : c)), 260)" | yes |
| t.24 | While a reply is still running, + stays usable (it is off only while files go up), and Send turns into Stop; adding files touches no turn. | chat-thread.attach-context~chat-turn.s.running | fe:clavia/chat/Composer.tsx "disabled={cp && files.isUploading}" · fe:clavia/chat/Composer.tsx "{generating && onStop ? (" | yes |
| t.25 | The + control has no tooltip where no agent answers, and where an agent answers its tooltip is "Add files and tools" or "Add files", with the name "Add attachments"; it is never the plain tooltip Add. | screen.composer.add | fe:clavia/chat/Composer.tsx "aria-label={cp ? 'Add attachments' : 'Add'}" · fe:clavia/chat/Composer.tsx "title={cp ? (offered.length ? 'Add files and tools'" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no json paths; read where pills and files live (useState and the uppy store) and what rides on the message (attachments, skillIds, defaultTools in ComposerExtra); nothing keeps an id inside a stored JSON field | 0 |
| used-by | grepped Composer.tsx, useComposerAttachments.ts and composerAttachments.ts for a used-by list or edge; attaching writes none | 0 |
| history | the thing's history row is chat-thread.history.none; Composer.tsx writes no history row and calls no automation | 0 |
| timer | read every setTimeout and requestAnimationFrame in Composer.tsx: the cascade's 260 ms close, the "/" list's blur close, caret moves; none stores or sends anything | 0 |
| shared-code | grepped app/src for imports of clavia/chat/Composer: five mounts share one component, so a change to the bar or the + menu reaches all of them | 1 |
| copy | nothing copies a box, a pill or an attachment (k.copy is n/a); no duplicate of the + menu exists outside Composer.tsx | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | chat-thread.attach-context (New Chat and a conversation) | the Projects ask box, Build with AI and Submit with AI | n/a: not stored; one shared component, app/src/clavia/chat/Composer.tsx | the bar order, the + menu rows and the menu placement this slice changes also change the Projects ask box (no agent, noModel), Build with AI (agent, noModel) and Submit with AI (agent), which the attach-context page does not name | none | fe:clavia/projects/ProjectPage.tsx "ariaLabel=\"Ask about this project\"" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | chat-thread.attach-context | Add brings a file or source in from a disk, the Repository, SharePoint, Google Drive, OneDrive or Dropbox | disk (files, folder) and SharePoint only | wrong-fact |
| d.02 | t.02 | chat-thread.attach-context | Add attaches from any origin, in every box the composer is drawn | where no agent answers, Upload file is a stub that attaches nothing | wrong-fact |
| d.03 | t.03 | chat-thread.attach-context.r.a-group-heading-takes-the-whole-group | a Repository picker with group headings, a dash, a counted confirm and its own no-match words | no Repository picker at all | wrong-fact |
| d.04 | t.05 | chat-thread.attach-context.r.every-attachment-is-the-same-chip | Backspace at the start removes the last chip | it removes the last mode pill; an attached file is never taken off by Backspace | wrong-fact |
| d.05 | t.06 | chat-thread.attach-context.r.every-attachment-is-the-same-chip | a toast with the count when several arrive at once | no such toast | wrong-fact |
| d.06 | t.07 | chat-thread.attach-context.k.wrong-file | the upload accepts any file type with no filter | a fixed list of 35 types, 50 MB / 7 MB, 30 files | wrong-fact |
| d.07 | t.08 | chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard | menus open downward and pin and scroll when space is short, never flipping up | the + menu opens up where an agent answers, and flips up elsewhere | wrong-fact |
| d.08 | t.09 | chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard | every menu or picker opens downward | the "/" list always opens upward; the model menu flips up | wrong-fact |
| d.09 | t.10 | chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard | Escape steps back before it closes anything | Escape closes the menu, the cascade and the model menu at once | wrong-fact |
| d.10 | t.11 | chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard | every list takes the arrows, Enter and Escape | only the "/" list does; the + menu, cascades and model menu take no keys | wrong-fact |
| d.11 | t.14 | chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | Add, Tag, Improve Prompt, a gap, Dictate, Send | +, tool pills, model picker, Send; no Tag, no Improve Prompt, the mic switched off | wrong-fact |
| d.12 | t.15 | chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | the model picker is out of the bar (dec.2026-11-28.the-new-composer-replaces-the-old-one) | New Chat and a conversation still draw it | wrong-fact |
| d.13 | t.16 | chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | Send stays at the far right and nothing moves while the person types | Send appears and goes with the text where an agent answers | wrong-fact |
| d.14 | t.17 | chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | once a conversation starts, Add, Improve Prompt and the prompt library move to a line underneath | the box only shrinks to one line with the same bar | wrong-fact |
| d.15 | t.18 | chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | the hover tint stays while that control's menu is open | the + button's tint goes with the pointer | wrong-fact |
| d.16 | t.19 | chat-thread.attach-context.k.outside | no cloud picker really reads an account | the SharePoint row reads the organization's real SharePoint | wrong-fact |
| d.17 | t.20 | chat-thread.attach-context.k.outside-value | nothing leaves the box; an attachment is a chip until the message is sent | a file goes up the moment it is picked, all-users scope, kept up to 15 days | wrong-fact |
| d.18 | t.25 | screen.composer.add | the control is a + with the tooltip Add | no tooltip where no agent answers; "Add files and tools" or "Add files" where one does | wrong-fact |

## 7. Already true?
Answer: no
- The action is not built: no Repository, Google Drive, OneDrive or Dropbox origin and no Repository picker (t.01, t.02, t.03); no count toast and Backspace does not take a file off (t.05, t.06).
- The menu rule is not built: the + menu and the "/" list open upward, Escape closes everything at once, and only the "/" list takes keys (t.08, t.09, t.10, t.11). The keyboard scroll and reduced motion already hold (t.12, t.13).
- The bar rule is not built: no Tag, no Improve Prompt, the mic off, the model picker still drawn, Send comes and goes, no docked second line, no held tint (t.14 to t.18).
- The one-chip part already holds: a file's card never names its origin (t.04).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Composer.tsx is one component with five mounts (h.01). Should the decided bar, the Add menu and the menu placement apply to the Projects ask box, Build with AI and Submit with AI too, or only to New Chat and a conversation, which the page names? | no | t.02, t.15 |
| o.02 | A picked file goes up at once, before the send, under an all-users scope, and is kept up to 15 days (t.20); k.outside-value says nothing leaves the box until it is sent. Keep the upload-on-pick, or hold files in the browser until Send? Either way the book row is wrong today. | yes | t.20 |
| o.03 | The SharePoint row reads the organization's real SharePoint today (t.19), while k.outside says no cloud picker reads an account and every picker list is written out. Does the build keep the real SharePoint picker beside written-out Google Drive, OneDrive and Dropbox lists, or turn SharePoint into a written-out list too? | yes | t.19 |
| o.04 | The size ceiling has no figure in the book (q.chat-composer-load-in-numbers is open); the code has 50 MB a file, 7 MB a picture and 30 files. Keep these figures until engineering answers? The type list is settled (any type), so the build widens the 35-type list (d.06). | no | t.07 |
