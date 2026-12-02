---
id: book.answer-legal-request-show-teams-prompt-starters
kind: generated
title: What happens when someone does this: Show Clavia's three prompt starters when a person opens a 1:1 chat with Clavia in Teams
status: generated
---

# What happens when: Show Clavia's three prompt starters when a person opens a 1:1 chat with Clavia in Teams

Action `legal-request.show-teams-prompt-starters`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-request/show-teams-prompt-starters.md](../part-4-requests/legal-request/show-teams-prompt-starters.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** Channel (outside).
- **Where the code starts it:** `actor.channel`.
- **Its own rules:** 4 (4 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). A 1:1 chat with Clavia is one of the two ways into Clavia in
Teams beside a mention (legal-request.notice-channel-ask.r.teams-has-its-ways-in). When a person
opens that chat, Teams shows Clavia's three prompt starters, Ask a legal question, Get a contract
reviewed and Check on my requests, and Clavia sends no welcome message. Picking a starter fills in a
first message the person can still change before sending; nothing reaches Clavia until they send
it, and then it is an ordinary message in the 1:1 chat. The starters are drawn by Teams, so the app
has no screen control for them. This page writes nothing.

(from [part-4-requests/legal-request/show-teams-prompt-starters.md](../part-4-requests/legal-request/show-teams-prompt-starters.md))

## 2. Rules it follows

#### legal-request.show-teams-prompt-starters.r.starters-instead-of-a-welcome · A 1:1 chat with Clavia opens on three prompt starters and no welcome message
**When** a person opens a 1:1 chat with Clavia in Teams, **the system shall** have Teams show Clavia's three prompt starters, Ask a legal question, Get a contract reviewed and Check on my requests, and **shall not** send a welcome message.
- Status: decided.
- Example legal-request.show-teams-prompt-starters.x.priya-opens-the-chat: Given Teams is connected (legal-intake-settings.connect-teams), and Priya has never chatted with Clavia. When Priya opens a 1:1 chat with Clavia and picks Get a contract reviewed. Then no welcome message from Clavia is in the chat; the three starters were shown above the message box; the message box holds the starter's words, and nothing is sent yet; read back: after Priya sends it, Clavia's reading of the ask comes back in the chat (legal-request.read-channel-ask).

#### legal-request.show-teams-prompt-starters.r.a-starter-fills-a-first-message · Picking a starter fills in a first message, which goes only when the person sends it
**When** the person picks a prompt starter, **the system shall** have Teams fill in a first message in the chat's message box, which the person may change, and **shall** take it as an ask when they send it, as any message in the 1:1 chat (legal-request.notice-channel-ask).
- Status: decided.
- Example legal-request.show-teams-prompt-starters.x.priya-opens-the-chat: Given Teams is connected (legal-intake-settings.connect-teams), and Priya has never chatted with Clavia. When Priya opens a 1:1 chat with Clavia and picks Get a contract reviewed. Then no welcome message from Clavia is in the chat; the three starters were shown above the message box; the message box holds the starter's words, and nothing is sent yet; read back: after Priya sends it, Clavia's reading of the ask comes back in the chat (legal-request.read-channel-ask).
- Example legal-request.show-teams-prompt-starters.x.priya-clears-the-words: Given Priya picked Ask a legal question, and its words are in the message box. When she deletes the words and closes the chat without sending. Then nothing reaches Clavia and nothing is raised; read back: the Intake list shows no new request, and the chat holds no message.

#### legal-request.show-teams-prompt-starters.r.what-each-starter-fills-in · The words each starter fills in
**When** the person picks a starter, **the system shall** fill in a short example ask for that starter, which the person edits before sending, as the prototype shows.
- Status: decided; answered: q.legal-request-teams-what-each-starter-fills-in.
- Example legal-request.show-teams-prompt-starters.x.priya-opens-the-chat: Given Teams is connected (legal-intake-settings.connect-teams), and Priya has never chatted with Clavia. When Priya opens a 1:1 chat with Clavia and picks Get a contract reviewed. Then no welcome message from Clavia is in the chat; the three starters were shown above the message box; the message box holds the starter's words, and nothing is sent yet; read back: after Priya sends it, Clavia's reading of the ask comes back in the chat (legal-request.read-channel-ask).

#### legal-request.show-teams-prompt-starters.r.check-on-my-requests · Check on my requests lists the person's requests, as any ask for them does
**When** the person sends the words of Check on my requests in the 1:1 chat without naming a request, **the system shall** list their requests as legal-request.answer-update-ask.r.lists-a-persons-requests and the rules beside it say, all or only the open ones as their words say; and **when** they name one request, **shall** answer that one as an ask for an update does.
- Status: decided; answered: q.legal-request-teams-check-on-my-requests.
- Example legal-request.show-teams-prompt-starters.x.priya-checks-on-her-requests: Given Priya raised RQ-2301 and RQ-2302 from Teams; Omar raised RQ-2303. When Priya picks Check on my requests and sends its words without naming a request. Then Clavia replies in the chat with a box titled Your requests listing RQ-2301 and RQ-2302, soonest due first, each with its status, who has it, its due date and a View button; had she written "how is RQ-2302 going?", Clavia would answer with who has RQ-2302 and its status, as an ask for an update does; nothing about RQ-2303 is said to Priya; read back: RQ-2301 and RQ-2302's Activity hold no new line.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, nothing is stored, so nothing can be copied.
- **deleted-link**: [legal-intake-settings.connect-teams.r.listens-only-where-connected](../part-9-settings/legal-intake-settings/connect-teams.md) · It listens only while Teams is connected, and says so on Settings when it is not (decided).
- **empty-input**: [legal-request.show-teams-prompt-starters.x.priya-clears-the-words](../part-4-requests/legal-request/show-teams-prompt-starters.md). Given Priya picked Ask a legal question, and its words are in the message box. When she deletes the words and closes the chat without sending. Then nothing reaches Clavia and nothing is raised; read back: the Intake list shows no new request, and the chat holds no message.
- **outside**: [legal-request.show-teams-prompt-starters.r.starters-instead-of-a-welcome](../part-4-requests/legal-request/show-teams-prompt-starters.md) · A 1:1 chat with Clavia opens on three prompt starters and no welcome message (decided).
- **outside-must-not-hold**: [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- **outside-value**: [legal-request.show-teams-prompt-starters.r.what-each-starter-fills-in](../part-4-requests/legal-request/show-teams-prompt-starters.md) · The words each starter fills in (decided; answered: q.legal-request-teams-what-each-starter-fills-in).
- **read-cap**: n/a, it reads nothing; the three starters are fixed in Clavia's Teams app.
- **same-time**: [legal-request.show-teams-prompt-starters.r.a-starter-fills-a-first-message](../part-4-requests/legal-request/show-teams-prompt-starters.md) · Picking a starter fills in a first message, which goes only when the person sends it (decided).
- **scope**: [legal-request.show-teams-prompt-starters.r.check-on-my-requests](../part-4-requests/legal-request/show-teams-prompt-starters.md) · Check on my requests lists the person's requests, as any ask for them does (decided; answered: q.legal-request-teams-check-on-my-requests).
- **time**: n/a, the starters are the same at every hour and on every opening of the chat.
- **who-may**: n/a, Teams shows the starters to anybody who opens a chat with Clavia; who may send an ask is legal-request.match-channel-sender.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-intake-settings.connect-teams.r.listens-only-where-connected](../part-9-settings/legal-intake-settings/connect-teams.md) · It listens only while Teams is connected, and says so on Settings when it is not (decided).
- [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).

## 10. Open questions on the way

- [q.legal-request-channel-what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, answered): Clavia's replies go into rooms with other people in them. Besides what the PM already allowed, what must a reply never hold? If no answer: wait.
- [q.legal-request-teams-check-on-my-requests](../part-4-requests/legal-request/show-teams-prompt-starters.md) (two-way door, answered): The prompt starter Check on my requests sends an ask for an update with no request named. Listing every request the person has (the prototype's "where's my NDA?") is later work. What does Clavia answer? If no answer: it asks which request they mean, by number or title, and answers that one as an ask for an update does.
- [q.legal-request-teams-what-each-starter-fills-in](../part-4-requests/legal-request/show-teams-prompt-starters.md) (two-way door, answered): Each prompt starter fills in a first message the person can send. What words does each one fill in? If no answer: a short example ask the person edits before sending, as the prototype shows (for Get a contract reviewed, an ask to review a named renewal).

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
