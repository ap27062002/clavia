---
id: dec.2026-11-30.the-name-menu-closes-on-a-second-press
kind: decision
title: A second press on the name closes the name menu it opened
status: agreed
---

# A second press on the name closes the name menu it opened

## 1. Question
Atlas LB-1329, filed from the chat QA run of 2026-11-28 (case
qa.ui.chat-threads.title-transition-menu-opens-and-closes): a second press on the chat's name left its
name menu open, where the run expected no menu. The book said only that the name's press opens the
name menu (screen.title.menu), so how that menu closes was not written down, and the app's own
standard keys settle it: on LB-1331 engineering decided that a Clavia control a person presses twice
closes what the first press opened.

## 2. Choice

```decision
id: dec.2026-11-30.the-name-menu-closes-on-a-second-press
question: What does a second press on the name that opened a name menu do?
options: [it closes that menu, as a press outside the menu or Escape already does, so the press that opened the menu is the press that closes it (recommended) | it leaves the menu open, and only a press outside the menu or Escape closes it]
chosen: it closes that menu, as a press outside the menu or Escape already does, so the press that opened the menu is the press that closes it
reason: Harshal Kotti decided this for engineering on 2026-11-30, on Atlas LB-1329: the standard keys decided on LB-1331 apply here too. A second press on the button that opened a menu closes it, so the conversation's name in the chat header and a playbook's name in the canvas both close the menu they opened. Nothing else about the name menu changes: its items, the Mark as unread item and a press on another control that opens its own menu stay as they are
door: two-way
decided_by: engineering (Harshal Kotti, 2026-11-30)
date: 2026-11-30
answers: []
changes: [chat-thread.r.the-name-menu-closes-on-a-second-press, screen.title.menu]
may_change_if: the PM wants the name's second press to do something else, or wants the name menu to close only on Escape and a press outside it
```

## 3. Why
Nothing is stored, nothing is sent outside the app, no record is deleted and no permission changes:
the press only opens or closes a menu that is already drawn in the page. The PM's own words for the
same key are already in the book for a filter menu (legal-template.r.a-filter-menu-closes, "A menu
closes on a click outside, Escape, a second click on the filter, or another filter opening") and for
a Repository chip (legal-repository-document.r.chips-or-within-and-across, "on a second click on its
chip"), so this follows an answered rule rather than inventing one; the chat header simply never had
it written down. Two rows carry it: the rule chat-thread.r.the-name-menu-closes-on-a-second-press,
and screen.title.menu's own action cell, which now says the second press closes the menu.

Atlas LB-1329, decided by engineering on 2026-11-30 (Harshal Kotti), no PM question left open.
