---
slice: slice.chat-thread-improve-an-ask
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-improve-an-ask
made_at: 2026-11-29T10:40:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-29.split-compose-an-ask
skill_version: git:37cdd11a5 files:882d9a07
---

# Today: Improve Prompt (and Cmd+J) on the chat box, which the code does not have yet

## 1. The ask
One confirmed gap row of this slice (ticket LB-1435, parent LB-1434). The book already holds every row of
chat-thread.improve-an-ask, decided (it was moved there whole by chg.2026-11-29.split-compose-an-ask); the
code has none of it.

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:chat-thread.improve-an-ask | missing-action | chat-thread.improve-an-ask | The chat box's bar holds +, the tool pills, the model picker, the mic and Send; there is no Improve Prompt control and no Cmd+J handler anywhere in app/src, so a half-written ask cannot be rewritten into the five-part shape. |

Seeds given to find_touched.py: chat-thread.improve-an-ask.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-thread | part-1-chat/chat-thread/00-about.md | changes | thing of the seed; the book_change changed its actions table (the `improve` row names chat-thread.improve-an-ask), and this slice builds that action | t.01 |
| chat-thread.c.runs-a-flow | part-1-chat/chat-thread/00-about.md | not touched | a rewrite runs no flow and reads no handle | n/a: not touched |
| chat-thread.c.there-is-something-to-send | part-1-chat/chat-thread/00-about.md | reads | Improve Prompt's empty-box case tests the same box text that send tests | t.06 |
| chat-thread.history.none | part-1-chat/chat-thread/00-about.md | reads | a rewrite writes no history row, as the thing's history rule says | t.07 |
| chat-thread.improve-an-ask | part-1-chat/chat-thread/improve-an-ask.md | changes | the seed action; added by the book_change; nothing builds it today | t.01, t.02, t.03 |
| chat-thread.improve-an-ask.k.call-fails | part-1-chat/chat-thread/improve-an-ask.md | changes | case row the book_change moved here; n/a today (rule-based, nothing called) | t.03 |
| chat-thread.improve-an-ask.k.copy | part-1-chat/chat-thread/improve-an-ask.md | changes | case row the book_change added | t.07 |
| chat-thread.improve-an-ask.k.deleted-link | part-1-chat/chat-thread/improve-an-ask.md | changes | case row the book_change added | t.07 |
| chat-thread.improve-an-ask.k.empty-input | part-1-chat/chat-thread/improve-an-ask.md | changes | case row the book_change moved here; names the never-dead rule | t.01, t.06 |
| chat-thread.improve-an-ask.k.input-while-busy | part-1-chat/chat-thread/improve-an-ask.md | changes | case row the book_change moved here; names the never-dead rule (box read-only while it runs) | t.04 |
| chat-thread.improve-an-ask.k.outside | part-1-chat/chat-thread/improve-an-ask.md | changes | case row the book_change added | t.03 |
| chat-thread.improve-an-ask.k.same-time | part-1-chat/chat-thread/improve-an-ask.md | changes | case row the book_change added | t.07 |
| chat-thread.improve-an-ask.k.time | part-1-chat/chat-thread/improve-an-ask.md | changes | case row the book_change moved here | t.01 |
| chat-thread.improve-an-ask.k.who-may | part-1-chat/chat-thread/improve-an-ask.md | changes | case row the book_change added; anyone who may write in the box | t.08 |
| chat-thread.improve-an-ask.r.a-rewrite-is-five-parts-as-prose | part-1-chat/chat-thread/improve-an-ask.md | changes | rule the book_change moved here; no rewrite exists today | t.03 |
| chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why | part-1-chat/chat-thread/improve-an-ask.md | changes | rule the book_change moved here; no control, no Cmd+J, no undo point today | t.01, t.02, t.04, t.05 |
| chat-thread.improve-an-ask~chat-turn.s.running | part-1-chat/chat-thread/improve-an-ask.md | changes | part-way row the book_change added: keep, a running reply is untouched | t.09 |
| chat-thread.keep.until-the-page-reloads | part-1-chat/chat-thread/00-about.md | reads | a rewrite stores nothing, so the keep rule is unchanged | t.07 |
| chat-thread.l.draft | part-1-chat/chat-thread/00-about.md | not touched | a rewrite reads and writes no link | n/a: not touched |
| chat-thread.l.playbook | part-1-chat/chat-thread/00-about.md | not touched | a rewrite reads and writes no link | n/a: not touched |
| chat-thread.reach.running-turn | part-1-chat/chat-thread/00-about.md | reads | the part-way row answers for a running turn | t.09 |
| chat-thread.remove | part-1-chat/chat-thread/remove.md | not touched | changes a link to chat-thread; a rewrite holds no link | n/a: not touched |
| chat-thread.remove~chat-turn.l.artifact-thread | part-1-chat/chat-thread/remove.md | not touched | ripple of another action | n/a: not touched |
| chat-thread.remove~legal-template.l.conversation | part-1-chat/chat-thread/remove.md | not touched | ripple of another action | n/a: not touched |
| chat-thread.template-thread | part-1-chat/chat-thread/template-thread.md | not touched | changes a link to chat-thread; a rewrite holds no link | n/a: not touched |
| chat-thread.template-thread~legal-template.l.conversation | part-1-chat/chat-thread/template-thread.md | not touched | ripple of another action | n/a: not touched |
| chat-turn.l.artifact-thread | part-1-chat/chat-turn/00-about.md | not touched | a link pointing at chat-thread; a rewrite never reaches a turn | n/a: not touched |
| chat-turn.s.running | part-1-chat/chat-turn/00-about.md | reads | the state the part-way row answers for | t.09 |
| legal-template.clone | part-3-templates/legal-template/clone.md | not touched | changes legal-template.l.conversation; nothing a rewrite reaches | n/a: not touched |
| legal-template.clone~legal-template.l.conversation | part-3-templates/legal-template/clone.md | not touched | ripple of another action | n/a: not touched |
| legal-template.delete | part-3-templates/legal-template/delete.md | not touched | changes legal-template.l.conversation; nothing a rewrite reaches | n/a: not touched |
| legal-template.delete~legal-template.l.conversation | part-3-templates/legal-template/delete.md | not touched | ripple of another action | n/a: not touched |
| legal-template.describe | part-3-templates/legal-template/describe.md | not touched | changes legal-template.l.conversation; nothing a rewrite reaches | n/a: not touched |
| legal-template.describe~legal-template.l.conversation | part-3-templates/legal-template/describe.md | not touched | ripple of another action | n/a: not touched |
| legal-template.extract | part-3-templates/legal-template/extract.md | not touched | changes legal-template.l.conversation; nothing a rewrite reaches | n/a: not touched |
| legal-template.extract~legal-template.l.conversation | part-3-templates/legal-template/extract.md | not touched | ripple of another action | n/a: not touched |
| legal-template.l.conversation | part-3-templates/legal-template/00-about.md | not touched | a link pointing at chat-thread; a rewrite holds no link | n/a: not touched |
| legal-template.upload | part-3-templates/legal-template/upload.md | not touched | changes legal-template.l.conversation; nothing a rewrite reaches | n/a: not touched |
| legal-template.upload~legal-template.l.conversation | part-3-templates/legal-template/upload.md | not touched | ripple of another action | n/a: not touched |
| screen.composer.improve | screens/part-1-chat.md | changes | the control that starts the action; the book_change changed its action; it is not drawn today | t.01, t.02 |
| chat-thread.improve-an-ask.x.an-empty-box-is-told-to-write-first | part-1-chat/chat-thread/improve-an-ask.md | changes | added by reader: example the book_change moved here; find_touched.py lists no example rows | t.01, t.02, t.05, t.06 |
| chat-thread.improve-an-ask.x.a-rough-line-becomes-five-parts | part-1-chat/chat-thread/improve-an-ask.md | changes | added by reader: example the book_change moved here; find_touched.py lists no example rows | t.03 |
| feat.chat-composer.step.improve | part-1-chat/feature-chat-composer.md | changes | added by reader: the journey step the book_change changed to name chat-thread.improve-an-ask | t.01, t.02 |
| feat.chat-composer.scope.improve-prompt | part-1-chat/feature-chat-composer.md | reads | added by reader: the action's home feature (`feature:` in its front matter); not changed by the book_change | t.01 |

