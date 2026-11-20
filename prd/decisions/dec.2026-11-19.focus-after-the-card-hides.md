---
id: dec.2026-11-19.focus-after-the-card-hides
kind: decision
title: After the card's ×, keyboard focus goes to the Repository list's page heading
status: agreed
skill_version: git:746d10f06 files:882d9a07
---

# After the card's ×, keyboard focus goes to the Repository list's page heading

## 1. Question
The × hides the card that holds the keyboard focus, and Upload, the control that opened it, is off while the batch runs. Where does focus go after the ×?

## 2. Choice

```decision
id: dec.2026-11-19.focus-after-the-card-hides
slice: slice.legal-repository-import-upload-card-hides-and-notifies
question: After the × hides the card that holds the keyboard focus, where does focus go?
options: [to the Repository list's page heading | to the list's search box | to the first row of the list]
chosen: to the Repository list's page heading
reason: Upload, the control that opened the card, is off and cannot take focus; the page heading is always there, does nothing when focused, and puts a keyboard user back at the top of the list they are on
door: two-way
decided_by: make-decisions agent; step: recommended
date: 2026-11-19
answers: [q.legal-repository-import-focus-after-the-card-hides]
cases: [legal-repository-import.add-from-device.k.focus-after-hide, hp.keyboard-and-focus-for-the-x-and-notice]
changes: [screen.repository-upload-progress.hide]
row_answer: keep
reference: silent: where keyboard focus goes when the upload card is hidden with its ×
searched: [focus after the ×, keyboard, Close. We'll notify once completed, screen.repository-upload-progress.hide]
read:
- pm:request-2026-11-18-repository-upload-together-and-notice.md
- pm:request-2026-11-15-repository-upload-corner.md
- pm:request-2026-11-17-repository-upload-one-by-one.md
- pm:answers.md
reference_option: none
door_tests:
- stored data: no, focus is page state; nothing is stored
- people part way: no, focus moves only at the moment of the ×; no batch or card changes
- deletes data: no, nothing is removed
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: no, no data is shown or moved
- permissions: no, the same uploader presses the same ×; no new limit
may_change_if: a keyboard or screen-reader test finds the heading a poor landing place; then the search box is the next option
```

## 3. Why

### 1. Restate the case
Trigger: Priya, using the keyboard, tabs to the card's × and presses Enter. Actor: Priya, the uploader. Result: where focus lands once the card is gone. Row: legal-repository-import.add-from-device.k.focus-after-hide. Hard part: hp.keyboard-and-focus-for-the-x-and-notice.

### 2. Who is hurt, and how many
Keyboard and screen-reader uploaders who hide the card: 1 person per hide. Without a target, focus falls to the page body and the next Tab starts from the top of the whole app, not the list. Count of keyboard users: unknown: count on the tenant.

### 3. What the reference product does
The PM is silent. I opened pm:request-2026-11-18-repository-upload-together-and-notice.md (the × and its tooltip, no keyboard words), pm:request-2026-11-15-repository-upload-corner.md and pm:request-2026-11-17-repository-upload-one-by-one.md (the card and Upload details, no focus words), and answers.md (no row on focus after hiding the card). The book's nearest rule, legal-repository-document.r.the-keys-the-request-does-not-give, sends focus back to the control that opened a menu or dialog; here that is Upload, which is off.

### 4. What our code does today
The × is not built (legal-repository-import.r.hiding-the-card). Upload is off while a batch runs: fe:clavia/repository/RepositoryListScreen.tsx "disabled={!ready && !offHidden}", so it cannot take focus. The list has a page heading: fe:clavia/repository/RepositoryListScreen.tsx "Repository</h1>" (an h1).

### 5. Options
- The page heading: always on the list, inert, and a screen reader reads "Repository"; the next Tab reaches Upload's neighbours and the list.
- The search box: lands in a field, so a typed key starts a search the person did not mean.
- The first row of the list: an empty list has no row, and the first row moves as files are added.

### 6. Cost to people part way through
None: focus moves only when the × is pressed. No batch, card or notice state changes under any option.

### 7. Data shape and undo
Nothing is stored. Going back is a code change with no loss. Two-way.

### 8. Law and privacy
n/a: focus moves within the uploader's own page; no data is shown or kept.

### 9. Pick and why
The page heading: it is always there and does nothing by itself. Pre-mortem: it is 3 months later and a screen reader says nothing after the ×, because the heading cannot take focus without tabindex -1. Guard: S5 makes the heading focusable by script only (tabindex -1) and the proof checks the focused element.

### 10. Proof that it works
Given Priya's upload of 6 files is processing on the Repository list, with its card open and focus on the card's ×
When she presses Enter
Then the card hides, the focused element is the list's page heading "Repository", and the next Tab moves on from there
