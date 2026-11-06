---
nebula: 3
slug: "legal-document-presence"
name: "Legal Document | Presence"
summary: "Who is editing which paragraph of a request document (LB-507, names on paragraphs), on the platform's presence store /api/collaborators (Redis, 15 seconds per session). Legal only."
entities: [{"kind":"automation","name":"Legal Document | Presence"},{"kind":"object","name":"legal_document"}]
planIds: []
updatedAt: "2026-11-06T12:00:00.000Z"
---
Automation id `6aed86143cbd706b6910fa8f`, saved version 0, deployed as version 1 on orbit UAT (2026-11-06, LB-507). Not linked
to the Legal Brain solution yet. Export: `backend/entities/WORKFLOW_DEFINITION/6aed86143cbd706b6910fa8f_0.json`.

Apoorva Ankit, LB-507 (6 Nov): "Recommended: this plus names on paragraphs."

## Contract

- In: `documentId`, `tab` (this browser tab's own id, the same on every call from it), `op` `here` (default) or
  `leave`, `blockId` (the paragraph the cursor is in; empty for the document with no paragraph), `prevBlockId` (the one
  this tab reported last, when it moved).
- Out: `ok`, `error`, `others` `[{userId, blockId}]`: everyone else in the document, one entry per person per paragraph.
  Names come from the app's own people list (`usePeople`).

## What it does

1. Reads the document; the caller must hold a Legal role. `tab` and the paragraph ids may hold only letters, digits,
   `-`, `_` (and `.` in a paragraph id), as the platform keys a session `<userId>/<sessionId>`.
2. Makes a session as the caller (`auth_by_unifyapps_create_user_session`) and calls the platform's own presence API
   (`/api/collaborators`) with resource `legal-doc/<documentId>` and session `<tab>~<blockId>`:
   `disconnect` the paragraph it left (or, on leave, this one), `connect` this one (op here), then `active-users`.
3. Answers the others, leaving out this tab. A session lives 15 seconds, so the app calls op here about every 5 seconds;
   a closed tab drops off by itself.

The platform also pushes the list on MQTT (`<customerId>/live_collaborators/<key>`), but MQTT is silent in the app's
preview address, so the app polls this.

## Proof (orbit, 2026-11-06)

Two tabs on one document: B saw A's paragraph; A moving with `prevBlockId` dropped its old paragraph at once; A's leave
left B alone; a tab that stopped calling was gone 22 seconds later; a tab id with `/` was refused; a caller without a
Legal role was refused at its step ("Only the legal team edits this document.").
