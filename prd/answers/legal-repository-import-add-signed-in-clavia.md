---
id: book.answer-legal-repository-import-add-signed-in-clavia
kind: generated
title: What happens when someone does this: A document every signer signed in DocuSign lands in the Repository, exactly once
status: generated
---

# What happens when: A document every signer signed in DocuSign lands in the Repository, exactly once

Action `legal-repository-import.add-signed-in-clavia`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-6-vault/legal-repository-import/add-signed-in-clavia.md](../part-6-vault/legal-repository-import/add-signed-in-clavia.md).

## In short

- **Who may:** DocuSign Connect, and the status fetch every 20 minutes (`actor.docusign-connect`).
- **Started from:** the Clavia kind on Repository document sources; DocuSign Connect, and the status fetch every 20 minutes (outside).
- **Where the code starts it:** `actor.docusign-connect`, `6aeb754d03b6cd105ecc1f74`, `6ae5ad503687116aeda74a8d`.
- **Its own rules:** 6 (2 decided, 4 unknown).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-repository-import.l.envelope → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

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

(from [part-6-vault/legal-repository-import/add-signed-in-clavia.md](../part-6-vault/legal-repository-import/add-signed-in-clavia.md))

## 2. Rules it follows

#### legal-repository-import.add-signed-in-clavia.r.a-signed-fetch-starts-the-checks · A Connect event or the fetch every 20 minutes that finds an envelope signed brings each document in
**When** DocuSign's Connect event for an envelope an Intake request sent, or the fetch of its status every 20 minutes that backs the event up, shows that every signer has signed, **the system shall** read each signed document of that envelope back from DocuSign, make its import as legal-repository-import.r.one-import-per-signed-document says, and start legal-repository-import.check for each import; every value it asks DocuSign for (the envelope and the documents in it) is one the event or the fetch returned.
- Status: decided.
- Example legal-repository-import.add-signed-in-clavia.x.an-envelope-of-two: Given request RQ-1042 sent envelope E-77 with its documents "Kestrel MSA" and "Kestrel DPA"; two signers must sign. When the second signer signs, and DocuSign's Connect event for E-77 arrives. Then two imports are made, source Clavia, named "Kestrel MSA" and "Kestrel DPA", each holding DocuSign's signed copy without the certificate page; each document holds RQ-1042 as its request, and the envelope's certificate of completion as a separate file; read back: once their checks pass, the Repository list shows both documents with Source Clavia, and opening Kestrel MSA shows Request RQ-1042 above Source.

#### legal-repository-import.add-signed-in-clavia.r.each-envelope-lands-once · An envelope's documents land once, however often an event or a fetch reports it
**If** a Connect event and a fetch both report the same envelope signed, or either reports it again, or two of them report it at the same moment, **then the system shall** make no second import and no second document for any document of that envelope.
- Status: decided.
- Example legal-repository-import.add-signed-in-clavia.x.fetched-twice: Given envelope E-77 holds one document, "Birch NDA", and every signer has signed. When DocuSign's Connect event and the fetch every 20 minutes report E-77 signed within one second, and the next fetch, 20 minutes later, reports it again. Then one import is made, and one "Birch NDA" document; read back: the Repository list shows "Birch NDA" once, with no "Birch NDA (1)".

#### legal-repository-import.add-signed-in-clavia.r.how-a-fetch-knows-it-was-brought-in · An event or a fetch knows a document was already brought in by its envelope and document ids
**When** a Connect event or a fetch reports an envelope signed, **the system shall** look for each of its documents by the pair of envelope id and document id among the imports and the documents, and bring in only a document whose pair is found in neither.
- Status: unknown; open: q.legal-repository-import-clavia-repeat-fetch.
- Example legal-repository-import.add-signed-in-clavia.x.fetched-twice: Given envelope E-77 holds one document, "Birch NDA", and every signer has signed. When DocuSign's Connect event and the fetch every 20 minutes report E-77 signed within one second, and the next fetch, 20 minutes later, reports it again. Then one import is made, and one "Birch NDA" document; read back: the Repository list shows "Birch NDA" once, with no "Birch NDA (1)".

#### legal-repository-import.add-signed-in-clavia.r.a-retry-after-a-delete · A document deleted from the Repository is not brought in again
**If** a document an event or a fetch brought in was later deleted for good, **then the system shall** not bring that envelope document in again: its envelope id and document id alone, with no file and no other value, are kept as brought in; what is kept after the retention erase waits on the same question.
- Status: unknown; open: q.legal-repository-import-clavia-after-delete.
- Example legal-repository-import.add-signed-in-clavia.x.a-fetch-a-week-later: Given "Birch NDA" came in from envelope E-77, and a Legal user deleted it for good. When a fetch a week later still reports E-77 signed. Then nothing is added, and the list has no "Birch NDA".

