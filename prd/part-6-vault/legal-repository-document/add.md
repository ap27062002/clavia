---
id: legal-repository-document.add
kind: action
thing: legal-repository-document
verb: create
title: Make a Repository document from a file that passed its checks
feature: feat.repository-add.scope.extraction
who_may: [actor.lawyer, actor.legal-admin, actor.docusign-connect]
started_from: []
started_by: [legal-repository-import.check]
touches: [legal-repository-document.l.envelope]
writes_fields: [legal-repository-document.f.name, legal-repository-document.f.counterparty, legal-repository-document.f.type, legal-repository-document.f.end-date, legal-repository-document.f.signed-date, legal-repository-document.f.last-updated, legal-repository-document.f.created-on, legal-repository-document.f.source, legal-repository-document.f.file, legal-repository-document.f.file-format, legal-repository-document.f.envelope-id, legal-repository-document.f.envelope-document, legal-repository-document.f.custom-fields, legal-repository-field.f.key, legal-repository-field.f.value, legal-repository-field.f.kind, legal-repository-field.f.source-passage, legal-repository-document.f.erase-not-before, legal-repository-document.f.owner, legal-repository-document.f.shared-with, legal-repository-document.f.general-access, legal-repository-document.f.request, legal-repository-document.f.certificate]
writes_history: []
edits_kinds: []
reads: [legal-repository-import]
ours: no-code-yet
status: draft
old_ids: []
---

