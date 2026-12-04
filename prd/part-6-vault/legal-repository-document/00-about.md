---
id: legal-repository-document
kind: thing
title: Repository document
part: part-6-vault
features: [feat.repository-list, feat.repository-add, feat.repository-details, feat.repository-download-and-delete]
stored_as: legal_repository_document
parent: none
held_by: []
runs: yes
status: draft
old_ids: [legal-repository-document.r.an-old-upload-is-erased-a-day-after-it-is-added -> legal-repository-document.r.a-newly-due-document-waits-a-day]
---

# Repository document

## 1. What it is
One fully signed contract or other signed document the company keeps, and one row in the
Repository list (pm:request-2026-11-12-repository.md "One row in the list is one signed document."). It holds the
signed file, the fields read from it (counterparty, type, End date, Signed date), and
the fields the system keeps (Created on, Last updated, Source). Its custom fields are a list it
holds itself (legal-repository-document.f.custom-fields); one item is described on legal-repository-field.

A document is only ever made from an incoming file that passed every check, or from a DocuSign
envelope every signer completed. Until then the file is an import (legal-repository-import), not a
document. Nothing of this record is built yet: the table name `legal_repository_document` is
planned, and every rule below is `decided` from the request or `unknown` with a question. Status
is worked out each time the document is read, and is not stored; only a
termination date and a status set by hand are (legal-repository-document.r.status-is-worked-out-when-read).

