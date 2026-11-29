---
id: chat-thread.seed
kind: action
thing: chat-thread
verb: create
title: Take in a conversation another screen wrote
feature: feat.chat-flows.scope.two-prefixes-are-not-flows
who_may: [actor.lawyer, actor.requester]
started_from: [screen.project-page.chat, screen.template-page.create-draft]
started_by: []
touches: []
writes_fields: [chat-thread.f.id, chat-thread.f.title, chat-thread.f.meta, chat-thread.f.messages]
writes_history: []
edits_kinds: []
status: draft
old_ids: []
---

# Take in a conversation another screen wrote

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-seed.md](../../answers/chat-thread-seed.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Two screens outside this part build a whole conversation themselves — handle, name, and an opening
exchange with both sides already written — and hand it over to be put in the list and opened. A
project's own chat is one; a draft created from a template is the other. This action takes what it
is given, puts it in front of the list unless something is already under that handle, and gives the
handle back. It writes no turn of its own and runs nothing: the first real reply comes when somebody
sends something, and it comes from the written planner, because neither handle carries a flow prefix
(chat-thread.ask.r.a-project-or-template-conversation-has-no-flow).

## 2. Rules

#### chat-thread.seed.r.takes-what-it-is-given · The conversation is used exactly as the other screen built it
**When** another screen hands over a conversation, **the system shall** put it in front of the list as it stands — its handle, its name and every turn in it — hand the handle back so that screen can open it, and start no reply.

```rule
id: chat-thread.seed.r.takes-what-it-is-given
ears: event
uses: [chat-thread.f.messages, chat-thread.f.title]
cases: []
states: []
status: unknown
decision: none
questions: [q.chat-thread-seed-waits-for-templates-and-projects]
examples: [chat-thread.seed.x.takes-what-it-is-given]
proofs: []
sources:
  - fe:clavia/chat/chatStore.ts "seed: (thread) => {"
  - fe:clavia/chat/chatStore.ts "if (!get().threads.some((t) => t.id === thread.id)) set((s) => ({ threads: [thread, ...s.threads] }))"
  - fe:clavia/chat/chatStore.ts "return thread.id"
```

Both opening exchanges are written by the screen that hands them over, and both put words in the
person's own bubble that the person never said: a project's chat opens with the project's stored
question, and a template's draft opens with a sentence asking for that template to be drafted
(`fe:clavia/projects/ProjectPage.tsx "{ role: 'user', text: c.q },"`,
`fe:clavia/templates/use/UseTemplatePage.tsx "{ role: 'user', text: `Draft ${/^[aeiou]/i.test(name) ? 'an' : 'a'} ${name}${who ? ` for ${who}` : ''}.` },"`).
The same thing is done by chat-thread.playbook-thread, and what it costs a reader is set out there.

#### chat-thread.seed.r.a-handle-already-in-the-list-is-left-alone · A conversation already there is returned untouched
**If** a conversation is already in the list under the handle being handed over, **then the system shall** change nothing at all — not its name and not one of its turns — and **shall** return that handle, so going back to the same project chat shows what was said in it rather than its opening exchange again.

```rule
id: chat-thread.seed.r.a-handle-already-in-the-list-is-left-alone
ears: unwanted
uses: [chat-thread.f.id]
cases: [same-time]
states: []
status: unknown
decision: none
questions: [q.chat-thread-seed-waits-for-templates-and-projects]
examples: [chat-thread.seed.x.a-handle-already-in-the-list-is-left-alone]
proofs: []
sources:
  - fe:clavia/chat/chatStore.ts "if (!get().threads.some((t) => t.id === thread.id)) set((s) => ({ threads: [thread, ...s.threads] }))"
  - fe:clavia/projects/ProjectPage.tsx "id: `proj-ses-${p.id}-${c.id}`,"
```

Which of the two screens this protects is decided by how each builds its handle. A project chat's
handle is made from the project and the chat it belongs to, so it is the same handle every time and
this rule does its job. A template draft's handle is new every time, so this rule never fires for it
and a second draft is a second conversation
(chat-thread.seed.r.a-template-draft-is-a-new-conversation-every-time).

#### chat-thread.seed.r.a-template-draft-is-a-new-conversation-every-time · Each draft from a template starts a conversation of its own
**When** a draft is created from a template, **the system shall** give its conversation a handle ending in five characters taken at random, so creating a draft from the same template twice leaves two conversations in History rather than reopening the first.

```rule
id: chat-thread.seed.r.a-template-draft-is-a-new-conversation-every-time
ears: event
uses: [chat-thread.f.id]
cases: []
states: []
status: unknown
decision: none
questions: [q.chat-thread-seed-waits-for-templates-and-projects]
examples: [chat-thread.seed.x.a-template-draft-is-a-new-conversation-every-time]
proofs: []
sources:
  - fe:clavia/templates/use/UseTemplatePage.tsx "id: `tpl-ses-${pbUid('draft')}`,"
  - fe:clavia/data/pbFormat.ts "export const pbUid = (pre: string) => `${pre}-${Math.random().toString(36).slice(2, 7)}`"
```

Two drafts of the same template are two different pieces of work, so a conversation each is the
right answer. What makes it worth a rule is that the handle is random rather than counted, so
nothing in it says which draft it belongs to, and the conversation and the draft can only be matched
by reading the conversation.

## 3. Examples

```example
id: chat-thread.seed.x.takes-what-it-is-given
rules: [chat-thread.seed.r.takes-what-it-is-given]
case: n/a: a plain behaviour, not a case
states: []
given:
  - the Northwind project holds a chat whose stored question is about its open-source register
when: Ana opens that chat for the first time
then:
  - it is the first row of History, named as the project named it
  - its first turn is in Ana's own bubble and reads the project's stored question, which Ana never typed
  - the reply under it was written by the project's page, and no reply is running
  - read back: Ana opens another screen and comes back through that History row, and the conversation shows the same two turns
proof: none
```

```example
id: chat-thread.seed.x.a-handle-already-in-the-list-is-left-alone
rules: [chat-thread.seed.r.a-handle-already-in-the-list-is-left-alone]
case: same-time
states: []
given:
  - Ana has opened the Northwind project's chat once and asked two questions in it
when: Ana leaves it, goes back to the project and opens the same chat again
then:
  - her two questions and their replies are still there
  - the opening exchange has not been written again, and nothing has moved to the top of History
  - the conversation is in the same place in History as it was
proof: none
```

```example
id: chat-thread.seed.x.a-template-draft-is-a-new-conversation-every-time
rules: [chat-thread.seed.r.a-template-draft-is-a-new-conversation-every-time]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana is on the Mutual NDA template and fills in Northwind as the counterparty
when: Ana creates a draft, goes back to the template, fills in Trellis and creates a second
then:
  - History holds two conversations, named for the template and each counterparty
  - neither handle says which draft it is, because each ends in five random characters
  - the first conversation is untouched by the second
  - read back: the rail's History shows the two rows, and opening each shows its own counterparty
proof: none
```

## 4. Ripple
None: this action changes no link. It writes a conversation whose handle carries no playbook id and
no draft id, so neither chat-thread.l.playbook nor chat-thread.l.draft has anything in it.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.seed~chat-turn.s.running | chat-turn.s.running | keep | a reply running in any other conversation is untouched, and the conversation taken in has no reply running in it: every turn it arrives with is already finished, and this action starts none | n/a: the write puts a whole conversation in front of the list and reads no turn of any other; the conversation it adds carries no running flag on any turn | today | fe:clavia/chat/chatStore.ts "if (!get().threads.some((t) => t.id === thread.id)) set((s) => ({ threads: [thread, ...s.threads] }))" |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.seed.k.same-time | same-time | chat-thread.seed.r.a-handle-already-in-the-list-is-left-alone |
| chat-thread.seed.k.copy | copy | n/a: a conversation is never copied; the two screens that hand one over build it from their own records every time |
| chat-thread.seed.k.outside | outside | n/a: nothing reaches outside the browser. Taking a conversation in writes one list in the page and tells nothing else |
| chat-thread.seed.k.who-may | who-may | chat-thread.r.only-the-starter-may-read-it |
| chat-thread.seed.k.time | time | n/a: it takes effect at once, and starts nothing that has to be waited for |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-thread.seed.t.create-draft | screen.template-page.create-draft | Create draft | a conversation is opened whose written reply says the template has been filled in, and no draft and no document exists anywhere afterwards | chat-thread.seed.r.takes-what-it-is-given | no |

## 8. Open questions
```question
id: q.chat-thread-seed-waits-for-templates-and-projects
blocks: [chat-thread.seed.r.takes-what-it-is-given, chat-thread.seed.r.a-handle-already-in-the-list-is-left-alone, chat-thread.seed.r.a-template-draft-is-a-new-conversation-every-time]
ask: These 3 rules say how the chat store takes in a conversation that a project page or a template page wrote. Both pages are in sections hidden this phase: chat-thread.r.a-hidden-section-address-opens-new-chat sends their addresses to New Chat. So no proof row can reach them. Do they wait until Templates and Projects come back?
options: [take them out of the book's target now, keep them as the record of what the code does, and write them again when Templates or Projects come back | keep them as the target, and prove them when Templates and Projects come back | keep them unknown until then]
recommended: take them out of the book's target now, keep them as the record of what the code does, and write them again when Templates or Projects come back
default_if_no_answer: take them out of the book's target now, keep them as the record of what the code does, and write them again when Templates or Projects come back
door: two-way
level: edge
who: [product]
status: open
answer: none
```

What else reaches this action is chat-thread.r.a-conversation-is-kept: a project's chat
and a template's draft are both built again from their own screens on every visit, and nothing of
what was said in either is kept — which is what the requirement now forbids, and which these two
screens will have to stop doing for it to hold.
