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
- **Started from:** "Ask Clavia" on screen.vault-file.ask-clavia (other part: part-6-vault. One file's row menu, and the same control is drawn a second time in the quick-look footer at fe:clavia/vault/VaultPage.tsx "Ask Clavia"); "Ask Clavia" on screen.vault-page.ask-clavia (other part: part-6-vault. The header of one vault's page).
- **Where the code starts it:** `screen.vault-page.ask-clavia`, `screen.vault-file.ask-clavia`.
- **Its own rules:** 7 (1 decided, 6 today).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A first message is sent and a conversation comes into being around it: the message becomes its first
turn, the conversation goes to the front of the store's list, the browser moves to it, and the
assistant's turn begins. Since 2026-10-31 the rail's History does not list it
(chat-thread.r.history-lists-only-the-agents-conversations), and asking a vault the same thing again
goes back to it instead of starting another
(chat-thread.start.r.the-same-vault-question-reopens-its-conversation). **Since 2026-10-31 only two controls do this, both on a vault**: Ask Clavia on the vault and
Ask Clavia on one file in it, and both compose the message themselves rather than taking what somebody
typed. The home screen's box did it until then; New Chat is now the Clavia agent through the
platform's own copilot (`fe:clavia/home/HomeScreen.tsx "New Chat: the Clavia agent, through the platform's own copilot."`),
so nothing a person types on the greeting reaches this action. A request page's own ask box did it
until LB-81, and now leaves this surface altogether
(chat-thread.start.r.a-request-page-ask-leaves-this-surface). The handle this action hands out carries
no flow prefix, so every conversation it makes is answered by the written planner
(chat-thread.ask.r.dispatch-is-by-prefix).

(from [part-1-chat/chat-thread/start.md](../part-1-chat/chat-thread/start.md))

## 2. Rules it follows

