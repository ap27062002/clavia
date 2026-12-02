---
slice: slice.lb-1368-submit-stays-off-until-closed
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-1368-reader
made_at: 2026-11-28T19:00:00Z
status: draft
slice_kind: bug
skill_version: git:37cdd11a5 files:882d9a07
---

# Today: Submit Request stays Submitting… until the form has closed

## 1. The ask
Atlas LB-1368, filed from the automated QA run of 2026-11-28, severity Normal, Type Bug, Dev Category UI.
Found by the QA run's frame poll; the code path is read in RequestForm.tsx, 2026-11-28.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.request-form.submit.turns-back-on-before-close | rule-differs | screen.request-form.submit | the one-at-a-time gate opened again as the run ended, so for a moment before the dialog closed the button read Submit Request and could be pressed again (Atlas LB-1368, QA run 2026-11-28) |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.request-form.submit | screens/part-4-requests.md | changes | seed; the book says: Submit Request, with Uploading… while the chosen files go up and Submitting… while it runs | t.01, t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/intake/RequestForm.tsx | n/a | n/a | yes | the form, its submit and its busy state |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The button reads Submitting… and is off while the create and add calls run, and the gate stops a second press in the same frame. | screen.request-form.submit | fe:clavia/intake/RequestForm.tsx "const gate = useOneAtATime()" | yes |
| t.02 | The gate and the calls end before the dialog unmounts, so the button turns back to Submit Request, on, for a moment after a submit that landed. | screen.request-form.submit | fe:clavia/intake/RequestForm.tsx "{isPending ? 'Submitting…' : upload.isUploading ? 'Uploading…' : 'Submit Request'}" | no |
