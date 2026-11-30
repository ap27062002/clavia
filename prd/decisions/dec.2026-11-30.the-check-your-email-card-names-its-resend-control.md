---
id: dec.2026-11-30.the-check-your-email-card-names-its-resend-control
kind: decision
title: The Check your email card's own control for a second mail is kept, and the book names it
status: agreed
---

# The Check your email card's own control for a second mail is kept, and the book names it

## 1. Question
The Forgot your password page's Check your email card draws a control beside Haven't received the
email? that asks the platform to mail the reset link a second time, to the same username the card was
reached with, and it is off while that call runs. The book's row `screen.forgot-password.send` listed
that line as plain words and gave the card no row of its own for the control, so what the control may
do was undecided. Atlas LB-1251 was filed as an open question on that alone: keep the control, or take
it off the card?

## 2. Choice

```decision
id: dec.2026-11-30.the-check-your-email-card-names-its-resend-control
question: The Check your email card draws a control beside Haven't received the email? that asks the platform to mail the reset link a second time; the book names no such control, so what may it do?
options: [keep the control and give it its own book row: it asks the platform to mail the reset link a second time, to the same username the card was reached with, and it is off while that call runs; take the control off the card, so the only way to have the link mailed a second time is to go back and press Send Reset Link]
chosen: keep the control and give it its own book row: it asks the platform to mail the reset link a second time, to the same username the card was reached with, and it is off while that call runs
reason: engineering decided this for engineering on 2026-11-30 (Harshal Kotti, Atlas LB-1251): the control is already on main and does what the ticket says, so the book gains the row it was owed rather than the app losing a control a person may need; nothing is stored, nothing new is mailed that the card's own first press did not already mail, and no right of any person changes
door: two-way
decided_by: engineering
date: 2026-11-30
answers: []
door_tests:
- stored data: no, the control stores nothing; it asks the platform to mail the link again and keeps no value
- people part way: no, a person with the card open gets the row on the next load; no run or queue holds them
- deletes data: no, nothing is removed
- sends to real people: no: the control's own words are "Resend email", but it asks the platform for the same mail the card's own Send Reset Link already asked for, to the same username; it starts nothing new for anybody
- money: no, nothing is charged
- law or privacy: no, the same mail to the same address as before; nothing new is read, kept or shown
- permissions: no right of any person changes; the same people reach the same card
changes: [screen.forgot-password.send, screen.forgot-password.resend]
may_change_if: the PM wants the control taken off the card, or wants it held back for a while before a second press as unify-apps/www's own page does ("Resend available in")
```

## 3. Why
The card's control re-runs the ask that `screen.forgot-password.send` already describes, for the
username already in hand: `fe:routes/ForgotPassword.tsx "disabled={send.isPending} onClick={() => submit()}>"`
calls the page's own `submit()`, which posts `send.mutate({ username })` a second time. Nothing is
stored, nothing is mailed to anybody the card's own first press did not already mail, and no right of
any person moves, so the only thing at stake is that the book names what the control does instead of
leaving it unstated — a wording decision, and therefore two-way. The app is left exactly as it is: no
code change.

The row was owed: LB-779's slice pulled `screen.forgot-password.resend` out of
slice.lb-779-login-page-look so a look-only slice could take the short path, and left it in
`prd-work/findings/before-2026-11-15.md` for a later slice. The control has been on the card since
before LB-779, which only restyled it.

Atlas LB-1251, decided by engineering on 2026-11-30 (Harshal Kotti), no PM question left open.
