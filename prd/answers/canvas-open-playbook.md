---
id: book.answer-canvas-open-playbook
kind: generated
title: What happens when someone does this: Open a playbook in the canvas
status: generated
---

# What happens when: Open a playbook in the canvas

Action `canvas.open-playbook`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/canvas/open-playbook.md](../part-1-chat/canvas/open-playbook.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "the carded thing's name, with a line under it" on One reply (at most one per reply, under the words); "Edit with chat" on The canvas (a playbook canvas's header, and only while it is full screen from a list. Only the owner sees it; for anyone else it is not drawn at all); "the playbook's card under a reply" on Playbook chat (a reply that built or changed the playbook); "Edit with Chat" on Playbooks list (a row's menu; only for an editor of the playbook, and not on an archived one); "no words: nobody presses it" on Playbooks list (other part: part-2-playbooks. `event: auto`. Opening /playbooks/:id — by a link, a reload or the list — puts that playbook in the canvas, full screen and marked as from a list); "the playbook's name, and the rest of its row" on Playbooks list (each row of the table); "View" on Playbooks list (a row's menu, first, on every row); "the item's own name" on One project's own page (other part: part-8-projects. One item of a project's list, when that item is a playbook); "Open <the thing's name> (the aria-label)" on One conversation (the header, and only while this conversation has carded something); the Playbook kind on Canvas kinds; the a playbook, opened beside the conversation kind on What a card under a reply leads to.
- **Where the code starts it:** `screen.bot-turn.artifact-card`, `screen.thread-screen.artifact-shortcut`, `screen.canvas.edit-with-chat`, `screen.playbooks-list-screen.open-playbook`, `screen.project-page.open-playbook`, `screen.playbook-chat.reply-card`.
- **Its own rules:** 5 (1 decided, 4 today).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** canvas.l.playbook → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Puts a playbook in the canvas: beside a conversation when it is opened from a turn's card or the
thread header's shortcut, or full screen over a list when it is opened from the Playbooks address,
from the playbook's link or from a project page's own item. It writes the kind, the handle, the page it belongs to and whether it came
from a list, and it always starts at the latest version. What the panel then draws is the live
playbook editor, which is part-2-playbooks and not written.

(from [part-1-chat/canvas/open-playbook.md](../part-1-chat/canvas/open-playbook.md))

## 2. Rules it follows

#### canvas.open-playbook.r.ties-the-canvas-to-the-page-it-opened-on · A playbook canvas belongs to the page it was opened on
**When** a playbook is opened in the canvas, **the system shall** record the address the router is on at that moment as the page the canvas belongs to, so the canvas lives beside that one conversation or that one list and is closed by a move to any other page.
- Status: today.
- Example canvas.open-playbook.x.ties-the-canvas-to-the-page-it-opened-on: Given Priya is reading conversation C1, whose address is `/chat/ses-nda`; a bot turn in C1 cards playbook PB-1. When Priya clicks the card, and then opens conversation C2 from the rail. Then PB-1 opens beside C1, with `/chat/ses-nda` recorded as the page it belongs to; moving to C2 closes the canvas, because C2's address is not the one recorded; nothing is carried into C2, so C2 opens with no canvas even though it is the same playbook's chat; read back: pressing Back to `/chat/ses-nda` shows C1 with no canvas beside it, because nothing kept the one that was open.

#### canvas.open-playbook.r.always-starts-at-the-latest-version · Opening a playbook always starts at the latest version
**When** a playbook is opened in the canvas, **the system shall** put the version being read back to the latest, so a person who was reading an older version of one playbook and then opens another is not left on a version number that belongs to the one before. The owner then sees the latest; anyone else is shown the published version, until they pick another from the version list.
- Status: today.
- Example canvas.open-playbook.x.always-starts-at-the-latest-version: Given playbook PB-1 is in the canvas and Priya has picked version 3 of its five from the version menu; the same conversation has a later turn carding playbook PB-2. When Priya clicks the card for PB-2. Then PB-2 opens at its own latest version; the read-only mark that version 3 of PB-1 put on the canvas is gone; nothing remembers that PB-1 was being read at version 3; read back: the version tag on PB-2's header reads PB-2's newest version number.

