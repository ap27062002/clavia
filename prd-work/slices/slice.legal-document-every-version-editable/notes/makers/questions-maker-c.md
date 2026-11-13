---
slice: slice.legal-document-every-version-editable
kind: questions
made_by: make-decisions
date: 2026-11-11
---

# Questions for the person: slice.legal-document-every-version-editable (maker-c)

3 one-way questions from maker-c. 1 is open (batch 1) and blocks 1 case row and 1 hard part; while nobody answers, the default keeps today: an email keeps only the document id and the version number, and nothing new is written. 2 were answered by a person and are carried by decision pages in the book (batch 2).

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-email-attachment-keeps-the-words-sent | legal-document.download.k.what-left-is-recorded | the email also keeps the revision of that version's editable doc at the moment it was sent, so the sent words can be read back while the document exists | keep today: the email keeps only the document id and the version number, and nothing new is written |
| 2 | q.legal-document-download-an-edited-older-version | legal-document.download.k.reader-copies-read-the-row-doc | answered by Sujal Aggarwal, 2026-11-11 | answered |
| 2 | q.legal-document-run-playbook-where-a-run-is-kept | legal-document.delete.k.run-contracts | answered by Apoorva Ankit, 2026-11-10 | answered |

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
status: open
answer: none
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

## q.legal-document-download-an-edited-older-version

```question
id: q.legal-document-download-an-edited-older-version
slice: slice.legal-document-every-version-editable
cases: [legal-document.download.k.reader-copies-read-the-row-doc, hp.leaving-words-read-from-stored-copy]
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
blocks: [legal-document.download.k.reader-copies-read-the-row-doc, legal-document.download.r.an-edited-older-version-leaves-as-it-stands]
who: the PM, Apoorva Ankit
batch: 2
status: answered
answer: Sujal Aggarwal, in chat, 2026-11-11: the recommended option, pm:answers.md "as it stands now, with its edits: the same words the page shows on that version, in all three". Carried by dec.2026-11-11.an-edited-version-leaves-as-it-stands. The book's block gave the default as "wait"; here the default is the option that changes least, the words as added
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
batch: 2
status: answered
answer: Apoorva Ankit, 2026-11-10, Atlas LB-542 comment e_6af2ef89fca19c09b4bf55d3, his words "3A": the first option. Carried by dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it, which belongs to slice.legal-document-doc-playbook-ask; this block records the same answer for this slice's row legal-document.delete.k.run-contracts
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
