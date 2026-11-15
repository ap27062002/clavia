---
id: dec.2026-11-16.update-password-names-unmet-rules
kind: decision
title: On Update password, Submit names each password rule not met
status: agreed
---

# On Update password, Submit names each password rule not met

## 1. Question
The PM took the password rule lines off the list under the boxes of Update password (q.update-password-rule-lines). Submit with a rule not met said Your password does not meet the requirements below., which points at that list. With the list gone, what should Submit say?

## 2. Choice

```decision
id: dec.2026-11-16.update-password-names-unmet-rules
slice: slice.lb-868-sign-in-fixes
question: On Update password, with the rule lines gone from the list, what should Submit say when a rule of the app's password policy is not met?
options: [name each rule not met, Your password needs at least 8 characters, one uppercase letter (A-Z).; keep Your password does not meet the requirements below.; check nothing on the page and show the platform's refusal]
chosen: name each rule not met, Your password needs at least 8 characters, one uppercase letter (A-Z).
reason: the old words point at a list that is no longer on the page, so they say nothing a person can act on; naming the rules not met, in the words the list used to show, says what to change without listing the rules that are already met; checking nothing would send a call the page already knows will fail, and the platform's words for it are not known
door: two-way
decided_by: make-decisions agent
date: 2026-11-16
answers: []
cases: []
row_answer: name the rules not met
changes: [screen.update-password.update]
reference: silent: what Submit says on Update password when a rule is not met and no list of rules is shown
searched: [requirements below, Your password needs, the list of password rules, Update password, Submit, q.update-password-rule-lines]
read:
- pm:answers.md
reference_option: none
door_tests:
- stored data: no, the words live only on the page; nothing is saved
- people part way: no, a person with the page open gets the change on the next load; no run or queue holds them
- deletes data: no, only the words on the card change
- sends to real people: no, a rule not met sends nothing, as before
- money: no, nothing is charged
- law or privacy: no, the words name the app's own rules to the person typing; nothing new is shown or kept
- permissions: no, the same people use the same page, and the same rules are checked
may_change_if: the PM gives other words for a rule not met, or wants the rules listed again
```

## 3. Why

### 1. Restate the case
Ana is sent to Update password on her first sign-in. She types "clavia" in both boxes and presses Submit. The app's password policy asks for at least 8 characters and one uppercase letter. Before Atlas LB-868 the list under the boxes showed both rules unticked, and the card said Your password does not meet the requirements below. Now nothing is listed under the boxes. Under the pick the card says Your password needs at least 8 characters, one uppercase letter (A-Z). and sends nothing. She types "Clavia2026!" in both boxes, presses Submit, and the call goes. Rows screen.update-password.update and screen.update-password.new-password.

### 2. Who is hurt, and how many
Each person whose new password misses a rule of the policy. Unknown: count on the tenant. 1 unclear message per try under the old words. 0 records are hurt.

### 3. What the reference product does
Silent. The PM team is the reference. pm:answers.md "remove these three lines while we are updating the password" takes the rule lines off the list, and says nothing about what Submit says when a rule is not met. Pages opened: pm:answers.md (the q.update-password-rule-lines and q.login-page-look rows).

### 4. What our code does today
The page still works out the rules not met, fe:routes/UpdatePassword.tsx "const unmetRules = rules.filter((rule) => !rule.test(password))", and names them, fe:routes/UpdatePassword.tsx "Your password needs". Nothing is listed under the boxes, fe:routes/UpdatePassword.tsx "no checklist under the boxes (LB-868)".

### 5. Options
1. Name each rule not met: Your password needs at least 8 characters, one uppercase letter (A-Z).
2. Keep Your password does not meet the requirements below.
3. Check nothing on the page, and show the platform's refusal.

### 6. Cost to people part way through
No run or queue is involved. A person with the page open keeps the old code until the next load.

### 7. Data shape and undo
Nothing is stored. Going back is a small code change. Two-way.

### 8. Law and privacy
n/a: no data is stored, sent or shown that was not shown before; the rules were on the page before LB-868.

### 9. Pick and why
Option 1. It says what to change in the words the list used to show, and only the rules still missing. Pre-mortem: three months later the policy has six rules and a person misses five; the line is long. Guard: it is one line above the boxes, and it shortens as each rule is met.

### 10. Proof that it works
Given Update password, with a policy that asks for at least 8 characters and one uppercase letter, and "clavia" typed in both boxes
When the person presses Submit
Then the card says Your password needs at least 8 characters, one uppercase letter (A-Z). above the boxes, no call is sent, and nothing is listed under the boxes; and with "Clavia2026!" in both boxes Submit sends the call
