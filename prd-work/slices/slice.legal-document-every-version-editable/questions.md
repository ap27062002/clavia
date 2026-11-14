---
slice: slice.legal-document-every-version-editable
kind: questions
made_by: make-decisions
date: 2026-11-11
---

# Questions for the person: slice.legal-document-every-version-editable

> **Overruled on 2026-11-14 (dec.2026-11-14.a-delete-goes-ahead-and-the-copies-wait-for-a-platform-purge).** Apoorva Ankit, relayed by Sujal Aggarwal, chose option A of the LB-561 question: a delete goes ahead while the platform cannot erase a version's copy; the document leaves the app, nobody can open its copies, and the copies stay inside the platform until it supports a doc delete, when they are purged. 9B's refusal (legal-document.delete.r.refused-until-every-copy-can-be-erased) and the request-level refusal (legal-request.delete.r.refused-while-a-copy-cannot-be-erased) are removed from the book; legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased and legal-request.delete.r.goes-ahead-while-a-copy-cannot-be-erased hold. Every row below that says a delete is refused while a copy cannot be erased is stale until this slice is planned again. The platform has no supported doc delete (`DELETE /api/doc` answers 405; f.2026-11-14-the-platform-has-no-doc-delete).

22 one-way questions, all answered by a person. Two were written after decision review round 3 (rv3.05, rv3.06): q.legal-document-restart-approval-ask-is-stored (where the closed-tab ask is kept) and q.legal-request-delete-refused-while-a-copy-cannot-be-erased (whether a request delete is refused like a document delete). One was written after the task review (tasks-review.md f.1): q.legal-document-add-who-is-still-submitting (how the server tells the asker's Add during the submit from a later Add). Sujal Aggarwal answered those three in chat on 2026-11-11, each the recommended option A (dec.2026-11-11.the-next-open-ask-is-a-mark-on-the-version, dec.2026-11-11.a-request-delete-is-refused-until-every-copy-can-be-erased, dec.2026-11-11.the-submit-run-adds-the-askers-papers). Apoorva Ankit answered batch 1, q.legal-document-run-playbook-one-contract-per-version and the signing part of q.legal-document-download-an-edited-older-version on Atlas LB-561 on 2026-11-11, and the new q.legal-document-delete-when-a-copy-cannot-be-erased in the same reply (batch 4). 10 were answered earlier (Apoorva Ankit on 2026-11-10, Sujal Aggarwal on 2026-11-11, batches 2 and 3), and q.legal-request-signing-where-and-what-may-be-sent, answered by Apoorva Ankit on 2026-11-03, is carried as answered in batch 4, overridden for this feature by his 8B.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-document-add-a-versions-editable-doc-cannot-be-made | legal-document.add.k.empty-file, legal-document.add.r.a-versions-editable-doc-cannot-be-made | answered by Apoorva Ankit, 2026-11-11 ("1A") | answered |
| 1 | q.legal-document-add-a-doc-left-when-the-version-write-fails | legal-document.add.k.doc-made-row-write-fails, legal-document.add~legal-document.l.request | answered by Apoorva Ankit, 2026-11-11 ("2A, but give user the message that it failed") | answered |
| 1 | q.legal-document-add-who-may | legal-document.add.k.any-caller-makes-a-doc, legal-document.add.k.who-may | answered by Apoorva Ankit, 2026-11-11 ("3B") | answered |
| 1 | q.legal-document-restart-approval-on-tab-close | legal-document.edit-in-place.r.restart-approval-after-a-closed-tab, legal-document.edit-in-place.k.approval-clear-on-every-save-path | answered by Apoorva Ankit, 2026-11-11 ("4A") | answered |
| 1 | q.legal-document-word-edit-line-per-version | legal-document.edit-in-place.k.word-edit-line-per-version | answered by Apoorva Ankit, 2026-11-11 ("5A") | answered |
| 1 | q.legal-email-attachment-keeps-the-words-sent | legal-document.download.k.what-left-is-recorded | answered by Apoorva Ankit, 2026-11-11 (keep today) | answered |
| 1 | q.legal-document-restart-approval-ask-is-stored | legal-document.edit-in-place.r.restart-approval-after-a-closed-tab, legal-document.edit-in-place.k.next-open-ask-is-stored | answered by Sujal Aggarwal, 2026-11-11 (option A, the recommended one) | answered |
| 1 | q.legal-request-delete-refused-while-a-copy-cannot-be-erased | legal-document.delete.k.request-delete-and-a-copy-that-cannot-be-erased, legal-request.delete.r.refused-while-a-copy-cannot-be-erased | answered by Sujal Aggarwal, 2026-11-11 (option A, the recommended one) | answered |
| 1 | q.legal-document-add-who-is-still-submitting | legal-document.add.k.asker-still-submitting, legal-document.add.r.who-may-add | answered by Sujal Aggarwal, 2026-11-11 (option A, the recommended one) | answered |
| 2 | q.legal-document-add-the-last-version-stored-before | legal-document.add.r.the-last-version-stored-before | answered by Sujal Aggarwal, 2026-11-11 | answered |
| 2 | q.legal-document-edit-in-place-burst-per-version | legal-document.edit-in-place.r.one-edit-line-per-version-or-per-document | answered by Sujal Aggarwal, 2026-11-11 | answered |
| 2 | q.legal-document-edit-in-place-a-cleared-approval-who-is-told | legal-document.edit-in-place.r.who-is-told-when-an-edit-clears-an-approval | answered by Sujal Aggarwal, 2026-11-11 | answered |
| 2 | q.every-version-editable-approvals | legal-document.edit-in-place.k.approval-clear-on-every-save-path | answered by Apoorva Ankit, 2026-11-10 | answered |
| 2 | q.legal-document-edit-in-place-a-word-edit-and-an-approval | legal-document.edit-in-place.k.approval-clear-on-every-save-path | answered by Sujal Aggarwal, 2026-11-11 | answered |
| 3 | q.every-version-editable-comments | legal-comment.sync-comment~kind.legal-comment-origin.in-word, legal-comment.sync-comment~kind.legal-comment-origin.in-google | answered by Apoorva Ankit, 2026-11-10 | answered |
| 3 | q.every-version-editable-history-and-delete | legal-document.delete~legal-document.l.artifact, legal-document.delete.k.erase-stops-part-way | answered by Apoorva Ankit, 2026-11-10 | answered |
| 3 | q.legal-document-delete-each-versions-word-file | legal-document.delete~legal-document.l.artifact, legal-document.delete.k.erase-stops-part-way | answered by Sujal Aggarwal, 2026-11-11 | answered |
| 3 | q.legal-document-download-an-edited-older-version | legal-document.download.k.reader-copies-read-the-row-doc, legal-document.download.k.signing-an-older-version | answered by Sujal Aggarwal, 2026-11-11; signing by Apoorva Ankit, 2026-11-11 ("8B", widened on LB-595 to comparisons) | answered |
| 3 | q.legal-document-run-playbook-where-a-run-is-kept | legal-document.delete.k.run-contracts | answered by Apoorva Ankit, 2026-11-10 | answered |
| 4 | q.legal-document-run-playbook-one-contract-per-version | legal-document.run-playbook~legal-document.l.contract | answered by Apoorva Ankit, 2026-11-11 ("7B", keep today) | answered |
| 4 | q.legal-request-signing-where-and-what-may-be-sent | none in this slice since 8B | answered by Apoorva Ankit, 2026-11-03; the version part answered again on Atlas LB-595, 2026-11-11: any version, comparisons included, from a dropdown in the send dialog | answered |
| 4 | q.legal-document-delete-when-a-copy-cannot-be-erased | legal-document.delete.k.copy-cannot-be-erased | answered by Apoorva Ankit, 2026-11-11 ("9B") | answered |

## q.legal-document-add-a-doc-left-when-the-version-write-fails

```question
id: q.legal-document-add-a-doc-left-when-the-version-write-fails
slice: slice.legal-document-every-version-editable
cases: [legal-document.add~legal-document.l.request, legal-document.add.k.doc-made-row-write-fails, hp.half-made-add-leaves-orphans]
ask: Once every version is editable, adding a version stores the uploaded file, makes the version's own editable doc, and then writes the version onto the document. If the run stops part way (the doc cannot be made, or the doc is made but the version write fails or loses a race), no version is added, and what it already made is named by nothing: the uploaded stored file, and the editable doc if it was made. Both hold the file's words, and no document delete can ever reach them. What should happen to them?
options: [the same run erases both, the stored file and the editable doc, the doc once the platform erase call is proven to exist (o.06); both are recorded as made but unused on the document row, or on the request row when the add was making a new document, so that row's delete erases them later; keep today: write nothing and delete nothing]
recommended: the same run erases both, the stored file and the editable doc, the doc once the platform erase call is proven to exist (o.06)
default_if_no_answer: keep today: write nothing and delete nothing
reference: pm:answers.md "undo everything and tell the person the submission failed"
reference_option: the same run erases both, the stored file and the editable doc, the doc once the platform erase call is proven to exist (o.06)
door: one-way
door_tests:
- stored data: yes, the second option writes a new list of made-but-unused files and docs on the document or request row, a new stored shape
- people part way: no, an add runs at once and holds nobody in a wait
- deletes data: yes, the first option erases a stored file and an editable doc in the same run, and the second erases them later with the document
- sends to real people: no, nothing leaves the app under any option
- money: no, nothing is charged
- law or privacy: yes, both left items hold the contract's words; under the third option no delete can ever reach them, against the erase promise of dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy (GDPR Art. 17)
- permissions: no, the same people may add and delete
blocks: [legal-document.add.k.doc-made-row-write-fails, legal-document.add~legal-document.l.request]
who: the PM, Apoorva Ankit
batch: 1
status: answered
answer: option A, the same run removes what it made, the stored file and the editable doc (the doc once the platform erase call is proven to exist), and the person is told the add failed. His words: "2A, but give user the message that it failed" (person: Apoorva Ankit (Atlas LB-561 reply, comment e_6af403cd2a78505607dbdf2f, to e_6af402b32a78505607dbd5f0), 2026-11-11)
```

### 1. Restate the case
Roger uploads v5 to document D1 on request R1 after the build. The run stores the file F5, then either the doc call fails, or it makes doc A5 and the write of v5 onto D1's version list fails or loses a race. Under the recommended option of q.legal-document-add-a-versions-editable-doc-cannot-be-made no version is added and Roger is told to try again; F5, and A5 when it was made, are named by nothing. (Under that question's default, keep today, a failed doc call still adds the version with F5 named on it, so only the doc-made, write-failed path leaves anything.) Rows: legal-document.add~legal-document.l.request, legal-document.add.k.doc-made-row-write-fails. Hard part: hp.half-made-add-leaves-orphans.

### 2. Who is hurt, and how many
The person whose contract words are in F5 and A5, and the client whose deal it is: a delete of D1 or R1 never reaches them. Each failed add leaves one file, and one doc when the doc was made; a retry that fails again leaves more. Unknown: count of failed doc calls and failed version writes on the tenant.

### 3. What the reference product does
The PM team is the reference. For a half-done create the PM ruled: pm:answers.md "undo everything and tell the person the submission failed" (q.obj-lb-request-create-half-done). For a document's delete Apoorva Ankit's 10A: pm:answers.md "deleting a document erases every version's copy". Together they point to the first option: a half-done add is undone, and no copy of the words outlives the document. Neither was asked about a file or doc left by a failed add, and the first option needs an erase call the app's platform door may not have (o.06), so this stays a question. Pages opened, all silent on a failed add: pm:request-2026-11-02-row-menu-delete.md, pm:request-2026-11-02-version-popover.md, pm:request-2026-11-10-doc-playbook-ask.md, pm:request-2026-11-04-attach-any-version.md, pm:request-2026-11-03-lb-319-document-menu.md.

### 4. What our code does today
A failed doc call keeps no new handle: be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json "a refused or failed doc call keeps no new artifact id". The platform door takes no erase: be:entities/WORKFLOW_DEFINITION/6adf4d01dc9159704c386e3d_0.json "method must be GET, POST or PUT". Book rule: legal-document.add.r.a-versions-editable-doc-cannot-be-made.

### 5. Options
1. The same run erases both, the stored file and the editable doc; the doc once the platform erase call is proven (o.06).
2. Both are recorded as made but unused on the document row, or on the request row for a new document, and that row's delete erases them later.
3. Keep today: write nothing and delete nothing (the default while nobody answers: the orchestrator holds every one-way default to write nothing, delete nothing, send nothing; while q.legal-document-add-a-versions-editable-doc-cannot-be-made also sits on keep today, the version is still added and names its stored file, so only a failed version write leaves anything behind, as it does today).

### 6. Cost to people part way through
Nobody waits on an add. Roger, retrying: under every option he is told to try again and his retry is a new add; under 1 nothing is left from the failed try, under 2 the row lists it, under 3 it stays on the platform with no name.

### 7. Data shape and undo
Option 1 erases a file and a doc for good: cannot come back, but nothing names them. Option 2 adds a new list to the document or request row: a stored shape change, but nothing is erased and nothing is left out of reach, so the PM can still pick 1 later and erase what the list names. Option 3 changes nothing, but every item left meanwhile is named by nothing and no later answer can find it. So option 2 is the default: it is the only option that neither erases nor strands the contract's words while the PM has not answered (decision review rv1.02).

### 8. Law and privacy
GDPR Art. 17: a client's erase request on R1 cannot reach F5 or A5 under option 3. legal-document.keep.for-ever promises a delete destroys a document's words for good; option 3 breaks that promise for every failed add.

### 9. Pick and why
Recommended: option 1, the PM's undo-everything rule, and the only option that leaves no copy behind. Pre-mortem: three months later the platform still has no erase call for a doc, so option 1 erases the file and leaves the doc. Guard: the build proves the erase call first (o.06); if it does not exist, option 2 holds the doc on the row until it does.

