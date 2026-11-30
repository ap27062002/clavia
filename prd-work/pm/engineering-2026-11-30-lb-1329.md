---
who: Harshal Kotti
date: 2026-11-30
kind: engineering decision
authority: final for this case; no PM answer needed
source: Atlas LB-1329, decided by engineering on 2026-11-30
---

# Engineering decision, 2026-11-30: a second press on the name closes its name menu

Atlas LB-1329 was filed from the chat QA run of 2026-11-28 (case
qa.ui.chat-threads.title-transition-menu-opens-and-closes): a second press on the chat title left its
name menu open, where the run expected it closed. The book never said how the name menu closes on the
control that opened it, so nothing decided it. Engineering decided it on 2026-11-30 (Harshal Kotti),
as the standard keys already decided for the app on LB-1331; it moves no stored data, deletes nothing,
sends nothing and changes nobody's permissions.

## The words

> Not a PM question: standard keys apply here, as decided on LB-1331. A second press on the button that opened a menu closes it.

> In ThreadScreen.tsx, CaseChatHeader.tsx and AssistantScreen.tsx, the title's click handler closes the menu when it is already open.

> The same for the playbook title menu in PlaybookArtifact.tsx.

> Leave the mark-as-unread difference and the sibling-menu press as they are today.

## What it means in the book

The name menu closes on a second press on the name that opened it, as it already does on a press
outside it or on Escape: for a conversation's name in the chat header, in every header that draws it,
and for a playbook's name in the canvas. Nothing else about the name menu changes: its items, the
mark-as-unread item and a press on another control that opens its own menu are as they were.

Carried by dec.2026-11-30.the-name-menu-closes-on-a-second-press.
