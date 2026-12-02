---
slice: slice.chat-thread-attach-context
kind: decision-review
round: 2
reviewer: decision-reviewer (fresh agent; wrote no decision and no question of this slice)
judged: c89701112847074c441a4646826367d4297b5868bddb454a44ad4044554fa593
skill_version: git:37cdd11a5 files:882d9a07
---

# Decision review, round 2: slice.chat-thread-attach-context

| measure | count |
|---|---|
| outcomes checked | 12 |
| reference quotes opened | 9 |
| two-way doors re-tested | 4 |
| pre-mortems written | 12 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| dec.2026-11-29.a-docked-menu-sits-just-above-its-line | no, where a menu is drawn is browser layout; nothing is saved | no, an open conversation only draws its next menu a line higher; nothing written or sent changes | no, nothing is removed | no, opening a menu sends nothing | no, nothing is charged | no, the same rows show; no personal data is read or shown anew | no, the same people see the same menu |
| dec.2026-11-29.backspace-takes-off-the-chip-added-last | no, the arrival order lives only in the unsent box in the browser | no, an unsent box is not saved; a file chip still going up leaves the message as with its own remove button | no, the chip leaves the unsent message; the file stays where it was (may_change_if now names q.chat-thread-attach-context-upload-on-pick option 3) | no, nothing leaves the box until Send | no, nothing is charged | no, no personal data is kept, sent or shown anew | no, the same people write and attach |
| dec.2026-11-29.tag-moves-to-the-docked-line-with-add | no, a control's place is layout | no, the next draw shows Tag on the line; nothing written or sent changes | no, nothing is removed | no, Tag fills the person's own unsent box | no, nothing is charged | no, the @ menu shows what it shows undocked | no, who may use Tag stays with q.chat-composer-who-may-use-the-bar-controls |
| dec.2026-11-29.the-decided-bar-reaches-every-box | no, which controls a box draws is layout; the Projects box, where an Add could keep a file on a project, is no longer in the pick | no, the three boxes already draw this bar; the next draw is the same with no mic | no, nothing is removed | no, Dictate is drawn in no box (fe:clavia/chat/Composer.tsx "const DICTATION = false"), so no audio leaves the browser | no, nothing is charged | no, no new data, store or recipient in the three boxes; requester rows stay with their questions | no, the three boxes are written in by lawyers and legal admins the action pages already name; requester boxes wait on q.chat-composer-who-may-use-the-bar-controls |

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | dec.2026-11-29.the-decided-bar-reaches-every-box | wrong-door | round 1: the Projects box gained Dictate, a send to the browser maker's speech service. Re-check: rule_text now says "**Until** dictation is decided (feat.chat-composer.scope.dictation), **the system shall** draw Dictate in no box", the pick drops the Projects box, and fe:clavia/chat/Composer.tsx "const DICTATION = false" matches; the sends and privacy tests are now no | yes | fixed |
| rv1.02 | dec.2026-11-29.the-decided-bar-reaches-every-box | pick-lands-nowhere | round 1: the Projects box's Add had no home. Re-check: the rule names only "New Chat, a conversation or Build with AI", and the Projects box now lands in questions.md q.chat-thread-attach-context-projects-box (blocks chat-thread.attach-context.k.which-boxes) | yes | fixed |
| rv1.03 | dec.2026-11-29.backspace-takes-off-the-chip-added-last | unclear | re-check: may_change_if now says "or the PM answers q.chat-thread-attach-context-upload-on-pick by taking a file off the workspace when it leaves the box, which makes Backspace on a file a delete of a stored file and sends this case back" | no | fixed |
| rv1.04 | dec.2026-11-29.a-docked-menu-sits-just-above-its-line | unclear | re-check: rule_text now says "the @ menu opened by typing @ in a docked box opens at the cursor, as in any box, pinned to fit and scrolling inside itself where the room is short" | no | fixed |
| rv1.05 | q.chat-thread-attach-context-repository-row-for-non-legal | unclear | re-check: step 3 of both cards now says "The ruling was given for Use template, not for the chat Add menu: please confirm it reaches chat too" (questions.md, q.chat-thread-attach-context-repository-row-for-non-legal and q.chat-composer-who-may-use-the-bar-controls) | no | fixed |
| rv2.01 | q.chat-thread-attach-context-projects-box | quote-does-not-say-it | the ask says "Its Add menu today holds one row, Upload file" and option 1 is "an Add whose only row is Upload file", but the same no-copilot branch of fe:clavia/chat/Composer.tsx draws, after "toast('File upload comes with the Vault, in a later phase.')", the rows `SRC_LABEL = { web: 'Web search', deep: 'Deep research' }`, a "Use" section with "cascadeWrap('skills', 'skills', 'Skills'" and "cascadeWrap('projects', 'project', 'Projects'", and a "Create" section that adds pills. So "keep as built" would keep Web search, Deep research, the Skills and Projects pickers and the Create rows in a box with no agent behind it, which the card never shows the PM. The card must list the whole built menu, and option 1 must say which of those rows stay. Re-check after the main session's fix: the ask, option 1, recommended and steps 1, 4, 5, 9 now list Upload file (attaching nothing), the Web search and Deep research ticks, Use with Skills and Projects, and Create pills, which is the whole no-copilot branch (Agents is hidden by fe:clavia/chat/Composer.tsx "const AGENTS_IN_CHAT = false") | yes | fixed |