### 10. Proof that it works
Given document D1 on request R1 with v1 to v4, and the write of the version list set to fail after the doc is made
When Roger uploads a .docx as a new version
Then D1 still has v1 to v4, Roger is told the version could not be added, and neither the uploaded file nor the doc made for it can be found on the platform afterwards

## q.legal-document-add-a-versions-editable-doc-cannot-be-made

```question
id: q.legal-document-add-a-versions-editable-doc-cannot-be-made
slice: slice.legal-document-every-version-editable
cases: [legal-document.add.k.empty-file, hp.half-made-add-leaves-orphans, hp.failed-doc-falls-back-to-cut-text, hp.empty-file-makes-an-empty-version]
ask: Once every version is editable, adding a version stores its file and then makes its own editable doc. If the file is stored and the editable doc cannot be made (the doc call fails, or the .docx has no words in it), what happens? A comparison, a PDF and the signed PDF DocuSign adds never get a doc by design and are not part of this question.
options: [nothing is added: an existing document gets no new version and a new document is not made when its first version's doc cannot be made, the person is told the file could not be added and why (for an empty file, that it has no text) and may try again, what becomes of the stored file is q.legal-document-add-a-doc-left-when-the-version-write-fails, and a comparison, a PDF and DocuSign's signed PDF are added as today; the version is added read only with its stored file named on it, with a line saying it could not be made editable, and a new document is made with that read-only first version; keep today: the version, or a new document's first version, is added with no editable doc, its stored file named on it and its text cut at 200,000 characters]
recommended: nothing is added: an existing document gets no new version and a new document is not made when its first version's doc cannot be made, the person is told the file could not be added and why (for an empty file, that it has no text) and may try again, what becomes of the stored file is q.legal-document-add-a-doc-left-when-the-version-write-fails, and a comparison, a PDF and DocuSign's signed PDF are added as today
default_if_no_answer: keep today: the version, or a new document's first version, is added with no editable doc, its stored file named on it and its text cut at 200,000 characters
reference: pm:answers.md "undo everything and tell the person the submission failed"
reference_option: nothing is added: an existing document gets no new version and a new document is not made when its first version's doc cannot be made, the person is told the file could not be added and why (for an empty file, that it has no text) and may try again, what becomes of the stored file is q.legal-document-add-a-doc-left-when-the-version-write-fails, and a comparison, a PDF and DocuSign's signed PDF are added as today
door: one-way
door_tests:
- stored data: no, the versions list keeps its shape under every option; the first writes no entry, the others write one as today
- people part way: no, an add runs at once and holds nobody in a wait
- deletes data: no, no option erases anything; erasing the left file is the other question
- sends to real people: no, the message is shown on the screen and nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, under the recommended option the stored file holding the contract's words is named by no version, so no document or request delete reaches it unless q.legal-document-add-a-doc-left-when-the-version-write-fails is answered with it (GDPR Art. 17; decision review rv1.02); today the version names the file and a delete takes it
- permissions: no, the same people may add
blocks: [legal-document.add.k.empty-file, legal-document.add.r.a-versions-editable-doc-cannot-be-made]
who: the PM, Apoorva Ankit
batch: 1
status: answered
answer: option A, nothing is added: no version names the stored file, the person is told the version could not be added and why, and may try again. His words: "1A" (person: Apoorva Ankit (Atlas LB-561 reply, comment e_6af403cd2a78505607dbdf2f, to e_6af402b32a78505607dbd5f0), 2026-11-11)
```

### 1. Restate the case
Roger uploads v5 to document D1 on request R1 after the build, or uploads a new document D2. The file is stored, then the call that makes its own editable doc fails, or the file is an empty .docx with no words to make a doc from. Row: legal-document.add.k.empty-file. Hard parts: hp.half-made-add-leaves-orphans, hp.failed-doc-falls-back-to-cut-text, hp.empty-file-makes-an-empty-version.

### 2. Who is hurt, and how many
Each person whose upload meets a failed doc call or an empty file, 1 stored file per failed try (unknown: count of failed doc calls on the tenant). Every later reader of D1, who under today's way gets a v5 that cannot be typed into, its text cut at 200,000 characters with no message.

### 3. What the reference product does
The PM team is the reference. For a half-done create the PM ruled: pm:answers.md "undo everything and tell the person the submission failed" (q.obj-lb-request-create-half-done), which is the first option. Page opened: pm:request-2026-11-10-every-version-editable.md, which asks that every version be editable and is silent on a failed doc. "Undo everything" also means the stored file goes, which is the delete door of q.legal-document-add-a-doc-left-when-the-version-write-fails; this question was first marked two-way and decided by an agent (dec.2026-11-11.a-version-whose-doc-cannot-be-made-adds-nothing, now withdrawn), and decision review rv1.02 found that under it the file is named by nothing while that question waits, so both go to the PM together.

### 4. What our code does today
When the doc call fails, the add still records the version and keeps cut text: be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json "if (!docOk && txt) version.text = txt.take(200000)" (today.md t.41). The stored file is kept on the version (decision review rv1.02, the same file). Book rule: legal-document.add.r.a-versions-editable-doc-cannot-be-made, status unknown.

### 5. Options
1. Nothing is added; a new document is not made; the person is told why; the stored file waits on the other question; comparisons, PDFs and signed PDFs are added as today.
2. The version is added read only with its file named on it and a line saying it could not be made editable.
3. Keep today: added with no editable doc, its file named on it, its text cut at 200,000 characters.

### 6. Cost to people part way through
Nobody is part way: an add runs at once. Roger, mid-upload: under 1 sees the reason and uploads again; under 2 gets a read-only v5 with a line; under 3 gets a v5 that refuses typing, and a long contract shows only its first 200,000 characters.

### 7. Data shape and undo
No option changes the versions list's shape. Under 1 the file is named by nothing until the other question is answered; under 2 and 3 the version names it and a delete takes it. Going from 3 to 1 later is a code change; versions added meanwhile stay as they are.

### 8. Law and privacy
GDPR Art. 17: under option 1 alone the stored file is out of reach of any delete; answered together with q.legal-document-add-a-doc-left-when-the-version-write-fails (its options 1 or 2), it is not. Options 2 and 3 keep it reachable.

### 9. Pick and why
Recommended: option 1, the PM's undo-everything rule and the only option that keeps every version editable, to be answered together with the left-file question. Default: option 3, keep today, because it leaves no file that a delete cannot reach while the PM has not answered. Pre-mortem: three months later the PM picked option 1 but not the left-file question, and each failed retry leaves a contract file behind. Guard: the two questions are asked side by side in batch 1.

### 10. Proof that it works
Given document D1 on request R1 with v1 to v4, and the platform's doc call set to fail
When Roger uploads a .docx as a new version, then an empty .docx, then a new document D2, and DocuSign adds a signed PDF to D1
Then D1 still has v1 to v4 plus the signed PDF as v5, no D2 exists, no version holds cut text, and Roger is told each time that the file could not be added and why, the empty one that it has no text

## q.legal-document-add-who-may

```question
id: q.legal-document-add-who-may
slice: slice.legal-document-every-version-editable
cases: [legal-document.add.k.any-caller-makes-a-doc, hp.add-makes-docs-for-any-caller]
ask: `Legal Document | Add` checks nothing about who is calling: anybody who can call it can add a document or a version to any request, and once every version is editable each call also makes a lasting editable doc of the file's words. The Documents tab shows its controls to legal, and the New Request dialog lets the person asking attach their paper. Who may add a document, or a new version, to a request?
options: [the people on the request — legal, the person who asked and the deal team — and nobody else; legal only, plus the person who asked while they submit; anybody who may open the request; keep today: Add checks nothing about who calls it]
recommended: the people on the request — legal, the person who asked and the deal team — and nobody else
default_if_no_answer: keep today: Add checks nothing about who calls it
reference: pm:answers.md "only the people on a request may post to it: the person who asked, the person it is assigned to, the deal team, and legal"
reference_option: the people on the request — legal, the person who asked and the deal team — and nobody else
door: one-way
door_tests:
- stored data: no, who may add changes no stored shape
- people part way: no, an add runs at once; nobody is part way through one
- deletes data: no, nothing is removed
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, a caller off the request can today put a lasting editable copy of a file's words on any request
- permissions: yes, the options decide who may add, a server check that does not exist today
blocks: [legal-document.add.k.any-caller-makes-a-doc, legal-document.add.k.who-may]
who: the PM, Apoorva Ankit
batch: 1
status: answered
answer: option B, legal only, plus the person who asked while they submit. His words: "3B" (person: Apoorva Ankit (Atlas LB-561 reply, comment e_6af403cd2a78505607dbdf2f, to e_6af402b32a78505607dbd5f0), 2026-11-11)
```

### 1. Restate the case
Zed, who is on no part of request R1, calls `Legal Document | Add` directly with a file and R1's id. Today the call succeeds; after the build it also makes a lasting editable doc of the file's words on R1. Who may add? Row: legal-document.add.k.any-caller-makes-a-doc. Hard part: hp.add-makes-docs-for-any-caller.

### 2. Who is hurt, and how many
Every request: a direct caller can add to any of them, and each call leaves 1 lasting editable doc (unknown: count of people who can reach the automation on the tenant). The legal team of a request, which would find a document nobody on the request put there.

### 3. What the reference product does
The PM team is the reference. For posting on a request Apoorva Ankit ruled: pm:answers.md "only the people on a request may post to it: the person who asked, the person it is assigned to, the deal team, and legal". For typing into a document Vinay Khatri ruled: pm:answers.md "legal side only: the assignee, the request owner and the legal deal team edit". The posting answer is closest to adding a file, and it is the recommended option; the editing answer pulls toward legal only. Neither was asked about Add, so the PM decides. Page opened: pm:request-2026-11-02-who-may-change-a-request.md, about a request's status and assignee, silent on Add.

### 4. What our code does today
Add checks nothing about who calls it (hp.add-makes-docs-for-any-caller); the book's case row legal-document.add.k.who-may points at this question, and the page's who_may lists lawyer, legal admin and requester with no server check.

### 5. Options
1. The people on the request: legal, the person who asked and the deal team, and nobody else.
2. Legal only, plus the person who asked while they submit.
3. Anybody who may open the request.
4. Keep today: Add checks nothing about who calls it.

### 6. Cost to people part way through
Nobody is part way through an add. A deal team member who uploads a version today: under 1 and 3 keeps doing so; under 2 is refused from now on.

### 7. Data shape and undo
No option changes a stored shape. A refusal can be lifted later with no loss; documents added meanwhile by callers off the request stay under option 4.

### 8. Law and privacy
GDPR Art. 5(1)(f) (integrity and confidentiality): under option 4 anybody who can call the automation can put a lasting copy of a file on a client's request. No message is sent.

### 9. Pick and why
Recommended: option 1, the PM's rule for posting on a request, which matches who works on a request. Pre-mortem: three months later a deal team member adds a version legal did not expect, and it is the newest a signer gets. Guard: the PM may pick option 2; the Version line on the Activity names who added it under every option.

### 10. Proof that it works
Given request R1 with Ana as legal, Roger as the person who asked, Dee on the deal team, and Zed on no part of R1
When each of them calls `Legal Document | Add` with a .docx for R1
Then Ana's, Roger's and Dee's files are added as documents, and Zed's call is refused with the reason and adds nothing

## q.legal-document-restart-approval-on-tab-close

```question
id: q.legal-document-restart-approval-on-tab-close
slice: slice.legal-document-every-version-editable
cases: [legal-document.edit-in-place.k.approval-clear-on-every-save-path, hp.approval-clear-has-no-version-path]
ask: A person who typed into a version that has an approval waiting is asked "Restart the approval?" when they leave the document (legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval). When they close the browser tab or reload instead, the page's own question cannot show. Once every version is editable this can happen on any editable version, not only the newest. What then?
options: [ask it the next time they open that request; don't ask: the waiting approval stays as it is and nothing is sent, as today; show the browser's own "leave page?" warning]
recommended: ask it the next time they open that request
default_if_no_answer: don't ask: the waiting approval stays as it is and nothing is sent, as today
reference: pm:answers.md "done editing = when they leave the document (close the pane, switch document or version, leave the page) after edits"
reference_option: ask it the next time they open that request
door: one-way
door_tests:
- stored data: yes, asking at the next open needs a new stored mark per person and version (edited while an approval waited, not yet asked)
- people part way: yes, approvers already asked about a version keep answering on words that changed until the editor is asked
- deletes data: no, nothing is removed under any option
- sends to real people: yes, when the editor picks Restart approval at the next open, the approvers are told the ask was withdrawn and asked again
- money: no, nothing is charged
- law or privacy: yes, under the default an approver may approve contract words they never saw, a legal sign-off on the wrong text
- permissions: no, the same people may edit and approve under every option
blocks: [legal-document.edit-in-place.r.restart-approval-after-a-closed-tab, legal-document.edit-in-place.k.approval-clear-on-every-save-path]
who: the PM, Apoorva Ankit
batch: 1
status: answered
answer: option A, ask it the next time they open that request. His words: "4A" (person: Apoorva Ankit (Atlas LB-561 reply, comment e_6af403cd2a78505607dbdf2f, to e_6af402b32a78505607dbd5f0), 2026-11-11)
```

### 1. Restate the case
v4 of the Northwind NDA waits for approval from Priya. Ana (legal) types into v4, it saves, and she closes the browser tab before leaving the document any other way. The page's own "Restart the approval?" question never shows. Row: legal-document.edit-in-place.k.approval-clear-on-every-save-path. Hard part: hp.approval-clear-has-no-version-path, which notes the tab-close case now applies to every editable version. Book rule: legal-document.edit-in-place.r.restart-approval-after-a-closed-tab (status unknown).

### 2. Who is hurt, and how many
Each approver of a version with an approval waiting (1 or more per ask), and each legal person who edits such a version and closes the tab. The number of versions with an approval waiting is unknown: count on the tenant. Once every version is editable, every version added since and the last version stored before can be in this state, not only the newest.