## 3. Code read
The fe code was read at origin/main d9c79ed7 (before the uncommitted build in this worktree's app/), from the
origin/main export the inventory's `fe` root points at; `diff` against `git show origin/main:app/src/clavia/chat/Composer.tsx`
is empty, and `git diff d9c79ed7 origin/main -- app/src` (origin/main is now 37ad5fb49) is empty too. The working files under app/ were never opened.

| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/legal_template_12.json | 12 | 12 | yes | names table legal_template, reached only through legal-template.l.conversation; searched the whole file for improve, rewrite and prompt: nothing this slice uses |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | yes | names table legal_template; searched the whole file for improve and rewrite: nothing this slice uses |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | yes | names table legal_template; searched the whole file for improve and rewrite: nothing this slice uses |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_49.json | 49 | 49 | yes | names table legal_template; searched the whole file for improve and rewrite: nothing this slice uses |
| be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json | 18 | 18 | yes | names table legal_template; searched the whole file for improve and rewrite: nothing this slice uses |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | yes | names table legal_template; searched the whole file for improve and rewrite: nothing this slice uses |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | yes | names table legal_template; searched the whole file for improve and rewrite: nothing this slice uses |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | yes | names table legal_template; searched the whole file for improve and rewrite: nothing this slice uses |
| be:entities/WORKFLOW_DEFINITION/6b04817441f6a14c91d040e4_0.json | 0 | 0 | yes | names table legal_template; searched the whole file for improve and rewrite: nothing this slice uses |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | yes | names table legal_template; searched the whole file for improve and rewrite: nothing this slice uses |
| fe:data/automationTypes.ts | n/a | n/a | yes | names `legal_template.properties_key` for template automations; no improve or rewrite |
| fe:data/bindings.ts | n/a | n/a | yes | maps `legalTemplate: 'legal_template'`; no improve or rewrite |
| fe:data/intakeActions.ts | n/a | n/a | yes | template-key matching for intake; no improve or rewrite |
| fe:clavia/chat/Composer.tsx | n/a | n/a | yes | added by reader: the chat box itself (textarea, its key handler, the `askbar` control row, send); the one place Improve Prompt and Cmd+J would live |
| fe:clavia/chat/composer-plus.css | n/a | n/a | yes | added by reader: the enterprise box's styles (+ menu, tool pills, attachments); no shake, crossfade, progress line or read-only style |
| fe:clavia/chat/CopilotDock.tsx | n/a | n/a | yes | added by reader: New Chat's real dock; mounts Composer with `copilot`, `mini` once a conversation starts |
| fe:clavia/chat/ThreadScreen.tsx | n/a | n/a | yes | added by reader: a conversation's docked Composer; refuses a send while Clavia is still answering, but leaves the box editable |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The chat box's control row (`askbar`) draws, in order, the + button, the tool pills, the model picker, then Stop or the mic and Send; there is no Improve Prompt control (no pencil, no "Improve Prompt" tooltip) in it, in the full box or the `mini` docked box. Grepped all of app/src at origin/main (`git grep -niE "improve prompt\|improvePrompt"` and "improve" in clavia/chat): zero hits. | chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why | fe:clavia/chat/Composer.tsx "<div className=\"askbar\">" · fe:clavia/chat/Composer.tsx "aria-label={cp ? 'Add attachments' : 'Add'}" · fe:clavia/chat/Composer.tsx "aria-label=\"Send message\"" | no |
| t.02 | The box's only key handler (the textarea's `onKeyDown`) handles Esc and Enter while dictating, the arrows, Enter, Tab and Esc in the "/" menu, Backspace at the start (eats the last pill) and Enter to send; it has no Cmd+J or Ctrl+J branch. Grepped all of app/src at origin/main for `KeyJ`, `key === 'j'` and `metaKey`: every `metaKey` test is elsewhere (Cmd+Enter to save or send in ClauseCard, CommentComposer, UploadVersionDialog and noteAudience; modifier skips in LiveDocEditor, PlaybookView and word/dev/DocumentView), none in the chat box, and no `KeyJ` or `key === 'j'` anywhere, and no document-level keydown listener in clavia/chat binds J. | chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why | fe:clavia/chat/Composer.tsx "onKeyDown={(e) => {" · fe:clavia/chat/Composer.tsx "if (e.key === 'Enter' && !e.shiftKey) {" | no |
| t.03 | Nothing rewrites the box's words: the text changes only by typing (`onChange` sets it), a "/" pick, dictation or a send that clears it; no function in app/src builds context, legal task, audience, instructions and output format, by rules or by a model call (grepped "five-part", "rewrite" and "improve" across app/src and backend/ at origin/main: hits are only Word add-in editing and review code). | chat-thread.improve-an-ask.r.a-rewrite-is-five-parts-as-prose | fe:clavia/chat/Composer.tsx "scan(e.target.value, e.target.selectionStart)" | no |
| t.04 | The box is never read-only: the textarea has no `readOnly` and no busy state of its own; the only working state on the row is Stop replacing Send while a reply is generating, and no progress line is drawn under the box (composer-plus.css has no such style). | chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why | fe:clavia/chat/Composer.tsx "{generating && onStop ? (" · fe:clavia/chat/Composer.tsx "rows={rows ?? (mini ? 1 : 2)}" | no |
| t.05 | No code keeps what the person wrote before a change to the box, so there is no point for Cmd+Z to go back to other than the textarea's own browser undo; the box's words are one `text` state and nothing else; grepped Composer.tsx for undo, original and before: nothing. | chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why | fe:clavia/chat/Composer.tsx "const [text, setText] = useState('')" | no |
| t.06 | The box tests "is there anything here" only for Send: `canSend` is typed words, a pill, or (enterprise box) a file, and Send is drawn off (or hidden in the enterprise box) when it is false; nothing shakes or says to write the question first. | chat-thread.c.there-is-something-to-send | fe:clavia/chat/Composer.tsx "const canSend = !!text.trim() \|\| sorted.length > 0" · fe:clavia/chat/Composer.tsx "disabled={!canSend \|\| (cp && !!files.held)}" | yes |
| t.07 | The box's words live only in Composer's own React state and are sent as one string by `onSend`; nothing writes them to a store, a history row or the server before the send, so a change to the box can collide with nobody, copies nothing and leaves no record. | chat-thread.history.none | fe:clavia/chat/Composer.tsx "const sent = onSend(m ? `${m} — ${words}` : words, extra)" | yes |
| t.08 | The box is drawn for anyone the conversation lets write and hidden for a person who may only read and comment, so whoever may write in it would be the one who may improve it. | chat-thread.improve-an-ask.k.who-may | fe:clavia/chat/ThreadScreen.tsx "hidden={!!chatCase && !chatCase.can.canSend}" | yes |
| t.09 | While a reply is still running the box stays editable; a send is refused with a toast ("Clavia is still answering") and the running reply is not touched, so anything done to the box's words leaves that turn alone. | chat-thread.improve-an-ask~chat-turn.s.running | fe:clavia/chat/ThreadScreen.tsx "toast('Clavia is still answering — send that once it lands.')" · fe:clavia/chat/CopilotDock.tsx "if (isGenerating) return false" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json's `json_paths` is empty; the box's words are never serialized before the send (t.07); no JSON path holds a prompt or a rewrite | 0 |
| used-by | grepped app/src and backend/ for any used-by edge naming a chat box, a prompt or a rewrite: none; the action holds no link | 0 |
| history | read chat-thread.history.none and Composer's writes: nothing writes before a send; a rewrite would write no row | 0 |
| timer | read Composer's timers (dictation, the token menu's blur `setTimeout`): none is a deadline for the box's words; the book's crossfade is drawing, not a timer (k.time) | 0 |
| shared-code | Composer.tsx is one component mounted by CopilotDock (New Chat), ThreadScreen (a conversation) and other ask boxes; a control added to its `askbar` shows in every mount unless gated | 1 |
| copy | chat-thread.improve-an-ask.k.copy is n/a; nothing copies the box's words anywhere | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | chat-thread.improve-an-ask (New Chat's and a conversation's box) | every other Composer mount (for example the Projects ask box) | n/a: not stored; one shared component, `app/src/clavia/chat/Composer.tsx` | an Improve Prompt control or a Cmd+J branch added to Composer's `askbar` and `onKeyDown` also appears in ask boxes outside part-1-chat, which screen.composer.improve does not name | screen.composer.improve | fe:clavia/chat/Composer.tsx "<div className=\"askbar\">" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why | Improve Prompt is drawn, third in the control row, never disabled, and shakes with a reason when it can do nothing | no Improve Prompt control is drawn anywhere | wrong-fact |
| d.02 | t.02 | chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why | Cmd+J runs it | the box's key handler has no Cmd+J branch | wrong-fact |
| d.03 | t.03 | chat-thread.improve-an-ask.r.a-rewrite-is-five-parts-as-prose | a rewrite is context, legal task, audience, instructions and output format, as prose with no headers | nothing rewrites the box's words | wrong-fact |
| d.04 | t.04 | chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why | while it runs: a working state on the icon, a progress line under the box, the box read-only; then a 600ms gold crossfade with the cursor at the start | the box is never read-only, and has no progress line, crossfade or highlight | wrong-fact |
| d.05 | t.05 | chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why | Cmd+Z straight afterwards restores what the person wrote | nothing keeps the words from before a change | wrong-fact |

## 7. Already true?
Answer: no
- The action does not exist in the code: no control (t.01), no Cmd+J (t.02), no rewrite (t.03), no working or read-only state (t.04), no restore point for Cmd+Z (t.05). What the book says about the box around it already holds: the box stores nothing and writes no history (t.07), only people who may write see it (t.08), and a running reply is not touched by what happens in the box (t.09).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Composer.tsx is one component shared by every ask box (h.01). Should Improve Prompt and Cmd+J show in every mount, or only in New Chat's box and a conversation's docked box, which is where screen.composer.improve puts it? | no | t.01, t.02 |
| o.02 | Cmd+J is the browser's own Downloads shortcut on macOS Chrome (Ctrl+J on Windows); the handler has to take the key only while the box has focus and stop the browser's action. Which key Windows uses (Ctrl+J) is not named in the book. | no | t.02 |
