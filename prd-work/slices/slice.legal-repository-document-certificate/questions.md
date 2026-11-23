---
slice: slice.legal-repository-document-certificate
kind: questions
made_by: make-decisions
date: 2026-11-19
skill_version: git:746d10f06 files:882d9a07
---

# Questions for the person: slice.legal-repository-document-certificate

Five one-way questions, one batch. Four go to the PM team, one (where files are stored) stays with
engineering as the book has it. One of them, the cut-off, is answered by the PM's own brief of
19 Nov and carried by dec.2026-11-19.a-certificate-is-stored-only-when-a-document-lands; no card is
needed for it. Until they are answered, no certificate is stored on a Repository
document and the delete and retention erase of the certificate are not built: nothing runs on a
default.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-repository-document-delete-erases-the-certificate | legal-repository-document.delete.k.takes-the-certificate, legal-repository-document.erase-after-retention.k.takes-the-certificate, legal-repository-document.delete.k.stops-part-way-between-the-two-files | yes, the certificate goes with the document | wait |
| 1 | q.legal-repository-document-where-files-are-stored | legal-repository-document.erase-after-retention.k.takes-the-certificate (and the book's file and keep rows) | the platform's file storage, one file per document, erased with it | wait |
| 1 | q.legal-repository-document-certificate-one-copy-per-document | legal-repository-document.delete.k.sibling-holds-the-same-certificate | one copy per document | wait |
| 1 | q.legal-repository-document-certificate-copy-link | legal-repository-document.add.k.certificate-copied-through-an-open-link | never on an open link, for the certificate and the signed copy alike | wait |
| 1 | q.legal-repository-document-certificate-cut-off | legal-repository-document.add.k.landed-around-the-release | answered from the brief: from the release on | n/a, answered |

## q.legal-repository-document-delete-erases-the-certificate

```question
id: q.legal-repository-document-delete-erases-the-certificate
slice: slice.legal-repository-document-certificate
cases: [legal-repository-document.delete.k.takes-the-certificate, legal-repository-document.erase-after-retention.k.takes-the-certificate, legal-repository-document.delete.k.stops-part-way-between-the-two-files, hp.certificate-erase-not-decided-by-a-person, hp.second-file-left-when-a-delete-stops-part-way, hp.timer-may-not-delete-the-certificate]
ask: The certificate of completion names the signers, their emails and their IPs. When someone deletes a Repository document, or it is erased 7 years after it expires, should its certificate go with it for good? The Intake request keeps its own copy either way.
options: [yes, the certificate goes with the document for good; no, the certificate is kept after the document is gone]
recommended: yes, the certificate goes with the document for good
default_if_no_answer: wait
reference: silent: whether a Repository delete or the 7-year erase takes the certificate of completion
read:
- pm:request-2026-11-19-repository-clavia-request-and-certificate.md
- pm:request-2026-11-12-repository.md
- pm:request-2026-11-13-repository-failed-files.md
- pm:answers.md
searched: [certificate, delete, erase, gone for good, retention, signer details]
reference_option: none
door: one-way
door_tests:
- stored data: no, the certificate field is the same under both options; only whether its file is removed differs
- people part way: no, no Repository document holds a certificate yet, so no one is part way through a delete of one
- deletes data: yes, the recommended option deletes a personal file for good, and that cannot be undone
- sends to real people: no, nothing is sent to anyone under either option
- money: no, nothing is charged
- law or privacy: yes, the certificate is personal data of outside signers, and keeping it after its document is gone is a GDPR storage-limit question
- permissions: no, the same people may delete, and the erase is the same timer
blocks: [legal-repository-document.delete.k.takes-the-certificate, legal-repository-document.erase-after-retention.k.takes-the-certificate, legal-repository-document.delete.k.stops-part-way-between-the-two-files, legal-repository-document.f.certificate, legal-repository-document.keep.seven-years-after-expiry]
who: [product]
level: main
batch: 1
status: answered
answer: yes, the certificate goes with the document for good (dec.2026-11-19.legal-repository-document-delete-erases-the-certificate)
```

### 1. Restate the case
Ana, a Legal user, deletes Clavia document D1 ("Birch Labs DPA"), which holds certificate C1.
Separately, the retention timer erases D2 seven years after it expired. Does C1 (and D2's
certificate) leave the file store with the document? Rows: legal-repository-document.delete.k.takes-the-certificate,
legal-repository-document.erase-after-retention.k.takes-the-certificate,
legal-repository-document.delete.k.stops-part-way-between-the-two-files. Hard parts:
hp.certificate-erase-not-decided-by-a-person, hp.second-file-left-when-a-delete-stops-part-way,
hp.timer-may-not-delete-the-certificate.

### 2. Who is hurt, and how many
The outside signers named in each certificate (2 or more per envelope). Every Clavia document that
lands after the release holds one certificate: unknown, count on the tenant. Legal users lose
nothing either way: the request keeps its own copy.

### 3. What the reference product does
Silent. The PM team is the reference. Nearby words, none settling this choice:
pm:request-2026-11-19-repository-clavia-request-and-certificate.md "Marked personal: it names the signers, their emails and IPs."
pm:request-2026-11-19-repository-clavia-request-and-certificate.md "The request keeps its own copy as before"
pm:request-2026-11-12-repository.md "Is a deleted document gone for good once the Undo message disappears?", answered "Yes"
(dec.2026-11-12.a-deleted-document-is-gone-for-good names the document, its fields, its import and
its stored file, not the certificate). pm:answers.md row q.legal-request-signing-signer-details-retention
"signer details — names, emails, the IPs in the certificate — are kept as long as the request and its contract are kept"
is about the request's copy. The brief names no delete or erase of the certificate. Opened:
the 19 Nov brief, the 12 Nov request, the 13 Nov failed-files request (about upload failures only),
answers.md.

### 4. What our code does today
Today's delete takes one stored file only: be:docs/automations/exports/6af6f0ddf3a78544d06d13b3_28.QA.json "Its stored file".
The book rule legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file names the
signed file, not the certificate; the certificate going with it is only the `ours: yes` note on
legal-repository-document.f.certificate.

### 5. Options
- yes, the certificate goes with the document for good (the book's own assumption).
- no, the certificate is kept after the document is gone.

### 6. Cost to people part way through
No document holds a certificate today, so no delete is part way. Under "yes", a delete that stops
between the signed file and the certificate must leave the certificate findable from the document
row, so a retry or the next timer run takes it (row stops-part-way-between-the-two-files). Under
"no", nothing part way changes.

### 7. Data shape and undo
Same field under both. "Yes" deletes the certificate file for good: a deleted file cannot come back,
so switching later from "yes" to "no" loses what was already erased. "No" keeps files with no
document pointing at them, which can be cleaned later.

### 8. Law and privacy
GDPR Art. 5(1)(e) storage limitation and Art. 17 erasure: a personal file kept after its document
is gone has no purpose left in the Repository. The request's own copy is kept under the PM's
answer on signer details, so evidence of signing survives.

### 9. Pick and why
Recommend "yes": it matches "gone for good" for the document and its file, and the field is marked
personal. It also fits pm:answers.md row q.legal-request-signing-signer-details-retention, which keeps
signer details "as long as the request and its contract are kept", and row
q.legal-document-where-the-certificate-sits-on-the-signed-card, which puts the certificate on the
"repository record": once that record is gone, the reason to keep its copy is gone. Neither row says
"erased with it", so it is still asked. Whatever the answer, legal-repository-document.f.certificate's
note and legal-repository-document.keep.seven-years-after-expiry are rewritten to match it. Pre-mortem: 3 months on, deleted documents' certificates still download because the
delete or the timer could not remove the file. Guard: the proof checks the certificate link after a
delete and after a timer erase run with no signed-in person.

### 10. Proof that it works
Given Clavia document D1 with certificate C1, and D2 past its 7 years with certificate C2
When a Legal Editor deletes D1 and the Undo message goes, and the retention timer runs with no signed-in person
Then C1's and C2's stored links download nothing, and the request's own Download certificate still saves its copy

## q.legal-repository-document-where-files-are-stored

```question
id: q.legal-repository-document-where-files-are-stored
slice: slice.legal-repository-document-certificate
cases: [legal-repository-document.erase-after-retention.k.takes-the-certificate, hp.certificate-erase-not-decided-by-a-person, hp.certificate-store-waits-on-the-file-store-question, hp.timer-may-not-delete-the-certificate]
ask: Where are the Repository's files stored? The person handed this to the developers. It now covers the certificate of completion too.
options: [the platform's file storage, one file per document, erased with it; the company's SharePoint library, as the editor file is (dec.2026-10-31.editor-file-lives-in-a-per-request-sharepoint-folder); an object store of our own]
recommended: the platform's file storage, one file per document, erased with it
default_if_no_answer: wait
reference: silent: where the Repository stores its files and its certificate
read:
- pm:request-2026-11-12-repository.md
- pm:request-2026-11-19-repository-clavia-request-and-certificate.md
- pm:request-2026-11-13-repository-failed-files.md
- pm:answers.md
searched: [where, stored, file store, certificate, ask dev team]
reference_option: none
door: one-way
door_tests:
- stored data: yes, where the signed file and the certificate are stored is the stored data shape
- people part way: no, no document holds a certificate yet, and the signed files already stored stay where they are
- deletes data: yes, how a delete or the 7-year erase removes the files depends on the store picked
- sends to real people: no, nothing is sent; SharePoint is a write to another system, but that option is not recommended
- money: no, storage cost is not a choice asked here
- law or privacy: yes, the store holds personal files (signatures, signers' emails and IPs) and decides who else can reach them
- permissions: no, who may open a document is the same in every store
blocks: [legal-repository-document.erase-after-retention.k.takes-the-certificate, legal-repository-document.f.file, legal-repository-document.keep.seven-years-after-expiry, legal-repository-document.erase-after-retention.r.erases-what-is-past-retention]
who: [engineering]
level: main
batch: 1
status: open
answer: none
```

### 1. Restate the case
The retention timer erases document D2 and its certificate C2. How it removes them depends on where
they sit. The book asks this already on part-6-vault/legal-repository-document/00-about.md; this
slice adds the certificate to it. Row: legal-repository-document.erase-after-retention.k.takes-the-certificate.
Hard parts: hp.certificate-erase-not-decided-by-a-person, hp.certificate-store-waits-on-the-file-store-question,
hp.timer-may-not-delete-the-certificate.

### 2. Who is hurt, and how many
Every Repository document's file, and every Clavia document's certificate (2 stored files per
Clavia document): unknown, count on the tenant. Outside signers, if a file outlives its erase.

### 3. What the reference product does
Silent on the place. The PM handed it on: pm:request-2026-11-12-repository.md "Where - ask dev team, lets keep it 7 years long after expiry for now (might change later or can be configurable)".
The 19 Nov brief says only pm:request-2026-11-19-repository-clavia-request-and-certificate.md "a file kept beside the signed copy".
Opened: the 12 Nov request, the 19 Nov brief, the 13 Nov failed-files request, answers.md.

### 4. What our code does today
The import names each signed file per document: be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "storeName: 'legal-repository-' + env + '-' + did + '.pdf'".
The field legal-repository-document.f.file is "a handle into the file store". No certificate is stored.

### 5. Options
- the platform's file storage, one file per document, erased with it (what the code does for the signed file).
- the company's SharePoint library, as the editor file is.
- an object store of our own.

### 6. Cost to people part way through
No document holds a certificate yet. Signed files already stored stay where they are under the
recommended option; the other two would need every stored file moved.

### 7. Data shape and undo
The recommended option keeps today's handles. A move to SharePoint or another store rewrites every
stored handle and copies personal files: a data move, not undone by old code.

### 8. Law and privacy
GDPR Art. 17 erasure and Art. 32 security: the store must let the timer, with no signed-in person,
erase the file for good, and must not expose it to people outside the document's access.

### 9. Pick and why
This answer says where files live, not how many copies of the certificate there are: that is
q.legal-repository-document-certificate-one-copy-per-document, for product, and the two answers must
agree ("one file per document" here means one signed file per document). Recommend the platform's
file storage, as the book did: it is where the signed file is today and
keeps copied-in files apart from their source. Pre-mortem: the timer cannot list or delete a file
saved under a per-user scope, so erased documents leave files behind. Guard: the timer proof in
step 10.

### 10. Proof that it works
Given Clavia document D2 past its 7 years, with its signed file and its certificate in the store
When the retention timer runs with no signed-in person
Then both stored links download nothing and D2 is gone from the Repository

## q.legal-repository-document-certificate-one-copy-per-document

```question
id: q.legal-repository-document-certificate-one-copy-per-document
slice: slice.legal-repository-document-certificate
cases: [legal-repository-document.delete.k.sibling-holds-the-same-certificate, hp.one-certificate-two-documents]
ask: One envelope signed with two documents (say "Mutual NDA" and "DPA") has one certificate, but becomes two Repository documents, each with its own delete and its own 7-year erase. Should each document keep its own copy of the certificate, or should both share one file?
options: [one copy per document, so deleting one leaves the other's certificate; one shared file, kept until the last of the documents is gone]
recommended: one copy per document, so deleting one leaves the other's certificate
default_if_no_answer: wait
reference: silent: whether two documents of one envelope share one certificate file
read:
- pm:request-2026-11-19-repository-clavia-request-and-certificate.md
- pm:request-2026-11-12-repository.md
- pm:answers.md
searched: [certificate, one copy, shared, envelope of two, each document]
reference_option: none
door: one-way
door_tests:
- stored data: yes, one copy per document or one file per envelope is the stored shape of the certificate
- people part way: no, no document holds a certificate yet
- deletes data: yes, the two options delete a personal file at different times: one copy per document goes with each delete, one shared file only with the last of its documents
- sends to real people: no, nothing is sent
- money: no, nothing is charged
- law or privacy: yes, one copy per document stores a personal file more than once
- permissions: no, who may download the certificate is the same under both
blocks: [legal-repository-document.delete.k.sibling-holds-the-same-certificate]
who: [product]
level: main
batch: 1
status: answered
answer: one copy per document, so deleting one leaves the other's certificate (dec.2026-11-19.legal-repository-document-certificate-one-copy-per-document)
```

### 1. Restate the case
Envelope E1 holds "Mutual NDA" (D1) and "DPA" (D2), one certificate C1. Ana deletes D1. Does D2
still offer Download certificate? Row: legal-repository-document.delete.k.sibling-holds-the-same-certificate.
Hard part: hp.one-certificate-two-documents.

### 2. Who is hurt, and how many
Legal users of D2, who would lose its certificate if the shared file goes with D1. Envelopes with
two or more documents: unknown, count on the tenant.

### 3. What the reference product does
Silent. pm:request-2026-11-19-repository-clavia-request-and-certificate.md "and each document holds the envelope's certificate as a separate file"
says each document holds it, "separate" from the signed copy; it does not say whether two documents
share the file. pm:request-2026-11-19-repository-clavia-request-and-certificate.md "a file kept beside the signed copy"
points the same way. Opened: the 19 Nov brief, the 12 Nov request, answers.md.

### 4. What our code does today
The import loops per signed document, be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "Each signed document",
and names each file by envelope and document id. Delete removes the one handle on its row,
be:docs/automations/exports/6af6f0ddf3a78544d06d13b3_28.QA.json "Its stored file".

### 5. Options
- one copy per document, so deleting one leaves the other's certificate.
- one shared file, kept until the last of the documents is gone.

### 6. Cost to people part way through
None today. What a Legal user sees is the same under both options: D2 keeps its Download
certificate after D1 goes. The difference is the stored shape and when the personal file is erased:
under one shared file it stays until the last document of its envelope goes, which needs a count or
a check of the siblings before every delete and erase.

### 7. Data shape and undo
One copy per document stores the same personal file N times, each erased with its own document.
One shared file needs a count or a check of the siblings before every delete and erase. Moving from
one shape to the other later rewrites stored handles: a data move.

### 8. Law and privacy
GDPR Art. 5(1)(c) data minimisation (fewer copies) against Art. 5(1)(e) storage limitation (each
copy goes with its own document on time). Both are lawful; the trade is a privacy call.

### 9. Pick and why
Recommend one copy per document: it matches how the signed file is already stored and deleted,
and the brief's "each document holds" the certificate. Pre-mortem: a shared handle slips in anyway
because both copies hash the same, and D1's delete takes D2's file. Guard: the proof checks D2 after
D1's delete.

### 10. Proof that it works
Given envelope E1 landed as D1 "Mutual NDA" and D2 "DPA", each with a certificate
When a Legal Editor deletes D1 and the Undo message goes
Then D1 and D2 pointed at two different stored files (one copy per document) or at the same one (one shared file), as the answer says; D1's certificate file no longer downloads under one copy per document; D2's Download certificate still saves the certificate; and after D2 is deleted no certificate of E1 is left in the Repository's store

## q.legal-repository-document-certificate-copy-link

```question
id: q.legal-repository-document-certificate-copy-link
slice: slice.legal-repository-document-certificate
cases: [legal-repository-document.add.k.certificate-copied-through-an-open-link, hp.certificate-copy-on-a-public-link]
ask: To keep the signed copy, the Repository copies DocuSign's file in through a link that anyone can open for one hour. The signed copy is already personal (it carries the signers' names and signatures), and the certificate also names their emails and IPs. May the certificate be copied the same way, or must it never sit on an open link, and should the signed copy stop using one too?
options: [never on an open link, for the certificate and the signed copy alike; never on an open link for the certificate only, the signed copy keeps its link; the same one-hour open link as the signed copy]
recommended: never on an open link, for the certificate and the signed copy alike
default_if_no_answer: wait
reference: silent: whether a personal file may be copied through a link anyone can open
read:
- pm:request-2026-11-19-repository-clavia-request-and-certificate.md
- pm:answers.md
searched: [certificate, link, open link, one hour, copy]
reference_option: none
door: one-way
door_tests:
- stored data: no, the stored certificate is the same file under both options
- people part way: no, no document holds a certificate yet
- deletes data: no, nothing is removed
- sends to real people: no, the copy reads from DocuSign and writes to our own store; no message leaves the app
- money: no, nothing is charged
- law or privacy: yes, a personal file on a link anyone can open for an hour is a privacy choice
- permissions: yes, an open link lets anyone holding the address read the file, past the Viewer or Editor check
blocks: [legal-repository-document.add.k.certificate-copied-through-an-open-link]
who: [product]
level: main
batch: 1
status: answered
answer: never on an open link, for the certificate and the signed copy alike (dec.2026-11-19.legal-repository-document-certificate-copy-link)
```

### 1. Restate the case
D1 lands from envelope E1. The add copies C1 into the Repository's store. Does C1 pass through a
one-hour open link, as the signed copy does? Row: legal-repository-document.add.k.certificate-copied-through-an-open-link.
Hard part: hp.certificate-copy-on-a-public-link.

### 2. Who is hurt, and how many
The signers named in each certificate (2 or more per envelope), if the link leaks within its
60 minutes. One link per Clavia document added: unknown, count on the tenant.

### 3. What the reference product does
Silent. pm:request-2026-11-19-repository-clavia-request-and-certificate.md "Marked personal: it names the signers, their emails and IPs."
and pm:request-2026-11-19-repository-clavia-request-and-certificate.md "Who: anyone who can open the document (Viewer or Editor) may download its certificate."
point to no open link, but say nothing about how it is copied in. Opened: the 19 Nov brief, answers.md.

### 4. What our code does today
The signed copy is copied through an open link: be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "A link for an hour (the shortest it makes), to copy it".
legal-request.r.the-certificate-stays-beside-the-signed-copy keeps Intake's own copy with no open link.

### 5. Options
- never on an open link, for the certificate and the signed copy alike (the signed copy's change is
  its own work, written in prd-work/findings/part-6-vault.md).
- never on an open link for the certificate only, the signed copy keeps its link.
- the same one-hour open link as the signed copy.

### 6. Cost to people part way through
None for the certificate: no document holds one yet. Under the first option, signed copies already
stored are not touched; only how new ones are copied in changes.

### 7. Data shape and undo
Same stored file either way. A link already handed out cannot be taken back within its hour, so
an exposure under the open-link option cannot be undone.

### 8. Law and privacy
GDPR Art. 32 security of processing and Art. 25 data protection by design: personal data of
outside signers should not be readable by anyone holding an address.

### 9. Pick and why
Recommend never on an open link, for both files: both are personal, the brief limits the
certificate to Viewers and Editors, and legal-repository-document.f.file marks the signed copy
personal too, so keeping one off the link while the other stays on it leaves the same signers
exposed. Pre-mortem: the builder copies the signed-copy chain and the link opens anyway. Guard: the
proof fetches the store with no session during the add.

### 10. Proof that it works
Given a completed DocuSign envelope E1 on QA with seeded test signers
When D1 lands and its certificate is copied into the Repository's store
Then no step makes a link to the certificate that opens without a signed-in session, and a fetch of the stored certificate with no session is refused

## q.legal-repository-document-certificate-cut-off

```question
id: q.legal-repository-document-certificate-cut-off
slice: slice.legal-repository-document-certificate
cases: [legal-repository-document.add.k.landed-around-the-release, hp.certificate-cut-off-is-not-the-release]
ask: You said Clavia documents that landed before this change get no certificate. The book dates the change 19 Nov, but the code ships later. Which Clavia documents should hold a certificate: only those added after the release, or every one since 19 Nov? A document refused once and brought in again after the release would then have a certificate while the other document of its envelope, added earlier, has none. Is that fine?
options: [from the release on, even if the other document of its envelope has none; from 19 Nov, filling in documents added between 19 Nov and the release once; from the release on, but none for a document whose envelope already has one without]
recommended: from the release on, even if the other document of its envelope has none
default_if_no_answer: wait
reference: pm:request-2026-11-19-repository-clavia-request-and-certificate.md "Clavia documents only, stored when the document lands."
reference_option: from the release on, even if the other document of its envelope has none
door: one-way
door_tests:
- stored data: yes, which documents hold the certificate field is stored data, and the 19 Nov option fills it in for documents already stored
- people part way: yes, documents in their check at the release, or refetched after it, get a different result per option
- deletes data: no, nothing is removed
- sends to real people: no, nothing is sent
- money: no, nothing is charged
- law or privacy: yes, the 19 Nov option stores a personal file on documents that have none today
- permissions: no, who may download is the same
blocks: [legal-repository-document.add.k.landed-around-the-release]
who: [product]
level: main
batch: 1
status: answered
answer: from the release on, even if the other document of its envelope has none — Hitansh Chandra, 2026-11-19, in his brief, pm:request-2026-11-19-repository-clavia-request-and-certificate.md "Clavia documents only, stored when the document lands." and "Not filled for documents that landed before this change: no backfill." A certificate is stored only at the moment a document lands, never filled in later, so only documents that land once the code runs take one. No new card. dec.2026-11-19.a-certificate-is-stored-only-when-a-document-lands carries it
```

### 1. Restate the case
Envelope E1 holds D1 and D2. D1 lands on 20 Nov, before the release, with no certificate. D2 was
refused once and is brought in again after the release. Does D2 take the certificate? And do
documents that landed between 19 Nov and the release get one? Row:
legal-repository-document.add.k.landed-around-the-release. Hard part: hp.certificate-cut-off-is-not-the-release.

### 2. Who is hurt, and how many
Legal users who see a certificate on one document of an envelope and none on its sibling. Documents
added between 19 Nov and the release: unknown, count on the tenant.

### 3. What the reference product does
The PM's brief settles it. pm:request-2026-11-19-repository-clavia-request-and-certificate.md "Clavia documents only, stored when the document lands."
and pm:request-2026-11-19-repository-clavia-request-and-certificate.md "Not filled for documents that landed before this change: no backfill."
The certificate is stored at the moment a document lands, and never filled in afterwards. A document
that landed before the code runs had no such moment, and filling it in later is the backfill the PM
ruled out: option 2 is out. A document refused once and brought in after the release lands then, so
it is stored then: option 3, which refuses it, goes against "stored when the document lands". The
brief dates the request field the same way, by when storing starts, not by a day:
pm:request-2026-11-19-repository-clavia-request-and-certificate.md "a Clavia document landed before its request was stored".
Only option 1 is left, and the sibling without one follows from "no backfill", which is per
document. Opened: the 19 Nov brief, answers.md.

### 4. What our code does today
A document refused once can come back later: be:docs/automations/exports/6af6f0ec2b51f02afcc911ad_27.QA.json "comes in once more, a day later".
legal-repository-document.f.certificate says empty for a Clavia document that landed before 2026-11-19.

### 5. Options
- from the release on, even if the other document of its envelope has none.
- from 19 Nov, filling in documents added between 19 Nov and the release once.
- from the release on, but none for a document whose envelope already has one without.

### 6. Cost to people part way through
A document in its check at the release takes its certificate under options 1 and 3, unless a
sibling landed earlier (option 3). Under option 2, documents already landed since 19 Nov gain one
in a one-off fill.

### 7. Data shape and undo
Options 1 and 3 store the certificate only when a document is added. Option 2 is a one-off data move
that writes personal files onto stored documents; undoing it means deleting them again.

### 8. Law and privacy
GDPR Art. 5(1)(c) data minimisation: option 2 stores personal files the PM said not to backfill.

### 9. Pick and why
Recommend from the release on: the certificate is fetched when a document is added, so this needs
no one-off fill, and it keeps "no backfill". Pre-mortem: a Legal user reports a missing certificate
on D1 while D2 has one. Guard: the field's note and the release note say documents added before the
release have none.

### 10. Proof that it works
Given D1 of envelope E1 landed before the release with no certificate, and D2 of E1 refused once
When D2 is brought in again after the release
Then D2 holds the certificate and offers Download certificate, and D1 still downloads at once with no menu
