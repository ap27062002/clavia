---
id: dec.2026-11-14.lb-621-link-opens-draft-comments
kind: decision
title: A link's role counts for a draft playbook's comments, as it already does for the chat and the playbook
status: agreed
skill_version: git:a264ba28 files:829bc25f
---

# A link's role counts for a draft playbook's comments, as it already does for the chat and the playbook

## 1. Question
For LB-621, slice.lb-621-commenter-chat (`questions.md`, `q.lb-621-link-opens-draft-comments`)
asked: when the owner shares the playbook's chat by link, the link opens the chat to every user of
the tenant. The playbook's comments now follow the chat's roles, so while the link is on, every
signed-in user may also read and write the comments of the playbook, while it is a draft too.
Should a link share open a draft playbook's comments to the tenant this way?

## 2. Choice

```decision
id: dec.2026-11-14.lb-621-link-opens-draft-comments
question: Should a link share of a playbook's chat open a draft playbook's comments to the whole tenant, the way it already opens the chat?
options: [keep as built: the link's role counts for the comments, as it does for the chat and the playbook; the link opens the chat only, and a draft's comments stay with the owner and the people the chat is shared with by name]
chosen: keep as built: the link's role counts for the comments, as it does for the chat and the playbook
reason: pm:answers.md "keep as built: the link's role counts for the comments, as it does for the chat and the playbook"
door: one-way
decided_by: Sujal Aggarwal
date: 2026-11-14
answers: [q.lb-621-link-opens-draft-comments]
changes: []
keeps_today: the comments gate already counts the chat's link row for anyone signed in (fe:data/chatShare.ts "mappings.find((m) => m.principalType === 'g')"), the same row the chat controls already count; this answer keeps it that way
may_change_if: the PM later wants a draft's confidential content held back from a link that is meant only to let someone join the chat
```

## 3. Why
Sujal Aggarwal gave this answer on 2026-11-14, after a call with Nishtha Sharma, QA, on Atlas
LB-621. It keeps the link's reach consistent with how it already behaves for everything else on
the chat: the PM chose link sharing for the chat on 2026-10-31 knowing it reaches the whole tenant
(`pm:request-2026-10-31-chat-history-chargepoint-parity.md "knowing a link share opens the chat to
every user of the tenant"`), and this answer extends that same, already-accepted reach to the
comments the chat's roles now gate.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
