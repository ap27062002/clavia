---
id: chg.2026-11-30.use-the-prompt-library-as-built
kind: change
title: The prompt library as built follows the book
slice: slice.chat-thread-use-the-prompt-library
status: open
---

# The prompt library as built follows the book

## 1. Why
The PM's PRD of 2026-11-28 and her answers of 2026-11-30 ask for a prompt library in the chat box: use, keep, share and delete a prompt, Save as prompt, and the offer to keep a sent message. LB-1434 built it and LB-1562 redraws it; this change note keeps the book's text and names where the code still differs (d.01, d.02) and three case rows the new store makes stale (o.03).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.use-the-prompt-library | changed | part-1-chat/chat-thread/use-the-prompt-library.md | target text kept; the code must follow it; why: missing-action:chat-thread.use-the-prompt-library, t.01 |
| chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder | changed | part-1-chat/chat-thread/use-the-prompt-library.md | target text kept; the code must follow it; why: t.02, t.03 |
| chat-thread.use-the-prompt-library.r.editing-a-house-prompt-makes-the-persons-own-copy | changed | part-1-chat/chat-thread/use-the-prompt-library.md | target text kept; the code must follow it; why: t.04, missing-action:chat-thread.use-the-prompt-library.r.editing-a-house-prompt-makes-the-persons-own-copy |
| chat-thread.use-the-prompt-library.r.a-shared-prompt-is-shared-to-use-and-never-to-edit | changed | part-1-chat/chat-thread/use-the-prompt-library.md | target text kept; the code must follow it; why: t.05, t.06 |
| chat-thread.use-the-prompt-library.r.no-key-confirms-a-prompt-delete | changed | part-1-chat/chat-thread/use-the-prompt-library.md | target text kept; the code must follow it; why: t.07 |
| chat-thread.use-the-prompt-library.r.the-save-offer-comes-after-sending-and-once | changed | part-1-chat/chat-thread/use-the-prompt-library.md | target text kept; the code must follow it; why: t.08, t.09 |
| chat-thread.use-the-prompt-library.r.a-shared-copy-replaces-the-house-prompt-for-its-readers | changed | part-1-chat/chat-thread/use-the-prompt-library.md | target text kept; the code must follow it; why: t.10 |
| chat-thread.use-the-prompt-library.r.a-shared-prompt-says-what-the-reader-could-not-reach | changed | part-1-chat/chat-thread/use-the-prompt-library.md | target text kept; the code must follow it; why: d.01, o.02 |
| chat-thread.use-the-prompt-library.r.save-as-prompt-shows-once-the-box-holds-enough-words | changed | part-1-chat/chat-thread/use-the-prompt-library.md | target text kept; the code must follow it; why: t.12 |
| chat-thread.use-the-prompt-library.r.a-prompt-is-saved-only-with-a-name | changed | part-1-chat/chat-thread/use-the-prompt-library.md | target text kept; the code must follow it; why: t.13, d.02 |
| chat-thread.use-the-prompt-library.r.the-prompt-window-turns-over-for-sharing | changed | part-1-chat/chat-thread/use-the-prompt-library.md | target text kept; the code must follow it; why: t.15 |
| chat-thread.use-the-prompt-library.r.each-prompt-change-says-so-in-a-toast | changed | part-1-chat/chat-thread/use-the-prompt-library.md | target text kept; the code must follow it; why: t.16 |
| chat-thread.use-the-prompt-library.k.server-check | changed | part-1-chat/chat-thread/use-the-prompt-library.md | the n/a reason predates the prompt store; its rule is decided in decide-cases (o.03); why: d.03, t.17 |
| chat-thread.use-the-prompt-library.k.changed-while-open | changed | part-1-chat/chat-thread/use-the-prompt-library.md | the n/a reason predates the prompt store; its rule is decided in decide-cases (o.03); why: d.04, t.18 |
| chat-thread.use-the-prompt-library.k.part-done | changed | part-1-chat/chat-thread/use-the-prompt-library.md | the n/a reason predates the prompt store; its rule is decided in decide-cases (o.03); why: d.05, t.19 |
| chat-thread.use-the-prompt-library~chat-turn.s.running | changed | part-1-chat/chat-thread/use-the-prompt-library.md | target text kept; the part-way row as the book has it, the code must follow it; why: missing-action:chat-thread.use-the-prompt-library |
| chat-thread.use-the-prompt-library.k.who-may | changed | part-1-chat/chat-thread/use-the-prompt-library.md | target text kept; the case row as the book has it, the code must follow it; why: missing-action:chat-thread.use-the-prompt-library |
| chat-thread.use-the-prompt-library.k.same-time | changed | part-1-chat/chat-thread/use-the-prompt-library.md | target text kept; the case row as the book has it, the code must follow it; why: missing-action:chat-thread.use-the-prompt-library |
| chat-thread.use-the-prompt-library.k.copy | changed | part-1-chat/chat-thread/use-the-prompt-library.md | target text kept; the case row as the book has it, the code must follow it; why: missing-action:chat-thread.use-the-prompt-library |
| chat-thread.use-the-prompt-library.k.outside-must-not-hold | changed | part-1-chat/chat-thread/use-the-prompt-library.md | target text kept; the case row as the book has it, the code must follow it; why: missing-action:chat-thread.use-the-prompt-library |
| chat-thread.use-the-prompt-library.k.confirm-first | changed | part-1-chat/chat-thread/use-the-prompt-library.md | target text kept; the case row as the book has it, the code must follow it; why: missing-action:chat-thread.use-the-prompt-library |
| chat-thread.use-the-prompt-library.k.outside | changed | part-1-chat/chat-thread/use-the-prompt-library.md | target text kept; the case row as the book has it, the code must follow it; why: missing-action:chat-thread.use-the-prompt-library |
| chat-thread.use-the-prompt-library.k.time | changed | part-1-chat/chat-thread/use-the-prompt-library.md | target text kept; the case row as the book has it, the code must follow it; why: missing-action:chat-thread.use-the-prompt-library |
| chat-thread.use-the-prompt-library.k.empty-input | changed | part-1-chat/chat-thread/use-the-prompt-library.md | target text kept; the case row as the book has it, the code must follow it; why: missing-action:chat-thread.use-the-prompt-library |
| chat-thread.use-the-prompt-library.k.deleted-link | changed | part-1-chat/chat-thread/use-the-prompt-library.md | target text kept; the case row as the book has it, the code must follow it; why: missing-action:chat-thread.use-the-prompt-library |
| chat-thread.use-the-prompt-library.t.who-has-access | changed | part-1-chat/chat-thread/use-the-prompt-library.md | target text kept; the screen text as the book has it, the code must follow it; why: missing-action:chat-thread.use-the-prompt-library |
| chat-thread.use-the-prompt-library.t.nobody-yet | changed | part-1-chat/chat-thread/use-the-prompt-library.md | target text kept; the screen text as the book has it, the code must follow it; why: missing-action:chat-thread.use-the-prompt-library |
| chat-thread.use-the-prompt-library.t.house-delete | changed | part-1-chat/chat-thread/use-the-prompt-library.md | target text kept; the screen text as the book has it, the code must follow it; why: missing-action:chat-thread.use-the-prompt-library |
| chat-thread.use-the-prompt-library.t.own-delete | changed | part-1-chat/chat-thread/use-the-prompt-library.md | target text kept; the screen text as the book has it, the code must follow it; why: missing-action:chat-thread.use-the-prompt-library |
| chat-thread.use-the-prompt-library.t.delete-toast | changed | part-1-chat/chat-thread/use-the-prompt-library.md | target text kept; the screen text as the book has it, the code must follow it; why: missing-action:chat-thread.use-the-prompt-library |
| chat-thread.use-the-prompt-library.t.toasts | changed | part-1-chat/chat-thread/use-the-prompt-library.md | target text kept; the screen text as the book has it, the code must follow it; why: missing-action:chat-thread.use-the-prompt-library |
| chat-thread.use-the-prompt-library.t.who-can-use | changed | part-1-chat/chat-thread/use-the-prompt-library.md | target text kept; the screen text as the book has it, the code must follow it; why: missing-action:chat-thread.use-the-prompt-library |
| chat-thread | changed | part-1-chat/chat-thread/00-about.md | target text kept (its actions table names chat-thread.use-the-prompt-library); the code must follow it; why: missing-action:chat-thread.use-the-prompt-library, t.01 |
| screen.composer.prompts | changed | screens/part-1-chat.md | target text kept; the code must follow it; why: missing-action:chat-thread.use-the-prompt-library, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-30.use-the-prompt-library-as-built
why: the prompt library is built from the book; the code follows the target text, and three case rows need rules now a prompt is stored
decisions: []
added: []
changed: [chat-thread, screen.composer.prompts, chat-thread.use-the-prompt-library, chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder, chat-thread.use-the-prompt-library.r.editing-a-house-prompt-makes-the-persons-own-copy, chat-thread.use-the-prompt-library.r.a-shared-prompt-is-shared-to-use-and-never-to-edit, chat-thread.use-the-prompt-library.r.no-key-confirms-a-prompt-delete, chat-thread.use-the-prompt-library.r.the-save-offer-comes-after-sending-and-once, chat-thread.use-the-prompt-library.r.a-shared-copy-replaces-the-house-prompt-for-its-readers, chat-thread.use-the-prompt-library.r.a-shared-prompt-says-what-the-reader-could-not-reach, chat-thread.use-the-prompt-library.r.save-as-prompt-shows-once-the-box-holds-enough-words, chat-thread.use-the-prompt-library.r.a-prompt-is-saved-only-with-a-name, chat-thread.use-the-prompt-library.r.the-prompt-window-turns-over-for-sharing, chat-thread.use-the-prompt-library.r.each-prompt-change-says-so-in-a-toast, chat-thread.use-the-prompt-library.k.server-check, chat-thread.use-the-prompt-library.k.changed-while-open, chat-thread.use-the-prompt-library.k.part-done, chat-thread.use-the-prompt-library~chat-turn.s.running, chat-thread.use-the-prompt-library.k.who-may, chat-thread.use-the-prompt-library.k.same-time, chat-thread.use-the-prompt-library.k.copy, chat-thread.use-the-prompt-library.k.outside-must-not-hold, chat-thread.use-the-prompt-library.k.confirm-first, chat-thread.use-the-prompt-library.k.outside, chat-thread.use-the-prompt-library.k.time, chat-thread.use-the-prompt-library.k.empty-input, chat-thread.use-the-prompt-library.k.deleted-link, chat-thread.use-the-prompt-library.t.who-has-access, chat-thread.use-the-prompt-library.t.nobody-yet, chat-thread.use-the-prompt-library.t.house-delete, chat-thread.use-the-prompt-library.t.own-delete, chat-thread.use-the-prompt-library.t.delete-toast, chat-thread.use-the-prompt-library.t.toasts, chat-thread.use-the-prompt-library.t.who-can-use]
removed: []
```

### part-1-chat/chat-thread/use-the-prompt-library.md, 2. Rules

#### chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder · Using a prompt fills the box, closes the library and selects the first placeholder
**When** a person clicks a row in the prompt library, **the system shall** put that prompt in the box, close the library, and select the first placeholder in it, so the next thing they type replaces it. Pinned prompts **shall** sit above a divider and the rest below, each row one line, with edit, delete and pin appearing on hover; a pin or an unpin **shall** be remembered and confirmed with a toast.

#### chat-thread.use-the-prompt-library.r.editing-a-house-prompt-makes-the-persons-own-copy · Editing one of the firm's prompts saves the person's own copy in its place
**When** a person edits a house prompt — one the firm ships rather than one they wrote — **the system shall** save their edit as their own copy and show it in that prompt's place for them, leaving the firm's prompt as it is for everybody else. A prompt is saved only with a name (chat-thread.use-the-prompt-library.r.a-prompt-is-saved-only-with-a-name).

#### chat-thread.use-the-prompt-library.r.a-shared-prompt-is-shared-to-use-and-never-to-edit · A prompt is Only me, Restricted or Everyone, and nobody it reaches may edit it or reach it by a link
**The system shall** give every prompt one of three scopes — Only me, which is the default; Restricted to named people; or Everyone at the workspace — set from a row inside the prompt's own window rather than a window stacked on it. **The system shall** show, for Restricted, a Who has access list naming the Owner and each person by name and email, with no Can use label and a remove beside each, **and shall** keep that list when the scope goes back to Only me. **The system shall not** let anybody a prompt is shared with edit it, and **shall not** offer a link to anybody outside the firm.

#### chat-thread.use-the-prompt-library.r.no-key-confirms-a-prompt-delete · The delete card names the prompt, focuses Cancel, and no key confirms it
**When** a person asks to delete a prompt, **the system shall** show a card of its own naming that prompt, with focus on Cancel, **and shall** word it differently for the person's own prompt, which goes for good, and for a house prompt, which goes for that person only. **The system shall not** let any key confirm the delete: Escape **shall** cancel, Return **shall** do nothing, and a click on the backdrop **shall** cancel. **When** the delete is taken, **the system shall** confirm it with a toast. The card's words **shall** be the prototype's: the title Delete “<name>”?, the body It goes off your shelf for good. This cannot be undone. for the person's own prompt and It goes off your shelf. It stays with everyone else. for a house prompt, the buttons Cancel and a red Delete prompt, and the toast “<name>” removed from your prompts. (chat-thread.use-the-prompt-library.t.own-delete, chat-thread.use-the-prompt-library.t.house-delete).

#### chat-thread.use-the-prompt-library.r.the-save-offer-comes-after-sending-and-once · Nothing offers to save a prompt until a message is sent, and then once per session, on a message long enough and new
**While** the person is writing, **the system shall not** put a save control beside Send, and **shall not** signal anything beyond the Save as prompt button after Improve Prompt (chat-thread.use-the-prompt-library.r.save-as-prompt-shows-once-the-box-holds-enough-words). **When** a message is sent, **the system shall** fade in a small grey offer to keep it as a prompt under that message, with a dismiss beside it, **only** for the first message in the session of at least 22 characters and at least 4 words that is not already in the library. **When** the person accepts, **the system shall** open the create window with that message filled in. **When** the person accepts the offer, **the system shall** retire it for good. **When** the person dismisses it, **the system shall** offer it again after three weeks, on the next message that passes the same two tests, and **shall** go on doing so until it is accepted.

#### chat-thread.use-the-prompt-library.r.a-shared-copy-replaces-the-house-prompt-for-its-readers · A shared copy of a house prompt replaces the firm's prompt for everybody it reaches, and nobody is gated from doing it
**When** a person shares their edited copy of a house prompt beyond Only me, **the system shall** show that copy in the firm's prompt's place in the library of every person it reaches, so no library ever holds two rows of one name, **and shall not** test who the sharer is: any person on the legal side may do it, whatever their level, and the last share to go out is the one everybody sees.

#### chat-thread.use-the-prompt-library.r.a-shared-prompt-says-what-the-reader-could-not-reach · A reply to a shared prompt names what the reader could not open, and why
**When** a reply is given to a prompt somebody else shared, and the prompt named a playbook, a matter or a document the reader may not open, **the system shall** name in the reply what it could not reach and why, so the reader can tell an answer that ran thin from one that was blocked, **and shall not** widen what they may read: their own permissions still decide, as they do everywhere.

#### chat-thread.use-the-prompt-library.r.save-as-prompt-shows-once-the-box-holds-enough-words · Save as prompt shows after Improve Prompt once the box holds 20 characters, and opens New prompt with the box's words
**Where** the box is the one Clavia's agent answers in and its bar is not docked under a conversation, **the system shall** show Save as prompt after Improve Prompt once the box holds 20 characters or more, counted after trimming, **and shall** hide it while the box's words, trimmed, are already the body of a prompt in the person's library. **The system shall not** show it on the docked bar. **When** the person presses it, **the system shall** open the prompt window as New prompt with the box's words as its body.

#### chat-thread.use-the-prompt-library.r.a-prompt-is-saved-only-with-a-name · Create and Save stay greyed until the Name holds text, and no name is made up
**While** the prompt window's Name holds no text but spaces, **the system shall** keep Create (New prompt) or Save (Edit prompt) greyed, **and shall not** make up a name. **When** Write with AI or Edit with AI fills the prompt, **the system shall not** fill or suggest the Name: the person types it.

#### chat-thread.use-the-prompt-library.r.the-prompt-window-turns-over-for-sharing · One prompt window creates and edits, its share control turns the same window over, and Escape steps back
**When** the prompt window opens, **the system shall** title it New prompt or Edit prompt, with a borderless Name, the prompt in a box with Write with AI (empty body) or Edit with AI (body with text) at its foot, and a foot holding the share control (the scope, Only me to begin with, and a chevron), Cancel and Create or Save. **When** the person presses the share control, **the system shall** turn the same window to Who can use this prompt? with Only me, Restricted and Everyone at <the workspace>; **when** they pick Restricted, **the system shall** turn it to the people screen, with Add people by name or email, a Who has access list that starts with the owner's row, and, while nobody is added, Only you can use this prompt for now. Add the people who should have it. **When** the person presses Escape, **the system shall** step back one screen at a time before it closes the window, and Cmd+Return **shall** save from the first screen.

#### chat-thread.use-the-prompt-library.r.each-prompt-change-says-so-in-a-toast · A create, a save, a pin, an unpin and Write or Edit with AI each say so in a toast
**When** a prompt is created, saved, pinned or unpinned, or Write with AI or Edit with AI finishes, **the system shall** show a toast: Prompt created., Prompt saved., Pinned to the top., Unpinned., Prompt written and Prompt updated, in that order.

### part-1-chat/chat-thread/use-the-prompt-library.md, 5. People part way through

| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.use-the-prompt-library~chat-turn.s.running | chat-turn.s.running | keep | a reply still running is untouched. Everything this action does happens in the box below it — attaching a chip, tagging at the cursor, a rewrite, opening the library, keeping a prompt — and none of it reaches a turn, so the reply goes on drawing into its own position while the person writes the next ask over it. Two things follow and are deliberate: Improve Prompt runs while a reply is still landing, because it rewrites what is in the box and not anything the reply touches; and the save-prompt offer under the message that started that reply is drawn as soon as the message is sent, not when the reply ends | chat-thread.use-the-prompt-library.r.the-save-offer-comes-after-sending-and-once | decided | pm:request-2026-11-28-chat-composer-and-prompts.md "Once a conversation starts, the composer docks: Add, Improve Prompt and the Prompt Library move to a line underneath, and the box keeps the text, the mic and Send." |

### part-1-chat/chat-thread/use-the-prompt-library.md, 6. Other cases

k.server-check, k.changed-while-open and k.part-done keep their book text here; their rules are decided in decide-cases (o.03).

| id | case | rule, example or reason |
|---|---|---|
| chat-thread.use-the-prompt-library.k.who-may | who-may | chat-thread.use-the-prompt-library.r.a-shared-prompt-is-shared-to-use-and-never-to-edit |
| chat-thread.use-the-prompt-library.k.same-time | same-time | n/a: nothing is stored, so two people cannot write over each other; dec.2026-11-28.a-prompt-is-one-record-with-an-audience answered q.chat-composer-what-a-saved-prompt-is-stored-as, so one record with an audience is what two writers will contend over, and this becomes a real case once that record exists |
| chat-thread.use-the-prompt-library.k.copy | copy | chat-thread.use-the-prompt-library.r.editing-a-house-prompt-makes-the-persons-own-copy |
| chat-thread.use-the-prompt-library.k.outside-must-not-hold | outside-must-not-hold | n/a: nothing is sent out of the workspace by this action, and no link to a prompt exists for anybody outside the firm |
| chat-thread.use-the-prompt-library.k.changed-while-open | changed-while-open | n/a: nothing is stored, so nothing can change under an open window, and the sharing screens keep the draft while they step back and forth |
| chat-thread.use-the-prompt-library.k.server-check | server-check | n/a: there is no server in this feature, dec.2026-11-28.a-prompt-is-one-record-with-an-audience settled that there is a record for a scope to be written on and a server to check, and nothing checks it yet |
| chat-thread.use-the-prompt-library.k.confirm-first | confirm-first | chat-thread.use-the-prompt-library.r.no-key-confirms-a-prompt-delete |
| chat-thread.use-the-prompt-library.k.part-done | part-done | n/a: nothing writes, so nothing can stop half written |
| chat-thread.use-the-prompt-library.k.outside | outside | n/a: nothing leaves the workspace; a prompt is shared only inside the firm, with no link for anybody outside it |
| chat-thread.use-the-prompt-library.k.time | time | chat-thread.use-the-prompt-library.r.the-save-offer-comes-after-sending-and-once |
| chat-thread.use-the-prompt-library.k.empty-input | empty-input | chat-thread.use-the-prompt-library.r.a-prompt-is-saved-only-with-a-name |
| chat-thread.use-the-prompt-library.k.deleted-link | deleted-link | chat-thread.use-the-prompt-library.r.a-shared-prompt-says-what-the-reader-could-not-reach |

### part-1-chat/chat-thread/use-the-prompt-library.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-thread.use-the-prompt-library.t.who-has-access | screen.composer.prompt-people | each person's name and email on the Who has access list, with no Can use label (Can use until 2026-11-30; pm:answers.md "OK") | right: a person a prompt is shared with may use it and may not edit it, which the rule says and the row need not; it is one record they read, per dec.2026-11-28.a-prompt-is-one-record-with-an-audience | chat-thread.use-the-prompt-library.r.a-shared-prompt-is-shared-to-use-and-never-to-edit | yes |
| chat-thread.use-the-prompt-library.t.nobody-yet | screen.composer.prompt-people | Only you can use this prompt for now. Add the people who should have it., when Restricted has no people on it (the PRD's Nobody yet - choose who) | right: the scope is set and the list is empty, so the prompt reaches nobody but its owner, and the line says to pick somebody rather than claiming it is shared. The list it fills is the one record's audience, per dec.2026-11-28.a-prompt-is-one-record-with-an-audience | chat-thread.use-the-prompt-library.r.a-shared-prompt-is-shared-to-use-and-never-to-edit | yes |
| chat-thread.use-the-prompt-library.t.house-delete | screen.composer.prompt-delete | It goes off your shelf. It stays with everyone else. | right, and the reason the card has two wordings: a house prompt is the firm's, so one person's delete cannot take it from everybody | chat-thread.use-the-prompt-library.r.no-key-confirms-a-prompt-delete | yes |
| chat-thread.use-the-prompt-library.t.own-delete | screen.composer.prompt-delete | Delete “<name>”? over It goes off your shelf for good. This cannot be undone., with Cancel and a red Delete prompt | right: the person's own prompt is deleted for good | chat-thread.use-the-prompt-library.r.no-key-confirms-a-prompt-delete | yes |
| chat-thread.use-the-prompt-library.t.delete-toast | screen.composer.prompt-delete | “<name>” removed from your prompts. | right: shown once the delete is taken | chat-thread.use-the-prompt-library.r.no-key-confirms-a-prompt-delete | yes |
| chat-thread.use-the-prompt-library.t.toasts | screen.composer.prompt-save | Prompt created., Prompt saved., Pinned to the top., Unpinned., Prompt written, Prompt updated | right: each after the change it names | chat-thread.use-the-prompt-library.r.each-prompt-change-says-so-in-a-toast | yes |
| chat-thread.use-the-prompt-library.t.who-can-use | screen.composer.prompt-share | Who can use this prompt?, over Only me (Nobody else can see it), Restricted (Only the people you choose) and Everyone at <the workspace> (Anyone signed in to your workspace) | right: the three scopes | chat-thread.use-the-prompt-library.r.the-prompt-window-turns-over-for-sharing | yes |

### screens/part-1-chat.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.composer.prompts | Prompts ⌄, plain words with a chevron, under the box (proto:chat-input-v1/chat-input.html "Search prompts" is its list's search); on the docked line it keeps its mark | under the box, on the docked line once a conversation has started | chat-thread.use-the-prompt-library | anyone who may chat | pm:request-2026-11-28-chat-composer-and-prompts.md "Pinned prompts sit above a divider and the rest below it." |
