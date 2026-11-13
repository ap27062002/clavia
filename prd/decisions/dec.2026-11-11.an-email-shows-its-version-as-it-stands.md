---
id: dec.2026-11-11.an-email-shows-its-version-as-it-stands
kind: decision
title: An email keeps only the document and version it attached, and opening it shows that version as it stands now
status: agreed
---

# An email keeps only the document and version it attached, and opening it shows that version as it stands now

## 1. Question
Once every version is editable, a version can be typed into after it was mailed to the other side, and it leaves as it stands now (dec.2026-11-11.an-edited-version-leaves-as-it-stands). An email's attachment list keeps only the document id and the version number it attached, so after a later edit nothing in the app can show which words were sent. Should the email keep a record of the exact words that left?

## 2. Choice

```decision
id: dec.2026-11-11.an-email-shows-its-version-as-it-stands
slice: slice.legal-document-every-version-editable
question: Once a version can be edited after it was mailed, should the email keep a record of the exact words that left?
options: [keep today: the email keeps only the document id and the version number, and opening it shows that version as it stands now, and no record of the sent words is kept; the email also keeps the revision of that version's editable doc at the moment it was sent, so the sent words can be read back while the document exists; the email keeps its own copy of the file it attached, kept as long as the email]
chosen: keep today: the email keeps only the document id and the version number, and opening it shows that version as it stands now, and no record of the sent words is kept
reason: the PM's answer to this question, pm:answers.md "The email is live thing keep it live" (Atlas LB-561, comment e_6af403cd2a78505607dbdf2f): option C, keep today
door: one-way
decided_by: person: Apoorva Ankit, 2026-11-11
date: 2026-11-11
answers: [q.legal-email-attachment-keeps-the-words-sent]
cases: [legal-document.download.k.what-left-is-recorded, hp.what-left-is-not-recorded]
row_answer: keep
changes: []
keeps_today: legal-email.f.attachments already keeps only the document id and the version number on its pill, and a version is read as it stands now (legal-document.download.r.an-edited-older-version-leaves-as-it-stands); nothing new is stored or built for this pick
reference: pm:answers.md "The email is live thing keep it live"
reference_option: keep today: the email keeps only the document id and the version number, and opening it shows that version as it stands now, and no record of the sent words is kept
door_tests:
- stored data: no, the pick keeps the stored shape of legal-email.f.attachments; the options that add a revision or a file are not chosen
- people part way: no, emails already sent keep what they have; nothing changes for them
- deletes data: no, nothing is removed; the sent words are not recorded, which is history the app never kept
- sends to real people: no, nothing new is sent; the email goes as it would
- money: no, nothing is charged
- law or privacy: yes, for a legal app the words sent to the other side are a record of a negotiation, and under the pick the app cannot show them after a later edit; the PM chose that knowingly
- permissions: no, the same people may send and read an email
may_change_if: legal needs to prove what words went to the other side after a later edit
```

## 3. Why
Apoorva Ankit answered on Atlas LB-561 on 2026-11-11 (comment e_6af403cd2a78505607dbdf2f) with the words "The email is live thing keep it live anything edited how would it affect the sent out feature": the email stays live and keeps today's record. It is not the recommended option (keep the doc revision at the send); the PM took the keep-today option. Nothing is built for it.

### 1. Restate the case
Ana attaches v1 of the Northwind NDA to an email E1 to the other side; v1 reads "one year". The next day Ben types "two years" into v1. E1's attachment list says only "Northwind NDA, v1", and opening it shows v1 as it stands now. Row: legal-document.download.k.what-left-is-recorded. Hard part: hp.what-left-is-not-recorded.

### 2. Who is hurt, and how many
Every legal person who must later prove what went to the other side, for every email whose attached version is edited after the send: unknown, count on the tenant; 1 attachment record per attached version, as today, and 0 new records.

### 3. What the reference product does
The PM team is the reference. The email feature's request: pm:request-2026-11-01-email-with-outlook.md "logs every attachment sent to the request's Activity". The log names the document and its version (legal-email.f.attachments). The PM's answer to this question keeps that record live: pm:answers.md "The email is live thing keep it live".

### 4. What our code does today
legal-email.f.attachments keeps "the document's id and the version number chosen on its pill" and is not built yet. A version leaves as it stands now (legal-document.download.r.an-edited-older-version-leaves-as-it-stands).

### 5. Options
1. Keep today: the email keeps the document id and version number, and opening it shows that version as it stands now (the PM's pick).
2. The email also keeps the revision of that version's editable doc at the send.
3. The email keeps its own copy of the file it attached.

### 6. Cost to people part way through
Emails already sent keep only id and version; nothing changes for them. A draft not sent yet is sent the same way.

### 7. Data shape and undo
No shape changes. A record not kept at send time cannot be made later: if the PM picks option 2 later, it holds only for emails sent after.

### 8. Law and privacy
GDPR: no second copy of the words is kept, so a document's delete needs nothing new. The legal record of a negotiation is the law door: the app does not show what was sent once the version changes, which the PM accepted. CAN-SPAM, Gmail and Yahoo rules do not apply: these are one-to-one emails a person sends.

### 9. Pick and why
Option 1, the PM's answer: the email is a live link to the version. Pre-mortem: three months later a dispute needs the words sent in E1, and the app shows only today's v1. Guard: the sent email itself sits in the sender's Outlook Sent Items with its attachment, outside the app.

### 10. Proof that it works
Given the Northwind NDA's v1 reads "one year", added after every version became editable, and Ana sends email E1 with v1 attached
When Ben types "two years" into v1 the next day, and Ana opens E1's attachment on the request
Then E1 names the Northwind NDA and v1 only, and opening its attachment shows v1 reading "two years", the words the page shows on v1