The Repository replaces today's Vault (pm:request-2026-11-12-repository.md "Replace Vault with Repository"), which keeps sample
data in the browser and stores nothing.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-repository-document.f.name | Name | `name` | text | yes | no | n/a: words, not an id | the document's title, shown first in the list and as the details page title. A duplicate (legal-repository-document.c.is-duplicate) gets a number, "Name (1)", "Name (2)", set by legal-repository-document.add. It is the file name without its extension; a Clavia document takes its request document's name | pm:request-2026-11-12-repository.md "Its name gets a number, the way a computer names repeated downloads" · pm:request-2026-11-12-repository.md "File name without its extension; a Clavia document takes its request document's name" |
| legal-repository-document.f.counterparty | Counterparty | `counterpartyName` | list | no | yes | n/a: each item a name, never a key | the names of the legal entities that signed with the company, as free text kept on this document only: there is no company-wide list of names to pick from or match against (dec.2026-11-15.counterparty-is-free-text-on-each-document). A document may hold several names, in order, for a contract signed by more than one other company (dec.2026-11-14.a-document-may-hold-several-counterparty-names). Each name is stored as the extractor read it on arrival (legal-repository-document.r.read-counterparty-names-are-kept-as-read) or as a Legal user typed it (legal-repository-document.set-counterparty), so "Acme Ltd" and "Acme Limited" are two names. Empty when none was found, or when a Legal user removed every name. How the list shows, filters, searches and groups a document with several names is legal-repository-document.r.several-counterparty-names-on-the-list; a group's .zip is dec.2026-11-15.repository-download-group-zip-several-counterparty-names | pm:request-2026-11-15-repository-counterparty-free-text.md "lets make it free form" · pm:request-2026-11-15-repository-counterparty-free-text.md "Each document keeps its own names as typed or as the AI read them." · pm:request-2026-11-14-repository-hitansh-answers.md "B: allow several Counterparty names on one document (same as LB-772)." |
| legal-repository-document.f.type | Type | `documentType` | choice: mutual_nda, one_way_nda, msa, dpa, sow, order_form, notice_of_non_renewal, other | yes | no | n/a: a choice, not an id | the document's type: one of seven fixed types, or Other (dec.2026-11-12.type-is-one-of-seven-or-other). Never blank: a document the type agent cannot place at 50% or more is Other (legal-repository-document.r.type-is-matched-once-at-50-percent). The closed list and its labels are on kinds-legal-repository-type.md. A per-type settings screen is planned for later (feat.repository-details.scope.type-settings) | pm:request-2026-11-12-repository.md "For Template we would have seven hard coded for now, Mutual NDA, One-way NDA, MSA, DPA, SoW, Order Form, Notice of Non-renewal." · pm:request-2026-11-12-repository.md "It becomes 'Other'" |
| legal-repository-document.f.terminated-on | Terminated on | `terminatedOn` | date | no | no | n/a: a date, not an id | the day a Legal user set Terminated. Blank when the document is not terminated, and blank again when Terminated is undone (dec.2026-11-12.terminated-can-be-undone). With legal-repository-document.f.status-by-hand, one of the two stored parts of the status | pm:request-2026-11-12-repository.md "the document was ended early." |
| legal-repository-document.f.status-by-hand | Status set by hand | `statusSet` | choice: active, expired | no | no | n/a: a choice, not an id | the Active or Expired an Editor picked by hand in the Status dropdown, stored only when the document did not already work out to it (legal-repository-document.set-terminated.r.hand-set-active-or-expired-storage). While set, the document reads it, whatever its End date says. Blank when no status was set by hand, and blank again when a person picks the worked-out status (the page then sends an empty value) or Terminated, or confirms an End date or Renewal edit (legal-repository-document.r.an-end-date-or-renewal-edit-drops-a-hand-set-status); an edit of any other field keeps it (legal-repository-document.r.other-field-edits-and-a-hand-set-status). A hand-set Expired moves no 7-year clock (legal-repository-document.r.a-hand-set-expired-starts-no-clock); a hand-set Active stops it while it is stored (legal-repository-document.r.a-hand-set-active-and-the-seven-years) | pm:answers.md "Yes manual update always wins" · pm:answers.md "Q3: No. Only End date and Renewal changes show the warning and drop a hand-picked status." · pm:answers.md "Q1: Yes, keep it." |
| legal-repository-document.f.status-set-on | Status set on | `statusSetOn` | date | no | no | n/a: a date, not an id | the person's today, as YYYY-MM-DD, on the day they picked the hand-set status in legal-repository-document.f.status-by-hand, kept because that status wins over the End date, so when it was set is worth knowing. Written with it by legal-repository-document.set-terminated; blank whenever legal-repository-document.f.status-by-hand is blank, and cleared with it. Not shown | pm:answers.md "Yes manual update always wins" |
| legal-repository-document.f.status-set-by | Status set by | `statusSetBy` | id | no | yes | legal-repository-document.l.status-set-by | the user id of the Editor who picked the hand-set status in legal-repository-document.f.status-by-hand, kept because that status wins over the End date, so who set it is worth knowing. Written with it by legal-repository-document.set-terminated; blank whenever legal-repository-document.f.status-by-hand is blank, and cleared with it. Not shown. Marked personal: it names a person | pm:answers.md "Yes manual update always wins" |
| legal-repository-document.f.terminated-while-in-force | Terminated while in force | `terminatedWhileInForce` | bool | no | no | n/a: a yes or no, not an id | yes when Terminated was set while the document was still in force (its End date not yet passed, dec.2026-11-18.seven-years-from-the-end-date-for-every-document), so its 7 years count from the termination date whatever End date edit follows; no when it was set on an expired document, whose 7 years count from its expiry. In force is read from the End date alone: a document past its End date that read Active only because it was set to Active by hand is not in force, so this is no (legal-repository-document.r.a-hand-set-active-then-terminated-counts-from-the-end-date). Blank when not terminated. Not shown; written by legal-repository-document.set-terminated (legal-repository-document.r.an-end-date-change-reworks-the-clock) | pm:request-2026-11-12-repository.md "An auto-renewing NDA switched to Renewal None in 2026, then given an End date in 2030: when do its 7 years start?" · pm:request-2026-11-12-repository.md "From the new expiry" · pm:answers.md "Q5: From end date" · pm:answers.md "Yes, 7 years from end date" |
| legal-repository-document.f.end-date | End date | `endDate` | date | no | no | n/a: a date, not an id | when the document ends, read from it or set by hand. Blank when not found. Never moved forward | pm:request-2026-11-12-repository.md "The End date is never moved forward." |
| legal-repository-document.f.renewal | Renewal (no longer used) | `renewal` | choice: auto, manual, none, plus a renewal term when the choice is auto or manual | no | no | n/a: a choice plus a term, not an id | no longer read, shown or written (dec.2026-11-18.renewal-is-only-a-custom-field). Renewal is now only a custom field (legal-repository-field), added when the document says how it renews. Before, the read stored Auto, Manual or None here, with a renewal term. Whether the values already stored are cleared or left unread is open (q.legal-repository-document-stored-renewal-values) | pm:answers.md "Renewal - only add in custom field if present" |
| legal-repository-document.f.signed-date | Signed date | `signedDate` | date | no | no | n/a: a date, not an id | when the document was signed, read from the document; for a Clavia document, see legal-repository-document.r.a-clavia-documents-signed-date. Read-only. Blank when not found | pm:request-2026-11-12-repository.md "Counterparty, Type, End date, Renewal, Signed date and the custom fields are filled by OCR" |
| legal-repository-document.f.last-updated | Last updated | `lastUpdated` | date | yes | no | n/a: a timestamp, not an id | a timestamp, set at the add and moved to the latest timestamp on every change to the document, Terminated set or undone and a custom field saved included (legal-repository-document.r.last-updated-moves-on-every-change, under dec.2026-11-12.terminated-can-be-undone). Read-only. The details page shows its date | pm:request-2026-11-12-repository.md "Yes, it should update to the latest timestamp" |
| legal-repository-document.f.created-on | Created on | `createdOn` | date | yes | no | n/a: a timestamp, not an id | when the document entered the Repository. Not a visible column; the list's default order | pm:request-2026-11-12-repository.md "Default order: newest first by Created on" |
| legal-repository-document.f.source | Source | `source` | choice: device-upload (none), sharepoint (none), google-drive (none), clavia | yes | no | n/a: a choice, not an id | how the document arrived. Device upload, SharePoint and Google Drive need no field of their own; Clavia fills legal-repository-document.f.envelope-id. The closed list and the action each value calls are on kinds-legal-repository-source.md. Read-only, last of the Document Fields | pm:request-2026-11-12-repository.md "uploaded from a computer." · pm:request-2026-11-12-repository.md "signed through Intake and DocuSign." |
| legal-repository-document.f.file | File | `file` | text | yes | yes | n/a: a handle into the file store, which is no record of this book (the platform's file record is the not-written row e-asset) | the signed file itself, copied in and kept exactly as it was. Marked personal: a signed document carries the signers' names and signatures. Where it is stored is q.legal-repository-document-where-files-are-stored | pm:request-2026-11-12-repository.md "Clavia copies each file in and stores it; it does not just link to it or index it." |
| legal-repository-document.f.file-format | File format | `fileFormat` | choice: pdf, doc, docx | yes | no | n/a: a choice, not an id | the format the file was stored in; a download gives back the same (legal-repository-document.r.files-are-pdf-doc-or-docx-and-keep-their-format) | pm:request-2026-11-12-repository.md "Upload accepts these three, and download gives back the same format." |
| legal-repository-document.f.envelope-id | DocuSign envelope | `envelopeId` | id | when legal-repository-document.f.source = clavia | no | legal-repository-document.l.envelope | the DocuSign envelope a Clavia document was signed in. An envelope with several documents gives one Repository document each, so several documents may hold one envelope; with legal-repository-document.f.envelope-document it is the key that keeps a document from being added twice (dec.2026-11-12.one-repository-document-per-signed-document). Since 2026-11-19 the document also keeps its Intake request, legal-repository-document.f.request (dec.2026-11-19.a-clavia-document-links-its-request-and-keeps-its-certificate) | pm:request-2026-11-12-repository.md "Each signed DocuSign envelope is added exactly once." · pm:request-2026-11-12-repository.md "One per document" |
| legal-repository-document.f.envelope-document | DocuSign document | `envelopeDocumentId` | text | when legal-repository-document.f.source = clavia | no | n/a: DocuSign's own handle for one document inside the envelope, which is no record of this book | which document of the envelope this Repository document is. Together with legal-repository-document.f.envelope-id it is unique, so a repeated completion event adds nothing twice | pm:request-2026-11-12-repository.md "One per document" · pm:request-2026-11-12-repository.md "If the completion event arrives twice, or is retried, no second copy is made." |
| legal-repository-document.f.request | Request | `request` | id | no | no | legal-repository-document.l.request | the Intake request a Clavia document came from, set once by legal-repository-document.add when the document lands and never edited by hand. Empty for every other source, and for a Clavia document that landed before 2026-11-19: there is no backfill | pm:request-2026-11-19-repository-clavia-request-and-certificate.md "Filled only when Source is Clavia, set once when the document lands, never edited by hand." · pm:request-2026-11-19-repository-clavia-request-and-certificate.md "Not filled for documents that landed before this change: no backfill." |
| legal-repository-document.f.certificate | Certificate of completion | `certificate` | text | no | yes | n/a: a handle into the file store, as legal-repository-document.f.file | the envelope's DocuSign certificate of completion, a file kept beside the signed copy, stored when a Clavia document lands; empty for every other source and for a Clavia document that landed before 2026-11-19. Marked personal: it names the signers, their emails and IPs. Each document of an envelope stores its own copy of the envelope's one certificate, so deleting or erasing one leaves the other's (dec.2026-11-19.legal-repository-document-certificate-one-copy-per-document). A delete or the retention erase takes it with the document, for good; the Intake request keeps its own copy (dec.2026-11-19.legal-repository-document-delete-erases-the-certificate) | pm:request-2026-11-19-repository-clavia-request-and-certificate.md "Clavia documents only, stored when the document lands." · pm:request-2026-11-19-repository-clavia-request-and-certificate.md "Marked personal: it names the signers, their emails and IPs." · pm:answers.md "1: A. The certificate goes with the document for good, on delete and on the 7-year erase. The Intake request keeps its own copy." · pm:answers.md "2: A. One copy per document. DocuSign gives one certificate per envelope, so an envelope with two documents stores the same certificate on each. Deleting one leaves the other's." |
| legal-repository-document.f.status | Status | not stored: worked out when read | choice: active, expired, terminated | no | no | n/a: a choice, not an id | Terminated when legal-repository-document.f.terminated-on is set; else the status set by hand when legal-repository-document.f.status-by-hand is set; else Expired when legal-repository-document.c.is-expired holds; else Active (legal-repository-document.r.status-is-worked-out-when-read). Only Terminated, as the termination date, and a hand-set Active or Expired are ever written. Renewal plays no part in the worked-out status (dec.2026-11-17.expired-goes-by-the-end-date-alone) | pm:answers.md "Let expired go by end date alone for now (manually set possible by admin and assignees)" · pm:answers.md "Yes manual update always wins" |
| legal-repository-document.f.last-renewal | Last renewal (gone) | not stored: was worked out when read | text | no | no | n/a: words, not an id | no longer worked out or shown (dec.2026-11-18.renewal-is-only-a-custom-field). It read "Auto-renewed on <date>" for an Auto document past its End date. Nothing replaces it: Renewal is only a custom field | pm:answers.md "Renewal - only add in custom field if present" |
| legal-repository-document.f.custom-fields | Custom fields | `customFields` | list | no | yes | n/a: keys are key, kind, value, read and sourceSentence, none an id | the document's custom fields, one item each (legal-repository-field), in the order they appear in the document, written by legal-repository-document.add and changed one value at a time by legal-repository-field.edit (legal-repository-field.r.custom-fields-are-a-list-in-the-document, dec.2026-11-13.custom-fields-are-a-list-in-the-document). Empty when the extractor found none. Marked personal because its values and sentences may name a person. The design prototype calls it `fields` | pm:request-2026-11-12-repository.md "As per the design prototype" · pm:request-2026-11-12-repository.md "Its pushed, checked once" · proto:src/repository-data.js "created: at, updated: at, fields: kept, uploader: null };" |
| legal-repository-document.f.auto-renewal-ended-on | Auto renewal ended on (no longer used) | `autoRenewalEndedOn` | date | no | no | n/a: a date, not an id | no longer read or written (dec.2026-11-18.seven-years-from-the-end-date-for-every-document): the 7 years no longer count from the day Renewal left Auto. Before, a hand change of Renewal from Auto to Manual or None after the End date wrote that day here. Whether the values already stored are cleared or left unread is open (q.legal-repository-document-stored-renewal-values) | pm:answers.md "Yes, 7 years from end date" |
| legal-repository-document.f.erase-not-before | Erase not before | `eraseNotBefore` | date | no | no | n/a: a timestamp, not an id | 24 hours after the moment an add or a person's edit made the document past its 7 years; the retention erase leaves the document until then (legal-repository-document.r.a-newly-due-document-waits-a-day, dec.2026-11-13.every-newly-due-document-waits-a-day). Blank when no add or edit made it due. Not shown; written by legal-repository-document.add, set-end-date, set-renewal and set-terminated | pm:request-2026-11-12-repository.md "When an edit makes a document due for erasing and the person confirms the warning, when is it erased?" · pm:request-2026-11-12-repository.md "24 hours, like uploads" |
| legal-repository-document.f.owner | Owner | `owner` | id | no | yes | legal-repository-document.l.owner | the one Legal user who owns the document: whoever uploaded it from a computer, SharePoint or Google Drive, or for a Clavia document the request's assignee when the document landed. Set once by legal-repository-document.add and never changed by the request, even if the request's assignee changes. Empty for a Clavia document whose request had no assignee, only a name, or an assignee not on the Legal side when it landed (legal-repository-document.r.no-owner-without-a-legal-assignee). With Legal Admin, the only Editor (legal-repository-document.r.viewer-and-editor) | pm:request-2026-11-15-repository-share.md "Editor - Owner (uploader in case of upload / googledrive / sharepoint & assignee in case of clavia)  & Legal Admin only" · pm:request-2026-11-15-repository-share.md "No, fixed at signing" · pm:request-2026-11-18-repository-upload-together-and-notice.md "Correct" |
| legal-repository-document.f.shared-with | Viewers | `sharedWith` | list | no | yes | n/a: each item is a user id; the ids are the link legal-repository-document.l.shared-with | the Legal users who may view the document, in the order they were added. A Clavia document starts with its request's deal team members, owner and shared people who are on the Legal side (legal-repository-document.r.a-clavia-documents-viewers-are-copied-once); after that only the owner or a Legal Admin adds or removes people (legal-repository-document.share). Empty for an uploaded document until it is shared. Marked personal: it names people | pm:request-2026-11-15-repository-share.md "Viewer - can be added & removed by owner and legal admin only" · pm:request-2026-11-15-repository-share.md "Deal team members in case of Clavia - added by default as viewers in the list (legal roles only), can be removed by Owner and legal admins" |
| legal-repository-document.f.general-access | General access | `generalAccess` | choice: restricted, everyone | yes | no | n/a: a choice, not an id | Restricted: only the people above see the document. Everyone: every Legal user may view it, as Viewer. Restricted when the document is added; set by the owner or a Legal Admin in Share (legal-repository-document.share.r.general-access) | pm:request-2026-11-15-repository-share.md "General access can open a document to every Legal user, and Copy Link copies its address." · pm:request-2026-11-15-repository-share.md "Both, like Playbook" |

## 3. States
The three statuses are worked out when the document is read. Only Terminated, as `terminatedOn`,
and a status set by hand, as `statusSet`, are stored. So a state change by the calendar alone
writes nothing.

| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| legal-repository-document.s.active | Active | in force: not terminated, and legal-repository-document.c.is-expired does not hold | not stored, or `statusSet` active: `terminatedOn` blank, and `statusSet` active, or `statusSet` blank and legal-repository-document.c.is-expired false | legal-repository-document.add; legal-repository-document.set-terminated when Terminated is undone or Active is picked by hand; legal-repository-document.set-end-date when the new value ends the expiry | legal-repository-document.set-terminated; the End date passing, whatever Renewal says (worked out, no action, dec.2026-11-17.expired-goes-by-the-end-date-alone); legal-repository-document.delete; legal-repository-document.erase-after-retention | no | pm:request-2026-11-12-repository.md "— everything else." |
| legal-repository-document.s.expired | Expired | the End date has passed, whatever Renewal says (dec.2026-11-17.expired-goes-by-the-end-date-alone) | not stored, or `statusSet` expired: `terminatedOn` blank, and `statusSet` expired, or `statusSet` blank and legal-repository-document.c.is-expired true | legal-repository-document.add, for a document already past its End date; legal-repository-document.set-terminated when Expired is picked by hand; the End date passing (worked out, no action); legal-repository-document.set-end-date when the new value makes it expire; legal-repository-document.set-terminated when Terminated is undone on a document past its End date | legal-repository-document.set-terminated; legal-repository-document.set-end-date when the new value ends the expiry; legal-repository-document.delete; legal-repository-document.erase-after-retention | no | pm:request-2026-11-12-repository.md "the End date has passed" · pm:answers.md "Let expired go by end date alone for now (manually set possible by admin and assignees)" |
| legal-repository-document.s.terminated | Terminated | a Legal user ended the document early | `terminatedOn` set | legal-repository-document.set-terminated | legal-repository-document.set-terminated, by undoing it (dec.2026-11-12.terminated-can-be-undone); legal-repository-document.delete; legal-repository-document.erase-after-retention | no | pm:request-2026-11-12-repository.md "Any Legal role can set this" |

## 4. Part-way states
| id | state | place stored as | how a person enters | how a person leaves | source |
|---|---|---|---|---|---|
| legal-repository-document.s.past-retention | Waiting for the retention erase | not stored: legal-repository-document.c.past-retention holds, read by the timer at each run | legal-repository-document.c.past-seven-years comes to hold by the calendar alone; or an add or a person's edit makes it hold, and then 24 hours pass (legal-repository-document.f.erase-not-before); a document that auto-renews or has no End date never enters while it stays Active, nor does one while it reads Active by hand (legal-repository-document.r.a-hand-set-active-and-the-seven-years) | legal-repository-document.erase-after-retention; legal-repository-document.delete; or it stops being past its 7 years before the run (legal-repository-document.set-renewal, legal-repository-document.set-end-date, legal-repository-document.set-terminated) | pm:request-2026-11-12-repository.md "lets keep it 7 years long after expiry for now (might change later or can be configurable)" · pm:request-2026-11-12-repository.md "When an edit makes a document due for erasing and the person confirms the warning, when is it erased?" · pm:request-2026-11-12-repository.md "24 hours, like uploads" |

## 5. Part-way things that reach it
None: no other thing's people wait on a document through a link. An import that is still being
checked stores no document id (legal-repository-import.l.document is set only once it is Added).

## 6. Links it stores
The counterparty is a name, not a link: it points at no record, so it has no row here. Its owner,
its Viewers and whoever set its status by hand are user ids, legal-repository-document.l.owner,
legal-repository-document.l.shared-with and legal-repository-document.l.status-set-by. The type is
one of eight fixed values, not a template, so it has none either.

| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-repository-document.l.envelope | unknown | `envelopeId` | one | nothing | id only | unknown q.legal-document-signing-envelope-is-the-developers-call | unknown q.legal-document-signing-envelope-is-the-developers-call | unknown q.legal-document-signing-envelope-is-the-developers-call | n/a: a document is never copied | pm:request-2026-11-12-repository.md "Each signed DocuSign envelope is added exactly once." |
| legal-repository-document.l.request | legal-request | `request` | one | nothing | id only | cascade legal-request.delete.r.also-deletes-the-repository-copy | n/a: a request has no archive this link sees; a request delete takes the document with it (dec.2026-11-14.a-request-delete-also-deletes-its-repository-copy) | n/a: requests are never merged | n/a: a document is never copied | pm:request-2026-11-19-repository-clavia-request-and-certificate.md "Add the link `legal-repository-document.l.request` to legal-request." |
| legal-repository-document.l.shared-with | n/a: a platform user of the tenant, which is not a record of this app and has no page | `sharedWith` | many | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one; a user who is gone sees nothing, since they cannot sign in | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | n/a: a document is never copied | pm:request-2026-11-14-repository-hitansh-answers.md "the person who uploaded it, Legal Admin, and whoever they share it with." |
| legal-repository-document.l.status-set-by | n/a: a platform user of the tenant, which is not a record of this app and has no page | `statusSetBy` | one | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one; the id stays as written, and the document's status is unchanged | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | n/a: a document is never copied | pm:answers.md "Yes manual update always wins" |
| legal-repository-document.l.owner | n/a: a platform user of the tenant, which is not a record of this app and has no page | `owner` | one | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one; a user who is gone sees nothing, since they cannot sign in | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | n/a: a document is never copied | pm:request-2026-11-15-repository-share.md "Editor - Owner (uploader in case of upload / googledrive / sharepoint & assignee in case of clavia)  & Legal Admin only" |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Make a Repository document from a file that passed its checks](../../answers/legal-repository-document-add.md), [Delete a document, with Undo while the message shows](../../answers/legal-repository-document-delete.md), [Download one document](../../answers/legal-repository-document-download.md), [Download a whole group as one .zip](../../answers/legal-repository-document-download-group.md), [Erase a document when its 7 years of keeping end](../../answers/legal-repository-document-erase-after-retention.md), [Set, edit or remove a document's counterparty name](../../answers/legal-repository-document-set-counterparty.md), [Change a document's End date](../../answers/legal-repository-document-set-end-date.md), [Change a document's Renewal](../../answers/legal-repository-document-set-renewal.md), [Set a document's Status by hand, to Active, Expired or Terminated](../../answers/legal-repository-document-set-terminated.md), [Change a document's type](../../answers/legal-repository-document-set-type.md), [Share a document: add or remove Viewers, set General access, copy its link](../../answers/legal-repository-document-share.md).

**Links that store my id.** Each row is defined on the holder's page, with its answers when I am deleted, archived or merged.

| link | held by | depends on | if I am deleted | if I am archived | if I am merged |
|---|---|---|---|---|---|
| legal-repository-import.l.document | [legal-repository-import](../legal-repository-import/00-about.md) | id only | cascade legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file | n/a: a document has no archive | n/a: documents are never merged |
| legal-review-row.l.repository-document | [legal-review-row](../../part-10-review-tables/legal-review-row/00-about.md) | id only | keep legal-review-row.r.a-gone-repository-document-leaves-the-row-marked | n/a: a Repository document has no archive | n/a: Repository documents are never merged |

**Everything that reaches me.** Every action on another thing that changes this thing or its members (legal-repository-import, legal-review-row). The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| legal-request.delete (Delete a request for good) | legal-repository-document.l.request | cascade | Deleting a request also deletes its signed copy in the Repository | legal-request.delete.r.also-deletes-the-repository-copy | [open](../../answers/legal-request-delete.md) |
| legal-repository-import.check (Check an incoming file, and add it only if it is signed by all and readable) | legal-repository-import.l.document | keep | the document the add has just made is not changed by the check; the import only points at it from then on | legal-repository-import.check.r.a-pass-starts-the-add | [open](../../answers/legal-repository-import-check.md) |
| legal-request.delete (Delete a request for good) | legal-repository-document.l.request | cascade | the Repository document the request sent, with its file and its certificate, is deleted with the request (dec.2026-11-14.a-request-delete-also-deletes-its-repository-copy) | legal-request.delete.r.also-deletes-the-repository-copy | [open](../../answers/legal-request-delete.md) |
| legal-review-row.add-as-rows (Make rows of the documents added to a review table, and read them) | legal-review-row.l.repository-document | keep | the Repository document is not changed or copied; the row reads it where it is | legal-review-row.add-from-the-repository.r.the-picker-lists-only-what-the-person-may-open | [open](../../answers/legal-review-row-add-as-rows.md) |
| legal-review-row.add-from-chat (Add documents to a review table by asking Clavia in its chat) | legal-review-row.l.repository-document | keep | each Repository document found is read where it is and not changed | legal-review-row.add-from-chat.r.add-n-documents-adds-them-and-reads-them | [open](../../answers/legal-review-row-add-from-chat.md) |
| legal-review-row.add-from-the-repository (Tick signed documents in Add from Repository to add to a review table) | legal-review-row.l.repository-document | keep | the Repository document is not changed or copied; the row reads it where it is | legal-review-row.add-from-the-repository.r.the-picker-lists-only-what-the-person-may-open | [open](../../answers/legal-review-row-add-from-the-repository.md) |
| legal-review-row.remove-from-chat (Remove documents from a review table by asking Clavia in its chat) | legal-review-row.l.repository-document | keep | the Repository documents stay in the Repository, untouched | legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo | [open](../../answers/legal-review-row-remove-from-chat.md) |
| legal-review-row.remove (Remove documents from a review table) | legal-review-row.l.repository-document | keep | the Repository document stays in the Repository, untouched | legal-review-row.remove.r.removes-at-once-and-the-document-stays-where-it-came-from | [open](../../answers/legal-review-row-remove.md) |
| legal-review-table.duplicate (Duplicate a review table) | legal-review-row.l.repository-document | copy | a copied Repository row links the same Repository document, which does not change | legal-review-table.duplicate.r.what-is-copied-and-what-is-not | [open](../../answers/legal-review-table-duplicate.md) |
| legal-review-row.add-as-rows (Make rows of the documents added to a review table, and read them) | legal-review-row.s.assigned | keep | people's assigned rows stay theirs; the new rows are nobody's until assigned | legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified | [open](../../answers/legal-review-row-add-as-rows.md) |
| legal-review-row.add-from-a-folder-service (Add files or a folder to a review table from SharePoint, Google Drive, OneDrive or Dropbox) | legal-review-row.s.assigned | keep | assigned rows stay their people's; the new rows are nobody's until assigned | legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified | [open](../../answers/legal-review-row-add-from-a-folder-service.md) |
| legal-review-row.add-from-chat (Add documents to a review table by asking Clavia in its chat) | legal-review-row.s.assigned | keep | assigned rows stay their people's; the new rows are nobody's until assigned | legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified | [open](../../answers/legal-review-row-add-from-chat.md) |
| legal-review-row.add-from-watched-folders (Add the new files of a table's watched folders, and read them) | legal-review-row.s.assigned | keep | assigned rows stay their people's; the new rows are nobody's until assigned | legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified | [open](../../answers/legal-review-row-add-from-watched-folders.md) |
| legal-review-row.assign-from-chat (Assign or unassign review table rows by asking Clavia in its chat) | legal-review-row.s.assigned | clear | a listed row's earlier assignee loses it, keeping their work on it | legal-review-row.assign-from-chat.r.assign-on-the-card-assigns-as-the-menu-does | [open](../../answers/legal-review-row-assign-from-chat.md) |
| legal-review-row.assign (Assign review table rows to a person to review) | legal-review-row.s.assigned | clear | the earlier assignee of a row assigned from its ⋯, the selection bar or the answers panel loses it, keeping their work on it; from the toolbar with nothing ticked their rows stay theirs | legal-review-row.assign.r.one-assignee-per-row | [open](../../answers/legal-review-row-assign.md) |
| legal-review-row.remove-from-chat (Remove documents from a review table by asking Clavia in its chat) | legal-review-row.s.assigned | clear | each removed row leaves its assignee's grid and counts live; Undo gives it back | legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo | [open](../../answers/legal-review-row-remove-from-chat.md) |
| legal-review-row.remove (Remove documents from a review table) | legal-review-row.s.assigned | clear | the assignee no longer has the row: it leaves their grid and their counts live; Undo gives it back to them | legal-review-row.remove.r.undo-puts-the-rows-back | [open](../../answers/legal-review-row-remove.md) |
| legal-review-row.tell-the-assignee (Tell a person they have been given review table rows) | legal-review-row.s.assigned | keep | the person who now has the rows is told; rows they already had are not told again | legal-review-row.tell-the-assignee.r.in-the-app-at-once-in-the-digest-and-by-email | [open](../../answers/legal-review-row-tell-the-assignee.md) |
| legal-review-row.unassign (Take review table rows back from the person they are assigned to) | legal-review-row.s.assigned | clear | the person no longer has those rows to review; what they did on them stays | legal-review-row.unassign.r.their-edits-verifications-and-comments-stay | [open](../../answers/legal-review-row-unassign.md) |
| legal-review-row.upload-a-better-copy (Upload a better copy of a review table document Clavia could not read) | legal-review-row.s.assigned | keep | the row stays its assignee's; they get its answers to review once read | legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text | [open](../../answers/legal-review-row-upload-a-better-copy.md) |
| legal-review-table.archive (Archive a review table) | legal-review-row.s.assigned | keep | a Review person keeps their rows and their work, but loses the table from their list until Restore; a table they had open closes with "This review table is archived." | legal-review-table.archive.r.keeps-answers-comments-history-sharing | [open](../../answers/legal-review-table-archive.md) |
| legal-review-table.delete (Delete a review table for good) | legal-review-row.s.assigned | cascade | a Review person's assigned rows go with the table; a table they had open closes with "This review table was deleted." | legal-review-table.delete.r.delete-name-deletes-table-answers-comments | [open](../../answers/legal-review-table-delete.md) |
| legal-review-table.duplicate (Duplicate a review table) | legal-review-row.s.assigned | keep | a Review person keeps their rows in the original and gets none in the copy | legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments | [open](../../answers/legal-review-table-duplicate.md) |
| legal-review-table.email-export (Email a large export when it is ready) | legal-review-row.s.assigned | keep | a Review person exporting their own rows gets those rows only, emailed; nothing of their work changes | n/a: emailing a file changes no row or assignee | [open](../../answers/legal-review-table-email-export.md) |
| legal-review-table.export (Export a review table to Excel, CSV or a PDF report) | legal-review-row.s.assigned | keep | a Review person part way through their rows exports them as they stand; nothing of their work changes | legal-review-table.export.r.owner-edit-legal-admins-export-whole | [open](../../answers/legal-review-table-export.md) |
| legal-review-table.rename (Rename a review table) | legal-review-row.s.assigned | keep | a Review person keeps their rows; a notice they were sent earlier opens the same table under its new name | n/a: a rename leaves every row and its assignee as they were | [open](../../answers/legal-review-table-rename.md) |
| legal-review-table.restore (Restore an archived review table) | legal-review-row.s.assigned | keep | a Review person has the table on their list again with their assigned rows and their work as they left them | legal-review-table.restore.r.table-active-again-everyone-gets-role | [open](../../answers/legal-review-table-restore.md) |
| legal-review-table.search-for-documents (Read words as a Repository search and say what is found) | legal-review-row.s.assigned | keep | a search makes no table, so it has no assigned rows | n/a: rows are assigned only after the table exists (legal-review-row.assign) | [open](../../answers/legal-review-table-search-for-documents.md) |
| legal-review-table.share (Share a review table and set who may do what) | legal-review-row.s.assigned | clear | a Review person who is removed has their rows unassigned and the table closes for them; a Review person who stays keeps their rows | legal-review-table.share.r.removing-a-review-person-unassigns-their-rows | [open](../../answers/legal-review-table-share.md) |
| legal-review-table.start-from-a-question (Make a review table from a question, from the Start in chat page) | legal-review-row.s.assigned | keep | a new table has no assigned rows | n/a: rows are assigned only after the table exists (legal-review-row.assign) | [open](../../answers/legal-review-table-start-from-a-question.md) |
| legal-review-table.start-from-a-template (Start a review table from one or more templates) | legal-review-row.s.assigned | keep | a new table has no assigned rows, and a template carries no assignments | n/a: rows are assigned only after the table exists (legal-review-row.assign) | [open](../../answers/legal-review-table-start-from-a-template.md) |
| legal-review-table.start-from-found-documents (Put the documents a search found in a review table, from the question card) | legal-review-row.s.assigned | keep | a new table has no assigned rows | n/a: rows are assigned only after the table exists (legal-review-row.assign) | [open](../../answers/legal-review-table-start-from-found-documents.md) |
| legal-review-table.start-from-sent-documents (Make a review table from documents sent in the chat) | legal-review-row.s.assigned | keep | a new table has no assigned rows; nobody is part way through reviewing it | n/a: rows are assigned only after the table exists (legal-review-row.assign) | [open](../../answers/legal-review-table-start-from-sent-documents.md) |
| legal-review-table.tell-new-people (Tell the people newly added to a review table) | legal-review-row.s.assigned | keep | a person given Review with rows to review is told by the assignment's own notice (legal-review-row.tell-the-assignee), not twice | n/a: telling people changes no row or assignee | [open](../../answers/legal-review-table-tell-new-people.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| the action Check an incoming file, and add it only if it is signed by all and readable (`legal-repository-import.check`) | legal-repository-document.add | [open](../../answers/legal-repository-document-add.md) |
| Repository retention erase (timer) (`actor.repository-retention-timer`) | legal-repository-document.erase-after-retention | [open](../../answers/legal-repository-document-erase-after-retention.md) |

<!-- made by build.py: end -->

## 8. Conditions
| id | name | test, in plain words | source |
|---|---|---|---|
| legal-repository-document.c.may-use | may use the Repository | the person is on the Legal side, at any level: Legal Admin, Legal Senior or Legal Junior, each holding the Legal access side role from their team (dec.2026-11-19.side-and-level-roles-given-by-six-teams). Each may use the Repository; which documents they see, and whether as Viewer or Editor, is legal-repository-document.r.access-by-source-and-share and legal-repository-document.r.viewer-and-editor. A person on the Non-Legal side, at any level (Non-Legal Admin, Senior or Junior), never does, and does not see it at all. A share role (Admin, Contributor, Commenter on one item) never counts | pm:request-2026-11-12-repository.md "Legal Admin, Legal Senior, Legal Junior" · pm:request-2026-11-12-repository.md "do not see the Repository at all." · pm:request-2026-11-19-side-and-level-access.md "I can have a person with legal, I can have a non-legal role, I can have an admin role" |
| legal-repository-document.c.is-expired | is expired | the End date is set and has passed, and the document is not terminated. Renewal plays no part: an Auto document past its End date is expired too (dec.2026-11-17.expired-goes-by-the-end-date-alone). A document with no End date is never expired. On the End date itself the document is still in force; it is expired from the day after (legal-repository-document.r.expired-from-the-day-after-the-end-date) | pm:request-2026-11-12-repository.md "the End date has passed" · pm:answers.md "Let expired go by end date alone for now (manually set possible by admin and assignees)" |
| legal-repository-document.c.is-duplicate | is a duplicate | its name, counterparty and type are all the same as a document already in the Repository. A duplicate is still added, under a numbered name | pm:request-2026-11-12-repository.md "A file counts as a duplicate when its" · pm:request-2026-11-12-repository.md "as a document already in the Repository." |
| legal-repository-document.c.has-no-end-date | has no End date | the End date is blank. Then the End date shows blank, never "Follows the main agreement", and the status is never Expired (dec.2026-11-12.no-end-date-shows-blank). In the End date filter it is "No end date of its own" | pm:request-2026-11-12-repository.md "they would never appear as 'Follows the main agreement'" |
| legal-repository-document.c.past-seven-years | is past its 7 years | 7 years have passed since the document's end, the 24 hours left aside. Its end is one day, read from the fields as they stand now: the termination date, for a document terminated while in force (legal-repository-document.f.terminated-while-in-force), whatever End date edit follows, until Terminated is undone; else the day it expired, the day after its current End date, for any expired document, whenever it is later terminated. Renewal plays no part: a document that renews by itself counts from the day after its End date like any other (dec.2026-11-18.seven-years-from-the-end-date-for-every-document). A status set to Expired by hand is not an end and moves no clock (legal-repository-document.r.a-hand-set-expired-starts-no-clock). It never holds while a status set to Active by hand is stored; once that is dropped, it is read from the fields again (legal-repository-document.r.a-hand-set-active-and-the-seven-years). A document past its End date that was set to Active by hand and is then terminated counts from the day after its End date, not from the termination date (legal-repository-document.r.a-hand-set-active-then-terminated-counts-from-the-end-date). An End date edit re-works the clock from the new expiry (legal-repository-document.r.an-end-date-change-reworks-the-clock). A document with no End date that is not terminated is never past its 7 years. It holds from the 7th anniversary of the end day (an End date of 30 Jun 2022 means Expired from 1 Jul 2022, so it holds from 1 Jul 2029). The import's warning and the edit warning test this condition (dec.2026-11-12.documents-are-kept-seven-years-after-expiry, dec.2026-11-12.retention-starts-at-the-documents-end, dec.2026-11-13.termination-after-expiry-keeps-the-clock, dec.2026-11-13.an-end-date-change-reworks-the-clock, dec.2026-11-18.seven-years-from-the-end-date-for-every-document) | pm:request-2026-11-12-repository.md "Terminating does not restart the clock: when does that apply (an MSA ends 1 Jan 2026, not renewed, marked Terminated on 1 Mar 2026)?" · pm:request-2026-11-12-repository.md "Any expired document" · pm:request-2026-11-12-repository.md "lets keep it 7 years long after expiry for now (might change later or can be configurable)" · pm:request-2026-11-12-repository.md "Yes: Expired from the day after" · pm:request-2026-11-12-repository.md "From the new expiry" · pm:answers.md "Q1: Yes, keep it." · pm:answers.md "Q5: From end date" · pm:answers.md "Yes, 7 years from end date" |
| legal-repository-document.c.past-retention | is past retention | legal-repository-document.c.past-seven-years holds, and legal-repository-document.f.erase-not-before is blank or has passed: a document an add or a person's edit made past its 7 years waits 24 hours from that moment (dec.2026-11-12.documents-are-kept-seven-years-after-expiry, dec.2026-11-12.retention-starts-at-the-documents-end, dec.2026-11-13.termination-after-expiry-keeps-the-clock, dec.2026-11-13.an-old-upload-is-erased-after-a-day, dec.2026-11-13.every-newly-due-document-waits-a-day). Read at the moment it is asked, never remembered | pm:request-2026-11-12-repository.md "lets keep it 7 years long after expiry for now (might change later or can be configurable)" · pm:request-2026-11-12-repository.md "Warn and if user still does it, delete it the next day (basically 24 hours, show the warnong accordingly)" · pm:request-2026-11-12-repository.md "When an edit makes a document due for erasing and the person confirms the warning, when is it erased?" · pm:request-2026-11-12-repository.md "24 hours, like uploads" |

## 9. Always-true rules

#### legal-repository-document.r.only-fully-signed-documents-are-kept · Only fully signed documents are ever a document
**The system shall** hold only fully signed documents in the Repository: a draft, a document in negotiation or one still waiting for a signature never becomes a document, by any of the four ways in.

```rule
id: legal-repository-document.r.only-fully-signed-documents-are-kept
ears: ubiquitous
uses: [legal-repository-import.c.signed-by-all]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.x.a-draft-never-arrives]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Only fully signed documents may be stored."
  - pm:request-2026-11-12-repository.md "Drafts, documents in negotiation and documents still waiting for a signature never enter the Repository. Every way in checks this."
  - pm:request-2026-11-12-repository.md "A document still waiting for signatures never appears."
```

```example
id: legal-repository-document.x.a-draft-never-arrives
rules: [legal-repository-document.r.only-fully-signed-documents-are-kept]
case: bad-input
states: []
given:
  - Priya uploads "Vendor MSA draft.docx", which has empty signature blocks
  - an Intake request has a DocuSign envelope that one of two signers has signed
when: the checks run on the upload, and the envelope waits
then:
  - no document is made from either
  - the Repository list has no row for either once the upload's checks finish
proof: none
```

#### legal-repository-document.r.a-value-not-found-stays-blank · A value the document does not support stays blank
**The system shall** fill Counterparty, Type, End date, Signed date and the custom fields only from what the document supports, and shall leave a field blank when its value is not found, never guessing one; a Clavia document's Signed date is the one exception, see legal-repository-document.r.a-clavia-documents-signed-date.

```rule
id: legal-repository-document.r.a-value-not-found-stays-blank
ears: ubiquitous
uses: []
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.x.no-renewal-clause]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "If a value is not found in the document, the field stays blank."
  - pm:request-2026-11-12-repository.md "The system never guesses or fills a value the document does not support."
```

```example
id: legal-repository-document.x.no-renewal-clause
rules: [legal-repository-document.r.a-value-not-found-stays-blank]
case: empty-input
states: []
given:
  - a signed NDA names its counterparty and its End date, and says nothing about renewal
when: it is added to the Repository
then:
  - Counterparty and End date hold what the document says
  - its custom fields hold no Renewal field (dec.2026-11-18.renewal-is-only-a-custom-field)
proof: none
```

#### legal-repository-document.r.dates-read-d-mon-yyyy · Every date reads "D Mon YYYY"
**The system shall** show every date of a document as "D Mon YYYY", and show a missing date as "—" in the list and as a blank on the details page.

```rule
id: legal-repository-document.r.dates-read-d-mon-yyyy
ears: ubiquitous
uses: []
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.x.a-missing-end-date-reads-a-dash]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "All dates read"
  - pm:request-2026-11-12-repository.md "in the list and a blank on the details page."
  - pm:request-2026-11-12-repository.md "D Mon YYYY"
  - pm:request-2026-11-12-repository.md "—"
```

```example
id: legal-repository-document.x.a-missing-end-date-reads-a-dash
rules: [legal-repository-document.r.dates-read-d-mon-yyyy]
case: empty-input
states: []
given:
  - one document ends on 2027-01-31; another has no End date
when: a Legal user opens the list, then the second document's details page
then:
  - the first row's End date reads "31 Jan 2027"
  - the second row's End date reads "—"
  - the second document's details page shows End date blank
proof: none
```

#### legal-repository-document.r.only-legal-roles-use-the-repository · Only people on the Legal side see and use the Repository at all
**Where** a person is on the Non-Legal side, at any level, **the system shall** not show them the Repository at all, in the rail or anywhere else; a person on the Legal side, at any level, sees the Repository, though since Atlas LB-789 which documents inside it they see is decided by legal-repository-document.r.access-by-source-and-share, not by being on the Legal side alone.

```rule
id: legal-repository-document.r.only-legal-roles-use-the-repository
ears: optional
uses: [legal-repository-document.c.may-use]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-19.side-and-level-roles-given-by-six-teams
questions: []
examples: [legal-repository-document.x.a-non-legal-senior-sees-no-repository]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Legal Admin, Legal Senior, Legal Junior"
  - pm:request-2026-11-12-repository.md "do not see the Repository at all."
  - pm:request-2026-11-14-repository-hitansh-answers.md "for now."
  - pm:request-2026-11-19-side-and-level-access.md "I can have a person with legal, I can have a non-legal role, I can have an admin role"
```

The meaning is the one dec.2026-11-14.repository-access-follows-source-and-share-not-every-legal-role
gave it; dec.2026-11-19.side-and-level-roles-given-by-six-teams only says how the side is held. A
person is on the Legal side when they hold the Legal access side role, given by the one of the teams
Legal Admins, Legal Seniors or Legal Juniors they are in; the gate reads the role ids from the settings
row's `legalAccess.legalSideRoleIds` (and `nonLegalSideRoleIds`), with no id in code and no fallback,
and an empty or unreadable setting refuses. A share role never makes a person Legal
(dec.2026-11-01.teams-and-roles-decide-visibility still says what each side and level sees).

#### legal-repository-document.r.access-by-source-and-share · Who sees a document: Legal Admin, its owner, its Viewers, and every Legal user when General access is Everyone
**The system shall** show a document to every Legal Admin, to its owner, to each Legal user in its Viewers list, and, while its General access is Everyone, to every Legal user; to no one else. Being on its Intake request gives no access of its own beyond the Viewers copied in when it landed, and seeing the document gives no access to its Intake request.

```rule
id: legal-repository-document.r.access-by-source-and-share
ears: ubiquitous
uses: [legal-repository-document.f.owner, legal-repository-document.f.shared-with, legal-repository-document.f.general-access]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-15.repository-share-works-like-playbook-share
questions: []
examples: [legal-repository-document.x.access-by-source-and-share]
proofs: []
sources:
  - pm:request-2026-11-14-repository-hitansh-answers.md "can see every document."
  - pm:request-2026-11-14-repository-hitansh-answers.md "by default, Legal Admin, the assignee, the request's deal team members (Legal roles only), the request owner (if Legal), and everyone the request is shared with (Legal roles only)."
  - pm:request-2026-11-14-repository-hitansh-answers.md "the person who uploaded it, Legal Admin, and whoever they share it with."
  - pm:request-2026-11-14-repository-hitansh-answers.md "add a Share option in the three-dot menu of each row in the Repository list. A document can be shared from the Repository with other Legal roles, but they do not automatically get access to the Intake request."
  - pm:request-2026-11-15-repository-share.md "Editor - Owner (uploader in case of upload / googledrive / sharepoint & assignee in case of clavia)  & Legal Admin only"
  - pm:request-2026-11-15-repository-share.md "Viewer - can be added & removed by owner and legal admin only"
  - pm:request-2026-11-15-repository-share.md "General access can open a document to every Legal user, and Copy Link copies its address."
```

Atlas LB-789 replaced every Legal role seeing every document. The rule keeps its id; since
2026-11-15 (dec.2026-11-15.repository-share-works-like-playbook-share) access is the owner, the Viewers list and General access, and the Intake request's
people are copied into the Viewers list once (legal-repository-document.r.a-clavia-documents-viewers-are-copied-once).

```example
id: legal-repository-document.x.a-non-legal-senior-sees-no-repository
rules: [legal-repository-document.r.only-legal-roles-use-the-repository]
case: who-may
states: []
given:
  - Ravi is a Legal Junior; Meera is a Non-legal Senior
when: each of them opens the app
then:
  - Ravi sees Repository in the rail, can upload, edit, download and delete
  - Meera sees no Repository item and no Repository page
proof: none
```

```example
id: legal-repository-document.x.access-by-source-and-share
rules: [legal-repository-document.r.access-by-source-and-share]
case: who-may
states: []
given:
  - "Acme MSA" landed from Intake request RQ-900, assigned to Ravi, with Priya (a Legal Senior) on its deal team; it is Restricted
  - "Birch Labs NDA" was uploaded by Ana and shared with nobody; it is Restricted
  - Sujal is a Legal Admin; Meera is a Legal Junior on neither
when: each of them opens the Repository list, then Ana sets "Birch Labs NDA" to Everyone at the workspace
then:
  - Sujal sees both; Ravi (owner) and Priya (Viewer) see "Acme MSA"; Ana (owner) sees "Birch Labs NDA"
  - Meera sees neither at first, then sees "Birch Labs NDA" as a Viewer
  - read back: Meera opens "Birch Labs NDA" and cannot edit its fields or see Share
proof: none
```

#### legal-repository-document.r.viewer-and-editor · The owner and Legal Admin are Editors; everyone else who sees a document is a Viewer
**Where** a person may see a document, **the system shall** treat its owner and every Legal Admin as Editors, who may edit its fields, delete it and use Share, and everyone else who sees it, through the Viewers list or General access, as a Viewer, who may open, read and download it and is not offered Share.

```rule
id: legal-repository-document.r.viewer-and-editor
ears: optional
uses: [legal-repository-document.f.owner, legal-repository-document.f.shared-with, legal-repository-document.f.general-access]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-15.repository-share-works-like-playbook-share
questions: []
examples: [legal-repository-document.x.a-viewer-cannot-edit]
proofs: []
sources:
  - pm:request-2026-11-15-repository-share.md "Editor - Owner (uploader in case of upload / googledrive / sharepoint & assignee in case of clavia)  & Legal Admin only"
  - pm:request-2026-11-15-repository-share.md "Viewer - can be added & removed by owner and legal admin only"
  - pm:request-2026-11-15-repository-share.md "When sharing you pick Viewer (read and download only)"
```

Ours (`ours: yes`): an Editor may delete; the request names who is an Editor, and delete is counted
with editing, as before. A Viewer is "read and download only", so the row menu's Delete and Share
are not offered to a Viewer, and the server refuses them
(legal-repository-document.r.every-call-is-checked-at-the-server). Uploading is not a document's own
action and stays open to every Legal user.

```example
id: legal-repository-document.x.a-viewer-cannot-edit
rules: [legal-repository-document.r.viewer-and-editor]
case: who-may
states: []
given:
  - Ana uploaded "Birch Labs NDA" and added Meera as a Viewer; Sujal is a Legal Admin
when: Meera opens it, then Sujal opens it
then:
  - Meera can read and download it; its Document Fields show as plain values she cannot open, and its row menu offers neither Delete nor Share
  - Sujal can change its End date, and its row menu offers Share and Delete
  - read back: the server refuses an End date change sent as Meera
proof: none
```

#### legal-repository-document.r.a-clavia-documents-viewers-are-copied-once · A Clavia document's Viewers are copied from its request once, when it lands
**When** a Clavia document is added, **the system shall** set its owner to the request's assignee at that moment, unless legal-repository-document.r.no-owner-without-a-legal-assignee leaves it empty, and fill its Viewers list once with the request's deal team members, its owner and the people it is shared with, each only if they are on the Legal side and are not the assignee; later changes to the request's assignee, deal team or sharing change neither the owner nor the list.

```rule
id: legal-repository-document.r.a-clavia-documents-viewers-are-copied-once
ears: event
uses: [legal-repository-document.f.owner, legal-repository-document.f.shared-with, legal-request.f.assignee, legal-request.f.deal-team]
cases: [changed-while-open]
states: []
status: decided
decision: dec.2026-11-19.side-and-level-roles-given-by-six-teams
questions: []
examples: [legal-repository-document.x.priya-leaves-the-deal-team]
proofs: []
sources:
  - pm:request-2026-11-15-repository-share.md "Deal team members in case of Clavia - added by default as viewers in the list (legal roles only), can be removed by Owner and legal admins"
  - pm:request-2026-11-15-repository-share.md "The request owner (if Legal) and the request's Legal shares are added by default as Viewers, like the deal team, and can be removed."
  - pm:request-2026-11-15-repository-share.md "Yes, as Viewers too"
  - pm:request-2026-11-15-repository-share.md "The deal team at signing is copied in as Viewers. Later deal team changes on the request do not change the list; the owner or a Legal Admin adds or removes people by hand."
  - pm:request-2026-11-15-repository-share.md "The assignee when the document landed stays its owner for good."
  - pm:request-2026-11-19-side-and-level-access.md "I can have a person with legal, I can have a non-legal role, I can have an admin role"
```

This answers q.legal-repository-document-share-and-a-changed-deal-team. What is copied comes from
dec.2026-11-15.repository-share-works-like-playbook-share; "legal roles only" is read as on the Legal
side, any level, by the Legal access side role (dec.2026-11-19.side-and-level-roles-given-by-six-teams).

#### legal-repository-document.r.no-owner-without-a-legal-assignee · A Clavia document whose request has no Legal assignee lands with no owner
**If** a Clavia document lands while its request has no assignee, an assignee held as a name only, with no user, or an assignee who is not on the Legal side, **then the system shall** leave the document's owner empty for good, so only Legal Admins are its Editors, and still copy its Viewers as legal-repository-document.r.a-clavia-documents-viewers-are-copied-once says.

```rule
id: legal-repository-document.r.no-owner-without-a-legal-assignee
ears: unwanted
uses: [legal-repository-document.f.owner, legal-request.f.assignee]
cases: [outside-value]
states: []
level: edge
status: decided
decision: dec.2026-11-19.side-and-level-roles-given-by-six-teams
questions: []
examples: [legal-repository-document.x.signed-while-unassigned]
proofs: []
sources:
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "the document gets no owner. Only Legal Admins are its Editors until a Legal Admin sets an owner."
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "Correct"
  - pm:request-2026-11-18-repository-upload-together-and-notice.md "Not needed"
  - pm:request-2026-11-19-side-and-level-access.md "I can have a person with legal, I can have a non-legal role, I can have an admin role"
```

What happens with no Legal assignee is dec.2026-11-18.a-clavia-document-with-no-legal-assignee-has-no-owner;
who counts as Legal is dec.2026-11-19.side-and-level-roles-given-by-six-teams.

Each case can happen today. A request may sit with nobody ("empty means nobody has it",
legal-request.f.assignee), and a Legal Admin may send it for signature
(legal-request.r.the-assignee-and-legal-admins-send-and-manage) or take its assignee off while an
envelope is out (obj-lb-request.assign.r.unassign-is-the-same-control). A request may be given to a
name alone (legal-activity.legal-intake-update-field.r.assign-by-user-or-by-name). And the rule that
only the legal side may be picked (obj-lb-request.assign.r.only-the-legal-side-may-be-picked) is held by the picker and the server
only since LB-995 (21 Nov 2026); before it, on QA on 17 Nov 2026, the assignee picker of RQ-1671
offered two users who are not on the Legal side, and a request given then keeps that owner.

"Not on the Legal side" is how the book reads the PM's "Non-legal assignee". Until 2026-11-19 the book
read it as "not on the app's Legal team", the team `6ae6e719bb03e47586493e1c`, the same test the Legal
Admin check used (dec.2026-11-02.who-may-change-a-request), and that is what the code that lands a
Clavia document reads today. Since dec.2026-11-19.side-and-level-roles-given-by-six-teams the rule reads
the Legal access side role, by the ids in the settings row's `legalAccess.legalSideRoleIds`, with no id
in code and no fallback; a code that still reads the team id is a gap.

Ours (`ours: yes`): in the Share dialog a document with no owner has no Owner row, and People with
access counts only its Viewers.

```example
id: legal-repository-document.x.signed-while-unassigned
rules: [legal-repository-document.r.no-owner-without-a-legal-assignee]
case: outside-value
states: []
given:
  - RQ-1671 has no assignee; its deal team holds Ana, a Lawyer; Ben, a Legal Admin, sent its MSA for signature
when: the last signer signs and the MSA lands in the Repository
then:
  - the document has no owner, and Ana is its Viewer
  - Ben, and every other Legal Admin, may edit it, delete it and use Share; Ana sees no Share
  - read back: Ana opens it from the list and finds every field read-only
proof: none
```


```example
id: legal-repository-document.x.priya-leaves-the-deal-team
rules: [legal-repository-document.r.a-clavia-documents-viewers-are-copied-once]
case: changed-while-open
states: []
given:
  - Intake request RQ-900 is assigned to Ravi; its deal team is Priya (Legal Senior) and Tom (Non-legal); its owner is Nora (Non-legal); it is shared with Kai (Legal Junior)
when: "Acme MSA" from RQ-900 lands, then Lena takes Priya off the deal team and reassigns RQ-900 to Ana
then:
  - "Acme MSA" is owned by Ravi, and its Viewers are Priya and Kai; Tom and Nora are not added
  - after Lena's changes, Ravi is still the owner and Priya is still a Viewer; Ana gets nothing
  - read back: Ana opens the Repository and does not see "Acme MSA" until Ravi or a Legal Admin adds her
proof: none
```

#### legal-repository-document.r.every-call-is-checked-at-the-server · Every Repository read and write checks the role at the server
**The system shall** check at the server, on every read and write of a document, a custom field or an import, that the caller is on the Legal side (holds the Legal access side role, read from the settings row's `legalAccess.legalSideRoleIds`; an empty or unreadable setting refuses) and, for a document, may see it at the level the call needs (legal-repository-document.r.access-by-source-and-share, legal-repository-document.r.viewer-and-editor), and not only by hiding the Repository from the rail or a control from the page.

```rule
id: legal-repository-document.r.every-call-is-checked-at-the-server
ears: ubiquitous
uses: [legal-repository-document.c.may-use]
cases: [who-may, server-check]
states: []
level: edge
status: decided
decision: dec.2026-11-19.side-and-level-roles-given-by-six-teams
questions: [q.legal-repository-document-reads-are-gated]
examples: [legal-repository-document.x.a-typed-address-is-refused]
proofs: []
sources:
  - pm:request-2026-11-15-repository-share.md "When sharing you pick Viewer (read and download only) or Editor (also edit fields, share and remove)."
  - pm:request-2026-11-12-repository.md "do not see the Repository at all."
  - pm:answers.md "as dec.2026-11-01.reads-go-through-gated-automations option 1: every read and write goes through a gated automation, and the objects are taken off Non-legal roles"
  - pm:request-2026-11-19-side-and-level-access.md "So now I would like to get this implemented um, everywhere in the complete application."
```

How the server checks is dec.2026-11-14.repository-reads-go-through-gated-automations, and the levels
of access are dec.2026-11-15.repository-share-works-like-playbook-share; which caller is on the Legal
side is read from the side role (dec.2026-11-19.side-and-level-roles-given-by-six-teams), never from a
team id or the old Legal app role.

```example
id: legal-repository-document.x.a-typed-address-is-refused
rules: [legal-repository-document.r.every-call-is-checked-at-the-server]
case: who-may
states: []
given:
  - Meera is a Non-legal Junior (actor.link-guesser)
when: she types the Repository's address, then sends a read for the document list herself
then:
  - she sees no Repository page
  - the server refuses the read, and returns no document
proof: none
```

#### legal-repository-document.r.status-is-worked-out-when-read · Status is worked out each time the document is read
**The system shall** show a document as Terminated while its termination date is set, else as its hand-set status while one is stored (legal-repository-document.f.status-by-hand), else Expired while legal-repository-document.c.is-expired holds, else Active, working the status out each time the document is read (in the list, the filter counts and the details page) and storing only the termination date and the hand-set status.

```rule
id: legal-repository-document.r.status-is-worked-out-when-read
ears: ubiquitous
uses: [legal-repository-document.c.is-expired, legal-repository-document.f.terminated-on, legal-repository-document.f.status-by-hand]
cases: []
states: [legal-repository-document.s.active, legal-repository-document.s.expired, legal-repository-document.s.terminated]
status: decided
decision: dec.2026-11-17.a-hand-set-status-wins
questions: []
examples: [legal-repository-document.x.an-auto-renewing-msa-expires-on-its-end-date]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "the document was ended early."
  - pm:request-2026-11-12-repository.md "the End date has passed"
  - pm:request-2026-11-12-repository.md "— everything else."
  - pm:answers.md "Let expired go by end date alone for now (manually set possible by admin and assignees)"
  - pm:answers.md "Yes manual update always wins"
```

Renewal plays no part in the status (Atlas LB-894, dec.2026-11-17.expired-goes-by-the-end-date-alone). An agreement that
renews by itself is no exception once its End date has passed; a Legal Admin or the document's owner
can set it back to Active by hand (Atlas LB-871).

Since Atlas LB-871 (dec.2026-11-17.a-hand-set-status-wins) a status an Editor picks by hand wins
over the worked-out one (legal-repository-document.set-terminated.r.hand-set-active-or-expired-storage).

```example
id: legal-repository-document.x.an-auto-renewing-msa-expires-on-its-end-date
rules: [legal-repository-document.r.status-is-worked-out-when-read]
case: state
states: [legal-repository-document.s.active, legal-repository-document.s.expired]
given:
  - the "Alpen Bank AG MSA" has End date 30 Sep 2026 and says it renews automatically each year, kept as its Renewal custom field
when: a Legal user opens the list on 30 Sep 2026, and again on 1 Oct 2026
then:
  - on 30 Sep it reads Active
  - on 1 Oct it reads Expired in the list and on its details page
  - read back: the Status chip counts it under Expired, and no field was written
proof: none
```

#### legal-repository-document.r.expired-from-the-day-after-the-end-date · A document is still Active on its End date
**The system shall** count a document as in force on its End date itself, and as Expired from the day after, whatever Renewal says.

```rule
id: legal-repository-document.r.expired-from-the-day-after-the-end-date
ears: ubiquitous
uses: [legal-repository-document.c.is-expired]
cases: [time]
states: [legal-repository-document.s.active, legal-repository-document.s.expired]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.x.on-the-end-date]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "the End date has passed"
  - pm:request-2026-11-12-repository.md "Yes: Expired from the day after"
```

```example
id: legal-repository-document.x.on-the-end-date
rules: [legal-repository-document.r.expired-from-the-day-after-the-end-date]
case: time
states: [legal-repository-document.s.active]
given:
  - an NDA has End date 12 Nov 2026
when: a Legal user opens the list on 12 Nov 2026, and again on 13 Nov 2026
then:
  - on 12 Nov it reads Active
  - on 13 Nov it reads Expired
proof: none
```

#### legal-repository-document.r.a-passing-day-changes-no-stored-field · Expiring by date changes no stored field
**The system shall** write nothing when a document becomes Expired because a day passed: Last updated stays where the last change put it.

```rule
id: legal-repository-document.r.a-passing-day-changes-no-stored-field
ears: ubiquitous
uses: [legal-repository-document.f.last-updated]
cases: [time]
states: [legal-repository-document.s.expired]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.x.expiry-leaves-last-updated]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "No: only a person's edit moves Last updated"
```

```example
id: legal-repository-document.x.expiry-leaves-last-updated
rules: [legal-repository-document.r.a-passing-day-changes-no-stored-field]
case: time
states: [legal-repository-document.s.expired]
given:
  - a DPA was last changed on 3 Mar 2026; its End date is 31 Oct 2026
when: a Legal user opens it on 12 Nov 2026
then:
  - it reads Expired
  - Last updated still shows 3 Mar 2026
proof: none
```

#### legal-repository-document.r.no-end-date-shows-blank · A document with no End date shows End date blank
**While** a document's End date is blank, **the system shall** show End date blank when it was not found, never "Follows the main agreement", and shall never count the document as Expired; a Legal user may still set Terminated or an End date by hand.

```rule
id: legal-repository-document.r.no-end-date-shows-blank
ears: state
uses: [legal-repository-document.c.has-no-end-date]
cases: [empty-input]
states: [legal-repository-document.s.active, legal-repository-document.s.terminated]
status: decided
decision: dec.2026-11-12.no-end-date-shows-blank
questions: []
examples: [legal-repository-document.x.a-dpa-with-no-end-date]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "If not found - the end date and renewal would appear blank, they would never appear as 'Follows the main agreement'."
  - pm:request-2026-11-12-repository.md "A person can still set Terminated or an End date by hand."
```

This answer replaces the request's earlier words that such a document follows its main agreement;
dec.2026-11-12.no-end-date-shows-blank records it. Linking a document to its main agreement is
planned for later (feat.repository-details.scope.related-documents).

```example
id: legal-repository-document.x.a-dpa-with-no-end-date
rules: [legal-repository-document.r.no-end-date-shows-blank]
case: empty-input
states: [legal-repository-document.s.active]
given:
  - a DPA states no End date of its own
when: a Legal user opens it, then filters End date by "No end date of its own"
then:
  - its End date is blank, and its status is Active
  - it is in the "No end date of its own" result
  - it is never in "Already passed"
proof: none
```

#### legal-repository-document.r.the-end-date-never-moves-and-last-renewal-says-so · An auto-renewal keeps the End date and shows in Last renewal
**Removed** (dec.2026-11-18.renewal-is-only-a-custom-field): Renewal is only a custom field and Last renewal is gone; a document past its End date reads Expired (dec.2026-11-17.expired-goes-by-the-end-date-alone). The End date still never moves (legal-repository-document.f.end-date). Before: **While** Renewal is Auto, the End date has passed and the document is not terminated, **the system shall** keep the original End date, keep the status Active, and show "Auto-renewed on <date>" in the Last renewal field, the date set by legal-repository-document.r.last-renewal-names-the-latest-anniversary; otherwise the Last renewal field is blank.

```rule
id: legal-repository-document.r.the-end-date-never-moves-and-last-renewal-says-so
ears: state
uses: [legal-repository-document.f.end-date, legal-repository-document.f.renewal, legal-repository-document.f.last-renewal]
cases: [time]
states: [legal-repository-document.s.active]
status: removed
decision: dec.2026-11-18.renewal-is-only-a-custom-field
questions: []
examples: [legal-repository-document.x.an-auto-renewed-msa]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "An auto-renewed document keeps its original End date."
  - pm:request-2026-11-12-repository.md "The End date is never moved forward."
  - pm:request-2026-11-12-repository.md "Renewal is Auto, the End date has passed and the document is not terminated."
  - pm:request-2026-11-12-repository.md "The End date itself is not changed, and Status stays Active."
  - pm:request-2026-11-12-repository.md "until then only auto-renewals show"
```


```example
id: legal-repository-document.x.an-auto-renewed-msa
rules: [legal-repository-document.r.the-end-date-never-moves-and-last-renewal-says-so]
case: time
states: [legal-repository-document.s.active]
given:
  - the "TechNova UK Ltd. MSA" has End date 30 Jun 2026 and Renewal Auto
when: a Legal user opens it on 12 Nov 2026
then:
  - End date still reads 30 Jun 2026
  - the status reads Active
  - Last renewal reads "Auto-renewed on 30 Jun 2026"
proof: none
```

#### legal-repository-document.r.last-renewal-names-the-latest-anniversary · Last renewal names the latest renewal date before today, by the document's own term
**Removed** (dec.2026-11-18.renewal-is-only-a-custom-field): Last renewal is gone. Before: **The system shall** name, in "Auto-renewed on <date>", the latest renewal date that falls before today, counted from the End date in steps of the document's own stored renewal term (legal-repository-document.f.renewal), the End date itself counting as the first, however many terms have rolled over; the stored End date never moves. Until Atlas LB-785 every term was assumed to be 12 months; now the document's own term is used.

```rule
id: legal-repository-document.r.last-renewal-names-the-latest-anniversary
ears: ubiquitous
uses: [legal-repository-document.f.last-renewal, legal-repository-document.f.end-date, legal-repository-document.f.renewal]
cases: [time]
states: [legal-repository-document.s.active]
status: removed
decision: dec.2026-11-18.renewal-is-only-a-custom-field
questions: []
examples: [legal-repository-document.x.three-roll-overs]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "The latest anniversary of the End date before today"
  - pm:request-2026-11-12-repository.md "The End date is never moved forward."
  - pm:request-2026-11-14-repository-hitansh-answers.md "Last renewal, the In the next 90 days filter and the 7-year clock should use this term instead of assuming 12 months."
```


```example
id: legal-repository-document.x.three-roll-overs
rules: [legal-repository-document.r.last-renewal-names-the-latest-anniversary]
case: time
states: [legal-repository-document.s.active]
given:
  - an MSA has End date 31 Dec 2023 and Renewal Auto
when: a Legal user opens it on 12 Nov 2026
then:
  - Last renewal reads "Auto-renewed on 31 Dec 2025"
  - End date still reads 31 Dec 2023
proof: none
```

#### legal-repository-document.r.last-updated-moves-on-every-change · Every change to a document moves Last updated
**When** any field of a document changes (a Document Field, a custom field value, Terminated set or undone), **the system shall** move Last updated to the time of that change.

```rule
id: legal-repository-document.r.last-updated-moves-on-every-change
ears: event
uses: [legal-repository-document.f.last-updated]
cases: []
states: []
status: decided
decision: dec.2026-11-12.terminated-can-be-undone
questions: []
examples: [legal-repository-document.x.undoing-terminated-moves-last-updated]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Every edit on the details page moves"
  - pm:request-2026-11-12-repository.md "Every save moves Last updated to today."
  - pm:request-2026-11-12-repository.md "Yes, it should update to the latest timestamp"
```

The request says "today"; the answer makes it a timestamp. The details page may still show only its
date. Nothing else records an earlier value: change history is planned for later
(feat.repository-details.scope.change-history).

```example
id: legal-repository-document.x.undoing-terminated-moves-last-updated
rules: [legal-repository-document.r.last-updated-moves-on-every-change]
case: state
states: [legal-repository-document.s.terminated, legal-repository-document.s.active]
given:
  - a Legal user set Terminated on an NDA on 10 Nov 2026
when: on 12 Nov 2026 at 09:14 another Legal user undoes Terminated
then:
  - the NDA reads Active again
  - Last updated is 12 Nov 2026 09:14
proof: none
```

#### legal-repository-document.r.type-is-matched-once-at-50-percent · A type is matched once, on arrival; below 50% it is Other
**When** a document arrives, **the system shall** have the type agent, acting as a legal mind, match it to the closest of the seven fixed types (Mutual NDA, One-way NDA, MSA, DPA, SoW, Order Form, Notice of Non-renewal) and set that type when the confidence is 50% or more; below 50% it shall set Other. Type always holds one of the eight values, and the document is never matched again.

```rule
id: legal-repository-document.r.type-is-matched-once-at-50-percent
ears: event
uses: [legal-repository-document.f.type]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-11-12.type-is-one-of-seven-or-other
questions: []
examples: [legal-repository-document.x.a-low-confidence-match]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "For Template we would have seven hard coded for now, Mutual NDA, One-way NDA, MSA, DPA, SoW, Order Form, Notice of Non-renewal."
  - pm:request-2026-11-12-repository.md "the agent should act as a legal mind and try to identify if documents is one of these, otherwise just mention 'Other'."
  - pm:request-2026-11-12-repository.md "It becomes 'Other'"
  - pm:request-2026-11-12-repository.md "Confidence 50% or more:"
  - pm:request-2026-11-12-repository.md "Documents are matched once, when they arrive."
```

dec.2026-11-12.type-is-one-of-seven-or-other records this answer. Other is a value like the rest: it is counted, filtered and grouped, and the words "No document type
found" appear nowhere. The confidence is used once and not stored
(pm:request-2026-11-12-repository.md "Is the type matcher's confidence score stored?" with its answer pm:request-2026-11-12-repository.md "No"). A Legal user may pick
another type by hand (legal-repository-document.set-type).

```example
id: legal-repository-document.x.a-low-confidence-match
rules: [legal-repository-document.r.type-is-matched-once-at-50-percent]
case: empty-input
states: []
given:
  - an uploaded side letter matches MSA at 41%, and no other type higher
when: it is added
then:
  - its Type is Other, in the list and on its details page
  - the Type chip offers Other with a count of 1 more
proof: none
```

#### legal-repository-document.r.read-counterparty-names-are-kept-as-read · Counterparty names read on arrival are kept as read
**When** a document arrives by any of the four ways and the extractor reads one or more counterparty names, **the system shall** store each name on that document as read, in the order read, with the spaces at each end dropped, and compare it with no other document's or request's names, so two spellings of one company stay two names.

```rule
id: legal-repository-document.r.read-counterparty-names-are-kept-as-read
ears: event
uses: [legal-repository-document.f.counterparty]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-11-15.counterparty-is-free-text-on-each-document
questions: []
examples: [legal-repository-document.x.acme-corp-dot-stays-as-read]
proofs: []
sources:
  - pm:request-2026-11-15-repository-counterparty-free-text.md "Each document keeps its own names as typed or as the AI read them. No matching to earlier names, so 'Acme Ltd' and 'Acme Limited' stay different."
  - pm:request-2026-11-15-repository-counterparty-free-text.md "Remove it (Recommended)"
  - pm:request-2026-11-12-repository.md "Counterparty, Type, End date, Renewal, Signed date and the custom fields are filled by OCR"
```

Dropping the spaces at each end, and keeping the names in the order read, are ours (`ours: yes`):
the extractor's own spacing is not a different name, and the request is silent on order.

```example
id: legal-repository-document.x.acme-corp-dot-stays-as-read
rules: [legal-repository-document.r.read-counterparty-names-are-kept-as-read]
case: bad-input
states: []
given:
  - "Acme Corp" is the counterparty of two documents
when: a signed order form arrives, and the extractor reads " ACME Corp. " and "Birch Labs" as its counterparties
then:
  - the new document holds ACME Corp. and Birch Labs, in that order
  - read back: the Counterparty chip offers Acme Corp counting 2 and ACME Corp. counting 1, as two values
proof: none
```

Removed on 2026-11-15 (dec.2026-11-15.counterparty-is-free-text-on-each-document): the Counterparty field is free text on each document, with no stored list of names, no dropdown and no match against other names. The rules that replace these are legal-repository-document.r.read-counterparty-names-are-kept-as-read, legal-repository-document.r.several-counterparty-names-on-the-list and the rules of legal-repository-document.set-counterparty.

#### legal-repository-document.r.the-counterparty-list-is-the-names-in-use · The Counterparty dropdown offers the stored counterparty names
**The system shall** offer, in the details page's Counterparty dropdown, every name stored in legal-counterparty-name: the names already on Repository documents and Intake requests when the list was made, every name set on one since, and every name whose records were since deleted or erased.

```rule
id: legal-repository-document.r.the-counterparty-list-is-the-names-in-use
ears: ubiquitous
uses: [legal-repository-document.f.counterparty, legal-counterparty-name.f.name]
cases: [deleted-link]
states: []
status: removed
decision: dec.2026-11-15.counterparty-is-free-text-on-each-document
questions: []
examples: []
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Store names only"
  - pm:request-2026-11-12-repository.md "For now make the list with the Counterparty names present across documents in Repository, playbook and Intake section documents, requests etc"
  - pm:request-2026-11-12-repository.md "No, it stays"
  - pm:request-2026-11-12-repository.md "Each counterparty stands alone: filtering, grouping and the details-page dropdown all use the legal entity."
```

#### legal-repository-document.r.a-read-name-takes-the-matching-name-in-use · A counterparty read on arrival takes the name already in use
**When** a document arrives by any of the four ways and the extractor reads a counterparty name, **the system shall** first compare it with the names in use; on an approximate match it shall store the existing name and add no new name, and only when nothing approximately matches shall the read name stand as a new name, added to the stored list by legal-counterparty-name.add.

```rule
id: legal-repository-document.r.a-read-name-takes-the-matching-name-in-use
ears: event
uses: [legal-repository-document.f.counterparty]
cases: [bad-input]
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: []
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "First try to match, if you find an approximate match then don't create a new one"
  - pm:request-2026-11-12-repository.md "Counterparty, Type, End date, Renewal, Signed date and the custom fields are filled by OCR"
```


#### legal-repository-document.r.a-typed-name-joins-the-list · A name a Legal user types is saved and joins the list
**When** a Legal user types a counterparty name that is not in the list and saves it, **the system shall** store it as the document's counterparty and add it to the stored list (legal-counterparty-name.add), and from then on offer it in the Counterparty dropdown like any stored name.

```rule
id: legal-repository-document.r.a-typed-name-joins-the-list
ears: event
uses: [legal-repository-document.f.counterparty]
cases: []
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: []
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Also if user edits and writes a new name then add that in the list"
  - pm:request-2026-11-12-repository.md "For now make the list with the Counterparty names present across documents in Repository, playbook and Intake section documents, requests etc"
```

#### legal-repository-document.r.a-typed-name-near-one-in-use · A typed name shows matching stored names, and a typed copy of a stored name takes the stored spelling
**While** a Legal user types in the Counterparty field, **the system shall** show the stored names that match what is typed in the dropdown; the person may click one to pick it, or press Enter or click outside the box to save what they typed. Whether what they typed is already stored is decided by legal-counterparty-name.add.r.a-typed-name-is-new-unless-exactly-stored: when it is, the document takes the stored spelling; when it is not, the document keeps what they typed. The arrival-time match (legal-repository-document.r.a-read-name-takes-the-matching-name-in-use) never applies to a typed name.

```rule
id: legal-repository-document.r.a-typed-name-near-one-in-use
ears: state
uses: [legal-repository-document.f.counterparty, legal-counterparty-name.f.name]
cases: [bad-input]
states: []
level: edge
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: []
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "When user is typing the relevant search option from the list dropdown appear, then user can click if they find the relevant OR press enter / click outside the box to save the value (if exact match in this cas then dont create new duplicate, if approx match then create a new)"
  - pm:request-2026-11-12-repository.md "Ignore case and spaces"
  - pm:request-2026-11-12-repository.md "A typed name is an exact match of a stored name once case and spaces are ignored: what does the document's Counterparty show?"
  - pm:request-2026-11-12-repository.md "The stored 'Acme Corp'"
  - pm:request-2026-11-12-repository.md "Also if user edits and writes a new name then add that in the list"
```

#### legal-repository-document.r.a-blank-counterparty-is-not-a-name · An emptied name cannot be saved; the × takes a name off
**If** a Legal user empties the text in one counterparty name's box, **then the system shall** keep Save off, and save nothing on Enter, until the box holds a name again, so no blank name is ever stored; to take a name off the document they use that name's ×, and a document may be left with no counterparty name at all.

```rule
id: legal-repository-document.r.a-blank-counterparty-is-not-a-name
ears: unwanted
uses: [legal-repository-document.f.counterparty]
cases: [empty-input]
states: []
level: edge
status: decided
decision: dec.2026-11-15.counterparty-is-free-text-on-each-document
questions: []
examples: [legal-repository-document.x.counterparty-emptied]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Not allowed: Save stays off until a name is entered"
  - pm:request-2026-11-15-repository-counterparty-free-text.md "Each name is an editable text field with a remove ×, plus an 'Add counterparty' link. The list may end up empty."
  - pm:request-2026-11-15-repository-counterparty-free-text.md "Edit, add, remove (Recommended)"
```

```example
id: legal-repository-document.x.counterparty-emptied
rules: [legal-repository-document.r.a-blank-counterparty-is-not-a-name]
case: empty-input
states: []
given:
  - a document's counterparty names are Birch Labs and Orbit Ltd
when: a Legal user opens Birch Labs, clears the text and presses Enter; then presses the × beside Orbit Ltd
then:
  - Save stays off and Enter saves nothing, so Birch Labs is kept
  - Orbit Ltd is taken off; the document holds Birch Labs only
  - read back: grouped by Counterparty, the document sits under Birch Labs and not under Orbit Ltd
proof: none
```

#### legal-repository-document.r.which-records-feed-the-counterparty-list · A name stays in the list after its records go, and every Legal user sees every name
**The system shall** keep in the Counterparty list a name that only deleted or erased documents or requests used, and shall offer every Legal user the names from every submitted request (a chat draft's name joins only on submit, see legal-counterparty-name.add.r.a-drafts-name-joins-on-submit), including requests that person cannot open, showing the names only and never which request uses one.

```rule
id: legal-repository-document.r.which-records-feed-the-counterparty-list
ears: ubiquitous
uses: [legal-repository-document.f.counterparty, legal-request.f.counterparty-name]
cases: [deleted-link, who-may]
states: []
level: edge
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: []
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "No, it stays"
  - pm:request-2026-11-12-repository.md "Yes, names only, never which request uses one"
  - pm:request-2026-11-12-repository.md "A counterparty on an Intake draft that is never submitted: does it join the list?"
  - pm:request-2026-11-12-repository.md "Only once the request is submitted"
```



#### legal-repository-document.r.a-name-outlives-its-records · A deleted or erased document leaves its counterparty name in the list
**When** the last document or request that holds a counterparty name is deleted or erased, **the system shall** leave that name in the stored list, so the Counterparty dropdown still offers it; the document's delete or erase takes nothing out of legal-counterparty-name.

```rule
id: legal-repository-document.r.a-name-outlives-its-records
ears: event
uses: [legal-repository-document.f.counterparty, legal-counterparty-name.f.name]
cases: [deleted-link]
states: []
level: edge
status: removed
decision: dec.2026-11-15.counterparty-is-free-text-on-each-document
questions: []
examples: []
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "No, it stays"
  - pm:request-2026-11-12-repository.md "Store names only"
```


#### legal-repository-document.r.files-are-pdf-doc-or-docx-and-keep-their-format · Files are PDF, DOC or DOCX, and come back in their format
**The system shall** hold every document's file as a PDF, DOC or DOCX, exactly as it arrived, and give it back on download in the format it was stored in.

```rule
id: legal-repository-document.r.files-are-pdf-doc-or-docx-and-keep-their-format
ears: ubiquitous
uses: [legal-repository-document.f.file, legal-repository-document.f.file-format]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.x.a-docx-downloads-as-docx]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Upload accepts these three, and download gives back the same format."
  - pm:request-2026-11-12-repository.md "Image scans (JPG, PNG, TIFF) are not accepted in this version."
```

```example
id: legal-repository-document.x.a-docx-downloads-as-docx
rules: [legal-repository-document.r.files-are-pdf-doc-or-docx-and-keep-their-format]
case: state
states: []
given:
  - "Birch Labs DPA" was uploaded as a DOCX
when: a Legal user downloads it
then:
  - the file is "Birch Labs DPA.docx", byte for byte the one uploaded
proof: none
```

#### legal-repository-document.r.kept-seven-years-after-expiry · A document is kept 7 years after it expires, then erased
**The system shall** keep a document, its custom fields and its file for 7 years after the document expires, and then erase them (legal-repository-document.erase-after-retention); the length holds for now and may change or become a setting.

```rule
id: legal-repository-document.r.kept-seven-years-after-expiry
ears: ubiquitous
uses: [legal-repository-document.c.past-retention]
cases: [time]
states: [legal-repository-document.s.past-retention]
status: decided
decision: dec.2026-11-12.documents-are-kept-seven-years-after-expiry
questions: []
examples: [legal-repository-document.x.an-nda-expired-in-2019]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "lets keep it 7 years long after expiry for now (might change later or can be configurable)"
  - pm:request-2026-11-12-repository.md "Yes, plus a retention erase"
```

The person's own words say "for now": dec.2026-11-12.documents-are-kept-seven-years-after-expiry
names when it may change. When the 7 years start is legal-repository-document.c.past-seven-years:
the day after the End date for every document, one that renews by itself included (dec.2026-11-18.seven-years-from-the-end-date-for-every-document, pm:answers.md "Yes, 7 years from end date").
Where the file is stored is not settled (q.legal-repository-document-where-files-are-stored).

```example
id: legal-repository-document.x.an-nda-expired-in-2019
rules: [legal-repository-document.r.kept-seven-years-after-expiry]
case: time
states: [legal-repository-document.s.past-retention]
given:
  - an NDA ended on 10 Nov 2019
when: the retention timer runs on 12 Nov 2026
then:
  - the NDA, its custom fields and its file are erased
  - read back: the Repository list has no row for it
proof: none
```

#### legal-repository-document.r.the-seven-years-start-at-the-documents-end · The 7 years start at the document's end; terminating an expired document does not move them
**The system shall** count a document's 7 years from its termination date when it was terminated while in force, and otherwise from the day it expired, the day after its End date; terminating any document that has already expired shall leave them counting from that day; and a document with no End date shall not start them until it is terminated. Renewal plays no part (dec.2026-11-18.seven-years-from-the-end-date-for-every-document). The day they start is the one legal-repository-document.c.past-seven-years names.

```rule
id: legal-repository-document.r.the-seven-years-start-at-the-documents-end
ears: ubiquitous
uses: [legal-repository-document.c.past-seven-years, legal-repository-document.f.terminated-on, legal-repository-document.f.end-date]
cases: [time]
states: [legal-repository-document.s.terminated, legal-repository-document.s.expired, legal-repository-document.s.past-retention]
status: decided
decision: dec.2026-11-13.termination-after-expiry-keeps-the-clock
questions: []
examples: [legal-repository-document.x.terminated-after-it-expired, legal-repository-document.x.terminated-while-in-force]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Terminated: 7 years from termination; auto or no End date: kept while Active, 7 years start once it expires or is terminated"
  - pm:answers.md "Yes, 7 years from end date"
  - pm:request-2026-11-12-repository.md "No, keep the original clock"
  - pm:request-2026-11-12-repository.md "Yes: Expired from the day after"
  - pm:request-2026-11-12-repository.md "lets keep it 7 years long after expiry for now (might change later or can be configurable)"
  - pm:request-2026-11-12-repository.md "Terminating does not restart the clock: when does that apply (an MSA ends 1 Jan 2026, not renewed, marked Terminated on 1 Mar 2026)?"
  - pm:request-2026-11-12-repository.md "Any expired document"
```

The person answered the last line "Any expired document": the rule holds for every document
terminated after its End date passed, not only one already past its 7 years.
dec.2026-11-12.retention-starts-at-the-documents-end set the start, and
dec.2026-11-13.termination-after-expiry-keeps-the-clock carries this answer. legal-repository-document.set-terminated
points here rather than saying it again.

```example
id: legal-repository-document.x.terminated-after-it-expired
rules: [legal-repository-document.r.the-seven-years-start-at-the-documents-end]
case: time
states: [legal-repository-document.s.expired, legal-repository-document.s.terminated]
given:
  - an MSA with End date 1 Jan 2026 has read Expired since 2 Jan 2026
when: a Legal user sets Terminated on it on 1 Mar 2026
then:
  - its 7 years still count from 2 Jan 2026, the day it expired, not from 1 Mar 2026
  - read back: it is past its 7 years from 2 Jan 2033, and the first retention run from then on erases it
proof: none
```

```example
id: legal-repository-document.x.terminated-while-in-force
rules: [legal-repository-document.r.the-seven-years-start-at-the-documents-end]
case: time
states: [legal-repository-document.s.terminated]
given:
  - an MSA with End date 31 Dec 2028 is terminated on 12 Nov 2026
when: the retention timer runs on 12 Nov 2033
then:
  - the MSA is erased: its 7 years counted from 12 Nov 2026
proof: none
```

#### legal-repository-document.r.renewal-off-auto-starts-the-clock-that-day · An auto-renewing document switched off Auto after its End date starts its 7 years that day
**Removed** (dec.2026-11-18.seven-years-from-the-end-date-for-every-document): Renewal is no longer changed by hand and plays no part in the 7 years; every document counts them from the day after its End date (legal-repository-document.c.past-seven-years). Before: **When** a Legal user changes Renewal from Auto to Manual or None on a document whose End date has passed, **the system shall** treat the document as in force until that day, let it read Expired from it, and count its 7 years from that day, not from its End date.

```rule
id: legal-repository-document.r.renewal-off-auto-starts-the-clock-that-day
ears: event
uses: [legal-repository-document.f.auto-renewal-ended-on, legal-repository-document.c.past-seven-years]
cases: [time]
states: [legal-repository-document.s.active, legal-repository-document.s.expired]
status: removed
decision: dec.2026-11-18.seven-years-from-the-end-date-for-every-document
questions: []
examples: [legal-repository-document.x.alpen-bank-switched-to-none]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "An auto-renewing agreement (End date 2016) is switched to Renewal None today. When do its 7 years start?"
  - pm:request-2026-11-12-repository.md "From today"
  - pm:request-2026-11-12-repository.md "Switching Renewal from Auto to Manual: does that also start the 7 years that day, as Auto to None does?"
  - pm:request-2026-11-12-repository.md "Yes, same as None"
  - pm:request-2026-11-12-repository.md "Terminated: 7 years from termination; auto or no End date: kept while Active, 7 years start once it expires or is terminated"
```

```example
id: legal-repository-document.x.alpen-bank-switched-to-none
rules: [legal-repository-document.r.renewal-off-auto-starts-the-clock-that-day]
case: time
states: [legal-repository-document.s.active, legal-repository-document.s.expired]
given:
  - the Alpen Bank AG NDA has End date 31 Dec 2016 and Renewal Auto, so it reads Active
when: a Legal user sets its Renewal to None on 13 Nov 2026
then:
  - it reads Expired from 13 Nov 2026
  - read back: no warning shows and the next retention run keeps it; it is past its 7 years from 13 Nov 2033
proof: none
```

#### legal-repository-document.r.a-newly-due-document-waits-a-day · A document that an add or an edit makes past its 7 years is erased 24 hours later
**When** an add or a person's edit makes a document past its 7 years (legal-repository-document.c.past-seven-years), **the system shall** set legal-repository-document.f.erase-not-before to 24 hours from that moment, keep the document until then, and erase it at the first run of the retention erase 24 hours or more after it; an uploaded file is warned of after it is added, on its line of the progress card, with nothing to confirm, and an edit is warned of before it is saved.

```rule
id: legal-repository-document.r.a-newly-due-document-waits-a-day
ears: event
uses: [legal-repository-document.c.past-seven-years, legal-repository-document.f.erase-not-before, legal-repository-document.c.past-retention]
cases: [time, bad-input]
states: [legal-repository-document.s.past-retention]
status: decided
decision: dec.2026-11-13.every-newly-due-document-waits-a-day
questions: []
examples: [legal-repository-document.x.a-2015-lease-is-uploaded, legal-repository-document.x.a-mistyped-end-date]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "lets keep it 7 years long after expiry for now (might change later or can be configurable)"
  - pm:request-2026-11-12-repository.md "Warn and if user still does it, delete it the next day (basically 24 hours, show the warnong accordingly)"
  - pm:request-2026-11-12-repository.md "When an edit makes a document due for erasing and the person confirms the warning, when is it erased?"
  - pm:request-2026-11-12-repository.md "24 hours, like uploads"
  - pm:request-2026-11-12-repository.md "An uploaded file is already past its 7 years. When does the warning show?"
  - pm:request-2026-11-12-repository.md "After adding"
  - pm:request-2026-11-12-repository.md "Warn before saving"
```

The person answered the edit card "24 hours, like uploads" and the upload card "After adding". The
upload warning was dropped on 2026-11-15 (dec.2026-11-15.upload-in-the-corner-with-upload-details);
the edit warning is legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first,
and it says "erased in 24 hours"; the erase's own timing is legal-repository-document.erase-after-retention.r.a-newly-due-document-waits-a-day.
dec.2026-11-13.an-old-upload-is-erased-after-a-day set the 24 hours for uploads, and
dec.2026-11-13.every-newly-due-document-waits-a-day widens them to edits.

```example
id: legal-repository-document.x.a-2015-lease-is-uploaded
rules: [legal-repository-document.r.a-newly-due-document-waits-a-day]
case: time
states: [legal-repository-document.s.past-retention]
given:
  - a lease that ended on 31 Mar 2015 is uploaded at 16:00 on 12 Nov 2026
when: the retention erase runs that night, and again the night after 16:00 on 13 Nov 2026
then:
  - it is added, and the card says nothing of the 7 years (the upload's warning was dropped on 2026-11-15)
  - the first night's run leaves it; the first run after 16:00 on 13 Nov erases it
  - read back: the list has no row for it after that run
proof: none
```

```example
id: legal-repository-document.x.a-mistyped-end-date
rules: [legal-repository-document.r.a-newly-due-document-waits-a-day]
case: bad-input
states: [legal-repository-document.s.past-retention]
given:
  - a DPA has End date 31 Mar 2029
when: at 10:00 on 12 Nov 2026 a Legal user picks 31 Mar 2019 by mistake and confirms the warning
then:
  - the DPA is kept until 10:00 on 13 Nov 2026, and erased at the first run after that
  - read back: if the user sets the End date back to 31 Mar 2029 before then, the run keeps it
proof: none
```

#### legal-repository-document.r.an-end-date-change-reworks-the-clock · An End date change re-works the 7 years from the new expiry
**When** a Legal user changes a document's End date, **the system shall** count its 7 years from the new expiry, the day after the new End date; a document terminated while in force keeps counting from its termination date, whatever the new End date, until Terminated is undone.

```rule
id: legal-repository-document.r.an-end-date-change-reworks-the-clock
ears: event
uses: [legal-repository-document.c.past-seven-years, legal-repository-document.f.terminated-while-in-force, legal-repository-document.f.end-date]
cases: [time]
states: [legal-repository-document.s.active, legal-repository-document.s.expired, legal-repository-document.s.terminated]
status: decided
decision: dec.2026-11-13.an-end-date-change-reworks-the-clock
questions: []
examples: [legal-repository-document.x.alpen-bank-gets-an-extension, legal-repository-document.x.a-terminated-msa-gets-a-new-end-date]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "An auto-renewing NDA switched to Renewal None in 2026, then given an End date in 2030: when do its 7 years start?"
  - pm:request-2026-11-12-repository.md "From the new expiry"
  - pm:request-2026-11-12-repository.md "Yes: Expired from the day after"
```

```example
id: legal-repository-document.x.alpen-bank-gets-an-extension
rules: [legal-repository-document.r.an-end-date-change-reworks-the-clock]
case: time
states: [legal-repository-document.s.expired, legal-repository-document.s.active]
given:
  - the Alpen Bank AG NDA has End date 31 Dec 2022, so it has read Expired since 1 Jan 2023 and its 7 years run from 1 Jan 2023
when: an extension is signed and a Legal user sets its End date to 31 Dec 2030
then:
  - it reads Active until 31 Dec 2030 and Expired from 1 Jan 2031
  - read back: its 7 years count from 1 Jan 2031, so it is past them from 1 Jan 2038, not 1 Jan 2030
proof: none
```

```example
id: legal-repository-document.x.a-terminated-msa-gets-a-new-end-date
rules: [legal-repository-document.r.an-end-date-change-reworks-the-clock]
case: time
states: [legal-repository-document.s.terminated]
given:
  - an MSA with End date 31 Dec 2028 was terminated while in force on 12 Nov 2026
when: a Legal user corrects its End date to 30 Jun 2026
then:
  - its 7 years still count from 12 Nov 2026, the termination date
proof: none
```

dec.2026-11-13.an-end-date-change-reworks-the-clock records the answer.

#### legal-repository-document.r.an-end-date-or-renewal-edit-drops-a-hand-set-status · An End date edit warns first, then drops a hand-set status
**If** an Editor changes the End date of a document that has a hand-set status, **then the system shall** first show the status warning (screen.repository-status-warning), which names Status as the field the change can affect and says that confirming clears the hand-set status, and only if the Editor confirms, save the change, clear the hand-set status and work the status out again from the End date; Cancel saves nothing and keeps the hand-set status.

```rule
id: legal-repository-document.r.an-end-date-or-renewal-edit-drops-a-hand-set-status
ears: unwanted
feature: feat.repository-details.scope.status
uses: [legal-repository-document.f.status-by-hand, legal-repository-document.f.end-date, legal-repository-document.f.last-updated]
cases: [bad-input]
states: [legal-repository-document.s.active, legal-repository-document.s.expired]
status: decided
decision: dec.2026-11-17.a-hand-set-status-wins
questions: []
remembers: legal-repository-document.f.status-by-hand holds the earlier hand-picked status, until the Editor confirms the warning or picks a status again
examples: [legal-repository-document.x.a-new-end-date-on-a-hand-set-expired-nda, legal-repository-document.x.the-status-warning-is-cancelled]
proofs: []
sources:
  - pm:answers.md "On doing any change - show warning, that can affect other related fields, mention which fields can get affected."
  - pm:answers.md "drop the hand picked status after warning, so that user can act accordingly"
```

Renewal is no longer a field of its own, only a custom field (dec.2026-11-18.renewal-is-only-a-custom-field), so only an End date
edit warns. A document with no hand-set status shows no status warning. When the same edit would also make the
document due for the retention erase, that warning
(legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first) asks as
well, and nothing is saved unless the Editor confirms both. An edit of any other field shows no
status warning and keeps the hand-set status:
legal-repository-document.r.other-field-edits-and-a-hand-set-status.

```example
id: legal-repository-document.x.a-new-end-date-on-a-hand-set-expired-nda
rules: [legal-repository-document.r.an-end-date-or-renewal-edit-drops-a-hand-set-status]
case: happy path
states: [legal-repository-document.s.expired, legal-repository-document.s.active]
given:
  - "Birch Labs NDA" has End date 30 Jun 2028; on 17 Nov 2026 Ana, its owner, set it to Expired by hand
when: on 18 Nov 2026 Ana picks 30 Jun 2029 in its End date calendar, reads the status warning, and confirms
then:
  - the warning names Status as the field the change can affect, and says the status set by hand will be cleared
  - after she confirms, the End date is 30 Jun 2029, the hand-set status is cleared, and Last updated moves
  - read back: Ana reloads the page; Status reads Active, worked out from the new End date, and the list's Status chip counts it under Active
proof: none
```

```example
id: legal-repository-document.x.the-status-warning-is-cancelled
rules: [legal-repository-document.r.an-end-date-or-renewal-edit-drops-a-hand-set-status]
case: bad-input
states: [legal-repository-document.s.active]
given:
  - "Orbit MSA" has End date 31 Mar 2020; Meera, a Legal Admin, set it to Active by hand
when: Meera picks 31 Mar 2021 in its End date calendar, reads the status warning and presses Cancel
then:
  - nothing is saved: the End date stays 31 Mar 2020, and Last updated does not move
  - read back: Meera reloads the page; Status still reads Active, set by hand, and End date reads 31 Mar 2020
proof: none
```

#### legal-repository-document.r.other-field-edits-and-a-hand-set-status · An edit of any other field keeps a hand-set status, with no warning
**When** an Editor changes a field other than End date (Counterparty, Type or a custom field, Renewal among them since dec.2026-11-18.renewal-is-only-a-custom-field) on a document that has a hand-set status, **the system shall** save the change as it does on any document, with no status warning, and keep the hand-set status; only an End date edit warns and drops it (legal-repository-document.r.an-end-date-or-renewal-edit-drops-a-hand-set-status).

```rule
id: legal-repository-document.r.other-field-edits-and-a-hand-set-status
ears: event
feature: feat.repository-details.scope.status
uses: [legal-repository-document.f.status-by-hand, legal-repository-document.f.type, legal-repository-document.f.counterparty, legal-repository-document.f.custom-fields]
cases: []
states: [legal-repository-document.s.active, legal-repository-document.s.expired]
status: decided
decision: dec.2026-11-17.a-hand-set-status-wins
questions: []
examples: [legal-repository-document.x.a-type-change-on-a-hand-set-expired-nda]
proofs: []
sources:
  - pm:answers.md "Q3: No. Only End date and Renewal changes show the warning and drop a hand-picked status. Edits to any other field save as today and keep it."
```

```example
id: legal-repository-document.x.a-type-change-on-a-hand-set-expired-nda
rules: [legal-repository-document.r.other-field-edits-and-a-hand-set-status]
case: state
states: [legal-repository-document.s.expired]
given:
  - "Birch Labs NDA" was set to Expired by hand; its End date is 30 Jun 2028
when: Ana changes its Type from Mutual Non-Disclosure Agreement to Master Services Agreement
then:
  - no status warning shows; the Type is saved at once and Last updated moves
  - the hand-set Expired is kept
  - read back: Ana reloads the page; Type reads Master Services Agreement and Status still reads Expired, set by hand
proof: none
```

#### legal-repository-document.r.a-hand-set-expired-starts-no-clock · A status set to Expired by hand starts no 7-year clock
**When** an Editor sets a document's Status to Expired by hand, **the system shall** leave its 7 years of keeping where its End date and termination date put them: the pick is not an end, starts no clock and moves none, so a document set to Expired by hand while it would still be in force is not counted toward the retention erase from that day.

```rule
id: legal-repository-document.r.a-hand-set-expired-starts-no-clock
ears: event
feature: feat.repository-details.scope.status
uses: [legal-repository-document.f.status-by-hand, legal-repository-document.c.past-seven-years]
cases: [time]
states: [legal-repository-document.s.expired, legal-repository-document.s.past-retention]
status: decided
decision: dec.2026-11-17.a-hand-set-status-wins
questions: []
examples: [legal-repository-document.x.a-hand-set-expired-dpa-is-kept]
proofs: []
sources:
  - pm:answers.md "a status set to Expired by hand does not start the 7-year keep clock"
```

This sits beside legal-repository-document.r.the-seven-years-start-at-the-documents-end: the 7 years
still start at the document's end, its termination or the day after its End date, and a hand-set
Expired is neither.

```example
id: legal-repository-document.x.a-hand-set-expired-dpa-is-kept
rules: [legal-repository-document.r.a-hand-set-expired-starts-no-clock]
case: time
states: [legal-repository-document.s.expired]
given:
  - "Linden DPA" has no End date, so it works out to Active and its 7 years never start; Meera set it to Expired by hand on 17 Nov 2026
when: the retention timer runs on 18 Nov 2033, 7 years and a day later
then:
  - "Linden DPA" is not erased, since a hand-set Expired started no clock
  - read back: on 19 Nov 2033 the list still shows "Linden DPA", Expired
proof: none
```

#### legal-repository-document.r.a-hand-set-active-and-the-seven-years · A hand-set Active stops the 7-year clock until it is dropped
**While** a document reads Active by hand (legal-repository-document.f.status-by-hand is Active), **the system shall** keep it from the retention erase however long ago its End date passed, as legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased keeps any Active document, and **when** the hand-set Active is dropped (a status picked again or a confirmed End date or Renewal edit), **the system shall** read its 7 years from its fields again, as legal-repository-document.c.past-seven-years says.

```rule
id: legal-repository-document.r.a-hand-set-active-and-the-seven-years
ears: state
feature: feat.repository-details.scope.status
uses: [legal-repository-document.f.status-by-hand, legal-repository-document.c.past-seven-years, legal-repository-document.c.past-retention]
cases: [time]
states: [legal-repository-document.s.active, legal-repository-document.s.past-retention]
status: decided
decision: dec.2026-11-17.a-hand-set-status-wins
questions: []
examples: [legal-repository-document.x.a-2015-lease-is-set-active, legal-repository-document.x.a-hand-set-active-lease-is-set-back]
proofs: []
sources:
  - pm:answers.md "Q1: Yes, keep it."
  - pm:answers.md "if again set to active manually, it stays Active (not automatically changed back to expire)"
  - pm:request-2026-11-12-repository.md "auto or no End date: kept while Active"
```

```example
id: legal-repository-document.x.a-2015-lease-is-set-active
rules: [legal-repository-document.r.a-hand-set-active-and-the-seven-years]
case: time
states: [legal-repository-document.s.past-retention, legal-repository-document.s.active]
given:
  - a lease with End date 31 Mar 2015 was uploaded at 16:00 on 17 Nov 2026; it is past its 7 years, so it waits until 16:00 on 18 Nov 2026 for the retention erase
when: at 09:00 on 18 Nov 2026 Meera, a Legal Admin, sets its Status to Active by hand, before the first run after 16:00
then:
  - the run after 16:00 on 18 Nov 2026 keeps it, since it reads Active by hand
  - read back: on 19 Nov 2026 the list still shows the lease, Active
proof: none
```

```example
id: legal-repository-document.x.a-hand-set-active-lease-is-set-back
rules: [legal-repository-document.r.a-hand-set-active-and-the-seven-years]
case: time
states: [legal-repository-document.s.active, legal-repository-document.s.expired, legal-repository-document.s.past-retention]
given:
  - the same lease, End date 31 Mar 2015, has read Active by hand since 18 Nov 2026 and was kept by every run since
when: at 10:00 on 1 Dec 2026 Meera picks Expired in its Status field, the status its dates give, and confirms the erase warning
then:
  - the hand-set Active is cleared and nothing new is stored, so it reads Expired
  - its 7 years are read from its End date again, so it is past them, and it waits until 10:00 on 2 Dec 2026 (legal-repository-document.r.a-newly-due-document-waits-a-day)
  - read back: on 3 Dec 2026, after the first run at or after 10:00 on 2 Dec 2026, the list no longer shows the lease
proof: none
```

#### legal-repository-document.r.a-hand-set-active-then-terminated-counts-from-the-end-date · A document set Active by hand after its End date, then terminated, counts its 7 years from the End date
**When** an Editor picks Terminated on a document whose End date has passed and that reads Active only because it was set to Active by hand, **the system shall** count its 7 years from the day after its End date, as for any document that had expired, not from the termination date, and so store legal-repository-document.f.terminated-while-in-force as no.

```rule
id: legal-repository-document.r.a-hand-set-active-then-terminated-counts-from-the-end-date
ears: event
feature: feat.repository-details.scope.status
uses: [legal-repository-document.f.status-by-hand, legal-repository-document.f.terminated-on, legal-repository-document.f.terminated-while-in-force, legal-repository-document.f.end-date, legal-repository-document.c.past-seven-years]
cases: [time]
states: [legal-repository-document.s.active, legal-repository-document.s.terminated, legal-repository-document.s.past-retention]
status: decided
decision: dec.2026-11-17.a-hand-set-status-wins
questions: []
examples: [legal-repository-document.x.a-hand-set-active-msa-is-terminated]
proofs: []
sources:
  - pm:answers.md "Q5: From end date"
```

Picking Terminated clears the hand-set Active
(legal-repository-document.set-terminated.r.terminated-ends-it-that-day), so its clock runs again, as
legal-repository-document.r.a-hand-set-active-and-the-seven-years says, from the day after its End
date. When that puts it past its 7 years, the save warns first and it then waits 24 hours
(legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first).

```example
id: legal-repository-document.x.a-hand-set-active-msa-is-terminated
rules: [legal-repository-document.r.a-hand-set-active-then-terminated-counts-from-the-end-date]
case: time
states: [legal-repository-document.s.active, legal-repository-document.s.terminated]
given:
  - "Cedar MSA" has End date 30 Jun 2024, so it works out to Expired; on 17 Nov 2026 Meera set it to Active by hand
when: on 20 Nov 2026 Meera picks Terminated in its Status field
then:
  - it reads "Terminated", and its hand-set Active is cleared
  - its 7 years count from 1 Jul 2024, the day after its End date, not from 20 Nov 2026, so it is past them from 1 Jul 2031
  - read back: on 2 Jul 2031, after the retention run of 1 Jul 2031, the list no longer shows "Cedar MSA"
proof: none
```

#### legal-repository-document.r.a-clavia-documents-signed-date · A Clavia document's Signed date is DocuSign's completion date
**When** a Clavia document is added, **the system shall** set its Signed date to the day DocuSign completed its envelope, whatever the file's own text says or leaves out.

```rule
id: legal-repository-document.r.a-clavia-documents-signed-date
ears: event
uses: [legal-repository-document.f.signed-date, legal-repository-document.f.source]
cases: [empty-input, outside]
states: []
status: unknown
decision: none
questions: [q.legal-repository-document-a-clavia-documents-signed-date]
examples: [legal-repository-document.x.e-201-has-no-printed-date]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Counterparty, Type, End date, Renewal, Signed date and the custom fields are filled by OCR"
  - pm:request-2026-11-12-repository.md "signed through Intake and DocuSign."
```

The request's §2.1 table gives Signed date as read from the document or from DocuSign, but a table
row cannot be quoted (K47), so the rule waits on its question.

```example
id: legal-repository-document.x.e-201-has-no-printed-date
rules: [legal-repository-document.r.a-clavia-documents-signed-date]
case: empty-input
states: []
given:
  - envelope E-201 completes on 13 Nov 2026, and its signed PDF prints no signing date
when: the Clavia import adds it
then:
  - its Signed date reads 13 Nov 2026
proof: none
```

#### legal-repository-document.r.a-document-has-its-own-address · Each document has its own address
**The system shall** give each document's details page its own address, which can be shared and opened later by anyone who may see that document (legal-repository-document.r.access-by-source-and-share), as an Intake request's page has, a Legal user who may not see it being told so; the address of a document since deleted or erased opens to say it is deleted.

```rule
id: legal-repository-document.r.a-document-has-its-own-address
ears: ubiquitous
uses: [legal-repository-document.c.may-use]
cases: [direct-link, deleted-link]
states: []
level: edge
status: decided
decision: dec.2026-11-15.repository-share-works-like-playbook-share
questions: [q.legal-repository-document-its-own-address]
examples: [legal-repository-document.x.a-shared-document-link]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Does each Repository document have its own web address that can be shared and opened later?"
  - pm:request-2026-11-12-repository.md "Dev Team"
  - pm:answers.md "yes, as Intake's requests have one, and a deleted document's address shows it as deleted"
```

The person left this to the developers. Until it is answered, a reload of the details page, a
shared document link and what an old document link shows all wait on it.

```example
id: legal-repository-document.x.a-shared-document-link
rules: [legal-repository-document.r.a-document-has-its-own-address]
case: direct-link
states: []
given:
  - Priya copies the address of the "Alpen Bank AG MSA" details page to Ravi, a Legal Junior
when: Ravi opens it, and again after the MSA is deleted
then:
  - the first time, the MSA's details page opens
  - after the delete, the page says the document was deleted
proof: none
```

#### legal-repository-document.r.two-people-change-one-document · A save made on an out-of-date page is refused
**If** two Legal users change one document at once, **the system shall** save the first, refuse the second save with its reason, and read the document again on the second person's page, as dec.2026-10-29.a-stale-write-is-refused does elsewhere in the app.

```rule
id: legal-repository-document.r.two-people-change-one-document
ears: unwanted
uses: []
cases: [same-time, changed-while-open]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.x.two-end-dates-at-once]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Second save is refused and the page reloads the document, as elsewhere in the app"
```

```example
id: legal-repository-document.x.two-end-dates-at-once
rules: [legal-repository-document.r.two-people-change-one-document]
case: same-time
states: []
given:
  - Ravi and Priya both have the "Alpen Bank AG MSA" open
when: Ravi sets End date 31 Dec 2027, then Priya, whose page still shows the old End date, sets 30 Jun 2027
then:
  - End date is 31 Dec 2027
  - Priya's save is refused with its reason, and her page shows 31 Dec 2027
proof: none
```

#### legal-repository-document.r.the-list-loads-as-the-intake-list-does · The list loads, scrolls, keeps its address and fails as the Intake list does
**The system shall** load, scroll, re-sort, keep its filters and search in the page address, run its search, and show its loading and error states the way the Intake list does (see legal-request.r.the-intake-list-loads-in-three-reads, legal-request.x.a-shared-link-opens-the-same-list, feat.intake-list.scope.paging, screen.intake-list.column-sort and screen.intake-list.k.piece-fails), reading documents instead of requests. Grouped by Counterparty or by Type, it **shall** also answer the first groups' rows in the same read as the groups (screen.repository-list.k.speed), so a group in that first set reads itself no further than its own "more"; a group that read could not answer **shall** read itself with its own call there, and only that group **shall** show "This group could not be loaded." with Retry if its own call also fails, never the page-wide error, so one group's failure stays that group's; and once the page's own read answers again, every group it already filled this way **shall** take that new read's rows, never keeping an older read's.

```rule
id: legal-repository-document.r.the-list-loads-as-the-intake-list-does
ears: ubiquitous
feature: feat.repository-list.scope.same-as-intake
uses: []
cases: [loads-in-pieces, direct-link, piece-fails]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.x.a-shared-repository-link]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "The list behaves the same as the Intake list in the app"
  - pm:request-2026-11-12-repository.md "how it loads and scrolls, how sorting refreshes the rows, what the page address keeps, when search runs, the loading and error states, and keyboard use"
```

Intake has no row for keyboard use; the Repository's own is
legal-repository-document.r.the-keyboard-way.

```example
id: legal-repository-document.x.a-shared-repository-link
rules: [legal-repository-document.r.the-list-loads-as-the-intake-list-does]
case: direct-link
states: []
given:
  - Ravi filters Status Expired and searches "Alpen", then copies the page address to Priya, a Legal Senior
when: Priya opens the address
then:
  - her list opens with Status Expired ticked and "Alpen" in the search, at the top
proof: none
```

#### legal-repository-document.r.chips-or-within-and-and-across · Ticks in one chip mean OR; chips and search combine with AND
**When** a Legal user ticks values in the five chips (Counterparty, Type, Status, End date, Source), **the system shall** apply each tick at once, match any ticked value within one chip, match every chip and the search together, label the chip with its name, a colon, the first value and " +N" for more, and show "Clear filters", which empties all five chips. A chip opens its menu under it; the menu closes on a click outside it, on Escape, on a second click on its chip, or when another chip opens; and a menu has no search box.

```rule
id: legal-repository-document.r.chips-or-within-and-and-across
ears: event
uses: []
cases: [filter-cleared]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.x.two-types-and-one-status]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Several ticks in one chip mean OR; different chips, and the search, combine with AND."
  - pm:request-2026-11-12-repository.md "Ticking an option applies it at once; there is no Apply button."
  - pm:request-2026-11-12-repository.md "Once something is ticked the chip shows the chip name, a colon and the first value"
  - pm:request-2026-11-12-repository.md "appears once anything is ticked and empties all five chips."
  - pm:request-2026-11-12-repository.md "The menus have no search box."
  - pm:request-2026-11-12-repository.md "Clicking a chip opens its menu under it."
  - pm:request-2026-11-12-repository.md "presses **Escape**, clicks the chip again, or opens another chip."
```

This differs from Intake on purpose: Intake's Due chip takes one window at a time. The chips open
and close as Intake's do (see screen.intake-list.filter-status, screen.intake-list.filter-option-tick
and screen.intake-list.clear-filters).

```example
id: legal-repository-document.x.two-types-and-one-status
rules: [legal-repository-document.r.chips-or-within-and-and-across]
case: filter
states: []
given:
  - the Repository holds MSAs and DPAs, some Active and some Expired
when: a Legal user ticks Type Master Services Agreement and Type Data Processing Agreement, then Status Active
then:
  - the list shows every Active document whose type is Master Services Agreement or Data Processing Agreement
  - the chips read "Type: Master Services Agreement +1" and "Status: Active", and "Clear filters" shows
proof: none
```

#### legal-repository-document.r.a-chip-offers-only-values-in-use · A chip offers only values some document has, each with its count
**The system shall** list in each chip only the values that at least one added document has, with the number of documents that have each (counted by the server as Intake's are, see legal-request.r.the-intake-list-counts-what-the-server-counts), Counterparty and Type A to Z, Source A to Z by name (Clavia, Device upload, Google Drive, SharePoint), Other counted like any type, and a file still being checked in no count (legal-repository-import.r.a-file-in-process-shows-in-no-row).

```rule
id: legal-repository-document.r.a-chip-offers-only-values-in-use
ears: ubiquitous
uses: []
cases: [figures]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.x.no-terminated-option]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "each with the number of documents that have it. A value no document has is not offered."
  - pm:request-2026-11-12-repository.md "Every counterparty that appears on at least one document, A–Z, each with its count."
  - pm:request-2026-11-12-repository.md "The sources that appear on at least one document (Clavia, Device upload, Google Drive, SharePoint)"
  - pm:request-2026-11-12-repository.md "It is left out of the filter counts and of a group's ZIP download."
```

```example
id: legal-repository-document.x.no-terminated-option
rules: [legal-repository-document.r.a-chip-offers-only-values-in-use]
case: figures
states: [legal-repository-document.s.active, legal-repository-document.s.expired]
given:
  - 12 documents read Active and 3 Expired; none is Terminated; 2 files are still being checked
when: a Legal user opens the Status chip
then:
  - it offers Active 12 and Expired 3, and no Terminated
proof: none
```

#### legal-repository-document.r.the-counterparty-chip-offers-no-counterparty · The Counterparty chip offers "No counterparty", last
**Where** some added document has no counterparty, **the system shall** offer "No counterparty" in the Counterparty chip, after the names, with the number of documents that have none, and a tick on it shall match those documents as any other value matches its own; a counterparty with no letter or digit, such as "-", counts as none, in the chip and in the "No counterparty" group alike.

```rule
id: legal-repository-document.r.the-counterparty-chip-offers-no-counterparty
ears: optional
uses: []
cases: [empty-input, filter]
states: []
level: edge
status: unknown
decision: none
questions: [q.legal-repository-document-no-counterparty-in-the-chip]
examples: [legal-repository-document.x.four-with-no-counterparty]
proofs: []
sources:
  - proto:src/repository.js "none: 'No counterparty', order: (v) => v ? 0 : 1"
  - pm:request-2026-11-12-repository.md "Every counterparty that appears on at least one document, A–Z, each with its count."
  - pm:request-2026-11-12-repository.md "Documents with no counterparty, or no type found, fall into a group of their own"
```

The PM request lists the names in use and is silent on documents with none, while the grouped list
gives them a group of their own; the prototype's chip lists "No counterparty" after the names. The
rule waits on its question (Atlas LB-848).

```example
id: legal-repository-document.x.four-with-no-counterparty
rules: [legal-repository-document.r.the-counterparty-chip-offers-no-counterparty]
case: empty-input
states: []
given:
  - 3 documents name Acme Corp, 4 name no counterparty, and 1 was read with a counterparty of "-"
when: a Legal user opens the Counterparty chip and ticks No counterparty
then:
  - the chip offers Acme Corp 3, then No counterparty 5, and no "-"
  - the list shows the 5 documents with no counterparty, and the chip reads "Counterparty: No counterparty"
proof: none
```

#### legal-repository-document.r.all-n-clears-filters-only · "All N" counts what the person can see and clears only the filters
**When** a Legal user clicks "All N", **the system shall** clear every filter and keep the search, the grouping and the sort; N is the number of documents the person can see.

```rule
id: legal-repository-document.r.all-n-clears-filters-only
ears: event
uses: [legal-repository-document.c.may-use]
cases: [filter-cleared, figures]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.x.all-keeps-the-search]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "followed by the number of documents the person can see."
  - pm:request-2026-11-12-repository.md "Clicking it clears all filters. It does not clear the search, the grouping or the sort."
```

```example
id: legal-repository-document.x.all-keeps-the-search
rules: [legal-repository-document.r.all-n-clears-filters-only]
case: filter-cleared
states: []
given:
  - the list is grouped by Type, sorted by End date, searched for "NDA" and filtered to Source SharePoint
when: a Legal user clicks "All 48"
then:
  - Source SharePoint is unticked
  - the list is still grouped by Type, sorted by End date and searched for "NDA"
proof: none
```

#### legal-repository-document.r.end-date-windows-count-from-today · End date windows count from the day the list is opened
**The system shall** offer, in the End date chip, these windows, each with its count: In the next 90 days, which runs from today up to and including day 90; Later, beyond that; Already passed, before today; and No end date of its own, End date blank, then Custom range…, and shall let several windows and a custom range be ticked together, counting from the day the list is opened. Every document falls in its window by its End date alone; Renewal plays no part (dec.2026-11-18.renewal-is-only-a-custom-field).

```rule
id: legal-repository-document.r.end-date-windows-count-from-today
ears: ubiquitous
uses: [legal-repository-document.c.has-no-end-date]
cases: [figures, time]
states: []
status: decided
decision: dec.2026-11-18.renewal-is-only-a-custom-field
questions: []
examples: [legal-repository-document.x.next-90-days-and-passed]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Fixed windows, each with its count, then a custom range. Today is the day the list is opened."
  - pm:request-2026-11-12-repository.md "Several windows can be ticked together, and together with a custom range."
  - pm:request-2026-11-12-repository.md "The End date filter's first window is 'In the next 90 days'. Is 90 days right?"
  - pm:request-2026-11-12-repository.md "Yes, 90 days"
  - pm:answers.md "Renewal - only add in custom field if present"
```

The four windows' meanings are set out in the request's §6.6 table; the person confirmed the 90 days
on a card.

```example
id: legal-repository-document.x.next-90-days-and-passed
rules: [legal-repository-document.r.end-date-windows-count-from-today]
case: time
states: []
given:
  - today is 12 Nov 2026; documents end on 1 Nov 2026, 10 Feb 2027 and 1 Mar 2027
when: a Legal user ticks In the next 90 days and Already passed
then:
  - the 1 Nov 2026 and 10 Feb 2027 documents show; the 1 Mar 2027 one does not
proof: none
```

#### legal-repository-document.r.today-is-the-persons-own-date · "Today" is the date in the person's own browser
**The system shall** take "today", for the End date windows and the calendars, as the date in the person's own browser.

```rule
id: legal-repository-document.r.today-is-the-persons-own-date
ears: ubiquitous
uses: []
cases: [time]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.x.late-evening-in-new-york]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "The person's own date in their browser"
  - pm:request-2026-11-12-repository.md "Fixed windows, each with its count, then a custom range. Today is the day the list is opened."
```

```example
id: legal-repository-document.x.late-evening-in-new-york
rules: [legal-repository-document.r.today-is-the-persons-own-date]
case: time
states: []
given:
  - a Legal user in New York opens the list at 22:00 on 11 Nov, when it is already 12 Nov in London
when: they tick Already passed
then:
  - a document ending 11 Nov is not in it
proof: none
```

#### legal-repository-document.r.a-custom-range-includes-both-ends · A custom End date range includes both its days
**When** a Legal user picks a custom End date range, **the system shall** take the first click as the start and the second as the end (swapping them if the second is earlier), start over on a third click, keep Apply off until both days are picked, drop the picks on Back, replace any earlier range on Apply, and include both end days. The calendar shows Previous month and Next month arrows and the month title, starts its weeks on Monday and marks today; a line under it reads "Pick a start date", then "<start> – pick an end", then "<start> – <end>"; after Apply the chip reads "End date: <start> – <end>", the Custom range… row shows the range, and reopening it starts from that range.

```rule
id: legal-repository-document.r.a-custom-range-includes-both-ends
ears: event
uses: []
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.x.range-picked-backwards]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "First click picks the start, second click the end (if the second is earlier, they swap); a third click starts over."
  - pm:request-2026-11-12-repository.md "returns to the option list and drops the picks."
  - pm:request-2026-11-12-repository.md "is off until both days are picked."
  - pm:request-2026-11-12-repository.md "Apply adds the range as a filter (replacing an earlier range). Both end days are included."
  - pm:request-2026-11-12-repository.md "Previous month / Next month arrows and the month title; weekdays start on Monday; today is marked."
  - pm:request-2026-11-12-repository.md "A line under the calendar reads"
  - pm:request-2026-11-12-repository.md "row shows the chosen range, and reopening it starts from that range."
  - pm:request-2026-11-12-repository.md "Pick a start date"
  - pm:request-2026-11-12-repository.md "<start> – pick an end"
  - pm:request-2026-11-12-repository.md "<start> – <end>"
  - pm:request-2026-11-12-repository.md "End date: 1 Dec 2026 – 31 Jan 2027"
```

```example
id: legal-repository-document.x.range-picked-backwards
rules: [legal-repository-document.r.a-custom-range-includes-both-ends]
case: bad-input
states: []
given:
  - documents end on 1 Dec 2026 and 31 Jan 2027
when: a Legal user clicks 31 Jan 2027, then 1 Dec 2026, then Apply
then:
  - the chip reads "End date: 1 Dec 2026 – 31 Jan 2027"
  - both documents show
proof: none
```

#### legal-repository-document.r.one-level-of-grouping · The list groups by one field at most
**Where** a Legal user groups the list by Counterparty or Type, **the system shall** show one level of groups A to Z, each header followed by its documents indented under it, hide the grouped column, order rows inside a group by the current sort, hide groups with no matching document, put documents with no counterparty in a group of their own, "No counterparty" (Type is never blank, so Other is an ordinary group), and keep filters, search and sort working.

```rule
id: legal-repository-document.r.one-level-of-grouping
ears: optional
uses: []
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.x.grouped-by-type]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "One level of grouping only. Default: no grouping."
  - pm:request-2026-11-12-repository.md "each followed by its documents, indented under it."
  - pm:request-2026-11-12-repository.md "The column being grouped by is hidden"
  - pm:request-2026-11-12-repository.md "Groups are ordered A–Z. Inside a group, rows follow the current sort."
  - pm:request-2026-11-12-repository.md "Groups with no matching documents are not shown."
  - pm:request-2026-11-12-repository.md "If every group is open it collapses them all"
```

Collapse all closes every group when all are open, and Expand all opens every group when any is
closed.

```example
id: legal-repository-document.x.grouped-by-type
rules: [legal-repository-document.r.one-level-of-grouping]
case: empty-input
states: []
given:
  - documents of type MSA and DPA, one of type Other, and one with no counterparty
when: a Legal user picks Group, then Type
then:
  - groups Data Processing Agreement, Master Services Agreement and Other show, with no Type column; Other is an ordinary group
  - the button reads "Group: Type"
proof: none
```

#### legal-repository-document.r.search-matches-name-counterparty-and-type · Search matches name, counterparty and type, any case
**When** a Legal user types in "Search documents", **the system shall** match the text in a document's name, counterparty or type, treating upper and lower case the same, combine it with the filters, and keep it when "All N" or "Clear filters" is used; Escape clears it. It runs when Intake's does (see feat.intake-list.scope.search).

```rule
id: legal-repository-document.r.search-matches-name-counterparty-and-type
ears: event
uses: []
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.x.search-finds-a-counterparty]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "It matches text in the"
  - pm:request-2026-11-12-repository.md "Upper and lower case are treated the same."
  - pm:request-2026-11-12-repository.md "Search combines with the filters (AND)."
  - pm:request-2026-11-12-repository.md "clears the text."
```

```example
id: legal-repository-document.x.search-finds-a-counterparty
rules: [legal-repository-document.r.search-matches-name-counterparty-and-type]
case: search
states: []
given:
  - "Master Services Agreement" has counterparty "Alpen Bank AG"
when: a Legal user searches "alpen"
then:
  - that document shows, though its name does not hold the word
proof: none
```

#### legal-repository-document.r.several-counterparty-names-on-the-list · A document with several counterparty names shows its first and "+N", and counts under every name
**While** a document holds more than one counterparty name, **the system shall** show its first name and " +N" in the list's Counterparty cell, N being how many more it holds, with every name in full on hover; list each of its names in the Counterparty chip and count the document once under each; match it when any of its names is ticked or searched; and, grouped by Counterparty, show it under each of its names, so it appears once per name.

```rule
id: legal-repository-document.r.several-counterparty-names-on-the-list
ears: state
uses: [legal-repository-document.f.counterparty]
cases: [figures]
states: []
status: decided
decision: dec.2026-11-15.counterparty-is-free-text-on-each-document
questions: []
examples: [legal-repository-document.x.a-tri-party-msa-on-the-list]
proofs: []
sources:
  - pm:request-2026-11-15-repository-counterparty-free-text.md "Cell shows 'First name +N'. The chip, search and Group by Counterparty match every name, so the document appears in each of its groups."
  - pm:request-2026-11-15-repository-counterparty-free-text.md "Under every name (Recommended)"
```

Ours (`ours: yes`): every name in full on hover, so a person can see what "+N" hides; the card
names the cell's words only. This answers q.legal-repository-document-several-counterparty-names-filters-and-groups. "All N" still
counts each document once (legal-repository-document.r.all-n-clears-filters-only). Showing every name
on hover follows legal-repository-document.r.cut-text-shows-in-full-on-hover.

```example
id: legal-repository-document.x.a-tri-party-msa-on-the-list
rules: [legal-repository-document.r.several-counterparty-names-on-the-list]
case: figures
states: []
given:
  - "Tri-Party MSA" holds Acme Corp and Beta LLC; "Acme NDA" holds Acme Corp only
when: a Legal user opens the list, then the Counterparty chip, then groups by Counterparty
then:
  - the Counterparty cell of "Tri-Party MSA" reads "Acme Corp +1", and hovering shows Acme Corp, Beta LLC
  - the chip offers Acme Corp counting 2 and Beta LLC counting 1; All N counts the two documents as 2
  - grouped, "Tri-Party MSA" sits under Acme Corp and again under Beta LLC
  - read back: searching "beta" finds "Tri-Party MSA"
proof: none
```

#### legal-repository-document.r.several-names-sort-and-subtitle · A document with several names sorts by its first, and its subtitle names them all
**While** a document holds more than one counterparty name, **the system shall** sort it by its first name when the list is sorted by Counterparty, and show every name, joined by commas, before " · <Status>" under its title on the details page, and only "<Status>" when it holds no name.

```rule
id: legal-repository-document.r.several-names-sort-and-subtitle
ears: state
uses: [legal-repository-document.f.counterparty]
cases: []
states: []
level: edge
status: unknown
decision: none
questions: [q.legal-repository-document-several-names-sort-and-subtitle]
examples: [legal-repository-document.x.tri-party-sorts-under-a]
proofs: []
sources:
  - pm:request-2026-11-15-repository-counterparty-free-text.md "in case there are multiple counterparties, then show all of them in list"
```

```example
id: legal-repository-document.x.tri-party-sorts-under-a
rules: [legal-repository-document.r.several-names-sort-and-subtitle]
case: figures
states: []
given:
  - "Tri-Party MSA" holds Beta LLC then Acme Corp; "Orbit SOW" holds Charlie Ltd
when: a Legal user sorts the list by Counterparty, A to Z, then opens "Tri-Party MSA"
then:
  - "Tri-Party MSA" comes before "Orbit SOW", sorted by Beta LLC
  - the subtitle reads "Beta LLC, Acme Corp · Active"
proof: none
```

```question
id: q.legal-repository-document-several-names-sort-and-subtitle
blocks: [legal-repository-document.r.several-names-sort-and-subtitle]
ask: A document can hold several counterparty names. When the list is sorted by Counterparty, which name does it sort by, and what does the details page's subtitle "<Counterparty> · <Status>" show?
options: [sort by its first name, and the subtitle shows every name joined by commas | sort by its first name, and the subtitle shows the first name and +N, as the list cell does | sort by the name that comes first A to Z, and the subtitle shows every name]
recommended: sort by its first name, and the subtitle shows every name joined by commas
default_if_no_answer: sort by its first name, and the subtitle shows every name joined by commas
door: two-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.legal-repository-document-how-a-legal-admin-sets-an-owner
blocks: [legal-repository-document.r.no-owner-without-a-legal-assignee]
ask: A Clavia document can land with no owner (legal-repository-document.r.no-owner-without-a-legal-assignee), and then only Legal Admins are its Editors "until a Legal Admin sets an owner". Where does a Legal Admin set one, and who may be picked?
options: [in the Share dialog, a Make owner item in a Viewer's menu, offering Legal team members only | an Owner field on the details page, editable by Legal Admins | no way in this version; the document stays with Legal Admins as its Editors]
recommended: in the Share dialog, a Make owner item in a Viewer's menu, offering Legal team members only
default_if_no_answer: no way in this version; the document stays with Legal Admins as its Editors
door: two-way
level: edge
who: [product]
status: answered
answer: no way in this version; the document stays with Legal Admins as its Editors — pm:request-2026-11-18-repository-upload-together-and-notice.md "Not needed"
```

#### legal-repository-document.r.every-heading-sorts-and-blanks-go-last · Every heading sorts, newest first by default, blanks last
**The system shall** sort the list by any column heading, ascending then descending on later clicks, with an arrow for the direction; it shall never turn sorting off, shall start newest first by Created on, and shall keep empty values at the bottom in both directions.

```rule
id: legal-repository-document.r.every-heading-sorts-and-blanks-go-last
ears: ubiquitous
uses: [legal-repository-document.f.created-on]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.x.end-date-sorted-down]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Every column heading sorts."
  - pm:request-2026-11-12-repository.md "A sort cannot be switched off, only moved to another column."
  - pm:request-2026-11-12-repository.md "Default order: newest first by Created on"
  - pm:request-2026-11-12-repository.md "Empty values stay at the bottom both ways."
```

```example
id: legal-repository-document.x.end-date-sorted-down
rules: [legal-repository-document.r.every-heading-sorts-and-blanks-go-last]
case: empty-input
states: []
given:
  - documents end 1 Jan 2027, 1 Jan 2028, and one has no End date
when: a Legal user clicks End date twice
then:
  - the order is 1 Jan 2028, 1 Jan 2027, then the one with "—"
proof: none
```

#### legal-repository-document.r.nothing-matches-says-why · An empty result says whether filters or search caused it
**If** filters leave no document, **the system shall** show "No documents match these filters" with a Clear filters button; **if** a search finds nothing, it shall show "Nothing matches" with the text and a hint to clear the search.

```rule
id: legal-repository-document.r.nothing-matches-says-why
ears: unwanted
uses: []
cases: [empty-input, filter-cleared]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.x.no-sharepoint-terminated]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "No documents match these filters"
  - pm:request-2026-11-12-repository.md "Try another word, or clear the search."
```

```example
id: legal-repository-document.x.no-sharepoint-terminated
rules: [legal-repository-document.r.nothing-matches-says-why]
case: empty-input
states: []
given:
  - no SharePoint document is Terminated
when: a Legal user ticks Source SharePoint and Status Terminated
then:
  - the list shows "No documents match these filters" and a Clear filters button
proof: none
```

#### legal-repository-document.r.the-details-page-opens-in-place · The details page replaces the list, and closing it gives the list back as it was
**When** a Legal user opens a document (a row click, Enter on a row, or View details), **the system shall** show its details page in place of the list with the navigation kept, and on "← Repository", × or Escape shall bring the list back with its filters, search, grouping and sort as they were, and scrolled to the place it was left in, with the rows it had already read drawn again; Escape shall first close any open menu, editor, calendar or dialog.

```rule
id: legal-repository-document.r.the-details-page-opens-in-place
feature: feat.repository-details.scope.layout
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.x.escape-twice]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "It replaces the list in the main area; the navigation stays."
  - pm:request-2026-11-12-repository.md "The list comes back exactly as it was (filters, search, grouping, sort)."
  - pm:request-2026-11-12-repository.md "Escape closes that first; the next Escape goes back to the list."
```

```example
id: legal-repository-document.x.escape-twice
rules: [legal-repository-document.r.the-details-page-opens-in-place]
case: keyboard
states: []
given:
  - a Legal user opened a document from a list grouped by Counterparty, and has the Renewal dropdown open
when: they press Escape, then Escape again
then:
  - the first Escape closes the dropdown and changes nothing
  - the second shows the list, still grouped by Counterparty
proof: none
```

#### legal-repository-document.r.the-divider-keeps-25-to-75-percent · The divider moves between 25% and 75%
**The system shall** let the divider between the two panes be dragged, or moved with ← and →, Home and End, keeping the details pane between 25% and 75% of the width, reset the split on a double-click, and show no tooltip.

```rule
id: legal-repository-document.r.the-divider-keeps-25-to-75-percent
feature: feat.repository-details.scope.layout
ears: ubiquitous
uses: []
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.x.dragged-past-the-limit]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "the details pane stays between 25% and 75% of the width"
  - pm:request-2026-11-12-repository.md "resets the split"
  - pm:request-2026-11-12-repository.md "Home and End go to the limits. It has no tooltip."
```

Not stored: the split lives on the screen only and is not kept between visits. This is ours, not
the person's words (ours: yes); the request says nothing of keeping it.

```example
id: legal-repository-document.x.dragged-past-the-limit
rules: [legal-repository-document.r.the-divider-keeps-25-to-75-percent]
case: bad-input
states: []
given:
  - a document's details page is open
when: a Legal user drags the divider to 90% of the width, then double-clicks it
then:
  - the details pane stops at 75%
  - the double-click puts the split back to where it started
proof: none
```

#### legal-repository-document.r.nine-document-fields-in-order · The details page shows seven Document Fields, in a fixed order
**The system shall** show, under "Document Fields", always these seven, in this order: Counterparty, Type, Status, End date, Signed date, Last updated, Source, with an eighth, Request, directly above Source on a Clavia document (legal-repository-document.r.a-clavia-document-shows-its-request), one line each with the label on the left, except that Counterparty shows each of the document's names on its own line, each with its own ×, and, with no name, the greyed "Set"; under the title it shall show "<Counterparty> · <Status>", and a terminated document's Status shall read only "Terminated", with no date; the termination date stays stored.

```rule
id: legal-repository-document.r.nine-document-fields-in-order
ears: ubiquitous
uses: []
cases: [empty-input]
states: [legal-repository-document.s.terminated]
status: decided
decision: dec.2026-11-17.one-counterparty-name-by-hand
questions: []
examples: [legal-repository-document.x.a-terminated-subtitle]
proofs: []
sources:
  - pm:answers.md "Dont want the date after Terminated"
  - pm:request-2026-11-12-repository.md "Document Fields — always these nine, in this order"
  - pm:request-2026-11-12-repository.md "<Counterparty> · <Status>"
  - pm:request-2026-11-12-repository.md "Each field is one line: label on the left, value on the right."
  - pm:request-2026-11-15-repository-counterparty-free-text.md "Each name is an editable text field with a remove ×, plus an 'Add counterparty' link."
  - pm:answers.md "no Add counterparty at all: a Legal user keeps one counterparty name by hand on a document"
  - pm:answers.md "Renewal - only add in custom field if present"
```

Since 2026-11-17 there is no "Add counterparty" (dec.2026-11-17.one-counterparty-name-by-hand).
Renewal and Last renewal left the list with Atlas LB-894: Renewal is only a custom field now
(dec.2026-11-18.renewal-is-only-a-custom-field).
Counterparty, Type, Status and End date are edited by the four set actions (Counterparty's
names one at a time, as custom text is, see legal-repository-document.set-counterparty); Signed date,
Last updated and Source are read-only (the request's §11.4 table).

```example
id: legal-repository-document.x.a-terminated-subtitle
rules: [legal-repository-document.r.nine-document-fields-in-order]
case: state
states: [legal-repository-document.s.terminated]
given:
  - the "Birch Labs NDA" was terminated on 2 Nov 2026
when: a Legal user opens it
then:
  - the subtitle reads "Birch Labs · Terminated"
  - Status reads "Terminated", third of seven fields
proof: none
```


#### legal-repository-document.r.a-clavia-document-shows-its-request · A Clavia document shows its request above Source, as a link
**While** a document's Source is Clavia, **the system shall** show a Request field in Document Fields, directly above Source, reading the request's number, such as RQ-1042, as a link that opens the request in Intake in a new browser tab, to anyone who can open the document.

```rule
id: legal-repository-document.r.a-clavia-document-shows-its-request
ears: state
uses: [legal-repository-document.f.request, legal-repository-document.f.source, legal-request.f.number]
cases: [how-records-open]
states: []
status: decided
decision: dec.2026-11-19.a-clavia-document-links-its-request-and-keeps-its-certificate
questions: []
examples: [legal-repository-document.x.birch-labs-shows-its-request]
proofs: []
sources:
  - pm:request-2026-11-19-repository-clavia-request-and-certificate.md "show a Request field in Document Fields, directly above Source, reading the request's number (e.g. RQ-1042) as a link that opens the request in Intake."
  - pm:request-2026-11-19-repository-clavia-request-and-certificate.md "New tab"
```

Ours (`ours: yes`): a Viewer sees the field as an Editor does; nobody edits it. Request is no list
column, filter or search term.

```example
id: legal-repository-document.x.birch-labs-shows-its-request
rules: [legal-repository-document.r.a-clavia-document-shows-its-request, legal-repository-document.r.the-read-says-what-the-request-is]
case: how-records-open
states: []
given:
  - "Birch Labs DPA" landed from RQ-1042's envelope; Ana, its owner, opens it
when: she reads Document Fields and presses RQ-1042
then:
  - Request reads RQ-1042, on the line above Source, which reads Clavia
  - RQ-1042 opens in Intake in a new tab, and the document stays open
proof: none
```


#### legal-repository-document.r.no-access-to-the-request-shows-a-message · A person who cannot open the request is told so and stays on the document
**When** a person who cannot open a Clavia document's request presses its Request link, **the system shall** stay on the document page, show "You don't have access to <request number>.", and open nothing.

```rule
id: legal-repository-document.r.no-access-to-the-request-shows-a-message
ears: event
uses: [legal-repository-document.f.request]
cases: [how-records-open]
states: []
status: decided
decision: dec.2026-11-23.a-level-narrows-which-requests-a-person-reads
questions: [q.legal-repository-document-may-a-junior-read-every-request]
examples: [legal-repository-document.x.ravi-cannot-open-rq-1042]
proofs: []
sources:
  - pm:answers.md "a legal senior sees the requests they are on and their reportees' requests, a legal junior only their own; the legal side no longer reads every request"
  - pm:request-2026-11-19-repository-clavia-request-and-certificate.md "stay on the document page"
  - pm:request-2026-11-19-repository-clavia-request-and-certificate.md "and open nothing."
```

Who may open a request is Intake's to decide, at the server (legal-request.r.a-read-asks-who-is-reading);
this rule only says what the Repository shows when the answer is no. The answer can be no for a
Legal user (legal-request.r.who-may-read-a-request): a Viewer or an Editor of the document who did
not raise the request, is not its assignee, is not on its Deal Team and was not shared it is refused. A Legal
Admin never is. The page knows before the
press, from the document's read (legal-repository-document.r.the-read-says-what-the-request-is).

```example
id: legal-repository-document.x.ravi-cannot-open-rq-1042
rules: [legal-repository-document.r.no-access-to-the-request-shows-a-message, legal-repository-document.r.the-read-says-what-the-request-is]
case: how-records-open
states: []
given:
  - Ravi is a Legal Junior and a Viewer of "Birch Labs DPA", which came from RQ-1042
  - RQ-1042 was raised by Priya in sales and is assigned to Sam; Ravi did not raise it, is not on its Deal Team, and nobody shared it with him, so he may not open it (legal-request.r.who-may-read-a-request)
when: he presses RQ-1042 in Document Fields
then:
  - "You don't have access to RQ-1042." shows, no tab opens, and the document page stays
proof: none
```


#### legal-repository-document.r.an-older-clavia-document-has-no-request · A Clavia document that landed before 19 Nov shows — for Request
**While** a Clavia document landed before its request was stored, on 2026-11-19, **the system shall** show "—" in the Request field.

```rule
id: legal-repository-document.r.an-older-clavia-document-has-no-request
ears: state
uses: [legal-repository-document.f.request]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-11-19.a-clavia-document-links-its-request-and-keeps-its-certificate
questions: []
examples: [legal-repository-document.x.an-older-clavia-document]
proofs: []
sources:
  - pm:request-2026-11-19-repository-clavia-request-and-certificate.md "landed before its request was stored"
  - pm:request-2026-11-19-repository-clavia-request-and-certificate.md "Not filled for documents that landed before this change: no backfill."
```

```example
id: legal-repository-document.x.an-older-clavia-document
rules: [legal-repository-document.r.an-older-clavia-document-has-no-request]
case: empty-input
states: []
given:
  - "Kestrel MSA" landed from an envelope on 14 Nov 2026, before requests were stored
when: Ana opens it
then:
  - Request reads "—", with no link; Source reads Clavia
proof: none
```


#### legal-repository-document.r.the-read-says-what-the-request-is · A document's read says its request's number, whether it still exists and whether the reader may open it
**When** a person opens a Clavia document, **the system shall** return with the document its request's number, whether the request still exists (a deleted request takes its Repository documents with it, legal-request.delete.r.also-deletes-the-repository-copy), whether that person may open it, and whether the document has a certificate, so the page draws the Request field and the Download button without asking again.

```rule
id: legal-repository-document.r.the-read-says-what-the-request-is
ears: event
uses: [legal-repository-document.f.request, legal-repository-document.f.certificate, legal-request.f.number]
cases: []
states: []
status: decided
decision: dec.2026-11-19.a-clavia-document-links-its-request-and-keeps-its-certificate
questions: []
examples: [legal-repository-document.x.birch-labs-shows-its-request, legal-repository-document.x.ravi-cannot-open-rq-1042]
proofs: []
sources:
  - pm:request-2026-11-19-repository-clavia-request-and-certificate.md "returns the request's number, whether it still exists, and whether the reader can open it."
  - pm:request-2026-11-19-repository-clavia-request-and-certificate.md "Get returns the request number, whether it exists, whether the reader can open it, and whether the document has a certificate."
```

#### legal-repository-document.r.a-field-dropdown-saves-at-once · A Document Field dropdown saves the moment a new value is picked
**When** a Legal user picks a different value in a Document Field's dropdown or calendar, **the system shall** close it, save at once and show "<Field> set to <value> by <person>.", except the Status field, whose message names no person ("Status set to <value>.", legal-repository-document.set-terminated.t.set-by-hand); picking the current value, Escape or a click outside shall close it with no change.

```rule
id: legal-repository-document.r.a-field-dropdown-saves-at-once
ears: event
uses: []
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.x.type-picked-again]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Picking another value closes the list, saves at once and shows"
  - pm:request-2026-11-12-repository.md "Picking the current value just closes it. Escape or a click outside closes it without a change."
  - pm:answers.md "Q6: Drop the name."
  - pm:answers.md "to match the other messages on this page"
```

```example
id: legal-repository-document.x.type-picked-again
rules: [legal-repository-document.r.a-field-dropdown-saves-at-once]
case: empty-input
states: []
given:
  - a document's Type is Master Services Agreement
when: a Legal user opens Type, picks Master Services Agreement, then opens it again and picks Data Processing Agreement
then:
  - the first pick saves nothing and shows no message
  - the second saves Data Processing Agreement and shows "Type set to Data Processing Agreement by Ravi Menon."
proof: none
```

#### legal-repository-document.r.the-viewer-shows-the-signed-file-as-it-is · The right pane shows the signed file exactly, read-only
**The system shall** show, in the right pane, the stored signed file exactly as it is (every page, font, size, alignment, signature and stamp; scans as their images), read-only and scrolling down.

```rule
id: legal-repository-document.r.the-viewer-shows-the-signed-file-as-it-is
ears: ubiquitous
uses: [legal-repository-document.f.file]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.x.a-scanned-pdf]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "every page, font, size, alignment, signature and stamp as in the original. Scanned files show as the scanned images."
  - pm:request-2026-11-12-repository.md "nothing in it can be edited."
```

```example
id: legal-repository-document.x.a-scanned-pdf
rules: [legal-repository-document.r.the-viewer-shows-the-signed-file-as-it-is]
case: state
states: []
given:
  - "Kestrel lease.pdf" is a 14-page scan with a wet-ink signature on page 14
when: a Legal user opens it and scrolls to the end
then:
  - page 14 shows the scanned signature as the image it is
  - nothing in the pane can be typed into
proof: none
```

#### legal-repository-document.r.the-switcher-opens-another-document-in-place · The switcher opens another document in place
**When** a Legal user picks a document in the switcher (opened from the document's name), **the system shall** open that document's details page in place; the switcher lists documents by name with "<Counterparty> · <Type>", narrows as its search is typed, and says "No documents match." when nothing does.

```rule
id: legal-repository-document.r.the-switcher-opens-another-document-in-place
feature: feat.repository-details.scope.switcher
ears: event
uses: []
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.x.switch-to-the-dpa]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "the search narrows it."
  - pm:request-2026-11-12-repository.md "Picking one opens that document's details page in place."
```

```example
id: legal-repository-document.x.switch-to-the-dpa
rules: [legal-repository-document.r.the-switcher-opens-another-document-in-place]
case: state
states: []
given:
  - a Legal user has the "Alpen Bank AG MSA" open
when: they open the switcher, type "dpa" and pick "Alpen Bank AG DPA"
then:
  - the DPA's details page shows in place, its fields on the left and its file on the right
proof: none
```

#### legal-repository-document.r.what-the-switcher-lists · The switcher lists added documents, 25 at a time
**The system shall** list in the switcher only added documents, never In process ones, the open document among them with a tick at the end of its row, read 25 at a time as it scrolls, with its search run on the server.

```rule
id: legal-repository-document.r.what-the-switcher-lists
feature: feat.repository-details.scope.switcher
ears: ubiquitous
uses: []
cases: [read-cap]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-repository-document-switcher-keeps-the-open-document]
examples: [legal-repository-document.x.switcher-past-25, legal-repository-document.x.the-open-document-is-ticked]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "No, only added documents"
  - pm:request-2026-11-12-repository.md "25 at a time as it scrolls, search on the server"
  - pm:answers.md "Option A, just a tick mark at the end of selected document would suffice."
```

```example
id: legal-repository-document.x.switcher-past-25
rules: [legal-repository-document.r.what-the-switcher-lists]
case: read-cap
states: []
given:
  - the Repository holds 300 documents and 2 files In process
when: a Legal user opens the switcher and scrolls to the end
then:
  - it reads more as they scroll, until all 300 are listed
  - the 2 In process files are not listed
proof: none
```

```example
id: legal-repository-document.x.the-open-document-is-ticked
rules: [legal-repository-document.r.what-the-switcher-lists]
case: read-cap
states: []
given:
  - a Legal user has "Alpen Bank AG DPA" open, and the Repository holds 3 added documents
when: they open the switcher
then:
  - all 3 documents are listed, "Alpen Bank AG DPA" among them
  - only the "Alpen Bank AG DPA" row ends in a tick
proof: none
```

#### legal-repository-document.r.the-counterparty-dropdown-is-a-to-z · The Counterparty dropdown lists names A to Z
**The system shall** list the stored names in the Counterparty dropdown A to Z, as the Counterparty chip does.

```rule
id: legal-repository-document.r.the-counterparty-dropdown-is-a-to-z
ears: ubiquitous
uses: [legal-counterparty-name.f.name]
cases: [figures]
states: []
level: edge
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: []
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Every counterparty that appears on at least one document, A–Z, each with its count."
  - pm:request-2026-11-12-repository.md "The Counterparty dropdown lists the stored names A to Z, as the Counterparty chip does:"
  - pm:request-2026-11-12-repository.md "This is correct"
```


#### legal-repository-document.r.cut-text-shows-in-full-on-hover · Text cut to fit shows in full on hover
**The system shall** cut a list cell's text that does not fit with "…", and show the full text when the pointer rests on it.

```rule
id: legal-repository-document.r.cut-text-shows-in-full-on-hover
ears: ubiquitous
uses: []
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.x.a-long-name]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Text that does not fit is cut with"
  - pm:request-2026-11-12-repository.md "and the full text shows on hover."
```

```example
id: legal-repository-document.x.a-long-name
rules: [legal-repository-document.r.cut-text-shows-in-full-on-hover]
case: bad-input
states: []
given:
  - a document is named "Master Services Agreement between Alpen Bank AG and the Company, as amended in 2024"
when: a Legal user rests the pointer on its Name cell
then:
  - the cell shows the start of the name, ending in "…"
  - the full name shows beside the pointer
proof: none
```

#### legal-repository-document.r.a-group-header-says-its-name-and-count · A group header shows and says its name and count
**The system shall** show on each group header a chevron, a picture for the kind of group (a building when grouped by Counterparty, layers when grouped by Type), the group's name in a heavier (semibold) weight, the number of documents in it and a ⋯ button, and give screen readers the group's name and its count of documents in words. While its documents scroll, a group header stays pinned just under the column titles until the next group's header replaces it, and it has no hover fill; only document rows fill on hover.

```rule
id: legal-repository-document.r.a-group-header-says-its-name-and-count
ears: ubiquitous
uses: []
cases: [figures]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-repository-document-group-header-look, q.legal-repository-document-group-header-pinned]
examples: [legal-repository-document.x.a-screen-reader-on-a-group, legal-repository-document.x.a-counterparty-group-shows-a-building, legal-repository-document.x.a-group-header-stays-pinned]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Shows a chevron, the group name, the number of documents in it, and a ⋯ button on the right."
  - pm:request-2026-11-12-repository.md "Screen readers hear the name and count, for example"
  - pm:answers.md "a building before each counterparty group and layers before each type group"
  - pm:answers.md "the group name in a heavier (semibold) weight"
  - pm:answers.md "group headers stay pinned under the column titles while scrolling, and have no hover fill, as in the design"
```

The picture and the weight are only how the header looks; they change nothing that is read,
stored or heard (q.legal-repository-document-group-header-look, Atlas LB-853). The same holds
for the pinned header and its lack of a hover fill (q.legal-repository-document-group-header-pinned,
Atlas LB-909).

```example
id: legal-repository-document.x.a-group-header-stays-pinned
rules: [legal-repository-document.r.a-group-header-says-its-name-and-count]
case: figures
states: []
given:
  - the list is grouped by Type, Master Services Agreement holds 10 documents, and Mutual Non-Disclosure Agreement comes after it
when: a Legal user scrolls down inside Master Services Agreement, then on into Mutual Non-Disclosure Agreement, and points at a group header
then:
  - the Master Services Agreement header stays just under the column titles while its documents scroll under it
  - the Mutual Non-Disclosure Agreement header takes its place once it reaches the column titles
  - the header under the pointer shows no fill; a document row under the pointer does
proof: none
```

```example
id: legal-repository-document.x.a-counterparty-group-shows-a-building
rules: [legal-repository-document.r.a-group-header-says-its-name-and-count]
case: figures
states: []
given:
  - the list is grouped by Counterparty, and Birch Labs has one document
when: a Legal user looks at the Birch Labs header
then:
  - a building shows after the chevron and before the name, and the name is semibold
  - grouped by Type instead, each header shows layers in that place
proof: none
```

```example
id: legal-repository-document.x.a-screen-reader-on-a-group
rules: [legal-repository-document.r.a-group-header-says-its-name-and-count]
case: figures
states: []
given:
  - the list is grouped by Counterparty, and Birch Labs has one document
when: a screen reader user moves focus to the Birch Labs header
then:
  - they hear "Birch Labs, 1 document"
proof: none
```

#### legal-repository-document.r.the-group-button-shows-it-is-on · The Group button and Collapse all show their state by their look
**The system shall** show the Group button with a small stack picture before its word, two rounded boxes of one size, one over the other, as a filled light button while the list is grouped; show the Group menu as a plain list of Counterparty and Type with the current choice marked and its × beside it, and no check boxes; and show the Collapse all button as two V marks pointing in to the middle, or Expand all as two V marks pointing out, with no filled square until the pointer is on it, its name shown in the app's own tooltip a moment after the pointer rests on it, never the browser's slow plain title.

```rule
id: legal-repository-document.r.the-group-button-shows-it-is-on
ears: ubiquitous
uses: []
cases: [figures]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-repository-document-group-button-look, q.legal-repository-document-collapse-all-icon]
examples: [legal-repository-document.x.the-group-button-while-grouped]
proofs: []
sources:
  - pm:answers.md "a small stack picture before the word Group and a filled light button while grouped"
  - pm:answers.md "the Group menu is a plain list with the current choice marked and its ×"
  - pm:answers.md "Collapse all is two V marks pointing in to the middle"
  - pm:answers.md "Expand all is two V marks pointing out"
  - pm:answers.md "two rounded boxes of one size, one over the other, before the word Group"
  - pm:answers.md "name themselves in the app's own tooltip, the dark bubble the other icon buttons use"
```

Only the look; what Group, ×, Collapse all and Expand all do is in
legal-repository-document.r.one-level-of-grouping (Atlas LB-851, LB-852). The stack picture is
not the three-layer pile a type group's header shows; QA sent that back on LB-851.

```example
id: legal-repository-document.x.the-group-button-while-grouped
rules: [legal-repository-document.r.the-group-button-shows-it-is-on]
case: figures
states: []
given:
  - the list is grouped by Counterparty and every group is open
when: a Legal user looks at the toolbar and opens the Group menu
then:
  - the button shows the stack picture, two rounded boxes one over the other, and "Group: Counterparty" on a filled light background
  - beside it, Collapse all shows two V marks pointing in, with no square behind them until the pointer is on it
  - resting the pointer on Collapse all shows "Collapse all" in the app's dark tooltip bubble above it within a moment, with no browser title
  - the menu lists Counterparty, marked, with its ×, and Type, with no check boxes
proof: none
```

#### legal-repository-document.r.status-and-source-show-their-icon · Status and Source show an icon beside their word
**The system shall** show each Status value and each Source value with its icon, in the chips' menus, in the list's cells and on the details page, and show a document icon before each document's name. The Status icons are the Repository's own: Active a filled green circle with a white check, Expired a grey circle with a dash, Terminated a filled red circle with an ✕. The Intake list keeps its own marks.

```rule
id: legal-repository-document.r.status-and-source-show-their-icon
ears: ubiquitous
uses: [legal-repository-document.f.status, legal-repository-document.f.source]
cases: [figures]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-repository-document-status-marks-follow-the-design]
examples: [legal-repository-document.x.the-source-chip-icons, legal-repository-document.x.the-status-marks]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "The statuses that appear on at least one document (Active, Expired, Terminated), each with its icon and count."
  - pm:request-2026-11-12-repository.md "The sources that appear on at least one document (Clavia, Device upload, Google Drive, SharePoint), each with its icon and count."
  - pm:answers.md "Yes, recommended option"
  - pm:answers.md "Active is a filled green circle with a white check, Expired is a grey circle with a dash, Terminated is a filled red circle with an ✕"
```

The cells' icons (status, source, and the document icon before the name) are in the request's §7.3
table, which cannot be quoted (K47); the two lines above give the same icons in the chips.

```example
id: legal-repository-document.x.the-source-chip-icons
rules: [legal-repository-document.r.status-and-source-show-their-icon]
case: figures
states: []
given:
  - documents came from Clavia and from SharePoint
when: a Legal user opens the Source chip
then:
  - Clavia and SharePoint each show their icon and their count
  - in the list, each row's Source cell shows the same icon before its name
proof: none
```

```example
id: legal-repository-document.x.the-status-marks
rules: [legal-repository-document.r.status-and-source-show-their-icon]
case: figures
states: []
given:
  - the Repository holds an Active, an Expired and a Terminated document
when: a Legal user looks at the list's Status cells and opens the Status chip
then:
  - Active shows a filled green circle with a white check
  - Expired shows a grey circle with a dash
  - Terminated shows a filled red circle with an ✕
  - the Intake list's Status marks are unchanged
proof: none
```

#### legal-repository-document.r.the-keyboard-way · The list and the details page work from the keyboard
**The system shall** let a person open a focused row with Enter; toggle a focused group header with Enter or Space, close it with ← and open it with →; close a chip menu with Escape; clear the search with Escape; move the divider with ←, →, Home and End; and, on the details page, close the open menu, editor, calendar or dialog with Escape before Escape goes back to the list.

```rule
id: legal-repository-document.r.the-keyboard-way
ears: ubiquitous
uses: []
cases: [keyboard]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.x.a-group-from-the-keyboard]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Enter on a focused row does the same."
  - pm:request-2026-11-12-repository.md "On the keyboard: Enter or Space toggles, ← collapses, → opens."
  - pm:request-2026-11-12-repository.md "presses **Escape**, clicks the chip again, or opens another chip."
  - pm:request-2026-11-12-repository.md "clears the text."
  - pm:request-2026-11-12-repository.md "With the keyboard: ← / → move it, Home and End go to the limits."
```

Intake's list has no keyboard row (screen.intake-list has no keyboard case), so this rule is the
Repository's own and cites no Intake id. The request gives no keys for the Upload menu, the Document
Field dropdowns, the calendars, the switcher or the delete dialog; those are
legal-repository-document.r.the-keys-the-request-does-not-give.

```example
id: legal-repository-document.x.a-group-from-the-keyboard
rules: [legal-repository-document.r.the-keyboard-way]
case: keyboard
states: []
given:
  - the list is grouped by Counterparty, and focus is on the "Birch Labs" header, which is open
when: the person presses ←, then →, then moves to its first row and presses Enter
then:
  - ← closes the group and → opens it again
  - Enter opens that document's details page
proof: none
```

#### legal-repository-document.r.the-keys-the-request-does-not-give · Menus, dropdowns, calendars, the switcher and the delete dialog use standard keys
**The system shall** let a person use the Upload menu, the Document Field dropdowns, the calendars, the switcher and the delete dialog from the keyboard with the Intake list's keys where it has them, and otherwise: the arrow keys move between items (days, in a calendar), Enter picks the focused one, Escape closes without a change, and focus goes back to the control that opened it, as on Intake. The person answered the keyboard card "Standard keys".

```rule
id: legal-repository-document.r.the-keys-the-request-does-not-give
ears: ubiquitous
uses: []
cases: [keyboard]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.x.type-from-the-keyboard]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "how it loads and scrolls, how sorting refreshes the rows, what the page address keeps, when search runs, the loading and error states, and keyboard use"
  - pm:request-2026-11-12-repository.md "Using the keyboard: when someone opens a menu or calendar with the keyboard, how do they move and choose?"
  - pm:request-2026-11-12-repository.md "Standard keys"
```

```example
id: legal-repository-document.x.type-from-the-keyboard
rules: [legal-repository-document.r.the-keys-the-request-does-not-give]
case: keyboard
states: []
given:
  - a document's Type reads Mutual Non-Disclosure Agreement, and focus is on the Type button of its details page
when: the person presses Enter, then the down arrow twice, then Enter
then:
  - Enter opens the dropdown with Mutual Non-Disclosure Agreement ticked; the arrows move to One-way Non-Disclosure Agreement, then Master Services Agreement
  - Enter picks Master Services Agreement, the dropdown closes, Type is saved as Master Services Agreement, and focus is back on the Type button
proof: none
```

#### legal-repository-document.r.where-the-repository-sits · The Repository is a rail item at /repository, and old Vault links open it
**The system shall** show Repository as a top-level rail item after Intake, where Vault was, to people on the Legal side only (any level), at `/repository`; `/vault` and `/vault/:id` shall open the Repository list; and the Repository shall offer no Ask Clavia, as the Vault did.

```rule
id: legal-repository-document.r.where-the-repository-sits
ears: ubiquitous
uses: [legal-repository-document.c.may-use]
cases: [direct-link]
states: []
level: edge
status: decided
decision: dec.2026-11-19.side-and-level-roles-given-by-six-teams
questions: []
examples: [legal-repository-document.x.an-old-vault-bookmark]
proofs: []
sources:
  - pm:request-2026-11-19-side-and-level-access.md "I can have a person with legal, I can have a non-legal role, I can have an admin role"
  - pm:request-2026-11-12-repository.md "/repository; /vault and /vault/:id open the Repository list; the item sits after Intake, where Vault was"
  - pm:request-2026-11-12-repository.md "It goes with the Vault"
  - pm:request-2026-11-12-repository.md "is added to the navigation as a new top-level item. Choosing it opens the list page."
  - pm:request-2026-11-12-repository.md "Replace Vault with Repository"
  - pm:request-2026-11-12-repository.md "Yes, add it now"
```

Where the item sits is dec.2026-11-12.repository-is-in-the-menu-now; who sees it is the Legal side, read
from the side role (dec.2026-11-19.side-and-level-roles-given-by-six-teams).

```example
id: legal-repository-document.x.an-old-vault-bookmark
rules: [legal-repository-document.r.where-the-repository-sits]
case: direct-link
states: []
given:
  - Ravi, a Legal Junior, bookmarked a vault page before the Repository came
when: he opens the bookmark
then:
  - the Repository list opens
proof: none
```

## 10. Actions
| verb | action | source |
|---|---|---|
| create | legal-repository-document.add | pm:request-2026-11-12-repository.md "Each file goes through the checks in 10.4. Only files that pass are added." |
| update | legal-repository-document.set-counterparty | pm:request-2026-11-12-repository.md "Also if user edits and writes a new name then add that in the list" |
| update | legal-repository-document.set-type | pm:request-2026-11-12-repository.md "Picking another value closes the list, saves at once and shows" |
| update | legal-repository-document.set-terminated | pm:request-2026-11-12-repository.md "Any Legal role can set this" |
| update | legal-repository-document.set-end-date | pm:request-2026-11-12-repository.md "Picking a day saves at once and shows" |
| delete | legal-repository-document.delete | pm:request-2026-11-12-repository.md "It is removed from the repository for everyone." |
| delete | legal-repository-document.erase-after-retention | pm:request-2026-11-12-repository.md "Yes, plus a retention erase" |
| archive | n/a: a document has no archive; its row menu holds View details, Share, Download and Delete only | pm:request-2026-11-12-repository.md "asks for confirmation first (12.2)." |
| restore | n/a: Undo keeps the document by never sending the delete; once the message is off screen the document is gone for good (dec.2026-11-12.a-deleted-document-is-gone-for-good) | pm:request-2026-11-12-repository.md "Is a deleted document gone for good once the Undo message disappears?" · pm:request-2026-11-12-repository.md "Yes" |
| move | n/a: the Repository is one list with no folders, so there is nowhere to move a document | pm:request-2026-11-12-repository.md "every signed document, with filters, one level of grouping, sorting, search and upload." |
| copy | n/a: nothing copies a document; a second copy of the same file arrives as a numbered duplicate through legal-repository-document.add | pm:request-2026-11-12-repository.md "A duplicate is" |
| merge | n/a: documents are never merged; each counterparty and each document stands alone | pm:request-2026-11-12-repository.md "Each counterparty stands alone: filtering, grouping and the details-page dropdown all use the legal entity." |
| download | legal-repository-document.download | pm:request-2026-11-12-repository.md "Download** — downloads the file (12.1)." |
| update | legal-repository-document.share | pm:request-2026-11-14-repository-hitansh-answers.md "add a Share option in the three-dot menu of each row in the Repository list." |
| download a group | legal-repository-document.download-group | pm:request-2026-11-12-repository.md "downloads every document in that group as one .zip file (12.1)." |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-repository-document.history.none | legal-repository-document.add, legal-repository-document.set-counterparty, legal-repository-document.set-type, legal-repository-document.set-terminated, legal-repository-document.set-end-date, legal-repository-document.delete, legal-repository-document.erase-after-retention | none: no write leaves a history, audit, log or activity row. Last updated is the only trace, and change history is planned for later (feat.repository-details.scope.change-history). The retention erase leaves nothing either: once it runs, nothing shows the document ever existed (dec.2026-11-12.an-erase-leaves-no-trace); the person noted it may be solved later (feat.repository-download-and-delete.scope.erase-trace) | n/a: no history row is written, so no field is copied into one | n/a: no history row exists | n/a: nothing is kept | pm:request-2026-11-12-repository.md "A history of changes is planned for later (13)." · pm:request-2026-11-12-repository.md "Nothing shows the record ever existed, note it we can solve it later" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-repository-document.keep.seven-years-after-expiry | A document, its custom fields, its stored file and a Clavia document's certificate of completion are kept for 7 years after the document expires, for now (dec.2026-11-12.documents-are-kept-seven-years-after-expiry), and the person may later change the length or make it a setting. Two things erase them: a Legal user's delete, for good once the Undo message is off screen (legal-repository-document.delete, dec.2026-11-12.a-deleted-document-is-gone-for-good), and the retention erase once legal-repository-document.c.past-retention holds (legal-repository-document.erase-after-retention). The file is personal (it carries signers' names and signatures), so both erases take it; both take a Clavia document's certificate too, for good, and the Intake request keeps its own copy (dec.2026-11-19.legal-repository-document-delete-erases-the-certificate). When the 7 years start is legal-repository-document.c.past-retention; where the file sits is q.legal-repository-document-where-files-are-stored | n/a: no duty in goals-duties-cost.md names the Repository yet; the 7-year keep is decided here | pm:request-2026-11-12-repository.md "lets keep it 7 years long after expiry for now (might change later or can be configurable)" · pm:request-2026-11-12-repository.md "Is a deleted document gone for good once the Undo message disappears?" · pm:request-2026-11-12-repository.md "Yes" · pm:answers.md "1: A. The certificate goes with the document for good, on delete and on the 7-year erase. The Intake request keeps its own copy." |

## 13. Conflicts
| id | source a says | source b says | question | source |
|---|---|---|---|---|
| legal-repository-document.conflict.counterparty-name-key | a Repository document keeps its counterparty names as a personal list under `counterpartyName` (legal-repository-document.f.counterparty) | the Intake request it links to (legal-repository-document.l.request) keeps one counterparty as plain text under the same key (legal-request.f.counterparty-name) | n/a: two records, two meanings; nothing copies one into the other, and the Request field holds only the request's id | pm:request-2026-11-19-repository-clavia-request-and-certificate.md "Add the link `legal-repository-document.l.request` to legal-request." |

Otherwise none: the request's earlier line on a document with no End date is replaced by the person's later
answer (legal-repository-document.r.no-end-date-shows-blank), and its dropdown-only Counterparty is
widened by a later answer (legal-repository-document.r.a-typed-name-joins-the-list). Neither is
quoted as a rule.

## 14. Open questions

```question
id: q.obj-lb-counterparty-is-the-company-wide-list
blocks: [legal-repository-document.r.the-counterparty-list-is-the-names-in-use, legal-repository-document.f.counterparty]
ask: The details page's Counterparty dropdown offers "the company-wide list of counterparties, not only those found in documents". What is that list?
options: [the counterparty names in use across Repository documents and Intake requests, worked out when read; the stored counterparty object OBJ_lb_counterparty; a new list of its own, kept by a Legal Admin]
recommended: the counterparty names in use across Repository documents and Intake requests, worked out when read
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the counterparty names in use, for now — pm:request-2026-11-12-repository.md "For now make the list with the Counterparty names present across documents in Repository, playbook and Intake section documents, requests etc". Later answers made it a stored list of names only, never removed (pm:request-2026-11-12-repository.md "Store names only"), kept as legal-counterparty-name. a decision of 2026-11-12 carried both, since replaced by dec.2026-11-15.counterparty-is-free-text-on-each-document
```

```question
id: q.legal-repository-document-counterparty-names-match
blocks: [legal-repository-document.r.a-read-name-takes-the-matching-name-in-use]
ask: Counterparty names that differ only a little ("Acme Corp" and "ACME Corp."): one entry or two?
options: [one entry: a name read on arrival takes the matching name already in use; two entries, as read]
recommended: one entry: a name read on arrival takes the matching name already in use
default_if_no_answer: one entry: a name read on arrival takes the matching name already in use
door: two-way
level: edge
who: [product]
status: answered
answer: one entry — pm:request-2026-11-12-repository.md "First try to match, if you find an approximate match then don't create a new one". What approximately means, q.legal-repository-document-counterparty-what-approximate-means answers
```

```question
id: q.legal-repository-document-counterparty-what-approximate-means
blocks: [legal-repository-document.r.a-read-name-takes-the-matching-name-in-use]
ask: When do two counterparty names "approximately match"?
options: [the same after ignoring case, punctuation, extra spaces and a legal-form ending (Ltd, Limited, Inc, LLC, GmbH, AG, Corp); also when they differ by a small spelling difference; both]
recommended: the same after ignoring case, punctuation, extra spaces and a legal-form ending (Ltd, Limited, Inc, LLC, GmbH, AG, Corp)
default_if_no_answer: the same after ignoring case, punctuation, extra spaces and a legal-form ending (Ltd, Limited, Inc, LLC, GmbH, AG, Corp)
door: two-way
level: edge
who: [product]
status: answered
answer: both — pm:request-2026-11-12-repository.md "Both", on the line pm:request-2026-11-12-repository.md "What counts as an approximate counterparty match (ignore case, punctuation, spaces and endings like Ltd/Inc; or also small spelling differences)?". How small a spelling difference is, q.legal-repository-document-counterparty-how-small-a-spelling-difference answers
```

```question
id: q.legal-repository-document-counterparty-how-small-a-spelling-difference
blocks: [legal-repository-document.r.a-read-name-takes-the-matching-name-in-use]
ask: A small spelling difference counts as an approximate counterparty match. How small? And when two names in use both match a new name, which one is taken?
options: [one or two letters different in names of 8 letters or more, never for shorter names, when two match, the one most documents and requests use; one letter different at any length, when two match, the first A to Z; a similarity score at or above a level an admin sets, when two match, the closest]
recommended: one or two letters different in names of 8 letters or more, never for shorter names, when two match, the one most documents and requests use
default_if_no_answer: one or two letters different in names of 8 letters or more, never for shorter names, when two match, the one most documents and requests use
door: two-way
level: edge
who: [product]
status: answered
answer: names match when they differ by at most 1 letter at any length, or at most 2 letters for names of 8 or more letters, or by fuzzy matching; when more than one name in the list matches, the most used one is taken — decided by Hitansh Chandra, pm:request-2026-11-12-repository.md "Both options along with fuzzy match", confirmed on the card that stated the rule: pm:request-2026-11-12-repository.md "Yes, that is the rule". the approximate match (since removed) holds it
```

```question
id: q.legal-repository-document-counterparty-typed-near-match
blocks: [legal-repository-document.r.a-typed-name-near-one-in-use]
ask: A Legal user types a counterparty name that approximately matches one in use. What happens?
options: [the existing name is offered first, and what the person typed is saved if they keep it: their edit wins; the existing name is saved instead, as on arrival; the typed name is saved with no offer]
recommended: the existing name is offered first, and what the person typed is saved if they keep it: their edit wins
default_if_no_answer: the existing name is offered first, and what the person typed is saved if they keep it: their edit wins
door: two-way
level: edge
who: [product]
status: answered
answer: not the recommended option — the stored names that match show while the person types; they pick one, or Enter or a click outside saves what they typed; an exact match stores nothing new, an approximate one is stored as a new name: pm:request-2026-11-12-repository.md "When user is typing the relevant search option from the list dropdown appear, then user can click if they find the relevant OR press enter / click outside the box to save the value (if exact match in this cas then dont create new duplicate, if approx match then create a new)"
```

```question
id: q.legal-repository-document-counterparty-typed-blank
blocks: [legal-repository-document.r.a-blank-counterparty-is-not-a-name]
ask: A Legal user empties the Counterparty field and confirms. What happens?
options: [the counterparty is cleared to blank, as a missing value, and no name is added; the save is refused and the old name stays]
recommended: the counterparty is cleared to blank, as a missing value, and no name is added
default_if_no_answer: the counterparty is cleared to blank, as a missing value, and no name is added
door: two-way
level: edge
who: [product]
status: answered
answer: the save is refused: Save stays off until a name is entered, so the old name stays — decided by Hitansh Chandra, pm:request-2026-11-12-repository.md "Not allowed: Save stays off until a name is entered"
```

```question
id: q.legal-repository-document-counterparty-names-of-deleted-records
blocks: [legal-repository-document.r.which-records-feed-the-counterparty-list]
ask: A counterparty name used only by a deleted or erased document, or a deleted request — does it drop out of the Counterparty list?
options: [yes: the list is the names on records that exist now; no: a name once used stays]
recommended: yes: the list is the names on records that exist now
default_if_no_answer: yes: the list is the names on records that exist now
door: two-way
level: edge
who: [product]
status: answered
answer: no: a name once used stays — pm:request-2026-11-12-repository.md "No, it stays". The list is now every name ever used, and how a name outlives its records is q.legal-repository-document-counterparty-names-kept-after-delete
```

```question
id: q.legal-repository-document-counterparty-names-kept-after-delete
blocks: [legal-repository-document.r.a-name-outlives-its-records]
ask: A counterparty name stays in the list after every record that held it is deleted or erased. The list was to be worked out from the records that exist, so something must now keep the name. What?
options: [a stored list of counterparty names, one row per name holding only the name, added the first time a document or request uses it and never removed by a delete or an erase; a deleted or erased document leaves a row holding only its counterparty name; the list is worked out from records that exist, and the name is lost after all (this goes against the answer)]
recommended: a stored list of counterparty names, one row per name holding only the name, added the first time a document or request uses it and never removed by a delete or an erase
default_if_no_answer: wait
door: one-way
level: main
who: [engineering, product]
status: answered
answer: the stored list of names only — pm:request-2026-11-12-repository.md "Store names only". It is legal-counterparty-name. a decision of 2026-11-12 carried it, since replaced by dec.2026-11-15.counterparty-is-free-text-on-each-document
```

```question
id: q.legal-repository-document-counterparty-names-a-person-cannot-see
blocks: [legal-repository-document.r.which-records-feed-the-counterparty-list]
ask: The Counterparty list reads every Intake request's counterparty name, while a Legal Junior sees only some requests (dec.2026-11-01.teams-and-roles-decide-visibility). Does a person's list hold names from requests they cannot open?
options: [yes: a company name is not personal data, every Legal role uses the Repository alike, and the list shows names only, never which request uses one; no: only names from documents and requests the person can open]
recommended: yes: a company name is not personal data, every Legal role uses the Repository alike, and the list shows names only, never which request uses one
default_if_no_answer: yes: a company name is not personal data, every Legal role uses the Repository alike, and the list shows names only, never which request uses one
door: two-way
level: main
who: [product]
status: answered
answer: yes, names only — pm:request-2026-11-12-repository.md "Yes, names only, never which request uses one"
```

This answer's own reasoning rested on every Legal role using the Repository alike; Atlas LB-789
(dec.2026-11-14.repository-access-follows-source-and-share-not-every-legal-role) replaced that with
access by source and Share. Since 2026-11-15 there is no Counterparty list to show
(dec.2026-11-15.counterparty-is-free-text-on-each-document): a person sees the names only of the documents they can see, so this question closes with it.

```question
id: q.legal-repository-document-who-may-share
blocks: [legal-repository-document.r.access-by-source-and-share]
ask: Atlas LB-789 adds a Share option to each Repository row's ⋯ menu, sharing a document with other Legal roles. Who may use it: only Legal Admin, whoever already has access to the document, or any Legal role?
options: [whoever already has access to the document (by source or an earlier Share); Legal Admin only; any Legal role, whether or not they can already see the document]
recommended: whoever already has access to the document (by source or an earlier Share)
default_if_no_answer: whoever already has access to the document (by source or an earlier Share)
door: two-way
level: main
who: [product]
status: answered
answer: the owner and Legal Admin only — pm:request-2026-11-15-repository-share.md "Viewer - can be added & removed by owner and legal admin only" (dec.2026-11-15.repository-share-works-like-playbook-share)
```

```question
id: q.legal-repository-document-what-share-looks-like
blocks: [legal-repository-document.r.access-by-source-and-share]
ask: What does Share look like: a dialog that picks one or more Legal users or teams, and can access be taken away again once given, by Share or by anyone else?
options: [a dialog that picks one or more Legal users, added to a stored list on the document, removable the same way; a dialog that picks Legal users or whole teams; shared with every Legal role at once, with no picker]
recommended: a dialog that picks one or more Legal users, added to a stored list on the document, removable the same way
default_if_no_answer: a dialog that picks one or more Legal users, added to a stored list on the document, removable the same way
door: two-way
level: main
who: [product]
status: answered
answer: a copy of Playbook Share with General access and Copy Link, without Publish; the owner or a Legal Admin removes Viewers — pm:request-2026-11-15-repository-share.md "Please copy the design and flow same as the share option in playbook", pm:request-2026-11-15-repository-share.md "Both, like Playbook" (dec.2026-11-15.repository-share-works-like-playbook-share)
```

```question
id: q.legal-repository-document-share-and-a-changed-deal-team
blocks: [legal-repository-document.r.access-by-source-and-share]
ask: An Intake document's access follows its request's deal team, assignee and sharing. When the request's deal team changes, or the request itself is shared with someone new or un-shared, does the Repository document's access change with it at once, or only at the next read?
options: [worked out afresh at every read, from the request as it now stands, the same way legal-repository-document.r.status-is-worked-out-when-read reads the document's own status; copied onto the document when the request changes, and kept until the next change]
recommended: worked out afresh at every read, from the request as it now stands, the same way legal-repository-document.r.status-is-worked-out-when-read reads the document's own status
default_if_no_answer: worked out afresh at every read, from the request as it now stands, the same way legal-repository-document.r.status-is-worked-out-when-read reads the document's own status
door: two-way
level: edge
who: [product]
status: answered
answer: neither: the request's people are copied in once, when the document lands — pm:request-2026-11-15-repository-share.md "Once, when it lands (Recommended)" (dec.2026-11-15.repository-share-works-like-playbook-share)
```

```question
id: q.legal-repository-document-type-is-a-template
blocks: [legal-repository-document.f.type, legal-repository-document.r.type-is-matched-once-at-50-percent]
ask: What is a document's Type, and what does the document store?
options: [one template: the document stores the template's key and shows its title; a new document-type value that several templates share; the template's kind (agreement, addendum, order form, letter); a short fixed list of types, plus Other]
recommended: one template: the document stores the template's key and shows its title
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: a short fixed list of types, plus Other — pm:request-2026-11-12-repository.md "For Template we would have seven hard coded for now, Mutual NDA, One-way NDA, MSA, DPA, SoW, Order Form, Notice of Non-renewal.", and below 50% pm:request-2026-11-12-repository.md "It becomes 'Other'". dec.2026-11-12.type-is-one-of-seven-or-other carries it
```

```question
id: q.legal-repository-document-reads-are-gated
blocks: [legal-repository-document.r.every-call-is-checked-at-the-server]
ask: How is "Legal roles only" enforced at the server for documents, custom fields and imports?
options: [as dec.2026-11-01.reads-go-through-gated-automations option 1: every read and write goes through a gated automation, and the objects are taken off Non-legal roles; the objects' own role permissions only; hidden in the browser only, for now]
recommended: as dec.2026-11-01.reads-go-through-gated-automations option 1: every read and write goes through a gated automation, and the objects are taken off Non-legal roles
default_if_no_answer: wait
door: one-way
level: main
who: [engineering]
status: answered
answer: as dec.2026-11-01.reads-go-through-gated-automations option 1: every read and write goes through a gated automation, and the objects are taken off Non-legal roles — pm:answers.md "as dec.2026-11-01.reads-go-through-gated-automations option 1: every read and write goes through a gated automation, and the objects are taken off Non-legal roles". dec.2026-11-14.repository-reads-go-through-gated-automations carries it
```

```question
id: q.legal-repository-document-where-files-are-stored
blocks: [legal-repository-document.f.file, legal-repository-document.keep.seven-years-after-expiry, legal-repository-document.erase-after-retention.r.erases-what-is-past-retention]
ask: Where are the Repository's files stored? The person handed this to the developers.
options: [the platform's file storage, one file per document, erased with it; the company's SharePoint library, as the editor file is (dec.2026-10-31.editor-file-lives-in-a-per-request-sharepoint-folder); an object store of our own]
recommended: the platform's file storage, one file per document, erased with it
default_if_no_answer: wait
door: one-way
level: main
who: [engineering]
status: open
answer: none
```

The recommendation keeps copied-in files apart from their source
(pm:request-2026-11-12-repository.md "Later changes in SharePoint or Google Drive do not reach the Repository."), and the person
named the developers (pm:request-2026-11-12-repository.md "Where - ask dev team").

```question
id: q.legal-repository-document-how-long-files-are-kept
blocks: [legal-repository-document.r.kept-seven-years-after-expiry, legal-repository-document.keep.seven-years-after-expiry]
ask: How long are a document and its file kept?
options: [7 years after the document expires, for now; for ever, until a person deletes it; a length a Legal Admin sets]
recommended: 7 years after the document expires, for now
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: 7 years after expiry, for now — pm:request-2026-11-12-repository.md "lets keep it 7 years long after expiry for now (might change later or can be configurable)". dec.2026-11-12.documents-are-kept-seven-years-after-expiry carries it
```

```question
id: q.legal-repository-document-retention-when-it-never-expires
blocks: [legal-repository-document.c.past-retention, legal-repository-document.s.past-retention]
ask: "7 years after expiry" needs a start for a document that never expires: Renewal Auto, no End date, or Terminated. When do its 7 years start?
options: [Terminated: 7 years after the termination date, Auto renewal or no End date: kept while it stays Active, and the 7 years start only once it expires or is terminated; for all three, 7 years after Created on; for all three, kept until a person deletes it]
recommended: Terminated: 7 years after the termination date, Auto renewal or no End date: kept while it stays Active, and the 7 years start only once it expires or is terminated
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the first option — pm:request-2026-11-12-repository.md "Terminated: 7 years from termination; auto or no End date: kept while Active, 7 years start once it expires or is terminated". It is a one-way door, answered by Hitansh Chandra on that line. dec.2026-11-12.retention-starts-at-the-documents-end carries it
```

```question
id: q.legal-repository-document-expired-on-the-end-date
blocks: [legal-repository-document.r.expired-from-the-day-after-the-end-date]
ask: On its End date itself, is a document (Renewal not Auto) still Active?
options: [yes: Expired from the day after; no: Expired on the End date]
recommended: yes: Expired from the day after
default_if_no_answer: yes: Expired from the day after
door: two-way
level: edge
who: [product]
status: answered
answer: yes: Expired from the day after — decided by Hitansh Chandra, pm:request-2026-11-12-repository.md "Yes: Expired from the day after"
```

```question
id: q.legal-repository-document-expired-goes-by-the-end-date
blocks: [legal-repository-document.c.is-expired]
ask: Renewal is off the Document Fields (Atlas LB-894), so a wrong Auto, Manual or None reading can no longer be corrected on the page. Should Expired still depend on Renewal, or go by the End date alone?
options: [the End date alone: Expired from the day after the End date whatever Renewal says | keep Renewal: an Auto document past its End date stays Active, and an edit to the Renewal custom field also sets Auto, Manual or None]
recommended: the End date alone: Expired from the day after the End date whatever Renewal says
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the End date alone — pm:answers.md "Let expired go by end date alone for now (manually set possible by admin and assignees)". Hitansh Chandra answered on Atlas LB-894; dec.2026-11-17.expired-goes-by-the-end-date-alone carries it
```

```question
id: q.legal-repository-document-seven-years-of-an-auto-document-past-its-end-date
blocks: [legal-repository-document.c.past-seven-years, legal-repository-document.c.past-retention, legal-repository-document.f.terminated-while-in-force]
ask: An Auto document past its End date now reads Expired (Atlas LB-894). Its 7 years used to start only once it stopped renewing, so an agreement renewed every year since 2016 was kept. Do its 7 years now start the day after its End date, like any expired document, so the retention timer may erase it?
options: [no: keep the clock as it was: an Auto document's 7 years start only when Renewal leaves Auto or it is terminated, whatever its status reads | yes: 7 years from the day after its End date, like any expired document, so an Auto document whose End date is over 7 years old is erased]
recommended: no: keep the clock as it was: an Auto document's 7 years start only when Renewal leaves Auto or it is terminated, whatever its status reads
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: yes: 7 years from the day after its End date, like any expired document — pm:answers.md "Yes, 7 years from end date". Hitansh Chandra answered on Atlas LB-894; dec.2026-11-18.seven-years-from-the-end-date-for-every-document carries it
```

```question
id: q.legal-repository-document-what-renewal-still-does
blocks: [legal-repository-document.f.renewal]
ask: Renewal has no Document Fields row since Atlas LB-894, and no longer decides Expired. The read still stores Auto, Manual or None, and the page still shows Last renewal ("Auto-renewed on <date>"), now beside an Expired status. What is left of it?
options: [keep the stored Auto, Manual or None for the 7-year clock only, set by the read; nobody changes it by hand, and Last renewal is no longer shown | keep it and let a Legal user change it through the Renewal custom field, which also sets Auto, Manual or None; Last renewal stays | drop it: Renewal is only a custom field, and Last renewal goes]
recommended: keep the stored Auto, Manual or None for the 7-year clock only, set by the read; nobody changes it by hand, and Last renewal is no longer shown
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: drop it: Renewal is only a custom field, and Last renewal goes — pm:answers.md "Renewal - only add in custom field if present". Hitansh Chandra answered on Atlas LB-894; dec.2026-11-18.renewal-is-only-a-custom-field carries it
```

```question
id: q.legal-repository-document-stored-renewal-values
blocks: [legal-repository-document.f.renewal, legal-repository-document.f.auto-renewal-ended-on]
ask: Documents already hold an Auto, Manual or None and a renewal term from the read, and some hold the day Renewal left Auto. Clear them, or leave them unread?
options: [leave them unread: never shown, never read, erased with the document | clear them from every document now]
recommended: leave them unread: never shown, never read, erased with the document
default_if_no_answer: wait
door: one-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.legal-repository-document-expiry-moves-last-updated
blocks: [legal-repository-document.r.a-passing-day-changes-no-stored-field]
ask: Does a document becoming Expired, or auto-renewing, by the date alone move Last updated?
options: [no: both are worked out when read and change no stored field; yes: a nightly run moves it]
recommended: no: both are worked out when read and change no stored field
default_if_no_answer: no: both are worked out when read and change no stored field
door: two-way
level: edge
who: [product]
status: answered
answer: no: both are worked out when read, and only a person's edit moves Last updated — decided by Hitansh Chandra, pm:request-2026-11-12-repository.md "No: only a person's edit moves Last updated"
```

```question
id: q.legal-repository-document-last-renewal-after-many-terms
blocks: [legal-repository-document.r.last-renewal-names-the-latest-anniversary]
ask: "Auto-renewed on <date>" after several roll-overs: which date does it name?
options: [the stored End date, the only roll-over the document states; the latest anniversary of the End date before today]
recommended: the stored End date, the only roll-over the document states
default_if_no_answer: the stored End date, the only roll-over the document states
door: two-way
level: edge
who: [product]
status: answered
answer: the latest anniversary of the End date before today — pm:request-2026-11-12-repository.md "The latest anniversary of the End date before today". The End date itself still never moves
```

```question
id: q.legal-repository-document-today-whose-clock
blocks: [legal-repository-document.r.today-is-the-persons-own-date]
ask: "Today" for the End date windows and the calendars: whose date?
options: [the person's own date in their browser; the company's time zone; the server's date]
recommended: the person's own date in their browser
default_if_no_answer: the person's own date in their browser
door: two-way
level: edge
who: [product]
status: answered
answer: the person's own date in their browser — decided by Hitansh Chandra, pm:request-2026-11-12-repository.md "The person's own date in their browser"
```

```question
id: q.legal-repository-document-switcher-lists-in-process
blocks: [legal-repository-document.r.what-the-switcher-lists]
ask: Does the details page's document switcher list files still In process?
options: [no, only added documents; yes, greyed, saying still being imported]
recommended: no, only added documents
default_if_no_answer: no, only added documents
door: two-way
level: edge
who: [product]
status: answered
answer: no, only added documents — pm:request-2026-11-12-repository.md "No, only added documents"
```

```question
id: q.legal-repository-document-switcher-read-cap
blocks: [legal-repository-document.r.what-the-switcher-lists]
ask: The switcher lists "every" document. How much does it read at once?
options: [25 at a time as it scrolls, its search run on the server; every document in one read]
recommended: 25 at a time as it scrolls, its search run on the server
default_if_no_answer: 25 at a time as it scrolls, its search run on the server
door: two-way
level: edge
who: [engineering]
status: answered
answer: 25 at a time — pm:request-2026-11-12-repository.md "25 at a time as it scrolls, search on the server"
```

```question
id: q.legal-repository-document-two-people-at-once
blocks: [legal-repository-document.r.two-people-change-one-document]
ask: Two Legal users change one document at once. What happens?
options: [as dec.2026-10-29.a-stale-write-is-refused: the second save is refused with its reason, and the page reads the document again; the last save wins]
recommended: as dec.2026-10-29.a-stale-write-is-refused: the second save is refused with its reason, and the page reads the document again
default_if_no_answer: as dec.2026-10-29.a-stale-write-is-refused: the second save is refused with its reason, and the page reads the document again
door: two-way
level: edge
who: [engineering]
status: answered
answer: the second save is refused — pm:request-2026-11-12-repository.md "Second save is refused and the page reloads the document, as elsewhere in the app"
```

```question
id: q.legal-repository-document-keys-the-request-does-not-give
blocks: [legal-repository-document.r.the-keys-the-request-does-not-give]
ask: The request gives keys for the list, the chips, the group headers, the search, the divider and Escape on the details page, but none for the Upload menu, the Document Field dropdowns, the calendars, the switcher or the delete dialog. Which keys work there?
options: [the Intake list's keys where it has them, else the arrows move, Enter picks, Escape closes without a change, and focus goes back to the control that opened it; mouse only for these until a later version; the keys a designer sets per control]
recommended: the Intake list's keys where it has them, else the arrows move, Enter picks, Escape closes without a change, and focus goes back to the control that opened it
default_if_no_answer: the Intake list's keys where it has them, else the arrows move, Enter picks, Escape closes without a change, and focus goes back to the control that opened it
door: two-way
level: edge
who: [product]
status: answered
answer: the first option, standard keys as on Intake — pm:request-2026-11-12-repository.md "Standard keys", on the line pm:request-2026-11-12-repository.md "Using the keyboard: when someone opens a menu or calendar with the keyboard, how do they move and choose?"
```

```question
id: q.legal-repository-route-and-rail-place
blocks: [legal-repository-document.r.where-the-repository-sits]
ask: The Repository's address, what happens to old Vault links, and where its rail item sits.
options: [/repository, /vault and /vault/:id open the Repository list, the item sits after Intake, where Vault was; /repository, old Vault links show not found, the item sits last]
recommended: /repository, /vault and /vault/:id open the Repository list, the item sits after Intake, where Vault was
default_if_no_answer: /repository, /vault and /vault/:id open the Repository list, the item sits after Intake, where Vault was
door: two-way
level: edge
who: [product]
status: answered
answer: the first option — pm:request-2026-11-12-repository.md "/repository; /vault and /vault/:id open the Repository list; the item sits after Intake, where Vault was"
```

```question
id: q.legal-repository-no-ask-clavia
blocks: [legal-repository-document.r.where-the-repository-sits]
ask: The Vault offered Ask Clavia on a vault and on a file. The Repository request names none. Does it go?
options: [it goes, with the Vault; the Repository keeps Ask Clavia on a document]
recommended: it goes, with the Vault
default_if_no_answer: it goes, with the Vault
door: two-way
level: edge
who: [product]
status: answered
answer: it goes — pm:request-2026-11-12-repository.md "It goes with the Vault"
```

```question
id: q.legal-repository-document-counterparty-fuzzy-score
blocks: [legal-repository-document.r.a-read-name-takes-the-matching-name-in-use]
ask: Counterparty names on arrival also match by fuzzy matching, and the person left the score to the developers. What score makes two names a fuzzy match, and which legal-form endings beyond Ltd and Inc are ignored (Limited, LLC, GmbH, AG, Corp were the book's guess)? This decides which names merge in stored data.
options: [a similarity score the developers set and prove on the stored names, with Ltd, Limited, Inc, LLC, GmbH, AG and Corp ignored; no fuzzy matching beyond the letter rules, only Ltd and Inc ignored; a score a Legal Admin sets]
recommended: a similarity score the developers set and prove on the stored names, with Ltd, Limited, Inc, LLC, GmbH, AG and Corp ignored
default_if_no_answer: wait
door: one-way
level: main
who: [engineering]
status: answered
answer: no longer asked: names are not matched at all, so no score is needed — pm:request-2026-11-15-repository-counterparty-free-text.md "Remove it (Recommended)" (dec.2026-11-15.counterparty-is-free-text-on-each-document)
```

The person handed this over: pm:request-2026-11-12-repository.md "Fuzzy counterparty matching: how close is fuzzy, and what does most used count?" with its answer pm:request-2026-11-12-repository.md "Dev team decides the score" (answer: "Dev team decides the score").

```question
id: q.legal-repository-document-counterparty-dropdown-order
blocks: [legal-repository-document.r.the-counterparty-dropdown-is-a-to-z]
ask: In what order does the Counterparty dropdown list the stored names?
options: [A to Z, as the Counterparty chip lists them; most used first; most recently added first]
recommended: A to Z, as the Counterparty chip lists them
default_if_no_answer: A to Z, as the Counterparty chip lists them
door: two-way
level: edge
who: [product]
status: answered
answer: A to Z, as the Counterparty chip lists them — decided by Hitansh Chandra, pm:request-2026-11-12-repository.md "This is correct", on the line pm:request-2026-11-12-repository.md "The Counterparty dropdown lists the stored names A to Z, as the Counterparty chip does:"
```

```question
id: q.legal-repository-document-when-the-24-hours-start
blocks: [legal-repository-document.f.erase-not-before]
ask: A document that an add or an edit makes past its 7 years waits 24 hours. The book keeps the moment as a stored timestamp, written by the add and the three set actions. Is that how it is kept?
options: [a timestamp on the document, written when an add or an edit makes it past its 7 years, cleared when it stops being so; worked out from Created on and Last updated; a row in a list the retention timer reads]
recommended: a timestamp on the document, written when an add or an edit makes it past its 7 years, cleared when it stops being so
default_if_no_answer: wait
door: one-way
level: main
who: [engineering]
status: open
answer: none
```

```question
id: q.legal-repository-document-a-clavia-documents-signed-date
blocks: [legal-repository-document.r.a-clavia-documents-signed-date]
ask: A Clavia document's signed file may or may not print a signing date. What is its Signed date?
options: [DocuSign's completion date for the envelope, whatever the file says; the date read from the file, else DocuSign's; the date read from the file only, blank when it prints none]
recommended: DocuSign's completion date for the envelope, whatever the file says
default_if_no_answer: DocuSign's completion date for the envelope, whatever the file says
door: two-way
level: main
who: [engineering]
status: open
answer: none
```

```question
id: q.legal-repository-document-no-counterparty-in-the-chip
blocks: [legal-repository-document.r.the-counterparty-chip-offers-no-counterparty]
ask: Some documents have no counterparty, and the grouped list puts them in a "No counterparty" group. Does the Counterparty chip offer "No counterparty" too, so a person can list only those documents? A counterparty read as "-" (no letter or digit) would count as none.
options: [yes, "No counterparty" after the names with its count, a tick lists the documents with none, and a "-" counts as none; no, the chip offers only the names in use, as the request says]
recommended: yes, "No counterparty" after the names with its count, a tick lists the documents with none, and a "-" counts as none
default_if_no_answer: yes, "No counterparty" after the names with its count, a tick lists the documents with none, and a "-" counts as none
door: two-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.legal-repository-document-group-button-look
blocks: [legal-repository-document.r.the-group-button-shows-it-is-on]
ask: Should the Group button follow the design? A small pile picture before the word and a filled light button while grouped; the menu becomes a plain list, with the current choice marked and its ×. The prototype draws no picture, a light border and check boxes. (Atlas LB-851)
options: [yes, match the design, only the look changes; no, keep the prototype's look]
recommended: yes, match the design, only the look changes
default_if_no_answer: yes, match the design, only the look changes
door: two-way
level: edge
who: [product]
status: answered
answer: yes, match the design — pm:answers.md "a small stack picture before the word Group and a filled light button while grouped" and pm:answers.md "the Group menu is a plain list with the current choice marked and its ×". Hitansh Chandra on Atlas LB-851, 2026-11-15
```

```question
id: q.legal-repository-document-collapse-all-icon
blocks: [legal-repository-document.r.the-group-button-shows-it-is-on]
ask: Should Collapse all use the design's two V marks pointing in to the middle, with no filled square until the pointer is on it, and Expand all two V marks pointing out? The prototype draws two up pointing V marks on a filled square. (Atlas LB-852)
options: [yes to both, only the look changes; no, keep the prototype's look]
recommended: yes to both, only the look changes
default_if_no_answer: yes to both, only the look changes
door: two-way
level: edge
who: [product]
status: answered
answer: yes to both — pm:answers.md "Collapse all is two V marks pointing in to the middle" and pm:answers.md "Expand all is two V marks pointing out". Hitansh Chandra on Atlas LB-852, 2026-11-15
```

```question
id: q.legal-repository-document-group-header-look
blocks: [legal-repository-document.r.a-group-header-says-its-name-and-count]
ask: Should group lines get the design's pictures, a building before a counterparty group and layers before a type group, and a heavier name? The book and the prototype had no picture and a normal name. (Atlas LB-853)
options: [yes, the book rule and the prototype change to match; no, keep no picture and a normal name]
recommended: yes, the book rule and the prototype change to match
default_if_no_answer: yes, the book rule and the prototype change to match
door: two-way
level: edge
who: [product]
status: answered
answer: yes — pm:answers.md "a building before each counterparty group and layers before each type group" and pm:answers.md "the group name in a heavier (semibold) weight". Hitansh Chandra on Atlas LB-853, 2026-11-15
```

```question
id: q.legal-repository-document-group-header-pinned
blocks: [legal-repository-document.r.a-group-header-says-its-name-and-count]
ask: The book says what a group header shows, not how it behaves while its documents scroll or under the pointer. The code let it scroll away and filled it grey on hover; the design pins it under the column titles and gives it no hover fill. Should the header follow the design? (Atlas LB-909)
options: [yes, the header stays pinned under the column titles and has no hover fill; no, keep it scrolling with its documents and filling on hover]
recommended: yes, the header stays pinned under the column titles and has no hover fill
default_if_no_answer: yes, the header stays pinned under the column titles and has no hover fill
door: two-way
level: edge
who: [product]
status: answered
answer: yes — pm:answers.md "group headers stay pinned under the column titles while scrolling, and have no hover fill, as in the design". Hitansh Chandra filing Atlas LB-909, 2026-11-17. dec.2026-10-27.pm-is-the-reference carries it
```

```question
id: q.legal-repository-document-its-own-address
blocks: [legal-repository-document.r.a-document-has-its-own-address]
ask: Does each Repository document have its own web address that can be shared and opened later? The person left it to the developers.
options: [yes, as Intake's requests have one, and a deleted document's address shows it as deleted; no, the details page opens only from the list and a reload goes back to the list]
recommended: yes, as Intake's requests have one, and a deleted document's address shows it as deleted
default_if_no_answer: yes, as Intake's requests have one, and a deleted document's address shows it as deleted
door: two-way
level: edge
who: [engineering]
status: answered
answer: yes, as Intake's requests have one, and a deleted document's address shows it as deleted — pm:answers.md "yes, as Intake's requests have one, and a deleted document's address shows it as deleted". Decided by Sujal Aggarwal, 2026-11-14
```

```question
id: q.legal-repository-document-status-marks-follow-the-design
blocks: [legal-repository-document.r.status-and-source-show-their-icon]
ask: The book says each status shows its icon, not which one. The prototype draws the Intake list's marks (Active half filled, Expired ticked, Terminated pale with an ×); the design gives Active a check, Expired a dash and Terminated a red ✕. Should the Repository's list, Status filter and details page follow the design, and should the Intake list change too? (LB-854)
options: [the Repository follows the design, the Intake list keeps its own, and the prototype changes to match; both follow the design; keep the prototype's marks]
recommended: the Repository follows the design, the Intake list keeps its own, and the prototype changes to match
default_if_no_answer: the Repository follows the design, the Intake list keeps its own, and the prototype changes to match
door: two-way
level: edge
who: [product]
status: answered
answer: the first option — pm:answers.md "Yes, recommended option". Hitansh Chandra on Atlas LB-854, 2026-11-15. dec.2026-10-27.pm-is-the-reference carries it
```

```question
id: q.legal-repository-document-switcher-keeps-the-open-document
blocks: [legal-repository-document.r.what-the-switcher-lists]
ask: Should the details page's switcher leave out the document that is already open? The request lists every document and the prototype marks the open one; the QA design lists only the others. (LB-858)
options: [keep it in the list, marked; leave it out]
recommended: keep it in the list, marked
default_if_no_answer: keep it in the list, marked
door: two-way
level: edge
who: [product]
status: answered
answer: keep it, marked by a tick at the end of its row — pm:answers.md "Option A, just a tick mark at the end of selected document would suffice.". Hitansh Chandra on Atlas LB-858, 2026-11-15. dec.2026-10-27.pm-is-the-reference carries it
```

```question
id: q.legal-repository-document-hand-set-status-and-an-edit
blocks: [legal-repository-document.r.an-end-date-or-renewal-edit-drops-a-hand-set-status]
ask: A document's Status was set by hand to Active or Expired. Its End date or Renewal is changed later: keep or drop the hand-picked status?
options: [keep it: the hand-picked status still wins after the edit | drop it: the edit clears the hand-picked status and the status is worked out again from the new values]
recommended: keep it: the hand-picked status still wins after the edit
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: drop it after a warning naming the fields it can affect — pm:answers.md "drop the hand picked status after warning, so that user can act accordingly". Hitansh Chandra on Atlas LB-871, 2026-11-17. dec.2026-11-17.a-hand-set-status-wins carries it
```

```question
id: q.legal-repository-document-hand-set-expired-and-the-seven-years
blocks: [legal-repository-document.r.a-hand-set-expired-starts-no-clock]
ask: Does a hand-picked Expired start the 7-year keep clock?
options: [no: the 7 years still start only at the document's end, its termination or the day after its End date | yes: the 7 years count from the day Expired was picked by hand]
recommended: no: the 7 years still start only at the document's end, its termination or the day after its End date
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: no — pm:answers.md "a status set to Expired by hand does not start the 7-year keep clock". Hitansh Chandra on Atlas LB-871, 2026-11-17. dec.2026-11-17.a-hand-set-status-wins carries it
```

```question
id: q.legal-repository-document-which-edits-drop-a-hand-set-status
blocks: [legal-repository-document.r.other-field-edits-and-a-hand-set-status]
ask: The PM answered that "any change" to a document with a hand-set status shows a warning naming the fields it can affect, and then drops the hand-set status. The status is worked out from the End date and Renewal only. Does an edit of another field (Counterparty, Type or a custom field) also warn and drop the hand-set status? Signed date is read-only, so no edit of it reaches this.
options: [no: only an End date or Renewal edit warns and drops it, since only those two can change the worked-out status; any other edit saves as today and keeps the hand-set status | yes: every field edit warns, names Status, and drops the hand-set status on confirm]
recommended: no: only an End date or Renewal edit warns and drops it, since only those two can change the worked-out status; any other edit saves as today and keeps the hand-set status
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: no, only End date and Renewal edits warn and drop it — pm:answers.md "Q3: No. Only End date and Renewal changes show the warning and drop a hand-picked status. Edits to any other field save as today and keep it.". Hitansh Chandra on Atlas LB-871, 2026-11-17. dec.2026-11-17.a-hand-set-status-wins carries it
```

```question
id: q.legal-repository-document-hand-set-active-then-ended-early-and-the-seven-years
blocks: [legal-repository-document.r.a-hand-set-active-then-terminated-counts-from-the-end-date]
ask: A document past its End date is set to Active by hand, then ended early (Terminated). Do its 7 years start from the day it was ended early, or from its End date?
options: [from its End date: the day after it, as for any document that had expired | from the day it was ended early, as for a document terminated while in force]
recommended: from its End date: the day after it, as for any document that had expired
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: from the End date — pm:answers.md "Q5: From end date". Hitansh Chandra on Atlas LB-871, 2026-11-17. dec.2026-11-17.a-hand-set-status-wins carries it
```

```question
id: q.legal-repository-document-hand-set-active-and-the-seven-years
blocks: [legal-repository-document.r.a-hand-set-active-and-the-seven-years]
ask: A document whose End date passed long ago (more than 7 years, so it is due for the retention erase, or soon) is set to Active by hand. Does its 7-year clock stop while it reads Active by hand, so the retention erase keeps it as a document back in force?
options: [yes: while it reads Active by hand it is kept, as legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased keeps any Active document; once the hand-set Active is cleared, the clock is read from its fields again | no: a hand-set Active moves no clock either, so the retention erase still erases it on its old clock]
recommended: yes: while it reads Active by hand it is kept, as legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased keeps any Active document; once the hand-set Active is cleared, the clock is read from its fields again
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: yes, kept while it reads Active by hand — pm:answers.md "Q1: Yes, keep it.". Hitansh Chandra on Atlas LB-871, 2026-11-17. dec.2026-11-17.a-hand-set-status-wins carries it
```

```question
id: q.legal-repository-document-may-a-junior-read-every-request
blocks: [legal-repository-document.r.no-access-to-the-request-shows-a-message]
ask: Two answers disagree. legal-request.r.who-may-read-a-request says every Legal user (a lawyer or a legal admin) reads every request. legal-request.r.roles-widen-who-may-read says a Legal Junior sees only their own (pm:request-2026-11-01-teams-roles-visibility.md "Junior > view only their requests , raise request"). May a Legal Junior read every request, or only their own? If only their own, a Junior shared on a Clavia document but not on its request (Ravi) sees "You don't have access to RQ-1042." If every request, nobody who can open a Repository document is ever refused its request, and the message is only a guard.
options: [only their own: a Legal Junior reads only the requests they are on, so the no-access message shows for a Junior shared on the document | every request: every Legal user reads every request, so the no-access message is a guard that never shows]
recommended: only their own: a Legal Junior reads only the requests they are on, so the no-access message shows for a Junior shared on the document
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option, only their own — pm:answers.md "a legal senior sees the requests they are on and their reportees' requests, a legal junior only their own; the legal side no longer reads every request". Apoorva Ankit on 2026-11-23, answering row R-01 of the role test sheet of 21 November rather than this question, which asked the same thing from the Repository's side. The disagreement this question names is the one dec.2026-11-23.a-level-narrows-which-requests-a-person-reads settles: legal-request.r.who-may-read-a-request no longer gives the legal side a blanket read, so a Junior reads only the requests they are on and the no-access message is a message a Junior really sees, not a guard that never fires. Hitansh Chandra gave the same answer on Atlas LB-925, 2026-11-19 — pm:answers.md "only a legal admin can see every request" — carried by dec.2026-11-19.only-a-legal-admin-reads-every-request
```

```question
id: q.legal-repository-document-delete-erases-the-certificate
blocks: [legal-repository-document.f.certificate, legal-repository-document.keep.seven-years-after-expiry]
ask: The certificate of completion names the signers, their emails and their IPs. When someone deletes a Repository document, or it is erased 7 years after it expires, should its certificate go with it for good? The Intake request keeps its own copy either way.
options: [yes, the certificate goes with the document for good | no, the certificate is kept after the document is gone]
recommended: yes, the certificate goes with the document for good
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: yes, the certificate goes with the document for good — pm:answers.md "1: A. The certificate goes with the document for good, on delete and on the 7-year erase.". Hitansh Chandra on Atlas LB-926, 2026-11-19. dec.2026-11-19.legal-repository-document-delete-erases-the-certificate carries it
```

```question
id: q.legal-repository-document-certificate-one-copy-per-document
blocks: [legal-repository-document.f.certificate]
ask: One envelope signed with two documents (say "Mutual NDA" and "DPA") has one certificate, but becomes two Repository documents, each with its own delete and its own 7-year erase. Should each document keep its own copy of the certificate, or should both share one file?
options: [one copy per document, so deleting one leaves the other's certificate | one shared file, kept until the last of the documents is gone]
recommended: one copy per document, so deleting one leaves the other's certificate
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: one copy per document, so deleting one leaves the other's certificate — pm:answers.md "2: A. One copy per document.". Hitansh Chandra on Atlas LB-926, 2026-11-19. dec.2026-11-19.legal-repository-document-certificate-one-copy-per-document carries it
```

```question
id: q.legal-repository-document-certificate-copy-link
blocks: [legal-repository-document.add.r.a-clavia-document-takes-its-request-and-certificate]
ask: To keep the signed copy, the Repository copies DocuSign's file in through a link that anyone can open for one hour. The signed copy is already personal (it carries the signers' names and signatures), and the certificate also names their emails and IPs. May the certificate be copied the same way, or must it never sit on an open link, and should the signed copy stop using one too?
options: [never on an open link, for the certificate and the signed copy alike | never on an open link for the certificate only, the signed copy keeps its link | the same one-hour open link as the signed copy]
recommended: never on an open link, for the certificate and the signed copy alike
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: never on an open link, for the certificate and the signed copy alike — pm:answers.md "3: A. Never on an open link, for the certificate and the signed copy alike.". Hitansh Chandra on Atlas LB-926, 2026-11-19. dec.2026-11-19.legal-repository-document-certificate-copy-link carries it
```
