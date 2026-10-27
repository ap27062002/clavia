---
nebula: 3
mode: "sonic"
format: "spec"
title: "Clavia Legal App (React rewrite, 5 areas)"
touches: [{"kind":"code-app","name":"Clavia Legal App"}]
askBeforeDeploy: true
releaseYes: [{"action":"publish","kind":"code-app","name":"Clavia Legal App"}]
acceptedAt: "2026-10-21T00:47:39.141Z"
acceptedBy: {"clientId":"b221edc4-d668-4617-8c1a-bfe30fc0ccc8"}
planIds: ["e_6ad80bac14919005cd488e23"]
latestPlanId: "e_6ad80bac14919005cd488e23"
planId: "e_6ad80bac14919005cd488e23"
---
# Clavia Legal App (React rewrite, 5 areas)

## Requested outcome
A new Code Builder app in the "Legal Brain" solution that reproduces, in idiomatic React, the Playbooks, Templates, Requests, Review and Settings areas of the Clavia legal product (currently a plain HTML/CSS/JS app at /Users/saumyapandey/Downloads/clavia). A legal team member opens the app, works a playbook, template, request or contract review exactly as they do in Clavia today, and the shared shell (rail nav, design tokens, branding) matches Clavia's look.

## Touches
- code-app · Clavia Legal App · new

## Contract
- code-app · create · Clavia Legal App: scaffold the app shell — left rail nav (Playbooks, Templates, Requests, Review, Settings), design tokens (Geist + Spectral fonts, rail `#0D1F16`, sand `#E3D8C2`, gold `#847347`, single light theme) and the Clavia quill mark, ported from src/index.html, src/styles.css, src/quill.js, src/quill.css, src/mark.js.
- code-app · update · Clavia Legal App: Settings screens — Workspace (General, Members), Intake (Channels, Request details, Routing rules), Connections (Connectors), each a page with its own sidebar nav; a connector is its own page (why to connect, what it can see, how it is connected), not a dialog. Ported from src/settings.js, src/settings-data.js, src/settings-intake.js, src/settings-members.js, src/settings.css.
- code-app · update · Clavia Legal App: Templates screens — the template list (shared table pattern: tabs, search, sortable columns, row menu); a template's own page in two modes, Keep (edit wording and blanks in place, manage fields) and Use (read-only, fills fields from a typed sentence or a picked file, Create Draft makes a doc artifact). Ported from the Templates parts of src/modules.js, src/modules-data.js, src/modules-work.js, src/modules.css.
- code-app · update · Clavia Legal App: Requests screens — the request list (Request #, Type, Requester, Status, Due; status changed in place), New Request as a triage chat page, and a request detail page (the ask, files, first pass, activity with replies, facts panel). Ported from the Requests parts of src/modules.js, src/modules-work.js, src/modules-data.js and src/intake-ai.js, src/intake-compare.js, src/intake-demo.js, src/intake-docs.js, src/intake-inbox.js, src/intake-portal.js, src/intake-rules.js.
- code-app · update · Clavia Legal App: Playbooks screens — the playbook list (Name, Status, Owner, Last updated, sortable, status tabs, search, row menu with View/Edit/Share/Duplicate/Delete+Undo); New Playbook (Build with AI, Choose from template, Build manually); the playbook page itself (clause index with drag-to-reorder, sections, the clause sheet with Starting Position/Not acceptable/Fallback cards, inline editing, search with match highlighting, versions). Ported from src/playbooks.js, src/playbook-view.js, src/playbooks-data.js, src/playbook-demo.js, src/playbooks.css, reusing the artifact chrome (title, versions, Edit with Chat, Publish) ported from the parts of src/artifacts.js and src/artifacts.css that a playbook artifact needs.
- code-app · update · Clavia Legal App: Review screens — the contract review workspace: the contract on the left with tracked changes, the playbook's reading on the right (three-position bar, clauses worst first, reasoning with citations, redline Apply as tracked/clean/with comment, margin notes), bottom tabs Playbook and Ask (the Ask tab answers "flag the issues" and "redraft" with a suggestion card per clause). Ported from src/review.js, src/review.css, src/reviews-data.js, src/reviews-extra.js, src/review-plus-data.js.

## Business rules
- Keep the three position labels (Starting Position, Not acceptable, Fallback) and the status vocabulary (Live, Draft, Archived; Open, Unassigned, Assigned to Me) exactly as Clavia uses them.
- Playbook clause ordering, section grouping and version history behave the same as in Clavia: a chat edit or a drag reorder makes a new version; Publish sets the version reviews use.
- Templates and Requests share one table builder (the mxTable pattern: tabs with counts, search, sortable columns, row menu) so the five areas stay visually consistent.
- No live model or backend: scripted answers (nearest-match playbook picks, triage, "flag the issues") are reproduced as data-driven behavior, not calls to a real AI service.

## Ready when
- The legal team can open Playbooks, Templates, Requests, Review and Settings from the rail and each works end to end as described above.
- publish Clavia Legal App

## Assumptions
- Check this: Chat, Trace, Artifacts (beyond the slice a playbook needs), Meetings, Vault, Skills, Agents, Do list and Routines are out of scope for this app, per the person's explicit scope choice. Build with AI entry points inside Playbooks/Templates/Requests are reproduced as their scripted UI only (no real composer/model routing).
- Check this: app name "Clavia Legal App" is a default; the person did not give one.
- Check this: no object, automation or AI agent is created — this app holds its own in-memory/local demo data, same as Clavia does today (localStorage), since nothing in the request asks for real persistence or a backend.
