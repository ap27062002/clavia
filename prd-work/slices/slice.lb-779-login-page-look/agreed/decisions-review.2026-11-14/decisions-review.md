---
slice: slice.lb-779-login-page-look
kind: decision-review
round: 2
reviewer: decision-reviewer-lb-779-r2
status: done
judged: bd979b7fa4ac5979698c11d4337483c08be2a3ad3c4ae12df6e817b1a0fd9803
skill_version: git:a264ba28 files:829bc25f
---

# Decision review, round 2: slice.lb-779-login-page-look

| measure | count |
|---|---|
| outcomes checked | 5 |
| reference quotes opened | 23 |
| two-way doors re-tested | 4 |
| pre-mortems written | 5 |

Outcomes: the four decision pages prd/decisions/dec.2026-11-14.{login-boxes-off-while-signing-in, login-reason-clears-on-view-switch, reset-pages-reason-clears-on-typing, word-dialog-shows-only-the-card}.md and the one question q.login-legal-links in questions.md. Round 1 is kept as decisions-review-round-1.md. Code read at fe = app/src, commit 74414c37; the decisions describe a target the code does not meet yet, as expected. Every quote was found again: pm:answers.md (q.login-page-look row) 6, proto:handoff/login/Login.html 3, fe 13, and the commit message of 74414c37. check.py (not final) had 0 blocking lines before this pass; R9 lists no book decision to re-test.

## Blind door tests
Written from blind-doors/ before the decision pages' door_tests were opened.

| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| dec.2026-11-14.login-boxes-off-while-signing-in | no, the boxes are drawn off for the seconds a try runs and one focus call follows a refusal; nothing is saved | no, no run, queue or member list; an open page keeps its loaded code until the next load | no, the typed words stay in the boxes and come back on with them | no, the same one sign-in call goes; Continue is off either way, so nothing goes twice | no, nothing is charged | no, nothing new is shown, kept or sent; the boxes hold the same words | no, the same people sign in; the boxes are off only while a try runs |
| dec.2026-11-14.login-reason-clears-on-view-switch | no, the reason lives only on the page | no, no run or queue; a try still running now keeps the person on its view, since ← Back to login is off until it ends | no, only words on the card go; the platform keeps what it keeps of the try | no, turning the view calls nothing | no, nothing is charged | no, the platform's own words to the person who tried; nothing new shown or kept | no, the same views for the same people; ← Back to login is off only for the seconds a try runs |
| dec.2026-11-14.reset-pages-reason-clears-on-typing | no, the reason lives only on the page | no, no run or queue; a call still running is left alone, so its Check your email turn still comes | no, only words on the card go | no, typing calls nothing; the reset mail goes only on Send Reset Link, as today | no, nothing is charged | no, nothing new shown or kept | no, the same people use the same pages |
| dec.2026-11-14.word-dialog-shows-only-the-card | no, the dialog draws a different frame | no, an open dialog keeps its frame; the next one opens with the new one | no, nothing is removed | no, the provider starts once, as today | no, nothing is charged | no, nothing new shown or kept | no, the same people sign in the same way |

