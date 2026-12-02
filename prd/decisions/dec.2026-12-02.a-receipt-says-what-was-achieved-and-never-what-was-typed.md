---
id: dec.2026-12-02.a-receipt-says-what-was-achieved-and-never-what-was-typed
kind: decision
title: A receipt says what was achieved and never what was typed, on every surface and for every secret
status: agreed
---

# A receipt says what was achieved and never what was typed, on every surface and for every secret

## 1. Question
An answered card stays in the conversation as a one-line receipt, and the one place a person types a
secret today is the unlock card, where her PRD says the receipt reads unlocked and never the
password. That flow is specified and not built. Does the rule hold for every surface the unlock card
reaches, and for any other secret a card may one day ask for, or only for passwords in the chat?

## 2. Choice

```decision
id: dec.2026-12-02.a-receipt-says-what-was-achieved-and-never-what-was-typed
question: Does a receipt's never-carry-the-value rule hold on every surface and for every secret, or only for the password of the unlock card in the chat?
options: [yes, on every surface and for every secret: a receipt says what was achieved and never what was typed (recommended) | only for the chat flows, and the templates upload keeps its own way out (remove the password and add it again) | the receipt may name the file and nothing else, with no line at all where a secret was used]
chosen: yes, on every surface and for every secret: a receipt says what was achieved and never what was typed
reason: Apoorva Ankit answered on 2026-12-02, the option the book recommended, in her own words: pm:answers.md "everywhere, and for every secret: a receipt says what was achieved and never what was typed"
door: one-way
decided_by: Apoorva Ankit
date: 2026-12-02
answers: [q.chat-asks-receipt-never-carries-a-secret]
changes: [chat-turn.leave-a-receipt.r.a-receipt-never-carries-a-secret]
may_change_if: a typed value is found in a receipt line, a transcript or a log
```

## 3. Why

**This one went with what the book recommended.** There is no cost she had to be talked into here:
the recommendation and her answer are the same choice, and her wording is wider than the question
needed to be.

**Why it is its own page and not a paragraph on the locked-file decision.**
dec.2026-12-02.a-locked-file-is-asked-for-its-password answers whether we ask for a password at all,
where we ask, which locks it opens, and what is recorded of the unlocking. Its question is about
asking. This answer is about what the record afterwards may hold, it reaches a surface that page does
not name — any card, not only the unlock card — and it is about secrets of every kind, not about
passwords. Putting it under that decision would have widened that page's question after the fact, and
a reader coming to it for the password ruling would find a rule about secrets in general with no
question above it to explain why. So it stands on its own, and names the locked-file decision rather
than joining it.

**What her wording buys.** Because she said "for every secret" and not "for the password", the rule
on chat-turn.leave-a-receipt names no kind of secret. A card nobody has designed yet, asking for
something nobody has thought of, is already covered, and whoever designs that card has no new
question to ask about what its receipt may show. That is the whole of why the question was worth
putting to her rather than reading her PRD narrowly.

**One-way, because it is privacy and a leak cannot be unread.** A typed value that reaches a receipt
line reaches every reader of the conversation and every transcript of it. So it is hers and not an
agent's.

**What this decision does not settle.** Who may answer a card at all is
q.chat-asks-who-may-answer-a-card, and what a receipt shows when the thing it named is deleted is
q.chat-asks-receipt-when-what-it-named-is-gone. Neither turns on this answer. What a receipt holds is
also not what the work log holds: that a step says what it read, whoever is looking, is
dec.2026-12-02.a-citation-is-free-of-the-readers-permissions, and a secret is not something Clavia
read but something a person typed, so the two do not meet.