#### legal-repository-import.add-signed-in-clavia.r.the-request-document-is-gone · An envelope whose request or document was deleted is not fetched
**If** the Intake request, or the request document, an envelope was sent from was deleted after it went out, **then the system shall** not fetch that envelope for the Repository, and nothing of it lands.
- Status: unknown; open: q.legal-repository-import-clavia-request-gone.
- Example legal-repository-import.add-signed-in-clavia.x.the-request-was-deleted: Given request RQ-1050 sent "Orion SOW.docx" for signature, then RQ-1050 was deleted. When the last signer signs. Then the envelope is not fetched for the Repository, and no "Orion SOW" lands.

#### legal-repository-import.add-signed-in-clavia.r.only-docusign-may-start-it · A call that does not prove it comes from DocuSign brings nothing in
**If** a call reporting an envelope signed does not pass the check Intake's DocuSign hook makes today, or names an envelope no Intake request sent, **then the system shall** refuse it and bring nothing in.
- Status: unknown; open: q.legal-repository-import-clavia-event-is-proven.
- Example legal-repository-import.add-signed-in-clavia.x.a-forged-call: Given Meera, who is not a Legal user (actor.link-guesser), learns the address DocuSign's Connect events are sent to. When she sends a made-up "envelope signed" call, once for an envelope she made up and once copying a real envelope's id. Then the first is refused: no Intake request sent that envelope; the second is refused: it fails the check Intake's DocuSign hook makes; nothing is brought in.

## 3. What happens to linked things

### Links this action changes

- **legal-repository-import.l.envelope** (legal-repository-import → unknown): **keep**. The DocuSign envelope and the Intake request that sent it are not changed; the import only names the envelope, to be found again by a later fetch.
  - Rule [legal-repository-import.add-signed-in-clavia.r.each-envelope-lands-once](../part-6-vault/legal-repository-import/add-signed-in-clavia.md) · An envelope's documents land once, however often an event or a fetch reports it (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Clavia (kind.legal-repository-source.clavia): the Clavia kind on Repository document sources. Home: [kind.legal-repository-source.clavia](../part-6-vault/kinds-legal-repository-source.md).

## 6. History rows it writes

- [legal-repository-import.history.none](../part-6-vault/legal-repository-import/00-about.md): none: no history, audit, log or activity row is written for an import; a refused file leaves nothing (dec.2026-11-12.a-file-not-added-keeps-nothing). Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row exists. Kept for: n/a: nothing is kept.

## 7. Other cases

- **call-fails**: [q.legal-repository-import-a-step-fails](../part-6-vault/legal-repository-import/check.md). Open question: A step of the checks (or the add that follows them) fails, is refused or never answers. What happens to the file?
- **copy**: n/a, an import is never copied, and a repeated event or fetch makes no copy.
- **deleted-link**: [legal-repository-import.add-signed-in-clavia.r.the-request-document-is-gone](../part-6-vault/legal-repository-import/add-signed-in-clavia.md) · An envelope whose request or document was deleted is not fetched (unknown; open: q.legal-repository-import-clavia-request-gone).
- **empty-input**: n/a, an event or a fetch whose envelope holds no document makes no import; there is nothing to bring in.
- **outside**: [legal-repository-import.add-signed-in-clavia.x.an-envelope-of-two](../part-6-vault/legal-repository-import/add-signed-in-clavia.md). Given request RQ-1042 sent envelope E-77 with its documents "Kestrel MSA" and "Kestrel DPA"; two signers must sign. When the second signer signs, and DocuSign's Connect event for E-77 arrives. Then two imports are made, source Clavia, named "Kestrel MSA" and "Kestrel DPA", each holding DocuSign's signed copy without the certificate page; each document holds RQ-1042 as its request, and the envelope's certificate of completion as a separate file; read back: once their checks pass, the Repository list shows both documents with Source Clavia, and opening Kestrel MSA shows Request RQ-1042 above Source.
- **outside-value**: [legal-repository-import.add-signed-in-clavia.r.a-signed-fetch-starts-the-checks](../part-6-vault/legal-repository-import/add-signed-in-clavia.md) · A Connect event or the fetch every 20 minutes that finds an envelope signed brings each document in (decided).
- **part-done**: n/a, the action writes only imports; one document of an envelope that cannot be brought in does not undo the others, and its import goes Not added through legal-repository-import.check.
- **read-cap**: n/a, for each envelope an event or a fetch reports signed, it looks up one envelope and document pair among the imports and documents, and the one request document it was sent from; no read returns a list.
- **same-time**: [legal-repository-import.add-signed-in-clavia.r.each-envelope-lands-once](../part-6-vault/legal-repository-import/add-signed-in-clavia.md) · An envelope's documents land once, however often an event or a fetch reports it (decided).
- **server-check**: [legal-repository-import.add-signed-in-clavia.r.only-docusign-may-start-it](../part-6-vault/legal-repository-import/add-signed-in-clavia.md) · A call that does not prove it comes from DocuSign brings nothing in (unknown; open: q.legal-repository-import-clavia-event-is-proven).
- **time**: n/a, it runs when a Connect event arrives, or at the next fetch, every 20 minutes, when the event was missed; a document still waiting for a signature never arrives (legal-repository-document.r.only-fully-signed-documents-are-kept).
- **who-may**: [legal-repository-import.add-signed-in-clavia.r.only-docusign-may-start-it](../part-6-vault/legal-repository-import/add-signed-in-clavia.md) · A call that does not prove it comes from DocuSign brings nothing in (unknown; open: q.legal-repository-import-clavia-event-is-proven).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-repository-document.r.only-fully-signed-documents-are-kept](../part-6-vault/legal-repository-document/00-about.md) · Only fully signed documents are ever a document (decided).

