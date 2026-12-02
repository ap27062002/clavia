---
id: hard-parts.slice.legal-template-version-publish-edge
kind: hard-parts
slice: slice.legal-template-version-publish-edge
change: chg.2026-11-30.legal-template-version-publish-edge
status: draft
---

# Hard parts: slice.legal-template-version-publish-edge

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | part-3-templates/legal-template-version/publish.md | n/a: read in place, written after the build | 9 |
| code | fe:clavia/templates/api/publish.ts and the slice's screens | n/a: read in place | 8 |
| reference | none: Legal Brain copies no product | n/a | 0 |
| findings | prd-work/findings/part-3-templates | n/a | 0 |
| scale | none: one template, a handful of versions | n/a | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.one-step-publish | The name check, the version row, the status and the Activity line must land as one step. | In memory `allOrNothing` restores the store; the real backend needs one transaction or a lock, or two same-name publishes both land. | book.1; code.1 | see legal-template-version.publish.r.the-version-and-the-status-land-together | legal-template-version.publish.r.the-version-and-the-status-land-together; legal-template-version.publish.r.two-same-name-publishes-at-once; proof: a failed write leaves no version and the old status | kept |
| hp.lost-answer | A lost answer must look again before saying nothing was made, or the person presses twice. | The page re-reads for 30 s; the second press finds nothing changed and makes none. | book.2; code.2 | see legal-template-version.publish.r.a-lost-answer-looks-again | legal-template-version.publish.r.a-lost-answer-looks-again; proof: the write lands 4 s later and the page says published | kept |
| hp.word-session-blocks-publish | Changes still in Word are not in the draft, so Publish is stopped while a session is open. | The Word session is simulated (`editorFile.openedBy`); a real SharePoint session state is owed. | book.3; code.3 | see legal-template-version.publish.r.word-changes-not-yet-back-stay-in-the-draft | legal-template-version.publish.r.word-changes-not-yet-back-stay-in-the-draft; proof: publish is stopped while someone is in Word | kept |
| hp.in-memory-only | Everything is in the browser's store; the backend automation is owed. | Rules about two people at once, lost answers and failed writes are only simulated. | code.4 | see legal-template-version.publish.r.changes-by-hand-after-a-clavia-version | out of slice: the backend task in tasks.md | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| two at once | does not apply: covered by the in-memory one-step write |
| half-done step | hp.in-memory-only |
| people part way | hp.word-session-blocks-publish |
| scale | does not apply: one template at a time |
