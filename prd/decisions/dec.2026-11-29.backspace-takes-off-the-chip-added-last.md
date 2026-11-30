---
id: dec.2026-11-29.backspace-takes-off-the-chip-added-last
kind: decision
title: Backspace at the start of the box takes off the chip added last, whatever its kind
status: agreed
skill_version: git:37cdd11a5 files:882d9a07
---

# Backspace at the start of the box takes off the chip added last, whatever its kind

## 1. Question
Backspace at the start of the box takes off the last chip. The box can hold pills (a skill, a tag, a source) and attached files at once. Which one is last?

## 2. Choice

```decision
id: dec.2026-11-29.backspace-takes-off-the-chip-added-last
slice: slice.chat-thread-attach-context
question: Backspace at the start of the box takes off the last chip. The box can hold pills (a skill, a tag, a source) and attached files at once. Which one is last?
options: [the one added last, whatever its kind, so Backspace undoes the newest addition | the last attached file first, then the pills | the last pill first, then the files, as built for pills]
chosen: the one added last, whatever its kind, so Backspace undoes the newest addition
reason: the PM's words are "the last attached pill" and "the same chip, whatever its source", so last means last attached, and a file is a chip like any other; taking off the newest addition is what a person who just added the wrong thing expects
door: two-way
decided_by: make-decisions agent
date: 2026-11-29
answers: [q.chat-thread-attach-context-which-chip-is-last]
cases: [chat-thread.attach-context.k.which-chip-is-last, hp.which-chip-is-last]
changes: [chat-thread.attach-context.r.every-attachment-is-the-same-chip, chat-thread.attach-context.k.which-chip-is-last]
row_answer: keep
rule_text:
- chat-thread.attach-context.r.every-attachment-is-the-same-chip: **When** a person attaches anything from the Add menu — a file or folder from their disk, a document from the Repository, or a file from SharePoint, Google Drive, OneDrive or Dropbox — **the system shall** put it in the box as the same chip, with nothing on it naming which origin it came from, **and shall** show a toast with the count when several arrive at once. **When** the person presses Backspace with the cursor at the start of the box, **the system shall** remove the chip added last, whatever its kind: a pill (a skill, a tag or a source) or an attached file.
reference: pm:request-2026-11-28-chat-composer-and-prompts.md "Pressing Backspace at the start of the box removes the last attached pill."
reference_option: the one added last, whatever its kind, so Backspace undoes the newest addition
door_tests:
- stored data: no, the order of chips lives only in the person's unsent box in the browser; nothing is stored or saved differently
- people part way: no, a box being written holds its chips only until it is sent or left; a reply still running is untouched (chat-thread.attach-context~chat-turn.s.running)
- deletes data: no, Backspace takes a chip off the person's own unsent message; the file or document it pointed to stays where it was, and the person can add it again
- sends to real people: no, nothing leaves the box until Send, the same as today
- money: no, nothing is charged
- law or privacy: no, no personal data is read, kept or shown that was not before
- permissions: no, the same people write in the box and attach; who may is q.chat-composer-who-may-use-the-bar-controls, untouched here
may_change_if: testers find that Backspace taking off a file by mistake costs them a long re-upload, and the PM wants files spared by Backspace; or the PM answers q.chat-thread-attach-context-upload-on-pick by taking a file off the workspace when it leaves the box, which makes Backspace on a file a delete of a stored file and sends this case back
```

## 3. Why

### 1. Restate the case
Grace has the box open. She attaches the Acme MSA (a file chip F1), then picks the Redline skill (a pill P1), then a Repository document (F2). With the cursor at the start she presses Backspace once. One chip goes. Rows: chat-thread.attach-context.k.which-chip-is-last; hard part hp.which-chip-is-last.

### 2. Who is hurt, and how many
Every person who writes in a composer box and uses Backspace to undo an addition: unknown, count on the tenant, but every lawyer and legal admin who uses chat. Today a person whose box holds only files gets nothing from Backspace, and a person with pills and files loses a pill that may not be the one they just added.

### 3. What the reference product does
The PM team is the reference. pm:request-2026-11-28-chat-composer-and-prompts.md "Pressing Backspace at the start of the box removes the last attached pill." And the same request: "Every selection lands in the box as the same chip, whatever its source." Read together, "last attached" is a time word: the newest addition goes, and a file is a chip like a pill. The quotes do not pull apart.

### 4. What our code does today
When this was decided, Backspace read only the pills and never the attached files; the change it asked for is now built (fe:clavia/chat/Composer.tsx "const at = (p: Pill) =>"). Before it, the pills are sorted by kind, not by when they were added: fe:clavia/chat/Composer.tsx "(a, b) => ORDER[a.kind] - ORDER[b.kind]". Files are taken off only by their own button: clavia/chat/Composer.tsx as it read then (changed in Atlas LB-1562) "onClick={() => files.remove(f.id)}". So with F1, P1, F2 today Backspace takes off P1, and with only files it does nothing.

### 5. Options
- The one added last, whatever its kind (the reference's way): Backspace takes off F2 first, then P1, then F1.
- The last attached file first, then the pills: F2, F1, then P1.
- The last pill first, then the files (as built for pills, with files added after): P1, then F2, then F1.

### 6. Cost to people part way through
A person part way through writing a box: under every option the box keeps its chips until they press Backspace; nothing they already sent changes. A person whose files are still going up (the upload state) loses that file chip under the first two options if it was the newest; the upload of a chip taken off stops being part of the message, the same as pressing its own remove button today. No other part-way state is touched.

### 7. Data shape and undo
Nothing is stored. The box only needs to remember the order in which chips arrived, in the browser, for as long as the box is open. Going back to any other order is a code change with no loss. Two-way.

### 8. Law and privacy
n/a: the change reorders chips in the person's own unsent message; no personal data is kept, sent or shown, so GDPR and the sending laws do not apply.

### 9. Pick and why
The one added last, whatever its kind. It is the PM's own words, and it is what undo means to a person. It differs from the build, which reads only pills sorted by kind, so the build task stays open: the box must keep one arrival order across pills and files, and Backspace must take a file off too.
Pre-mortem: it is 3 months later and this failed because people pressed Backspace to fix a typo at the start of the box and lost a 40-page file they had just attached. Guard: Backspace acts only when the cursor is at the very start with no selection, as the rule already says, and the toast or the chip's going is plain; if testers still lose files, may_change_if names the change.

### 10. Proof that it works
Given Grace's box holds, in this order, the file Acme MSA, the Redline skill pill, and the Repository document Beta NDA, and the cursor is at the start of the box with no text selected
When she presses Backspace three times
Then Beta NDA goes first, then the Redline pill, then Acme MSA, and after the third press the box holds no chips