### 3. What the reference product does
The PM team is the reference. Vinay Khatri relayed the PM's rule: pm:answers.md "done editing = when they leave the document (close the pane, switch document or version, leave the page) after edits". A closed tab is a way of leaving the page, so the PM wants the person asked after edits; but the page's own question cannot show while the tab closes, and the PM was never asked how to ask then. Asking at the next open is the only option that still puts the same Restart or Keep question to the person; the browser warning asks only "leave page?" and cannot carry Restart approval. The question is open in the book (q.legal-document-restart-approval-on-tab-close, default wait).

### 4. What our code does today
The ask on leaving is decided but not built: legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval says "Not built yet", so today nobody is asked anything and a waiting approval stays as it is after any edit. legal-document.edit-in-place.r.restart-approval-after-a-closed-tab is status unknown.

### 5. Options
1. Ask it the next time they open that request: the page keeps a mark that Ana edited v4 while its approval waited, and asks Restart approval or Keep it when she next opens the request.
2. Don't ask: the waiting approval stays as it is and nothing is sent, as today.
3. Show the browser's own "leave page?" warning: the browser asks whether to leave, but cannot offer Restart approval.

### 6. Cost to people part way through
Priya, asked about v4 and not yet answered: under 1 she keeps the ask until Ana next opens the request and picks; under 2 she approves words she never saw; under 3 she gets nothing new, and Ana, if she stays, is asked on the page. Ana, who closed the tab: under 1 she is asked days later, perhaps after Priya already approved; under 2 and 3 she is never asked once the tab is gone.

### 7. Data shape and undo
Option 1 stores a new mark per person and version, read on the next open; dropping it later loses the asks still waiting. Options 2 and 3 store nothing. A Restart approval that went out cannot be taken back: the approvers have been told. One-way.

### 8. Law and privacy
An approval is a legal sign-off on contract words; option 2 lets a sign-off land on changed words. The mark of option 1 names the editor and the version only, data the Activity already holds (GDPR: no new personal data). The withdraw and re-ask are app notices to the approvers, not marketing: CAN-SPAM n/a.

### 9. Pick and why
Recommended: option 1. It keeps the PM's rule that a person who leaves after edits is asked, on the only path that can still ask the full question. Pre-mortem: 3 months later Priya approved v4 before Ana reopened the request, and Ana's late Restart approval withdrew a finished approval. Guard: at the next open the ask shows only while the approval still waits; once answered, the mark is dropped and nothing is asked.

### 10. Proof that it works
Given v4 of document D1 waits for approval from Priya, and Ana types into v4 and it saves
When Ana closes the tab, and later opens request R1 again while Priya has not answered
Then Ana is asked "v4 is waiting for approval from Priya. You edited it. Restart the approval?" with Restart approval and Keep it, and nothing is sent to Priya until Ana picks Restart approval

## q.legal-document-word-edit-line-per-version

```question
id: q.legal-document-word-edit-line-per-version
slice: slice.legal-document-every-version-editable
cases: [legal-document.edit-in-place.k.word-edit-line-per-version, hp.word-edit-line-per-document]
ask: Once every version is editable, each version opens as its own Word file. The request's Activity writes at most one "edited <title> in Word" line per person per document per 10 minutes (dec.2026-11-10.a-pane-merge-keeps-the-word-syncs-crediting), and that line names no version, while the page's edited line is now one per person per version per 10 minutes naming the version (dec.2026-11-11.one-edit-line-per-version). Should the Word line follow the page line?
options: [one Word line per person per version per 10 minutes, naming the version, as the page line does; keep today: one Word line per person per document per 10 minutes, naming no version]
recommended: one Word line per person per version per 10 minutes, naming the version, as the page line does
default_if_no_answer: keep today: one Word line per person per document per 10 minutes, naming no version
reference: pm:answers.md "an edit to an older version writes the usual edited line naming the version"
reference_option: one Word line per person per version per 10 minutes, naming the version, as the page line does
door: one-way
door_tests:
- stored data: yes, each Word Activity line would store the version it names, and the 10-minute check would read lines by version as well as by document
- people part way: yes, a person with a version open in Word when the build ships, inside a 10-minute burst, gets a new line on the next sync where today none would be written
- deletes data: no, no line is removed under either option; keep today only never records which version was edited
- sends to real people: no, an Activity line stays inside the app and nobody is messaged
- money: no, nothing is charged
- law or privacy: no, the line names the same person as today; the version number is not personal data
- permissions: no, the same people read the Activity under both options
blocks: [legal-document.edit-in-place.k.word-edit-line-per-version]
who: the PM, Apoorva Ankit
batch: 1
status: answered
answer: option A, one Word line per person per version per 10 minutes, naming the version, as the page line does. His words: "5A" (person: Apoorva Ankit (Atlas LB-561 reply, comment e_6af403cd2a78505607dbdf2f, to e_6af402b32a78505607dbd5f0), 2026-11-11)
```

### 1. Restate the case
Roger (legal) opens v2 and v3 of the Northwind NDA in Word, each its own file, and edits both within 10 minutes. Today the Word sync writes one "edited Northwind NDA in Word" line for Roger, naming no version. Row: legal-document.edit-in-place.k.word-edit-line-per-version. Hard part: hp.word-edit-line-per-document (the Word line is written by a different automation with the per-document burst rule, and is not in the book).

### 2. Who is hurt, and how many
Every reader of a request's Activity, and every person who edits more than one version of a document in Word within 10 minutes. At most one extra line per person per extra version per 10 minutes. The number of such edits is unknown: count on the tenant.

### 3. What the reference product does
The PM team is the reference. Apoorva Ankit's "10 A": pm:answers.md "an edit to an older version writes the usual edited line naming the version". The Word line is the edited line a Word edit writes, so read plainly the PM wants it to name the version. The page line's burst was then set per version: pm:answers.md "one line per person per version per 10 minutes, so each line names one version". Neither answer was given about the Word line by name (dec.2026-11-10.a-pane-merge-keeps-the-word-syncs-crediting kept the per-document Word line before every version was editable), so this stays a question.

### 4. What our code does today
The Word sync counts lines per document: be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json "Word edit lines on this request in the last 10 minutes". The page line's rule is legal-document.edit-in-place.r.one-edit-line-per-version-or-per-document, decided by dec.2026-11-11.one-edit-line-per-version.

### 5. Options
1. One Word line per person per version per 10 minutes, naming the version, as the page line does.
2. Keep today: one Word line per person per document per 10 minutes, naming no version.

### 6. Cost to people part way through
Roger, with v2 open in Word when the build ships and a Word line already written in the last 10 minutes: under 1 his next sync into v3 writes a new line naming v3; under 2 nothing new is written. A reader of the Activity: under 1 sees which version changed; under 2 cannot tell v2's edit from v3's.

### 7. Data shape and undo
Option 1 stores the version on each new Word line; lines written before stay without one, and going back means ignoring the field, with no loss. Option 2 stores nothing new, but the version of each Word edit is never recorded and cannot be found later. One-way, because the lines written under either option stay as written.

### 8. Law and privacy
n/a: the line names the same person and the same document as today; a version number is not personal data. GDPR: no new personal data. No message is sent, so CAN-SPAM n/a.

### 9. Pick and why
Recommended: option 1. It matches the PM's "10 A" that the edited line names the version, and makes the Word line agree with the page line decided by dec.2026-11-11.one-edit-line-per-version. Pre-mortem: 3 months later a request's Activity shows two lines for one Word edit, one from the page timer and one from the close, because the two Word paths keyed the burst differently. Guard: one burst key (person, document, version) shared by the close and the timer sync, proven by the step below.

### 10. Proof that it works
Given Roger has v2 and v3 of document D1 each open in Word as its own file
When Roger edits v2, closes it, then edits v3 and closes it, all within 10 minutes
Then the request's Activity has exactly two "edited D1 in Word" lines by Roger, one naming v2 and one naming v3, and a second edit of v2 within the same 10 minutes adds no third line

## q.legal-email-attachment-keeps-the-words-sent

```question
id: q.legal-email-attachment-keeps-the-words-sent
slice: slice.legal-document-every-version-editable
cases: [legal-document.download.k.what-left-is-recorded, hp.what-left-is-not-recorded]
ask: Once every version is editable, a version can be typed into after it was mailed to the other side, and it leaves as it stands now (dec.2026-11-11.an-edited-version-leaves-as-it-stands). An email's attachment list keeps only the document id and the version number it attached, so after a later edit nothing in the app can show which words were sent. Should the email keep a record of the exact words that left?
options: [keep today: the email keeps only the document id and the version number, and nothing new is written; the email also keeps the revision of that version's editable doc at the moment it was sent, so the sent words can be read back while the document exists; the email keeps its own copy of the file it attached, kept as long as the email]
recommended: the email also keeps the revision of that version's editable doc at the moment it was sent, so the sent words can be read back while the document exists
default_if_no_answer: keep today: the email keeps only the document id and the version number, and nothing new is written
reference: pm:request-2026-11-01-email-with-outlook.md "logs every attachment sent to the request's Activity"
reference_option: keep today: the email keeps only the document id and the version number, and nothing new is written
differs_from_reference: the PM's log of every attachment was written when a version's words never changed, so the document and version named the words sent; once a version can be edited after it is mailed, that log no longer shows what was sent, and only a record made at the send can
door: one-way
door_tests:
- stored data: yes, the second and third options add to the stored shape of legal-email.f.attachments (a doc revision per entry, or a kept file per entry)
- people part way: no, emails already sent keep what they have under every option; nothing changes for them
- deletes data: no, no option removes anything; under keep today the sent words are lost to the app after a later edit, which is history no option takes away but only the second and third keep
- sends to real people: no, no option sends anything new; the email goes as it would
- money: no, nothing is charged; the third option keeps one more file per attachment
- law or privacy: yes, for a legal app the words sent to the other side are a record of a negotiation, and the third option keeps a second copy of a document's words that a document's delete must also erase (GDPR Art. 17)
- permissions: no, the same people may send and read an email under every option
blocks: [legal-document.download.k.what-left-is-recorded]
who: the PM, Apoorva Ankit
batch: 1
status: answered
answer: keep today: the email keeps only the document id and the version number, and opening it shows that version as it stands now; no record of the sent words is kept. His words: "The email is live thing keep it live anything edited how would it affect the sent out feature" (person: Apoorva Ankit (Atlas LB-561 reply, comment e_6af403cd2a78505607dbdf2f, to e_6af402b32a78505607dbd5f0), 2026-11-11)
```

### 1. Restate the case
Ana attaches v1 of the Northwind NDA to an email E1 to the other side; v1 reads "one year". The next day Ben types "two years" into v1. E1's attachment list says only "Northwind NDA, v1". Which words did E1 carry? Row: legal-document.download.k.what-left-is-recorded. Hard part: hp.what-left-is-not-recorded.

### 2. Who is hurt, and how many
Every legal person who must later prove what went to the other side, and every email with an attachment to a version that is edited after the send: unknown, count on the tenant. Before the change the count was 0, because a version's words never changed after it was added.

### 3. What the reference product does
The PM team is the reference. The email feature's request asks that every attachment be logged: pm:request-2026-11-01-email-with-outlook.md "logs every attachment sent to the request's Activity". That log names the document and its version (legal-email.f.attachments), which was enough while a version could not change. The PM never said whether the exact words must be kept once a version can be edited after it is mailed, so the reference's option is today's record, and the question is open.

### 4. What our code does today
legal-email.f.attachments keeps "the document's id and the version number chosen on its pill" and is not built yet (ours: no-code-yet). A version leaves as it stands now (legal-document.download.r.an-edited-older-version-leaves-as-it-stands, dec.2026-11-11.an-edited-version-leaves-as-it-stands).

### 5. Options
1. Keep today: the email keeps the document id and version number; nothing new is written.
2. The email also keeps the revision of that version's editable doc at the moment of the send, so the words can be read back while the document exists (recommended).
3. The email keeps its own copy of the file it attached, kept as long as the email.

### 6. Cost to people part way through
Emails already sent keep only id and version under every option; none of them can be given a revision after the fact, because the doc may have changed since. A draft not sent yet gets the new record when it is sent under options 2 and 3.

### 7. Data shape and undo
Option 1 keeps the shape. Option 2 adds one number per attachment entry; it reads the doc's own history, so it holds no second copy of the words, and it can be dropped later with no loss beyond the numbers. Option 3 adds a stored file per attachment, a second copy of the words, which a document's and a request's delete must also erase. Any record not kept at send time cannot be made later: the moment has passed.

### 8. Law and privacy
GDPR Art. 17: option 3 keeps a second copy of the document's words in the email, so a document's delete and a request's delete must erase it too, and today neither knows it. Option 2 keeps only a revision number; the words stay in the doc, which the document's delete already erases. The legal record of a negotiation is the law door: under option 1 the app cannot show what was sent once the version changes. CAN-SPAM, Gmail and Yahoo rules do not apply: these are one-to-one emails a person sends.

### 9. Pick and why
Recommended: option 2. It keeps what was sent readable at the cost of one number per attachment, adds no second copy of the words, and so needs nothing new from any delete. Pre-mortem: three months later the platform's doc history is trimmed and E1's revision reads nothing. Guard: the build must prove the platform keeps every revision of a doc while the doc exists, or fall back to option 3. Default while nobody answers: keep today, since a new stored field cannot be taken back once emails are written with it.

### 10. Proof that it works
Given the Northwind NDA's v1 reads "one year", added after every version became editable, and Ana sends email E1 with v1 attached
When Ben types "two years" into v1 the next day, and Ana opens E1's attachment record
Then E1 names the Northwind NDA, v1 and the doc revision at the send, and reading v1 at that revision gives "one year" while v1 on the page reads "two years"

## q.legal-document-restart-approval-ask-is-stored

