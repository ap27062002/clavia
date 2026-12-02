---
slice: slice.lb-1251-resend-email-has-no-book-row
kind: bugs
---

# Bugs: slice.lb-1251-resend-email-has-no-book-row

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.resend-email-control-has-no-book-row | S1 | The Check your email card draws a Resend email button after Haven’t received the email?, the press asks the platform for the reset mail a second time, and the book named no such control: the row screen.forgot-password.send listed that line as plain words, so what the button may do was left to the reader. Atlas LB-1251 was filed as an open question on that alone. | fe:routes/ForgotPassword.tsx "disabled={send.isPending} onClick={() => submit()}>" | book | write-prd action-page-writer: LB-779's slice pulled screen.forgot-password.resend out so the look-only slice could take the short path (its word is a sends-to-real-people door word) and logged it in prd-work/findings/before-2026-11-15.md for a later slice; no later slice picked it up, so the card's own control stayed unnamed while the row that describes the card carried its line as plain words | chg.2026-11-30.lb-1251-the-resend-email-control-gets-a-row | todo.724627 |

Kind of miss: a screen row describes a card's words and line, and a control drawn inside that line —
with its own press and its own off-while-running state — gets no row of its own.
