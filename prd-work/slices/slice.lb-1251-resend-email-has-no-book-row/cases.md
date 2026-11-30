---
id: cases.lb-1251-resend-email-has-no-book-row
kind: cases
slice: slice.lb-1251-resend-email-has-no-book-row
change: chg.2026-11-30.lb-1251-the-resend-email-control-gets-a-row
status: draft
---

# Cases: slice.lb-1251-resend-email-has-no-book-row

## 1. What changes
the Check your email card draws a control that asks the platform for the reset link a second time, and the book named no such control, so what it may do was undecided

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|

## 3. Ripple rows
None: no touched action has a link to answer. The reset mail is asked for by the platform's own auth hook, which no action page of this book describes, and nothing is stored.

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach. A person with the card open gets the row on the next load.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| k.resend-asks-the-same-send | other | screen.forgot-password.send | asks the platform to mail a link to reset the password for that username, and is off while that runs | keep | the card's own control calls the page's own `submit()`, so the ask it makes is the first ask again, for the username already in hand; the row names it as the control the card draws rather than a second flow | none | two-way | fe:routes/ForgotPassword.tsx "disabled={send.isPending} onClick={() => submit()}>" |
| k.resend-keeps-the-word | other | screen.forgot-password.resend | the control's words are the platform's own, from unify-apps/www's ForgotPassword strings | keep | the label the code draws is the words the platform's page uses, and the row quotes it letter for letter, so the new row carries exactly what the card already shows and no other words | none | two-way | fe:routes/ForgotPassword.tsx "Resend email" |
| k.resend-names-the-line | other | screen.forgot-password.send | the card's line is Haven’t received the email?, followed by the screen.forgot-password.resend control | keep | the changed row stops calling that line plain words and points at the control drawn inside it, so a reader who sees the button finds its row | none | two-way | fe:routes/ForgotPassword.tsx "Haven’t received the email?{' '}" |

## 8. Questions
None: no one-way doors. The one choice this slice settles is a two-way door, carried by dec.2026-11-30.the-check-your-email-card-names-its-resend-control.