```question
id: q.legal-document-restart-approval-ask-is-stored
slice: slice.legal-document-every-version-editable
cases: [legal-document.edit-in-place.k.next-open-ask-is-stored, legal-document.edit-in-place.k.approval-clear-on-every-save-path, hp.approval-clear-has-no-version-path]
ask: The PM chose that a person who typed into a version waiting for approval, and then closed the tab or reloaded, is asked "Restart the approval?" the next time they open that request (his "4A", dec.2026-11-11.a-closed-tab-asks-at-the-next-open). To ask later, the app must remember that this person edited this version while its approval waited and has not been asked yet. Where is that kept?
options: [a per-person, per-version "ask at next open" mark kept on the version entry, cleared when the approval is answered or the person picks, and erased with the document; kept in the person's own browser storage only, so it is lost on another device or browser and after the storage is cleared; keep today: nothing is stored, so a closed tab never asks]
recommended: a per-person, per-version "ask at next open" mark kept on the version entry, cleared when the approval is answered or the person picks, and erased with the document
default_if_no_answer: keep today: nothing is stored, so a closed tab never asks
reference: pm:answers.md "option A, ask it the next time they open that request"
reference_option: a per-person, per-version "ask at next open" mark kept on the version entry, cleared when the approval is answered or the person picks, and erased with the document
door: one-way
door_tests:
- stored data: yes, the first option adds a new stored mark to each version entry of legal-document.f.versions (a person id per version); the second keeps a new record in the browser
- people part way: yes, a person who edited a waiting version and closed the tab before the build ships has no mark, so is never asked; after the build, approvers wait on the editor's pick
- deletes data: no, nothing is removed under any option; the first option's mark is erased with its document as the version entry is
- sends to real people: no, storing the mark sends nothing; the Restart approval it leads to is the decided rule's, not this choice
- money: no, nothing is charged
- law or privacy: yes, the mark names a person and what they edited, personal data kept on the document; under the default an approver may sign off on words they never saw
- permissions: no, the same people may edit and approve; the mark is read only for its own person
blocks: [legal-document.edit-in-place.r.restart-approval-after-a-closed-tab, legal-document.edit-in-place.k.next-open-ask-is-stored]
who: Sujal Aggarwal
batch: 1
status: answered
answer: a per-person, per-version "ask at next open" mark kept on the version entry, cleared when the approval is answered or the person picks, and erased with the document (person: Sujal Aggarwal (in chat, 2026-11-11), 2026-11-11)
```

### 1. Restate the case
v4 of the Northwind NDA waits for approval from Priya. Ana (legal) types into v4, it saves, and she closes the tab. Days later she opens request R1 on her laptop, or on another computer. legal-document.edit-in-place.r.restart-approval-after-a-closed-tab says she is asked then, and "keep a mark of that person and that version", but the book has no field, link or keep row that holds the mark. Rows: legal-document.edit-in-place.k.next-open-ask-is-stored, legal-document.edit-in-place.k.approval-clear-on-every-save-path. Hard part: hp.approval-clear-has-no-version-path. Found by decision review round 3 (rv3.05).

### 2. Who is hurt, and how many
Each approver of a version with an approval waiting, and each legal person who edits such a version and closes the tab or reloads. Unknown: count of waiting approvals on the tenant. At most 1 mark per person per version; a version's entry holds one per editor who closed the tab.

### 3. What the reference product does
The PM team is the reference. Apoorva Ankit chose to ask at the next open: pm:answers.md "option A, ask it the next time they open that request". He chose the behaviour, not where it is kept, and the asking comment did not say. Asking on any later open, on any device, needs the mark kept with the document; browser storage asks only in the same browser. So the reference points to option A, but a new stored shape is a one-way door a person decides.

### 4. What our code does today
Nothing is kept: the ask on leaving is decided but not built (legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval, "Not built yet"), and the save path writes the version list as one whole list: be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json "fieldName: 'properties.versions', setValue: vs]". The closed-tab rule uses only legal-document.f.versions.

### 5. Options
1. A per-person, per-version "ask at next open" mark kept on the version entry, cleared when the approval is answered or the person picks, and erased with the document (recommended).
2. Kept in the person's own browser storage only: lost on another device or browser, and after the storage is cleared.
3. Keep today: nothing is stored, so a closed tab never asks (the default: writes nothing).

### 6. Cost to people part way through
Ana, who closed a tab before the build ships: no mark exists under any option, so she is not asked about that edit. After the build: under 1 she is asked on any device; under 2 only in the same browser; under 3 never, and Priya may approve words she never saw.

### 7. Data shape and undo
Option 1 adds a field to each version entry, written by every whole-list writer of versions (hp.whole-list-writes-lose-a-handle: each must keep it). Dropping it later loses the asks still waiting. Option 2 stores nothing on the server; it cannot be read by the app's other screens or erased by a document delete. Option 3 changes nothing.

### 8. Law and privacy
GDPR: option 1's mark names a person and the version they edited, data the Activity already holds; it is erased with the document (Art. 17), as the version entry is. Option 2 keeps it in the browser, beyond the document delete's reach until the person's next open. An approval is a legal sign-off: under option 3 a sign-off can land on changed words. No message: CAN-SPAM n/a.

### 9. Pick and why
Recommended: option 1. It is the only option that asks Ana on every device, as the PM's 4A wants, and the only one a document delete erases. Pre-mortem: three months later a rename or Word sync rewrote the version list and dropped Ana's mark, so she was never asked. Guard: every writer of versions reads the list again first and keeps fields it does not change (dec.2026-11-11.a-version-write-reads-the-list-again-first); the proof below runs a rename between the close and the next open.

### 10. Proof that it works
Given v4 of document D1 waits for approval from Priya, Ana types into v4 and closes the tab, and Ben renames D1
When Ana opens request R1 on another computer while Priya has not answered
Then Ana is asked "v4 is waiting for approval from Priya. You edited it. Restart the approval?", and after D1 is deleted no mark naming Ana is left anywhere

## q.legal-request-delete-refused-while-a-copy-cannot-be-erased

```question
id: q.legal-request-delete-refused-while-a-copy-cannot-be-erased
slice: slice.legal-document-every-version-editable
cases: [legal-document.delete.k.request-delete-and-a-copy-that-cannot-be-erased, legal-request.delete~legal-document.l.request, legal-document.delete.k.copy-cannot-be-erased, hp.request-delete-leaves-version-docs]
ask: The PM chose that deleting a document is refused while one of its versions' editable copies cannot be fully erased (his "9B", dec.2026-11-11.a-delete-is-refused-until-every-copy-can-be-erased). Deleting a request also deletes every document on it with all its versions, but that path has no such refusal. When a request's documents have per-version editable copies that cannot be fully erased, what does deleting the request do?
options: [deleting the request is refused, with the reason, while any of its documents has a per-version editable copy that cannot be fully erased, as 9B does for one document; the request delete goes ahead and leaves those copies on the platform with nothing naming them; keep today: the request delete deletes no more than it does today]
recommended: deleting the request is refused, with the reason, while any of its documents has a per-version editable copy that cannot be fully erased, as 9B does for one document
default_if_no_answer: deleting the request is refused, with the reason, while any of its documents has a per-version editable copy that cannot be fully erased, as 9B does for one document
reference: pm:answers.md "deleting the document is refused until a full erase is possible"
reference_option: deleting the request is refused, with the reason, while any of its documents has a per-version editable copy that cannot be fully erased, as 9B does for one document
door: one-way
door_tests:
- stored data: no, no field or shape changes; the refusal reads the versions the request delete already reads
- people part way: yes, a legal admin who deletes a request after the build is refused where today the delete goes through, and requests stay that today would be gone
- deletes data: yes, the request delete hard-deletes documents for good; the options differ in whether it runs and in what it leaves behind
- sends to real people: no, the refusal is shown on the screen and nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, under the second and third options the editable copies hold the contract's words with nothing naming them, so a client's erase request (GDPR Art. 17) cannot reach them, the outcome the PM refused with 9B
- permissions: no, only a legal admin may delete a request under every option
blocks: [legal-document.delete.k.request-delete-and-a-copy-that-cannot-be-erased, legal-request.delete.r.refused-while-a-copy-cannot-be-erased]
who: the PM, Apoorva Ankit, and Sujal Aggarwal
batch: 1
status: answered
answer: deleting the request is refused, with the reason, while any of its documents has a per-version editable copy that cannot be fully erased, as 9B does for one document (person: Sujal Aggarwal (in chat, 2026-11-11), 2026-11-11)
```

### 1. Restate the case
Request R1 has document D1 with v1 to v3, each added after every version became editable, so each has its own editable doc. The platform's erase call is not proven (o.06), so D1's own Delete is refused (legal-document.delete.r.refused-until-every-copy-can-be-erased). Lena, a legal admin, deletes R1 instead. legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract deletes every document on it with all its versions, and its ripple legal-request.delete~legal-document.l.request is cascade with no refusal. Rows: legal-document.delete.k.request-delete-and-a-copy-that-cannot-be-erased, legal-document.delete.k.copy-cannot-be-erased. Hard part: hp.request-delete-leaves-version-docs. Found by decision review round 3 (rv3.06).

### 2. Who is hurt, and how many
The client whose deal the request holds, and the legal admin who must answer an erase request. Each request delete leaves one editable doc per version of every document added since every version became editable: up to 1000 documents per request delete (hp.request-delete-leaves-version-docs). Unknown: count of request deletes on the tenant.

### 3. What the reference product does
The PM team is the reference. For one document Apoorva Ankit chose: pm:answers.md "deleting the document is refused until a full erase is possible" ("9B"). For a request he ruled a hard delete: pm:answers.md "its thread, its documents and their versions away for good at once". Read together they point to option A, but he was asked about one document's Delete, not the request's, and refusing a request delete changes what a legal admin can do, so a person decides.

### 4. What our code does today
Delete Request reads the documents and deletes their rows, erasing no editable doc: be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json "The request's documents, read before the delete so their versions can be counted". The platform door takes no erase: be:entities/WORKFLOW_DEFINITION/6adf4d01dc9159704c386e3d_0.json "method must be GET, POST or PUT". Book rule: legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract.

### 5. Options
1. Deleting the request is refused, with the reason, while any of its documents has a per-version editable copy that cannot be fully erased, as 9B does for one document (recommended).
2. The request delete goes ahead and leaves those copies on the platform with nothing naming them.
3. Keep today: the request delete deletes no more than it does today. (The default is option 1: the request delete is refused, with the reason, while any of its documents has a per-version editable copy that cannot be fully erased, so nothing is deleted or left unreachable.)

### 6. Cost to people part way through
A request delete already started finishes as today under every option. After the build: under 1 Lena is refused on R1 until o.06 is proven, and R1 stays with all its documents; under 2 and 3 R1 goes and D1's copies stay with nothing naming them.

### 7. Data shape and undo
No shape changes under any option. Option 1 deletes nothing it cannot finish; the request stays and can be deleted once erase is proven. Options 2 and 3 leave copies no later delete can find, and that cannot be undone.

### 8. Law and privacy
GDPR Art. 17: under options 2 and 3 a client's erase request on R1 leaves the contract's words on the platform with nothing naming them, the outcome the PM refused for one document with 9B; option 1 keeps legal-document.keep.for-ever's promise that a delete destroys a document's words. No message: CAN-SPAM n/a.

### 9. Pick and why
Recommended: option 1, the PM's 9B read for the cascade. Pre-mortem: three months later o.06 is still unproven and no request with an editable version can be deleted. Guard: the refusal names the reason, a request with no per-version copy is deleted as today, and the build for this lives in slice.legal-request-delete, which proves the erase call first.

### 10. Proof that it works
Given request R1 has document D1 with v1 to v3, each with its own editable doc, and the platform cannot erase a doc
When Lena, a legal admin, deletes R1
Then R1, D1 and its versions are all still there, and Lena is told the request cannot be deleted yet because a version's copy cannot be fully erased

## q.legal-document-add-who-is-still-submitting

```question
id: q.legal-document-add-who-is-still-submitting
slice: slice.legal-document-every-version-editable
cases: [legal-document.add.k.asker-still-submitting, legal-document.add.k.any-caller-makes-a-doc, hp.add-makes-docs-for-any-caller]
ask: The PM chose that only legal adds a document or a version, plus the person who asked while they submit (his "3B", dec.2026-11-11.only-legal-adds-and-the-asker-while-submitting). But the New Request dialog makes the request first and then calls `Legal Document | Add` once per template or file, so on the server the asker's Add during the submit looks the same as a later Add by the asker. Nothing stored or sent tells them apart. How is "while they submit" told apart from later?
options: [the submit call itself adds the asker's templates and files in the same run that makes the request, so Add is never called by the asker and a later Add by the asker is refused, with no new stored field; a new "submitting until" mark on the request, set when the request is made and cleared when the submit finishes, read by Add; keep today: Add checks no caller, and nothing new is written]
recommended: the submit call itself adds the asker's templates and files in the same run that makes the request, so Add is never called by the asker and a later Add by the asker is refused, with no new stored field
default_if_no_answer: keep today: Add checks no caller, and nothing new is written
reference: pm:answers.md "legal only, plus the person who asked while they submit"
reference_option: the submit call itself adds the asker's templates and files in the same run that makes the request, so Add is never called by the asker and a later Add by the asker is refused, with no new stored field
door: one-way
door_tests:
- stored data: yes, the second option adds a new stored "submitting until" mark to each request row; the first changes no stored shape, only what the submit call takes
- people part way: yes, a person who asked and has the New Request dialog open while the build ships has made the request and not yet added their papers; under the first option an old screen's Add is refused, under the second it has no mark
- deletes data: no, nothing is removed under any option
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, under the default the person who asked, or any caller, can still put a lasting editable copy of a file's words on any request at any time
- permissions: yes, the options decide when the person who asked may add, a server check that does not exist today
blocks: [legal-document.add.k.asker-still-submitting, legal-document.add.r.who-may-add]
who: Sujal Aggarwal
batch: 1
status: answered
answer: the submit call itself adds the asker's templates and files in the same run that makes the request, so Add is never called by the asker and a later Add by the asker is refused, with no new stored field (person: Sujal Aggarwal (in chat, 2026-11-11), 2026-11-11)
```