## Pre-mortems
- It is 3 months later and dec.2026-11-29.a-docked-menu-sits-just-above-its-line failed. The likely reason: on a 600 px window the room above the line is a sliver. Guard: the menu scrolls inside itself and the proof uses a short window; the typed @ menu now has its own clause. Guarded.
- It is 3 months later and dec.2026-11-29.backspace-takes-off-the-chip-added-last failed. The likely reason: a person lost a long upload with one Backspace, or the PM picked upload option 3 and Backspace deleted a stored file. Guard: Backspace acts only at the very start with no selection, and may_change_if now names the upload question. Guarded.
- It is 3 months later and dec.2026-11-29.tag-moves-to-the-docked-line-with-add failed. The likely reason: the PM meant only three controls on the docked line. Guard: may_change_if names exactly that; layout only. Guarded.
- It is 3 months later and dec.2026-11-29.the-decided-bar-reaches-every-box failed. The likely reason: a new screen mounted the composer and drew the bar with nobody deciding who uses it there, or DICTATION was flipped to true by a dev without the privacy ruling. Guard: the rule names three boxes and says Dictate is drawn in no box until feat.chat-composer.scope.dictation is decided, so a proof that sees a mic fails. Guarded.
- It is 3 months later and q.chat-composer-who-may-use-the-bar-controls failed. The likely reason: the PM's Use template ruling was read as covering chat. Guard: step 3 now asks the PM to confirm it reaches chat; default wait. Guarded.
- It is 3 months later and q.chat-composer-load-in-numbers failed. The likely reason: engineering gave a cap with no rule for past the cap. Guard: step 9 asks for what the picker does past the cap. Guarded.
- It is 3 months later and q.chat-thread-attach-context-repository-row-for-non-legal failed. The likely reason: the PM answered for Use template only. Guard: the confirm note in step 3. Guarded.
- It is 3 months later and q.chat-thread-attach-context-repository-copy-readers failed. The likely reason: a shared conversation kept a link that opened the copy. Guard: option 1 shows the chip without opening the file, and the proof checks a refused fetch. Guarded.
- It is 3 months later and q.chat-thread-attach-context-upload-on-pick failed. The likely reason: files picked by mistake were kept with personal data. Guard: law or privacy test is yes and the default is wait. Guarded.
- It is 3 months later and q.chat-thread-attach-context-attachment-readers failed. The likely reason: files uploaded under the old wide scope stay readable after the new scope ships. Guard: the wait default holds the build; the part-way case is for the PM to weigh. Partly guarded.
- It is 3 months later and q.chat-thread-attach-context-cloud-pickers failed. The likely reason: the book names six origins and the menu shows two. Guard: the recommended option says the book will say so. Guarded.
- It is 3 months later and q.chat-thread-attach-context-projects-box failed. The likely reason: the PM picked "keep as built" thinking the box holds only Upload file, and it shipped Web search, Deep research, Skills, Projects and Create rows in a box no agent answers. Guard: the card now lists every built row and option 1 says none reaches an agent (rv2.01 fixed); default wait. Guarded.
