---
id: dec.2026-11-14.login-boxes-off-while-signing-in
kind: decision
title: The username and password boxes are off while a sign-in runs, and after a refusal the cursor goes back to the Password box
status: agreed
skill_version: git:a264ba28 files:829bc25f
---

# The username and password boxes are off while a sign-in runs, and after a refusal the cursor goes back to the Password box

## 1. Question
Your artifact Clavia Sign-in Pages turns the Username and Password boxes off while a sign-in runs, and only Continue shows Signing in…. The build keeps the boxes open to typing while it runs, as the page did before LB-779; this was chosen in code review, so that focus is not lost on a failure. Continue and the single sign-on buttons are off either way, so nothing goes twice. Should the boxes be off while a sign-in runs, and where does the cursor go after a refusal?

## 2. Choice

```decision
id: dec.2026-11-14.login-boxes-off-while-signing-in
slice: slice.lb-779-login-page-look
question: Should the Username and Password boxes be off while a sign-in runs, and where does the cursor go after a refusal?
options: [turn the boxes off while a sign-in runs, and after a refusal put the cursor in the Password box (the Username box on the one-time-code view); turn the boxes off while a sign-in runs, as the artifact does, and leave the cursor where it falls; make the boxes read-only while a sign-in runs, so the cursor stays where it was; keep the boxes open while a sign-in runs, as before LB-779]
chosen: turn the boxes off while a sign-in runs, and after a refusal put the cursor in the Password box (the Username box on the one-time-code view)
reason: it keeps the PM's approved look, boxes off while Signing in… shows, and it meets the code review's reason, focus not lost on a failure, better than open boxes do; a click on Continue turns Continue off and drops the cursor under every option, so only putting it back answers the review for clicks and Enter alike
door: two-way
decided_by: make-decisions agent
date: 2026-11-14
answers: [q.login-boxes-while-signing-in]
cases: [screen.login.k.boxes-open-while-signing-in, hp.boxes-open-while-signing-in]
row_answer: block
changes: [screen.login.k.boxes-open-while-signing-in, screen.login.continue, screen.login.username, screen.login.password]
reference: pm:answers.md "her artifact Clavia Sign-in Pages, which draws the page"
searched: [boxes while signing in, boxes disabled, cursor after a refusal, Signing in…, the busy state on Login.html]
reference_option: turn the boxes off while a sign-in runs, as the artifact does, and leave the cursor where it falls
differs_from_reference: the artifact turns the boxes off and is silent on the cursor after a refusal; the pick keeps its look and adds only where the cursor goes, the focus the code review in commit 74414c37 asked to keep
door_tests:
- stored data: no, nothing is saved; the boxes keep what was typed
- people part way: no, a person mid sign-in keeps the page they loaded; the change shows on the next load
- deletes data: no, the words in the boxes stay; they only cannot be edited while the try runs
- sends to real people: no, the same one sign-in call goes; nothing goes twice under any option
- money: no, nothing is charged
- law or privacy: no, nothing new is shown or kept
- permissions: no, the same people may sign in; the boxes are off only for the seconds the try runs
may_change_if: people report that the boxes going off feels slow, or a password manager cannot fill them after a refused try
```

## 3. Why

### 1. Restate the case
Ana types her username and password and presses Continue, with a click or with Enter. Signing in… shows and the quill writes. Today she can still type in both boxes while the try runs. Under the pick both boxes are off until the try ends. After a refusal both are on again with what she typed, the reason shows above them, and the cursor is in the Password box, so she can type the password again at once. On the one-time-code view, which has only the Username box, the cursor goes there. When the sign-in goes through, the page is replaced, as today. Row screen.login.k.boxes-open-while-signing-in. Hard part hp.boxes-open-while-signing-in.

### 2. Who is hurt, and how many
Each person who signs in with a username, for the 1 to 2 seconds the try runs, 2 boxes each. Unknown: count on the tenant. Those hurt most by a lost cursor are keyboard and screen reader users after a refusal: 1 extra step each to find the box. 0 records are hurt.

### 3. What the reference product does
The PM team is the reference. The PM answered yes to LB-779 with her artifact: pm:answers.md "her artifact Clavia Sign-in Pages, which draws the page", and the same row names "Signing in… while it runs". The artifact draws the busy state with both boxes off: proto:handoff/login/Login.html "user.disabled=pw.disabled=true". The PM's words list what she approved but not the boxes' state, so the boxes come from the page she approved, a screens source; for a look choice that is a fair reading, not a rule in her words. When the try ends the artifact turns the boxes on again (proto:handoff/login/Login.html "user.disabled=pw.disabled=false") and moves the cursor nowhere. It is silent on the cursor.

### 4. What our code does today
Only the button is off: fe:routes/Login.tsx "<AuthButton pending={pending} disabled={pending}>". The AuthField boxes get no disabled prop. Commit 74414c37 says why: "the boxes stay enabled while signing in, so focus is not lost on a failure". That holds when Ana presses Enter in a box. When she clicks Continue, the cursor is on Continue, Continue goes off, and the cursor is lost today too. Nothing puts it back after a refusal.

### 5. Options
1. Boxes off while the try runs; after a refusal the cursor goes to the Password box (the Username box on the one-time-code view). The artifact's look, plus the review's focus.
2. Boxes off, cursor left where it falls: the artifact as drawn. After a refusal the cursor is on nothing.
3. Boxes read-only while the try runs. They take no typing, and the cursor stays in a box if it was there; after a click on Continue it is still lost. Read-only boxes do not look off, so this differs from the artifact's look.
4. Boxes open while the try runs, as before LB-779: the code review's choice. The cursor survives Enter only.

### 6. Cost to people part way through
No run, queue or member list is involved. A person who has the page open keeps the loaded code. Under options 1 to 3 a person who starts to fix a typo mid try waits 1 to 2 seconds. Under option 4 they can type, but the try already sent the old words. After a refusal, only option 1 always leaves the cursor in a box.

### 7. Data shape and undo
Nothing is stored. Going back is a prop on 2 boxes and 1 focus call. Two-way.

### 8. Law and privacy
n/a: no data is stored or sent that was not before; the boxes keep the same words.

### 9. Pick and why
Option 1. It keeps the look the PM approved and answers the code review's real reason, focus after a failure, for both a click and Enter, which open boxes do not. The Password box is where the person most often retypes; the reason above the boxes says if the username was wrong instead. Pre-mortem: three months later a person whose username was wrong finds the cursor in the Password box and must move up. Guard: 1 Shift+Tab; the reason above the boxes names the cause, and may_change_if lets the cursor go to the Username box instead, with no data to undo.

### 10. Proof that it works
Given the username view, with "ana.lopez" and a wrong password typed, and a sign-in call that takes at least 2 seconds and then refuses
When Ana clicks Continue, and in a second run presses Enter in the Password box instead
Then in both runs, while Signing in… shows, the Username and Password boxes are off and do not take typing; after the refusal both are on again with the same words, the reason shows above them, and the cursor is in the Password box, so a typed letter lands there without a click
