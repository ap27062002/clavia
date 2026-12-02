---
id: hard-parts.slice.legal-template-field-delete-edge
kind: hard-parts
slice: slice.legal-template-field-delete-edge
change: chg.2026-11-29.legal-template-field-delete-edge
status: draft
---

# Hard parts: slice.legal-template-field-delete-edge

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | part-3-templates/legal-template-field/delete.md and legal-template/00-about.md | not saved: read inline after the build | 2 |
| code | clavia/templates/api/editor.ts and the screens | not saved: read inline after the build | 2 |
| reference | none: Legal Brain copies no product | n/a | 0 |
| findings | prd-work/findings/ (part-3-templates) | n/a | 0 |
| scale | limits in the code (MAX_NAME 120, UNDO_FOR_MS, SAVE_AFTER_MS) | n/a | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.undo-after-more-typing | Undo within 10 seconds while the same paragraph may have been typed in since. | undoFieldChange() puts a paragraph back only when its text is still the delete's result, and puts a field back only when no field of that name came back. | book.1; code.1 | see today.md section 4 | proof: proof.tp-deleting-a-field-turns-its-placeholders-into-words-with-no-dialog-and-undo-brings-it-back | kept |
| hp.in-memory-only | The delete and its Undo are one zustand write; a real backend must make the field list and every paragraph change in one save. | Owed: the real automation; legal-template-field.delete.k.part-done says one row, one save. | book.2; code.2 | see today.md section 4 | out of slice: real backend automation (owed) | kept |
| hp.in-memory-backend | Every write is a browser-only zustand write; nothing survives a reload and the server check is simulated by allow(). | The real automation must do the same checks and one-save writes; until then no proof can be agreed as proven. | book.3; code.3 | fe:clavia/templates/api/editor.ts "export async function" | out of slice: real backend automation (owed) | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| two people at once | does not apply: one save of one row; the later write stays |
| a step that fails half way | hp.in-memory-backend |
| people part way through | does not apply: no wait state |
| scale and limits | does not apply: one template's fields and paragraphs, read whole |
