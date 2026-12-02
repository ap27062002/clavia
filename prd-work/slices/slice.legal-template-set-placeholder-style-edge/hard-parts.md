---
id: hard-parts.slice.legal-template-set-placeholder-style-edge
kind: hard-parts
slice: slice.legal-template-set-placeholder-style-edge
change: chg.2026-11-29.legal-template-set-placeholder-style-edge
status: draft
---

# Hard parts: slice.legal-template-set-placeholder-style-edge

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | part-3-templates/legal-template/set-placeholder-style.md and legal-template/00-about.md | not saved: read inline after the build | 1 |
| code | clavia/templates/api/editor.ts and the screens | not saved: read inline after the build | 1 |
| reference | none: Legal Brain copies no product | n/a | 0 |
| findings | prd-work/findings/ (part-3-templates) | n/a | 0 |
| scale | limits in the code (MAX_NAME 120, UNDO_FOR_MS, SAVE_AFTER_MS) | n/a | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.word-sync | The style must reach an open Word file at once; there is no Word session or SharePoint sync in this build. | Not built: the download builds the .docx from the stored style (area E); live sync is owed with the Word integration. | book.1; code.1 | see today.md section 4 | out of slice: real Word sync (owed); proof: proof.tp-in-word-mode-a-rename-or-style-asked-of-clavia-reaches-an-open-word-file-at-once | kept |
| hp.in-memory-backend | Every write is a browser-only zustand write; nothing survives a reload and the server check is simulated by allow(). | The real automation must do the same checks and one-save writes; until then no proof can be agreed as proven. | book.2; code.2 | fe:clavia/templates/api/editor.ts "export async function" | out of slice: real backend automation (owed) | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| two people at once | does not apply: one save of one row; the later write stays |
| a step that fails half way | hp.in-memory-backend |
| people part way through | hp.word-sync |
| scale and limits | does not apply: one template's fields and paragraphs, read whole |
