---
id: dec.2026-11-03.save-as-version-is-removed
kind: decision
title: Save as Version comes out of the version menu; the editor saves as you type
status: agreed
---

# Save as Version comes out of the version menu; the editor saves as you type

## 1. Question
The editor saves what is typed a moment after the typing stops. Should the version menu still offer
Save as Version beside it?

## 2. Choice

```decision
id: dec.2026-11-03.save-as-version-is-removed
question: Should the version menu still offer Save as Version?
options: [no: take it out; versions come from uploads and from Word | yes: keep it beside autosave]
chosen: no: take it out; versions come from uploads and from Word
reason: Vinay Khatri on 2026-11-03, pm:answers.md "why is there a save as a version when it is autosaving"
door: two-way
decided_by: Vinay Khatri
date: 2026-11-03
answers: [q.legal-document-save-version-is-removed, q.legal-document-save-version-has-no-file, q.legal-document-compare-is-in]
changes: [legal-document.save-version.r.save-as-version-freezes-the-live-doc, legal-document.save-version.r.refuses-what-cannot-take-a-version, legal-document.save-version.r.a-failed-freeze-writes-nothing, legal-document.save-version.r.who-may, legal-document.save-version.r.the-saved-version-has-no-file, legal-document.save-version.r.skips-when-nothing-changed, legal-document.save-version.r.asks-to-restart-a-waiting-approval, legal-document.edit-in-place.r.typing-makes-no-version, legal-document.edit-in-place.t.save-line, legal-document.edit-in-place~legal-document.l.artifact, legal-document.save-version.t.done, legal-document.save-version.t.menu-item, legal-document.save-version.t.no-change, legal-document.save-version.t.refused, legal-document.save-version.t.restart-approval, legal-document.save-version~legal-activity.l.request, legal-document.save-version~legal-document.l.request]
may_change_if: people need to freeze what was typed as a version of its own again
```

## 3. Why
**Two-way door.** It deletes nothing and changes no stored shape: versions already saved from the live
doc stay where they are, and `Legal Document | Save Version` stays deployed with no caller.

**What goes with it.** Two PM answers hung on Save as Version: a save with nothing new is skipped
(q.legal-document-save-version-skips-no-change), and a waiting approval is offered again after the
version is saved (q.legal-document-edit-restarts-approval). With no Save as Version, neither has a
trigger now. Versions still come from an upload and from Word.
