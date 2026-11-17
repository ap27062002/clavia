---
id: dec.2026-11-17.one-chat-per-playbook
kind: decision
title: One chat per playbook; a chat from before that rule still opens by its own grant
status: agreed
---

# One chat per playbook; a chat from before that rule still opens by its own grant

## 1. Question
LB-913 (verified on QA): sharing the chat an owner is actually working on left the person they
shared it with refused — "You need access" — because the chat page checked rights only against
the playbook's STORED chat (`chat_id`), never the chat named in the address (`?case=`), on a
playbook that already had more than one chat from before `chat_id` existed. Does the playbook
keep more than one chat, or does the gate also honour a grant on a different, older chat?

## 2. Choice

```decision
id: dec.2026-11-17.one-chat-per-playbook
question: Should a playbook ever keep more than one chat, or should the chat page also accept a grant on an older, unstored chat?
options: [one chat per playbook stays the rule; the chat page also accepts a person's own grant on the address's case, but only once it is sure that case belongs to this very playbook (same owner, and its runtime context or source chat names the playbook) | let a playbook keep any number of chats, and check rights against whichever the address names]
chosen: one chat per playbook stays the rule; the chat page also accepts a person's own grant on the address's case, but only once it is sure that case belongs to this very playbook (same owner, and its runtime context or source chat names the playbook)
reason: Sujal Aggarwal, in chat, 17 Nov 2026 -- "ONE CHAT PER PLAYBOOK." A playbook keeping many
  chats would need its own list, its own "which chat is current" UI and a bigger change to
  save-chat-id; the fallback closes the real gap (an owner sharing the chat they are actually in)
  without widening what the playbook stores.
door: one-way
decided_by: Sujal Aggarwal (in chat, 17 Nov 2026)
date: 2026-11-17
answers: []
changes: [obj-lb-playbook.save-chat-id.r.an-earlier-chat-still-opens-by-its-own-grant, obj-lb-playbook.l.chat, obj-lb-playbook.save-chat-id~obj-lb-playbook.l.chat]
may_change_if: a playbook is asked to keep more than one chat on purpose, or the fallback's
  same-owner-and-related test turns out too narrow for a real case the coordinator finds on QA
```

## 3. Why
The playbook keeps exactly one stored chat (`chat_id`, obj-lb-playbook.save-chat-id,
dec.2026-11-02.playbook-stored-shape) and that stays unchanged. A second chat is never written to
the row, today or by this decision. What changes is only how the chat page itself decides WHO MAY
OPEN IT: the stored chat is tried first as always, and only once it answers "no" for this person
does the page look at the case the address names instead — never the other way round, and never
when the stored chat already lets them in.

That second look (`obj-lb-playbook.save-chat-id.r.an-earlier-chat-still-opens-by-its-own-grant`,
`fallbackCaseMatches` in fe:clavia/playbooks/playbookChat.ts) is where the real guardrail sits, so
its exact test lives on that rule's own page, not repeated here. The standing authority for who
decides this kind of door is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md); this one was decided directly by Sujal Aggarwal in chat, as the person who raised LB-913.
