---
id: cases.lb-779-login-page-look
kind: cases
slice: slice.lb-779-login-page-look
change: chg.2026-11-13.lb-779-login-page-look-build
status: draft
skill_version: git:a264ba28 files:829bc25f
---

# Cases: slice.lb-779-login-page-look

## 1. What changes
the sign-in pages follow screen.login, screen.forgot-password and screen.update-password and their controls

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|

## 3. Ripple rows
None: no touched action has a link to answer.

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| screen.login.k.reason-after-view-switch | other | screen.login.via-username | screen.login.error | clear | After LB-779 the reason from one view stays when Login via Username or Back to login turns the card, because the switch only sets the view and does not reset the sign-in call, so a password refusal stays over the single sign-on buttons until the next try and a single sign-on refusal shows over empty boxes; screen.login.error names only typing and trying again, so the PM is asked; hp.reason-follows-the-view-switch. Decided: dec.2026-11-14.login-reason-clears-on-view-switch. | q.login-reason-after-view-switch | two-way | fe:routes/Login.tsx "A user switch (Login-via-username / Back-to-login) overrides" |
| screen.forgot-password.k.reason-while-typing | other | screen.forgot-password.username | screen.forgot-password.send | clear | After LB-779 a refusal on Forgot your password and Update password always shows a reason (the platform's or the new fallback words) and it stays while the person types a new username or password, because it is read from the call's error state and nothing resets it when the box changes, unlike the sign-in card; screen.forgot-password.send and screen.update-password.update do not say when it goes, so the PM is asked; hp.reset-pages-keep-the-reason-while-typing. Decided: dec.2026-11-14.reset-pages-reason-clears-on-typing. | q.reset-pages-reason-while-typing | two-way | fe:routes/ForgotPassword.tsx "const serverError = send.isError" |
| screen.login.k.boxes-open-while-signing-in | other | screen.login.username | screen.login.continue | block | After LB-779 the Username and Password boxes stay open to typing while a sign-in runs, as before, because only the Continue button is set off while pending; the artifact q.login-page-look approved turns the boxes off and no PM answer confirms the difference, so the PM is asked; Continue and the single sign-on buttons are off either way, so a try is not made twice; hp.boxes-open-while-signing-in. Decided: dec.2026-11-14.login-boxes-off-while-signing-in. | q.login-boxes-while-signing-in | two-way | fe:routes/Login.tsx "<AuthButton pending={pending} disabled={pending}>" |
| screen.login.k.word-dialog-refusal | other | screen.login.sso | screen.login | clear | After LB-779 the Word sign-in dialog (40% wide, 60% high) draws the same two halves, the brand at least 420px tall stacked above the card, so its Loading state and the reason for a refused provider or an unread sign-in setup sit in the card below the fold; screen.login says the dialog starts the provider at once but not what it shows when that fails, so the PM is asked; hp.word-dialog-shows-the-two-halves. Decided: dec.2026-11-14.word-dialog-shows-only-the-card. | q.word-dialog-refusal | two-way | fe:routes/auth.css ".lg-brand { min-height: 420px;" |

## 8. Questions
```question
id: q.login-boxes-while-signing-in
blocks: [screen.login.k.boxes-open-while-signing-in]
ask: Your artifact Clavia Sign-in Pages turns the Username and Password boxes off while a sign-in runs, and only Continue shows Signing in…. The build keeps the boxes open to typing while it runs, as the page did before LB-779; this was chosen in code review. Continue and the single sign-on buttons are off either way, so nothing is sent twice. Should the boxes be off while a sign-in runs?
options: [keep the boxes open while a sign-in runs, as before LB-779 (recommended); turn the boxes off while a sign-in runs, as the artifact does]
recommended: keep the boxes open while a sign-in runs, as before LB-779
default_if_no_answer: keep the boxes open while a sign-in runs, as before LB-779
level: main
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: turn the boxes off while a sign-in runs, and after a refusal put the cursor in the Password box (the Username box on the one-time-code view) (dec.2026-11-14.login-boxes-off-while-signing-in)
```

```question
id: q.login-reason-after-view-switch
blocks: [screen.login.k.reason-after-view-switch]
ask: When a sign-in is refused and the person presses Login via Username or Back to login, the build keeps the reason on the card, so a password refusal stays over the single sign-on buttons (which have no box to type in) until the next try. Should turning to another view clear the reason?
options: [clear the reason when the card turns to another view (recommended); keep the reason until the person types or tries again, as the build does]
recommended: clear the reason when the card turns to another view
default_if_no_answer: keep the reason until the person types or tries again, as the build does
level: edge
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: clear the reason when the card turns to another view, with ← Back to login off while a sign-in runs, as Login via Username is (dec.2026-11-14.login-reason-clears-on-view-switch)
```

```question
id: q.reset-pages-reason-while-typing
blocks: [screen.forgot-password.k.reason-while-typing]
ask: On Forgot your password and Update password, a refusal's reason (for example Couldn't send reset link) stays above the box while the person types again, until the next try. On the sign-in card it goes as soon as the person types. Should these two pages clear it on typing too?
options: [clear the reason as soon as the person types, as the sign-in card does (recommended); keep the reason until the next try, as the build does]
recommended: clear the reason as soon as the person types, as the sign-in card does
default_if_no_answer: keep the reason until the next try, as the build does
level: edge
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: clear the reason as soon as the person types, as the sign-in card does (dec.2026-11-14.reset-pages-reason-clears-on-typing)
```

```question
id: q.word-dialog-refusal
blocks: [screen.login.k.word-dialog-refusal]
ask: The sign-in dialog Word opens is the same two-half page. At the dialog's size the brand stacks above the card, so while it loads, or when the provider refuses or the page cannot read how to sign in, the card and its reason sit below the fold. Should the dialog show only the card (or a plain spinner and the reason), as the Word pane does?
options: [show only the card in the Word dialog, so the reason is in view (recommended); keep the two halves in the dialog, as the build does]
recommended: show only the card in the Word dialog, so the reason is in view
default_if_no_answer: keep the two halves in the dialog, as the build does
level: edge
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: show only the card in the Word dialog, so the reason is in view (dec.2026-11-14.word-dialog-shows-only-the-card)
```
