---
slice: slice.legal-repository-import-upload-card-hides-and-notifies
kind: decision-review
round: 2
reviewer: decision-reviewer round 2 (fresh agent; wrote no decision and no question of this slice, did not do round 1)
judged: c36664cb40a7839eac144921666c13ee3c20df1daf68ae98355d5488d33b42d6
skill_version: git:746d10f06 files:882d9a07
---

# Decision review, round 2: slice.legal-repository-import-upload-card-hides-and-notifies

| measure | count |
|---|---|
| outcomes checked | 4 |
| reference quotes opened | 16 |
| two-way doors re-tested | 3 |
| pre-mortems written | 4 |

Quotes opened again this round (each found at its place and read with the lines around it): pm:request-2026-11-18-repository-upload-together-and-notice.md "the card stays hidden until the batch ends" and "Yes, I prefer this."; pm:request-2026-11-15-repository-upload-corner.md "Upload is off until the current one finishes."; pm:request-2026-11-12-repository.md "Nothing, we just show in eveidence"; pm:request-2026-11-13-repository-failed-files.md "Only 'Could not be read'"; fe:clavia/repository/RepositoryListScreen.tsx "'Wait until your upload finishes, or cancel it.'", "disabled={!ready}", "Repository</h1>"; fe:data/repositoryImport.ts "export const SECONDS_PER_FILE = 15", "export const SEND_PART = 1", and "export const STATUS_POLL_MS = 3000" (the 3-second tick the changed pick counts on); fe:clavia/repository/RepositoryUploads.tsx "if (!answer.busyBatch) return { ...b, error: answer.error }", "a failed read stops nothing: the card says why"; fe:clavia/repository/UploadCornerCard.tsx "const errors = [b.error, b.readError]"; be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "else their newest card not yet closed"; book rule legal-repository-document.r.the-keys-the-request-does-not-give. Every quote says what its step says. Silent claims re-checked: the 18 Nov and 17 Nov briefs and answers.md say nothing of an error, a read failure or focus while the card is hidden; silent holds.

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| dec.2026-11-19.upload-off-while-the-card-is-hidden | no, only the words of the off Upload's tooltip change; nothing is saved | no, an uploader whose batch runs at release only reads new words on the same off Upload | no, nothing is removed | no, the notice it names is the in-app notice; nothing leaves the app | no, nothing is charged | no, the words name no file and no person | no, Upload is off for the same uploader for the same time |
| dec.2026-11-19.an-error-while-the-card-is-hidden | no, the hidden state, the error and the run of failed reads are page state | no, the × is not built, so no card is hidden at release; no batch or file changes | no, nothing is removed; a refused part's files still show as not added | no, the card shows in the uploader's own page | no, nothing is charged | no, the reason shown is the uploader's own refusal or read error; the busyBatch switch is to the same person's own upload | no, the same uploader sees the same card |
| dec.2026-11-19.focus-after-the-card-hides | no, focus is page state | no, focus moves only at the moment of the × | no, nothing is removed | no, nothing leaves the app | no, nothing is charged | no, no data is shown or moved | no, no right changes |

Compared after: every maker door test is `no`, the same as mine. No wrong-door.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | dec.2026-11-19.an-error-while-the-card-is-hidden | missing-option | Round 1: reads that never recover left no card and no notice (hard-parts.md hp.hidden-card-hides-read-errors). Re-checked: the page now offers and chooses "until reads have failed for 1 minute in a row, when the card comes back with the read error"; the clause is in the rule_text of legal-repository-import.r.hiding-the-card, in cases.md's answer to q.legal-repository-import-an-error-while-the-card-is-hidden, and in step 10 ("Given a fresh hidden upload whose status reads all fail, When they have failed for 1 minute in a row, Then the card shows again with the read error"). Fixed. | yes | fixed |
| rv1.02 | dec.2026-11-19.an-error-while-the-card-is-hidden | unclear | legal-repository-import.r.hiding-the-card is decided from pm:request-2026-11-18-repository-upload-together-and-notice.md "the card stays hidden until the batch ends"; the pick now adds two agent clauses (a refused part, and 1 minute of failed reads) where the card comes back before the batch ends. may_change_if names the PM reading; still a fair reading, but the PM has seen neither clause. Suggest the main session shows both to the PM at the next card session. | no | open |
| rv1.03 | q.legal-repository-import-where-a-not-added-line-is-held | unclear | Unchanged since round 1: prd/part-6-vault/legal-repository-import/00-about.md holds this question as "door: two-way", "who: [engineering]" with default_if_no_answer = the recommended option; questions.md has it one-way, who [product, engineering], default "wait". Asking a person is the safe side, so not blocking; the book page and questions.md must agree at write-back. | no | open |
| rv2.01 | dec.2026-11-19.an-error-while-the-card-is-hidden | unclear | The pick counts "1 minute in a row" and its reason says "(20 reads)"; fe:clavia/repository/RepositoryUploads.tsx skips a tick while a read is still out ("polling.current.has(key)) return") and the status read has no time limit, so a read that hangs (a gateway that answers late) is neither a success nor a failure. Counted as 20 failed reads, a run of slow failures takes far longer than 1 minute; a read that never answers never counts. S5 should measure the time since the first failed read in a row and give the status read a time limit, and step 10 should name which. Not blocking: the rule's words ("1 minute in a row") are the testable ones. | no | open |

## Pre-mortems
- It is 3 months later and dec.2026-11-19.upload-off-while-the-card-is-hidden failed. The likely reason: the off Upload is a native disabled button, so some browsers show no tooltip and a keyboard user never reaches it. Guard: step 9 sends S5 a wrapper or aria-disabled, and step 10 hovers it. yes.
- It is 3 months later and dec.2026-11-19.an-error-while-the-card-is-hidden failed. The likely reason: the status read hung instead of failing, so the 1-minute count never started and the uploader again sat with no card and no notice. Guard: the 1-minute rule covers fast failures; a hung read is not named. partly (rv2.01, not blocking).
- It is 3 months later and dec.2026-11-19.focus-after-the-card-hides failed. The likely reason: the h1 has no tabindex -1, so focus falls to the body and the screen reader says nothing. Guard: step 9 sends tabindex -1 to S5 and step 10 checks the focused element. yes.
- It is 3 months later and q.legal-repository-import-where-a-not-added-line-is-held failed. The likely reason: nobody answered it, "wait" kept the code storing not-added lines on the server against legal-repository-import.r.a-file-not-added-keeps-nothing, while the book page says two-way with the browser's way as default. Guard: questions.md names the code's way and the GDPR storage limits, but door and default disagree with the book page. partly (rv1.03, not blocking).
