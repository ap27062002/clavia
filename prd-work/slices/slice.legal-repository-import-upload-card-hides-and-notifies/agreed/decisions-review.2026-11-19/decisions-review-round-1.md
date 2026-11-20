---
slice: slice.legal-repository-import-upload-card-hides-and-notifies
kind: decision-review
round: 1
reviewer: decision-reviewer (fresh agent; wrote no decision and no question of this slice)
judged: 1bcc1ef059f434eb8cdccd942d6f6d9022defa9676fc286731a11493779fab57
---

# Decision review, round 1: slice.legal-repository-import-upload-card-hides-and-notifies

| measure | count |
|---|---|
| outcomes checked | 4 |
| reference quotes opened | 15 |
| two-way doors re-tested | 3 |
| pre-mortems written | 4 |

Quotes opened (each found at its place and read with the lines around it): pm:request-2026-11-18-repository-upload-together-and-notice.md "the card stays hidden until the batch ends" and "Yes, I prefer this."; pm:request-2026-11-15-repository-upload-corner.md "Upload is off until the current one finishes."; pm:request-2026-11-12-repository.md "Nothing, we just show in eveidence, that x,y,z files were not uploaeded veciase not signed etc"; pm:request-2026-11-13-repository-failed-files.md "Only 'Could not be read'"; fe:clavia/repository/RepositoryListScreen.tsx "'Wait until your upload finishes, or cancel it.'", "disabled={!ready}", "Repository</h1>"; fe:data/repositoryImport.ts "export const SECONDS_PER_FILE = 15", "export const SEND_PART = 1"; fe:clavia/repository/RepositoryUploads.tsx "if (!answer.busyBatch) return { ...b, error: answer.error }", "a failed read stops nothing: the card says why"; fe:clavia/repository/UploadCornerCard.tsx "const errors = [b.error, b.readError]"; be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "else their newest card not yet closed"; book rule legal-repository-document.r.the-keys-the-request-does-not-give ("focus goes back to the control that opened it"). Every quote says what its step says. The busyBatch switch is to "another upload of this person's", so no other person's upload shows.

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| dec.2026-11-19.upload-off-while-the-card-is-hidden | no, only a tooltip's words change; nothing is saved | no, a running batch at release only sees new words on the same off Upload | no, nothing is removed | no, the notice it names is the in-app notice; nothing leaves the app | no, nothing is charged | no, the words name no file and no person | no, Upload is off for the same uploader for the same time |
| dec.2026-11-19.an-error-while-the-card-is-hidden | no, hidden state and errors are page state | no, the × is not built, so no card is hidden at release | no, a refused part's files still show as not added | no, the card is in the uploader's own page | no, nothing is charged | no, the busyBatch switch is to the same person's own upload; the reason is their own | no, the same uploader sees the same card |
| dec.2026-11-19.focus-after-the-card-hides | no, focus is page state | no, focus moves only at the moment of the × | no, nothing is removed | no, nothing leaves the app | no, nothing is charged | no, no data is shown or moved | no, no right changes |

Compared after: every maker door test is `no`, the same as mine. No wrong-door.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | dec.2026-11-19.an-error-while-the-card-is-hidden | missing-option | hard-parts.md hp.hidden-card-hides-read-errors: "reads that keep failing mean the batch never ends in the page, so no card and no notice ever come". The pick makes every failed read silent with no limit, and its only guard is a proof of one failed read that then recovers. An option such as "after N failed reads in a row (or a set time), the hidden card comes back with the read error" is not offered, and reads that never recover (server down, sign-in expired) leave no card, no notice and Upload off with a tooltip that says the upload "is still running". Add the option, say what happens when reads keep failing, and put it in step 10. | yes | open |
| rv1.02 | dec.2026-11-19.an-error-while-the-card-is-hidden | unclear | reference "silent" vs legal-repository-import.r.hiding-the-card (decided, dec.2026-11-18.upload-card-hides-and-notifies), sourced from pm:request-2026-11-18-repository-upload-together-and-notice.md "the card stays hidden until the batch ends." The PM words are unconditional; the pick adds a case where the card comes back before the batch ends, inside a PM-decided rule's text. The maker read the page and wrote may_change_if for this reading, so it is a fair reading, but the decided rule now carries an agent clause the PM never saw. Suggest the main session shows this clause to the PM at the next card session. | no | open |
| rv1.03 | q.legal-repository-import-where-a-not-added-line-is-held | unclear | prd/part-6-vault/legal-repository-import/00-about.md has this question as "door: two-way", "who: [engineering]", default_if_no_answer = the recommended option; questions.md writes it as one-way, who [product, engineering], default "wait". Its stored-data and people-part-way "yes" compare the code today with the decided legal-repository-import.r.a-file-not-added-keeps-nothing ("keep nothing of it on the server, neither the file nor a log row"), not the two options with each other: both options keep nothing on the server. Asking a person is the safe side, so not blocking; but the book page and questions.md must agree when written back, and the code keeping not-added lines on the server (be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "else their newest card not yet closed") reads as a code error against a decided rule, which legal-repository-import.check.k.end-after-a-reload rests on. | no | open |

## Pre-mortems
- It is 3 months later and dec.2026-11-19.upload-off-while-the-card-is-hidden failed. The likely reason: the off Upload is a native disabled button, so some browsers show no tooltip and a keyboard user never reaches it. Guard: step 9 sends S5 a wrapper or aria-disabled, and step 10 hovers it. yes (the screen-reader part is not in the proof, but the pick lands).
- It is 3 months later and dec.2026-11-19.an-error-while-the-card-is-hidden failed. The likely reason: status reads kept failing (sign-in expired) and the uploader sat for an hour with no card, no notice and Upload off saying an upload "is still running". Guard: only a proof of one failed read that recovers. no (rv1.01).
- It is 3 months later and dec.2026-11-19.focus-after-the-card-hides failed. The likely reason: the h1 has no tabindex -1, so focus falls to the body and the screen reader says nothing. Guard: step 9 sends tabindex -1 to S5 and step 10 checks the focused element. yes.
- It is 3 months later and q.legal-repository-import-where-a-not-added-line-is-held failed. The likely reason: nobody answered it, the default "wait" kept the code storing not-added lines on the server against legal-repository-import.r.a-file-not-added-keeps-nothing, while the book page (two-way, default = recommended) says the browser holds them. Guard: questions.md names the code's way and the GDPR storage limits, but the book page and the slice disagree on door and default. partly (rv1.03, not blocking).
