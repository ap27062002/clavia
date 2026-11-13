---
slice: slice.lb-779-login-page-look
kind: today-check
checker: today-checker-lb-779-r4
made_at: 2026-11-13T19:48:40Z
status: done
skill_version: git:a264ba28 files:829bc25f
---

# Today check: the sign-in pages are two halves, the brand and an Ask Clavia card

Sample from `check.py --sample`: t.07, t.09, t.19, t.23, t.24 (5 of 25 claims). Round 4: every row re-opened against app/src/routes/ at HEAD 74414c37.

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.07 | yes | yes | yes | AuthLayout.tsx AuthField line 93: the eye button renders only when `password` is set, onClick flips `shown`, which flips the input type password/text (line 82), and the aria-label flips Hide/Show password |
| t.09 | yes | yes | yes | Login.tsx lines 399 and 452: AuthButton disabled={pending} (AuthButton spreads it onto the button after type), ContinueLabel reads Signing in… when pending; the AuthFields in PasswordView and OtpView carry no disabled prop, so the boxes stay open |
| t.19 | yes | yes | yes | UpdatePassword.tsx: page renders in AuthLayout with h2 Update password; handleSubmit returns unless canSubmit (line 36: policy loaded, no unmet rule, password non-empty and equal to confirm); Submit is also off while busy |
| t.23 | yes | yes | yes | ForgotPassword.tsx: Send Reset Link is AuthButton disabled={send.isPending}; serverError falls back to "Couldn’t send reset link" only when send.isError and the error has no message |
| t.24 | yes | yes | yes | Login.tsx line 214-220: when isLoading in the Word pane (and not the Word dialog) it returns a bare main with AuthLoading (LoaderCircle), not AuthLayout; the WordSignIn branch above runs only when !isLoading, so it cannot preempt |