#### canvas.open-playbook.r.a-list-opens-it-full-screen · Opened from a list, a playbook takes the whole view and remembers the list
**When** a playbook is opened from the Playbooks address, from its link `/playbooks/<name>/details`, or from a project page's own item, **the system shall** open it full screen over the list and mark it as having come from a list, so the header shows a way back instead of the kind mark, closing it returns to the Playbooks list, and the full-screen control is not drawn at all — for the owner, Edit with Chat is drawn in its place, as a separate control of its own. **If** the playbook was just deleted from this list, and the list still hides it, **then the system shall** not open it and shall go to the Playbooks list instead. A delete has had no Undo since 2026-11-14 (feat.playbooks-archive-and-delete.scope.undo).
- Status: today.
- Example canvas.open-playbook.x.a-list-opens-it-full-screen: Given Priya is on the Playbooks list. When Priya opens playbook PB-1, so the address becomes `/playbooks/PB-1`. Then PB-1 fills the view, with the list behind it; the header shows a back arrow rather than the playbook mark, and Close goes back to the Playbooks list; the full-screen control is not on the header at all, because the canvas is already full screen and came from a list; Priya owns PB-1, so Edit with Chat is there instead; read back: reloading `/playbooks/PB-1` opens PB-1 full screen over the list again.

#### canvas.open-playbook.r.edit-with-chat-moves-the-canvas-to-the-conversation · Edit with Chat moves the canvas from the list to the playbook's conversation
**When** the owner chooses Edit with Chat on a playbook that was opened full screen from a list, **the system shall** navigate to that playbook's own conversation, making it if there is none yet, and open the playbook again for that conversation's address, so the canvas survives the move that would otherwise close it; and **if** the person is not the owner, **then the system shall** offer them no Edit with Chat at all — neither the header nor the Playbooks list's row menu draws it — and a press that reaches the handler anyway shall do nothing; the playbook's chat address, reached by a link or a typed address, says instead that only the owner can start a chat on it, and to clone it first.
- Status: today.
- Example canvas.open-playbook.x.edit-with-chat-moves-the-canvas-to-the-conversation: Given playbook PB-1 is full screen, opened from the Playbooks list. When Priya chooses Edit with Chat. Then PB-1's own conversation opens, and PB-1 is in the canvas beside it rather than over it; the canvas is now tied to the conversation's address, so a move back to the list would close it; had Priya not owned PB-1, there would have been no Edit with Chat on its header or on its row in the list, only Copy link and Clone; read back: the address is PB-1's conversation, `/chat/pb-ses-PB-1`, and reloading it puts PB-1 in the canvas beside that address again.

#### canvas.open-playbook.r.the-copilot-canvas-wears-the-ruled-sheet · A playbook in the copilot's own canvas wears the ruled-sheet mark
**When** the agent opens a playbook in the copilot's own canvas from a chat, **the system shall** head that canvas with the Playbooks list's ruled-sheet mark beside the playbook's name, not the platform's blue playbook image; **where** the copilot shows a playbook's image anywhere else, it **shall** wear the same ruled-sheet mark.
- Status: decided; answered: q.canvas-open-playbook-copilot-canvas-mark.
- Example canvas.open-playbook.x.the-copilot-canvas-wears-the-ruled-sheet: Given Priya, a lawyer, is in a chat with Clavia, and the Mutual NDA Negotiation Playbook exists. When Priya asks Clavia to open the Mutual NDA Negotiation Playbook, and the copilot opens it in its own canvas. Then the canvas header shows the ruled-sheet mark beside "Mutual NDA Negotiation Playbook", the same mark as on the Playbooks list; the platform's blue playbook image is not on screen; read back: Priya opens the Playbooks list, and the row for the Mutual NDA Negotiation Playbook wears the same ruled-sheet mark.

