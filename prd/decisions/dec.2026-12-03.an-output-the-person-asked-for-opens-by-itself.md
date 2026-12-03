---
id: dec.2026-12-03.an-output-the-person-asked-for-opens-by-itself
kind: decision
title: An output the person asked for opens beside the chat; one a job made unasked waits on its card
status: agreed
---

# An output the person asked for opens beside the chat; one a job made unasked waits on its card

## 1. Question
The PRD says the pack's email waits on its card (R-2.2). It says nothing for the email of a summary or of an issues list, which a follow-up asks for. Does every job's email wait on its card, or does a follow-up's email open by itself beside the chat?

## 2. Choice

```decision
id: dec.2026-12-03.an-output-the-person-asked-for-opens-by-itself
question: The PRD says the pack's email waits on its card (R-2.2). It says nothing for the email of a summary or of an issues list, which a follow-up asks for. Does every job's email wait on its card, or does a follow-up's email open by itself beside the chat?
options: [the pack's email waits on its card; an email a follow-up asks for opens by itself beside the chat | every email waits on its card]
chosen: the pack's email waits on its card; an email a follow-up asks for opens by itself beside the chat
reason: Apoorva Ankit, for the PM team, on a question card, 2026-12-03: pm:answers.md "the pack's email waits on its card; an email a follow-up asks for opens by itself beside the chat" (answering q.chat-turn-draft-an-email-when-a-job-email-opens).
searched: [pm:request-2026-11-18-chat-prd.md R-2.2 (the pack's email waits on its card), pm:request-2026-11-18-chat-prd.md R-7.4 (a summary sent to a named person), pm:request-2026-11-18-chat-prd.md R-8.2 (an issues list emailed on), prd/part-1-chat/chat-turn/draft-an-email.md, prd/part-1-chat/screens/part-1-chat.md]
door: one-way
decided_by: Apoorva Ankit
date: 2026-12-03
answers: [q.chat-turn-draft-an-email-when-a-job-email-opens]
changes: [chat-turn.draft-an-email.r.an-email-is-a-draft-the-person-sends]
may_change_if: the two behaviours prove confusing on the screens, or a job's unasked output opens over work the person was reading
```

## 3. Why
**She answered with a principle, not a case**: "every output is based in user query if a user asks for
something output build that in chat". Read against this question it settles it the recommended way, and
it gives the reason the book did not have: what decides whether a panel opens by itself is whether the
person asked for that output.

**So the two behaviours are one rule.** The deal review pack's email waits on its card because nobody
asked for an email — the pack made four outputs at once, and a panel that opened itself would open over
whichever of the four the lawyer was reading. An email a lawyer asked for as a follow-up opens straight
away, because making them press a card to see the thing they just requested is a step that buys nothing.

**It is written here on the email only, and that is deliberate.** Her principle plainly reaches the table,
the deck, the document, the calendar and the inbox as well, and applying it to those rules would change
rules she was not asked about. The wider reading is recorded as a question for her rather than taken, so
nothing is widened by inference.

**The cost she was shown.** One surface, two behaviours, which the screens page has to spell out for
every output that can arrive either way.
