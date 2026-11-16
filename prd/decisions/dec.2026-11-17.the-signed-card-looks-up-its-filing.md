---
id: dec.2026-11-17.the-signed-card-looks-up-its-filing
kind: decision
title: The signed card shows where its copy is filed, looked up by the DocuSign envelope id, with no new stored data
status: agreed
---

# The signed card shows where its copy is filed, looked up by the DocuSign envelope id, with no new stored data

## 1. Question
On LB-862 the signed card was built without its filed, filing and not-filed states, because the
panel had no way to find the Repository record a signed PDF was filed under. Sujal Aggarwal asked
the PM on 16 Nov which way to find it: look the document up by its DocuSign id, keep a "filed" flag
on the request, or leave the states out for now.

## 2. Choice

```decision
id: dec.2026-11-17.the-signed-card-looks-up-its-filing
question: How should the signed card find whether, and where, its signed copy is filed?
options: [the page looks the document up by its DocuSign envelope id, with no new stored data | the request keeps a filed flag, written when the import finishes (a stored data change) | leave the filing states out for now]
chosen: the page looks the document up by its DocuSign envelope id, with no new stored data
reason: pm:answers.md "should open that in repository"
door: one-way
decided_by: person: Apoorva Ankit (PM), 2026-11-16, Atlas LB-862, that the card opens the filed copy in the Repository; person: Vinay Khatri (developer), after that answer, that it is found by the lookup; step: pm answer
date: 2026-11-17
answers: [q.legal-document-how-the-signed-card-finds-its-filing-state]
changes: [legal-document.r.a-signed-document-shows-a-card-not-a-preview]
may_change_if: the Repository gains a call that files a signed copy again (Try again), or a signing service with no DocuSign id needs a filing state
```

## 3. Why
On 16 Nov Apoorva Ankit answered Sujal Aggarwal's comment with "open in repository", and then
with pm:answers.md "should open that in repository". Apoorva named neither way
of finding the filing. Vinay Khatri, the developer, chose the recommended one, the lookup, and had
it built: the read-only automation `Legal Repository | Filing` takes `{envelopeId}` and answers the
import rows' state and `repositoryDocumentId` for each document. It reads rows Clavia already
writes, so no stored data shape changed. The question is one-way only because of the filed-flag
option, which was not taken.

On 17 Nov Vinay Khatri also chose to ship the filed card with no "filed under <counterparty>" when
the request has no counterparty, because the filing answer carries none. What is left unbuilt is in
the rule's "Not built yet" list and in prd-work/findings/part-4-requests.md
(f.2026-11-17-signed-card-filing-leftovers).