### 1. Restate the case
Roger, who is not legal, submits request R1 from the New Request dialog with template T1 and his own file F1. The dialog calls Create Request, then calls `Legal Document | Add` once for T1 and once for F1. A week later Roger calls Add again for R1 with F2. legal-document.add.r.who-may-add lets the first two in and refuses the third, but the server sees three Add calls from Roger on R1 and nothing that says which ones came from the submit. Rows: legal-document.add.k.asker-still-submitting, legal-document.add.k.any-caller-makes-a-doc. Hard part: hp.add-makes-docs-for-any-caller. Found by the task review (tasks-review.md f.1).

### 2. Who is hurt, and how many
Every person who asks for a request and attaches papers in the dialog: 1 Add call per template or file they pick, 2 for Roger's R1. Every request: under the default anybody can still add to it. Unknown: count of submits with papers on the tenant.

### 3. What the reference product does
The PM team is the reference. Apoorva Ankit chose: pm:answers.md "legal only, plus the person who asked while they submit". He chose who may add, not how the server tells a submit from later, and the question he answered said no option changes a stored shape. The first option keeps that: no new stored field. Pages opened, silent on how a submit is told apart: pm:request-2026-11-02-who-may-change-a-request.md, pm:request-2026-11-04-attach-any-version.md.

### 4. What our code does today
The dialog makes the request, then adds each paper in its own call: fe:clavia/intake/RequestForm.tsx "The request itself is already submitted either way." Add reads the caller's roles: be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json "Set LEGAL_ROLES". Book rule: legal-document.add.r.who-may-add ("Not built yet").

### 5. Options
1. The submit call itself adds the asker's templates and files in the same run that makes the request, so Add is never called by the asker and a later Add by the asker is refused, with no new stored field (recommended).
2. A new "submitting until" mark on the request, set when the request is made and cleared when the submit finishes, read by Add.
3. Keep today: Add checks no caller, and nothing new is written (the default: writes nothing new).

### 6. Cost to people part way through
Roger, with the dialog open on an old screen when the build ships: under 1 his papers' Add calls are refused and his request is made with no papers, and he is told which papers did not go; under 2 his request has no mark, so the same; under 3 nothing changes. After the build: under 1 and 2 Roger adds in the dialog only, and legal adds later versions.

### 7. Data shape and undo
Option 1 stores nothing new; the submit call takes the papers, and each one that fails is still named with its reason while the request stays made, as today. Going back is a deploy. Option 2 adds a field to every request row; a mark left set by a submit that never finished keeps the door open for that asker until it is cleared, and dropping the field later is a data move. Option 3 changes nothing.

### 8. Law and privacy
GDPR Art. 5(1)(f) (integrity and confidentiality): under option 3 any caller can still put a lasting copy of a file's words on a client's request. Option 2's mark names no person, only a time. No message: CAN-SPAM n/a.

### 9. Pick and why
Recommended: option 1. It keeps the PM's 3B with no new stored shape, as the question he answered promised. Pre-mortem: three months later a submit with five papers is slow and one paper fails, and the whole request is rolled back. Guard: the submit run keeps today's "the rest still land" rule: the request is made, each paper that fails is named with its reason, and q.legal-document-add-a-doc-left-when-the-version-write-fails still undoes only that paper.

### 10. Proof that it works
Given Roger has no app Legal role, and Ana holds the Legal role
When Roger submits request R1 from the New Request dialog with template T1 and file F1, then calls `Legal Document | Add` for R1 with F2, and Ana calls Add for R1 with F3
Then R1 holds T1, F1 and F3, Roger's later call is refused with the reason and adds nothing, and no request row holds a new field

## q.legal-document-add-the-last-version-stored-before

```question
id: q.legal-document-add-the-last-version-stored-before
slice: slice.legal-document-every-version-editable
cases: [legal-document.open-in-editor~kind.legal-document-editor.google, legal-document.open-in-editor~kind.legal-document-editor.sharepoint, legal-comment.sync-comment~kind.legal-comment-origin.in-google, legal-comment.sync-comment~kind.legal-comment-origin.in-word, hp.word-sessions-open-at-deploy]
ask: The PM chose that only versions added from now on are editable, and versions stored today stay read only (dec.2026-11-10.only-new-versions-get-an-editable-copy). On every document, the newest version stored today holds the document's one live doc, and may have words typed into it in place. When the first new version is added on top of it, what becomes of that version?
options: [it keeps that live doc as its own editable doc, so it stays editable with the words typed into it, and the new version gets an editable doc of its own; it becomes read only like the other versions stored before, and the words typed into it are kept on it, read only, as "v<n> with edits" (legal-document.edit-in-place.r.typed-text-stays-on-its-version)]
recommended: it keeps that live doc as its own editable doc, so it stays editable with the words typed into it, and the new version gets an editable doc of its own
default_if_no_answer: it becomes read only like the other versions stored before, and the words typed into it are kept on it, read only, as "v<n> with edits" (legal-document.edit-in-place.r.typed-text-stays-on-its-version)
reference: pm:answers.md "it keeps that live doc as its own editable doc, so it stays editable with the words typed into it, and the new version gets an editable doc of its own"
reference_option: it keeps that live doc as its own editable doc, so it stays editable with the words typed into it, and the new version gets an editable doc of its own
door: one-way
door_tests:
- stored data: yes, the document's one live doc handle becomes the handle of that one version in the versions list, a new stored shape for every document already in the store
- people part way: yes, a person with that version open in Word when the build ships gets their words back into it instead of a refusal, and a person typing into it keeps typing into it after a new upload
- deletes data: no, nothing is removed
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: no, the words stay in the same live doc they are in today, and the document's delete erases it
- permissions: no, the same legal people may type into it
blocks: [legal-document.add.r.the-last-version-stored-before]
who: Sujal Aggarwal
batch: 2
status: answered
answer: Sujal Aggarwal, in chat, 2026-11-11, the recommended option: it keeps that live doc as its own editable doc, so it stays editable with the words typed into it, and the new version gets an editable doc of its own. Carried by dec.2026-11-11.the-last-stored-version-keeps-its-live-doc
```

### 1. Restate the case
Document D1 has v1 to v3 stored before the build; v3 holds the live doc with words Ana typed. Roger uploads v4 after the build. Rows: the two editor kind rows and the two comment origin rows. Hard part: hp.word-sessions-open-at-deploy.

### 2. Who is hurt, and how many
Every document already stored, 1 version each (unknown: count of documents on the tenant), and people with that version open in Word at deploy.

### 3. What the reference product does
The PM team is the reference: pm:answers.md "it keeps that live doc as its own editable doc, so it stays editable with the words typed into it, and the new version gets an editable doc of its own". The 1B answer covers the other versions stored before.

### 4. What our code does today
An upload after typing takes a "v<n> with edits" snapshot: legal-document.edit-in-place.r.typed-text-stays-on-its-version.

### 5. Options
1. The version keeps its live doc and stays editable (answered).
2. It becomes read only with a "v<n> with edits" snapshot.

### 6. Cost to people part way through
A Word session on v3 open at deploy: its words come back into v3 under 1, are refused under 2.

### 7. Data shape and undo
Under 1 the live doc handle moves to v3's entry; under 2 a snapshot is written. Both are one-way.

### 8. Law and privacy
GDPR Art. 17: v3's words stay in a live doc the document's delete erases.

### 9. Pick and why
The person's answer: option 1. See dec.2026-11-11.the-last-stored-version-keeps-its-live-doc for the pre-mortem and guard.

### 10. Proof that it works
Given D1 with v3 stored before the build holding the live doc with Ana's typed words
When Roger uploads v4
Then v3 opens editable with Ana's words, no "v3 with edits" exists, and v4 has its own editable doc

## q.legal-document-edit-in-place-burst-per-version

```question
id: q.legal-document-edit-in-place-burst-per-version
slice: slice.legal-document-every-version-editable
cases: [legal-document.edit-in-place~legal-activity.l.request, hp.edit-line-burst-key-has-no-version]
ask: Once every version is editable, an edit to an older version writes the usual edited line, naming the version (dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy). The burst rule is one line per person per document per 10 minutes. When one person edits two versions of a document within 10 minutes, is that one line or two? And does an edit to an older version set the document's last editor, as any save does today?
options: [one line per person per version per 10 minutes, so each line names one version, and the last editor is set as on any save; one line per person per document per 10 minutes as today, naming the version of its first save, and the last editor is set as on any save; one line per person per version, and only an edit to the newest version sets the last editor]
recommended: one line per person per version per 10 minutes, so each line names one version, and the last editor is set as on any save
default_if_no_answer: one line per person per document per 10 minutes as today, naming the version of its first save, and the last editor is set as on any save
reference: pm:answers.md "one line per person per version per 10 minutes, so each line names one version, and the last editor is set as on any save"
reference_option: one line per person per version per 10 minutes, so each line names one version, and the last editor is set as on any save
door: one-way
door_tests:
- stored data: yes, the Activity history line's burst lookup and its pointer now carry the version
- people part way: no, an edit burst holds nobody in a wait
- deletes data: no, nothing is removed
- sends to real people: no, an Activity line sends nothing
- money: no, nothing is charged
- law or privacy: no, the line names the same person and document as today
- permissions: no, the same people may edit
blocks: [legal-document.edit-in-place.r.one-edit-line-per-version-or-per-document]
who: Sujal Aggarwal
batch: 2
status: answered
answer: Sujal Aggarwal, in chat, 2026-11-11, the recommended option: one line per person per version per 10 minutes, so each line names one version, and the last editor is set as on any save. Carried by dec.2026-11-11.one-edit-line-per-version
```

### 1. Restate the case
Ana edits v2 then v5 of D1 within 10 minutes. One edited line or two? Row: legal-document.edit-in-place~legal-activity.l.request. Hard part: hp.edit-line-burst-key-has-no-version.

### 2. Who is hurt, and how many
Readers of a request's Activity; each person who edits two versions within 10 minutes (unknown: count on the tenant).

### 3. What the reference product does
The PM team is the reference: pm:answers.md "one line per person per version per 10 minutes, so each line names one version, and the last editor is set as on any save". 10A asks that the line name the version.

### 4. What our code does today
The burst lookup keys on document and person: be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json "str(asMap(p.ref).docId) == docId".

### 5. Options
1. One line per person per version (answered).
2. One line per person per document, as today.
3. One line per version, and only the newest sets the last editor.

### 6. Cost to people part way through
Nobody waits on a line; a burst open at deploy ends within 10 minutes.

### 7. Data shape and undo
Per-version lines stay in the history once written. One-way.

### 8. Law and privacy
n/a: no new personal data.

### 9. Pick and why
The person's answer: option 1. See dec.2026-11-11.one-edit-line-per-version.

### 10. Proof that it works
Given D1 with v2 and v5 editable
When Ana saves into v2 and 4 minutes later into v5
Then R1's Activity has two lines by Ana, one naming v2 and one naming v5

## q.legal-document-edit-in-place-a-cleared-approval-who-is-told

```question
id: q.legal-document-edit-in-place-a-cleared-approval-who-is-told
slice: slice.legal-document-every-version-editable
cases: [legal-document.edit-in-place~legal-activity.l.request, hp.edit-line-burst-key-has-no-version]
ask: Once every version is editable, an edit to an approved version clears its approval (dec.2026-11-10.an-edit-clears-a-versions-approval). What does the clear write to the request's Activity, and is anybody told?
options: [one Activity line saying that the edit cleared that version's approval, naming the version, and no message to anybody; the same line, and the approvers are told by the app's usual notice, as a withdrawn approval tells them; no line and no message: the version simply no longer shows as approved]
recommended: one Activity line saying that the edit cleared that version's approval, naming the version, and no message to anybody
default_if_no_answer: no line and no message: the version simply no longer shows as approved
reference: pm:answers.md "one Activity line saying that the edit cleared that version's approval, naming the version, and no message to anybody"
reference_option: one Activity line saying that the edit cleared that version's approval, naming the version, and no message to anybody
door: one-way
door_tests:
- stored data: yes, the request's Activity gains a new kind of history line
- people part way: yes, approvers who already approved a version find it no longer approved after an edit
- deletes data: no, this choice only adds a line
- sends to real people: no, the chosen option sends nothing; only the turned-down second option tells the approvers
- money: no, nothing is charged
- law or privacy: no, the line names the version and the editor
- permissions: no, the same people may edit and approve
blocks: [legal-document.edit-in-place.r.who-is-told-when-an-edit-clears-an-approval]
who: Sujal Aggarwal
batch: 2
status: answered
answer: Sujal Aggarwal, in chat, 2026-11-11, the recommended option: one Activity line saying that the edit cleared that version's approval, naming the version, and no message to anybody. Carried by dec.2026-11-11.a-cleared-approval-writes-one-line-and-tells-nobody
```

### 1. Restate the case
Bo approved v2 of D1; Ana types into v2 and the approval clears. What is written, and is Bo told? Row: legal-document.edit-in-place~legal-activity.l.request. Hard part: hp.edit-line-burst-key-has-no-version.

### 2. Who is hurt, and how many
Approvers of an edited version (1 or more per approval); unknown: count of approved versions on the tenant.

### 3. What the reference product does
The PM team is the reference: pm:answers.md "one Activity line saying that the edit cleared that version's approval, naming the version, and no message to anybody". 7A sets the clear itself.

### 4. What our code does today
Today an edit never touches an approval: legal-document.edit-in-place.r.an-edit-clears-the-versions-approval.

### 5. Options
1. One line, no message (answered).
2. The same line and a notice to the approvers.
3. No line and no message.

### 6. Cost to people part way through
Bo sees the line on the Activity under 1, gets a notice under 2, sees only the missing approval under 3.

### 7. Data shape and undo
A new Activity line kind under 1 and 2; a notice under 2 cannot be taken back. One-way.

### 8. Law and privacy
n/a: no message is sent and no new personal data is kept.

### 9. Pick and why
The person's answer: option 1. See dec.2026-11-11.a-cleared-approval-writes-one-line-and-tells-nobody.

