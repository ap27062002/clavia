---
slice: slice.legal-document-edit-in-place-live-sync
kind: questions
status: draft
---

# Questions

| id | for | ask | default today |
|---|---|---|---|
| q.01 | Apoorva Ankit (PM) | When Word deleted a paragraph the page had changed (`word: ''`), what should its line say? | "Changed in Word by <name>"; Use Word's takes the paragraph out |
| q.02 | Apoorva Ankit (PM) | When who else is in the document cannot be read, should the page say so? | no names, nothing said |
| q.03 | Apoorva Ankit (PM) | Do "Changed in Word by <name>", Use Word's and Keep this stand as the words (Naman Kumar's spec)? And "Changed in Word" when the name is not known? | as specified |
| q.04 | lead | Make the app data sources for Legal Document \| Word Clash and Legal Document \| Presence, and publish, so the two bindings in app/src/data/liveSync.ts can be set | bindings null: no Presence calls, clash buttons say not connected |
| q.05 | Naman Kumar (backend) | `backend/docs/automations/legal-document-word-merge.md` says `?sinceRev=` answers `changed: [ids]`, but the service answers whole blocks (`{id, type, text, hash, tabId, by}`, `text` being the markdown), measured on 2026-11-06. Please correct the doc, and say whether `removed` is ids or blocks. | the app reads both shapes for `changed` and `removed` |
