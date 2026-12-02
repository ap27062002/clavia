---
slice: slice.lb-1251-resend-email-has-no-book-row
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-1251-reader
made_at: 2026-11-30T06:40:00Z
status: draft
slice_kind: bug
---

# Today: the Check your email card's Resend email control, which the book never named

The code was read on origin/main (c7b6622ed).

## 1. The ask
> Ask PM: Check your email card shows Resend email with no book row

(Atlas LB-1251, filed from the automated QA run of 2026-11-28, case
qa.ui.part-1-chat-screens.forgot-resend-email-has-no-row, Book id screen.forgot-password.send, status
Dev Blocked. Engineering decided it on 2026-11-30, Harshal Kotti: keep Resend email and add a book row —
it asks the platform to send the reset mail again to the same address. The book was silent, not the
code: the card has drawn the control since before LB-779 and no row named it, so the slice holds the
book fix alone. Nothing is built and no code changes.)

The gap row the build first wrote for this ticket is `dropped` for both its rows, so nothing is left to
build: the fix is the book row `screen.forgot-password.resend` plus the changed line on
screen.forgot-password.send, through chg.2026-11-30.lb-1251-the-resend-email-control-gets-a-row.

Seeds given to find_touched.py: screen.forgot-password.resend, screen.forgot-password.send.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.forgot-password.resend | screens/part-1-chat.md | changes | seed; the row the book gains for the control the card has drawn since before LB-779 | t.01, t.02 |
| screen.forgot-password.send | screens/part-1-chat.md | changes | seed; its Check your email words named the resend line as plain words, and now name the control drawn in that line | t.03, t.04 |
| screen.forgot-password | screens/part-1-chat.md | reads | added by reader: the screen both rows sit on; its own row is unchanged | t.01 |
| screen.forgot-password.username | screens/part-1-chat.md | not touched | added by reader: the other control of the first card; the change names no box | n/a: the row is not changed |
| screen.forgot-password.back-to-login | screens/part-1-chat.md | not touched | added by reader: the other control of both cards; the change names no link | n/a: the row is not changed |
| screen.login.brand | screens/part-1-chat.md | not touched | added by reader: the brand half both sign-in pages share; the change names no words there | n/a: the row is not changed |
| dec.2026-11-14.reset-pages-reason-clears-on-typing | decisions/dec.2026-11-14.reset-pages-reason-clears-on-typing.md | not touched | added by reader: the decision that carries how the reason clears on the first card; this change keeps it and names the second ask as before | n/a: the decision is not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:routes/ForgotPassword.tsx | n/a | n/a | yes | added by reader: the page; the sent card draws the Resend email button, and submit() re-posts the same username |
| fe:routes/AuthLayout.tsx | n/a | n/a | yes | added by reader: the card, the button and the error line the rows sit in |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Once the send goes through, the card reads Check your email, We’ve sent reset instructions to your email., the line Haven’t received the email? with the Resend email button in it, and the spam note. | screen.forgot-password.resend | fe:routes/ForgotPassword.tsx "Haven’t received the email?{' '}" | yes |
| t.02 | The button asks the platform to send the reset mail again for the same username: it calls the page's own submit(), which posts send.mutate({ username }); it is off while that call runs and keeps its words. | screen.forgot-password.resend | fe:routes/ForgotPassword.tsx "disabled={send.isPending} onClick={() => submit()}>" | yes |
| t.03 | Send Reset Link asks the platform to mail a reset link for that username and is off while it runs; the card then turns to Check your email in place. | screen.forgot-password.send | fe:routes/ForgotPassword.tsx "send.mutate({ username }, { onSuccess: () => setSent(true) })" | yes |
| t.04 | A refusal shows the platform's own reason above the box, with Couldn’t send reset link when the platform gives none. | screen.forgot-password.send | fe:routes/ForgotPassword.tsx "platformReason(send.error, 'Couldn’t send reset link')" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no JSON id path; the reset mail is asked for by the platform's own auth hook and writes no row here | 0 |
| used-by | grep app/src for submit and useSendForgotPasswordEmail: the page's two controls and nothing else call either | 0 |
| history | the reset mail writes no history row, and the page keeps nothing | 0 |
| timer | the button has no timer; it is off only while the call in flight (`disabled={send.isPending}`) | 0 |
| shared-code | grep app/src for lg-resend and Resend email: only fe:routes/ForgotPassword.tsx draws either | 0 |
| copy | grep app/src for the card's words: Haven’t received the email? and We’ve sent reset instructions to your email. sit only in fe:routes/ForgotPassword.tsx | 0 |

### Found
None: the control stores nothing, writes no row and no other code reads what it says.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

None: the code does what the new rows say once the book names the control, so nothing disagrees. What was
wrong was that the book had no row for a control the card has drawn since before LB-779 — a book gap,
carried by chg.2026-11-30.lb-1251-the-resend-email-control-gets-a-row.

## 7. Already true?
Answer: yes
- t.01 and t.02: the card draws the button and it re-sends for the same username. t.03 and t.04: the
  send and its refusal are what screen.forgot-password.send already said. Nothing is built: the book
  gains the row the control was owed.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Should the second press be held back for a while, as unify-apps/www's own page does ("Resend available in")? | no | t.02 |

o.01 is two-way: the button asks only for what the card's first press already asked for, to the same
username, so holding the second press back changes no data, tells nobody new and takes no right away.
Engineering kept the control as it is on LB-1251; the wait stays for the PM if they want it.
