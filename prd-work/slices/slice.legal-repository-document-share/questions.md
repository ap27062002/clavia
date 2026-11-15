---
slice: slice.legal-repository-document-share
kind: questions
made_by: make-decisions
date: 2026-11-15
---

# Questions for the person: slice.legal-repository-document-share

No new question to the PM. Two points go to Atlas LB-864 as one comment, for the backend developer and the PM:

| point | why | recommended |
|---|---|---|
| o.01: Legal Repository \| Share needs a data source on the app global page (UAT, then moved to QA) | without it the dialog says Share is not connected yet | make it as the six other Repository data sources were made, then add its binding in app/src/data/repository.ts |
| o.02: Invite people lists every workspace user | the book offers Legal users only; the server already refuses others and says so | keep the server guard now; a Legal-only people lookup later |
