---
slice: slice.legal-document-edit-in-place-live-sync
kind: decisions-review
status: draft
---

# Decisions review

| item | door | decided by | where |
|---|---|---|---|
| live sync of saved changes within seconds, plus names on paragraphs; no live cursors | two-way (product) | Apoorva Ankit (PM), Atlas LB-507 2026-11-06 | pm:answers.md "Recommended: this plus names on paragraphs." |
| a paragraph both sides changed is offered as a clash | two-way | Apoorva Ankit, 2026-11-05 | q.legal-document-edit-in-place-while-in-word |
| the wording "Changed in Word by <name>", Use Word's / Keep this | two-way (screen text) | Naman Kumar's spec on LB-507; open to the PM (q.01) | Atlas comment e_6aed8354fca19c09b497efcc |
| 5 s rounds, 15 s presence lifetime, back-off to 1 min | two-way (developers') | Naman Kumar's spec; back-off by the developer | backend/docs/automations/legal-document-presence.md |
| hide the reader's own name; hide unknown people | two-way | developer, reported to the lead | this slice |
| undo starts again after a remote change | two-way | developer, reported to the lead | hard-parts.md 7 |
| who sees names (legal only) | one-way (privacy) | already enforced server side by Presence (Legal role) and asked by Naman "Legal only" | legal-document-presence.md |
| stored data shape | none changed by the app | — | `editorFile.clashes` is the backend's (#406) |
| making the Word Clash and Presence data sources | platform change | out of this PR (lead) | bindings stay null |
