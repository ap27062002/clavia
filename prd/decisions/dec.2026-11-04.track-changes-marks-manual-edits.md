---
id: dec.2026-11-04.track-changes-marks-manual-edits
kind: decision
title: Track changes marks people's own edits while on and hides them while off; Show changes is Clavia's; the menu settles people's marks
status: agreed
---

# Track changes marks people's own edits while on and hides them while off; Show changes is Clavia's; the menu settles people's marks

## 1. Question
dec.2026-11-04.only-clavias-edits-are-tracked said people's typing is never marked. Vinay Khatri said
that was wrong. What does Track changes do, and how are people's marks finally kept or thrown away?

## 2. Choice

```decision
id: dec.2026-11-04.track-changes-marks-manual-edits
question: What does Track changes do with people's edits, and where are people's marks settled?
options: [on marks people's edits with who and when and saves the marks; off types plain and hides people's marks, keeping them stored; Clavia's marks always drawn; Show changes lists Clavia's changes; the ⋯ menu has Accept all and Reject all tracked edits for people's marks, legal only (recommended) | people's typing is never marked]
chosen: on marks people's edits with who and when and saves the marks; off types plain and hides people's marks, keeping them stored; Clavia's marks always drawn; Show changes lists Clavia's changes; the ⋯ menu has Accept all and Reject all tracked edits for people's marks, legal only (recommended)
reason: Vinay Khatri on 2026-11-04, pm:answers.md "track changes will track our manual changes when on" and pm:answers.md "Accept all tracked edits' and 'Reject all tracked edits' for manual marks (legal only)"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-04
answers: [q.legal-document-track-changes-marks-manual-edits, q.legal-document-manual-marks-settled-from-the-menu]
changes: [legal-document.track-changes.r.every-edit-is-marked, legal-document.track-changes.r.on-by-default, legal-document.track-changes.r.marks-are-saved-with-the-document, legal-document.track-changes.t.button, legal-document.track-changes~legal-document.l.artifact, legal-document.accept-reject-change.r.accept-all-and-reject-all, legal-document.accept-reject-change.r.accept-or-reject-all-tracked-edits, legal-document.accept-reject-change.t.more, legal-document.edit-in-place.r.paragraphs-and-headings-only]
may_change_if: legal wants people's marks listed in Show changes, or never made
```

## 3. Why
**One-way door.** It decides what is stored: while Track changes is on, people's edits are written as
marks with who and when, and they stay in the document until legal accepts or rejects them all from the
⋯ menu. Turning it off only hides them; nothing stored is dropped. It replaces
dec.2026-11-04.only-clavias-edits-are-tracked in full, so no person's old marks are settled by a save.
Show changes stays Clavia's list (dec.2026-11-04.show-changes-is-clavias-and-off-hides-marks).
