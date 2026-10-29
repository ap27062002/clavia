---
id: conv.money
kind: conventions
title: How a money figure is shown, and what is behind it
status: draft
old_ids: []
---

# How a money figure is shown, and what is behind it

## 1. What it covers

Every screen of the master chat that shows a sum of money: the price under each reply
(screen.bot-turn.cost-chip) and the running total in the conversation's header
(screen.thread-screen.cost), with its tooltip. Three rows cite this page.

Two kinds of rule, and they are different claims. The first three are about **shape** — the
characters on screen, the floor under them, and the bands the figure is drawn in. The last is about
**standing**: what the number is worked out from, and the fact that nothing anywhere bills it. One of
the four carries `status: conflict`, because the product keeps it in one of the two places it shows
money and not in the other; the rule says what is owed and names the breach rather than claiming a
convention the code contradicts. That belongs here rather
than on one action's page because the figure is drawn by two different screens and read by a person
as one claim about money. How the per-turn number is actually computed is not here: it is
chat-turn.r.the-cost-is-worked-out-from-the-length-of-the-answer, on the page of the thing it is a
field of.

## 2. Rules

#### conv.money.r.a-money-figure-is-a-dollar-sign-and-two-decimals · A money figure is a dollar sign and exactly two decimals
**While** a screen of the master chat shows a sum of money, **the system shall** write it as a dollar sign followed by exactly two decimal places — never one, never three, and never a bare number.

```rule
id: conv.money.r.a-money-figure-is-a-dollar-sign-and-two-decimals
ears: state
uses: [chat-turn.f.cost, chat-thread.f.cost]
cases: []
states: []
status: today
decision: none
questions: []
examples: [conv.money.x.a-money-figure-is-a-dollar-sign-and-two-decimals]
proofs: []
sources:
  - fe:clavia/chat/cost.ts:37 "n < 0.01 && n > 0 ? '<$0.01'"
  - fe:clavia/chat/ThreadScreen.tsx:171 "{usd(costOf(m))}"
  - fe:clavia/chat/ThreadScreen.tsx:356 "{total.toFixed(2)}"
```

This much is true of both places a sum of money is drawn, and they get there by different routes: the
price under a reply goes through the shared formatter, and the conversation's own total builds itself
from a dollar sign in its own markup plus a two-decimal number. The next rule is where those two
routes stop agreeing.

#### conv.money.r.a-sum-under-a-cent-is-never-rounded-to-nothing · A sum above zero and under a cent must never read as nothing
**While** a screen of the master chat shows a sum of money that is above zero and under one cent, **the system shall** write it as `<$0.01` and **shall not** round it down to `$0.00` — a reply that cost a third of a cent was not free, and `$0.00` is the one reading a person must not be given. **The product does not meet this everywhere**: the shared formatter does it, and the figure on the face of the conversation's total does not, so the breach is a gap in the code and not a second convention.

```rule
id: conv.money.r.a-sum-under-a-cent-is-never-rounded-to-nothing
ears: state
uses: [chat-turn.f.cost, chat-thread.f.cost]
cases: []
states: []
status: conflict
decision: none
questions: [q.chat-cost-is-invented]
examples: [conv.money.x.a-sum-under-a-cent-is-never-rounded-to-nothing]
proofs: []
sources:
  - fe:clavia/chat/cost.ts:37 "n < 0.01 && n > 0 ? '<$0.01'"
  - fe:clavia/chat/ThreadScreen.tsx:171 "{usd(costOf(m))}"
  - fe:clavia/chat/ThreadScreen.tsx:351 "This chat has cost ${usd(total)}"
  - fe:clavia/chat/ThreadScreen.tsx:356 "{total.toFixed(2)}"
```

**Where the two disagree, in one control.** The conversation's header draws a single button. Its
tooltip is built with the shared formatter, so a total above zero and under a cent reads
`This chat has cost <$0.01` (fe:clavia/chat/ThreadScreen.tsx:351 "This chat has cost ${usd(total)}").
The figure on the face of that same button does not use the formatter at all: it draws its own dollar
sign and prints the total to two decimals with no guard
(fe:clavia/chat/ThreadScreen.tsx:356 "{total.toFixed(2)}"). So one control, at one moment, shows
`$0.00` and says under a cent. The price under a reply has no such split — it is the formatter's
output and nothing else (fe:clavia/chat/ThreadScreen.tsx:171 "{usd(costOf(m))}").

The status is `conflict` rather than `today` because the sentence above is what the product owes a
person and one of its two call sites does not pay it; writing it as `today` would make this page
claim a convention its own evidence contradicts. It is named against q.chat-cost-is-invented because
that question settles it either way without anybody having to rule on formatting: two of its options
take the money figure off the screen altogether, which retires this rule, and the other two keep it,
which makes the header's face a defect for a developer to close by passing the total through the same
formatter the tooltip already uses.

#### conv.money.r.a-money-figure-is-also-drawn-as-a-band-against-five-dollars · A money figure carries a band, and the ceiling it is banded against is advice
**While** a screen of the master chat shows a sum of money, **the system shall** draw it in one of three bands — under two dollars, under five, and five or more — and **shall not** stop, warn or refuse anything at any of them: the five dollars a conversation is banded against is advice to start a new one, never a limit.

