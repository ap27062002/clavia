---
id: legal-repository-document.erase-after-retention
kind: action
thing: legal-repository-document
verb: delete
title: Erase a document when its 7 years of keeping end
feature: feat.repository-download-and-delete.scope.retention-erase
who_may: [actor.repository-retention-timer]
started_from: [actor.repository-retention-timer]
started_by: []
touches: [legal-repository-import.l.document, legal-review-row.l.repository-document]
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-repository-document, legal-repository-field, legal-repository-import]
ours: no-code-yet
status: draft
old_ids: [legal-repository-document.erase-after-retention.r.an-old-upload-waits-a-day -> legal-repository-document.erase-after-retention.r.a-newly-due-document-waits-a-day]
---

# Erase a document when its 7 years of keeping end

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-repository-document-erase-after-retention.md](../../answers/legal-repository-document-erase-after-retention.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
No person starts this. The retention timer runs, finds every document whose 7 years of keeping have
ended, and erases each one for good: the document, its custom fields, its import and its stored file.
Nothing records that it existed. Nothing of this is built yet (`ours: no-code-yet`).

A document is kept 7 years after it expires, for now
(legal-repository-document.r.kept-seven-years-after-expiry), and when those 7 years start, for a
terminated document or one that has no End date, is legal-repository-document.c.past-retention. A
document that says it renews by itself counts them from the day after its End date like any other
(dec.2026-11-18.seven-years-from-the-end-date-for-every-document). The person asked for this erase in the plan check
(pm:request-2026-11-12-repository.md "Yes, plus a retention erase"). Its counterparty names go
with it, since they are kept on the document only (dec.2026-11-15.counterparty-is-free-text-on-each-document). Whether a Clavia document's
envelope is still known after the erase is q.legal-repository-import-clavia-after-delete. A person
with the document open when it goes meets legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends.
A trace of erased documents is planned for later
(feat.repository-download-and-delete.scope.erase-trace).

**The erase takes only the Repository copy.** Atlas LB-782: the same signed file may also sit on
the Intake request it was signed from (legal-document), and DocuSign keeps the completed envelope.
For now the retention erase removes only the Repository document; the request keeping its own copy
after the 7 years end is a known gap, written down on purpose rather than missed
(legal-repository-document.erase-after-retention.r.erase-is-repository-only-for-now).

**No Legal hold.** Atlas LB-783: nothing lets a Legal Admin put a document on hold so the erase
skips it; every document is erased strictly when its 7 years end
(legal-repository-document.erase-after-retention.r.no-legal-hold-for-now).

**No warning before the timer erases a document.** Atlas LB-784: unlike a hand edit that makes a
document newly due (legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first),
nobody is told ahead of a document becoming due by time passing alone
(legal-repository-document.erase-after-retention.r.no-advance-warning-for-now).

## 2. Rules

#### legal-repository-document.erase-after-retention.r.erases-what-is-past-retention · Each run erases every document past retention, with its fields, import and file
**When** the retention timer runs, **the system shall** erase every document for which legal-repository-document.c.past-retention holds at that moment, however many there are, and with each one its custom fields, its import, its stored file and, for a Clavia document, its certificate of completion, for good; the Intake request keeps its own copy of the certificate.

```rule
id: legal-repository-document.erase-after-retention.r.erases-what-is-past-retention
ears: event
uses: [legal-repository-document.c.past-retention, legal-repository-document.f.file, legal-repository-document.f.certificate, legal-repository-document.f.custom-fields, legal-repository-import.f.document]
cases: [time, link]
states: [legal-repository-document.s.past-retention]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.erase-after-retention.x.a-2017-nda-is-erased]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "lets keep it 7 years long after expiry for now (might change later or can be configurable)"
  - pm:request-2026-11-12-repository.md "Yes, plus a retention erase"
  - pm:request-2026-11-12-repository.md "Terminated: 7 years from termination; auto or no End date: kept while Active, 7 years start once it expires or is terminated"
  - pm:answers.md "1: A. The certificate goes with the document for good, on delete and on the 7-year erase. The Intake request keeps its own copy."
```

The retention erase takes a Clavia document's certificate of completion
(legal-repository-document.f.certificate) as well, while the Intake request's own copy stays; Hitansh
Chandra answered it on Atlas LB-926 (dec.2026-11-19.legal-repository-document-delete-erases-the-certificate).

A document that became due by its add or by a person's edit waits a day first
(legal-repository-document.erase-after-retention.r.a-newly-due-document-waits-a-day). When
the 7 years start is answered (dec.2026-11-12.retention-starts-at-the-documents-end).
Where the files are stored (q.legal-repository-document-where-files-are-stored) decides how a file
is erased, not whether: the file goes with its document here as it does in the delete
(legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file).

#### legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased · A document back in force by the run is not erased
**While** a document is Active when the timer runs, **the system shall** keep it, however long ago it once expired: the condition is read at each run and never remembered from an earlier one.

```rule
id: legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased
ears: state
uses: [legal-repository-document.c.past-retention]
cases: [time]
states: [legal-repository-document.s.past-retention, legal-repository-document.s.active]
status: decided
decision: dec.2026-11-12.retention-starts-at-the-documents-end
questions: []
remembers: nothing: the timer reads legal-repository-document.c.past-retention afresh at every run, so no earlier run's finding is kept, until the next run, which reads it again
examples: [legal-repository-document.erase-after-retention.x.the-old-msa-was-extended]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Terminated: 7 years from termination; auto or no End date: kept while Active, 7 years start once it expires or is terminated"
```

So a Legal user who sets a later End date before the run keeps it.
A status set to Active by hand keeps it too, for as long as it is stored
(legal-repository-document.r.a-hand-set-active-and-the-seven-years); a status set to Expired by hand
moves no clock (legal-repository-document.r.a-hand-set-expired-starts-no-clock).
Terminating a document that had already expired does not: its clock is kept
(legal-repository-document.r.the-seven-years-start-at-the-documents-end).

#### legal-repository-document.erase-after-retention.r.what-trace-an-erase-leaves · An erase leaves no trace
**When** the timer erases a document, **the system shall** write no history, audit, log or activity row, and keep nothing that shows the document ever existed.

```rule
id: legal-repository-document.erase-after-retention.r.what-trace-an-erase-leaves
ears: event
uses: []
cases: []
states: [legal-repository-document.s.past-retention]
status: decided
decision: dec.2026-11-12.an-erase-leaves-no-trace
questions: []
examples: [legal-repository-document.erase-after-retention.x.a-2017-nda-is-erased]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Nothing shows the record ever existed, note it we can solve it later"
```

This answers q.legal-repository-document-erase-leaves-a-trace;
dec.2026-11-12.an-erase-leaves-no-trace records it as a door the person decided. The person's
"note it" is the out row feat.repository-download-and-delete.scope.erase-trace.

#### legal-repository-document.erase-after-retention.r.how-often-it-runs · The retention timer runs once a day
**The system shall** run the retention timer once a day, at night, so a document is erased at most a day after its 7 years end.

```rule
id: legal-repository-document.erase-after-retention.r.how-often-it-runs
ears: ubiquitous
uses: []
cases: [time]
states: [legal-repository-document.s.past-retention]
status: unknown
decision: none
questions: [q.legal-repository-document-erase-how-often]
examples: [legal-repository-document.erase-after-retention.x.a-2017-nda-is-erased]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Yes, plus a retention erase"
```

#### legal-repository-document.erase-after-retention.r.erase-is-repository-only-for-now · The retention erase removes only the Repository copy, for now
**When** the retention timer erases a document, **the system shall** remove only the Repository copy; the same signed file kept on the Intake request it was signed from, and the completed envelope at DocuSign, are not removed by this run, and that gap is a written-down known gap, not a miss.

```rule
id: legal-repository-document.erase-after-retention.r.erase-is-repository-only-for-now
ears: event
uses: []
cases: [link]
states: [legal-repository-document.s.past-retention]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.erase-after-retention.x.the-request-copy-survives-the-erase]
proofs: []
sources:
  - pm:request-2026-11-14-repository-hitansh-answers.md "A. Only the Repository copy for now, and the request keeping its own copy is written down as a known gap"
```

Atlas LB-782. feat.repository-download-and-delete.scope.erase-trace already writes down that an
erase leaves no trace; this is the same kind of accepted gap, for the request's own copy and
DocuSign's envelope rather than for a trace.

#### legal-repository-document.erase-after-retention.r.no-legal-hold-for-now · There is no Legal hold; every document is erased strictly on its 7 years
**The system shall** offer no Legal hold switch, or any other way, for a Legal Admin to make the retention timer skip a document; every document is erased strictly when its 7 years end, the same as dec.2026-11-13.every-newly-due-document-waits-a-day.

```rule
id: legal-repository-document.erase-after-retention.r.no-legal-hold-for-now
ears: ubiquitous
uses: []
cases: [who-may]
states: [legal-repository-document.s.past-retention]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.erase-after-retention.x.no-hold-stops-the-erase]
proofs: []
sources:
  - pm:request-2026-11-14-repository-hitansh-answers.md "B: no hold for now. Documents are erased strictly when their 7 years end (same as LB-744)."
```

Atlas LB-783.

#### legal-repository-document.erase-after-retention.r.no-advance-warning-for-now · Nobody is told ahead of a document becoming due by time passing
**When** the passing of time alone makes documents due for the retention erase, **the system shall** warn nobody ahead of the run; no email, and nothing shown inside the Repository.

```rule
id: legal-repository-document.erase-after-retention.r.no-advance-warning-for-now
ears: event
uses: []
cases: [time]
states: [legal-repository-document.s.past-retention]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.erase-after-retention.x.no-email-before-the-erase]
proofs: []
sources:
  - pm:request-2026-11-14-repository-hitansh-answers.md "C"
```

Atlas LB-784, answered C: no warning, over the recommended option (an email to the Legal Admins 30
days ahead). This is unlike legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first, which warns when a person's own edit makes a document newly due.

#### legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first · A change that would make a document due for the erase asks first
**If** a Legal user's change to a document's End date, or an undo of its Terminated, would make legal-repository-document.c.past-seven-years hold, **then the system shall** warn before saving, in the erase warning dialog, saying the document will be erased in 24 hours, and save the change only if the person confirms; Cancel saves nothing.

```rule
id: legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first
ears: unwanted
uses: [legal-repository-document.c.past-seven-years, legal-repository-document.f.end-date, legal-repository-document.f.terminated-on]
cases: [bad-input]
states: [legal-repository-document.s.past-retention]
status: decided
decision: dec.2026-11-13.every-newly-due-document-waits-a-day
questions: []
examples: [legal-repository-document.erase-after-retention.x.a-typo-of-2016, legal-repository-document.erase-after-retention.x.raj-confirms-an-old-end-date]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Warn before saving"
  - pm:request-2026-11-12-repository.md "24 hours, like uploads"
  - pm:request-2026-11-12-repository.md "lets keep it 7 years long after expiry for now (might change later or can be configurable)"
```

dec.2026-11-13.warn-before-an-edit-makes-it-due decided the warning, and
dec.2026-11-13.every-newly-due-document-waits-a-day its words: the erase comes 24 hours after the
confirmed edit (legal-repository-document.erase-after-retention.r.a-newly-due-document-waits-a-day). Without the warning, one wrong year picked in the End date
calendar would erase a document a day later with no way back. The dialog is screen.repository-retention-warning.

#### legal-repository-document.erase-after-retention.r.a-newly-due-document-waits-a-day · A run leaves a document whose erase-not-before time has not come
**While** a document's erase-not-before time is later than the moment the retention timer runs, **when** the timer runs, **the system shall** leave that document, though it is past its 7 years, and erase it at the first run at or after that time.

```rule
id: legal-repository-document.erase-after-retention.r.a-newly-due-document-waits-a-day
ears: complex
uses: [legal-repository-document.c.past-retention, legal-repository-document.f.erase-not-before]
cases: [time]
states: [legal-repository-document.s.past-retention]
status: decided
decision: dec.2026-11-13.every-newly-due-document-waits-a-day
questions: []
examples: [legal-repository-document.erase-after-retention.x.a-2015-nda-is-uploaded, legal-repository-document.erase-after-retention.x.raj-confirms-an-old-end-date]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "24 hours, like uploads"
  - pm:request-2026-11-12-repository.md "lets keep it 7 years long after expiry for now (might change later or can be configurable)"
  - pm:request-2026-11-12-repository.md "Warn and if user still does it, delete it the next day (basically 24 hours, show the warnong accordingly)"
```

dec.2026-11-13.every-newly-due-document-waits-a-day records it. When the time is set, 24 hours after
an add or a person's edit made the document past its 7 years, is
legal-repository-document.r.a-newly-due-document-waits-a-day. A document that becomes due only because
days pass (its 7 years end on their own) has no such day: it is erased at the next run
(legal-repository-document.erase-after-retention.r.erases-what-is-past-retention). The warning at
an add is legal-repository-document.r.a-newly-due-document-waits-a-day; the warning
before an edit is legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first.

#### legal-repository-document.erase-after-retention.r.a-run-that-stops-part-way · A run that stops part way is finished by the next run
**If** a run stops part way, on one document (its row is gone but its file is not, or the reverse) or across documents (it reached some of those past retention and not others), **then the system shall** finish what is left at the next run, and keep a half-erased document off every list and every read meanwhile.

```rule
id: legal-repository-document.erase-after-retention.r.a-run-that-stops-part-way
ears: unwanted
uses: [legal-repository-document.f.file]
cases: [part-done, call-fails, read-cap]
states: [legal-repository-document.s.past-retention]
level: edge
status: unknown
decision: none
questions: [q.legal-repository-document-erase-stops-part-way]
examples: [legal-repository-document.erase-after-retention.x.the-file-store-is-down]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Yes, plus a retention erase"
```

#### legal-repository-document.erase-after-retention.r.a-download-already-started-finishes · A download already under way when the erase runs finishes
**While** a person's download or group .zip of a document is already under way, **when** the timer erases that document, **the system shall** let that download finish, and refuse any download asked for after the erase as legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends refuses it.

```rule
id: legal-repository-document.erase-after-retention.r.a-download-already-started-finishes
ears: complex
uses: []
cases: [same-time]
states: [legal-repository-document.s.past-retention]
level: edge
status: unknown
decision: none
questions: [q.legal-repository-document-erase-during-a-download]
examples: [legal-repository-document.erase-after-retention.x.raj-is-downloading-at-midnight]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Yes, plus a retention erase"
```

## 3. Examples

```example
id: legal-repository-document.erase-after-retention.x.a-2017-nda-is-erased
rules: [legal-repository-document.erase-after-retention.r.erases-what-is-past-retention, legal-repository-document.erase-after-retention.r.what-trace-an-erase-leaves, legal-repository-document.erase-after-retention.r.how-often-it-runs]
case: time
states: [legal-repository-document.s.past-retention]
given:
  - "Birch Labs NDA 2016" has End date 30 Jun 2017, so it expired on 1 Jul 2017
  - it has 2 custom fields, its import and its stored PDF; Birch Labs is also the counterparty of other documents
when: the retention timer runs on the night of 1 Jul 2024
then:
  - the document, its 2 custom fields, its import and its PDF are erased
  - no history, audit, log or activity row is written about it
  - read back: on 2 Jul 2024 Ana searches the list for Birch Labs NDA 2016 and finds nothing; no screen anywhere shows the document existed
proof: none
```

```example
id: legal-repository-document.erase-after-retention.x.the-request-copy-survives-the-erase
rules: [legal-repository-document.erase-after-retention.r.erase-is-repository-only-for-now]
case: link
states: [legal-repository-document.s.past-retention]
given:
  - "Birch Labs NDA 2016" was fetched into the Repository once signed, from Intake request RQ-900
  - its 7 years end, and the retention timer runs
when: the document is erased
then:
  - the Repository document, its custom fields, its import and its file are gone
  - read back: RQ-900 still shows its own copy of the signed file in Intake, untouched; the Repository has nothing with that name
proof: none
```

```example
id: legal-repository-document.erase-after-retention.x.no-hold-stops-the-erase
rules: [legal-repository-document.erase-after-retention.r.no-legal-hold-for-now]
case: who-may
states: [legal-repository-document.s.past-retention]
given:
  - "Birch Labs NDA 2016" is past its 7 years; Ana is a Legal Admin
when: Ana opens the document, looking for a way to stop the erase
then:
  - no Legal hold switch or control of any kind exists on the details page
  - read back: the retention timer still erases it that night; nothing Ana could have clicked would have stopped it
proof: none
```

```example
id: legal-repository-document.erase-after-retention.x.no-email-before-the-erase
rules: [legal-repository-document.erase-after-retention.r.no-advance-warning-for-now]
case: time
states: [legal-repository-document.s.past-retention]
given:
  - "Birch Labs NDA 2016" will become past its 7 years on 1 Jul, by the passing of time alone
when: the days before 1 Jul pass, and then the retention timer runs that night
then:
  - no email is sent to any Legal Admin, and nothing inside the Repository shows it was coming
  - read back: the first anyone sees of it is the document missing from the list the next morning
proof: none
```

```example
id: legal-repository-document.erase-after-retention.x.the-old-msa-was-extended
rules: [legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased]
case: time
states: [legal-repository-document.s.past-retention, legal-repository-document.s.active]
given:
  - "Orbit MSA" has End date 31 Mar 2018; its 7 years ended in 2025, so it waits for the erase
  - in the afternoon, Meera, a Legal Admin, sets its End date to 31 Mar 2028
when: the retention timer runs that night
then:
  - "Orbit MSA" is not erased: the run reads it as Active
  - read back: the next morning the list shows "Orbit MSA", Active, End date 31 Mar 2028, with its custom fields and file
proof: none
```

```example
id: legal-repository-document.erase-after-retention.x.a-typo-of-2016
rules: [legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first]
case: bad-input
states: [legal-repository-document.s.past-retention]
given:
  - "Acme MSA" has End date 31 Dec 2026
when: on 12 Nov 2026, Raj, a Legal Junior, means to pick 31 Dec 2027 in its End date calendar and picks 31 Dec 2017 by mistake
then:
  - before anything is saved, he is warned that the document will be erased in 24 hours
  - he cancels, and the End date stays 31 Dec 2026
proof: none
```

```example
id: legal-repository-document.erase-after-retention.x.raj-confirms-an-old-end-date
rules: [legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first, legal-repository-document.erase-after-retention.r.a-newly-due-document-waits-a-day]
case: state
states: [legal-repository-document.s.past-retention]
given:
  - "Orbit NDA" has End date 31 Dec 2026, and its paper copy shows it really ended on 30 Jun 2017
when: on 12 Nov 2026, Raj picks 30 Jun 2017 in its End date calendar, reads the warning, and confirms
then:
  - the End date is saved as 30 Jun 2017, and the document reads Expired
  - the retention run on the night of 12 Nov leaves it, since 24 hours have not passed since his edit
  - read back: on the morning of 13 Nov the list still shows "Orbit NDA"; on the morning of 14 Nov, after the run on the night of 13 Nov, it is gone for good
proof: none
```

```example
id: legal-repository-document.erase-after-retention.x.a-2015-nda-is-uploaded
rules: [legal-repository-document.erase-after-retention.r.a-newly-due-document-waits-a-day]
case: time
states: [legal-repository-document.s.past-retention]
given:
  - the retention timer runs every night
  - an NDA with End date 30 Jun 2015 is signed by both sides
when: at 10:00 on 12 Nov 2026, Ana, a Legal Senior, uploads it, and it is added as "Kestrel NDA 2015"
then:
  - the run on the night of 12 Nov leaves it, since 24 hours have not passed
  - read back: on the morning of 13 Nov the list still shows "Kestrel NDA 2015"; on the morning of 14 Nov, after the run on the night of 13 Nov, it shows no such document, and its file and custom fields are gone
proof: none
```

```example
id: legal-repository-document.erase-after-retention.x.the-file-store-is-down
rules: [legal-repository-document.erase-after-retention.r.a-run-that-stops-part-way]
case: call-fails
states: [legal-repository-document.s.past-retention]
given:
  - 3 documents are past retention; the run erases the first, then the file store stops answering on the second
when: the run ends, and the next night's run starts
then:
  - meanwhile the second document is on no list and reads as deleted
  - the next run erases what is left of the second and all of the third
  - read back: after the second run, none of the 3 documents, custom fields, imports or files is found
proof: none
```

```example
id: legal-repository-document.erase-after-retention.x.raj-is-downloading-at-midnight
rules: [legal-repository-document.erase-after-retention.r.a-download-already-started-finishes]
case: same-time
states: [legal-repository-document.s.past-retention]
given:
  - "Birch Labs NDA 2016" is past retention, and Raj has its details page open late at night
  - Raj presses Download, and the file has started coming
when: the retention timer erases it before the file has finished
then:
  - Raj's download finishes, and he has the file
  - a second press of Download on his open page is refused with "This document was deleted."
  - read back: Raj opens the saved file and it is whole; the next morning the list has no "Birch Labs NDA 2016"
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-repository-document.erase-after-retention~legal-repository-import.l.document | legal-repository-import.l.document | cascade | the import the erased document came from is erased with it; a Clavia document's certificate is erased too, as its own file and not by this link (dec.2026-11-19.legal-repository-document-delete-erases-the-certificate) | legal-repository-document.erase-after-retention.r.erases-what-is-past-retention | decided | see legal-repository-document.erase-after-retention.r.erases-what-is-past-retention |
| legal-repository-document.erase-after-retention~legal-review-row.l.repository-document | legal-review-row.l.repository-document | keep | when the erased document is a row of one or more review tables, each row stays with its answers, comments and History, marked No longer in the Repository under its name; the document no longer opens from it | legal-review-row.r.a-gone-repository-document-leaves-the-row-marked | decided | see legal-review-row.r.a-gone-repository-document-leaves-the-row-marked |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-repository-document.erase-after-retention~legal-repository-document.s.past-retention | legal-repository-document.s.past-retention | cascade | a document waiting for the erase is erased at the next run, with its custom fields, import, file and, for a Clavia document, its certificate (dec.2026-11-19.legal-repository-document-delete-erases-the-certificate), unless it is back in force by then | legal-repository-document.erase-after-retention.r.erases-what-is-past-retention | decided | see legal-repository-document.erase-after-retention.r.erases-what-is-past-retention |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-repository-document.erase-after-retention.k.same-time | same-time | legal-repository-document.erase-after-retention.r.a-download-already-started-finishes |
| legal-repository-document.erase-after-retention.k.copy | copy | n/a: the erase copies nothing; it keeps no copy of what it erases |
| legal-repository-document.erase-after-retention.k.outside | outside | n/a: the erase sends nothing out of the app; it erases the stored file where the app keeps it, which q.legal-repository-document-where-files-are-stored settles |
| legal-repository-document.erase-after-retention.k.who-may | who-may | n/a: no person starts the erase and no screen offers it; only actor.repository-retention-timer runs it |
| legal-repository-document.erase-after-retention.k.time | time | legal-repository-document.erase-after-retention.r.how-often-it-runs |
| legal-repository-document.erase-after-retention.k.part-done | part-done | legal-repository-document.erase-after-retention.r.a-run-that-stops-part-way |
| legal-repository-document.erase-after-retention.k.call-fails | call-fails | legal-repository-document.erase-after-retention.x.the-file-store-is-down |
| legal-repository-document.erase-after-retention.k.empty-input | empty-input | n/a: the timer takes no input; a run that finds no document past retention erases nothing and writes nothing |
| legal-repository-document.erase-after-retention.k.deleted-link | deleted-link | n/a: a document a Legal user deleted before the run went with its custom fields, import and file (legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file), so the run never finds it |
| legal-repository-document.erase-after-retention.k.read-cap | read-cap | legal-repository-document.erase-after-retention.r.a-run-that-stops-part-way |
| legal-repository-document.erase-after-retention.k.takes-the-certificate | takes-the-certificate | legal-repository-document.erase-after-retention.r.erases-what-is-past-retention |

## 7. Screen text that must match
None: the erase is started by a timer, has no control, and says nothing on any screen. A person
whose page still shows an erased document meets the delete page's refusal
(legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends).

## 8. Open questions

```question
id: q.legal-repository-document-erase-leaves-a-trace
blocks: [legal-repository-document.erase-after-retention.r.what-trace-an-erase-leaves]
ask: When the retention erase removes a document, what record says it happened?
options: [one history row of ids only, the document's id and the erase date, with no name, counterparty or file; nothing shows the record ever existed; a row with the document's name and counterparty]
recommended: one history row of ids only, the document's id and the erase date, with no name, counterparty or file
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: nothing — pm:request-2026-11-12-repository.md "Nothing shows the record ever existed, note it we can solve it later". dec.2026-11-12.an-erase-leaves-no-trace carries it; how often the timer runs, the other half of the first ask, is q.legal-repository-document-erase-how-often
```

```question
id: q.legal-repository-document-erase-how-often
blocks: [legal-repository-document.erase-after-retention.r.how-often-it-runs]
ask: How often does the retention timer run?
options: [once a day, at night; once a week; once a month]
recommended: once a day, at night
default_if_no_answer: once a day, at night
door: two-way
level: main
who: [engineering]
status: open
answer: none
```

It is recommended because a document past its keep should not stay much longer than its 7 years,
and a daily run reads few documents.

```question
id: q.legal-repository-document-a-hand-edit-puts-it-past-retention
blocks: [legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first]
ask: A Legal user sets an End date more than 7 years back, sets Renewal None on an agreement whose End date is that old, or undoes Terminated on one. The document is then past retention, and the next run erases it for good. What should happen?
options: [the save asks first, saying the document will be erased at the next retention run, and saves only on yes; the erase leaves alone any document whose Last updated is under 30 days old; nothing: it is erased at the next run like any document past retention]
recommended: the save asks first, saying the document will be erased at the next retention run, and saves only on yes
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the save asks first, saying the document will be erased at the next retention run, and saves only on yes — decided by Hitansh Chandra, pm:request-2026-11-12-repository.md "Warn before saving". dec.2026-11-13.warn-before-an-edit-makes-it-due carries it
```

It was recommended because one wrong pick in a calendar would otherwise delete a signed document for
good that night, and the person who made it would not know. It is a one-way door: it decides when
stored documents are erased.

```question
id: q.legal-repository-document-erase-stops-part-way
blocks: [legal-repository-document.erase-after-retention.r.a-run-that-stops-part-way]
ask: A retention run stops part way, inside one document's erase or after some of the documents due. What is left, and who finishes it?
options: [the next run finishes it, and meanwhile a half-erased document is on no list and reads as deleted; the run is retried at once until it ends; a half-erased document comes back whole]
recommended: the next run finishes it, and meanwhile a half-erased document is on no list and reads as deleted
default_if_no_answer: the next run finishes it, and meanwhile a half-erased document is on no list and reads as deleted
door: two-way
level: edge
who: [engineering]
status: open
answer: none
```

```question
id: q.legal-repository-document-erase-during-a-download
blocks: [legal-repository-document.erase-after-retention.r.a-download-already-started-finishes]
ask: A person is downloading a document, or a .zip that holds it, at the moment the timer erases it. What happens?
options: [a download already under way finishes, and one asked for after the erase is refused as deleted; the download is cut off; the erase waits until no download of it is running]
recommended: a download already under way finishes, and one asked for after the erase is refused as deleted
default_if_no_answer: a download already under way finishes, and one asked for after the erase is refused as deleted
door: two-way
level: edge
who: [engineering]
status: open
answer: none
```
