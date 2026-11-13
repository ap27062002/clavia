---
id: dec.2026-11-11.nothing-is-added-when-a-versions-doc-cannot-be-made
kind: decision
title: When a version's editable doc cannot be made, nothing is added and the person is told why
status: agreed
---

# When a version's editable doc cannot be made, nothing is added and the person is told why

## 1. Question
Once every version is editable, adding a version stores its file and then makes its own editable doc. If the file is stored and the editable doc cannot be made (the doc call fails, or the .docx has no words in it), what happens? A comparison, a PDF and the signed PDF DocuSign adds never get a doc by design and are not part of this question.

## 2. Choice

```decision
id: dec.2026-11-11.nothing-is-added-when-a-versions-doc-cannot-be-made
slice: slice.legal-document-every-version-editable
question: Once every version is editable, adding a version stores its file and then makes its own editable doc. If the file is stored and the editable doc cannot be made (the doc call fails, or the .docx has no words in it), what happens?
options: [nothing is added: an existing document gets no new version and a new document is not made, the person is told the version could not be added and why (for an empty file, that it has no text) and may try again, and a comparison, a PDF and DocuSign's signed PDF are added as today; the version is added read only with its stored file named on it, with a line saying it could not be made editable; keep today: the version is added with no editable doc, its stored file named on it and its text cut at 200,000 characters]
chosen: nothing is added: an existing document gets no new version and a new document is not made, the person is told the version could not be added and why (for an empty file, that it has no text) and may try again, and a comparison, a PDF and DocuSign's signed PDF are added as today
reason: the PM's answer 1A: pm:answers.md "nothing is added: no version names the stored file, the person is told the version could not be added and why, and may try again"
door: one-way
decided_by: person: Apoorva Ankit, 2026-11-11
date: 2026-11-11
answers: [q.legal-document-add-a-versions-editable-doc-cannot-be-made]
cases: [legal-document.add.k.empty-file, hp.half-made-add-leaves-orphans, hp.failed-doc-falls-back-to-cut-text, hp.empty-file-makes-an-empty-version]
row_answer: block
changes: [legal-document.add.r.a-versions-editable-doc-cannot-be-made, legal-document.add.k.empty-input]
rule_text:
- legal-document.add.r.a-versions-editable-doc-cannot-be-made: **If** the file of a new version, or of a new document's first version, is stored but its own editable doc cannot be made (the doc call fails, or the .docx has no words in it), **then the system shall** add nothing: an existing document **shall** get no new version and a new document **shall not** be made, no version **shall** name the stored file, and the person **shall** be told the version could not be added and why (for an empty file, that it has no text) and may try again; what the run already made is removed as legal-document.add.r.a-failed-add-removes-what-it-made says. A comparison, a PDF and the signed PDF DocuSign adds get no editable doc by design and are added as today. Not built yet: today the version is added with no editable doc and its text cut at 200,000 characters.
reference: pm:answers.md "nothing is added: no version names the stored file, the person is told the version could not be added and why, and may try again"
reference_option: nothing is added: an existing document gets no new version and a new document is not made, the person is told the version could not be added and why (for an empty file, that it has no text) and may try again, and a comparison, a PDF and DocuSign's signed PDF are added as today
door_tests:
- stored data: no, the versions list keeps its shape; the pick writes no entry where today one is written
- people part way: no, an add runs at once and holds nobody in a wait
- deletes data: no, this pick erases nothing; what becomes of the stored file and a doc already made is dec.2026-11-11.a-failed-add-removes-what-it-made
- sends to real people: no, the message is shown on the screen and nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, the stored file holds the contract's words and is named by no version, so no document or request delete reaches it unless the same run removes it (GDPR Art. 17); the PM answered that too (q.legal-document-add-a-doc-left-when-the-version-write-fails)
- permissions: no, the same people may add
may_change_if: the PM wants a version whose doc cannot be made kept read only instead
```

## 3. Why
Apoorva Ankit answered "1A" on Atlas LB-561 on 2026-11-11 (comment e_6af403cd2a78505607dbdf2f), the recommended option. The rule that carries it is legal-document.add.r.a-versions-editable-doc-cannot-be-made; the case of an empty .docx, which pointed at the deleted-document rule, now points at it too (legal-document.add.k.empty-input). He answered the twin question about what the run already made in the same reply (dec.2026-11-11.a-failed-add-removes-what-it-made).

### 1. Restate the case
Roger uploads v5 to document D1 on request R1 after the build, or uploads a new document D2. The file is stored, then the call that makes its own editable doc fails, or the file is an empty .docx with no words to make a doc from. Row: legal-document.add.k.empty-file. Hard parts: hp.half-made-add-leaves-orphans, hp.failed-doc-falls-back-to-cut-text, hp.empty-file-makes-an-empty-version.

### 2. Who is hurt, and how many
Each person whose upload meets a failed doc call or an empty file, 1 stored file per failed try (unknown: count of failed doc calls on the tenant). Under today's way every later reader of D1 gets a v5 that cannot be typed into, its text cut at 200,000 characters with no message; under the pick none does.

### 3. What the reference product does
The PM team is the reference. Apoorva Ankit's answer: pm:answers.md "nothing is added: no version names the stored file, the person is told the version could not be added and why, and may try again". It agrees with his earlier rule for a half-done create: pm:answers.md "undo everything and tell the person the submission failed".

### 4. What our code does today
When the doc call fails, the add still records the version and keeps cut text: be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json "if (!docOk && txt) version.text = txt.take(200000)" (today.md t.41). Book rule: legal-document.add.r.a-versions-editable-doc-cannot-be-made, unknown until this answer.

### 5. Options
1. Nothing is added; a new document is not made; the person is told why and may try again; comparisons, PDFs and signed PDFs are added as today (the PM's pick).
2. The version is added read only with its file named on it and a line saying it could not be made editable.
3. Keep today: added with no editable doc, its file named on it, its text cut at 200,000 characters.

### 6. Cost to people part way through
Nobody is part way: an add runs at once. Roger, mid-upload, sees the reason and uploads again. Versions already added with cut text stay as they are.

### 7. Data shape and undo
No option changes the versions list's shape. Under the pick nothing is written for a failed add. Going back to option 3 later is a code change; nothing stored needs a move.

### 8. Law and privacy
GDPR Art. 17: under this pick alone the stored file would be out of reach of any delete; the PM's answer 2A removes it in the same run (dec.2026-11-11.a-failed-add-removes-what-it-made), so no copy outlives the add. No message leaves the app: CAN-SPAM n/a.

### 9. Pick and why
Option 1, the PM's answer: every version stays editable, and a failed add says so instead of leaving a cut, read-only version. Pre-mortem: three months later a long contract fails every time and Roger cannot add it at all. Guard: the message says why, and the proof checks a long .docx makes its doc.

### 10. Proof that it works
Given document D1 on request R1 with v1 to v4, and the platform's doc call set to fail
When Roger uploads a .docx as a new version, then an empty .docx, then a new document D2, and DocuSign adds a signed PDF to D1
Then D1 still has v1 to v4 plus the signed PDF as v5, no D2 exists, no version holds cut text, and Roger is told each time that the file could not be added and why, the empty one that it has no text
