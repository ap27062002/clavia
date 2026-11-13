---
id: dec.2026-11-14.login-reason-clears-on-view-switch
kind: decision
title: The sign-in reason goes when the card turns to another view, and the view cannot turn while a sign-in runs
status: agreed
skill_version: git:a264ba28 files:829bc25f
---

# The sign-in reason goes when the card turns to another view, and the view cannot turn while a sign-in runs

## 1. Question
When a sign-in is refused and the person presses Login via Username or Back to login, the build keeps the reason on the card, so a password refusal stays over the single sign-on buttons (which have no box to type in) until the next try. Should turning to another view clear the reason?

## 2. Choice

```decision
id: dec.2026-11-14.login-reason-clears-on-view-switch
slice: slice.lb-779-login-page-look
question: When the card turns to another view after a refused sign-in, should the reason go?
options: [clear the reason when the card turns to another view, with ← Back to login off while a sign-in runs, as Login via Username is; clear the reason when the card turns to another view, and drop a refusal that comes back after the view turned; keep the reason until the person types or tries again, as the build does]
chosen: clear the reason when the card turns to another view, with ← Back to login off while a sign-in runs, as Login via Username is
reason: a reason belongs to the try made on the view it shows on; carried to the other view it names boxes the person cannot see, and on the single sign-on view nothing but another try would clear it; with ← Back to login off while a try runs, as Login via Username already is, a refusal can never come back to a view it does not belong to
door: two-way
decided_by: make-decisions agent
date: 2026-11-14
answers: [q.login-reason-after-view-switch]
cases: [screen.login.k.reason-after-view-switch, hp.reason-follows-the-view-switch]
row_answer: clear
changes: [screen.login.k.reason-after-view-switch, screen.login.error, screen.login.via-username, screen.login.back-to-login]
reference: silent: what the sign-in card does with a refusal's reason when the person turns from one view to another
searched: [reason after view switch, Login via Username, Back to login, single sign-on view, the reason above the boxes]
read:
- pm:answers.md
- pm:request-2026-11-11-lb-573-logout-and-hide-sections.md
reference_option: none
door_tests:
- stored data: no, the reason lives only on the page; nothing is saved or read back
- people part way: no, no run or queue holds anyone; a try still running keeps the person on its view, because ← Back to login is off until it ends, and an open page gets the change on the next load
- deletes data: no, only the words on the card go; the platform keeps whatever it keeps of the refused try
- sends to real people: no, turning the view calls nothing; no mail or message goes
- money: no, nothing is charged
- law or privacy: no, the reason is the platform's own words to the person at the screen; no new data is shown or kept
- permissions: no, the same people reach the same views; ← Back to login is off only for the seconds a try runs, as Login via Username is today
may_change_if: the PM wants the reason kept across views, for example so a person can read it again after switching
```

## 3. Why

### 1. Restate the case
Ana is on the username view of a workspace that has single sign-on too. She types a wrong password and presses Continue. The card says the platform's reason above the boxes. She presses ← Back to login. Today the reason stays over the single sign-on buttons. Under the pick it goes. The same holds the other way: a single sign-on refusal, then Login via Username. A try still running: Ana presses Continue and, before the answer comes, ← Back to login. Today the view turns and the late refusal lands over the single sign-on buttons. Under the pick ← Back to login is off while the try runs, as Login via Username already is, so the view cannot turn until the answer is in. Row screen.login.k.reason-after-view-switch. Hard part hp.reason-follows-the-view-switch.

### 2. Who is hurt, and how many
Each person who signs in to a workspace with both single sign-on and a username provider, and turns the view after a refused try. Unknown: count on the tenant. Each such person sees 1 stale reason per switch, on 2 views (single sign-on and username). 0 records are hurt.

### 3. What the reference product does
Silent. The PM team is the reference. The PM's answer on the page's look, pm:answers.md "the reason above the boxes", places the reason but does not say when it goes. The PM's artifact has no single sign-on view and no switch, so it cannot cover the case; and it is a screens source only. The book's screen.login.error names typing and trying again, not a view switch. Pages opened: pm:answers.md (the q.login-page-look row) and the LB-573 sign-out request, the one other request that names the sign-in page. Neither covers a view switch.

### 4. What our code does today
The switch only sets the view: fe:routes/Login.tsx "A user switch (Login-via-username / Back-to-login) overrides". The reason is cleared only on typing: fe:routes/Login.tsx "if (loginError) resetLogin();". onUsernameLogin and onBack call setMode and nothing else. Login via Username is off while a try runs: fe:routes/Login.tsx "alt disabled={pending} onClick={onUsernameLogin}". ← Back to login is not: fe:routes/Login.tsx "function BackToLogin({ onBack, disabled }" takes no pending.

### 5. Options
1. Clear the reason when the card turns to another view, with ← Back to login off while a try runs, as Login via Username is. Each view starts clean, and a try ends on the view it started on.
2. Clear the reason on the switch, and drop a refusal that comes back after the view turned. ← Back to login stays on; the late answer is thrown away.
3. Keep the reason until the person types or tries again, as the build does.

### 6. Cost to people part way through
No run, queue or member list is involved. A person with the page open keeps the old code until the page loads again. Under option 1 they then see a clean view after a switch. Under option 3 they see the old reason over buttons it does not name. A person whose try is still running: under option 1 they wait the 1 to 2 seconds for its answer on the same view; under option 2 they turn at once and never learn why the try failed; under option 3 the late refusal shows on the other view.

### 7. Data shape and undo
Nothing is stored under either option. Going back is a code change of one line. Two-way.

### 8. Law and privacy
n/a: no data is stored, sent or shown that was not shown before; the reason is the platform's own words to the person who made the try.

### 9. Pick and why
Option 1. A reason names the try made on the view it sits on. Turning ← Back to login off while a try runs closes the one way a late refusal could land on the wrong view, and matches Login via Username, which is off already; option 2 would hide a refusal the person never saw. A password refusal over single sign-on buttons points to boxes that are not there, and the person cannot clear it without trying again. It also matches screen.login.error: the reason goes when the person starts afresh. The "Sorry, we could not fetch the login details." words are not a try's reason and stay, as today. Pre-mortem: three months later a person switches by mistake and loses the reason before reading it. Guard: the reason comes back on the next try on that view; a refusal is cheap to repeat.

### 10. Proof that it works
Given a workspace with a single sign-on provider and a username provider, and Ana on the username view after a wrong password, with the platform's reason shown above the boxes
When Ana presses ← Back to login
Then the single sign-on buttons show with no reason above them; and when she presses Login via Username again, the boxes show with no reason above them; and in a second run, while a sign-in that takes at least 2 seconds is running, ← Back to login is off and pressing it leaves the username view in place, with the refusal's reason shown above the boxes when the answer comes
