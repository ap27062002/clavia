---
id: hard-parts.slice.legal-template-download-edge
kind: hard-parts
slice: slice.legal-template-download-edge
change: chg.2026-11-30.legal-template-download-edge
status: draft
---

# Hard parts: slice.legal-template-download-edge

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
| hp.mode-and-connection | Word mode with SharePoint down counts as Clavia | two settings decide one button; a stale connection flag would hide both buttons | code | fe:clavia/templates/who.ts "export const isWordMode = (settings: TemplateStore['settings']) =>" | proof: proof.template-header-download-in-clavia-mode-gives-each-their-version | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| two at once | n/a |
| half-done step | n/a |
| linked thing gone | covered by slice.legal-template-download |
| people part way | n/a |
| history and privacy | n/a: accepted text only by rule |
