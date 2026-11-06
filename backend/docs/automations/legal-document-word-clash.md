---
nebula: 3
slug: "legal-document-word-clash"
name: "Legal Document | Word Clash"
summary: "Settles a paragraph Word and the request page both changed (LB-507): keep word puts Word's words on it, keep page leaves the page's; the clash leaves editorFile.clashes. Legal only."
entities: [{"kind":"automation","name":"Legal Document | Word Clash"},{"kind":"object","name":"legal_document"}]
planIds: []
updatedAt: "2026-11-06T12:00:00.000Z"
---
Automation id `6aed7e12a3092015b2a682ee`, saved version 0, deployed as version 1 on orbit UAT (2026-11-06, LB-507). Not linked
to the Legal Brain solution yet. Export: `backend/entities/WORKFLOW_DEFINITION/6aed7e12a3092015b2a682ee_0.json`.

## Contract

- In: `documentId`, `blockId` (a clash's, from `editorFile.clashes`), `keep`: `word` | `page`.
- Out: `ok`, `error`, `revision` (after a write), `clashes` (those still waiting).

## What it does

1. Reads the document; the caller must hold a Legal role (as editing in place). Refuses an unknown `keep`, and a
   paragraph with no clash waiting ("That paragraph has no change from Word waiting.").
2. keep word: refuses a locked, signed or out-for-signature document; reads the paragraph's hash (`POST /read`) and
   writes Word's words onto it, or takes it out when Word took it out (`word: ""`), guarded by `ifRev` + `ifHash`
   through `Legal Document | Doc API`. A paragraph typed in a moment ago is refused ("Someone changed this paragraph a
   moment ago. Look at it again, then choose.") and the clash stays.
3. Writes `editorFile.clashes` without this one (unless the write did not land).

The paragraph's base entry is already Word's words (the merge kept it so), so keep word leaves the live doc and Word in
step, and keep page leaves the paragraph "changed by the page" until Word changes it again.

## Proof (orbit, 2026-11-06)

`keep: "maybe"` and an unknown paragraph were refused with their lines; keep word wrote Word's words (revision 6) and left
no clash; keep page left the page's words and no clash. See `legal-document-word-merge.md`.
