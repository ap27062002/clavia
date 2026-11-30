---
slice: slice.lb-1251-resend-email-has-no-book-row
round: 1
status: done
checked: [k.resend-asks-the-same-send]
---

# Case review: slice.lb-1251-resend-email-has-no-book-row, round 1

Rows checked: 1 (the first of the 3 not-one-way rows in file order; there is no one-way row and no
`no one is part way through` line). One-way rows checked: 0.

Read: chg.md, cases.md, hard-parts.md, book:screens/part-1-chat.md (screen.forgot-password.send,
screen.forgot-password.resend, screen.forgot-password), the code quotes in app/src/routes
(each found again on this branch), and prd-work/findings/before-2026-11-15.md.

Per row:
- k.resend-asks-the-same-send: `keep`, no question, two-way. The book row it names,
  screen.forgot-password.send, says the card's own Send Reset Link "asks the platform to mail a link to
  reset the password for that username" and "is off while that runs". The row's source is
  fe:routes/ForgotPassword.tsx "disabled={send.isPending} onClick={() => submit()}>", whose handler is the
  page's own `submit()`: `e?.preventDefault(); if (!username) return; send.mutate({ username }, { onSuccess:
  () => setSent(true) })`. So the button re-runs the very same ask, with the username the card was reached
  with, and is off exactly while it runs — the reason holds. Given/When/Then tried: the card reached with
  "ana.l", button pressed, the platform refuses — the same error state feeds the page's one reason line
  (`const serverError = send.isError ? platformReason(send.error, 'Couldn’t send reset link') : undefined`),
  so the second ask reads exactly like the first, which is what the row says. A person with nothing typed
  cannot reach the card (`if (!username) return`). Door: nothing is stored, nothing is deleted, nobody is
  part way, and the mail reaches the address the first press already reached, so two-way is right.

## Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | none | unclear | book:screens/part-1-chat.md "One hundred and thirty-five rows: 129 this part's own, and 6 `other part:` rows" — outside sample. The page's own sentence still counts 135 rows though a row was added, so the count the page states no longer matches its table. Not this slice's own line to fix (its own numbers were stale before this change), but a reader of the new row sees it. | no | open |
