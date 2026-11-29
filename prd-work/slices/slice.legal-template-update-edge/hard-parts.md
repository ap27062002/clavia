---
id: hard-parts.slice.legal-template-update-edge
kind: hard-parts
slice: slice.legal-template-update-edge
change: chg.2026-11-29.legal-template-update-edge
status: draft
---

# Hard parts: slice.legal-template-update-edge

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | part-3-templates/legal-template/update.md and legal-template/00-about.md | not saved: read inline after the build | 3 |
| code | clavia/templates/api/editor.ts and the screens | not saved: read inline after the build | 3 |
| reference | none: Legal Brain copies no product | n/a | 0 |
| findings | prd-work/findings/ (part-3-templates) | n/a | 0 |
| scale | limits in the code (MAX_NAME 120, UNDO_FOR_MS, SAVE_AFTER_MS) | n/a | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.paragraph-by-index | Two people saving one paragraph: the later save wins per paragraph. The build writes a paragraph by its index, so a paragraph inserted above by someone else between read and save would send the words to the wrong paragraph. | In memory there is one browser, so it never happens here. The real backend must address a paragraph by its block id, not its index. | book.1; code.1 | see today.md section 4 | legal-template.update.r.two-people-in-one-paragraph; proof: proof.tp-two-saves-of-one-paragraph-keep-the-last-and-the-other-paragraphs | kept |
| hp.save-and-marks-together | A save and its "text changed since" marks must land together or not at all. | One zustand setState writes both; the real backend must write the draft and the marks in one transaction. | book.2; code.2 | see today.md section 4 | legal-template.update.r.a-save-and-its-suggestion-marks-land-together; proof: proof.tp-a-save-that-fails-leaves-the-draft-and-suggestions-as-they-were | kept |
| hp.published-rename-listing | A Published template renamed to a free name must keep being listed and offered under its published name until the next Publish. | The rename is stored on the row; the list shows that draft name to people who may see the draft (see today.md d.01). | book.3; code.3 | see today.md section 4 | legal-template.update.r.renaming-a-published-template; proof: proof.tp-a-published-template-is-never-renamed-to-another-published-name | kept |
| hp.in-memory-backend | Every write is a browser-only zustand write; nothing survives a reload and the server check is simulated by allow(). | The real automation must do the same checks and one-save writes; until then no proof can be agreed as proven. | book.4; code.4 | fe:clavia/templates/api/editor.ts "export async function" | out of slice: real backend automation (owed) | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| two people at once | hp.paragraph-by-index |
| a step that fails half way | hp.in-memory-backend |
| people part way through | does not apply: no wait state |
| scale and limits | does not apply: one template's fields and paragraphs, read whole |
