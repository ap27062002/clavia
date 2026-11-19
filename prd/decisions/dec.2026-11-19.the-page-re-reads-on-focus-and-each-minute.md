---
id: dec.2026-11-19.the-page-re-reads-on-focus-and-each-minute
kind: decision
title: While Word has the file, the request page re-reads on focus and once a minute
status: agreed
---

# While Word has the file, the request page re-reads on focus and once a minute

## 1. Question
While a document is open in Word, Word's text and comments come back into Clavia on their own (every 5 minutes, once the file has been idle 10). Should the request page re-read the documents and comments by itself while that is so, so they show without a reload, and how often?

## 2. Choice

```decision
id: dec.2026-11-19.the-page-re-reads-on-focus-and-each-minute
question: While a document is open in Word, Word's text and comments come back into Clavia on their own (every 5 minutes, once the file has been idle 10). Should the request page re-read the documents and comments by itself while that is so, so they show without a reload, and how often?
options: [yes: when the window gets focus again, and once a minute, as the SharePoint hand-off of 1 Nov 2026 asks (recommended); yes: only when the window gets focus again; no: the person reloads the page]
chosen: yes: when the window gets focus again, and once a minute, as the SharePoint hand-off of 1 Nov 2026 asks
reason: pm:answers.md "yes: the page re-reads when the window gets focus again, and once a minute"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-19
answers: [q.legal-document-open-in-editor-re-read-while-open]
changes: [legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file]
may_change_if: a minute is too slow or too costly in use
```

## 3. Why
Apoorva Ankit answered this on Atlas LB-672 on 2026-11-19. Her answer is in prd-work/pm/answers.md, word for word. Atlas showed a shorter list of options than the book, so her answer was matched by what the option says, not by its letter. 
