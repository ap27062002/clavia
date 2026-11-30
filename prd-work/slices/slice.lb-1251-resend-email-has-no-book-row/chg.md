---
id: chg.2026-11-30.lb-1251-the-resend-email-control-gets-a-row
kind: change
title: The Check your email card's Resend email control gets a book row (LB-1251)
slice: slice.lb-1251-resend-email-has-no-book-row
status: open
---

# The Check your email card's Resend email control gets a book row (LB-1251)

## 1. Why
Atlas LB-1251 came from the automated QA run of 2026-11-28, case
qa.ui.part-1-chat-screens.forgot-resend-email-has-no-row: the Check your email card draws a
**Resend email** button after Haven't received the email?, pressing it asks the platform to send the
reset mail again for the same username, and the book named no such control — so what it may do was
undecided. Engineering decided on 2026-11-30 (Harshal Kotti): keep the control and give it its own
row, carried by dec.2026-11-30.the-check-your-email-card-names-its-resend-control. The code already
does it, so this holds the book fix alone: no code and no backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.forgot-password.resend | added | screens/part-1-chat.md | the control the card has drawn since before LB-779 and the book never named: it asks the platform to send the reset mail again, to the same username the card was reached with, and it is off while that call runs; why: t.01, t.02, rule-differs:screen.forgot-password.resend.lb-1251 |
| screen.forgot-password.send | changed | screens/part-1-chat.md | its Check your email words now name the control drawn in the same line as Haven't received the email? rather than listing that line as plain words; why: t.03, t.04, rule-differs:screen.forgot-password.send.lb-1251 |

## 3. New and changed rows in full

```change
id: chg.2026-11-30.lb-1251-the-resend-email-control-gets-a-row
why: the Check your email card draws a Resend email control that mails the link again, and the book named no such control, so what it may do was undecided
bug: bug.resend-email-control-has-no-book-row
decisions: [dec.2026-11-30.the-check-your-email-card-names-its-resend-control]
added: [screen.forgot-password.resend]
changed: [screen.forgot-password.send]
removed: []
```

### screens/part-1-chat.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.forgot-password.resend | Resend email | the Check your email card, in the same line as Haven’t received the email? | no action: asks the platform to send the reset mail again, to the same username the card was reached with, which no action page of this book describes. It is off while that call runs, and keeps its words (dec.2026-11-30.the-check-your-email-card-names-its-resend-control). The words are the platform's own words, from unify-apps/www (its i18n common.json ForgotPassword.* strings and its ForgotPasswordPage). It was on main before Atlas LB-779, which only restyled it, and it had no book row until Atlas LB-1251 | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/ForgotPassword.tsx "disabled={send.isPending} onClick={() => submit()}>" · fe:routes/ForgotPassword.tsx "Resend email" |
| screen.forgot-password.send | Send Reset Link | under the box, full width and dark, with screen.forgot-password.back-to-login under it | no action: asks the platform to mail a link to reset the password for that username, which no action page of this book describes. It is off while that runs, and keeps its words. Then the card turns to Check your email, with We’ve sent reset instructions to your email., Haven’t received the email? followed by the screen.forgot-password.resend control, and If you don’t see the email in your inbox, please check your spam or junk folder. as plain words (dec.2026-11-30.the-check-your-email-card-names-its-resend-control). A refusal shows the platform's reason above the box, in its words only, as screen.login.error does, or Couldn’t send reset link when it gives none, until the person types in the box again (dec.2026-11-14.reset-pages-reason-clears-on-typing). The words are the platform's own words, from unify-apps/www (its i18n common.json ForgotPassword.* strings and its ForgotPasswordPage). Until Atlas LB-779 it said Send reset instructions, and a refusal with no reason showed nothing. Until Atlas LB-868 a refusal showed the whole message of the failed call, with its address and id | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/ForgotPassword.tsx "send.mutate({ username }, { onSuccess: () => setSent(true) })" · fe:routes/ForgotPassword.tsx "Send Reset Link" |
