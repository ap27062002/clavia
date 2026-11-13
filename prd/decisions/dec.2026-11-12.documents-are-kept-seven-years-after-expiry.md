---
id: dec.2026-11-12.documents-are-kept-seven-years-after-expiry
kind: decision
title: A document is kept 7 years after it expires, for now
status: agreed
---

# A document is kept 7 years after it expires, for now

## 1. Question
The Repository keeps signed contracts, and their files carry the names and signatures of the people who signed. How long are a document and its file kept?

## 2. Choice

```decision
id: dec.2026-11-12.documents-are-kept-seven-years-after-expiry
question: Where are the files stored, and for how long?
options: [kept 7 years after the document expires, for now; kept until a person deletes it; kept for a length a Legal Admin sets]
chosen: kept 7 years after the document expires, for now
reason: Hitansh Chandra answered in chat on 2026-11-12, pm:request-2026-11-12-repository.md "lets keep it 7 years long after expiry for now (might change later or can be configurable)". Where the files are stored he handed to the developers, pm:request-2026-11-12-repository.md "Where - ask dev team", which stays the open question q.legal-repository-document-where-files-are-stored.
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-12
answers: [q.legal-repository-document-how-long-files-are-kept]
changes: [legal-repository-document.r.kept-seven-years-after-expiry, legal-repository-document.keep.seven-years-after-expiry]
may_change_if: the person changes the length, or makes it a setting, as his own words allow
```

## 3. Why
Hitansh Chandra decided this for the PM team in chat on 2026-11-12, in the request's own answer sections (pm:request-2026-11-12-repository.md). One-way: law and privacy. When the 7 years start for a document that never expires is dec.2026-11-12.retention-starts-at-the-documents-end. The erase that carries this out is legal-repository-document.erase-after-retention, started by actor.repository-retention-timer.
