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
**standing**: what the number is worked out from, and the fact that nothing anywhere bills it. All
four are `status: today`: they say what the product does, and the second is scoped to the two places
that keep its floor because a third does not. **Whether any of it should be on screen at all is no
longer this book's to settle** — the PM handed that to the developers on 2026-10-29 (§4). That belongs here rather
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
  - fe:clavia/chat/ThreadScreen.tsx:172 "{usd(costOf(m))}"
  - fe:clavia/chat/ThreadScreen.tsx:365 "{total.toFixed(2)}"
```

This much is true of both places a sum of money is drawn, and they get there by different routes: the
price under a reply goes through the shared formatter, and the conversation's own total builds itself
from a dollar sign in its own markup plus a two-decimal number. The next rule is where those two
routes stop agreeing.

#### conv.money.r.a-sum-under-a-cent-is-never-rounded-to-nothing · Under a reply and in a tooltip, a sum under a cent reads as under a cent
**While** the master chat shows a sum of money that is above zero and under one cent **under a reply, or in a tooltip that names a sum**, **the system shall** write it as `<$0.01` and **shall not** round it down to `$0.00` — a reply that cost a third of a cent was not free, and `$0.00` is the one reading a person must not be given.

```rule
id: conv.money.r.a-sum-under-a-cent-is-never-rounded-to-nothing
ears: state
uses: [chat-turn.f.cost, chat-thread.f.cost]
cases: []
states: []
status: today
decision: none
questions: []
examples: [conv.money.x.a-sum-under-a-cent-is-never-rounded-to-nothing]
proofs: []
sources:
  - fe:clavia/chat/cost.ts:37 "n < 0.01 && n > 0 ? '<$0.01'"
  - fe:clavia/chat/ThreadScreen.tsx:172 "{usd(costOf(m))}"
  - fe:clavia/chat/ThreadScreen.tsx:360 "This chat has cost ${usd(total)}"
```

**The rule is scoped to those two places because there is a third that does not keep it, and the
scope is the honest way to say so.** The conversation's header draws a single button. Its tooltip is
built with the shared formatter, so a total above zero and under a cent reads
`This chat has cost <$0.01` (fe:clavia/chat/ThreadScreen.tsx:360 "This chat has cost ${usd(total)}").
The figure on the face of that same button does not use the formatter at all: it draws its own dollar
sign and prints the total to two decimals with no guard
(fe:clavia/chat/ThreadScreen.tsx:365 "{total.toFixed(2)}"). So one control, at one moment, shows
`$0.00` and says under a cent.

**Why this rule is scoped and `today` rather than a conflict waiting to be settled.** It carried
`status: conflict` until 2026-10-29, and the reasoning was sound at the time: two of
q.chat-cost-is-invented's four options took the money figure off the screen and two kept it, so
whichever way that question went, the breach above resolved with it. That is no longer so. The
question is answered, and answered by delegation (§4), which means no further answer is coming that
would decide between `$0.00` and `<$0.01` on the header's face. A `conflict` status names a question
whose answer will settle the rule; there is now no such question, so leaving it would be a rule
waiting on nothing — and `check.py`'s K50 says exactly that. The rule is therefore narrowed to the
two places that keep the floor and marked `today`, which is true of both, and the third place is
recorded above as what it is rather than as something the book is still deciding. Closing it is a
developer's job and there are two ways to do it: take the figure away, or pass the total through the
formatter its own tooltip already uses.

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
  - fe:clavia/chat/chatStore.ts:30 "There is no model behind this"
```

Who decides whether this figure is shown at all is the developers', under the answer in §4; this
rule stays `status: today` because it describes what the product does now, not what anybody owes.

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
  - the reply's own chip reads "<$0.01" and not "$0.00"
  - the tooltip on the header's total reads "This chat has cost <$0.01"
  - the figure on the face of that same button reads "$0.00", which this rule does not cover and which the prose above records as a control contradicting itself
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

None: nothing is open. The one question these rules waited on, q.chat-cost-is-invented, is answered,
and it is asked on [chat-turn/00-about.md](../part-1-chat/chat-turn/00-about.md) by the owner of the
field rather than here.

**It was answered by delegation, and that is worth stating rather than passing over.** The PM settled
on 2026-10-29 that whether a reply shows a money figure, a measure of use or nothing at all is the
developers' call
(pm:answers.md:59 "whether a money figure, a measure of use or nothing at all is shown for a reply is theirs to settle").
The choice was put to them as a product one — a price in dollars worked out from word counts is a
thing a person reads, quotes and plans around, which is different in kind from a mechanism nobody
sees — and they left it with the developers knowingly. So what this page now records is the whole of
the book's position: the figure exists today, it is arithmetic over the length of a sentence, nothing
meters it, the header contradicts its own tooltip below a cent, and **the decision about all of that
sits with whoever builds it next.** A reader who wants a product ruling on the figure will not find
one here, and should not read its absence as agreement.
