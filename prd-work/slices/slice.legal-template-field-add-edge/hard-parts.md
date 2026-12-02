---
id: hard-parts.slice.legal-template-field-add-edge
kind: hard-parts
slice: slice.legal-template-field-add-edge
change: chg.2026-11-29.legal-template-field-add-edge
status: draft
---

# Hard parts: slice.legal-template-field-add-edge

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | part-3-templates/legal-template-field/add.md and legal-template/00-about.md | not saved: read inline after the build | 2 |
| code | clavia/templates/api/editor.ts and the screens | not saved: read inline after the build | 2 |
| reference | none: Legal Brain copies no product | n/a | 0 |
| findings | prd-work/findings/ (part-3-templates) | n/a | 0 |
| scale | limits in the code (MAX_NAME 120, UNDO_FOR_MS, SAVE_AFTER_MS) | n/a | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.bracket-parse | Five bracket styles typed live in a contenteditable paragraph, with `{{` waiting for its second brace and Escape keeping the typed words. | closedBracket() reads the text before the caret against five patterns; a dismissed bracket is remembered by node and offset. | book.1; code.1 | see today.md section 4 | legal-template-field.add.r.escape-keeps-what-was-typed; proof: proof.tp-the-field-list-opens-on-a-bracket-tab-places-create-makes-escape-keeps-with-keys-only | kept |
| hp.one-field-per-name-race | Two people closing the same new name at once must make one field; the in-memory store has one writer, so the race is never real here. | addField() looks the name up before making a key, so a second add of the name places the first field; the real backend must do the same lookup inside its write. | book.2; code.2 | see today.md section 4 | legal-template-field.add.r.empty-brackets-and-two-at-once; proof: proof.tp-one-name-typed-by-two-people-at-once-makes-one-field | kept |
| hp.in-memory-backend | Every write is a browser-only zustand write; nothing survives a reload and the server check is simulated by allow(). | The real automation must do the same checks and one-save writes; until then no proof can be agreed as proven. | book.3; code.3 | fe:clavia/templates/api/editor.ts "export async function" | out of slice: real backend automation (owed) | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| two people at once | hp.one-field-per-name-race |
| a step that fails half way | hp.in-memory-backend |
| people part way through | does not apply: no wait state |
| scale and limits | does not apply: one template's fields and paragraphs, read whole |
