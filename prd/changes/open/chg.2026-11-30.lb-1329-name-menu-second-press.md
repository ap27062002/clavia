---
id: chg.2026-11-30.lb-1329-name-menu-second-press
kind: change
title: A second press on the name closes its name menu (LB-1329)
slice: slice.lb-1329-name-menu-second-press
status: open
---

# A second press on the name closes its name menu (LB-1329)

## 1. Why
Atlas LB-1329, filed from the chat QA run of 2026-11-28 (case
qa.ui.chat-threads.title-transition-menu-opens-and-closes): a second press on the chat's name left
its name menu open, where the run expected no menu. The book said only that the name's press opens
the name menu (screen.title.menu), so how that menu closes was not written down. Engineering decided
it on 2026-11-30 (Harshal Kotti,
pm:engineering-2026-11-30-lb-1329.md "A second press on the button that opened a menu closes it."):
the standard keys decided on LB-1331 apply here too. Recorded as
[dec.2026-11-30.the-name-menu-closes-on-a-second-press](../decisions/dec.2026-11-30.the-name-menu-closes-on-a-second-press.md),
`decided_by engineering` (a two-way door: a menu in the page, nothing stored and nothing sent).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.r.the-name-menu-closes-on-a-second-press | added | part-1-chat/chat-thread/00-about.md | the new rule: a second press on the conversation's name closes its name menu; why: rule-differs:chat-thread.r.the-name-menu-closes-on-a-second-press.lb-1329, t.01, t.02, t.03, t.04 |
| screen.title.menu | changed | screens/part-1-chat.md | its action cell says the second press closes the name menu, and names the playbook's title menu as the same press; why: rule-differs:screen.title.menu.lb-1329, t.01, t.02, t.03 |
| screen.playbook-artifact.name | changed | screens/part-2-playbooks.md | the playbook's own name opens its title menu, and a second press closes it again; why: rule-differs:chat-thread.r.the-name-menu-closes-on-a-second-press.lb-1329, t.04 |

## 3. New and changed rows in full

```change
id: chg.2026-11-30.lb-1329-name-menu-second-press
why: the book never said how the name menu closes on the control that opened it; engineering decided on 2026-11-30 that a second press closes it, as the app's standard keys already do elsewhere
bug: bug.name-menu-never-closes-on-a-second-press
decisions: [dec.2026-11-30.the-name-menu-closes-on-a-second-press]
added: [chat-thread.r.the-name-menu-closes-on-a-second-press]
changed: [screen.title.menu, screen.playbook-artifact.name]
removed: []
```

### part-1-chat/chat-thread/00-about.md, 9. Always-true rules

#### chat-thread.r.the-name-menu-closes-on-a-second-press · A second press on the conversation's name closes its name menu
**When** a person presses the conversation's name while its name menu is already open, **the system shall** close that menu, as a press outside it or Escape already does, so the press that opened the menu is the press that closes it.

### screens/part-1-chat.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.title.menu | the conversation's own name | top left of the header | no action: opens the name menu, and a second press on the name closes it again, as Escape or a press outside the menu does (chat-thread.r.the-name-menu-closes-on-a-second-press, dec.2026-11-30.the-name-menu-closes-on-a-second-press). The same name in a chat the agent answers is drawn by the headers at /chat/c/<case> and /assistant, and the playbook's own name in the canvas closes its title menu the same way | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx "thread-title" · fe:clavia/chat/CaseChatHeader.tsx "thread-title" · fe:clavia/assistant/AssistantScreen.tsx "thread-title" · fe:clavia/artifact/viewers/PlaybookArtifact.tsx "deck-title-btn" |

### screens/part-2-playbooks.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.playbook-artifact.name | the playbook's name, typed over where it is written (Rename, the tooltip) | the header, beside a chat or after Rename in the title menu, on the newest version only; with a title menu, a press on the name opens it and a second press closes it again, as Escape or a press outside the menu does (chat-thread.r.the-name-menu-closes-on-a-second-press, dec.2026-11-30.the-name-menu-closes-on-a-second-press); read only while the playbook is archived (obj-lb-playbook.rename.r.an-archived-playbook-is-not-renamed) | obj-lb-playbook.rename | actor.lawyer, actor.legal-admin | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "<NameField pb={pb} onRename={rename} autoFocus={renaming} onDone={() => setRenaming(false)} />" |
