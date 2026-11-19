---
id: dec.2026-11-19.a-failed-rebuild-shows-its-reason-to-legal
kind: decision
title: When Word cannot make the file again, a note above the latest version tells legal why
status: agreed
---

# When Word cannot make the file again, a note above the latest version tells legal why

## 1. Question
Open in Word sometimes cannot make the Word file again from the page: Word's copy has tracked changes the page does not have (for example an upload read before LB-506, with 44 of them), or SharePoint did not take the new file. The file then opens as it is, and `editorFile.rebuildError` says why. Should the request page show that reason, and where?

## 2. Choice

```decision
id: dec.2026-11-19.a-failed-rebuild-shows-its-reason-to-legal
question: Should the request page show that reason, and where?
options: [yes: a note above the latest version gives the reason in plain words, for legal only (recommended); yes: as a tooltip on the row's "Editing in Word" line only, as Word's sync error is today; no: the page shows nothing]
chosen: yes: a note above the latest version gives the reason in plain words, for legal only
reason: pm:answers.md "yes: a note above the latest version gives the reason in plain words, for legal only"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-19
answers: [q.legal-document-word-rebuild-error-shown]
changes: [legal-document.open-in-editor.r.a-failed-rebuild-shows-its-reason]
may_change_if: people outside legal need to see the reason too
```

## 3. Why
Apoorva Ankit answered this on Atlas LB-677 on 2026-11-19. Her answer is in prd-work/pm/answers.md, word for word. Atlas showed a shorter list of options than the book, so her answer was matched by what the option says, not by its letter. 