## 3. What happens to linked things

### Links this action changes

- **canvas.l.playbook** (canvas → obj-lb-playbook): **keep**. Nothing happens to the playbook: opening it in the canvas writes a handle into the browser's memory and touches no record. The panel then reads the playbook live, which is a read and is part-2-playbooks', and if nothing reads back the canvas keeps the handle and the panel says the playbook is gone.
  - Rule [canvas.r.the-frame-never-checks-what-it-points-at](../part-1-chat/canvas/00-about.md) (today): **When** the canvas is opened for something, **the system shall** keep what it needs to draw a frame — its kind, its handle, the version being read, the page it was opened for, whether it came from a list and whether it came from a playbook's link — and **shall not** check that a record with that handle exists or that the person may read it; the panel asks for the record when it draws, and says on screen which of a failed read, a read still running, a record that is not there, or a record this person may not see it got.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Playbook (kind.canvas.playbook): the Playbook kind on Canvas kinds. Home: [kind.canvas.playbook](../part-1-chat/kinds-canvas.md).
- a playbook, opened beside the conversation (kind.chat-artifact.playbook): the a playbook, opened beside the conversation kind on What a card under a reply leads to. Home: [kind.chat-artifact.playbook](../part-1-chat/kinds-chat-artifact.md).

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- canvas.l.playbook: Playbook (kind.canvas.playbook).

## 6. History rows it writes

- [canvas.history.none](../part-1-chat/canvas/00-about.md): none: not one of them writes a history, audit, log or activity row anywhere, and the store has no history of its own either — each call replaces a value and the value before it is gone. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row is written, so there is no copied name to read back. Kept for: n/a: nothing is kept; see the keep rule below.

## 7. Other cases

- **changed-while-open**: n/a, the frame keeps a handle and never a record (canvas.r.the-frame-never-checks-what-it-points-at), so nothing another writer does to the playbook reaches the five values this action writes. **The playbook behind the panel is a different matter, and this is the one canvas page where another writer is real:** the panel hands the record to the live playbook editor, which writes every clause edit to the stored clause table. That editor is built for exactly this case — the draft is re-seeded from the records only while nothing is dirty and no write is in flight (`fe:clavia/playbooks/usePlaybookEditor.ts "A refetch must never clobber what someone is typing"`), so another writer's change appears when the person has no unsaved edits and is held off while they have. Opening a second thing starts its editor fresh rather than carrying the first one's draft across, which is canvas.r.one-at-a-time.
- **copy**: n/a, a canvas is never copied; opening a second thing replaces the first, and there is no second canvas to copy into.
- **input-while-busy**: n/a, the open writes one browser store and calls nothing, so there is no call of its own to be busy during. Pressing a second card while the panel's own read or save is in flight replaces the frame at once and is not refused: the panel is keyed on what is open (`fe:clavia/artifact/ArtifactViewer.tsx "const key = getArtifactRemountKey(artifact)"`), so it starts again on the new handle, the old editor's pending save is flushed as it unmounts, and no answer meant for the old handle lands in the new panel.
- **outside**: [canvas.open-playbook.x.edit-with-chat-moves-the-canvas-to-the-conversation](../part-1-chat/canvas/open-playbook.md). Given playbook PB-1 is full screen, opened from the Playbooks list. When Priya chooses Edit with Chat. Then PB-1's own conversation opens, and PB-1 is in the canvas beside it rather than over it; the canvas is now tied to the conversation's address, so a move back to the list would close it; had Priya not owned PB-1, there would have been no Edit with Chat on its header or on its row in the list, only Copy link and Clone; read back: the address is PB-1's conversation, `/chat/pb-ses-PB-1`, and reloading it puts PB-1 in the canvas beside that address again.
- **same-time**: [canvas.r.one-at-a-time](../part-1-chat/canvas/00-about.md) · One thing in the canvas, and opening another replaces it (today).
- **time**: n/a, the canvas opens at once and nothing about it is timed; the display pace the chat's turns play out at is a chat rule and reaches no canvas field.
- **who-may**: [canvas.r.who-may](../part-1-chat/canvas/00-about.md) · The frame opens for anyone, and the playbook viewer checks who is looking (today).

