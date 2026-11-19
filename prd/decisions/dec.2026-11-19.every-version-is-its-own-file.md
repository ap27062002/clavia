---
id: dec.2026-11-19.every-version-is-its-own-file
kind: decision
title: Every version is its own file, so no version's words replace another's
status: agreed
---

# Every version is its own file, so no version's words replace another's

## 1. Question
Before an upload replaces the text, the words typed in place are kept on their version. If keeping them fails, what happens to the upload?

## 2. Choice

```decision
id: dec.2026-11-19.every-version-is-its-own-file
question: Before an upload replaces the text, the words typed in place are kept on their version. If keeping them fails, what happens to the upload?
options: [the upload goes through and the page says the typed words were not kept (recommended); the upload is refused until the words can be kept; every version is its own independent file, so there is no replacing of one version text with another]
chosen: every version is its own independent file, so there is no replacing of one version text with another
reason: pm:answers.md "every version is its own independent file"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-19
answers: [q.legal-document-typed-text-snapshot-fails]
changes: []
may_change_if: a version's typed words are found to replace another version's
```

## 3. Why
Apoorva Ankit answered this on Atlas LB-676 on 2026-11-19. Her answer is in prd-work/pm/answers.md, word for word. Atlas showed a shorter list of options than the book, so her answer was matched by what the option says, not by its letter. She answered the premise, not the two options, so her own words are the choice. What happens when the typed words truly cannot be saved is asked again as q.legal-document-typed-text-snapshot-fails-restated.
