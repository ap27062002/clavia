---
id: dec.2026-11-12.only-signed-files-enter-with-no-override
kind: decision
title: Only fully signed files enter the Repository, and nobody overrides a refusal
status: agreed
---

# Only fully signed files enter the Repository, and nobody overrides a refusal

## 1. Question
Every file from an upload, SharePoint or Google Drive is checked before it is added: is it signed by every party that needs to sign it? A file uploaded from a computer may carry no e-signature evidence at all. Does it pass, and may anyone override a wrong not signed?

## 2. Choice

```decision
id: dec.2026-11-12.only-signed-files-enter-with-no-override
question: How does a computer upload with no e-signature evidence pass the signature check, and who can override a wrong not signed?
options: [it passes on e-signature evidence or on signatures found for every party, a file with neither is not added, and no override is offered; a file with no e-signature evidence is added with a warning; a Legal Admin may add a refused file by hand]
chosen: it passes on e-signature evidence or on signatures found for every party, a file with neither is not added, and no override is offered
reason: Hitansh Chandra answered in chat on 2026-11-12: pm:request-2026-11-12-repository.md "It wont pass and wont get uploaded", pm:request-2026-11-12-repository.md "without e-signatures or signatures we wont allow the to sit in Repository", pm:request-2026-11-12-repository.md "and so no override option appears". The Repository holds only what was actually agreed: pm:request-2026-11-12-repository.md "Only fully signed documents may be stored."
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-12
answers: [q.legal-repository-import-device-signature-evidence, q.legal-repository-import-false-not-signed-override]
changes: [legal-repository-import.check.r.not-signed-by-all-is-not-added, legal-repository-import.check.r.no-one-overrides-a-refusal, legal-repository-import.c.signed-by-all, legal-repository-import.check.t.not-signed]
may_change_if: Legal finds signed documents refused often enough to need a way in
```

## 3. Why
Hitansh Chandra decided this for the PM team in chat on 2026-11-12, in the request's own answer sections (pm:request-2026-11-12-repository.md). One-way: law and permissions. Either e-signature evidence or a filled signature block for each party that must sign lets a file through. Without either it is refused, and no control offers to add it anyway. The person sees why in the upload progress.
