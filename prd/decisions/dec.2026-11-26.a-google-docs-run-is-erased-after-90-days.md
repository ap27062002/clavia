---
id: dec.2026-11-26.a-google-docs-run-is-erased-after-90-days
kind: decision
title: A Google Docs run is replaced by the next run, and erased after 90 days with no run or when the reader's account is removed
status: agreed
---

# A Google Docs run is replaced by the next run, and erased after 90 days with no run or when the reader's account is removed

## 1. Question
What erases a stored Google Docs run, so the clause words do not outlive the contract? (q.google-docs-add-on-run-playbook-what-erases-a-run, asked on Atlas LB-1077.)

## 2. Choice

```decision
id: dec.2026-11-26.a-google-docs-run-is-erased-after-90-days
question: What erases a stored Google Docs run, so the clause words do not outlive the contract?
options: [a run is replaced by the reader's next run on the same document and playbook, and erased after 90 days with no run, or when the reader's account is removed; erased when the sidebar closes; kept until a person deletes it]
chosen: a run is replaced by the reader's next run on the same document and playbook, and erased after 90 days with no run, or when the reader's account is removed
reason: the PM's answer on a card, pm:answers.md "a run is replaced by the reader's next run on the same document and playbook, and erased after 90 days with no run, or when the reader's account is removed"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-26
answers: [q.google-docs-add-on-run-playbook-what-erases-a-run]
changes: [google-docs-add-on.run-playbook.r.where-a-run-is-kept, google-docs-add-on.erase-a-run.r.after-90-days-with-no-run, google-docs-add-on.erase-a-run.r.when-the-readers-account-is-removed, google-docs-add-on.keep.a-run-and-the-document-text]
may_change_if: the PM wants a shorter or longer keep, or a person to delete runs
```

## 3. Why
Vinay Khatri answered this on a card on 2026-11-26, picking the recommended option. The app cannot see a Google Doc being deleted, so a run cannot go with its document as it does on a request (GDPR Art. 17). So three things end a run's keep: a newer run of that reader, ninety quiet days, and the reader leaving the workspace.