## 10. Open questions on the way

- [q.legal-repository-import-clavia-after-delete](../part-6-vault/legal-repository-import/add-signed-in-clavia.md) (one-way door, open): A document that came in from a DocuSign envelope is deleted for good, or erased at the end of its 7 years, and DocuSign events or the fetch every 20 minutes keep reporting its envelope signed. The person asked that a deleted one is never brought in again (pm:request-2026-11-12-repository.md "I leave this for the devs to solve."), and also that an erase leaves nothing to show the document existed (pm:request-2026-11-12-repository.md "Nothing shows the record ever existed, note it we can solve it later"). Keeping the envelope and document ids to skip them is such a trace. What is kept, and does it differ for a person's delete and for the retention erase? If no answer: wait.
- [q.legal-repository-import-clavia-event-is-proven](../part-6-vault/legal-repository-import/add-signed-in-clavia.md) (one-way door, open): DocuSign's Connect events drive the updates, with a fetch every 20 minutes as backstop. Anyone who learns the address the events are sent to could send a made-up one and put a file of their own into the Repository. How is an event proven to come from DocuSign for an envelope this app sent? If no answer: wait.
- [q.legal-repository-import-clavia-which-file](../part-6-vault/legal-repository-import/add-signed-in-clavia.md) (one-way door, answered): An envelope can hold two documents. When it is fully signed, what lands in the Repository: one document each or one for the envelope, which file (DocuSign's signed copy, with or without the certificate of completion), and is the request kept as a link? If no answer: wait.
- [q.legal-repository-import-a-step-fails](../part-6-vault/legal-repository-import/check.md) (two-way door, open): A step of the checks (or the add that follows them) fails, is refused or never answers. What happens to the file? If no answer: the system tries once more, then sets it Not added with Could not be read, and keeps nothing.
- [q.legal-repository-import-clavia-repeat-fetch](../part-6-vault/legal-repository-import/add-signed-in-clavia.md) (two-way door, open): DocuSign's Connect event and the fetch every 20 minutes that backs it up can both report one envelope signed, and either may report it again. The person left it to the developers to make sure a document is never brought in twice (pm:request-2026-11-12-repository.md "I leave this for the devs to solve."). How does an event or a fetch know a document was already brought in? If no answer: by the pair of envelope id and document id, kept on the import and on the document.
- [q.legal-repository-import-clavia-request-gone](../part-6-vault/legal-repository-import/add-signed-in-clavia.md) (two-way door, open): An Intake request, or its document, is deleted after it went out for signature, then every signer signs. The person said it should not be fetched, and sent it to the developers (pm:request-2026-11-12-repository.md "Please redirect this to the dev team, it should not be fetched ideally"). How is that made true? If no answer: a deleted request's or document's envelopes are left out of the fetch, so nothing lands.

See also: [the legal-repository-import page](../part-6-vault/legal-repository-import/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
