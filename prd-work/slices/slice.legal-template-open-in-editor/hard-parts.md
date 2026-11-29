---
id: hard-parts.slice.legal-template-open-in-editor
kind: hard-parts
slice: slice.legal-template-open-in-editor
change: chg.2026-11-30.legal-template-open-in-editor
status: draft
---

# Hard parts: slice.legal-template-open-in-editor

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
| hp.word-session-faked | There is no Word session | every Word rule is tested on a simulated dialog; the real connector may give back a different shape than FromWord | code | fe:clavia/templates/page/word/types-word.ts "export interface FromWord {" | o.01; proof: proof.template-first-open-in-word-makes-the-one-folder-and-the-file on QA | kept |
| hp.folder-then-file | Folder made, file fails | two outside calls with no undo | book | fe:clavia/templates/api/word.ts "if (!settings().templateLibraryFolder) {" | q.legal-template-open-in-editor-folder-made-then-file-fails | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| two at once | joins the one file: covered |
| half-done step | hp.folder-then-file |
| linked thing gone | refused when deleted |
| people part way | joins the session |
| history and privacy | "opened in Word" once per session; the decision on a second press is in decisions-review.md |
