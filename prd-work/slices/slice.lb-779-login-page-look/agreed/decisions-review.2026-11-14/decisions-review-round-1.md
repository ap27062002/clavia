---
slice: slice.lb-779-login-page-look
kind: decision-review
round: 1
reviewer: decision-reviewer-lb-779
status: done
judged: d3a6977e41bc4df0c674082d26c803fe5fa850694d27eaf1c5931d8a857f682d
---

# Decision review, round 1: slice.lb-779-login-page-look

| measure | count |
|---|---|
| outcomes checked | 5 |
| reference quotes opened | 16 |
| two-way doors re-tested | 5 |
| pre-mortems written | 5 |

Outcomes: the five decision pages prd/decisions/dec.2026-11-14.*.md of this slice; questions.md holds no question for the person. Code read at fe = app/src, commit 74414c37.

## Blind door tests
Written from blind-doors/ before the decision pages were opened.

| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| dec.2026-11-14.login-boxes-off-while-signing-in | no, the boxes are drawn off for the seconds a try runs; nothing is saved | no, no run, queue or member list; an open page keeps its loaded code | no, the typed words stay in the boxes | no, the same one sign-in call goes | no, nothing is charged | no, nothing new is shown, kept or sent | no, the same people sign in |
| dec.2026-11-14.login-legal-words-open-nothing | no, two words are drawn; nothing is saved | no, no run or queue | no, nothing is removed | no, the words call nothing | no, nothing is charged | yes: the pick decides that the sign-in pages of a legal app, which collect a username and password, show a Privacy control that opens no privacy notice; whether a notice must be reachable there (GDPR Art. 13, at the time the data is collected) is a law and privacy duty, and step 8 itself leaves it open ("Whether a sign-in page must link one is left to may_change_if") | no, the same people see the same words |
| dec.2026-11-14.login-reason-clears-on-view-switch | no, the reason lives only on the page | no, no run or queue; an open page keeps its code until it loads again | no, only words on the card go; the platform keeps what it keeps of the try | no, turning the view calls nothing | no, nothing is charged | no, the platform's own words to the person who tried; nothing new shown or kept | no, the same views for the same people |
| dec.2026-11-14.reset-pages-reason-clears-on-typing | no, the reason lives only on the page | no, no run or queue | no, only words on the card go | no, typing calls nothing; the reset mail goes only on Send Reset Link | no, nothing is charged | no, nothing new shown or kept | no, the same people use the same pages |
| dec.2026-11-14.word-dialog-shows-only-the-card | no, the dialog draws a different frame | no, an open dialog keeps its frame | no, nothing is removed | no, the provider starts once, as today | no, nothing is charged | no, nothing new shown or kept | no, the same people sign in the same way |

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | dec.2026-11-14.login-boxes-off-while-signing-in | missing-option | The code review's real reason is in commit 74414c37: "the boxes stay enabled while signing in, so focus is not lost on a failure". Step 9 restates it as "typing mid try is harmless", which is not what the review said, so the pick never weighs it. A disabled box drops focus: after a refusal the cursor is on nothing and a keyboard or screen reader user must find the Password box again; step 9's own pre-mortem names this ("must click back into the box") and its guard ("the boxes come back on with the same words") does not answer it. Missing option: turn the boxes off while the try runs and put the cursor back in the Password box after a refusal (or make them read-only instead of off, which keeps focus). The rule text on screen.login.username, screen.login.password and screen.login.continue says nothing on focus, and step 10 does not test it, so a build that loses focus passes. | yes | open |
| rv1.02 | dec.2026-11-14.login-legal-words-open-nothing | wrong-door | Blind test law or privacy: yes; the maker wrote no ("whether the app needs a privacy notice on the sign-in page is a question for the addresses, which the PM gives later"). The pick ships a Privacy word that opens no notice on the pages that collect a username and password (prd-work/slices/slice.lb-779-login-page-look/chg.md, screen.login.legal-words "no action: two words that open nothing"), and step 8 says the notice is left to "whatever notice the platform gives" without checking that any is given. Per CLAUDE.md, law and privacy are one-way doors a person decides. The decision should be a question for the PM (and, if she wishes, the legal team), default: keep the words as they are today until answered. | yes | open |
| rv1.03 | dec.2026-11-14.login-reason-clears-on-view-switch | part-way-missed | A try still running when the person turns the view. ← Back to login is not off while a sign-in runs: fe:routes/Login.tsx "<button type=\"button\" onClick={onBack} className=\"lg-link center\">" (BackToLogin gets no pending prop). Ana presses Continue, then ← Back to login before the answer comes; the reason is cleared on the switch (nothing to clear yet), then the refusal arrives and shows over the single sign-on buttons, where nothing but another try clears it, the exact state the pick says never happens (screen.login.k.reason-after-view-switch "so a password refusal never stays over the single sign-on buttons"). Step 6 covers only an open page's code version. The outcome must say what happens: turn ← Back to login off while a try runs, or drop a refusal that lands on another view. Step 10 does not cover it. | yes | open |
| rv1.04 | dec.2026-11-14.reset-pages-reason-clears-on-typing | unclear | Typing while Send Reset Link or Submit runs. The Username box of Forgot your password is not off while the call runs (fe:routes/ForgotPassword.tsx AuthField id="username" has no disabled prop). If the build clears the reason by resetting the call on every key, a reset while the call is pending can drop the call's own onSuccess (fe:routes/ForgotPassword.tsx "send.mutate({ username }, { onSuccess: () => setSent(true) })"), so the mail goes but the card never turns to Check your email. The pick says only "as soon as the person types". Worth a line in the rule (clear only a shown reason, never a running call) and a step in the proof; not a wrong pick. | no | open |
| rv1.05 | dec.2026-11-14.word-dialog-shows-only-the-card | unclear | The linked thing is gone: the provider named in the dialog's address is not among the app's providers. fe:routes/Login.tsx "if (!idp \|\| startedDialogLogin.current \|\| !ssoIdps.some((p: IdentityProvider) => p.id === idp)) return;" so nothing starts and the dialog shows the card's buttons with no reason. The pick's purpose (the person in the dialog sees why they could not sign in) does not reach this case, and step 1 does not name it. Belongs to a case row or another slice, not to this frame choice. | no | open |
| rv1.06 | dec.2026-11-14.login-boxes-off-while-signing-in | unclear | Step 3 reads the PM's yes as approving the boxes being off. The quoted row (pm:answers.md "her artifact Clavia Sign-in Pages, which draws the page") lists what she approved, "Signing in… while it runs" among them, but not the boxes' state; the off boxes come only from proto:handoff/login/Login.html "user.disabled=pw.disabled=true", a screens source. A fair reading for a two-way look choice, but the PM's words alone do not state the rule. | no | open |

