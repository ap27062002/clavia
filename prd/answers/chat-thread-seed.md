---
id: book.answer-chat-thread-seed
kind: generated
title: What happens when someone does this: Take in a conversation another screen wrote
status: generated
---

# What happens when: Take in a conversation another screen wrote

Action `chat-thread.seed`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/seed.md](../part-1-chat/chat-thread/seed.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Requester (`actor.requester`).
- **Started from:** "the chat's own title" on One project's own page (other part: part-8-projects. The same item control as screen.project-page.open-playbook, taking a different branch when the item is a chat. Two ids for one button, because the two branches start two different actions); "Create Draft" on One template's page (other part: part-3-templates. The foot of one template's page, as today; the screen is the Intake part's, since Use Template is Intake's as it already stands (Hitansh Chandra, 2026-11-27)).
- **Where the code starts it:** `screen.project-page.chat`, `screen.template-page.create-draft`.
- **Its own rules:** 3 (3 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Two screens outside this part build a whole conversation themselves — handle, name, and an opening
exchange with both sides already written — and hand it over to be put in the list and opened. A
project's own chat is one; a draft created from a template is the other. This action takes what it
is given, puts it in front of the list unless something is already under that handle, and gives the
handle back. It writes no turn of its own and runs nothing: the first real reply comes when somebody
sends something, and it comes from the written planner, because neither handle carries a flow prefix
(chat-thread.ask.r.a-project-or-template-conversation-has-no-flow).

(from [part-1-chat/chat-thread/seed.md](../part-1-chat/chat-thread/seed.md))

## 2. Rules it follows

#### chat-thread.seed.r.takes-what-it-is-given · The conversation is used exactly as the other screen built it
**When** another screen hands over a conversation, **the system shall** put it in front of the list as it stands — its handle, its name and every turn in it — hand the handle back so that screen can open it, and start no reply.
- Status: unknown; open: q.chat-thread-seed-waits-for-templates-and-projects.
- Example chat-thread.seed.x.takes-what-it-is-given: Given the Northwind project holds a chat whose stored question is about its open-source register. When Ana opens that chat for the first time. Then it is the first row of History, named as the project named it; its first turn is in Ana's own bubble and reads the project's stored question, which Ana never typed; the reply under it was written by the project's page, and no reply is running; read back: Ana opens another screen and comes back through that History row, and the conversation shows the same two turns.

#### chat-thread.seed.r.a-handle-already-in-the-list-is-left-alone · A conversation already there is returned untouched
**If** a conversation is already in the list under the handle being handed over, **then the system shall** change nothing at all — not its name and not one of its turns — and **shall** return that handle, so going back to the same project chat shows what was said in it rather than its opening exchange again.
- Status: unknown; open: q.chat-thread-seed-waits-for-templates-and-projects.
- Example chat-thread.seed.x.a-handle-already-in-the-list-is-left-alone: Given Ana has opened the Northwind project's chat once and asked two questions in it. When Ana leaves it, goes back to the project and opens the same chat again. Then her two questions and their replies are still there; the opening exchange has not been written again, and nothing has moved to the top of History; the conversation is in the same place in History as it was.

#### chat-thread.seed.r.a-template-draft-is-a-new-conversation-every-time · Each draft from a template starts a conversation of its own
**When** a draft is created from a template, **the system shall** give its conversation a handle ending in five characters taken at random, so creating a draft from the same template twice leaves two conversations in History rather than reopening the first.
- Status: unknown; open: q.chat-thread-seed-waits-for-templates-and-projects.
- Example chat-thread.seed.x.a-template-draft-is-a-new-conversation-every-time: Given Ana is on the Mutual NDA template and fills in Northwind as the counterparty. When Ana creates a draft, goes back to the template, fills in Trellis and creates a second. Then History holds two conversations, named for the template and each counterparty; neither handle says which draft it is, because each ends in five random characters; the first conversation is untouched by the second; read back: the rail's History shows the two rows, and opening each shows its own counterparty.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **keep**. A reply running in any other conversation is untouched, and the conversation taken in has no reply running in it: every turn it arrives with is already finished, and this action starts none.

## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a conversation is never copied; the two screens that hand one over build it from their own records every time.
- **outside**: n/a, nothing reaches outside the browser. Taking a conversation in writes one list in the page and tells nothing else.
- **same-time**: [chat-thread.seed.r.a-handle-already-in-the-list-is-left-alone](../part-1-chat/chat-thread/seed.md) · A conversation already there is returned untouched (unknown; open: q.chat-thread-seed-waits-for-templates-and-projects).
- **time**: n/a, it takes effect at once, and starts nothing that has to be waited for.
- **who-may**: [chat-thread.r.only-the-starter-may-read-it](../part-1-chat/chat-thread/00-about.md) · Only the person who started a conversation may read it, and only they can let anybody else in, outside a template's conversation (decided).

## 8. Where the screen says something else

- screen.template-page.create-draft shows: Create draft. What really happens: a conversation is opened whose written reply says the template has been filled in, and no draft and no document exists anywhere afterwards (rule [chat-thread.seed.r.takes-what-it-is-given](../part-1-chat/chat-thread/seed.md)).

## 9. Rules on other pages that decide part of this

- [chat-thread.r.only-the-starter-may-read-it](../part-1-chat/chat-thread/00-about.md) · Only the person who started a conversation may read it, and only they can let anybody else in, outside a template's conversation (decided).

## 10. Open questions on the way

- [q.chat-thread-seed-waits-for-templates-and-projects](../part-1-chat/chat-thread/seed.md) (two-way door, open): These 3 rules say how the chat store takes in a conversation that a project page or a template page wrote. Both pages are in sections hidden this phase: chat-thread.r.a-hidden-section-address-opens-new-chat sends their addresses to New Chat. So no proof row can reach them. Do they wait until Templates and Projects come back? If no answer: take them out of the book's target now, keep them as the record of what the code does, and write them again when Templates or Projects come back.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
