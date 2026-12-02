---
id: hard-parts.slice.canvas-open-template
kind: hard-parts
slice: slice.canvas-open-template
change: chg.2026-11-30.canvas-open-template
status: draft
---

# Hard parts: slice.canvas-open-template

Written after the build, by reading the book pages and the code; the finder agents were not run for this slice, so section 1 counts no finder files.

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the action pages named in cases.md section 2 | not written: read by hand after the build | 0 |
| code | the files in today.md section 3 | not written: read by hand after the build | 0 |
| reference | none: Legal Brain copies no product | not written | 0 |
| findings | prd-work/findings/part-3-templates.md | not written | 0 |
| scale | one template per call; no list read | not written | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.published-only-view | The published version for a person who may not see the draft | the shared PageShell has no published-only view; fixing it changes the template page too | code | fe:clavia/templates/page/PageShell.tsx "shown: viewing ? { blocks: viewing.blocks, fields: viewing.fields, name: viewing.details.name, placeholderStyle: viewing.details.placeholderStyle } : t," | o.01; proof: proof.tp-a-card-pressed-after-the-share-is-taken-away-opens-on-the-published-version | kept |
| hp.nothing-on-the-wire | Sees nothing of it, on the wire | with the whole store in the browser, the name and wording are already sent | code | fe:clavia/templates/chat/EditWithChatPanel.tsx "const hidden = !gone && !maySee(t, viewer.person)" | o.01; proof: proof.tp-a-card-for-a-draft-the-person-may-no-longer-see-shows-nothing-of-it (run part) | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| two at once | second card replaces: t.09 |
| half-done step | n/a |
| linked thing gone | deleted: t.08 |
| people part way | n/a |
| history and privacy | hp.nothing-on-the-wire |
