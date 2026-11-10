---
slice: slice.legal-document-doc-playbook-ask
kind: notes
---

# Notes from the today reader

For decide-cases and the build:
- The review automation the Word pane calls (`LB | review.analyse_document`, 6ae6c2536c50a7193c1c20dc) is not in `backend/`. Its call takes no request, document id or version (t.08, t.09), so the decided rule legal-document.run-playbook.r.where-a-run-is-kept needs a new version of it, and its owner must be found (o.02).
- A run's contract that fills `legalRequestId` or `request` would make the request's delete refuse (h.02, o.05).
- Neither the Doc API automation nor the refine automation reads a role (t.16, t.25); the server refusals the decided rules ask for must come from gated calls, as Propose Edit does (t.17).
- On the request page no word.js bundle runs, so clavia_agent has no document tools there yet (h.03, o.04).
