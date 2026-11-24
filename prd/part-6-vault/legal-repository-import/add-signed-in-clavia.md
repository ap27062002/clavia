---
id: legal-repository-import.add-signed-in-clavia
kind: action
thing: legal-repository-import
verb: create
title: A document every signer signed in DocuSign lands in the Repository, exactly once
feature: feat.repository-add.scope.signed-in-clavia
who_may: [actor.docusign-connect]
started_from: [actor.docusign-connect, 6aeb754d03b6cd105ecc1f74, 6ae5ad503687116aeda74a8d]
started_by: []
touches: [legal-repository-import.l.envelope]
writes_fields: [legal-repository-import.f.file-name, legal-repository-import.f.source, legal-repository-import.f.state, legal-repository-import.f.file, legal-repository-import.f.envelope-id, legal-repository-import.f.envelope-document, legal-repository-import.f.created-on]
writes_history: []
edits_kinds: []
reads: [legal-repository-document, legal-request, legal-document]
ours: no-code-yet
status: draft
old_ids: [legal-repository-import.add-signed-in-clavia.r.the-event-starts-the-checks -> legal-repository-import.add-signed-in-clavia.r.a-signed-fetch-starts-the-checks]
---

# A document every signer signed in DocuSign lands in the Repository, exactly once

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-repository-import-add-signed-in-clavia.md](../../answers/legal-repository-import-add-signed-in-clavia.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Clavia learns that an envelope Intake sent out for signature is complete the way Intake does
(legal-repository-import.r.signed-documents-are-fetched-like-intake): two ways in. DocuSign's Connect
event (actor.docusign-connect), received by Intake's `Legal Intake | DocuSign Event | everyone signed`
(6aeb754d03b6cd105ecc1f74), drives it, and a fetch of the envelope's status every 20 minutes, Intake's
`Legal Intake | DocuSign Sync` (6ae5ad503687116aeda74a8d), is the backstop for an event that never
came. When either finds every signer has signed, each signed document of the envelope is brought in
as one import, with source Clavia, named as the request's document and linked to the request, with the envelope's certificate
of completion kept beside it (legal-repository-import.r.one-import-per-signed-document). Each import then goes through
legal-repository-import.check like any other file. An envelope adds its documents once only,
however often an event or a fetch reports it. No person starts this action, and no person sees its
In process row (legal-repository-import.r.a-clavia-import-shows-no-in-process-row). Nothing of this
is built yet.

Intake today: Connect events drive its updates, received by its event automation
(be:entities/WORKFLOW_DEFINITION/6aeb754d03b6cd105ecc1f74_2.json "Legal Intake | DocuSign Event | everyone signed"), and the Sync every 20 minutes is the backstop
(be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_21.json "Every 20 minutes (DocuSign is read at most once per envelope in 16)"), and both read the envelope back through `Legal Intake | DocuSign`
(be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_38.json "read it back (op sync: who signed, a decline, a void, and once complete DocuSign's signed PDF as each document's next version)"),
with the one company DocuSign account
(legal-request.r.one-company-docusign-account-connected-by-admins). Neither has a book page yet.
This action is a new step on the same two ways in, not a change to Intake's. A document still
waiting for a signature never arrives
(legal-repository-document.r.only-fully-signed-documents-are-kept).

## 2. Rules

#### legal-repository-import.add-signed-in-clavia.r.a-signed-fetch-starts-the-checks · A Connect event or the fetch every 20 minutes that finds an envelope signed brings each document in
**When** DocuSign's Connect event for an envelope an Intake request sent, or the fetch of its status every 20 minutes that backs the event up, shows that every signer has signed, **the system shall** read each signed document of that envelope back from DocuSign, make its import as legal-repository-import.r.one-import-per-signed-document says, and start legal-repository-import.check for each import; every value it asks DocuSign for (the envelope and the documents in it) is one the event or the fetch returned.

```rule
id: legal-repository-import.add-signed-in-clavia.r.a-signed-fetch-starts-the-checks
ears: event
uses: [legal-repository-import.f.envelope-id, legal-repository-import.f.envelope-document, legal-repository-import.f.file]
cases: [outside, outside-value]
states: [legal-repository-import.s.in-process]
status: decided
decision: dec.2026-11-13.signed-documents-are-fetched-like-intake
questions: []
examples: [legal-repository-import.add-signed-in-clavia.x.an-envelope-of-two]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "In intake what we do is basically, continuously fetch the status of the documents / envelope sent for signature and if it says signed then we update in the intake, here in repository we need to do the same, but ensure that on mutliple fetching we dont upload duplicated and also solve this delete use case where once deleted we should not again fetch it again"
  - pm:request-2026-11-12-repository.md "When every signer has signed a document sent out from an Intake request through DocuSign, the signed document is added to the Repository automatically, with Source"
  - be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_21.json "Every 20 minutes (DocuSign is read at most once per envelope in 16)"
  - be:entities/WORKFLOW_DEFINITION/6aeb754d03b6cd105ecc1f74_2.json "Legal Intake | DocuSign Event | everyone signed"
  - be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_38.json "read it back (op sync: who signed, a decline, a void, and once complete DocuSign's signed PDF as each document's next version)"
```

The fetch runs every 20 minutes, as Intake's does, and the load it adds is the Add feature's load and cost question.

#### legal-repository-import.add-signed-in-clavia.r.each-envelope-lands-once · An envelope's documents land once, however often an event or a fetch reports it
**If** a Connect event and a fetch both report the same envelope signed, or either reports it again, or two of them report it at the same moment, **then the system shall** make no second import and no second document for any document of that envelope.

```rule
id: legal-repository-import.add-signed-in-clavia.r.each-envelope-lands-once
ears: unwanted
uses: [legal-repository-import.f.envelope-id, legal-repository-import.f.envelope-document, legal-repository-document.f.envelope-id]
cases: [same-time]
states: [legal-repository-import.s.in-process, legal-repository-import.s.added]
remembers: the envelope id and document id on the import while it is In process and on the document once it is Added, until the document is deleted or erased (what is remembered after that is q.legal-repository-import-clavia-after-delete)
status: decided
decision: dec.2026-11-13.signed-documents-are-fetched-like-intake
questions: []
examples: [legal-repository-import.add-signed-in-clavia.x.fetched-twice]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Each signed DocuSign envelope is added exactly once."
  - pm:request-2026-11-12-repository.md "If the completion event arrives twice, or is retried, no second copy is made."
  - pm:request-2026-11-12-repository.md "In intake what we do is basically, continuously fetch the status of the documents / envelope sent for signature and if it says signed then we update in the intake, here in repository we need to do the same, but ensure that on mutliple fetching we dont upload duplicated and also solve this delete use case where once deleted we should not again fetch it again"
```

#### legal-repository-import.add-signed-in-clavia.r.how-a-fetch-knows-it-was-brought-in · An event or a fetch knows a document was already brought in by its envelope and document ids
**When** a Connect event or a fetch reports an envelope signed, **the system shall** look for each of its documents by the pair of envelope id and document id among the imports and the documents, and bring in only a document whose pair is found in neither.

```rule
id: legal-repository-import.add-signed-in-clavia.r.how-a-fetch-knows-it-was-brought-in
ears: event
uses: [legal-repository-import.f.envelope-id, legal-repository-import.f.envelope-document, legal-repository-document.f.envelope-id]
cases: [same-time]
states: [legal-repository-import.s.in-process]
level: edge
status: unknown
decision: none
questions: [q.legal-repository-import-clavia-repeat-fetch]
examples: [legal-repository-import.add-signed-in-clavia.x.fetched-twice]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "I leave this for the devs to solve."
```

#### legal-repository-import.add-signed-in-clavia.r.a-retry-after-a-delete · A document deleted from the Repository is not brought in again
**If** a document an event or a fetch brought in was later deleted for good, **then the system shall** not bring that envelope document in again: its envelope id and document id alone, with no file and no other value, are kept as brought in; what is kept after the retention erase waits on the same question.

```rule
id: legal-repository-import.add-signed-in-clavia.r.a-retry-after-a-delete
ears: unwanted
uses: [legal-repository-import.f.envelope-id, legal-repository-import.f.envelope-document]
cases: [deleted-link, same-time]
states: []
level: main
status: unknown
decision: none
questions: [q.legal-repository-import-clavia-after-delete]
examples: [legal-repository-import.add-signed-in-clavia.x.a-fetch-a-week-later]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "In intake what we do is basically, continuously fetch the status of the documents / envelope sent for signature and if it says signed then we update in the intake, here in repository we need to do the same, but ensure that on mutliple fetching we dont upload duplicated and also solve this delete use case where once deleted we should not again fetch it again"
```

#### legal-repository-import.add-signed-in-clavia.r.the-request-document-is-gone · An envelope whose request or document was deleted is not fetched
**If** the Intake request, or the request document, an envelope was sent from was deleted after it went out, **then the system shall** not fetch that envelope for the Repository, and nothing of it lands.

```rule
id: legal-repository-import.add-signed-in-clavia.r.the-request-document-is-gone
ears: unwanted
uses: [legal-repository-import.f.envelope-id]
cases: [deleted-link]
states: []
level: edge
status: unknown
decision: none
questions: [q.legal-repository-import-clavia-request-gone]
examples: [legal-repository-import.add-signed-in-clavia.x.the-request-was-deleted]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Please redirect this to the dev team, it should not be fetched ideally"
```

#### legal-repository-import.add-signed-in-clavia.r.only-docusign-may-start-it · A call that does not prove it comes from DocuSign brings nothing in
**If** a call reporting an envelope signed does not pass the check Intake's DocuSign hook makes today, or names an envelope no Intake request sent, **then the system shall** refuse it and bring nothing in.

```rule
id: legal-repository-import.add-signed-in-clavia.r.only-docusign-may-start-it
ears: unwanted
uses: [legal-repository-import.f.envelope-id]
cases: [who-may, server-check]
states: []
status: unknown
decision: none
questions: [q.legal-repository-import-clavia-event-is-proven]
examples: [legal-repository-import.add-signed-in-clavia.x.a-forged-call]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Each signed DocuSign envelope is added exactly once."
  - be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_21.json "Every 20 minutes (DocuSign is read at most once per envelope in 16)"
  - be:entities/WORKFLOW_DEFINITION/6aeb754d03b6cd105ecc1f74_2.json "Legal Intake | DocuSign Event | everyone signed"
```

## 3. Examples

```example
id: legal-repository-import.add-signed-in-clavia.x.an-envelope-of-two
rules: [legal-repository-import.add-signed-in-clavia.r.a-signed-fetch-starts-the-checks]
case: outside
states: [legal-repository-import.s.in-process]
given:
  - request RQ-1042 sent envelope E-77 with its documents "Kestrel MSA" and "Kestrel DPA"; two signers must sign
when: the second signer signs, and DocuSign's Connect event for E-77 arrives
then:
  - two imports are made, source Clavia, named "Kestrel MSA" and "Kestrel DPA", each holding DocuSign's signed copy without the certificate page
  - each document holds RQ-1042 as its request, and the envelope's certificate of completion as a separate file
  - read back: once their checks pass, the Repository list shows both documents with Source Clavia, and opening Kestrel MSA shows Request RQ-1042 above Source
proof: none
```

```example
id: legal-repository-import.add-signed-in-clavia.x.fetched-twice
rules: [legal-repository-import.add-signed-in-clavia.r.each-envelope-lands-once, legal-repository-import.add-signed-in-clavia.r.how-a-fetch-knows-it-was-brought-in]
case: same-time
states: [legal-repository-import.s.in-process]
given:
  - envelope E-77 holds one document, "Birch NDA", and every signer has signed
when: DocuSign's Connect event and the fetch every 20 minutes report E-77 signed within one second, and the next fetch, 20 minutes later, reports it again
then:
  - one import is made, and one "Birch NDA" document
  - read back: the Repository list shows "Birch NDA" once, with no "Birch NDA (1)"
proof: none
```

```example
id: legal-repository-import.add-signed-in-clavia.x.a-fetch-a-week-later
rules: [legal-repository-import.add-signed-in-clavia.r.a-retry-after-a-delete]
case: deleted-link
states: []
given:
  - "Birch NDA" came in from envelope E-77, and a Legal user deleted it for good
when: a fetch a week later still reports E-77 signed
then:
  - nothing is added, and the list has no "Birch NDA"
proof: none
```

```example
id: legal-repository-import.add-signed-in-clavia.x.the-request-was-deleted
rules: [legal-repository-import.add-signed-in-clavia.r.the-request-document-is-gone]
case: deleted-link
states: []
given:
  - request RQ-1050 sent "Orion SOW.docx" for signature, then RQ-1050 was deleted
when: the last signer signs
then:
  - the envelope is not fetched for the Repository, and no "Orion SOW" lands
proof: none
```

```example
id: legal-repository-import.add-signed-in-clavia.x.a-forged-call
rules: [legal-repository-import.add-signed-in-clavia.r.only-docusign-may-start-it]
case: who-may
states: []
given:
  - Meera, who is not a Legal user (actor.link-guesser), learns the address DocuSign's Connect events are sent to
when: she sends a made-up "envelope signed" call, once for an envelope she made up and once copying a real envelope's id
then:
  - the first is refused: no Intake request sent that envelope
  - the second is refused: it fails the check Intake's DocuSign hook makes
  - nothing is brought in
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-repository-import.add-signed-in-clavia~legal-repository-import.l.envelope | legal-repository-import.l.envelope | keep | the DocuSign envelope and the Intake request that sent it are not changed; the import only names the envelope, to be found again by a later fetch | legal-repository-import.add-signed-in-clavia.r.each-envelope-lands-once | decided | see legal-repository-import.add-signed-in-clavia.r.each-envelope-lands-once |

## 5. People part way through
None: no reach row names a part-way state of an import. Each new import enters
legal-repository-import.s.mid-check here, and legal-repository-import.check moves it on.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-repository-import.add-signed-in-clavia.k.same-time | same-time | legal-repository-import.add-signed-in-clavia.r.each-envelope-lands-once |
| legal-repository-import.add-signed-in-clavia.k.copy | copy | n/a: an import is never copied, and a repeated event or fetch makes no copy |
| legal-repository-import.add-signed-in-clavia.k.outside | outside | legal-repository-import.add-signed-in-clavia.x.an-envelope-of-two |
| legal-repository-import.add-signed-in-clavia.k.outside-value | outside-value | legal-repository-import.add-signed-in-clavia.r.a-signed-fetch-starts-the-checks |
| legal-repository-import.add-signed-in-clavia.k.who-may | who-may | legal-repository-import.add-signed-in-clavia.r.only-docusign-may-start-it |
| legal-repository-import.add-signed-in-clavia.k.server-check | server-check | legal-repository-import.add-signed-in-clavia.r.only-docusign-may-start-it |
| legal-repository-import.add-signed-in-clavia.k.time | time | n/a: it runs when a Connect event arrives, or at the next fetch, every 20 minutes, when the event was missed; a document still waiting for a signature never arrives (legal-repository-document.r.only-fully-signed-documents-are-kept) |
| legal-repository-import.add-signed-in-clavia.k.part-done | part-done | n/a: the action writes only imports; one document of an envelope that cannot be brought in does not undo the others, and its import goes Not added through legal-repository-import.check |
| legal-repository-import.add-signed-in-clavia.k.call-fails | call-fails | legal-repository-import.check.r.a-step-that-fails |
| legal-repository-import.add-signed-in-clavia.k.empty-input | empty-input | n/a: an event or a fetch whose envelope holds no document makes no import; there is nothing to bring in |
| legal-repository-import.add-signed-in-clavia.k.deleted-link | deleted-link | legal-repository-import.add-signed-in-clavia.r.the-request-document-is-gone |
| legal-repository-import.add-signed-in-clavia.k.read-cap | read-cap | n/a: for each envelope an event or a fetch reports signed, it looks up one envelope and document pair among the imports and documents, and the one request document it was sent from; no read returns a list |

## 7. Screen text that must match
None: no screen starts this action or speaks of it while it runs. The document it brings in shows
Source "Clavia", the label of kind.legal-repository-source.clavia on the source kinds page.

## 8. Open questions

```question
id: q.legal-repository-import-clavia-which-file
blocks: [legal-repository-import.r.one-import-per-signed-document]
ask: An envelope can hold two documents. When it is fully signed, what lands in the Repository: one document each or one for the envelope, which file (DocuSign's signed copy, with or without the certificate of completion), and is the request kept as a link?
options: [one repository document per document in the envelope, DocuSign's signed copy without the certificate, named as the request's document, no link to the request; one repository document for the whole envelope, DocuSign's combined copy with the certificate; one per document, with a link back to the request]
recommended: one repository document per document in the envelope, DocuSign's signed copy without the certificate, named as the request's document, no link to the request
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the first option — pm:request-2026-11-12-repository.md "One per document, unlinked". dec.2026-11-12.one-repository-document-per-signed-document carries it
```

```question
id: q.legal-repository-import-clavia-repeat-fetch
blocks: [legal-repository-import.add-signed-in-clavia.r.how-a-fetch-knows-it-was-brought-in]
ask: DocuSign's Connect event and the fetch every 20 minutes that backs it up can both report one envelope signed, and either may report it again. The person left it to the developers to make sure a document is never brought in twice (pm:request-2026-11-12-repository.md "I leave this for the devs to solve."). How does an event or a fetch know a document was already brought in?
options: [by the pair of envelope id and document id, kept on the import and on the document; by a mark written on the Intake request's envelope once its documents are brought in; by the file's content, compared with documents already in the Repository]
recommended: by the pair of envelope id and document id, kept on the import and on the document
default_if_no_answer: by the pair of envelope id and document id, kept on the import and on the document
door: two-way
level: edge
who: [engineering]
status: open
answer: none
```

```question
id: q.legal-repository-import-clavia-after-delete
blocks: [legal-repository-import.add-signed-in-clavia.r.a-retry-after-a-delete]
ask: A document that came in from a DocuSign envelope is deleted for good, or erased at the end of its 7 years, and DocuSign events or the fetch every 20 minutes keep reporting its envelope signed. The person asked that a deleted one is never brought in again (pm:request-2026-11-12-repository.md "I leave this for the devs to solve."), and also that an erase leaves nothing to show the document existed (pm:request-2026-11-12-repository.md "Nothing shows the record ever existed, note it we can solve it later"). Keeping the envelope and document ids to skip them is such a trace. What is kept, and does it differ for a person's delete and for the retention erase?
options: [keep the envelope and document ids only, after a delete and after an erase, as the one trace the erase leaves, and say so on dec.2026-11-12.an-erase-leaves-no-trace; keep the ids after a person's delete only, and after an erase keep nothing, so a later event or fetch could bring the document back; keep nothing in the Repository and mark the Intake request's envelope as brought in, so the trace sits on the request; keep nothing at all, and stop asking DocuSign about an envelope once all its documents were brought in]
recommended: keep the ids after a person's delete only, and after an erase keep nothing, so a later event or fetch could bring the document back
default_if_no_answer: wait
door: one-way
level: main
who: [engineering]
status: open
answer: none
```

```question
id: q.legal-repository-import-clavia-request-gone
blocks: [legal-repository-import.add-signed-in-clavia.r.the-request-document-is-gone]
ask: An Intake request, or its document, is deleted after it went out for signature, then every signer signs. The person said it should not be fetched, and sent it to the developers (pm:request-2026-11-12-repository.md "Please redirect this to the dev team, it should not be fetched ideally"). How is that made true?
options: [a deleted request's or document's envelopes are left out of the fetch, so nothing lands; the envelope is voided in DocuSign when its request or document is deleted; it is still fetched and lands, named by the file name DocuSign holds]
recommended: a deleted request's or document's envelopes are left out of the fetch, so nothing lands
default_if_no_answer: a deleted request's or document's envelopes are left out of the fetch, so nothing lands
door: two-way
level: edge
who: [engineering]
status: open
answer: none
```

```question
id: q.legal-repository-import-clavia-event-is-proven
blocks: [legal-repository-import.add-signed-in-clavia.r.only-docusign-may-start-it]
ask: DocuSign's Connect events drive the updates, with a fetch every 20 minutes as backstop. Anyone who learns the address the events are sent to could send a made-up one and put a file of their own into the Repository. How is an event proven to come from DocuSign for an envelope this app sent?
options: [the same check Intake's DocuSign hook makes today, plus the envelope id must be one an Intake request sent; DocuSign's signed message key on every event, checked by the server; no check beyond the envelope id]
recommended: the same check Intake's DocuSign hook makes today, plus the envelope id must be one an Intake request sent
default_if_no_answer: wait
door: one-way
level: main
who: [engineering]
status: open
answer: none
```
