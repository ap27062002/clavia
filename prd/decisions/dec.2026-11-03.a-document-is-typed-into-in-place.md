---
id: dec.2026-11-03.a-document-is-typed-into-in-place
kind: decision
title: The newest version of a request's document is typed into in place and saves as you type; Save as Version freezes it
status: agreed
---

# The newest version of a request's document is typed into in place and saves as you type; Save as Version freezes it

## 1. Question
`/api/doc` answers on orbit UAT since 2026-11-02 (LB-76), so every document added since has a live
doc behind `legal_document.artifactId` that can be read and written. The request page only showed a
version; the one way to change the words was Open in Word. Should a person type into the document on
the request page, and when do the words they type reach the stored document?

## 2. Choice

```decision
id: dec.2026-11-03.a-document-is-typed-into-in-place
question: When someone types into the newest version of a request's document on the request page, when do the words reach the stored document, and how does it become a version?
options: [autosave and Save as Version: typed into directly with no Edit, Save or Cancel, saved to the live doc a moment after typing stops, and Save as Version in the version menu freezes it as the next version (recommended) | autosave only: no version button, versions come only from uploads and Word | a version on leave: saved live, and leaving the document or 10 idle minutes makes a version by itself]
chosen: autosave and Save as Version: typed into directly with no Edit, Save or Cancel, saved to the live doc a moment after typing stops, and Save as Version in the version menu freezes it as the next version (recommended)
reason: decided in chat by Vinay Khatri, who owns Intake, on 2026-11-03, pm:answers.md "typing saves to the live document after a short pause, with a Saving or Saved line, and Save as Version in the version menu freezes it as the next version", following his request pm:request-2026-11-03-edit-in-place.md "this is done directly no such options present"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-03
answers: [q.legal-document-edit-saving, q.legal-document-edit-in-place-what-is-editable]
changes: [legal-document.edit-in-place.r.the-newest-version-is-typed-into-in-place, legal-document.edit-in-place.r.paragraphs-and-headings-only, legal-document.edit-in-place.r.words-save-a-moment-after-typing-stops, legal-document.edit-in-place.r.typing-makes-no-version, legal-document.save-version.r.save-as-version-freezes-the-live-doc, legal-document.edit-in-place.t.save-line, legal-document.edit-in-place~legal-document.l.artifact, legal-document.save-version.t.done, legal-document.save-version.t.menu-item, legal-document.save-version~legal-activity.l.request, legal-document.save-version~legal-document.l.request]
may_change_if: the PM team asks for a version on every save, or for edits to wait for a person's Save
```

## 3. Why
**One-way door.** Every save writes the stored document that the next version, Compare and Word all
read from, and a version, once made, is kept. So a person decided it, not an agent.

**Typed into, not opened for editing.** As in the reference's document artifact: the newest version's
paragraphs are editable where they stand, with no Edit, Save or Cancel button. An older version and
a document out for signature stay read only, and say why. (A comparison did too when this was
decided; on 2026-11-04 the PM ruled comparisons editable like any document —
q.legal-document-comparisons-stay-editable.)

**Saving is not a version.** What is typed changes the live doc only. Nothing is added to the
document's versions and no Activity line is written until someone picks Save as Version, which is
the point the history records (legal-document.save-version).