Compared after with the maker's door_tests: every cell agrees (all no on the four pages). No wrong door. q.login-legal-links is one-way with law or privacy yes, which matches round 1's blind test.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | dec.2026-11-14.login-boxes-off-while-signing-in | missing-option | Round 1: the focus the code review kept (commit 74414c37 "the boxes stay enabled while signing in, so focus is not lost on a failure") was not weighed. Re-checked: options now hold "after a refusal put the cursor in the Password box (the Username box on the one-time-code view)", "leave the cursor where it falls" and "make the boxes read-only"; step 4 notes a click on Continue loses focus today too (fe:routes/Login.tsx "<AuthButton pending={pending} disabled={pending}>"); the rows screen.login.username, screen.login.password, screen.login.continue and screen.login.k.boxes-open-while-signing-in in chg.md name the cursor; step 10 tests a click and Enter and fails if the cursor is not in the Password box. | yes | fixed |
| rv1.02 | dec.2026-11-14.login-legal-words-open-nothing | wrong-door | Round 1: law or privacy was yes and the maker wrote no. Re-checked: the decision page is gone (no prd/decisions file names it); questions.md holds q.login-legal-links, door: one-way, law or privacy "yes ... GDPR Art. 13", default_if_no_answer: wait, who: the PM; prd/screens/part-1-chat.md has the same question with status: open, and screen.login.legal-words says "q.login-legal-links, open: a one-way door for the PM, law and privacy". | yes | fixed |
| rv1.03 | dec.2026-11-14.login-reason-clears-on-view-switch | part-way-missed | Round 1: a refusal of a try still running could land on the single sign-on view after ← Back to login. Re-checked: the pick is now "with ← Back to login off while a sign-in runs, as Login via Username is" (today: fe:routes/Login.tsx "alt disabled={pending} onClick={onUsernameLogin}" against "function BackToLogin({ onBack }", no pending); option 2 (drop a late refusal) was weighed; step 6 names the running try under each option; chg.md screen.login.back-to-login says "It is off while a sign-in runs"; step 10's second run tests it. | yes | fixed |
| rv1.04 | dec.2026-11-14.reset-pages-reason-clears-on-typing | unclear | Round 1: a reset on each key could drop a running call's onSuccess (fe:routes/ForgotPassword.tsx "send.mutate({ username }, { onSuccess: () => setSent(true) })"). Re-checked: the reason, step 1 and chg.md screen.forgot-password.k.reason-while-typing now say "it clears only a reason already shown, never a call still running", and step 10's third run tests that the card still turns to Check your email. | no | fixed |
| rv1.05 | dec.2026-11-14.word-dialog-shows-only-the-card | unclear | Round 1: the dialog with a provider id that is not one of the app's providers shows bare buttons and no reason (fe:routes/Login.tsx "!ssoIdps.some((p: IdentityProvider) => p.id === idp)) return;"). Re-checked: step 1 now names it as "a case for another slice", which is fair for this frame choice, but no case row, finding (prd-work/findings.md) or question holds it; a grep of prd/ and prd-work/ finds it only on this decision page and the review files. It lives only in step 1 of a decision about something else. | no | open |
| rv1.06 | dec.2026-11-14.login-boxes-off-while-signing-in | unclear | Round 1: the off boxes come from the artifact, not the PM's words. Re-checked: step 3 now says so ("The PM's words list what she approved but not the boxes' state ... a fair reading, not a rule in her words") and quotes both proto:handoff/login/Login.html "user.disabled=pw.disabled=true" and "user.disabled=pw.disabled=false". | no | fixed |
| rv2.01 | q.login-legal-links | unclear | prd-work/slices/slice.lb-779-login-page-look/hard-parts.md, row hp.legal-words-open-nothing, still says "q.login-legal-links is open (two-way, the words stay inert by default)", while questions.md and the book say door: one-way, default wait. A reader of hard-parts.md gets the old door. Words only; the outcome itself is right. | no | open |
| rv2.02 | dec.2026-11-14.word-dialog-shows-only-the-card | unclear | Step 10's Given is "a single sign-on provider that refuses the sign-in". In the dialog a provider that refuses on its own page (a wrong password at the provider) never brings a reason back to the card: the card shows a reason only when the start call itself fails (login.mutate's error, fe:routes/Login.tsx "(login.error as { message?: string } \| null)?.message") or the providers cannot be read ("Sorry, we could not fetch the login details."). A tester may set up the wrong kind of refusal and see no card. The brand check ("no forest picture and no brand words") still fails when the pick is not built, so the proof is not weak; the Given should name how the refusal is made (a provider whose start call fails, or the providers call blocked). | no | open |

## Pre-mortems
- It is 3 months later and dec.2026-11-14.login-boxes-off-while-signing-in failed. The likely reason: a person whose username, not password, was wrong finds the cursor in the Password box, or a password manager does not refill a box that went off and on. Guarded? yes: the reason above the boxes names the cause, Shift+Tab is one step, and may_change_if names both; nothing is stored, so going back is free.
- It is 3 months later and dec.2026-11-14.login-reason-clears-on-view-switch failed. The likely reason: on a slow sign-in a person cannot leave the username view for the 1 to 2 seconds the try runs and thinks ← Back to login is broken. Guarded? yes: Login via Username already behaves so, the wait ends with the answer on the view that made the try, and step 10 tests it.
- It is 3 months later and dec.2026-11-14.reset-pages-reason-clears-on-typing failed. The likely reason: the clear is built as a reset of the call and a person who types mid call never sees Check your email. Guarded? yes: the row says "never a call still running" and step 10's third run catches it.
- It is 3 months later and dec.2026-11-14.word-dialog-shows-only-the-card failed. The likely reason: a person with a stale provider id in the dialog sees bare buttons and no reason, or the PM misses the brand. Guarded? the second yes (may_change_if); the first no, but it is outside this choice and not yet written anywhere (rv1.05, not blocking).
- It is 3 months later and q.login-legal-links failed. The likely reason: the PM never answers, the inert Privacy and Terms of Service words ship with LB-779 anyway because they are already built, and a customer's legal team asks why Privacy opens nothing. Guarded? partly: the default is wait and screen.login.legal-words is not ready until she answers, so the gap is visible in the book and in review-pack; whether LB-779 may ship with the row not ready is the PM's and the release's call.