### 10. Proof that it works
Given v2 of D1 approved by Bo
When Ana types into v2 and the save lands
Then v2 is no longer approved, R1's Activity has one line naming v2, and Bo has no new notice

## q.every-version-editable-approvals

```question
id: q.every-version-editable-approvals
slice: slice.legal-document-every-version-editable
cases: [legal-document.edit-in-place.k.approval-clear-on-every-save-path, hp.approval-clear-has-no-version-path]
ask: Once every version is editable, what does an edit do to that version's approval?
options: [editing an approved version clears its approval, and a waiting approval asks to restart; the approval stays]
recommended: editing an approved version clears its approval, and a waiting approval asks to restart
default_if_no_answer: the approval stays
reference: pm:answers.md "editing an approved version clears its approval, and a waiting approval asks to restart"
reference_option: editing an approved version clears its approval, and a waiting approval asks to restart
door: one-way
door_tests:
- stored data: yes, the clear rewrites the stored approval on a version (both the ap and the older approval keys of legal-document.f.versions)
- people part way: yes, approvers already asked about a version, and versions already approved, change state under people part way through an approval
- deletes data: yes, a cleared approval is a record that is removed from the version and does not come back by undoing the edit
- sends to real people: yes, a waiting approval asks to restart, and Restart approval withdraws the ask and asks the approvers again
- money: no, nothing is charged
- law or privacy: yes, an approval is a legal sign-off on contract words, and keeping it on changed words would show approval of words nobody approved
- permissions: no, the same people may edit and approve as today
blocks: [legal-document.edit-in-place.k.approval-clear-on-every-save-path]
who: the PM, Apoorva Ankit
batch: 2
status: answered
answer: Apoorva Ankit, 2026-11-10, Atlas LB-542 comment e_6af31a50fca19c09b4c26217, his words "7 A": the first option. Carried by dec.2026-11-10.an-edit-clears-a-versions-approval
```

### 1. Restate the case
Ana (legal) types one word into v2 of the Northwind NDA, which Bo approved; v3 is the newest. Row: legal-document.edit-in-place.k.approval-clear-on-every-save-path. Hard part: hp.approval-clear-has-no-version-path.

### 2. Who is hurt, and how many
Each approver (1 or more per ask) whose sign-off sits on a version later edited, and each legal person who edits it. The count of approved versions is unknown: count on the tenant.

### 3. What the reference product does
The PM team is the reference. Apoorva Ankit answered "7 A": pm:answers.md "editing an approved version clears its approval, and a waiting approval asks to restart".

### 4. What our code does today
legal-document.edit-in-place.r.an-edit-clears-the-versions-approval is decided and not built: today an edit never touches an approval.

### 5. Options
1. Editing an approved version clears its approval, and a waiting approval asks to restart.
2. The approval stays.

### 6. Cost to people part way through
An approver who approved v2: under 1 the approval goes after an edit; under 2 it stays on words they never saw. A waiting ask: under 1 the editor is asked to restart on leaving.

### 7. Data shape and undo
Option 1 writes a cleared state onto the stored approval; it comes back only by approving again. One-way.

### 8. Law and privacy
An approval is a legal sign-off on contract words. GDPR: no new personal data; CAN-SPAM n/a.

### 9. Pick and why
The person's answer: option 1 (Apoorva Ankit, 2026-11-10, "7 A"). Pre-mortem: an Apply leaves v2 approved because only typing cleared it. Guard: every save path clears, proven one by one.

### 10. Proof that it works
Given v2 of D1 approved by Bo and v3 approved by Cy
When Ana types one word into v2 and it saves
Then v2 no longer shows approved and v3 still does

## q.legal-document-edit-in-place-a-word-edit-and-an-approval

```question
id: q.legal-document-edit-in-place-a-word-edit-and-an-approval
slice: slice.legal-document-every-version-editable
cases: [legal-document.edit-in-place.k.approval-clear-on-every-save-path, hp.approval-clear-has-no-version-path]
ask: Once every version is editable, editing an approved version clears its approval (dec.2026-11-10.an-edit-clears-a-versions-approval). Today a Word edit leaves a waiting approval as it is (dec.2026-11-03.an-edit-asks-before-restarting-an-approval). When a Word session's edits come back into an approved version, does that clear its approval too?
options: [yes: a Word edit clears it, as any edit does, and nobody is asked to restart anything; no: a Word edit leaves the approval as it is, as it leaves a waiting approval]
recommended: yes: a Word edit clears it, as any edit does, and nobody is asked to restart anything
default_if_no_answer: no: a Word edit leaves the approval as it is, as it leaves a waiting approval
reference: pm:answers.md "yes: a Word edit clears it, as any edit does, and nobody is asked to restart anything"
reference_option: yes: a Word edit clears it, as any edit does, and nobody is asked to restart anything
door: one-way
door_tests:
- stored data: yes, the Word sync rewrites the stored approval on the version its file came back into
- people part way: yes, a version already approved, and a Word session open on it when the build ships, lose the approval on the next words that come back
- deletes data: yes, the cleared approval is removed from the version and does not come back by undoing the words
- sends to real people: no, the chosen option sends nothing (nobody is asked to restart, and the cleared line sends no message)
- money: no, nothing is charged
- law or privacy: yes, an approval is a legal sign-off on contract words; the other option keeps it on words changed in Word
- permissions: no, the same people may open in Word and approve as today
blocks: [legal-document.edit-in-place.k.approval-clear-on-every-save-path]
who: the PM, Apoorva Ankit
batch: 2
status: answered
answer: Sujal Aggarwal, 2026-11-11, in chat: "yes: a Word edit clears it, as any edit does, and nobody is asked to restart anything", the first option. Carried by dec.2026-11-11.a-word-edit-clears-an-approval
```

### 1. Restate the case
Roger (legal) edits approved v2 of the Northwind NDA in Word and closes the file; the words come back into v2. Row: legal-document.edit-in-place.k.approval-clear-on-every-save-path. Hard part: hp.approval-clear-has-no-version-path.

### 2. Who is hurt, and how many
Each approver (1 or more per ask) of a version later edited in Word, and each person who opens an approved version in Word. The count is unknown: count on the tenant.

### 3. What the reference product does
The PM team is the reference; the answer row says pm:answers.md "yes: a Word edit clears it, as any edit does, and nobody is asked to restart anything". It does not clash with pm:answers.md "editing in Word does not disturb a pending approval", which is about a waiting approval.

### 4. What our code does today
legal-document.edit-in-place.r.a-word-edit-and-an-approved-version is decided and not built; the Word sync never touches an approval today.

### 5. Options
1. Yes: a Word edit clears it, as any edit does, and nobody is asked to restart anything.
2. No: a Word edit leaves the approval as it is.

### 6. Cost to people part way through
An approver of v2: under 1 v2 stops showing approved once Roger's words come back; under 2 it still shows approved. A Word session open at the build: its next sync clears under 1.

### 7. Data shape and undo
Option 1 writes the cleared approval from the Word sync; it comes back only by approving again. One-way.

### 8. Law and privacy
An approval is a legal sign-off on contract words. GDPR: no new personal data; CAN-SPAM n/a: nothing is sent.

### 9. Pick and why
The person's answer: option 1 (Sujal Aggarwal, 2026-11-11). Pre-mortem: the timer sync writes the words without the clear. Guard: both Word paths clear, proven separately.

### 10. Proof that it works
Given v2 of D1 approved by Bo and Roger with v2 open in Word
When Roger changes a clause and closes the file
Then v2 no longer shows approved, and nobody is asked or told anything

## q.every-version-editable-comments

```question
id: q.every-version-editable-comments
slice: slice.legal-document-every-version-editable
cases: [legal-comment.sync-comment~kind.legal-comment-origin.in-google, legal-comment.sync-comment~kind.legal-comment-origin.in-word]
ask: Comments, once an older version can be edited. Asked in the same comment, question 5.
options: [a thread stays on its version, on its words; threads move to the newest version]
recommended: a thread stays on its version, on its words
default_if_no_answer: a thread stays on its version, on its words
reference: pm:answers.md "a thread stays on its version, on its words"
reference_option: a thread stays on its version, on its words
door: one-way
door_tests:
- stored data: no, a thread's version (legal-comment.f.version) and quote are stored as today and never change; the other option would rewrite them
- people part way: yes, comments typed into a Word file open when the build ships land on the version that file was made from, which now stays editable, and stay there
- deletes data: no, no thread is removed; the other option would move threads, not delete them
- sends to real people: no, nothing leaves the app beyond the Word sync each version's file already has
- money: no, nothing is charged
- law or privacy: no, a thread keeps the words and names it held; nobody new can read it
- permissions: no, the same people may read and write threads as today
blocks: [legal-comment.sync-comment~kind.legal-comment-origin.in-word, legal-comment.sync-comment~kind.legal-comment-origin.in-google]
who: the PM, Apoorva Ankit
batch: 3
status: answered
answer: Apoorva Ankit, 2026-11-10, Atlas LB-542 comment e_6af31a50fca19c09b4c26217, his words "5 A": the first option. Carried by dec.2026-11-10.a-thread-stays-on-its-version
```

### 1. Restate the case
Ana has thread T1 on clause 4 of v1 of the Northwind NDA; v3 is the newest. Roger types into v1's clause 4. Rows: legal-comment.sync-comment~kind.legal-comment-origin.in-word, legal-comment.sync-comment~kind.legal-comment-origin.in-google.

### 2. Who is hurt, and how many
Every person who comments on a version later edited; the request page reads 100 threads and the Word matcher 500. The count of threads on older versions is unknown: count on the tenant.

### 3. What the reference product does
The PM team is the reference. Apoorva Ankit answered "5 A": pm:answers.md "a thread stays on its version, on its words".

### 4. What our code does today
A thread's version never changes: be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json "A thread's version never changes". Book rule: legal-comment.r.a-thread-stays-on-its-version-when-it-is-edited.

### 5. Options
1. A thread stays on its version, on its words.
2. Threads move to the newest version.

### 6. Cost to people part way through
A comment typed into a Word file open at the build: under 1 it lands and stays on that file's version; under 2 it would move to the newest. Google has no session yet.

### 7. Data shape and undo
Option 1 stores nothing new. Option 2 would rewrite each thread's version, not undoable without the old values.

### 8. Law and privacy
n/a: the same words, names and readers; no erase and no message (GDPR not touched).

### 9. Pick and why
The person's answer: option 1 (Apoorva Ankit, 2026-11-10, "5 A"). Pre-mortem: an edit to the quoted paragraph loses the thread's place. Guard: the proof edits that very paragraph.

### 10. Proof that it works
Given thread T1 on clause 4 of v1 of D1, and v3 the newest
When Roger types into v1's clause 4 and it saves
Then T1 still hangs on v1, keeps its quote, and does not show on v3

## q.every-version-editable-history-and-delete

```question
id: q.every-version-editable-history-and-delete
slice: slice.legal-document-every-version-editable
cases: [legal-document.delete~legal-document.l.artifact, legal-document.delete.k.erase-stops-part-way, hp.delete-stops-after-some-erases]
ask: Once every version is editable, what does an edit of an older version write to the Activity, and what does deleting a document erase?
options: [an edit to an older version writes the usual edited line naming the version, and deleting a document erases every version's copy; something else]
recommended: an edit to an older version writes the usual edited line naming the version, and deleting a document erases every version's copy
default_if_no_answer: something else
reference: pm:answers.md "an edit to an older version writes the usual edited line naming the version, and deleting a document erases every version's copy"
reference_option: an edit to an older version writes the usual edited line naming the version, and deleting a document erases every version's copy
door: one-way
door_tests:
- stored data: yes, each Activity line now stores which version it points at, and the delete must reach a doc per version stored on legal-document.f.versions
- people part way: yes, a person with an older version open when the document is deleted finds its doc gone
- deletes data: yes, a document's delete erases every version's editable doc for good
- sends to real people: no, nothing leaves the app; the erase calls go to the platform's own doc store
- money: no, nothing is charged
- law or privacy: yes, each editable doc holds the contract's words and names, and a delete that left any copy behind would break the erase the book promises (GDPR Art. 17)
- permissions: no, the same Legal role may delete a document as today
blocks: [legal-document.delete~legal-document.l.artifact, legal-document.delete.k.erase-stops-part-way]
who: the PM, Apoorva Ankit
batch: 3
status: answered
answer: Apoorva Ankit, 2026-11-10, Atlas LB-542 comment e_6af31a50fca19c09b4c26217, his words "10 A": the first option. Carried by dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy
```

### 1. Restate the case
Ana fixes a word in v1 of the Northwind NDA; later Bo deletes the document, whose five versions each have an editable doc. Rows: legal-document.delete~legal-document.l.artifact, legal-document.delete.k.erase-stops-part-way. Hard part: hp.delete-stops-after-some-erases.

### 2. Who is hurt, and how many
Every reader of the Activity, and every person whose words or name sit in a version's doc. A delete makes 2+2N outside calls for N versions; the count of docs is unknown: count on the tenant.

### 3. What the reference product does
The PM team is the reference. Apoorva Ankit answered "10 A": pm:answers.md "an edit to an older version writes the usual edited line naming the version, and deleting a document erases every version's copy".

### 4. What our code does today
legal-document.delete.r.a-delete-erases-every-versions-editable-doc is decided and not built: today the live doc stays after the row is gone.

### 5. Options
1. The usual edited line naming the version, and a delete that erases every version's copy.
2. Something else.

### 6. Cost to people part way through
A person with v2 open during the delete: under 1 the page says its doc is gone. A delete that stops part way: under 1 the re-run finishes the rest.

### 7. Data shape and undo
Option 1 erases every version's doc for good; an erased doc cannot come back. One-way.

### 8. Law and privacy
GDPR Art. 17 (erasure): every copy of the contract's words must go with the document (legal-document.keep.for-ever). CAN-SPAM n/a.

### 9. Pick and why
The person's answer: option 1 (Apoorva Ankit, 2026-11-10, "10 A"). Pre-mortem: a run stops after two erases with the row gone. Guard: the row goes last and the re-run treats already gone as done.

