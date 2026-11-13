---
id: dec.2026-11-14.reset-pages-reason-clears-on-typing
kind: decision
title: On the forgot and update password pages the reason goes as soon as the person types
status: agreed
skill_version: git:a264ba28 files:829bc25f
---

# On the forgot and update password pages the reason goes as soon as the person types

## 1. Question
On Forgot your password and Update password, a refusal's reason (for example Couldn't send reset link) stays above the box while the person types again, until the next try. On the sign-in card it goes as soon as the person types. Should these two pages clear it on typing too?

## 2. Choice

```decision
id: dec.2026-11-14.reset-pages-reason-clears-on-typing
slice: slice.lb-779-login-page-look
question: On Forgot your password and Update password, should a refusal's reason go as soon as the person types again?
options: [clear the reason as soon as the person types, as the sign-in card does; keep the reason until the next try, as the build does]
chosen: clear the reason as soon as the person types, as the sign-in card does
reason: the three pages sit in one frame and show the reason in one place; it should go the same way on all three, and a reason about the old username or password is wrong once the box holds new words; typing clears only a reason already shown, never a call still running, so a Send Reset Link or Submit in flight still ends as it would
door: two-way
decided_by: make-decisions agent
date: 2026-11-14
answers: [q.reset-pages-reason-while-typing]
cases: [screen.forgot-password.k.reason-while-typing, hp.reset-pages-keep-the-reason-while-typing]
row_answer: clear
changes: [screen.forgot-password.k.reason-while-typing, screen.forgot-password.send, screen.update-password.update]
reference: silent: when a refusal's reason goes on the forgot and update password pages
searched: [reason while typing, Couldn't send reset link, Couldn't update password, the reason above the boxes on all three pages]
read:
- pm:answers.md
- pm:request-2026-11-11-lb-573-logout-and-hide-sections.md
reference_option: none
door_tests:
- stored data: no, the reason lives only on the page; nothing is saved
- people part way: no, a person with the page open gets the change on the next load; no run or queue holds them
- deletes data: no, only the words on the card go
- sends to real people: no, typing calls nothing; the reset mail goes only when Send Reset Link is pressed, as today
- money: no, nothing is charged
- law or privacy: no, the reason is the platform's own words to the person at the screen; nothing new is shown or kept
- permissions: no, the same people use the same pages
may_change_if: the PM wants the reason kept until the next try on these two pages
```

## 3. Why

### 1. Restate the case
Ana opens Forgot your password, types "ana.l" and presses Send Reset Link. The platform refuses, and Couldn't send reset link shows above the box. She types "ana.lopez". Today the reason stays until she presses the button again. Under the pick it goes on her first key. Typing clears only a reason that is shown: if she types while Send Reset Link or Submit is still running, nothing is cleared and the call ends as it would, so a mail that goes still turns the card to Check your email. The same holds on Update password for either box: the platform's refusal goes when she types. The client's own checks (Your password does not meet the requirements below., Passwords do not match) are worked out from the boxes and are not changed. Row screen.forgot-password.k.reason-while-typing. Hard part hp.reset-pages-keep-the-reason-while-typing.

### 2. Who is hurt, and how many
Each person whose reset or new password is refused and who types again. Unknown: count on the tenant. 1 stale reason per refusal, on 2 pages. 0 records are hurt.

### 3. What the reference product does
Silent. The PM team is the reference. pm:answers.md "the reason above the boxes and the help line, on all three pages" puts the reason in the same place on all three pages, but does not say when it goes. The artifact draws only the sign-in card, and it is a screens source only. Pages opened: pm:answers.md (the q.login-page-look row) and the LB-573 request; neither says when the reason goes on these two pages.

### 4. What our code does today
The reason is read from the call's error state: fe:routes/ForgotPassword.tsx "const serverError = send.isError" and fe:routes/UpdatePassword.tsx "const serverError = update.isError". The box's onChange only sets the words; nothing resets the call. The Username box is not off while the call runs, so a person can type mid call, and a reset of a running call would drop the turn to Check your email in fe:routes/ForgotPassword.tsx "send.mutate({ username }, { onSuccess: () => setSent(true) })". On the sign-in card, screen.login.error says the reason goes "as soon as the person types in a box again".

### 5. Options
1. Clear the reason as soon as the person types, as the sign-in card does.
2. Keep the reason until the next try, as the build does.

### 6. Cost to people part way through
No run or queue is involved. A person with the page open keeps the old code until the next load. On the Check your email card there is no box, so its reason stays until the next press of the link under Haven't received the email?, under both options.

### 7. Data shape and undo
Nothing is stored. Going back is a small code change. Two-way.

### 8. Law and privacy
n/a: no data is stored, sent or shown that was not shown before.

### 9. Pick and why
Option 1. The PM asked for the reason in one place on all three pages, and on the sign-in card it goes on typing. A reason that stays over new words reads as a verdict on them. Pre-mortem: three months later a person types one letter, the reason goes, and they forget why it failed. Guard: the same reason comes back on the next try if the cause is the same.

### 10. Proof that it works
Given Forgot your password with "nobody.here" typed, and Send Reset Link refused so that a reason shows above the box
When the person types one more letter in the Username box
Then no reason shows above the box; and on Update password, after a refused Submit, typing in either box takes the refusal's reason away; and in a third run, typing in the Username box while a Send Reset Link that goes through is still running leaves the call alone, and the card turns to Check your email
