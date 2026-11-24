---
id: legal-repository-import.check
kind: action
thing: legal-repository-import
verb: domain
title: Check an incoming file, and add it only if it is signed by all and readable
feature: feat.repository-add.scope.checks
who_may: [actor.lawyer, actor.legal-admin, actor.docusign-connect]
started_from: []
started_by: [legal-repository-import.add-from-device, legal-repository-import.add-from-connection, legal-repository-import.add-signed-in-clavia, legal-repository-import.retry]
touches: [legal-repository-import.l.document]
writes_fields: [legal-repository-import.f.step, legal-repository-import.f.state, legal-repository-import.f.reason, legal-repository-import.f.document, legal-repository-import.f.file]
writes_history: []
edits_kinds: []
reads: [legal-repository-document]
ours: no-code-yet
status: draft
old_ids: []
---

# Check an incoming file, and add it only if it is signed by all and readable

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-repository-import-check.md](../../answers/legal-repository-import-check.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Every import the three adds make runs through the checks, one step after another, while it is In
process: reading the file, recognising text in scans, checking signatures, checking for duplicates,
matching type and counterparty, and extracting fields. A file that is not signed by all its parties,
or cannot be read, is Not added, with its reason in the uploader's Upload details, and nothing of it
is kept (legal-repository-import.r.a-file-not-added-keeps-nothing). A file that passes starts
legal-repository-document.add when its batch ends, which makes the document, and the import is Added. A duplicate is
never a reason to refuse: it is added under a numbered name by legal-repository-document.add.
Nothing of this is built yet.

The steps call outside programs: actor.ocr, actor.signature-check, actor.type-matcher and
actor.field-extractor. What the type matcher and the field extractor decide is the document's
(legal-repository-document.r.type-is-matched-once-at-50-percent,
legal-repository-document.r.a-read-name-takes-the-matching-name-in-use,
legal-repository-field.r.the-ai-decides-which-fields).

## 2. Rules

#### legal-repository-import.check.r.the-six-steps-in-order · The file moves through six steps, each shown as it starts
**When** an import is In process, **the system shall** run it through "Reading files", "Recognising text in scans", "Checking signatures", "Checking for duplicates", "Matching type and counterparty" and "Extracting fields", in that order, and write each step on the import as it starts, so the corner card can show the name of the one step the batch has reached (legal-repository-import.r.progress-is-one-card-per-batch); the card shows no "Step <n> of 6".

```rule
id: legal-repository-import.check.r.the-six-steps-in-order
ears: event
uses: [legal-repository-import.f.step]
cases: [time]
states: [legal-repository-import.s.in-process, legal-repository-import.s.mid-check]
status: decided
decision: dec.2026-11-17.upload-adds-files-one-by-one
questions: []
examples: [legal-repository-import.check.x.alpen-msa-passes]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Reading files"
  - pm:request-2026-11-12-repository.md "Checking signatures"
  - pm:request-2026-11-12-repository.md "Checking for duplicates"
  - pm:request-2026-11-12-repository.md "Matching type and counterparty"
  - pm:request-2026-11-12-repository.md "Extracting fields"
  - pm:request-2026-11-12-repository.md "The steps it moves through:"
  - pm:request-2026-11-12-repository.md "Recognising text in scans"
  - pm:request-2026-11-12-repository.md "Every file from an upload, SharePoint or Google Drive goes through these checks before it is added."
  - pm:request-2026-11-15-repository-upload-corner.md "Only the current step, with a spinning indicator, and “Step X of 6” beside it."
```

Ours (`ours: yes`): the step a batch has reached is the earliest step any of its files is still in.


#### legal-repository-import.check.r.not-signed-by-all-is-not-added · A file not signed by all its parties is not added
**If** legal-repository-import.c.signed-by-all does not hold (a party's signature is missing, a signature block is empty, the file is an unsigned draft, or it has neither e-signature evidence nor signatures), **then the system shall** not add it, set it Not added with the reason not-signed, shown as "Not signed by all parties", so that it is listed in Upload details under Not signed by all parties when the batch ends

```rule
id: legal-repository-import.check.r.not-signed-by-all-is-not-added
ears: unwanted
uses: [legal-repository-import.c.signed-by-all, legal-repository-import.f.reason]
cases: [bad-input]
states: [legal-repository-import.s.not-added]
status: decided
decision: dec.2026-11-12.only-signed-files-enter-with-no-override
questions: []
examples: [legal-repository-import.check.x.an-empty-signature-block, legal-repository-import.check.x.a-scan-with-no-certificate]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Any anomaly (a party's signature missing, an empty signature block, an unsigned draft)"
  - pm:request-2026-11-12-repository.md "was not added: it is not signed by all parties."
  - pm:request-2026-11-12-repository.md "It wont pass and wont get uploaded, without e-signatures or signatures we wont allow the to sit in Repository, and so no override option appears"
  - pm:request-2026-11-15-repository-upload-corner.md "A party that needs to sign has not signed. Unsigned or partly signed files are not added."
```

dec.2026-11-12.only-signed-files-enter-with-no-override records the answer. A file passes on
e-signature evidence, or on a signature found for every party that must sign
(legal-repository-import.c.signed-by-all).

#### legal-repository-import.check.r.no-one-overrides-a-refusal · No one may add a file the check refused
**The system shall** offer no one, a Legal Admin included, any way to add a file the check refused: no override control and no call that skips a check. A retry is a new attempt checked in full (legal-repository-import.check.r.a-retry-is-checked-in-full).

```rule
id: legal-repository-import.check.r.no-one-overrides-a-refusal
ears: ubiquitous
uses: [legal-repository-import.c.signed-by-all]
cases: [who-may]
states: [legal-repository-import.s.not-added]
status: decided
decision: dec.2026-11-12.only-signed-files-enter-with-no-override
questions: []
examples: [legal-repository-import.check.x.an-admin-cannot-override]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "we wont allow the to sit in Repository"
  - pm:request-2026-11-12-repository.md "and so no override option appears"
```

#### legal-repository-import.check.r.a-retry-is-checked-in-full · A retried file goes through every check again, the signature check included
**When** a retried file comes in (legal-repository-import.retry), **the system shall** run it through every step from the first, the signature check included, as for any new file, and add it only if it passes.

```rule
id: legal-repository-import.check.r.a-retry-is-checked-in-full
ears: event
uses: [legal-repository-import.f.step, legal-repository-import.c.signed-by-all]
cases: []
states: [legal-repository-import.s.in-process, legal-repository-import.s.mid-check]
status: decided
decision: dec.2026-11-15.upload-in-the-corner-with-upload-details
questions: []
examples: [legal-repository-import.check.x.a-retried-scan-is-checked-again]
proofs: []
sources:
  - pm:request-2026-11-13-repository-failed-files.md "Every check again"
  - pm:request-2026-11-12-repository.md "Every file from an upload, SharePoint or Google Drive goes through these checks before it is added."
```

#### legal-repository-import.check.r.unreadable-is-not-added · A file that cannot be read is not added
**If** legal-repository-import.c.readable does not hold (the file is damaged, cannot be opened, is empty, is password-protected, or its text cannot be read), **then the system shall** not add it and set it Not added with the reason unreadable, so that it is listed in Upload details under Could not be read when the batch ends

```rule
id: legal-repository-import.check.r.unreadable-is-not-added
ears: unwanted
uses: [legal-repository-import.c.readable, legal-repository-import.f.reason]
cases: [bad-input, empty-input]
states: [legal-repository-import.s.not-added]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-import.check.x.an-empty-file]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "A file that cannot be opened or read is not added."
  - pm:request-2026-11-12-repository.md "could not be read."
  - pm:request-2026-11-15-repository-upload-corner.md "The file is damaged, empty or password-protected."
```

#### legal-repository-import.check.r.a-pass-starts-the-add · A file that passes every check becomes a document
**When** every check passes, **the system shall** start legal-repository-document.add with the import at once, while the rest of its batch is still being checked, though no list shows the document until the batch ends (legal-repository-import.r.passed-files-are-added-together-at-the-end), then set the import Added, holding the new document's id and no longer holding the file, which is now the document's.

```rule
id: legal-repository-import.check.r.a-pass-starts-the-add
ears: event
uses: [legal-repository-import.f.state, legal-repository-import.f.document, legal-repository-import.f.file]
cases: [same-time]
states: [legal-repository-import.s.added]
status: decided
decision: dec.2026-11-17.upload-adds-files-one-by-one
questions: []
examples: [legal-repository-import.check.x.alpen-msa-passes, legal-repository-import.check.x.two-duplicates-finish-together]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Each file goes through the checks in 10.4. Only files that pass are added."
  - pm:request-2026-11-12-repository.md "Duplicates are allowed, and named apart"
  - pm:request-2026-11-15-repository-upload-corner.md "Nothing from that upload is added."
```

#### legal-repository-import.check.r.a-file-already-past-retention-is-added-with-a-warning · A file already past its 7 years is added, then warned of on the progress card
**When** a file passes and the document it becomes has already passed its 7 years, as legal-repository-document.c.past-seven-years tests with the 24 hours left aside, **the system shall** still add it and then, after adding, show on its line of the uploader's progress card "<file name> was added, but it is past the 7-year keep: it will be erased in 24 hours."; the card asks for nothing, and the person does nothing to let it go on.

```rule
id: legal-repository-import.check.r.a-file-already-past-retention-is-added-with-a-warning
ears: event
uses: [legal-repository-document.c.past-seven-years, legal-repository-import.f.state]
cases: [time]
states: [legal-repository-import.s.added, legal-repository-document.s.past-retention]
status: removed
decision: dec.2026-11-13.an-old-upload-is-erased-after-a-day
questions: []
examples: []
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "After adding"
  - pm:request-2026-11-12-repository.md "lets keep it 7 years long after expiry for now (might change later or can be configurable)"
  - pm:request-2026-11-12-repository.md "Warn and if user still does it, delete it the next day (basically 24 hours, show the warnong accordingly)"
```

Removed on 2026-11-15 (dec.2026-11-15.upload-in-the-corner-with-upload-details): the card shows no 7-year warning (pm:request-2026-11-15-repository-upload-corner.md "Drop the warning"); such a file is still added and erased 24 hours later (legal-repository-document.r.a-newly-due-document-waits-a-day).

The erase itself, a day after the add, is legal-repository-document.r.a-newly-due-document-waits-a-day,
carried out by legal-repository-document.erase-after-retention. A person who does not want it kept
for that day can delete it (legal-repository-document.delete).

#### legal-repository-import.check.r.a-clavia-file-skips-the-signature-check · A Clavia-signed file skips the signature check
**While** an import's source is Clavia, **the system shall** skip the signature check, since DocuSign's completion already shows every signer signed, and still run every other step.

```rule
id: legal-repository-import.check.r.a-clavia-file-skips-the-signature-check
ears: state
uses: [legal-repository-import.f.source, legal-repository-import.c.signed-by-all]
cases: []
states: [legal-repository-import.s.in-process]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-import.check.x.a-clavia-nda]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "No need as we are fetching the status and then uploading"
  - pm:request-2026-11-12-repository.md "Every file from an upload, SharePoint or Google Drive goes through these checks before it is added."
  - pm:request-2026-11-12-repository.md "It goes through the same extraction as any other document."
```

#### legal-repository-import.check.r.a-step-that-fails · A step that fails, or an add that fails, is tried once more
**If** a step, or the add it starts, fails, is refused or has not answered within 5 minutes, **then the system shall** try it once more, and if it fails again, or again has not answered within 5 minutes, set the import Not added with the reason unreadable, shown as "Could not be read" and keep nothing of it, with no document left half made; its batch then ends as any batch ends, with the finished card (legal-repository-import.r.the-finished-card), and never with "Upload cancelled. Nothing was added.", which only Cancel shows (legal-repository-import.r.cancel-adds-nothing).

```rule
id: legal-repository-import.check.r.a-step-that-fails
ears: unwanted
uses: [legal-repository-import.f.reason, legal-repository-import.f.state]
cases: [call-fails, part-done, outside]
states: [legal-repository-import.s.mid-check, legal-repository-import.s.not-added]
level: edge
status: decided
decision: dec.2026-11-24.a-step-with-no-answer-for-5-minutes-is-tried-once-more
questions: []
examples: [legal-repository-import.check.x.the-ocr-times-out]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "A file that cannot be opened or read is not added."
  - pm:answers.md "After a set time the file is marked Not added, under Could not be read, and the upload ends with its finished card"
  - pm:answers.md "C (or maybe lesser), leave that decision to the dev team"
  - pm:answers.md "5 minutes at most, then one more try, so Not added after about 10 minutes"
```

#### legal-repository-import.check.r.what-the-outside-programs-may-keep · The outside programs read a file and keep nothing of it
**When** a step sends the file, or text read from it, to an outside program (OCR, the signature check, the type matcher, the field extractor), **the system shall** send it only to the AI service the company already uses for Legal Brain, and that service shall keep nothing of it once it answers; the type matcher gets the eight fixed types, the same on every install, and the matcher of names gets the stored counterparty names.

```rule
id: legal-repository-import.check.r.what-the-outside-programs-may-keep
ears: event
uses: [legal-repository-import.f.file]
cases: [outside, outside-value]
states: [legal-repository-import.s.mid-check]
status: unknown
decision: none
questions: [q.legal-repository-import-what-the-ai-keeps]
examples: [legal-repository-import.check.x.what-the-matcher-gets]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "AI that reads text and images (LLM / VLM)"
  - pm:request-2026-11-12-repository.md "For Template we would have seven hard coded for now, Mutual NDA, One-way NDA, MSA, DPA, SoW, Order Form, Notice of Non-renewal."
```

## 3. Examples

```example
id: legal-repository-import.check.x.alpen-msa-passes
rules: [legal-repository-import.check.r.the-six-steps-in-order, legal-repository-import.check.r.a-pass-starts-the-add]
case: pass
states: [legal-repository-import.s.mid-check, legal-repository-import.s.added]
given:
  - Priya uploaded "Alpen MSA.pdf", signed by both parties with a DocuSign certificate
when: its checks run
then:
  - the corner card shows each of the six steps in order, then "Processing completed" and "All 1 file added"
  - the document "Alpen MSA" is made as soon as it passes, and joins her list when the upload ends
  - read back: Ravi, another Legal user, opens the Repository and sees "Alpen MSA" with Source Device upload
proof: none
```

```example
id: legal-repository-import.check.x.an-empty-signature-block
rules: [legal-repository-import.check.r.not-signed-by-all-is-not-added]
case: bad-input
states: [legal-repository-import.s.not-added]
given:
  - Priya uploads "Vendor MSA.docx"; the company has signed it and the vendor's signature block is empty
when: the check reaches Checking signatures
then:
  - the card reads "0 of 1 file added · 1 failed", and Upload details lists "Vendor MSA.docx" under "Not signed by all parties · 1 document failed", with no retry
  - no document is made, and nothing of the file is kept
proof: none
```

```example
id: legal-repository-import.check.x.a-scan-with-no-certificate
rules: [legal-repository-import.check.r.not-signed-by-all-is-not-added]
case: bad-input
states: [legal-repository-import.s.added]
given:
  - "Birch NDA.pdf" is a scan with no e-signature certificate, and both signature blocks hold a hand signature
when: its checks run
then:
  - the signature check finds a signature for each party, and the file goes on
proof: none
```

```example
id: legal-repository-import.check.x.an-admin-cannot-override
rules: [legal-repository-import.check.r.no-one-overrides-a-refusal]
case: who-may
states: [legal-repository-import.s.not-added]
given:
  - Ravi, a Legal Admin, uploaded "Orion SOW.pdf", and it was Not added, "Not signed by all parties"
when: he looks at the corner card and at the file's place in the list
then:
  - no control offers to add it anyway or to check it again
  - his only way is to upload a fully signed copy
proof: none
```

```example
id: legal-repository-import.check.x.a-retried-scan-is-checked-again
rules: [legal-repository-import.check.r.a-retry-is-checked-in-full]
case: retry
states: [legal-repository-import.s.mid-check]
given:
  - "Scan 0412.pdf" could not be read the first time, and Priya presses Retry
when: the retried file comes in
then:
  - it goes through Reading files, Recognising text in scans, Checking signatures, Checking for duplicates, Matching type and counterparty and Extracting fields again
  - read back: once it passes, the list shows "Scan 0412" as a document
proof: none
```

```example
id: legal-repository-import.check.x.an-empty-file
rules: [legal-repository-import.check.r.unreadable-is-not-added]
case: empty-input
states: [legal-repository-import.s.not-added]
given:
  - Priya uploads "Lease.pdf", a file of 0 bytes
when: the check reaches Reading files
then:
  - the card reads "0 of 1 file added · 1 failed", and Upload details lists "Lease.pdf" under "Could not be read · 1 document failed", with its retry icon
proof: none
```

```example
id: legal-repository-import.check.x.two-duplicates-finish-together
rules: [legal-repository-import.check.r.a-pass-starts-the-add]
case: same-time
states: [legal-repository-import.s.added]
given:
  - "Alpen MSA" with counterparty Alpen Bank AG and type MSA is already a document
  - Priya's batch holds two more copies of the same file
when: both copies pass their checks within the same second
then:
  - each starts its own add, and the numbering of the two duplicates is legal-repository-document.add's
  - read back: the list shows three documents, "Alpen MSA", "Alpen MSA (1)" and "Alpen MSA (2)"
proof: none
```


```example
id: legal-repository-import.check.x.a-clavia-nda
rules: [legal-repository-import.check.r.a-clavia-file-skips-the-signature-check]
case: state
states: [legal-repository-import.s.in-process]
given:
  - a Clavia import "Birch NDA" came from a DocuSign envelope every signer completed
when: its checks run
then:
  - no Checking signatures step runs for it; the other five run
  - read back: once Added, the list shows "Birch NDA" with Source Clavia
proof: none
```

```example
id: legal-repository-import.check.x.the-ocr-times-out
rules: [legal-repository-import.check.r.a-step-that-fails]
case: call-fails
states: [legal-repository-import.s.mid-check, legal-repository-import.s.not-added]
given:
  - "Scan 0412.pdf" is at Recognising text in scans, and the OCR program does not answer, twice
when: the second try has had no answer for 5 minutes, about 10 minutes after the step began
then:
  - Upload details lists the file under Could not be read
  - the card reads Processing completed, and "Upload cancelled. Nothing was added." never shows
  - no document and no custom field is left behind
proof: none
```

```example
id: legal-repository-import.check.x.what-the-matcher-gets
rules: [legal-repository-import.check.r.what-the-outside-programs-may-keep]
case: outside
states: [legal-repository-import.s.mid-check]
given:
  - "Kestrel DPA.docx" reaches Matching type and counterparty
when: the type matcher is called
then:
  - it is given the file's text and the eight types, Mutual NDA to Other, and nothing else
  - read back: a request to the AI service the next day for that file's text finds nothing kept
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-repository-import.check~legal-repository-import.l.document | legal-repository-import.l.document | keep | the document the add has just made is not changed by the check; the import only points at it from then on | legal-repository-import.check.r.a-pass-starts-the-add | decided | see legal-repository-import.check.r.a-pass-starts-the-add |

## 5. People part way through
None: no reach row names a part-way state of an import. The file this action checks is the one in
legal-repository-import.s.mid-check, and the rules above say how it leaves: Added or Not added.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-repository-import.check.k.same-time | same-time | legal-repository-import.check.x.two-duplicates-finish-together |
| legal-repository-import.check.k.copy | copy | n/a: the check copies nothing; the add moves the file from the import to the document |
| legal-repository-import.check.k.outside | outside | legal-repository-import.check.x.what-the-matcher-gets |
| legal-repository-import.check.k.outside-value | outside-value | legal-repository-import.check.r.what-the-outside-programs-may-keep |
| legal-repository-import.check.k.who-may | who-may | legal-repository-import.check.r.no-one-overrides-a-refusal |
| legal-repository-import.check.k.server-check | server-check | legal-repository-document.r.every-call-is-checked-at-the-server |
| legal-repository-import.check.k.time | time | legal-repository-import.check.r.the-six-steps-in-order |
| legal-repository-import.check.k.part-done | part-done | legal-repository-import.check.r.a-step-that-fails |
| legal-repository-import.check.k.call-fails | call-fails | legal-repository-import.check.x.the-ocr-times-out |
| legal-repository-import.check.k.empty-input | empty-input | legal-repository-import.check.x.an-empty-file |
| legal-repository-import.check.k.deleted-link | deleted-link | n/a: the check links to no record until the add has made the document; whether a file is a duplicate is read by legal-repository-document.add at the moment it writes, so a document deleted while the file was checked is simply not counted |
| legal-repository-import.check.k.read-cap | read-cap | n/a: the duplicate test asks the store for documents with one name, counterparty and type, and the name match compares one name with the stored names on the server; neither returns a list to a screen |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-repository-import.check.t.not-signed | screen.repository-upload-details.reason | Not signed by all parties, a reason heading in Upload details | the file failed the signature check, is not added, and nothing of it is kept | legal-repository-import.check.r.not-signed-by-all-is-not-added | no |
| legal-repository-import.check.t.unreadable | screen.repository-upload-details.reason | Could not be read, a reason heading in Upload details | the file failed the readable check, or a step failed twice, and nothing of it is kept | legal-repository-import.check.r.unreadable-is-not-added | no |
| legal-repository-import.check.t.step-names | screen.repository-upload-progress | Reading files, Recognising text in scans, Checking signatures, Checking for duplicates, Matching type and counterparty, Extracting fields | not built yet, so nothing shows today; once built, the step now running; a Clavia file skips Checking signatures if q.legal-repository-import-clavia-skips-the-checks is answered so | legal-repository-import.check.r.the-six-steps-in-order | no |

## 8. Open questions

```question
id: q.legal-repository-import-witness-and-optional-blocks
blocks: [legal-repository-import.c.signed-by-all, legal-repository-import.check.r.not-signed-by-all-is-not-added]
ask: Every party that must sign has signed, but the file also has an empty witness line, initials box or optional signer's block. Is it added?
options: [added: only the parties that must sign count; witness, initials and optional blocks are ignored; added when only a witness line or initials box is empty; refused when an optional signer's block is empty; refused: any empty block keeps the file out]
recommended: added: only the parties that must sign count; witness, initials and optional blocks are ignored
default_if_no_answer: added: only the parties that must sign count; witness, initials and optional blocks are ignored
door: two-way
level: edge
who: [product]
status: answered
answer: A — pm:request-2026-11-13-repository-lb-771-and-lb-773.md "A". dec.2026-11-13.witness-initials-and-optional-signer-blocks-are-ignored carries it
```

Atlas LB-771, raised from the Repository backend review on 2026-11-13; not read literally, the
book's "an empty signature block … fails" reaches only a party that must sign.

```question
id: q.legal-repository-import-not-in-english
blocks: [legal-repository-field.r.the-ai-decides-which-fields, legal-repository-document.r.type-is-matched-once-at-50-percent]
ask: The book does not say how a signed document that is not in English is read: whether its type is still matched, what language its custom field labels are in, and how its dates are read.
options: [read the same way; custom field labels in English, values copied as the document writes them; read the same way; labels and values in the document's own language; added with its Document Fields only (type, counterparty, dates), with no custom fields; not supported for now: Not added, as "Could not be read"]
recommended: read the same way; custom field labels in English, values copied as the document writes them
default_if_no_answer: read the same way; custom field labels in English, values copied as the document writes them
door: two-way
level: edge
who: [product]
status: answered
answer: A — pm:request-2026-11-13-repository-lb-771-and-lb-773.md "A". Read the same way; custom field labels in English, values copied as the document writes them
```

Atlas LB-773, raised from the Repository backend review on 2026-11-13; the Document Fields and the
custom fields are extracted the same way for any language, with labels in English and values
copied as the document itself writes them. legal-repository-field.00-about.md carries the same
answer for custom field labels.

```question
id: q.legal-repository-import-device-signature-evidence
blocks: [legal-repository-import.check.r.not-signed-by-all-is-not-added]
ask: A file uploaded from a computer often has no e-signature evidence. How does it pass the signature check?
options: [it passes when a filled signature is found for every party that must sign, by OCR and AI, and a file with neither e-signature evidence nor signatures is not added; it passes only with e-signature evidence; it passes when a Legal user confirms it is signed]
recommended: it passes when a filled signature is found for every party that must sign, by OCR and AI, and a file with neither e-signature evidence nor signatures is not added
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the first option — pm:request-2026-11-12-repository.md "It wont pass and wont get uploaded, without e-signatures or signatures we wont allow the to sit in Repository, and so no override option appears". dec.2026-11-12.only-signed-files-enter-with-no-override carries it
```

```question
id: q.legal-repository-import-false-not-signed-override
blocks: [legal-repository-import.check.r.no-one-overrides-a-refusal]
ask: The signature check may wrongly call a signed file not signed. Who may override it and add the file anyway?
options: [no one: there is no override; a Legal Admin, with a reason; any Legal role]
recommended: no one: there is no override
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: no one — pm:request-2026-11-12-repository.md "and so no override option appears". dec.2026-11-12.only-signed-files-enter-with-no-override carries it
```

```question
id: q.legal-repository-import-clavia-skips-the-checks
blocks: [legal-repository-import.check.r.a-clavia-file-skips-the-signature-check]
ask: A document signed in Clavia through DocuSign arrives once every signer has signed. Does it still run the signature check? The request names only uploads, SharePoint and Google Drive for the checks.
options: [it skips the signature check, since DocuSign's completion is the proof, and runs every other step; it runs every step, the signature check included]
recommended: it skips the signature check, since DocuSign's completion is the proof, and runs every other step
default_if_no_answer: it skips the signature check, since DocuSign's completion is the proof, and runs every other step
door: two-way
level: main
who: [product]
status: answered
answer: it skips the signature check and runs every other step — decided by Hitansh Chandra, pm:request-2026-11-12-repository.md "No need as we are fetching the status and then uploading"
```

```question
id: q.legal-repository-import-a-step-fails
blocks: [legal-repository-import.check.r.a-step-that-fails]
ask: A step of the checks (or the add that follows them) fails, is refused or never answers. What happens to the file?
options: [the system tries once more, then sets it Not added with Could not be read, and keeps nothing; it stays In process until a later run finishes it; it is Not added at once with no retry]
recommended: the system tries once more, then sets it Not added with Could not be read, and keeps nothing
default_if_no_answer: the system tries once more, then sets it Not added with Could not be read, and keeps nothing
door: two-way
level: edge
who: [engineering]
status: answered
answer: the system tries once more, then sets it Not added with Could not be read, and keeps nothing — pm:answers.md "After a set time the file is marked Not added, under Could not be read, and the upload ends with its finished card"; dec.2026-11-24.a-step-with-no-answer-for-5-minutes-is-tried-once-more carries it with the time
```

```question
id: q.legal-repository-import-how-long-a-step-may-run
blocks: [legal-repository-import.check.r.a-step-that-fails]
ask: A step that never answers is tried once more, then Not added as Could not be read (q.legal-repository-import-a-step-fails, answered on Atlas LB-1019). How long may a file sit at one step with no answer before that happens?
options: [30 minutes, then one more try, so Not added after about 1 hour; 10 minutes, then one more try, so Not added after about 20 minutes; 5 minutes, then one more try, so Not added after about 10 minutes]
recommended: 10 minutes, then one more try, so Not added after about 20 minutes
default_if_no_answer: wait
door: one-way
level: edge
who: [product]
status: answered
answer: 5 minutes at most, then one more try — pm:answers.md "C (or maybe lesser), leave that decision to the dev team". dec.2026-11-24.a-step-with-no-answer-for-5-minutes-is-tried-once-more carries it
```

See dec.2026-11-24.a-step-with-no-answer-for-5-minutes-is-tried-once-more for why.

```question
id: q.legal-repository-import-what-the-ai-keeps
blocks: [legal-repository-import.check.r.what-the-outside-programs-may-keep]
ask: The checks send each signed file, or its text, to OCR and to AI programs that read text and images. A signed contract holds signers' names and the company's terms. Which service reads it, and may that service keep anything?
options: [only the AI service the company already uses for Legal Brain, which keeps nothing once it answers; any service the developers pick, under its own terms; a service run inside the company only]
recommended: only the AI service the company already uses for Legal Brain, which keeps nothing once it answers
default_if_no_answer: wait
door: one-way
level: main
who: [engineering]
status: open
answer: none
```

Hitansh Chandra handed this one to the developers on a card on 2026-11-13:
pm:request-2026-11-12-repository.md "Ask the dev team, how this should be solved". It stays open, now
for engineering, with the recommended option as before.
