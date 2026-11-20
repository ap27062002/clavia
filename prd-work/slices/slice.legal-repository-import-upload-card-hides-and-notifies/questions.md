---
slice: slice.legal-repository-import-upload-card-hides-and-notifies
kind: questions
made_by: make-decisions
date: 2026-11-19
skill_version: git:746d10f06 files:882d9a07
---

# Questions for the person: slice.legal-repository-import-upload-card-hides-and-notifies

One question, one-way. S2 asked no one-way question; this one is the book's open question q.legal-repository-import-where-a-not-added-line-is-held, which hp.notice-rests-on-an-open-question points at. It does not hold this slice's ×, notice or Upload details layout, and it blocks no rule this slice changes. It decides whether the finished card and its failed files can come back after a reload (legal-repository-import.check.k.end-after-a-reload rests on the code's way). While nobody answers, nothing runs on a default: the code keeps doing what it does today.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-repository-import-where-a-not-added-line-is-held | legal-repository-import.r.where-a-not-added-line-is-held | the card holds the file name and reason in the page's memory, and for an unreadable file also the file (a device upload) or its place in SharePoint or Google Drive, until the card is closed or the page is left, with nothing on the server | wait |

## q.legal-repository-import-where-a-not-added-line-is-held

```question
id: q.legal-repository-import-where-a-not-added-line-is-held
slice: slice.legal-repository-import-upload-card-hides-and-notifies
cases: [hp.notice-rests-on-an-open-question]
ask: Nothing is kept on the server of a file not added (dec.2026-11-12.a-file-not-added-keeps-nothing), but its line shows in the progress card, and a file Not added as unreadable can be retried from it. How does the browser hold the line and a retryable file?
options: [the card holds the file name and reason in the page's memory, and for an unreadable file also the file (a device upload) or its place in SharePoint or Google Drive, until the card is closed or the page is left, with nothing on the server; the card holds only the file name and reason in the page's memory, and an unreadable file must be chosen or picked again to retry, with nothing on the server]
recommended: the card holds the file name and reason in the page's memory, and for an unreadable file also the file (a device upload) or its place in SharePoint or Google Drive, until the card is closed or the page is left, with nothing on the server
default_if_no_answer: wait
reference: pm:request-2026-11-12-repository.md "Nothing, we just show in eveidence, that x,y,z files were not uploaeded veciase not signed etc"
reference_option: the card holds the file name and reason in the page's memory, and for an unreadable file also the file (a device upload) or its place in SharePoint or Google Drive, until the card is closed or the page is left, with nothing on the server
door: one-way
door_tests:
- stored data: yes, the code today keeps each not-added line on the server until the card is closed (the Timer sweeps one unread for a day), and both options keep nothing there, so the build stops storing them
- people part way: yes, an uploader with a finished card not yet closed at release loses its failed lines on the next reload under either option, where today the card comes back with them
- deletes data: no, no stored row is erased by the pick itself; lines already stored end at the card's Close or the Timer's day sweep as today
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, what is kept of a refused legal document, its name, its reason and the file itself, and where, is the rest of the privacy call the person made in dec.2026-11-12.a-file-not-added-keeps-nothing
- permissions: no, the same uploader sees the same lines
blocks: [legal-repository-import.r.where-a-not-added-line-is-held]
who: [product, engineering]
batch: 1
status: open
answer: none
```

### 1. Restate the case
Trigger: Priya's upload ends with "Draft NDA.docx — Not added, Not signed by all parties" and "Scan 0412.pdf — Not added, Could not be read". Actor: Priya, the uploader. Result: where her browser (and the server) hold those 2 lines and the unreadable file, and whether they come back after a reload. Hard part: hp.notice-rests-on-an-open-question. In this slice, the waiting finished card that a closed notice leaves, and its retry, live where those lines live.

### 2. Who is hurt, and how many
Every uploader with at least 1 failed file who reloads, or closes the notice and comes back later: 1 person per batch. Batches with a failed file: unknown: count on the tenant.

### 3. What the reference product does
The PM: pm:request-2026-11-12-repository.md "Nothing, we just show in eveidence, that x,y,z files were not uploaeded veciase not signed etc", and pm:request-2026-11-13-repository-failed-files.md "Only 'Could not be read'" for which files may be retried. The PM keeps nothing of a refused file on the server and retries only unreadable files; the first option keeps the file in the page so that retry works without choosing it again.

### 4. What our code does today
The book rule legal-repository-import.r.where-a-not-added-line-is-held is unknown. The code keeps the batch's lines on the server: after a reload the status read returns an ended batch whose card is not closed (be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "else their newest card not yet closed"), and the Legal Repository Timer sweeps a not-added line unread for a day (today.md h.01). This slice's row legal-repository-import.check.k.end-after-a-reload rests on that.

### 5. Options
- Page memory, with the unreadable file kept for retry, nothing on the server: the book's recommended way; after a reload the failed lines are gone.
- Page memory, name and reason only, nothing on the server: retry needs the file chosen again.
- Keep today (lines on the server until Close): not offered by the book question, and against dec.2026-11-12.a-file-not-added-keeps-nothing; named here so the person sees what the code does.

### 6. Cost to people part way through
Under either book option, an uploader whose finished card is not yet closed at release loses its failed lines on the next reload, and a closed notice no longer leaves a finished card that survives a reload. Under today's way, nothing changes for them.

### 7. Data shape and undo
Both book options stop storing not-added lines on the server; lines stored before release end at Close or the day sweep. Going back means storing them again; lines dropped meanwhile cannot come back. One-way.

### 8. Law and privacy
GDPR Art. 5(1)(c) data minimisation and 5(1)(e) storage limitation: a refused legal document's name may name a person or a deal, so keeping less, for less time, is the privacy side; dec.2026-11-12.a-file-not-added-keeps-nothing was the person's privacy call.

### 9. Pick and why
Recommended: the first option, the book's own recommendation, which follows the PM's "Nothing" and keeps retry working within the page. Pre-mortem: it is 3 months later and uploaders lose their failed lines on every reload during a long batch and cannot retry. Guard: the card and Upload details say failed files are listed only until the page is left; and this slice's reload row and its proof are rewritten to match.

### 10. Proof that it works
Given Priya's upload of 3 files ended with 1 file Not added as unreadable, and her finished card is not closed
When she reloads the Repository list
Then the server returns no line for that file, and the finished card does not come back with it
