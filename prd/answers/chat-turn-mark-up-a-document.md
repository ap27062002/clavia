---
id: book.answer-chat-turn-mark-up-a-document
kind: generated
title: What happens when someone does this: Show a document with tracked changes beside the chat, for the person to accept or reject one by one
status: generated
---

# What happens when: Show a document with tracked changes beside the chat, for the person to accept or reject one by one

Action `chat-turn.mark-up-a-document`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-turn/mark-up-a-document.md](../part-1-chat/chat-turn/mark-up-a-document.md).

## In short

- **Who may:** Clavia (`actor.clavia`).
- **Started from:** the action Redline a contract against a playbook, and flag what is off-position; the action Edit a document: open it as uploaded, and turn an instruction into proposals; the action Compare two versions, and show their edits as tracked changes on ours; the action Send a message in a conversation, and get the turn it runs.
- **Its own rules:** 0 (none).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Removed on 2026-11-19 (chg.2026-11-19.split-mark-up-a-document). It held 11 main rules, and one ticket
may reach at most 10. Its rules and examples moved to two actions, and its case rows to the first:

- chat-turn.show-tracked-changes-on-a-document: the document with tracked changes, for the redline, edit and comparison jobs.
- chat-turn.show-proposals-on-a-document: the edit job's document as it was sent, with proposals that wait until they are applied.

Its two questions, q.chat-turn-mark-up-a-document-which-playbook-version and
q.chat-turn-mark-up-a-document-a-card-keeps-the-playbooks-words, moved to chat-turn.show-tracked-changes-on-a-document. Their ids are kept.

(from [part-1-chat/chat-turn/mark-up-a-document.md](../part-1-chat/chat-turn/mark-up-a-document.md))

## 2. Rules it follows

None of its own.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases


## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

None.


See also: [the chat-turn page](../part-1-chat/chat-turn/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