```rule
id: conv.money.r.a-money-figure-is-also-drawn-as-a-band-against-five-dollars
ears: state
uses: [chat-turn.f.cost, chat-thread.f.cost]
cases: []
states: []
status: today
decision: none
questions: []
examples: [conv.money.x.a-money-figure-is-also-drawn-as-a-band-against-five-dollars]
proofs: []
sources:
  - fe:clavia/chat/cost.ts:35 "n < 2 ? 'low' : n < 5 ? 'mid' : 'high'"
  - fe:clavia/chat/cost.ts:34 "past it, start a new one."
  - fe:clavia/chat/ThreadScreen.tsx:351 "data-band={costBand(total)}"
```

#### conv.money.r.nothing-meters-a-money-figure-in-the-chat · No money figure in the chat is metered by anything
**While** a screen of the master chat shows a sum of money, **the system shall** have worked that sum out on the spot from the shape of what is already on screen, and **shall not** read any meter, any usage record or any bill — so no figure shown anywhere in the chat is a record of money that was spent, and the book writes every one of them as an estimate.

```rule
id: conv.money.r.nothing-meters-a-money-figure-in-the-chat
ears: state
uses: [chat-turn.f.cost, chat-thread.f.cost]
cases: []
states: []
status: today
decision: none
questions: [q.chat-cost-is-invented]
examples: [conv.money.x.nothing-meters-a-money-figure-in-the-chat]
proofs: []
sources:
  - fe:clavia/chat/cost.ts:6 "const TIER = {"
  - fe:clavia/chat/cost.ts:18 "const words = m.text.split(/\s+/).filter(Boolean).length"
  - fe:clavia/chat/chatStore.ts:18 "There is no model behind this"
```

The two tiers the arithmetic prices against are named `opus` and `sonnet`
(fe:clavia/chat/cost.ts:7 "opus: { in: 15, out: 75 }", fe:clavia/chat/cost.ts:8 "sonnet: { in: 3, out: 15 }").
**One of those two names is a model the composer offers and the other is offered nowhere**:
screen.composer.model-pick lists Claude Sonnet 5 (fe:clavia/chat/Composer.tsx:89 "sonnet', n: 'Claude Sonnet 5'")
and offers nothing called Opus. Which tier a turn is priced at is decided by whether the reply
produced a card or claimed more than four result rows, never by what anybody picked — the pick does
not reach the turn at all (chat-thread.ask.r.the-model-choice-never-reaches-the-turn). So the cheaper
tier is named after a model a person can choose and still has nothing to do with their choice, which
is the more misleading of the two halves and is worth stating plainly rather than saying that
neither name is offered.

## 3. Examples

```example
id: conv.money.x.a-money-figure-is-a-dollar-sign-and-two-decimals
rules: [conv.money.r.a-money-figure-is-a-dollar-sign-and-two-decimals]
case: "n/a: a convention that holds on every screen that shows money, not a case"
states: []
given:
  - a conversation has one finished reply whose figure works out at 1.5
when: Priya reads that conversation
then:
  - the reply's chip reads "$1.50", with a dollar sign and two decimal places, not "$1.5"
  - the header's total reads "$1.50" as well, though it is built a different way
proof: none
```

```example
id: conv.money.x.a-sum-under-a-cent-is-never-rounded-to-nothing
rules: [conv.money.r.a-sum-under-a-cent-is-never-rounded-to-nothing]
case: "n/a: a convention that holds on every screen that shows money, not a case"
states: []
given:
  - a conversation has one finished reply whose figure works out at 0.004
when: Priya reads that conversation and rests the pointer on the header's total
then:
  - the reply's own chip reads "<$0.01" and not "$0.00", which is what the convention asks
  - the tooltip on the header's total reads "This chat has cost <$0.01"
  - the figure on the face of that same button reads "$0.00", which is the breach: one control tells her nothing was spent and under a cent at the same moment
  - what the convention requires is the first of those three readings, and the third is a gap for a developer to close
proof: none
```

```example
id: conv.money.x.a-money-figure-is-also-drawn-as-a-band-against-five-dollars
rules: [conv.money.r.a-money-figure-is-also-drawn-as-a-band-against-five-dollars]
case: "n/a: a convention that holds on every screen that shows money, not a case"
states: []
given:
  - a conversation's replies add up to 6.40
when: Priya sends another message in that conversation
then:
  - the header's figure is drawn in the third band
  - the message is taken and answered exactly as it would have been at 0.40
  - nothing on screen refuses the message, warns her, or asks her to start a new conversation
proof: none
```

```example
id: conv.money.x.nothing-meters-a-money-figure-in-the-chat
rules: [conv.money.r.nothing-meters-a-money-figure-in-the-chat]
case: "n/a: a convention that holds on every screen that shows money, not a case"
states: []
given:
  - a conversation has one finished reply showing a figure of $0.31
when: Priya asks what that 31 cents was spent on
then:
  - nothing in the product can answer her, because no meter, usage record or bill was read to produce it
  - the figure was worked out from the words of the reply and the rows its trace claims, both of which were written into the code by hand
  - the same reply shows the same figure on the next person's screen, and no money moved for either of them
proof: none
```

## 4. Open questions

Whether a figure in money is the right thing to show at all is q.chat-cost-is-invented, asked on
[chat-turn/00-about.md](../part-1-chat/chat-turn/00-about.md) by the owner of the field. This page
names it and does not re-ask it.
