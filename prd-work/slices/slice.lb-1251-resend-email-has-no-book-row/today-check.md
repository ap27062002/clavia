---
slice: slice.lb-1251-resend-email-has-no-book-row
kind: today-check
checker: lb-1251-checker
made_at: 2026-11-30T07:20:00Z
status: done
---

# Today check: the Check your email card's Resend email control, which the book never named

Sample from `check.py --sample`: t.03 (1 of 4 claims). The other three were opened too: all four are
lines in one small file, read once.

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.03 | yes | yes | yes | fe:routes/ForgotPassword.tsx is not a versioned file; the quote is the form's own `onSubmit={submit}` handler, whose `send.mutate({ username }, { onSuccess: () => setSent(true) })` is real code and both cards reach it |
| t.01 | yes | yes | yes | the quote is on line 35, inside the `<p className="lg-resend">` the card draws after a send, with the button in the same paragraph |
| t.02 | yes | yes | yes | the quote is on line 36; `submit()` at lines 22-26 returns early with no username and posts the same call, so the press re-runs the ask |
| t.04 | yes | yes | yes | line 20, one error value shared by both presses, passed to `<AuthError message={serverError} />` on both cards |

Also re-read: the two rows the book gains and changes (screen.forgot-password.resend,
screen.forgot-password.send) — the new row quotes `Resend email` and the handler, both found again in the
file; the changed row's new clause points at the new row's id, which the same page defines.

Nothing disagrees, so section 6 of today.md is correctly empty. No hidden link was found: grep app/src for
`useSendForgotPasswordEmail`, `lg-resend` and the card's two sentences reaches only this file.