#### chat-thread.start.r.a-hidden-section-address-opens-new-chat · An address in a section hidden this phase opens New Chat
**When** the browser opens an address in a section hidden this phase (Templates, Agents, Vault, Contracts or Projects: the section's own page or any page under it), typed, bookmarked or returned to after sign-in, **the system shall** open New Chat at `/` in its place, so nobody lands on a page the menu hides; the sections not hidden (New Chat, a conversation, History, Playbooks, Intake and a request, Review, Settings) **shall** open as addressed, including after sign-in. Sign-in's return to the address someone started from is unchanged. A section that comes back into scope opens as addressed again.
- Status: decided; answered: q.chat-thread-start-hidden-section-address.
- Example chat-thread.start.x.nishtha-signs-in-on-a-contracts-address: Given Nishtha's session has ended, and the last address she had open was Contracts' New Request page, `/requests/new`. When she opens the app at that address and signs in. Then New Chat opens, at `/`, and not the Contracts page; read back: the address bar reads `/`; opening `/intake/RQ-1` or `/playbooks` the same way opens that page as addressed.

#### chat-thread.start.r.puts-the-message-first-and-then-runs · The message becomes the first turn, and the turn begins at once
**When** somebody presses Ask Clavia on a vault or on one of its files, **the system shall** put a new conversation at the front of the store's list with the message that control composes as its only turn, hand its handle back so the screen can open it, and begin the assistant's turn on it without waiting for anything else.
- Status: today.
- Example chat-thread.start.x.puts-the-message-first-and-then-runs: Given Ana is on the Acme Corp vault, and has not asked it anything this visit. When Ana presses Ask Clavia in the vault's header. Then a new conversation is made, and the rail's History does not list it; its only turn is in Ana's own bubble, asking for a summary of what is in the Acme Corp vault; the browser is on that conversation and its reply has already started; nothing left the browser, and no record anywhere outside the page changed; read back: Ana goes back to the vault and presses Ask Clavia again, and the same conversation opens with her turn and its reply.

#### chat-thread.start.r.the-handle-counts-up-and-starts-again · The handle is a number that starts again every time the app loads
**When** a conversation is started this way, **the system shall** name it `live-` and the next number from a counter that begins at zero each time the app is loaded, so the first conversation of every visit is `live-1` and the address of a conversation from an earlier visit names a different one.
- Status: today; answered: q.chat-is-not-stored.
- Example chat-thread.start.x.the-handle-counts-up-and-starts-again: Given Ana has started two conversations this visit, so they are live-1 and live-2; she copies the address of live-2 and sends it to Roger. When Ana reloads the page, starts one conversation, and Roger opens the address she sent. Then Ana's new conversation is live-1 again, and it is not the one she had before; Roger's page says there is no conversation there; if Roger had started one conversation of his own first, the address would have opened his, under the same name; read back: the address bar of Ana's new conversation reads /chat/live-1.

#### chat-thread.start.r.title-is-cut-at-38 · The name is the message, shortened on a word
**When** a conversation is started from a message, **the system shall** name it from that message with runs of blank space collapsed to one and its first letter put into upper case whatever its length, and **shall**, when the message runs past 38 characters, keep the first 38, cut back to the last space in them if there is one, and add an ellipsis.
- Status: today.
- Example chat-thread.start.x.title-is-cut-at-38: Given Ana can see two vaults, Acme Corp and HR. When Ana presses Ask Clavia on the Acme Corp vault, and then on the HR vault. Then the first conversation is named "Summarise what is in the Acme Corp…", because its message runs past 38 characters; the part-word that the cut landed in the middle of is not shown, because there was a space to cut back to; the second is named "Summarise what is in the HR vault.", whole, because its message is 34 characters; read back: each conversation's header shows its name, when it is opened again by pressing the same Ask Clavia.

#### chat-thread.start.r.a-request-page-ask-leaves-this-surface · An ask from a request page starts nothing here: it leaves for the agent's own screen
**When** somebody types a question in a request page's own box and presses Enter, **the system shall** start no conversation on this surface and **shall** move the browser to the request's own ask screen, putting the request's handle in the address and the words they typed in the address as well, so nothing of the question reaches this part — and **shall not** send the request's title anywhere, because the title is in no part of what it hands on.
- Status: today.
- Example chat-thread.start.x.a-request-page-ask-leaves-this-surface: Given Roger is reading request REQ-149, titled Review Acme's redline of our MSA; Roger asked a vault two things earlier in the visit, so the store holds two conversations. When Roger types "what is still open?" in the page's ask box and presses Enter. Then no conversation is made: the store still holds the same two, and nothing on this surface has his question; the browser is on REQ-149's own ask screen, whose address holds REQ-149 and the words he typed; the request's title is in none of it, so the one thing the page knew that the address cannot carry is dropped; nothing is written on REQ-149, and its timeline does not record that he asked.

#### chat-thread.start.r.a-vault-ask-sends-a-sentence-nobody-typed · Ask Clavia on a vault sends a question the app wrote
**When** somebody presses Ask Clavia on a vault or on one of its files, **the system shall** send a question composed from that vault's or that file's name, which is the whole of the first turn, because neither control gives anybody anywhere to type.
- Status: today.
- Example chat-thread.start.x.a-vault-ask-sends-a-sentence-nobody-typed: Given Ana is looking at the Acme Corp vault, which holds a file named `Acme redline – MSA v3.docx`. When Ana presses Ask Clavia on the vault, and then on that one file. Then the first conversation opens with a message asking for a summary of what is in the Acme Corp vault; the second opens with a message asking what that file says and what to watch for; neither message is anything Ana typed, and neither reads the file; read back: pressing each Ask Clavia again opens its conversation, with its composed message as its first turn.

#### chat-thread.start.r.the-same-vault-question-reopens-its-conversation · Asking a vault the same thing again goes back to the first conversation
**When** somebody presses Ask Clavia on a vault or a file whose composed question already opens a conversation of this visit, **the system shall** open that conversation and start no new one.
- Status: today.
- Example chat-thread.start.x.the-same-vault-question-reopens-its-conversation: Given Ana pressed Ask Clavia on the Acme Corp vault an hour ago, renamed that conversation Acme summary, and went on to other work. When she comes back to the vault and presses Ask Clavia again. Then the browser opens the Acme summary conversation, with its turns as she left them; no new conversation is made, and no new reply starts; read back: the address bar holds the same handle as the first time.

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
- **outside**: [chat-thread.start.x.puts-the-message-first-and-then-runs](../part-1-chat/chat-thread/start.md). Given Ana is on the Acme Corp vault, and has not asked it anything this visit. When Ana presses Ask Clavia in the vault's header. Then a new conversation is made, and the rail's History does not list it; its only turn is in Ana's own bubble, asking for a summary of what is in the Acme Corp vault; the browser is on that conversation and its reply has already started; nothing left the browser, and no record anywhere outside the page changed; read back: Ana goes back to the vault and presses Ask Clavia again, and the same conversation opens with her turn and its reply.
- **same-time**: [chat-thread.start.r.the-handle-counts-up-and-starts-again](../part-1-chat/chat-thread/start.md) · The handle is a number that starts again every time the app loads (today; answered: q.chat-is-not-stored).
- **time**: n/a, the conversation exists the moment the message is sent; what takes time afterwards is the reply, which is chat-thread.ask.r.the-pace-is-a-display-decision.
- **who-may**: [chat-thread.r.who-may](../part-1-chat/chat-thread/00-about.md) · Anyone with the app open may read, rename and delete any conversation (today; answered: q.chat-conversation-ownership).

## 8. Where the screen says something else

- screen.vault-page.ask-clavia shows: Ask Clavia. What really happens: nothing is asked of the person: the question is composed from the vault's name and sent, and the vault's files are not read (rule [chat-thread.start.r.a-vault-ask-sends-a-sentence-nobody-typed](../part-1-chat/chat-thread/start.md)).

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.the-pace-is-a-display-decision](../part-1-chat/chat-thread/ask.md) · The reply is spread out on a clock that starts nothing (today).
- [chat-thread.r.who-may](../part-1-chat/chat-thread/00-about.md) · Anyone with the app open may read, rename and delete any conversation (today; answered: q.chat-conversation-ownership).

## 10. Open questions on the way

- [q.chat-conversation-ownership](../part-1-chat/chat-thread/00-about.md) (one-way door, answered): Once a conversation is kept at all, who does it belong to, and who may read, rename and delete one? Nothing records whose a conversation is today — the record has a handle, a name, a line of text and the turns, and no field for a person — and nothing is checked, because the list is in the reader's own page. A conversation in this surface can hold a counterparty's redline, what a lawyer thinks of it, and a request before anybody outside legal has seen it. If no answer: wait.
- [q.chat-is-not-stored](../part-1-chat/chat-thread/00-about.md) (one-way door, answered): The master chat keeps nothing: reload the page and every conversation held in it is gone. Where should a conversation live, and in what shape? Two things turn on the answer and are worth holding apart while reading the options — whether a conversation survives a reload at all, and whether anybody other than the person who held it can ever reach one. Only the last three options buy the second. If no answer: wait.
- [q.chat-thread-start-hidden-section-address](../part-1-chat/chat-thread/start.md) (two-way door, answered): Signing in returns a person to the address they started from, and the sections hidden this phase (Templates, Agents, Vault, Contracts, Projects) still open by address, so a person can land on a page the menu hides. What should such an address open? If no answer: an address in a section hidden this phase opens New Chat; the sections not hidden open as addressed, including after sign-in.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
