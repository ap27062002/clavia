---
id: dec.2026-12-04.a-renewal-with-no-period-is-checked-by-hand
kind: decision
title: A contract that renews with no period stated is shown for a hand check, with no dates worked out
status: agreed
---

# A contract that renews with no period stated is shown for a hand check, with no dates worked out

## 1. Question
A contract carries on by itself but states no renewal period, so the calendar has nothing to count from. What does the renewal calendar show for it?

## 2. Choice

```decision
id: dec.2026-12-04.a-renewal-with-no-period-is-checked-by-hand
question: A contract carries on by itself but states no renewal period, so the calendar has nothing to count from. What does the renewal calendar show for it?
options: [it shows the contract with Check it by hand and no worked-out dates | it takes 12 months, as the shared Chat prototype does, and says so on the date]
chosen: it shows the contract with Check it by hand and no worked-out dates
reason: Apoorva Ankit, for the PM team, on a question card, 2026-12-04: pm:answers.md "the contract is shown with Check it by hand and no worked-out dates" (answering q.chat-thread-build-a-renewal-calendar-a-renewal-with-no-period-stated).
door: one-way
decided_by: Apoorva Ankit
date: 2026-12-04
answers: [q.chat-thread-build-a-renewal-calendar-a-renewal-with-no-period-stated]
changes: [chat-thread.build-a-renewal-calendar.k.time]
may_change_if: a governing law is found whose default renewal period the calendar could rest a worked-out date on
```

## 3. Why
**The recommendation was taken, and the reason is the harm rather than the cost.** A renewal calendar exists so
that a notice window is not missed. A date Clavia worked out from an assumption is read exactly like a date it
read out of the contract, and the lawyer acts on it. If the assumption is wrong the window closes while the
calendar showed it open, the contract renews when the client wanted out, and that is a negligence claim against
the firm rather than a bug report against us.

**Twelve months is a habit, not a default.** The prototype takes twelve months because a prototype has to draw
something. No law supplies it, and the contracts that omit a period are exactly the badly drafted ones where a
guess is least safe.

**What it costs.** The calendar is no longer complete on its own: it has rows a lawyer must go and read the
contract for, and those rows cannot be sorted or counted with the rest. That is the price of the calendar never
showing a date the contract does not contain, and it is the right way round — a gap a lawyer can see beats a
date they cannot check.

**What the row must do with it.** Check it by hand is the whole of what the calendar says for such a contract:
no worked-out notice window, no assumed end date, and nothing in the .ics feed, so a date that is not in the
contract never reaches a lawyer's own calendar either.

**The work this settles is not live this phase.** Later on 2026-12-04 Apoorva Ankit took the renewal calendar
out of this phase (dec.2026-12-04.the-renewal-calendar-and-the-actionables-inbox-leave-this-phase). Asked what should
become of the answers she had already given about it, she chose to keep the decisions and move the tickets out
of scope, so this one stands as agreed and is read back rather than re-asked when the calendar returns.