### 10. Proof that it works
Given D1 with v1 to v5, each with its own doc, and a delete stopped after two erases
When the delete is run again
Then all five docs are erased and the row is gone

## q.legal-document-delete-each-versions-word-file

```question
id: q.legal-document-delete-each-versions-word-file
slice: slice.legal-document-every-version-editable
cases: [legal-document.delete~legal-document.l.artifact, legal-document.delete.k.erase-stops-part-way, hp.delete-stops-after-some-erases]
ask: Once every version is editable, each version opened in Word has its own working Word file in the request's SharePoint folder. The PM chose that deleting a document erases every version's copy. Does that take each version's working Word file out of the request's folder too, and what if someone has one open in Word at that moment?
options: [yes: each version's working Word file is deleted from the request's folder in the same run, and a session open on it ends with the file; no: the working files stay in the folder, and only the copies inside Clavia are erased]
recommended: yes: each version's working Word file is deleted from the request's folder in the same run, and a session open on it ends with the file
default_if_no_answer: no: the working files stay in the folder, and only the copies inside Clavia are erased
reference: pm:answers.md "yes: each version's working Word file is deleted from the request's folder in the same run, and a session open on it ends with the file"
reference_option: yes: each version's working Word file is deleted from the request's folder in the same run, and a session open on it ends with the file
door: one-way
door_tests:
- stored data: no, no new field is stored; the files are already named by legal-document.f.editor-file
- people part way: yes, a person with a version's file open in Word when the document is deleted loses the session
- deletes data: yes, each version's working Word file is deleted from SharePoint for good
- sends to real people: yes, the delete is a write to another system (SharePoint), which other people with folder access see
- money: no, nothing is charged
- law or privacy: yes, the Word files hold the contract's words and names, and leaving them in the folder would break the erase the PM chose (GDPR Art. 17)
- permissions: no, the same Legal role may delete a document as today
blocks: [legal-document.delete~legal-document.l.artifact, legal-document.delete.k.erase-stops-part-way]
who: the PM, Apoorva Ankit
batch: 3
status: answered
answer: Sujal Aggarwal, 2026-11-11, in chat: "yes: each version's working Word file is deleted from the request's folder in the same run, and a session open on it ends with the file", the first option. Carried by dec.2026-11-11.a-delete-removes-each-versions-word-file
```

### 1. Restate the case
Bo deletes the Northwind NDA, whose v2 and v3 each have a working Word file in the request's folder; Roger has v2's file open. Rows: legal-document.delete~legal-document.l.artifact, legal-document.delete.k.erase-stops-part-way. Hard part: hp.delete-stops-after-some-erases.

### 2. Who is hurt, and how many
Each person who can read the request's SharePoint folder, and each person with a version's file open at the delete. At most 1 file per version opened in Word; the count is unknown: count on the tenant.

### 3. What the reference product does
The PM team is the reference; the answer row says pm:answers.md "yes: each version's working Word file is deleted from the request's folder in the same run, and a session open on it ends with the file", following pm:answers.md "deleting a document erases every version's copy".

### 4. What our code does today
legal-document.delete.r.each-versions-word-file-on-delete is decided and not built; today the one Word file stays in the folder after a delete.

### 5. Options
1. Yes: each version's file is deleted in the same run, and a session open on it ends.
2. No: the files stay in the folder.

### 6. Cost to people part way through
Roger with v2's file open: under 1 his session ends with the file; under 2 he types into a file whose document is gone.

### 7. Data shape and undo
Option 1 deletes SharePoint files for good. Nothing new is stored. One-way.

### 8. Law and privacy
GDPR Art. 17 (erasure): the files hold the contract's words and names. CAN-SPAM n/a.

### 9. Pick and why
The person's answer: option 1 (Sujal Aggarwal, 2026-11-11). Pre-mortem: Roger's open session locks the file and the delete call fails. Guard: a refused file delete stops the run before the row goes, and the re-run tries again.

### 10. Proof that it works
Given D1 whose v2 and v3 each have a working Word file, and Roger with v2's file open
When Bo deletes D1
Then both files are gone from the folder, Roger's session ends, and the row goes last

## q.legal-document-download-an-edited-older-version

```question
id: q.legal-document-download-an-edited-older-version
slice: slice.legal-document-every-version-editable
cases: [legal-document.download.k.reader-copies-read-the-row-doc, hp.leaving-words-read-from-stored-copy, legal-document.download.k.signing-an-older-version, hp.older-version-cannot-be-sent-for-signature]
ask: Once every version is editable, an older version can be typed into after it was added. When somebody downloads it, attaches it to an email to the other side, or sends it for signature, which words go: the version as it stands now, with its edits, or as it was added?
options: [as it stands now, with its edits: the same words the page shows on that version, in all three; as it was added, in all three, so what leaves is always the file that came in; as it stands now for a download, and as it was added for an email or a signature]
recommended: as it stands now, with its edits: the same words the page shows on that version, in all three
default_if_no_answer: as it was added, in all three, so what leaves is always the file that came in
reference: pm:answers.md "as it stands now, with its edits: the same words the page shows on that version, in all three"
reference_option: as it stands now, with its edits: the same words the page shows on that version, in all three
door: one-way
door_tests:
- stored data: no, nothing new is kept; the words are read from each version's own editable doc
- people part way: no, nothing is built yet; a version stored before the change keeps leaving from its snapshot
- deletes data: no, nothing is removed
- sends to real people: yes, an email to the other side and a signature envelope carry the edited words, and a sent email cannot be taken back
- money: no, nothing is charged
- law or privacy: yes, the words sent to the other side are a record of a negotiation, and after a later edit the version number no longer shows them (q.legal-email-attachment-keeps-the-words-sent)
- permissions: no, the same people may download, email and send as today
blocks: [legal-document.download.k.reader-copies-read-the-row-doc, legal-document.download.k.signing-an-older-version, legal-document.download.r.an-edited-older-version-leaves-as-it-stands]
who: the PM, Apoorva Ankit
batch: 3
status: answered
answer: Sujal Aggarwal, in chat, 2026-11-11: the recommended option, pm:answers.md "as it stands now, with its edits: the same words the page shows on that version, in all three". Carried by dec.2026-11-11.an-edited-version-leaves-as-it-stands. The book's block gave the default as "wait"; here the default is the option that changes least, the words as added. For signing, Apoorva Ankit answered "8B" on Atlas LB-561 on 2026-11-11: pm:answers.md "any version, as it stands now with its edits, may be sent for signature, not only the newest"; the page is now decided by him, and it carries legal-document.download.k.signing-an-older-version. On Atlas LB-595 on 2026-11-11 he widened it to comparisons: pm:answers.md "any version may be sent for signature, comparisons included, chosen from a dropdown of versions in the send dialog"
```

### 1. Restate the case
Ana typed "two years" into v1 of the Northwind NDA after v1 was added with "one year", then downloads it, emails it, or (on the newest) sends it for signature. Row: legal-document.download.k.reader-copies-read-the-row-doc. Hard part: hp.leaving-words-read-from-stored-copy.

### 2. Who is hurt, and how many
Every person who sends out a version typed into after it was added: unknown, count on the tenant. 9 copies of the reading code must follow the answer (hp.leaving-words-read-from-stored-copy).

### 3. What the reference product does
The PM team is the reference; the answer is recorded in pm:answers.md "as it stands now, with its edits: the same words the page shows on that version, in all three".

### 4. What our code does today
An older version leaves from its snapshot and the newest from its live doc (today.md t.30): be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_4.json "boolean newestText = text && !(n < latest". Rule: legal-document.download.r.an-edited-older-version-leaves-as-it-stands.

### 5. Options
1. As it stands now, in all three.
2. As it was added, in all three.
3. As it stands now for a download, as added for an email or a signature.

### 6. Cost to people part way through
Nothing is built yet. A version stored before the change keeps leaving from its snapshot under every option. Emails already sent keep what they carried.

### 7. Data shape and undo
Option 1 keeps nothing new. Option 2 keeps the added file beside the doc. Sent emails and envelopes cannot come back under any option.

### 8. Law and privacy
GDPR: no new personal data is kept. The legal record of what was sent is asked in q.legal-email-attachment-keeps-the-words-sent. CAN-SPAM, Gmail and Yahoo rules do not apply to one-to-one emails.

### 9. Pick and why
The person's answer: option 1 (Sujal Aggarwal, 2026-11-11). Pre-mortem: one of the nine copies still reads the row's doc and sends another version's words. Guard: the proof runs every copy.

### 10. Proof that it works
Given v1 of the Northwind NDA was added with "one year" after every version became editable, and Ana has since typed "two years" into v1
When Ana downloads v1 in each format and attaches v1 to an email
Then every file reads "two years", the words the page shows on v1

## q.legal-document-run-playbook-where-a-run-is-kept

```question
id: q.legal-document-run-playbook-where-a-run-is-kept
slice: slice.legal-document-every-version-editable
cases: [legal-document.delete.k.run-contracts, hp.doc-delete-has-no-row-for-run-contracts, legal-document.run-playbook~legal-document.l.contract]
ask: Where is a playbook run on a request's document stored, and what does a document's delete do to it?
options: [as the Word add-in: the same analysis automation writes one OBJ_lb_contract per reader, document and playbook (source request, naming the document and its version) with its review clause rows, the pane does not reopen them after a reload, and a document's delete takes them with it; one shared OBJ_lb_contract per document and playbook, named on the document's contract column; nothing stored: the run's result lives in the pane only]
recommended: as the Word add-in: the same analysis automation writes one OBJ_lb_contract per reader, document and playbook (source request, naming the document and its version) with its review clause rows, the pane does not reopen them after a reload, and a document's delete takes them with it
default_if_no_answer: nothing stored: the run's result lives in the pane only
reference: pm:answers.md "a document's delete takes them with it"
reference_option: as the Word add-in: the same analysis automation writes one OBJ_lb_contract per reader, document and playbook (source request, naming the document and its version) with its review clause rows, the pane does not reopen them after a reload, and a document's delete takes them with it
door: one-way
door_tests:
- stored data: yes, a run writes OBJ_lb_contract rows in a new shape (source request, the document id and version)
- people part way: no, nothing is built yet, so nobody is part way through a run on an older version
- deletes data: yes, a document's delete takes the runs of every version with it
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, the review clause rows copy the document's clause words, which a delete must erase (GDPR Art. 17)
- permissions: no, who may run is its own decision (dec.2026-11-10.only-legal-runs-and-applies-playbooks)
blocks: [legal-document.delete.k.run-contracts, legal-document.run-playbook.r.where-a-run-is-kept]
who: the PM, Apoorva Ankit
batch: 3
status: answered
answer: as the Word add-in: the same analysis automation writes one OBJ_lb_contract per reader, document and playbook (source request, naming the document and its version) with its review clause rows, the pane does not reopen them after a reload, and a document's delete takes them with it (dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it)
```

