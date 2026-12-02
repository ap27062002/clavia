# Gaps between the code and the target book

Made by `join.py`. Do not edit by hand: change `done/<part>.json` and run it again.

- Target book: `/Users/harshalkotti/Desktop/Legal brain/wt-main-latest/prd`
- As-built book: `none`
- Inventory: `/Users/harshalkotti/Desktop/Legal brain/wt-main-latest/prd-work/inventory.json`
- Made: 2026-11-29T07:38:31Z

**7 confirmed, 0 still to check, 2 dropped.**

## Counts

| severity | rows |
|---|---|
| normal | 7 |

| kind | rows |
|---|---|
| missing-action | 5 |
| rule-differs | 2 |

| slice | rows |
|---|---|
| slice.chat-thread-attach-context | 3 |
| slice.chat-thread-improve-an-ask | 1 |
| slice.chat-thread-tag-in-an-ask | 1 |
| slice.chat-thread-use-the-prompt-library | 2 |

| part | rows |
|---|---|
| part-1-chat | 7 |

## Confirmed: normal (7)

| id | kind | book id | target says | code does | source | slice |
|---|---|---|---|---|---|---|
| missing-action:chat-thread.attach-context | missing-action | chat-thread.attach-context | Attach files and sources to an ask from the Add menu. Pressing Add and bringing a file or source into the box from any origin: a disk, the Repository, SharePoint, Google Drive, OneDrive or Dropbox. It also holds the two rules about the bar and its menus as a whole, the order of the bar's controls and how every menu opens and takes the keyboard, because Add is the bar's first control and its menu is the first one a person opens. Started from: screen.composer.add. | The + menu of the chat box offers only Add photos & files, Upload folder and Add from SharePoint (plus the agent's tools). There is no Repository row or Repository picker (search, tabs, group headings with a dash, counted confirm), and no Google Drive, OneDrive or Dropbox row, so a file can be brought in from a disk or SharePoint only. | fe:clavia/chat/Composer.tsx "row('attach', 'Add photos & files', null" | slice.chat-thread-attach-context |
| missing-action:chat-thread.improve-an-ask | missing-action | chat-thread.improve-an-ask | Improve a half-written ask into the five-part shape. Pressing Improve Prompt, or Cmd+J, to have a half-written question rewritten into the five-part shape, and what the control says when it can do nothing. Started from: screen.composer.improve. | The chat box's bar holds +, the tool pills, the model picker, the mic and Send; there is no Improve Prompt control and no Cmd+J handler anywhere in app/src, so a half-written ask cannot be rewritten into the five-part shape. | fe:clavia/chat/Composer.tsx "@ for an agent and / for a skill, and the model picker" | slice.chat-thread-improve-an-ask |
| missing-action:chat-thread.tag-in-an-ask | missing-action | chat-thread.tag-in-an-ask | Tag a person or a resource at the cursor in an ask. Typing @, or pressing Tag, to tag a person in the thread or a resource at the cursor as the ask is written. Started from: screen.composer.tag. | There is no Tag control, and typing @ opens nothing: the trigger scan only listens for / (skills) because AGENTS_IN_CHAT is false, and when on, @ lists agents, not the people in the thread or resources. No @ menu of people and resources, no mirrored search line, no View all. | fe:clavia/chat/Composer.tsx "const AGENTS_IN_CHAT = false" | slice.chat-thread-tag-in-an-ask |
| missing-action:chat-thread.use-the-prompt-library | missing-action | chat-thread.use-the-prompt-library | Use, keep, share or delete a prompt in the prompt library. Opening Prompts to reuse a prompt, and keeping, editing, sharing or deleting one, including the offer to keep a sent message as a prompt. Started from: screen.composer.prompts. | No prompt library exists: no Prompts control in the chat box, no saved-prompt store in app/src or backend/entities, no share scopes, no delete card and no save offer after a sent message. The + menu lists sources, apps, Skills, Projects and Create only. | fe:clavia/chat/Composer.tsx "+ menu (sources that stay ticked, apps, Skills / Agents / Projects that" | slice.chat-thread-use-the-prompt-library |
| missing-action:chat-thread.use-the-prompt-library.r.editing-a-house-prompt-makes-the-persons-own-copy | missing-action | chat-thread.use-the-prompt-library.r.editing-a-house-prompt-makes-the-persons-own-copy | [decided] Editing one of the firm's prompts saves the person's own copy in its place: When a person edits a house prompt — one the firm ships rather than one they wrote — the system shall save their edit as their own copy and show it in that prompt's place for them, leaving the firm's prompt as it is for everybody else. A prompt saved with a blank name shall be named after its first sentence. | No house prompts and no prompt edit exist, so editing a firm prompt into the person's own copy, and naming a blank-named prompt after its first sentence, are not built. | fe:clavia/chat/Composer.tsx "+ menu (sources that stay ticked, apps, Skills / Agents / Projects that" | slice.chat-thread-use-the-prompt-library |
| rule-differs:chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard | rule-differs | chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard | [decided] When a menu or a picker in this feature opens, the system shall open it downward, and shall, where the window is too short, pin it to a place that fits and scroll inside itself rather than flipping upward; step back on Escape before it closes anything. | In the chat thread (an agent answers) the + menu always opens upward above +, and elsewhere it flips up when the window is short. Escape closes whatever is open at once rather than stepping back, and the + menu rows take no arrow keys (only the / list does). | fe:clavia/chat/Composer.tsx "menu always opens above +; ours below unless the window runs out" | slice.chat-thread-attach-context |
| rule-differs:chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | rule-differs | chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | [decided] put its controls in one order — Add, Tag, Improve Prompt, a flexible gap, Dictate, Send — with no labels and a tooltip on each, shall keep Send at the far right, and shall not move any control while the person types. | The thread's chat box still draws the model picker in the bar (ThreadScreen passes no noModel), has no Tag and no Improve Prompt control, and the mic is switched off (DICTATION = false), so the bar is +, pills, model picker, Send rather than the six decided controls. In the agent's chat box Send is drawn only once there is text (or a kept send), so Send appears and disappears as the person types, against Send staying fixed at the far right. | fe:clavia/chat/Composer.tsx "{!noModel && <div className=" | slice.chat-thread-attach-context |

## Dropped (2)

| id | reason |
|---|---|
| seed:f-2026-11-28-the-composer | the target row is a book question, not a code gap: feature-chat-composer.md says it is written at medium and owes full depth (picker read fails or empty, two people sharing one prompt at once, a prompt naming a deleted document, a Repository group larger than one read), so those cases have no rule yet; the composer's actions themselves are same as missing-action:chat-thread.attach-context, missing-action:chat-thread.tag-in-an-ask, missing-action:chat-thread.improve-an-ask and missing-action:chat-thread.use-the-prompt-library |
| seed:f-2026-11-28-the-prompt | the target row is a book question, not a code gap: the book has no prompt thing page and no create, update, delete, share or pin action for a prompt (prd/part-1-chat has no prompt thing page), so there is no target row to compare code against; the code part of it, that no prompt library is built, is same as missing-action:chat-thread.use-the-prompt-library |