# Make a Repository document from a file that passed its checks

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-repository-document-add.md](../../answers/legal-repository-document-add.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
No person presses anything. legal-repository-import.check starts this action the moment an
incoming file passes every check, whichever way it came in: uploaded from a computer, picked in
SharePoint or Google Drive, or signed by everyone in DocuSign. It makes the one Repository document
the file becomes: its name, its stored file, its source, the fields the extractor read, the type the
matcher set, and its custom fields. It hands the new document's id back to the check, which marks the
import Added and points it at the document (legal-repository-import.check.r.a-pass-starts-the-add). Nothing of this is built yet (`ours: no-code-yet`).

What the add may fill, and what it leaves blank, are the thing's own rules:
legal-repository-document.r.a-value-not-found-stays-blank, legal-repository-document.r.type-is-matched-once-at-50-percent
and legal-repository-document.r.read-counterparty-names-are-kept-as-read. The counterparty names the
add reads stay on the new document only; no list of names elsewhere is told
(legal-repository-document.add.r.read-names-are-stored-on-the-document). Which custom fields a
document gets is legal-repository-field.r.the-ai-decides-which-fields. A document is only ever made
from a file that passed (legal-repository-document.r.only-fully-signed-documents-are-kept). The add
sets the owner, General access Restricted and, for a Clavia document, the Viewers copied from its
request (legal-repository-document.r.a-clavia-documents-viewers-are-copied-once). The add
writes no history row (legal-repository-document.history.none).

## 2. Rules

#### legal-repository-document.add.r.one-document-per-passed-import · A file that passes becomes one document
**When** legal-repository-import.check passes a file, **the system shall** make one Repository document from it, holding the file in its own format, its source, the envelope and the envelope's document it was signed as when it came from DocuSign, the fields the extractor read and the type the matcher set, with Created on and Last updated set to that moment, and shall hand the new document's id back to the check.

```rule
id: legal-repository-document.add.r.one-document-per-passed-import
ears: event
uses: [legal-repository-document.f.source, legal-repository-document.f.file, legal-repository-document.f.created-on, legal-repository-document.f.envelope-id, legal-repository-document.f.envelope-document, legal-repository-document.f.erase-not-before]
cases: []
states: [legal-repository-document.s.active]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.add.x.acme-msa-arrives, legal-repository-document.add.x.a-kestrel-dpa-from-docusign]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Each file goes through the checks in 10.4. Only files that pass are added."
  - pm:request-2026-11-12-repository.md "Counterparty, Type, End date, Renewal, Signed date and the custom fields are filled by OCR"
  - pm:request-2026-11-12-repository.md "Clavia copies each file in and stores it; it does not just link to it or index it."
  - pm:request-2026-11-12-repository.md "the signed document is added to the Repository automatically, with Source"
```

A document already past its End date arrives Expired, since the status is worked out when it is
read (legal-repository-document.r.status-is-worked-out-when-read). A document that arrives already past
its 7 years gets legal-repository-document.f.erase-not-before, 24 hours on, as legal-repository-document.r.a-newly-due-document-waits-a-day says.

#### legal-repository-document.add.r.the-name-is-the-file-name · A document is named after its file
**When** a document is made, **the system shall** name it after its file, without the extension; a document signed in Clavia takes the name of the request document it was signed from.

```rule
id: legal-repository-document.add.r.the-name-is-the-file-name
ears: event
uses: [legal-repository-document.f.name]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.add.x.birch-labs-keeps-its-file-name, legal-repository-document.add.x.a-kestrel-dpa-from-docusign]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "File name without its extension; a Clavia document takes its request document's name"
```

The title printed inside the document is not read for the name. This answers
q.legal-repository-document-name-from-file-or-title.

#### legal-repository-document.add.r.a-duplicate-is-added-with-a-number · A duplicate is still added, under a numbered name
**When** a new document's name, counterparty and type are all the same as those of a document already in the Repository, **the system shall** still add it, numbered the way a computer numbers repeated downloads, "Name (1)", then "Name (2)"; when any of the three differs, it keeps its own name with no number.

```rule
id: legal-repository-document.add.r.a-duplicate-is-added-with-a-number
ears: event
uses: [legal-repository-document.c.is-duplicate, legal-repository-document.f.name]
cases: [copy, deleted-link]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.add.x.a-second-acme-msa, legal-repository-document.add.x.the-first-copy-is-gone]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "A file counts as a duplicate when its"
  - pm:request-2026-11-12-repository.md "Its name gets a number, the way a computer names repeated downloads"
  - pm:request-2026-11-12-repository.md "Name (1)"
  - pm:request-2026-11-12-repository.md "Name (2)"
  - pm:request-2026-11-12-repository.md "If any of the three differs, it is simply added under its own name."
```

The test runs when the document is made, against the documents that exist at that moment.

Atlas LB-800 asked separately: when an incoming file's content is exactly the same as a file
already stored (not only the same name, counterparty and type that
legal-repository-document.c.is-duplicate tests), should it still be added? It is, numbered the
same way.

#### legal-repository-document.add.r.an-identical-file-is-still-added-for-now · A file identical to one already stored is still added, numbered, for now
**When** an incoming file's content is exactly the same as a file already stored in the Repository, **the system shall** still add it, numbered the same way as a name-counterparty-type duplicate.

```rule
id: legal-repository-document.add.r.an-identical-file-is-still-added-for-now
ears: event
uses: [legal-repository-document.f.file, legal-repository-document.f.name]
cases: [copy]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-repository-document-how-exact-file-duplicates-are-told-apart]
examples: [legal-repository-document.add.x.the-exact-same-file-again]
proofs: []
sources:
  - pm:request-2026-11-14-repository-hitansh-answers.md "Add it as a numbered copy for now. We will decide later exactly how duplicates are handled."
```

Atlas LB-800. Exactly how a file's content is compared, and whether this test runs beside or
instead of legal-repository-document.c.is-duplicate's name-counterparty-type test, is left to the
developers for later, in the PM's own words.

```question
id: q.legal-repository-document-how-exact-file-duplicates-are-told-apart
blocks: [legal-repository-document.add.r.an-identical-file-is-still-added-for-now]
ask: Two files may be exactly the same even when their name, counterparty or type reads differently (or the same file re-uploaded). How is "exactly the same file" told, and does that test replace, or run beside, legal-repository-document.c.is-duplicate's name-counterparty-type test for numbering?
options: [a hash of the file's bytes, checked beside the existing name-counterparty-type test, each one able to trigger a number on its own; a hash of the file's bytes, replacing the name-counterparty-type test; left to the developers to decide later, as the PM said]
recommended: left to the developers to decide later, as the PM said
default_if_no_answer: left to the developers to decide later, as the PM said
door: two-way
level: edge
who: [engineering]
status: open
answer: none
```

#### legal-repository-document.add.r.the-first-to-finish-keeps-the-plain-name · In one batch, the duplicate that finishes first keeps the plain name
**When** two duplicates come in the same batch, **the system shall** give the plain name to the one whose checks finish first, and "(1)" to the one that finishes next.

```rule
id: legal-repository-document.add.r.the-first-to-finish-keeps-the-plain-name
ears: event
uses: [legal-repository-import.f.batch, legal-repository-document.f.name]
cases: [same-time]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.add.x.two-copies-in-one-batch]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "The one that finishes first is 'Name', the next 'Name (1)'"
```

This answers q.legal-repository-document-duplicates-in-one-batch. The order the files were picked
in does not matter.

#### legal-repository-document.add.r.a-number-is-given-once · A duplicate's number is given once and never changes
**The system shall** give a duplicate its number once, when it is added: a later change to any document's counterparty or type, or the delete of another copy, renames no document, and a new copy takes the lowest number not in use.

```rule
id: legal-repository-document.add.r.a-number-is-given-once
ears: ubiquitous
uses: [legal-repository-document.f.name, legal-repository-document.c.is-duplicate]
cases: [deleted-link]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.add.x.the-gap-is-filled]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "No name ever changes after the add; a new copy takes the lowest free number"
  - pm:request-2026-11-12-repository.md "Its name gets a number, the way a computer names repeated downloads"
```

So legal-repository-document.set-counterparty and legal-repository-document.set-type never rename a
document, even when the change makes it match another one.

#### legal-repository-document.add.r.no-two-copies-share-a-number · Two duplicates finishing at once never get the same name
**If** two duplicates finish their checks at the same moment, **then the system shall** still give them two different names, the lowest free one to the first it writes and the next to the other, and never store one name twice.

```rule
id: legal-repository-document.add.r.no-two-copies-share-a-number
ears: unwanted
uses: [legal-repository-document.f.name]
cases: [same-time]
states: []
level: edge
status: unknown
decision: none
questions: [q.legal-repository-document-two-duplicates-at-the-same-moment]
examples: [legal-repository-document.add.x.ana-and-raj-at-the-same-second]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Its name gets a number, the way a computer names repeated downloads"
```

#### legal-repository-document.add.r.the-confidence-is-not-kept · The type matcher's confidence is used once and dropped
**When** the type matcher has given its type, **the system shall** keep the type only and store no confidence score anywhere.

```rule
id: legal-repository-document.add.r.the-confidence-is-not-kept
ears: event
uses: [legal-repository-document.f.type]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.add.x.acme-msa-arrives]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Is the type matcher's confidence score stored?"
  - pm:request-2026-11-12-repository.md "No"
```

The card's answer is No. This answers
q.legal-repository-document-keeps-the-confidence.

#### legal-repository-document.add.r.sets-the-owner-and-who-may-see-it · The add sets the owner, General access Restricted and a Clavia document's Viewers
**When** a document is added, **the system shall** set its owner to the person who uploaded or picked the file, or for a Clavia document to its request's assignee, unless legal-repository-document.r.no-owner-without-a-legal-assignee leaves it empty, set its General access to Restricted, and leave its Viewers list empty, except that a Clavia document's Viewers are copied from its request as legal-repository-document.r.a-clavia-documents-viewers-are-copied-once says.

```rule
id: legal-repository-document.add.r.sets-the-owner-and-who-may-see-it
ears: event
uses: [legal-repository-document.f.owner, legal-repository-document.f.shared-with, legal-repository-document.f.general-access, legal-repository-import.f.started-by]
cases: []
states: []
status: decided
decision: dec.2026-11-15.repository-share-works-like-playbook-share
questions: []
examples: [legal-repository-document.add.x.birch-labs-is-ana-s]
proofs: []
sources:
  - pm:request-2026-11-15-repository-share.md "Editor - Owner (uploader in case of upload / googledrive / sharepoint & assignee in case of clavia)  & Legal Admin only"
  - pm:request-2026-11-15-repository-share.md "Deal team members in case of Clavia - added by default as viewers in the list (legal roles only), can be removed by Owner and legal admins"
```

Ours (`ours: yes`): General access starts Restricted, as a new playbook's does; the request names
Restricted and Everyone, not which comes first.

#### legal-repository-document.add.r.read-names-are-stored-on-the-document · The counterparty names the add reads are stored on the document only
**When** a document is added, **the system shall** store the counterparty names the extractor read on that document alone, as legal-repository-document.r.read-counterparty-names-are-kept-as-read says, and start no other action with them, so no other document and no Intake request is changed or told.

```rule
id: legal-repository-document.add.r.read-names-are-stored-on-the-document
ears: event
uses: [legal-repository-document.f.counterparty]
cases: []
states: []
status: decided
decision: dec.2026-11-15.counterparty-is-free-text-on-each-document
questions: []
examples: [legal-repository-document.add.x.kestrel-stays-on-its-document]
proofs: []
sources:
  - pm:request-2026-11-15-repository-counterparty-free-text.md "Each document keeps its own names as typed or as the AI read them."
  - pm:request-2026-11-15-repository-counterparty-free-text.md "Remove it (Recommended)"
```

Until 2026-11-15 every name the add stored was handed to a company-wide list of names
(legal-repository-document.add.r.every-stored-name-goes-to-the-name-list, now removed). That list is
gone (dec.2026-11-15.counterparty-is-free-text-on-each-document).

#### legal-repository-document.add.r.every-stored-name-goes-to-the-name-list · Every counterparty name the add stores is handed to the name list
**When** a document is added with a counterparty name, matched to a stored name or not, **the system shall** start legal-counterparty-name.add with that name, and leave to that action alone whether the name is new to the list.

```rule
id: legal-repository-document.add.r.every-stored-name-goes-to-the-name-list
ears: event
uses: [legal-repository-document.f.counterparty, legal-counterparty-name.f.name]
cases: []
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: []
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Store names only"
  - pm:request-2026-11-12-repository.md "First try to match, if you find an approximate match then don't create a new one"
```

Removed on 2026-11-15 by dec.2026-11-15.counterparty-is-free-text-on-each-document: there is no list to hand a name to.

#### legal-repository-document.add.r.custom-fields-come-with-it · The custom fields the extractor found are kept with the document
**When** a document is made, **the system shall** keep each key and value the extractor found as a custom field of that document, in the order they appear in the file, each with the passage it was read from.

```rule
id: legal-repository-document.add.r.custom-fields-come-with-it
ears: event
uses: [legal-repository-document.f.custom-fields, legal-repository-field.f.source-passage, legal-repository-field.c.shown]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.add.x.acme-msa-arrives]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "They are ordered the way they appear in the document."
  - pm:request-2026-11-12-repository.md "Clicking a custom field highlights, in the document on the right, the passage the value was read from, and scrolls it into view."
```

How custom fields are stored, one row each or a list on the document, is
q.legal-repository-field-is-its-own-row; this rule holds either way.

#### legal-repository-document.add.r.a-half-made-document-is-taken-back · An add that stops part way leaves no half-made document
**If** a write of the add fails or never answers part way (the document is written but one of its custom fields or its stored file is not), **then the system shall** take back what it wrote, try the whole add once more, and, if that fails too, end the file as Not added with "Could not be read".

```rule
id: legal-repository-document.add.r.a-half-made-document-is-taken-back
ears: unwanted
uses: [legal-repository-document.f.custom-fields, legal-repository-import.f.reason]
cases: [part-done, call-fails]
states: []
level: edge
status: unknown
decision: none
questions: [q.legal-repository-document-add-is-all-or-nothing]
examples: [legal-repository-document.add.x.a-custom-field-write-fails]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "A file that cannot be opened or read is not added."
```

#### legal-repository-document.add.r.a-clavia-document-takes-its-request-and-certificate · A Clavia document takes its request and the envelope's certificate when it lands
**When** a Clavia import is added as a document, **the system shall** store on the document the request it came from (legal-repository-document.f.request) and the envelope's certificate of completion as a separate file (legal-repository-document.f.certificate), once, and shall copy the certificate and the signed copy into the Repository's store without either ever sitting on a link anyone can open; no document of another source holds either.

```rule
id: legal-repository-document.add.r.a-clavia-document-takes-its-request-and-certificate
ears: event
uses: [legal-repository-document.f.request, legal-repository-document.f.certificate, legal-repository-document.f.source]
cases: []
states: []
status: decided
decision: dec.2026-11-19.a-clavia-document-links-its-request-and-keeps-its-certificate
questions: []
examples: [legal-repository-import.x.an-envelope-with-two-documents]
proofs: []
sources:
  - pm:request-2026-11-19-repository-clavia-request-and-certificate.md "store the request id and the certificate when a document lands;"
  - pm:request-2026-11-19-repository-clavia-request-and-certificate.md "Filled only when Source is Clavia, set once when the document lands, never edited by hand."
  - pm:answers.md "3: A. Never on an open link, for the certificate and the signed copy alike."
```

Neither the certificate nor the signed copy is copied in through a link anyone can open, not even for
the hour the signed copy's copy used to take: the PM decided it on Atlas LB-926
(dec.2026-11-19.legal-repository-document-certificate-copy-link).

## 3. Examples

```example
id: legal-repository-document.add.x.acme-msa-arrives
rules: [legal-repository-document.add.r.one-document-per-passed-import, legal-repository-document.add.r.the-confidence-is-not-kept, legal-repository-document.add.r.custom-fields-come-with-it]
case: happy path
states: [legal-repository-document.s.active]
given:
  - Ana, a Legal Senior, uploads "Acme MSA.pdf", signed by both parties
  - the extractor reads counterparty Acme Corp, End date 31 Dec 2027, Signed date 2 Jan 2025, and the custom fields Notice period (90 days) then Governing law (England)
  - the type matcher says MSA, with a confidence of 72%
when: legal-repository-import.check passes the file
then:
  - one document "Acme MSA" is made, Source Device upload, format PDF, Type Master Services Agreement, Counterparty Acme Corp, Created on and Last updated set to now
  - its custom fields are Notice period, then Governing law; no confidence score is stored
  - Ana is its owner and its General access is Restricted (legal-repository-document.add.r.sets-the-owner-and-who-may-see-it)
  - read back: Ana opens the Repository list and sees the row "Acme MSA · Acme Corp · MSA · Active · 31 Dec 2027 · Device upload"; opening it shows Notice period above Governing law, and nothing says 72%
  - read back: Raj, a Legal Junior who is not its owner, not a Viewer and not a Legal Admin, does not see the row, because a Restricted document shows only to its owner, its Viewers and a Legal Admin (legal-repository-document.r.access-by-source-and-share)
proof: none
```

```example
id: legal-repository-document.add.x.the-exact-same-file-again
rules: [legal-repository-document.add.r.an-identical-file-is-still-added-for-now]
case: copy
states: [legal-repository-document.s.active]
given:
  - "Acme MSA.pdf" is already a document in the Repository
  - Ana uploads the exact same file again, byte for byte, under the same name
when: it passes the checks
then:
  - it is still added, as its own document "Acme MSA (1)"
  - read back: Raj opens the Repository list and sees both "Acme MSA" and "Acme MSA (1)", each its own row and its own copy of the file
proof: none
```

```example
id: legal-repository-document.add.x.a-kestrel-dpa-from-docusign
rules: [legal-repository-document.add.r.one-document-per-passed-import, legal-repository-document.add.r.the-name-is-the-file-name]
case: happy path
states: [legal-repository-document.s.active]
given:
  - an Intake request's document "Kestrel DPA" goes out through DocuSign as the file "kestrel_dpa_v4.docx"
  - every signer signs, and DocuSign's completion starts legal-repository-import.add-signed-in-clavia
when: the import passes its checks
then:
  - the document is named "Kestrel DPA", Source Clavia, and keeps the envelope's id
  - read back: Ana opens the Repository list and sees "Kestrel DPA" with Source Clavia; its details page shows Source Clavia
proof: none
```

```example
id: legal-repository-document.add.x.birch-labs-keeps-its-file-name
rules: [legal-repository-document.add.r.the-name-is-the-file-name]
case: happy path
states: []
given:
  - Ana uploads "Birch Labs NDA v3 FINAL.docx", whose first page is headed "Mutual Non-Disclosure Agreement"
when: the file passes its checks
then:
  - the document is named "Birch Labs NDA v3 FINAL", not "Mutual Non-Disclosure Agreement"
  - read back: Ana opens it from the list, and the details page title reads Birch Labs NDA v3 FINAL
proof: none
```

```example
id: legal-repository-document.add.x.a-second-acme-msa
rules: [legal-repository-document.add.r.a-duplicate-is-added-with-a-number]
case: copy
states: []
given:
  - the Repository holds "Acme MSA", counterparty Acme Corp, type MSA
when: Raj uploads another "Acme MSA.pdf" read as Acme Corp and MSA, and then one read as Acme GmbH and MSA
then:
  - the first is added as "Acme MSA (1)"
  - the second keeps the plain name "Acme MSA", because its counterparty differs
  - read back: the list, searched for Acme MSA, shows "Acme MSA" (Acme Corp), "Acme MSA (1)" (Acme Corp) and "Acme MSA" (Acme GmbH)
proof: none
```

```example
id: legal-repository-document.add.x.the-first-copy-is-gone
rules: [legal-repository-document.add.r.a-duplicate-is-added-with-a-number]
case: deleted-link
states: []
given:
  - the Repository held "Acme MSA" (Acme Corp, MSA), and Meera, a Legal Admin, deleted it for good this morning
when: Ana uploads "Acme MSA.pdf", read as Acme Corp and MSA
then:
  - it is no duplicate, since no document has that name, counterparty and type now; it is added as "Acme MSA", with no number
  - read back: the list shows one "Acme MSA" row
proof: none
```

```example
id: legal-repository-document.add.x.two-copies-in-one-batch
rules: [legal-repository-document.add.r.the-first-to-finish-keeps-the-plain-name]
case: same-time
states: []
given:
  - no "Orbit SOW" is in the Repository
  - Ana picks "Orbit SOW.pdf" (12 pages, a scan) and then "Orbit SOW.docx" (2 pages) in one upload, both read as Orbit Ltd and SoW
when: the short DOCX finishes its checks first
then:
  - the DOCX is "Orbit SOW" and the scanned PDF, which finishes later, is "Orbit SOW (1)"
  - read back: Ana reloads the list and sees "Orbit SOW" with format DOCX and "Orbit SOW (1)" with format PDF
proof: none
```

```example
id: legal-repository-document.add.x.the-gap-is-filled
rules: [legal-repository-document.add.r.a-number-is-given-once]
case: deleted-link
states: []
given:
  - the Repository holds "Acme MSA", "Acme MSA (1)" and "Acme MSA (2)", all Acme Corp and MSA
  - Meera deletes "Acme MSA (1)" for good, and Raj changes the counterparty of "Acme MSA (2)" to Acme GmbH
when: Ana uploads one more "Acme MSA.pdf", read as Acme Corp and MSA
then:
  - "Acme MSA (2)" keeps its name, though it is no longer a duplicate
  - the new document is "Acme MSA (1)", the lowest number not in use
  - read back: the list shows "Acme MSA", "Acme MSA (1)" (the new one, Created on today) and "Acme MSA (2)" (Acme GmbH)
proof: none
```

```example
id: legal-repository-document.add.x.ana-and-raj-at-the-same-second
rules: [legal-repository-document.add.r.no-two-copies-share-a-number]
case: same-time
states: []
given:
  - the Repository holds "Acme MSA" (Acme Corp, MSA)
  - Ana and Raj each upload a copy of "Acme MSA.pdf", and both finish their checks in the same second
when: both adds write
then:
  - one is "Acme MSA (1)" and the other "Acme MSA (2)"; no two documents are named "Acme MSA (1)"
  - read back: the list shows "Acme MSA", "Acme MSA (1)" and "Acme MSA (2)"
proof: none
```


```example
id: legal-repository-document.add.x.birch-labs-is-ana-s
rules: [legal-repository-document.add.r.sets-the-owner-and-who-may-see-it]
case: happy path
states: []
given:
  - Ana uploads "Birch Labs NDA.pdf" from her computer
when: it passes its checks and is added
then:
  - its owner is Ana, its General access is Restricted, and its Viewers list is empty
  - read back: Ana's row menu offers Share; Meera, a Legal Junior, does not see the document
proof: none
```

```example
id: legal-repository-document.add.x.kestrel-stays-on-its-document
rules: [legal-repository-document.add.r.read-names-are-stored-on-the-document]
case: happy path
states: []
given:
  - "Acme MSA" holds the counterparty name Acme Corp
when: two documents are added, one read as Kestrel Ventures LLP and one read as ACME Corp.
then:
  - the first holds Kestrel Ventures LLP, and the second holds ACME Corp., spelled as read, not Acme Corp
  - "Acme MSA" still holds Acme Corp, unchanged
  - read back: the Counterparty chip on the list offers Acme Corp, ACME Corp. and Kestrel Ventures LLP, each counting 1
proof: none
```

```example
id: legal-repository-document.add.x.a-custom-field-write-fails
rules: [legal-repository-document.add.r.a-half-made-document-is-taken-back]
case: call-fails
states: []
given:
  - Ana uploads "Birch Labs NDA.pdf"; it passes its checks
when: the add writes the document and its first custom field, and the write of the second custom field times out, on the first try and on the second
then:
  - the document and its custom fields are taken back
  - Ana's Upload details lists the file under Could not be read
  - read back: Ana reloads the list; no "Birch Labs NDA" row is there, and no In process row for it
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-repository-document.add~legal-repository-document.l.envelope | legal-repository-document.l.envelope | keep | a Clavia document keeps its envelope's id; the envelope is DocuSign's and is not changed | legal-repository-document.add.r.one-document-per-passed-import | decided | see legal-repository-document.add.r.one-document-per-passed-import |

## 5. People part way through
None: a new document has nobody waiting on it. The import it comes from leaves
legal-repository-import.s.mid-check through legal-repository-import.check, whose page holds that
row.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-repository-document.add.k.same-time | same-time | legal-repository-document.add.r.no-two-copies-share-a-number |
| legal-repository-document.add.k.copy | copy | legal-repository-document.add.r.a-duplicate-is-added-with-a-number |
| legal-repository-document.add.k.outside | outside | n/a: the add writes what legal-repository-import.check brought back from the reader, the matcher and the extractor; it calls nothing outside the app itself |
| legal-repository-document.add.k.who-may | who-may | n/a: no person starts the add; legal-repository-import.check starts it once a file passes, and who may bring a file in is on the three import pages |
| legal-repository-document.add.k.time | time | n/a: the document is made the moment its checks pass; its status is worked out each time it is read, so the add stores no status |
| legal-repository-document.add.k.part-done | part-done | legal-repository-document.add.r.a-half-made-document-is-taken-back |
| legal-repository-document.add.k.call-fails | call-fails | legal-repository-document.add.x.a-custom-field-write-fails |
| legal-repository-document.add.k.empty-input | empty-input | legal-repository-document.r.a-value-not-found-stays-blank |
| legal-repository-document.add.k.deleted-link | deleted-link | legal-repository-document.add.x.the-first-copy-is-gone |
| legal-repository-document.add.k.read-cap | read-cap | n/a: the add reads the one import the check hands it, and asks whether one document with the same name, counterparty and type exists; neither read lists rows for anyone to see |
| legal-repository-document.add.k.numeric-range | numeric-range | n/a: the add writes no number field; the custom fields' order is the order of the document's list, not a stored number |

## 7. Screen text that must match
None: the add has no control of its own. The words a person sees when it ends (the finished
card's summary) belong to legal-repository-import.r.the-finished-card.

## 8. Open questions

```question
id: q.legal-repository-document-name-from-file-or-title
blocks: [legal-repository-document.add.r.the-name-is-the-file-name]
ask: A document's Name is "the file name, or the title read from the document". Which one, and when?
options: [the file name without its extension, and a Clavia document takes its request document's name; the title read from the document, and the file name only when no title is found; the file name always, extension kept]
recommended: the file name without its extension, and a Clavia document takes its request document's name
default_if_no_answer: the file name without its extension, and a Clavia document takes its request document's name
door: two-way
level: main
who: [product]
status: answered
answer: the first option — pm:request-2026-11-12-repository.md "File name without its extension; a Clavia document takes its request document's name"
```

```question
id: q.legal-repository-document-duplicates-in-one-batch
blocks: [legal-repository-document.add.r.the-first-to-finish-keeps-the-plain-name]
ask: Two duplicates come in one batch. Which one gets "(1)"?
options: [the one that finishes first is Name and the next is Name (1); the one picked first is Name, whatever finishes first]
recommended: the one that finishes first is Name and the next is Name (1)
default_if_no_answer: the one that finishes first is Name and the next is Name (1)
door: two-way
level: edge
who: [product]
status: answered
answer: the first option — pm:request-2026-11-12-repository.md "The one that finishes first is 'Name', the next 'Name (1)'"
```

```question
id: q.legal-repository-document-keeps-the-confidence
blocks: [legal-repository-document.add.r.the-confidence-is-not-kept]
ask: Is the type matcher's confidence score stored on the document?
options: [no: it is used once, against 50 percent, and dropped; yes: it is stored, and a later screen may show it]
recommended: no: it is used once, against 50 percent, and dropped
default_if_no_answer: no: it is used once, against 50 percent, and dropped
door: two-way
level: edge
who: [product]
status: answered
answer: no — pm:request-2026-11-12-repository.md "No", on the line pm:request-2026-11-12-repository.md "Is the type matcher's confidence score stored?"
```

```question
id: q.legal-repository-document-duplicate-number-is-kept
blocks: [legal-repository-document.add.r.a-number-is-given-once]
ask: A duplicate is numbered "Name (1)", "Name (2)" when it is added. Later, a Legal user changes a copy's counterparty or type, or deletes one copy. Do names change, and what number does the next copy take?
options: [no name ever changes after the add, and a new copy takes the lowest number not in use, as a computer does; no name changes, and a new copy takes the number after the highest ever given; names are worked out again after every change, so the copies stay numbered 1, 2, 3 with no gap]
recommended: no name ever changes after the add, and a new copy takes the lowest number not in use, as a computer does
default_if_no_answer: no name ever changes after the add, and a new copy takes the lowest number not in use, as a computer does
door: two-way
level: edge
who: [product]
status: answered
answer: no name ever changes after the add, and a new copy takes the lowest number not in use, as a computer does — decided by Hitansh Chandra, pm:request-2026-11-12-repository.md "No name ever changes after the add; a new copy takes the lowest free number"
```

It is recommended because the request numbers copies "the way a computer names repeated downloads"
(pm:request-2026-11-12-repository.md "Its name gets a number, the way a computer names repeated downloads"),
and a name a person has seen, linked or downloaded should not change under them.

```question
id: q.legal-repository-document-two-duplicates-at-the-same-moment
blocks: [legal-repository-document.add.r.no-two-copies-share-a-number]
ask: Two duplicates of one document finish their checks in the same instant, from two people's uploads. How is it made sure they never get the same numbered name?
options: [the store holds each name once for that counterparty and type, and the second write that finds its name taken takes the next free number; the adds of one name run one after the other, in a queue; two documents may share a name for a moment, and a nightly run numbers them again]
recommended: the store holds each name once for that counterparty and type, and the second write that finds its name taken takes the next free number
default_if_no_answer: the store holds each name once for that counterparty and type, and the second write that finds its name taken takes the next free number
door: two-way
level: edge
who: [engineering]
status: open
answer: none
```

```question
id: q.legal-repository-document-add-is-all-or-nothing
blocks: [legal-repository-document.add.r.a-half-made-document-is-taken-back]
ask: The add writes the document, its custom fields and its stored file. If one of those writes fails or never answers, what is left?
options: [nothing: what was written is taken back, the add is tried once more, and then the file is Not added with Could not be read; the document stays with what was written, and the missing part is written on a later retry; the document stays as it is, without the missing part]
recommended: nothing: what was written is taken back, the add is tried once more, and then the file is Not added with Could not be read
default_if_no_answer: nothing: what was written is taken back, the add is tried once more, and then the file is Not added with Could not be read
door: two-way
level: edge
who: [engineering]
status: open
answer: none
```

It is recommended because a document without some of its custom fields would look complete and
not be; and Not added keeps nothing (legal-repository-import.r.a-file-not-added-keeps-nothing).
