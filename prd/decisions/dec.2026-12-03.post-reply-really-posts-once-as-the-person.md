---
id: dec.2026-12-03.post-reply-really-posts-once-as-the-person
kind: decision
title: Post reply really posts, once, as the person, in the thread the ask came from
status: agreed
---

# Post reply really posts, once, as the person, in the thread the ask came from

## 1. Question
Post reply sends words to real people in Slack or Gmail, under the lawyer's name. The PRD keeps "posting to Slack" out of v1, and also says "v1 needs real send, post and tag, or clear labels". For v1, does Post reply really post, as the person, in the thread the ask came from?

## 2. Choice

```decision
id: dec.2026-12-03.post-reply-really-posts-once-as-the-person
question: Post reply sends words to real people in Slack or Gmail, under the lawyer's name. The PRD keeps "posting to Slack" out of v1, and also says "v1 needs real send, post and tag, or clear labels". For v1, does Post reply really post, as the person, in the thread the ask came from?
options: [it posts for real, once, as the person and through their own account, in the thread the ask came from, only when they press it (recommended); for v1 it copies the reply only, and the button says Copy reply, so nothing claims to post]
chosen: it posts for real, once, as the person and through their own account, in the thread the ask came from, only when they press it
reason: Apoorva Ankit, for the PM team, on a question card, 2026-12-03: pm:answers.md "it posts for real, once, as the person and through their own account, in the thread the ask came from, only when they press it" (answering q.chat-thread-gather-my-actionables-post-reply-as-the-person).
door: one-way
decided_by: Apoorva Ankit
date: 2026-12-03
answers: [q.chat-thread-gather-my-actionables-post-reply-as-the-person]
changes: [chat-turn.build-an-actionables-inbox.r.post-reply-posts-once-in-the-thread-it-came-from, chat-turn.build-an-actionables-inbox.k.outside, chat-turn.build-an-actionables-inbox.k.outside-value]
may_change_if: the firm is unwilling to have words posted under a lawyer's name from inside Clavia
```

## 3. Why
**The second reversal of her PRD on the same day, and the same reasoning as the email one.** The PRD
keeps "posting to Slack" out of v1 and offers "clear labels" as the escape. She took real posting over
the honest label, exactly as she did for Send.

**Four limits make it a guard rather than an open door**, and all four are in her answer: it posts once,
as the person, through their own account, in the thread the ask came from, and only when they press it.
Not once ever — once per press, so a double press does not post twice.

**Why the escape was worse.** Under "Copy reply" the inbox saves a lawyer the reading and none of the
replying: they still go to Slack, find the thread and paste. The feature's whole value is that an ask and
its answer happen in one place.

**What it costs.** Words Clavia drafted reach a real Slack channel or mailbox under a lawyer's name.
"Through their own account" is the half that keeps this honest — nothing posts as a bot wearing a
lawyer's name — and it follows from
dec.2026-12-03.slack-and-gmail-are-read-through-the-persons-own-connection, which already made Slack and
Gmail per-person. The same connection that reads is the one that writes.
