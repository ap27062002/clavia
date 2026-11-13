---
id: dec.2026-11-14.word-dialog-shows-only-the-card
kind: decision
title: The Word sign-in dialog shows only the card, with no brand half
status: agreed
skill_version: git:a264ba28 files:829bc25f
---

# The Word sign-in dialog shows only the card, with no brand half

## 1. Question
The sign-in dialog Word opens is the same two-half page. At the dialog's size the brand stacks above the card, so while it loads, or when the provider refuses or the page cannot read how to sign in, the card and its reason sit below the fold. Should the dialog show only the card (or a plain spinner and the reason), as the Word pane does?

## 2. Choice

```decision
id: dec.2026-11-14.word-dialog-shows-only-the-card
slice: slice.lb-779-login-page-look
question: Should the sign-in dialog Word opens show only the card, so its Loading state and any reason are in view?
options: [show only the card in the Word dialog, so the reason is in view; keep the two halves in the dialog, as the build does]
chosen: show only the card in the Word dialog, so the reason is in view
reason: the dialog is small, the brand stacks at least 420px tall above the card, and the reason for a refused provider would sit below the fold where the person may never scroll; the Word pane already drops the brand while it loads
door: two-way
decided_by: make-decisions agent
date: 2026-11-14
answers: [q.word-dialog-refusal]
cases: [screen.login.k.word-dialog-refusal, hp.word-dialog-shows-the-two-halves]
row_answer: clear
changes: [screen.login.k.word-dialog-refusal, screen.login]
reference: silent: what the sign-in dialog Word opens shows while it loads, or when the provider refuses
searched: [Word sign-in dialog, Word pane, the two halves, provider refuses]
read:
- pm:answers.md
- pm:request-2026-11-11-lb-573-logout-and-hide-sections.md
reference_option: none
door_tests:
- stored data: no, the dialog draws a different frame; nothing is saved
- people part way: no, a person with the dialog open keeps it; the next dialog opens with the new frame
- deletes data: no, nothing is removed
- sends to real people: no, the dialog starts the same provider once, as today
- money: no, nothing is charged
- law or privacy: no, nothing new is shown or kept
- permissions: no, the same people sign in the same way
may_change_if: the PM wants the brand in the dialog too, for example drawn small above the card
```

## 3. Why

### 1. Restate the case
Ana presses a single sign-on button in the Word pane. Word opens a dialog, 40% of the screen wide and 60% high, on /login with the provider in its address. Today the dialog draws the brand at least 420px tall, then the card. While it loads, the Loading circle is below the fold. If the provider refuses, or the page cannot read how to sign in, the reason is below the fold too. Under the pick the dialog draws only the card: Loading, then the provider's page, or the card with its reason. Not in this choice: when the provider named in the dialog's address is not one of the app's providers, nothing starts (fe:routes/Login.tsx "!ssoIdps.some((p: IdentityProvider) => p.id === idp)) return;"), and the card shows its buttons with no reason; under the pick that card is at least in view, and what it should say is a case for another slice. Row screen.login.k.word-dialog-refusal. Hard part hp.word-dialog-shows-the-two-halves.

### 2. Who is hurt, and how many
Each person who signs in from Word through single sign-on. Unknown: count on the tenant. The brand takes at least 420px of a dialog 60% of the screen high. Most see the brand only for a moment before the provider's page. The ones hurt are those whose provider refuses or whose providers cannot be read: they see a forest picture and no reason.

### 3. What the reference product does
Silent. The PM team is the reference. The PM's answer on the look, pm:answers.md "the forgot and new password pages sit in the same frame", names the three web pages and not the Word dialog. The artifact draws only the web page. Pages opened: pm:answers.md (the q.login-page-look row) and the LB-573 request. None covers the Word dialog.

### 4. What our code does today
The dialog opens at fe:word/office.ts "{ height: 60, width: 40, promptBeforeOpen: false }". Below 980px wide the brand is fe:routes/auth.css ".lg-brand { min-height: 420px;". The Word pane already skips the brand: fe:routes/Login.tsx "The Word pane keeps a plain spinner while it loads". The dialog path (wordDialogIdp set) still draws AuthLayout.

### 5. Options
1. Show only the card in the Word dialog: no brand half; Loading, then the provider, or the card with its reason.
2. Keep the two halves in the dialog, as the build does.

### 6. Cost to people part way through
No run, queue or member list is involved. A dialog already open keeps its frame; the next one opens with the new frame.

### 7. Data shape and undo
Nothing is stored. Going back is a small code change. Two-way.

### 8. Law and privacy
n/a: no data is stored, sent or shown that was not before.

### 9. Pick and why
Option 1. In the dialog the person wants one thing: to sign in, or to know why they could not. The brand pushes both out of view. The pane already drops the brand for the same reason. Pre-mortem: three months later the PM sees the dialog and misses the brand. Guard: may_change_if names it; the brand can come back drawn small, as a two-way change.

### 10. Proof that it works
Given the Word pane in a workspace with a single sign-on provider that refuses the sign-in, and the sign-in dialog open at 40% wide and 60% high
When the dialog loads and the provider refuses
Then the dialog shows no forest picture and no brand words; the Loading circle and then the card with the refusal's reason are in view without scrolling
