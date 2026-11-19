---
id: book.answer-chat-turn-upload-the-deck-template
kind: generated
title: What happens when someone does this: Upload the firm's PowerPoint template that every deck is built on
status: generated
---

# What happens when: Upload the firm's PowerPoint template that every deck is built on

Action `chat-turn.upload-the-deck-template`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-turn/upload-the-deck-template.md](../part-1-chat/chat-turn/upload-the-deck-template.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Deck template, the name of the PowerPoint file set, and Upload .pptx; who may press it waits on q.chat-turn-upload-the-deck-template-who-and-where" on Settings (ours: General, under Workspace, below Company name, as the recommended option of q.chat-turn-upload-the-deck-template-who-and-where).
- **Where the code starts it:** `screen.settings.deck-template`.
- **Its own rules:** 2 (2 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). A person gives Clavia the firm's PowerPoint file, and every deck is
built on it. The platform builds a deck only on a template set on the agent, and does not offer its deck
tool at all without one, so chat-turn.switch-on-the-deck-tool and chat-turn.build-a-deck both wait on it.

Who may do it is open. `who_may` lists both people who could, and the
recommended option is a legal admin only, in Settings: the same people who may change the company name there
(legal-intake-settings.save-company). Who may upload it, and where the file is kept, are one-way doors for
the PM: q.chat-turn-upload-the-deck-template-who-and-where. Which template is used until one is uploaded is
q.chat-turn-build-a-deck-which-template.

(from [part-1-chat/chat-turn/upload-the-deck-template.md](../part-1-chat/chat-turn/upload-the-deck-template.md))

## 2. Rules it follows

#### chat-turn.upload-the-deck-template.r.a-deck-is-built-on-a-powerpoint-template · A deck is built on a PowerPoint template, so it looks the same every time
**When** a deck is built, **the system shall** build it on one PowerPoint template set on the agent, so every deck has the same look.
- Status: unknown; open: q.chat-turn-build-a-deck-which-template.
- Example chat-turn.build-a-deck.x.a-pack-gets-its-deck: Given a redline with nine changes, of which the lawyer has accepted six and rejected one; a PowerPoint template is set on the Clavia agent. When she asks for the deal review pack. Then the agent's tool list holds the deck tool, switched on, so the pack's deck is built; the agent builds a deck of five slides on the template; the slides read title, where we stand, high risk, medium and low, next steps; where we stand says nine issues, six accepted, one rejected and two still open; read back: downloading the deck from its card gives a PowerPoint file with the same five slides.
- Example chat-turn.upload-the-deck-template.x.the-firms-template-is-uploaded: Given Lena is a legal admin; Ana is a lawyer; no template has been uploaded yet. When Lena uploads the firm's PowerPoint file in Settings. Then the file becomes the template of the agent's deck tool; whether Ana, a lawyer, may upload one too waits on q.chat-turn-upload-the-deck-template-who-and-where; read back: Ana's next deal review pack builds a deck on the firm's template, and the deck downloaded from its card has the firm's look.

#### chat-turn.upload-the-deck-template.r.a-legal-admin-uploads-the-template · A legal admin uploads the firm's PowerPoint file in Settings, and it becomes the deck template
**When** a legal admin uploads a PowerPoint file in Settings, **the system shall** set it as the template of the Clavia agent's deck tool, so the next deck is built on it; a deck already built keeps the template it was built on.
- Status: unknown; open: q.chat-turn-build-a-deck-which-template, q.chat-turn-upload-the-deck-template-who-and-where.
- Example chat-turn.upload-the-deck-template.x.the-firms-template-is-uploaded: Given Lena is a legal admin; Ana is a lawyer; no template has been uploaded yet. When Lena uploads the firm's PowerPoint file in Settings. Then the file becomes the template of the agent's deck tool; whether Ana, a lawyer, may upload one too waits on q.chat-turn-upload-the-deck-template-who-and-where; read back: Ana's next deal review pack builds a deck on the firm's template, and the deck downloaded from its card has the firm's look.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: [q.chat-turn-upload-the-deck-template-who-and-where](../part-1-chat/chat-turn/upload-the-deck-template.md). Open question: Every deck is built on one PowerPoint template, and the PRD does not say who gives it. Who may upload the firm's template, where, and where is the file kept? A second upload replaces the first for every deck after it. And what happens to a file that is not a PowerPoint, is broken or is very large, and to two uploads at once?
- **copy**: n/a, the template is one file on the agent; nothing copies it.
- **deleted-link**: [q.chat-turn-build-a-deck-which-template](../part-1-chat/chat-turn/upload-the-deck-template.md). Open question: The platform builds a deck only on a PowerPoint template set on the agent, and it does not offer its deck tool at all without one. So no deck can be built until a template is set. Which template does Clavia's deck use?
- **empty-input**: [q.chat-turn-build-a-deck-which-template](../part-1-chat/chat-turn/upload-the-deck-template.md). Open question: The platform builds a deck only on a PowerPoint template set on the agent, and it does not offer its deck tool at all without one. So no deck can be built until a template is set. Which template does Clavia's deck use?
- **input-while-busy**: [q.chat-turn-upload-the-deck-template-who-and-where](../part-1-chat/chat-turn/upload-the-deck-template.md). Open question: Every deck is built on one PowerPoint template, and the PRD does not say who gives it. Who may upload the firm's template, where, and where is the file kept? A second upload replaces the first for every deck after it. And what happens to a file that is not a PowerPoint, is broken or is very large, and to two uploads at once?
- **outside**: [chat-turn.upload-the-deck-template.r.a-legal-admin-uploads-the-template](../part-1-chat/chat-turn/upload-the-deck-template.md) · A legal admin uploads the firm's PowerPoint file in Settings, and it becomes the deck template (unknown; open: q.chat-turn-build-a-deck-which-template, q.chat-turn-upload-the-deck-template-who-and-where).
- **outside-must-not-hold**: [q.chat-turn-upload-the-deck-template-who-and-where](../part-1-chat/chat-turn/upload-the-deck-template.md). Open question: Every deck is built on one PowerPoint template, and the PRD does not say who gives it. Who may upload the firm's template, where, and where is the file kept? A second upload replaces the first for every deck after it. And what happens to a file that is not a PowerPoint, is broken or is very large, and to two uploads at once?
- **outside-value**: [chat-turn.upload-the-deck-template.r.a-legal-admin-uploads-the-template](../part-1-chat/chat-turn/upload-the-deck-template.md) · A legal admin uploads the firm's PowerPoint file in Settings, and it becomes the deck template (unknown; open: q.chat-turn-build-a-deck-which-template, q.chat-turn-upload-the-deck-template-who-and-where).
- **same-time**: [q.chat-turn-upload-the-deck-template-who-and-where](../part-1-chat/chat-turn/upload-the-deck-template.md). Open question: Every deck is built on one PowerPoint template, and the PRD does not say who gives it. Who may upload the firm's template, where, and where is the file kept? A second upload replaces the first for every deck after it. And what happens to a file that is not a PowerPoint, is broken or is very large, and to two uploads at once?
- **server-check**: [q.chat-turn-upload-the-deck-template-who-and-where](../part-1-chat/chat-turn/upload-the-deck-template.md). Open question: Every deck is built on one PowerPoint template, and the PRD does not say who gives it. Who may upload the firm's template, where, and where is the file kept? A second upload replaces the first for every deck after it. And what happens to a file that is not a PowerPoint, is broken or is very large, and to two uploads at once?
- **time**: n/a, nothing turns on a date or a timer.
- **who-may**: [q.chat-turn-upload-the-deck-template-who-and-where](../part-1-chat/chat-turn/upload-the-deck-template.md). Open question: Every deck is built on one PowerPoint template, and the PRD does not say who gives it. Who may upload the firm's template, where, and where is the file kept? A second upload replaces the first for every deck after it. And what happens to a file that is not a PowerPoint, is broken or is very large, and to two uploads at once?
- **wrong-file**: [q.chat-turn-upload-the-deck-template-who-and-where](../part-1-chat/chat-turn/upload-the-deck-template.md). Open question: Every deck is built on one PowerPoint template, and the PRD does not say who gives it. Who may upload the firm's template, where, and where is the file kept? A second upload replaces the first for every deck after it. And what happens to a file that is not a PowerPoint, is broken or is very large, and to two uploads at once?

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.chat-turn-upload-the-deck-template-who-and-where](../part-1-chat/chat-turn/upload-the-deck-template.md) (one-way door, open): Every deck is built on one PowerPoint template, and the PRD does not say who gives it. Who may upload the firm's template, where, and where is the file kept? A second upload replaces the first for every deck after it. And what happens to a file that is not a PowerPoint, is broken or is very large, and to two uploads at once? If no answer: wait.
- [q.chat-turn-build-a-deck-which-template](../part-1-chat/chat-turn/upload-the-deck-template.md) (two-way door, open): The platform builds a deck only on a PowerPoint template set on the agent, and it does not offer its deck tool at all without one. So no deck can be built until a template is set. Which template does Clavia's deck use? If no answer: the firm's own PowerPoint deck, with a plain default template until the firm gives one.

See also: [the chat-turn page](../part-1-chat/chat-turn/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
