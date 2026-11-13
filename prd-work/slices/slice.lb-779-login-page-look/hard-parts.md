---
id: hard-parts.slice.lb-779-login-page-look
kind: hard-parts
slice: slice.lb-779-login-page-look
change: chg.2026-11-13.lb-779-login-page-look-build
status: done
skill_version: git:a264ba28 files:829bc25f
---
<!-- TEMPLATE for <book>-work/slices/slice.lb-779-login-page-look/hard-parts.md. The hard-part judge writes it.
     Section 1: one row per finder file. rows: how many rows the file has.
     Section 2: id hp.<slug>. found by: finder row ids (book.1, scale.2). Every finder row appears here once.
     becomes: one or more targets split by "; ". Each is a row id in cases.md, a q. id, "proof: <what to prove>", or "out of slice: <slice id>" (a risk left for later: the slice that will take it).
     Example: "label.delete~task.l.labels; proof: a label on task 501 is gone after the delete". check.py H05 checks each target.
     status: kept, or dropped (reason in becomes). Two finder rows of one fault go in one kept row's found by.
     (Older files may have a merged row, "same as hp.<id>" in becomes; H02 counts it with its kept row.)
     Section 3: every prompt, with the hard parts it led to, or "does not apply: <reason>". -->

# Hard parts: slice.lb-779-login-page-look

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 5 |
| code | the code of the touched actions, at the newest version | finders/code.md | 4 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 2 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.reason-follows-the-view-switch | A sign-in's reason stays on the card when the person turns to another view, and on the single sign-on view nothing but another try clears it | LB-779 moved the reason above the boxes and made typing clear it. The parent works the reason out once and hands it to every view, and Login via Username or Back to login does not reset it. The single sign-on view has no box, so a password refusal carried back to it stays until the next try, and a single sign-on refusal shows over empty boxes. screen.login.error names only typing and trying again, and the PM's artifact has no single sign-on view or switch, so no reference decides it | book.3, code.2, reference.2 | fe:routes/Login.tsx "A user switch (Login-via-username / Back-to-login) overrides" · fe:routes/Login.tsx "if (loginError) resetLogin();" · proto:handoff/login/Login.html "function clearBanners()" · screen.login.error | screen.login.k.reason-after-view-switch | kept |
| hp.reset-pages-keep-the-reason-while-typing | On Forgot your password and Update password a refusal's reason stays while the person types again, unlike the sign-in card | LB-779 adds Couldn't send reset link and Couldn't update password where a reasonless refusal showed nothing, so a reason now always shows. The reason comes from the call's error state and nothing resets it when the box changes, so it sits above a new username or password until the next send. The sign-in card clears on typing (screen.login.error); screen.forgot-password.send and screen.update-password.update say nothing about when it goes | book.4 | fe:routes/ForgotPassword.tsx "const serverError = send.isError" · fe:routes/UpdatePassword.tsx "const serverError = update.isError" · screen.forgot-password.send · screen.update-password.update | screen.forgot-password.k.reason-while-typing | kept |
| hp.boxes-open-while-signing-in | The username and password boxes stay open while a sign-in runs, though the PM's approved artifact turns them off | The code review on this branch kept the boxes open, as before LB-779, and the book row screen.login.continue now says so and names the artifact's way. q.login-page-look approved the artifact, which sets both boxes off until the try ends. No PM answer confirms the difference. Typing mid-try calls the clear, which is harmless while the try runs since the call has no error yet | code.1, reference.1 | fe:routes/Login.tsx "<AuthButton pending={pending} disabled={pending}>" · proto:handoff/login/Login.html "user.disabled=pw.disabled=true" · pm:answers.md "App Login Page Re-Design" · screen.login.continue | screen.login.k.boxes-open-while-signing-in; q.login-boxes-while-signing-in | kept |
| hp.word-dialog-shows-the-two-halves | The Word sign-in dialog opens this same two-half page, and at its size the 420px brand stacks above the card, so its Loading state and any refusal sit below the fold | The dialog is 40% of the screen wide, under 980px on most screens, so the brand sits above the card at least 420px tall in a dialog 60% of the screen high. The plain-spinner exception covers only the pane. screen.login now says the dialog starts the provider at once and the two halves show only until the provider opens, but no row says what the dialog shows when the provider refuses or the page cannot read how to sign in | book.2, code.4 | fe:word/office.ts "{ height: 60, width: 40, promptBeforeOpen: false }" · fe:routes/auth.css ".lg-brand { min-height: 420px;" · fe:routes/Login.tsx "The Word pane keeps a plain spinner while it loads" · screen.login · screen.login.sso | screen.login.k.word-dialog-refusal | kept |
| hp.legal-words-open-nothing | Privacy and Terms of Service ship on all three pages as two words that open nothing, while their question is open | LB-779 adds the two words to the brand half of a legal app's sign-in pages. No address is known for either page. q.login-legal-links is open (one-way since the round 1 decision review, law and privacy; default wait; for the PM, Apoorva Ankit), so screen.login.legal-words is not ready until the PM answers it | book.1 | fe:routes/AuthLayout.tsx "<span>Terms of Service</span>" · screen.login.legal-words · q.login-legal-links | q.login-legal-links | kept |
| hp.quill-greets-on-each-view | The quill greets again each time the card turns to another view, because each view mounts its own heading | Each view draws its own CardHeading, whose greet-once state is its own, so Login via Username and Back to login start a fresh greet. The book first said it greets once when the page opens; screen.login.title now says it greets when the card's view opens, rests after a failed try and greets again on another view, so book and code agree. What is left is to prove it | code.3 | fe:routes/Login.tsx "const [hasWorked, setHasWorked] = React.useState(false);" · screen.login.title | proof: the quill greets when the page opens, writes while a sign-in runs, rests after a refused sign-in, and greets again after Login via Username and after Back to login | kept |
| hp.stale-link-sources | Two book rows quoted navigate lines that the change replaced with links | dropped: the book rows screen.login.forgot-password and screen.forgot-password.back-to-login now quote the <Link to= lines, which are in the committed files, so the sources point at the code again and nothing is left to do | book.5 | screen.login.forgot-password · screen.forgot-password.back-to-login | dropped: fixed in the book, both rows now quote the Link lines that are in the code | dropped |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: the change is look and words on three pages; it stores nothing and changes no field |
| Scale and read limits | does not apply: each page makes one read (providers or password policy) with no paging; the scale finder found only a CSS length |
| Abuse | does not apply: signing in, the reset mail and the new password are the platform's calls, unchanged; the change adds no call a caller could skip the screen for |
| Who may do it | does not apply: the pages are for anyone not signed in, as before; the change adds no role or workspace check |
| How it reaches people | hp.word-dialog-shows-the-two-halves, hp.legal-words-open-nothing |
| Links to other things | hp.legal-words-open-nothing, hp.word-dialog-shows-the-two-halves |
| History that must survive a delete | does not apply: the pages write no history row and delete nothing |
| People part way through | does not apply: no reminder, sequence or wait; a person mid sign-in only sees the new look on the next page load |
| Different behaviour per kind | hp.reason-follows-the-view-switch, hp.quill-greets-on-each-view, hp.word-dialog-shows-the-two-halves |
| Two things at the same time | hp.boxes-open-while-signing-in |
| A trigger or timer that runs twice | does not apply: no trigger or timer; the Word dialog's start runs once behind a ref, unchanged by LB-779 |
| Old data and the move to the new rule | does not apply: no stored rows; the pages are drawn fresh on each load, so nothing written before LB-779 has to move |
