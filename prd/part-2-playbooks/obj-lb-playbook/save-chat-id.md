---
id: obj-lb-playbook.save-chat-id
kind: action
thing: obj-lb-playbook
verb: domain
title: Keep the id of a playbook's chat on the playbook
feature: feat.playbooks-build.scope.save-chat-id
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.playbook-chat.first-turn]
started_by: []
touches: [obj-lb-playbook.l.chat]
writes_fields: [obj-lb-playbook.f.chat-id]
writes_history: []
edits_kinds: []
reads: []
status: draft
old_ids: []
---

# Keep the id of a playbook's chat on the playbook

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-playbook-save-chat-id.md](../../answers/obj-lb-playbook-save-chat-id.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
When the first message in a playbook's chat makes the chat, its id is stored on the playbook. Then
any editor, on any device, opens the same chat with Edit with chat. When that chat is deleted, the
id is cleared, and the next Edit with chat starts a new one.

**Today the id is kept only in one browser's local storage**
(fe:clavia/playbooks/PlaybookAgentThread.tsx "function rememberCase(playbookKey: string, caseId: string) {"),
so another device, or another editor, finds the chat again only by reading the newest conversations.
The server half is built (LB-311): the field `chat_id` exists (obj-lb-playbook.f.chat-id), and
`LB | playbook.save_chat_id` stores a sent id on a playbook that keeps none
(be:entities/WORKFLOW_DEFINITION/6ae914b59be7ac5b0797cd3c_2.json "Store the chat id only while the playbook still keeps none"). It refuses a caller who is not
signed in, a blank key or id, and a playbook that does not exist. The start
`screen.playbook-chat.first-turn` is not built, so nothing calls it yet, and the rules below stay
decided until it is.

**Who may store it differs from the book.** The automation lets only the owner store the id
(be:entities/WORKFLOW_DEFINITION/6ae914b59be7ac5b0797cd3c_2.json "Only the owner of this playbook can save its chat. Nothing was written."). The book lets anyone
who may edit the playbook store it (obj-lb-playbook.c.may-edit), and that includes a person who may
open its chat. So an editor who is not the owner, and who sends the first message, would have the
id refused. That is the gap f.playbook-save-chat-id-owner-only.

## 2. Rules

#### obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id · The first message of a playbook's chat stores the chat's id on the playbook
**When** the first message in a playbook's chat makes the chat, **the system shall** store the chat's id on the playbook, and Edit with chat shall open that chat for any editor on any device.

```rule
id: obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id
ears: event
uses: [obj-lb-playbook.f.chat-id, obj-lb-playbook.c.may-edit]
cases: []
states: [obj-lb-playbook.s.draft, obj-lb-playbook.s.live]
status: decided
decision: dec.2026-11-02.playbook-stored-shape
questions: [q.obj-lb-playbook-chat-id-stored]
examples: [obj-lb-playbook.save-chat-id.x.ana-opens-it-on-her-laptop]
proofs: [tests/automations/6ae914b59be7ac5b0797cd3c.json#first-save-stores-the-id, tests/automations/6ae914b59be7ac5b0797cd3c.json#blank-inputs-refused, tests/automations/6ae914b59be7ac5b0797cd3c.json#unknown-playbook-refused]
sources:
  - pm:answers.md "the playbook keeps the id of its chat, so any editor on any device opens the same chat"
  - be:entities/WORKFLOW_DEFINITION/6ae914b59be7ac5b0797cd3c_2.json "Store the chat id only while the playbook still keeps none"
```

#### obj-lb-playbook.save-chat-id.r.a-playbook-made-by-a-create-chat-keeps-that-chat · A playbook made by Build with AI keeps the chat that made it
**When** the import makes a new playbook from a Build with AI chat, **the system shall** store that chat's id on the new playbook.

```rule
id: obj-lb-playbook.save-chat-id.r.a-playbook-made-by-a-create-chat-keeps-that-chat
ears: event
uses: [obj-lb-playbook.f.chat-id]
cases: [create]
states: [obj-lb-playbook.s.draft]
status: decided
decision: dec.2026-11-02.playbook-stored-shape
questions: [q.obj-lb-playbook-chat-id-stored]
examples: [obj-lb-playbook.save-chat-id.x.build-with-ai-keeps-its-chat]
proofs: []
sources:
  - pm:answers.md "store it: the playbook keeps the id of its chat"
```

The create chat links the playbook only while it is still on screen when the reply ends. A person
who left before then left the playbook with no chat, and Edit with chat opened a new one (Atlas
LB-527). So Edit with chat also reads the newest conversations for the one whose agent playbook this
playbook was imported from, opens it, and stores it then
(fe:clavia/playbooks/playbookChat.ts "if (sourceId && agentPlaybookOf(got.messages)?.entityId === sourceId) return ids[i]!").
A kept chat whose read fails is opened anyway, never swapped for a new chat
(fe:clavia/playbooks/playbookChat.ts "if (i < kept) return ids[i]!").

#### obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id · When the chat is deleted, the id is cleared
**When** the chat whose id a playbook keeps is deleted, **the system shall** clear the id on the playbook, so the next Edit with chat starts a new chat.

```rule
id: obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id
ears: event
uses: [obj-lb-playbook.f.chat-id]
cases: [link]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-playbook-chat-id-when-copied-or-gone]
examples: [obj-lb-playbook.save-chat-id.x.the-chat-is-deleted]
proofs: []
sources:
  - pm:answers.md "when the chat is deleted the id is cleared and the next Edit with chat starts a new one"
```

Deleting a chat is part-1's action. Its page owes this ripple on obj-lb-playbook.l.chat.

#### obj-lb-playbook.save-chat-id.r.two-first-chats-at-once · When two editors start a chat at once, the first one stored stays
**If** two editors each start a chat on a playbook that keeps no chat id yet, at the same time, **then the system shall** keep the chat whose id was stored first; the other device moves onto it on its next open, and its own chat stays in its history.

```rule
id: obj-lb-playbook.save-chat-id.r.two-first-chats-at-once
ears: unwanted
uses: [obj-lb-playbook.f.chat-id]
cases: [same-time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-playbook-two-first-chats]
examples: [obj-lb-playbook.save-chat-id.x.two-at-once]
proofs: [tests/automations/6ae914b59be7ac5b0797cd3c.json#first-stored-id-stays]
sources:
  - pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks"
  - be:entities/WORKFLOW_DEFINITION/6ae914b59be7ac5b0797cd3c_2.json "The first stored id stays: a chat id is already stored?"
  - be:entities/WORKFLOW_DEFINITION/6ae914b59be7ac5b0797cd3c_2.json "This playbook already keeps a chat, so its stored chat id was kept."
```

## 3. Examples

```example
id: obj-lb-playbook.save-chat-id.x.ana-opens-it-on-her-laptop
rules: [obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id]
case: link
states: [obj-lb-playbook.s.draft]
given:
  - Ana's draft "Vendor MSA" keeps no chat id
when: Ana presses Edit with chat on her desktop and sends her first message, then opens "Vendor MSA" on her laptop and presses Edit with chat
then:
  - the chat's id is stored on "Vendor MSA"
  - read back: the laptop opens the same chat, with Ana's first message in it
proof: none
```

```example
id: obj-lb-playbook.save-chat-id.x.build-with-ai-keeps-its-chat
rules: [obj-lb-playbook.save-chat-id.r.a-playbook-made-by-a-create-chat-keeps-that-chat]
case: create
states: [obj-lb-playbook.s.draft]
given:
  - Ana starts Build with AI
when: the agent's reply makes the playbook "SaaS Reseller"
then:
  - "SaaS Reseller" keeps the id of that chat
  - read back: Edit with chat on "SaaS Reseller", opened next day, opens the same chat
proof: none
```

```example
id: obj-lb-playbook.save-chat-id.x.the-chat-is-deleted
rules: [obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id]
case: link
states: [obj-lb-playbook.s.draft]
given:
  - "Vendor MSA" keeps the id of Ana's chat
when: Ana deletes that chat from her history
then:
  - "Vendor MSA" keeps no chat id
  - read back: Edit with chat on "Vendor MSA" opens a new, empty chat
proof: none
```

```example
id: obj-lb-playbook.save-chat-id.x.two-at-once
rules: [obj-lb-playbook.save-chat-id.r.two-first-chats-at-once]
case: same-time
states: [obj-lb-playbook.s.draft]
given:
  - "Vendor MSA" keeps no chat id, and Ana and Ben may both edit it
when: both send a first message in the same second, on two devices
then:
  - the playbook keeps the id of the chat stored first, Ana's
  - read back: Ben's next Edit with chat opens Ana's chat; Ben's own chat stays in his history
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| obj-lb-playbook.save-chat-id~obj-lb-playbook.l.chat | obj-lb-playbook.l.chat | keep | the chat id is set once and kept until that chat is deleted | obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id | decided | see obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id |

## 5. People part way through
None: a playbook has no part-way state (obj-lb-playbook, section 4).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-playbook.save-chat-id.k.same-time | same-time | obj-lb-playbook.save-chat-id.r.two-first-chats-at-once |
| obj-lb-playbook.save-chat-id.k.copy | copy | obj-lb-playbook.lb-playbook-duplicate.r.a-copy-starts-with-no-chat |
| obj-lb-playbook.save-chat-id.k.outside | outside | n/a: the chat is the platform's own record in the same tenant; nothing is sent anywhere |
| obj-lb-playbook.save-chat-id.k.who-may | who-may | obj-lb-playbook.r.every-write-checks-the-editor |
| obj-lb-playbook.save-chat-id.k.time | time | n/a: the id is stored when the first message makes the chat |
| obj-lb-playbook.save-chat-id.k.changed-while-open | changed-while-open | obj-lb-playbook.save-chat-id.r.two-first-chats-at-once |
| obj-lb-playbook.save-chat-id.k.empty-input | empty-input | n/a: the id comes from the chat the first message makes; with no message there is no chat and nothing to store |
| obj-lb-playbook.save-chat-id.k.deleted-link | deleted-link | obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id |

## 7. Screen text that must match
None: storing the chat id says nothing on screen.

## 8. Open questions

```question
id: q.obj-lb-playbook-chat-id-stored
blocks: [obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id, obj-lb-playbook.save-chat-id.r.a-playbook-made-by-a-create-chat-keeps-that-chat, obj-lb-playbook.f.chat-id]
ask: Today each browser keeps which chat a playbook was worked in, so another device or another editor opens another chat. Should the playbook keep its chat's id?
options: [store it: the playbook keeps the id of its chat, so any editor on any device opens the same chat (recommended); keep it in each browser, as today]
recommended: store it: the playbook keeps the id of its chat, so any editor on any device opens the same chat (recommended)
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "store it: the playbook keeps the id of its chat, so any editor on any device opens the same chat". dec.2026-11-02.playbook-stored-shape carries it
```

```question
id: q.obj-lb-playbook-two-first-chats
blocks: [obj-lb-playbook.save-chat-id.r.two-first-chats-at-once]
ask: Two editors each start a chat on a playbook that keeps no chat id yet, at the same moment. Which chat does the playbook keep?
options: [the first one stored stays; the other device moves onto it on its next open, and its own chat stays in its history (recommended); the last one stored wins]
recommended: the first one stored stays; the other device moves onto it on its next open, and its own chat stays in its history (recommended)
default_if_no_answer: the first one stored stays; the other device moves onto it on its next open, and its own chat stays in its history (recommended)
door: two-way
who: the PM, Saumya Pandey
status: answered
answer: the recommended option — pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks". Decided by Saumya Pandey (delegated in chat 2026-11-02); step: recommended. dec.2026-10-27.pm-is-the-reference carries it
```
