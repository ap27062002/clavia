---
id: dec.2026-11-13.signed-documents-are-fetched-like-intake
kind: decision
title: Signed DocuSign documents are fetched into the Repository the way Intake fetches its envelopes
status: agreed
---

# Signed DocuSign documents are fetched into the Repository the way Intake fetches its envelopes

## 1. Question
The first plan had DocuSign push a completion event into the Repository. Intake already learns that an envelope is signed the way the person calls fetching its status: DocuSign Connect events drive Intake's updates, and a fetch every 20 minutes reads every envelope back as the backstop for a missed event. How does a signed document reach the Repository, and does it run the signature check?

## 2. Choice

```decision
id: dec.2026-11-13.signed-documents-are-fetched-like-intake
question: How does a document signed in DocuSign reach the Repository, and does it still go through the signature check?
options: [as Intake learns it, from DocuSign Connect events with a status fetch every 20 minutes as the backstop, each document of a completed envelope added once, with no signature check; from DocuSign Connect events alone, with every document running the signature check]
chosen: as Intake learns it, from DocuSign Connect events with a status fetch every 20 minutes as the backstop, each document of a completed envelope added once, with no signature check
reason: Hitansh Chandra answered on question cards in chat on 2026-11-13: pm:request-2026-11-12-repository.md "In intake what we do is basically, continuously fetch the status of the documents / envelope sent for signature", pm:request-2026-11-12-repository.md "here in repository we need to do the same", and pm:request-2026-11-12-repository.md "No need as we are fetching the status and then uploading". What Intake does today is two automations: the Connect event, be:entities/WORKFLOW_DEFINITION/6aeb754d03b6cd105ecc1f74_2.json "Legal Intake | DocuSign Event | everyone signed", and the backstop, be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_21.json "Every 20 minutes (DocuSign is read at most once per envelope in 16)".
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-13
answers: []
changes: [legal-repository-import.r.signed-documents-are-fetched-like-intake, legal-repository-import.add-signed-in-clavia.r.a-signed-fetch-starts-the-checks, legal-repository-import.add-signed-in-clavia.r.each-envelope-lands-once, legal-repository-import.add-signed-in-clavia~legal-repository-import.l.envelope, actor.docusign-connect]
may_change_if: Intake changes how it learns an envelope is signed
```

## 3. Why
Hitansh Chandra decided this for the PM team on question cards in chat on 2026-11-13. One-way: permissions, since it decides what may put a file into the Repository. Like Intake means both ways in: DocuSign Connect events, received by Legal Intake | DocuSign Event | everyone signed (`6aeb754d03b6cd105ecc1f74`, v1), and the fetch every 20 minutes, Legal Intake | DocuSign Sync (`6ae5ad503687116aeda74a8d`, v5), that reads each envelope back when an event was missed. Because an incoming Connect event still starts the add, how the app proves that event is DocuSign's own goes back to the developers, q.legal-repository-import-clavia-event-is-proven; this decision does not answer it. Repeated fetches, a deleted Repository document, and a deleted Intake request or document are for the developers too, as he asked: q.legal-repository-import-clavia-repeat-fetch, q.legal-repository-import-clavia-after-delete and q.legal-repository-import-clavia-request-gone.