## 8. Where the screen says something else

- screen.thread-screen.artifact-shortcut shows: Open \<the thing's name\>. What really happens: the shortcut is the header's way to the last thing the conversation produced or pointed at, and it opens the canvas only when that thing is a playbook or a request; for a template or a contract the same control leaves the conversation instead, which the label does not say (rule [canvas.r.it-takes-two-of-the-five-kinds-a-turn-can-card](../part-1-chat/canvas/00-about.md)).

## 9. Rules on other pages that decide part of this

- [canvas.r.the-frame-never-checks-what-it-points-at](../part-1-chat/canvas/00-about.md) · The frame keeps a handle, not a record (today).
- [canvas.r.one-at-a-time](../part-1-chat/canvas/00-about.md) · One thing in the canvas, and opening another replaces it (today).
- [canvas.r.who-may](../part-1-chat/canvas/00-about.md) · The frame opens for anyone, and the playbook viewer checks who is looking (today).
- [canvas.r.it-takes-two-of-the-five-kinds-a-turn-can-card](../part-1-chat/canvas/00-about.md) · A turn can card five kinds of thing; the canvas takes two of them (unknown; open: q.canvas-a-chat-store-card-leaves-the-chat, q.canvas-which-card-kinds-open-beside-the-conversation; answered: q.chat-three-card-kinds-leave-the-chat).

## 10. Open questions on the way

- [q.canvas-a-chat-store-card-leaves-the-chat](../part-1-chat/canvas/00-about.md) (two-way door, open): This rule is about the card under a reply of the chat store: a card for a template or a contract navigates to that thing's page and closes the canvas. Only a chat-store conversation draws that card (fe:clavia/chat/ThreadScreen.tsx "else navigate(a.href)"), and no screen makes one this phase. The agent's chats draw their own cards. So no proof row can test this rule. Should it stay as a rule to build and test? If no answer: no: mark it removed, keep it as the record of what the code does, and no proof row tests it.
- [q.canvas-open-playbook-copilot-canvas-mark](../part-1-chat/canvas/open-playbook.md) (two-way door, answered): When the agent opens a playbook in the copilot's own canvas, which mark heads it: the Playbooks list's ruled sheet, or the platform's blue playbook image? If no answer: wear the Playbooks list's ruled sheet, as the playbook cards in a reply already do.
- [q.canvas-which-card-kinds-open-beside-the-conversation](../part-1-chat/canvas/00-about.md) (two-way door, open): Of the card kinds a bot turn can name, the canvas opens the playbook and the request beside the conversation; a template or a contract navigates to its own page instead, which closes the canvas and the conversation with it. Asked about this on 2026-11-18 you answered the doc card half - the agent may not name a thing it did not make - and not this half. Should a template and a contract open beside the conversation too? Put to the PM on 2026-11-18 she declined it and handed it to the developers: pm:answers.md "leave it to devs". So this is theirs to settle, and until they do, today stands - the playbook and the request open beside the conversation, a template and a contract navigate away and take the canvas with them. If no answer: yes, both open in the canvas, so nothing the chat points at costs the conversation.
- [q.chat-three-card-kinds-leave-the-chat](../part-1-chat/canvas/00-about.md) (two-way door, answered): A bot turn's artifact card can name five kinds of thing — playbook, template, contract, doc and request — and the canvas takes two of them. A card for a template or a contract navigates to that thing's own page instead of opening beside the conversation, and that navigation closes whatever canvas was open, so reading a template the chat just pointed at costs both the canvas and the conversation. A card for a doc is declared and never produced. Should all five open in the canvas? If no answer: all five open in the canvas, so the canvas always follows the flow and nothing the chat points at is reached by leaving the conversation.

See also: [the canvas page](../part-1-chat/canvas/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