### 1. Restate the case
Ana runs the NDA playbook on v1 of the Northwind NDA and Ben runs it on v2. Each run writes an OBJ_lb_contract naming the document and the version. Then a legal admin deletes the document. Row: legal-document.delete.k.run-contracts. Hard part: hp.doc-delete-has-no-row-for-run-contracts (runs are now made on older versions too, and no row of this slice carried the delete's cascade).

### 2. Who is hurt, and how many
Every legal person who runs a playbook on a request document: up to 200 runs a day and 20 people at once (dec.2026-11-10.request-doc-playbook-ask-load-and-cost). Run rows per document: one per reader and playbook.

### 3. What the reference product does
The PM team is the reference: pm:answers.md "a document's delete takes them with it", his answer 3A, the Word add-in's way.

### 4. What our code does today
The Word add-in keeps one contract per reader, document and playbook: fe:data/wordPlaybooks.ts "The automation keeps one contract per (reader, source 'word', document, playbook) and updates". Rule: legal-document.run-playbook.r.where-a-run-is-kept, decided by dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it.

### 5. Options
1. As the Word add-in: one OBJ_lb_contract per reader, document and playbook, taken by the document's delete.
2. One shared contract per document and playbook on the document's contract column.
3. Nothing stored: the result lives in the pane only.

### 6. Cost to people part way through
Nothing is built yet, so nobody is part way through a run on an older version. A reader who reloads loses the list on screen, as in Word.

### 7. Data shape and undo
Option 1 writes rows in the Word add-in's shape; moving them later is a data move. A document's delete removes the runs of every version for good.

### 8. Law and privacy
GDPR Art. 17: the review clause rows copy the document's words, so a document's delete must take the runs of every version.

### 9. Pick and why
The person's answer: option 1 (Apoorva Ankit, 2026-11-10, "3A"). Pre-mortem: the delete takes the runs of the newest only and leaves an older version's run rows. Guard: the delete pages every reader's contracts for the document, whatever version they name.

### 10. Proof that it works
Given Ana ran the NDA playbook on v1 and Ben on v2 of the Northwind NDA, each writing an OBJ_lb_contract with its review clause rows
When a legal admin deletes the Northwind NDA
Then no OBJ_lb_contract and no review clause row names the Northwind NDA, for v1 or v2

## q.legal-document-run-playbook-one-contract-per-version

```question
id: q.legal-document-run-playbook-one-contract-per-version
slice: slice.legal-document-every-version-editable
cases: [legal-document.run-playbook~legal-document.l.contract, hp.cards-and-runs-follow-their-version]
ask: Once every version is editable, a playbook run checks the version on show, and its OBJ_lb_contract names the document and that version. But the run record is kept one per reader, document and playbook (dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it), so Ana's run on v2 replaces the record her run on v1 wrote, and v1's results are no longer kept anywhere. Should a run record be kept per version?
options: [one run record per reader, document, version and playbook, so a run on one version never replaces another's; keep today: one per reader, document and playbook, a run on any version replaces the last]
recommended: one run record per reader, document, version and playbook, so a run on one version never replaces another's
default_if_no_answer: keep today: one per reader, document and playbook, a run on any version replaces the last
reference: pm:answers.md "the same analysis automation writes one OBJ_lb_contract per reader, document and playbook (source request, naming the document and its version)"
reference_option: keep today: one per reader, document and playbook, a run on any version replaces the last
differs_from_reference: the PM's 3A was given when a run could only check the newest version, so one record per document was one record per run target; once his 9A lets a run check any version on show, one record per document makes a run on one version wipe the results of a run on another, which 3A never asked for
door: one-way
door_tests:
- stored data: yes, the first option adds the version to the key a run record is found and updated by, a stored data shape the Word add-in's automation shares, and the records already written have no version in their key
- people part way: no, nothing is built yet, so nobody has runs on an older version; records already written stay as they are under both options
- deletes data: yes, under keep today a run on one version overwrites the review clause rows of a run on another, so that version's results are lost
- sends to real people: no, nothing leaves the app
- money: no, a run costs the same; the first option keeps more rows, up to one per version
- law or privacy: yes, the review clause rows copy the document's clause words, and the first option keeps more of them, which a document's delete must all erase (GDPR Art. 17)
- permissions: no, who may run is unchanged (dec.2026-11-10.only-legal-runs-and-applies-playbooks)
blocks: [legal-document.run-playbook~legal-document.l.contract]
who: the PM, Apoorva Ankit
batch: 4
status: answered
answer: option B, keep today: one run record per reader, document and playbook, and a run on any version replaces the last. His words: "7B" (person: Apoorva Ankit (Atlas LB-561 reply, comment e_6af403cd2a78505607dbdf2f, to e_6af402b32a78505607dbd5f0), 2026-11-11)
```

### 1. Restate the case
Ana runs the NDA playbook on v1 of the Northwind NDA; the analysis automation writes record C1 for Ana, the Northwind NDA and the NDA playbook, naming v1, with its review clause rows. She then switches to v2 and runs the same playbook. Today's key finds C1 and updates it to v2's results, so v1's results are gone from storage. Row: legal-document.run-playbook~legal-document.l.contract. Hard part: hp.cards-and-runs-follow-their-version ("A run is stored once per reader, document and playbook").

### 2. Who is hurt, and how many
Every legal person who runs the same playbook on two versions of one document: up to 200 runs a day and 20 people at once (dec.2026-11-10.request-doc-playbook-ask-load-and-cost). Records per document under the first option: up to 1 per reader, playbook and version; under keep today 1 per reader and playbook. Records already written: unknown, count on the tenant.

### 3. What the reference product does
The PM team is the reference. His 3A: pm:answers.md "the same analysis automation writes one OBJ_lb_contract per reader, document and playbook (source request, naming the document and its version)". That is keep today. His later 9A says a run works on the version on show (pm:answers.md "a run, Apply and Undo work on the version on show"), which makes runs on several versions of one document normal. 3A was answered before that, so it never weighed a run on one version replacing another's.

### 4. What our code does today
The Word add-in's automation keeps one contract per reader, document and playbook: fe:data/wordPlaybooks.ts "The automation keeps one contract per (reader, source 'word', document, playbook) and updates". The rule is legal-document.run-playbook.r.where-a-run-is-kept. The pane does not reopen a run after a reload, so today no screen reads the stored run back; the page keeps each version's last run only in its own memory (dec.2026-11-11.a-version-switch-shows-that-versions-run).

### 5. Options
1. One run record per reader, document, version and playbook: a run on one version never replaces another's (recommended).
2. Keep today: one per reader, document and playbook; a run on any version replaces the last.

### 6. Cost to people part way through
Nothing is built yet, so nobody has a run on an older version. Records already written name one version each and stay as they are under both options; under option 1 the next run on another version writes a new record beside them instead of replacing them.

### 7. Data shape and undo
Option 1 changes the key the automation finds a record by, shared with the Word add-in's runs, and keeps up to one record per version. Going back to option 2 later leaves several records per document that would need a data move to merge. Option 2 keeps the shape, but every result it replaces is gone and cannot be read back. One-way either way.

### 8. Law and privacy
GDPR Art. 17: the review clause rows copy the document's clause words. Option 1 keeps more of them, so the document's delete must take every version's records (legal-document.delete.k.run-contracts already says runs on every version go). No message is sent, so CAN-SPAM, Gmail and Yahoo rules do not apply.

### 9. Pick and why
Recommended: option 1, so that a run's stored result always matches the version it read, as the PM's 9A ties a run to its version. Pre-mortem: three months later a reader opens a run record and sees v2's results under v1's name, or the Word add-in finds two records for one document and picks the wrong one. Guard: the key names the version for request-source runs only, and the proof checks both records. Default while nobody answers: keep today, since a new key cannot be taken back once records are written with it.

### 10. Proof that it works
Given the Northwind NDA has v1 and v2, both added after every version became editable, and Ana runs the NDA playbook on v1
When Ana runs the NDA playbook on v2
Then two OBJ_lb_contract records exist for Ana, the Northwind NDA and the NDA playbook, one naming v1 with v1's review clause rows unchanged and one naming v2 with v2's

## q.legal-request-signing-where-and-what-may-be-sent

```question
id: q.legal-request-signing-where-and-what-may-be-sent
slice: slice.legal-document-every-version-editable
cases: [legal-document.download.k.signing-an-older-version, hp.older-version-cannot-be-sent-for-signature]
ask: Where can legal start a send, at which request statuses, and which version of a document may go out?
options: [the header button and each document's ⋯ menu, on any open request with the status moving on, offering only the latest non-comparison version; the header button only, and only from Negotiation; any version the sender picks, from anywhere]
recommended: the header button and each document's ⋯ menu, on any open request with the status moving on, offering only the latest non-comparison version
default_if_no_answer: the header button and each document's ⋯ menu, on any open request with the status moving on, offering only the latest non-comparison version
reference: pm:answers.md "only the latest version that isn't a comparison"
reference_option: the header button and each document's ⋯ menu, on any open request with the status moving on, offering only the latest non-comparison version
door: one-way
door_tests:
- stored data: no, nothing new is kept; the envelope, the lock flag and the document are written as today
- people part way: no, an envelope already out keeps going, and an older version was never offered before either
- deletes data: no, nothing is removed
- sends to real people: yes, the answer decides which version goes to the signers in DocuSign's emails, and an envelope sent cannot be taken back
- money: no, the same envelopes as today
- law or privacy: yes, the version sent is the one the signers bind themselves to by e-signature
- permissions: no, who presses Send stays legal-request.r.the-assignee-and-legal-admins-send-and-manage
blocks: [legal-document.download.k.signing-an-older-version]
who: the PM, Apoorva Ankit
batch: 4
status: answered
answer: Apoorva Ankit, 2026-11-03, the recommended option: pm:answers.md "both the header button and Send for Signature in each document's ⋯ menu" and pm:answers.md "only the latest version that isn't a comparison". Carried by dec.2026-11-03.a-send-starts-in-two-places-and-offers-only-the-latest. The book's block marked it two-way; the decision review (rv1.01) found it one-way, so it is recorded here as answered by the person. For this feature it is overridden by the PM's answer 8B of 2026-11-11 (dec.2026-11-11.an-edited-version-leaves-as-it-stands): any version that is not a comparison may be sent, as it stands now, and the row legal-document.download.k.signing-an-older-version is carried by that decision. On Atlas LB-595 on 2026-11-11 Apoorva Ankit answered the version part again, for every document: pm:answers.md "any version may be sent for signature, comparisons included, chosen from a dropdown of versions in the send dialog"; his words "no, the version should be a chosable dropdown in the modal" and, to "also comparision ones ?", "yes". The send dialog and the any-version send are LB-595's build, which goes first
```

### 1. Restate the case
Ana typed into v1 of the Northwind NDA, and v2 is the newest. She looks for Send for signature on v1. Which version may go to the signers? Row: legal-document.download.k.signing-an-older-version. Hard part: hp.older-version-cannot-be-sent-for-signature.

### 2. Who is hurt, and how many
Every sender (the assignee or a legal admin) and each signer of an envelope: count of sends unknown, count on the tenant. Under the answer 0 envelopes carry an older version.

### 3. What the reference product does
The PM team is the reference: pm:answers.md "only the latest version that isn't a comparison". The every-version-editable request asks for every action on every version, but never asked to lift this; the 3 Nov answer names the version and is the rule.

### 4. What our code does today
The signing automation refuses every version but the latest: be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_16.json "can only be sent at its latest version, v". Book rule: legal-request.r.a-send-starts-two-places-on-any-open-request.

### 5. Options
1. Header button and each document's ⋯ menu, any open request, only the latest non-comparison version (the PM's answer).
2. Header button only, only from Negotiation.
3. Any version the sender picks, from anywhere.

### 6. Cost to people part way through
An envelope already out keeps going under every option. Under the answer a person with an older version on show finds no Send for signature for it, as today.

### 7. Data shape and undo
Nothing new is kept under the answer. Option 3 would let an older version carry the signed copy, which envelopes already sent could not take back.

### 8. Law and privacy
The version sent is what signers bind themselves to by e-signature, a legal choice the PM made. No new personal data is shared (GDPR). DocuSign's emails are one-to-one, not bulk mail under CAN-SPAM, Gmail or Yahoo rules.

### 9. Pick and why
The person's answer: option 1 (Apoorva Ankit, 2026-11-03), which today's code already does. Pre-mortem: someone reads "every action on every version" and offers Send for signature on v1. Guard: the download rule's sentence says only the newest is sent, and the proof checks the refusal.

### 10. Proof that it works
Given the Northwind NDA has v1 and v2, both added after every version became editable, and v2 is the newest and not a comparison
When Ana opens v1's ⋯ menu, and when she calls the send for v1 directly
Then v1's menu shows no Send for signature, the direct call is refused, no envelope is made, and Send for signature on v2 sends v2 as it stands

## q.legal-document-delete-when-a-copy-cannot-be-erased

```question
id: q.legal-document-delete-when-a-copy-cannot-be-erased
slice: slice.legal-document-every-version-editable
cases: [legal-document.delete.k.copy-cannot-be-erased]
ask: Once every version is editable, deleting a document must erase every version's own editable doc, and whether the platform can erase a doc at all is not proven (o.06). If a version's editable copy cannot be fully erased, what does the delete do?
options: [blank its words: the delete overwrites the copy with nothing and then takes the row; refuse the delete: the document is not deleted, and the person is told why, until a full erase is possible; leave the copy unreachable: the row goes and the copy stays on the platform with nothing naming it]
recommended: refuse the delete: the document is not deleted, and the person is told why, until a full erase is possible
default_if_no_answer: refuse the delete: the document is not deleted, and the person is told why, until a full erase is possible
reference: pm:answers.md "deleting a document erases every version's copy"
reference_option: refuse the delete: the document is not deleted, and the person is told why, until a full erase is possible
door: one-way
door_tests:
- stored data: no, nothing new is stored under any option
- people part way: no, a delete takes effect in one call and holds nobody in a wait
- deletes data: yes, the options decide whether a delete erases part of a document's copies, all of them, or none until it can
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, under the first and third options a copy of the words, or its traces on the platform, could outlive the delete (GDPR Art. 17)
- permissions: no, who may delete is unchanged (legal-document.delete.r.only-legal-may-delete)
blocks: [legal-document.delete.k.copy-cannot-be-erased]
who: the PM, Apoorva Ankit
batch: 4
status: answered
answer: option B, refuse the delete: if the platform cannot fully erase a version's editable copy, deleting the document is refused until a full erase is possible. His words: "9B" (person: Apoorva Ankit (Atlas LB-561 reply, comment e_6af403cd2a78505607dbdf2f, to e_6af402b32a78505607dbd5f0), 2026-11-11)
```

### 1. Restate the case
Ana deletes the Northwind NDA on RQ-1750, whose v1 to v3 were added after every version became editable, each with its own editable doc. The platform's erase call is not proven (o.06). Row: legal-document.delete.k.copy-cannot-be-erased. The question was asked in the same LB-561 round, after answer 2A made the erase call a precondition of the add too.

### 2. Who is hurt, and how many
Every legal person who deletes a document with per-version copies before the erase call is proven: unknown, count on the tenant (0 today, nothing is built). The client whose words are in the copies.

### 3. What the reference product does
The PM team is the reference. pm:answers.md "deleting a document erases every version's copy": a delete that cannot erase every copy cannot keep that promise, so refusing it is the option that keeps it whole.

### 4. What our code does today
The platform door takes no erase: be:entities/WORKFLOW_DEFINITION/6adf4d01dc9159704c386e3d_0.json "method must be GET, POST or PUT". The delete erases no doc today (legal-document.delete.r.a-delete-erases-every-versions-editable-doc, not built yet).

### 5. Options
1. Blank its words: overwrite the copy with nothing, then take the row.
2. Refuse the delete, with the reason, until a full erase is possible (recommended).
3. Leave the copy unreachable: the row goes, the copy stays with nothing naming it.

### 6. Cost to people part way through
Nobody is part way: a delete is one call. Under 2 a person typing into a version, or a Word session, carries on, since nothing is removed.

### 7. Data shape and undo
Under 2 nothing is erased or stored, and a refused delete can be run again later. Under 1 and 3 what is erased or stranded cannot come back.

### 8. Law and privacy
GDPR Art. 17: under 1 the platform may keep the doc's history of earlier words; under 3 the whole copy outlives the delete. Under 2 no copy outlives a delete. No message is sent: CAN-SPAM n/a.

### 9. Pick and why
Recommended: option 2, the only one that keeps the PM's erase promise. Pre-mortem: three months later o.06 is still unproven and nobody can delete a new document. Guard: the build proves the erase call first, and the refusal says why.

### 10. Proof that it works
Given RQ-1750's Northwind NDA has v1 to v3, all added after every version became editable, and the platform's erase call for a doc is not available
When Ana deletes the Northwind NDA and confirms
Then the delete is refused with the reason, and the NDA, its three versions, their editable docs and its threads are all still there