## Pre-mortems
- It is 3 months later and dec.2026-11-14.login-boxes-off-while-signing-in failed. The likely reason: after a refused password the cursor is gone, keyboard and screen reader users cannot find where to retype, and the team puts the boxes back on, the exact regression code review 74414c37 had fixed. Guarded? no (rv1.01).
- It is 3 months later and dec.2026-11-14.login-legal-words-open-nothing failed. The likely reason: a customer's legal or privacy team finds that the sign-in page of a legal app has a Privacy word that opens nothing and no notice anywhere for the credentials it collects. Guarded? no: may_change_if waits for someone to complain, and no person decided the privacy door (rv1.02).
- It is 3 months later and dec.2026-11-14.login-reason-clears-on-view-switch failed. The likely reason: a person presses ← Back to login while a slow sign-in runs and the late refusal shows over the single sign-on buttons with no way to clear it. Guarded? no (rv1.03).
- It is 3 months later and dec.2026-11-14.reset-pages-reason-clears-on-typing failed. The likely reason: the clear is built as a reset of the call on each key, and a person who types while Send Reset Link runs gets the mail but never sees Check your email. Guarded? partly: the pick is right, the rule and proof do not name the running call (rv1.04, not blocking).
- It is 3 months later and dec.2026-11-14.word-dialog-shows-only-the-card failed. The likely reason: the PM sees the bare dialog and wants the brand, or a person whose provider id is stale sees bare buttons with no reason. Guarded? the first yes (may_change_if names it); the second no, but it is outside this choice (rv1.05, not blocking).
