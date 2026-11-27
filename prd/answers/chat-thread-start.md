---
id: book.answer-chat-thread-start
kind: generated
title: What happens when someone does this: Start a conversation from a message
status: generated
---

# What happens when: Start a conversation from a message

Action `chat-thread.start`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/start.md](../part-1-chat/chat-thread/start.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Requester (`actor.requester`).
- **Started from:** nothing names it.
- **Its own rules:** 4 (4 today).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A first message is sent and a conversation comes into being around it: the message becomes its first
turn, the conversation goes to the front of the store's list, the browser moves to it, and the
assistant's turn begins. Since 2026-10-31 the rail's History does not list it
(chat-thread.r.history-lists-only-the-agents-conversations). **Since the Vault was taken out, no
control does this.** The last two were Ask Clavia on a vault and Ask Clavia on one file in it, and
they went with the Vault (dec.2026-11-12.repository-replaces-vault; the PM's answer to
q.legal-repository-no-ask-clavia is pm:request-2026-11-12-repository.md "It goes with the Vault").
The store's maker is still in the code, uncalled (`fe:clavia/chat/chatStore.ts "start: (text) => {"`).
The home screen's box did it until 2026-10-31; New Chat is now the Clavia agent through the
platform's own copilot (`fe:clavia/home/HomeScreen.tsx "New Chat: the Clavia agent, through the platform's own copilot."`),
so nothing a person types on the greeting reaches this action. A request page's own ask box did it
until LB-81, and now leaves this surface altogether
(chat-thread.start.r.a-request-page-ask-leaves-this-surface). The handle this action hands out carries
no flow prefix, so every conversation it makes is answered by the written planner
(chat-thread.ask.r.dispatch-is-by-prefix).

(from [part-1-chat/chat-thread/start.md](../part-1-chat/chat-thread/start.md))

## 2. Rules it follows

#### chat-thread.start.r.puts-the-message-first-and-then-runs · The message becomes the first turn, and the turn begins at once
**When** a conversation is started from a first message, **the system shall** put a new conversation at the front of the store's list with that message as its only turn, hand its handle back so the screen can open it, and begin the assistant's turn on it without waiting for anything else.
- Status: today.
- Example chat-thread.start.x.puts-the-message-first-and-then-runs: Given Ana has started no conversation this visit. When a conversation is started with her message "Summarise the Acme Corp NDA.". Then a new conversation is made, and the rail's History does not list it; its only turn is in Ana's own bubble, with that message; the browser is on that conversation and its reply has already started; nothing left the browser, and no record anywhere outside the page changed; read back: opening the conversation's address again, in the same visit, shows her turn and its reply.

#### chat-thread.start.r.the-handle-counts-up-and-starts-again · The handle is a number that starts again every time the app loads
**When** a conversation is started this way, **the system shall** name it `live-` and the next number from a counter that begins at zero each time the app is loaded, so the first conversation of every visit is `live-1` and the address of a conversation from an earlier visit names a different one.
- Status: today; answered: q.chat-is-not-stored.
- Example chat-thread.start.x.the-handle-counts-up-and-starts-again: Given Ana has started two conversations this visit, so they are live-1 and live-2; she copies the address of live-2 and sends it to Roger. When Ana reloads the page, starts one conversation, and Roger opens the address she sent. Then Ana's new conversation is live-1 again, and it is not the one she had before; Roger's page says there is no conversation there; if Roger had started one conversation of his own first, the address would have opened his, under the same name; read back: the address bar of Ana's new conversation reads /chat/live-1.

#### chat-thread.start.r.title-is-cut-at-38 · The name is the message, shortened on a word
**When** a conversation is started from a message, **the system shall** name it from that message with runs of blank space collapsed to one and its first letter put into upper case whatever its length, and **shall**, when the message runs past 38 characters, keep the first 38, cut back to the last space in them if there is one, and add an ellipsis.
- Status: today.
- Example chat-thread.start.x.title-is-cut-at-38: Given Ana has started no conversation this visit. When one conversation is started with "Summarise what is in the Acme Corp vault." and then one with "Summarise what is in the HR vault.". Then the first conversation is named "Summarise what is in the Acme Corp…", because its message runs past 38 characters; the part-word that the cut landed in the middle of is not shown, because there was a space to cut back to; the second is named "Summarise what is in the HR vault.", whole, because its message is 34 characters; read back: each conversation's header shows its name, when it is opened again by its address.

#### chat-thread.start.r.a-request-page-ask-leaves-this-surface · An ask from a request page starts nothing here: it leaves for the agent's own screen
**When** somebody types a question in a request page's own box and presses Enter, **the system shall** start no conversation on this surface and **shall** move the browser to the request's own ask screen, putting the request's handle in the address and the words they typed in the address as well, so nothing of the question reaches this part — and **shall not** send the request's title anywhere, because the title is in no part of what it hands on.
- Status: today.
- Example chat-thread.start.x.a-request-page-ask-leaves-this-surface: Given Roger is reading request REQ-149, titled Review Acme's redline of our MSA; Roger started two conversations earlier in the visit, so the store holds two. When Roger types "what is still open?" in the page's ask box and presses Enter. Then no conversation is made: the store still holds the same two, and nothing on this surface has his question; the browser is on REQ-149's own ask screen, whose address holds REQ-149 and the words he typed; the request's title is in none of it, so the one thing the page knew that the address cannot carry is dropped; nothing is written on REQ-149, and its timeline does not record that he asked.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **keep**. A reply still running in some other conversation is left exactly as it was: its timers go on firing against their own conversation and their own position in it, and the new conversation starts a reply of its own beside them.

## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a conversation is never copied, so there is nothing to carry over.
- **input-while-busy**: n/a, the start writes the new conversation into the browser store and navigates in the same tick, so it has no call of its own to be busy during. The reply that then runs inside the new conversation is chat-thread.ask's, and what a second message meets while it runs is that action's input-while-busy row.
- **outside**: [chat-thread.start.x.puts-the-message-first-and-then-runs](../part-1-chat/chat-thread/start.md). Given Ana has started no conversation this visit. When a conversation is started with her message "Summarise the Acme Corp NDA.". Then a new conversation is made, and the rail's History does not list it; its only turn is in Ana's own bubble, with that message; the browser is on that conversation and its reply has already started; nothing left the browser, and no record anywhere outside the page changed; read back: opening the conversation's address again, in the same visit, shows her turn and its reply.
- **same-time**: [chat-thread.start.r.the-handle-counts-up-and-starts-again](../part-1-chat/chat-thread/start.md) · The handle is a number that starts again every time the app loads (today; answered: q.chat-is-not-stored).
- **time**: n/a, the conversation exists the moment the message is sent; what takes time afterwards is the reply, which is chat-thread.ask.r.the-pace-is-a-display-decision.
- **who-may**: [chat-thread.r.only-the-starter-may-read-it](../part-1-chat/chat-thread/00-about.md) · Only the person who started a conversation may read it, and only they can let anybody else in, outside a template's conversation (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.the-pace-is-a-display-decision](../part-1-chat/chat-thread/ask.md) · The reply is spread out on a clock that starts nothing (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- [chat-thread.r.only-the-starter-may-read-it](../part-1-chat/chat-thread/00-about.md) · Only the person who started a conversation may read it, and only they can let anybody else in, outside a template's conversation (decided).

## 10. Open questions on the way

- [q.chat-is-not-stored](../part-1-chat/chat-thread/00-about.md) (one-way door, answered): The master chat keeps nothing: reload the page and every conversation held in it is gone. Where should a conversation live, and in what shape? Two things turn on the answer and are worth holding apart while reading the options — whether a conversation survives a reload at all, and whether anybody other than the person who held it can ever reach one. Only the last three options buy the second. If no answer: wait.
- [q.chat-ask-no-screen-reaches-the-chat-store-flows](../part-1-chat/chat-thread/ask.md) (two-way door, open): These 12 rules say what a conversation of the chat store does, and what its playbook turn does to a closed canvas: its written planner, its intake flow, its playbook-turn branch, the time it says a time, and how its box and its suggestions behave while a reply runs. No screen reaches them this phase. chat-thread.start is removed, so nothing makes a conversation of the store from a message. chat-thread.seed is started only from Templates and Projects, which are hidden. Nothing hands out an `rq-ses-` handle since LB-99. A `pb-ses-` address draws the agent's chat, not the store's. The agent's chats from New Chat run on other code, and this page does not say whether they refuse a second message while a reply runs. So no proof row can test them. Should they stay in the book's target? If no answer: take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
