---
id: dec.2026-11-19.an-unsent-handoff-changes-nothing
kind: decision
title: A signing handoff that is started and never sent changes nothing on the document or the request
status: agreed
---

# A signing handoff that is started and never sent changes nothing on the document or the request

## 1. Question
The handoff makes a draft envelope at DocuSign and the app keeps its id, but the person may close that page without ever sending. Should the request show anything meanwhile, and should anything ever clear a draft nobody sent?

## 2. Choice

```decision
id: dec.2026-11-19.an-unsent-handoff-changes-nothing
question: The handoff makes a draft envelope at DocuSign and the app keeps its id, but the person may close that page without ever sending. Should the request show anything meanwhile, and should anything ever clear a draft nobody sent?
options: [nothing: the request shows no sign of it, and an abandoned draft is left at DocuSign; the request shows the documents as waiting to be sent, with a way back to the DocuSign page; the request shows nothing, and a draft nobody sent is cleared after some time; the document's status is not changed, and the request shows no sign of it]
chosen: the document's status is not changed, and the request shows no sign of it
reason: pm:answers.md "the document's status is not changed when a handoff is started and never sent, which is the first option, that the request shows no sign of it"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-19
answers: [q.legal-request-a-handoff-that-is-never-sent]
changes: [legal-request.r.a-handoff-not-yet-sent]
may_change_if: abandoned drafts at DocuSign need clearing
```

## 3. Why
Apoorva Ankit answered this on Atlas LB-706 on 2026-11-19. Her answer is in prd-work/pm/answers.md, word for word. Atlas showed a shorter list of options than the book, so her answer was matched by what the option says, not by its letter. Her words were about the document, so they are the choice. She did not say whether a draft nobody sent is ever cleared at DocuSign, so that is asked on its own as q.legal-request-an-unsent-docusign-draft-is-cleared. 
