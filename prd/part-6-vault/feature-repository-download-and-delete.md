---
id: feat.repository-download-and-delete
kind: feature
title: Download and delete
part: part-6-vault
depth: full
status: draft
actors: [actor.lawyer, actor.legal-admin, actor.repository-retention-timer]
load: [q.feat-repository-download-and-delete-load-and-cost]
cost: [q.feat-repository-download-and-delete-load-and-cost]
---

# Download and delete

## 1. Job
When I need a copy of a signed document, or of every document of one counterparty or one type, or a document should not be in the Repository at all, I want to download it in the format it was signed in or delete it with a moment to undo, and have documents erased once the company no longer keeps them, so I can share what was signed and keep nothing longer than the company should.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.repository-download-and-delete.scope.download | in | one document, from its row menu or its details page, as the file it was stored as: PDF, DOC or DOCX | a signed copy is what a person sends on | pm:request-2026-11-12-repository.md "Upload accepts these three, and download gives back the same format." |
| feat.repository-download-and-delete.scope.download-zip | in | a whole group, from its header's menu, as one .zip: the group's documents shown now, under the filters and search, without In process ones | a person hands over every paper of one counterparty at once | pm:request-2026-11-12-repository.md "The group's documents shown now (filters and search on), without In process ones" |
| feat.repository-download-and-delete.scope.delete | in | Delete from a row's menu, after a confirm, with Undo while the message shows; once the message goes, the document, its custom fields, its import and its file are gone for good | a document added by mistake must be taken out (dec.2026-11-12.a-deleted-document-is-gone-for-good) | pm:request-2026-11-12-repository.md "From the row ⋯ menu only." · pm:request-2026-11-12-repository.md "Is a deleted document gone for good once the Undo message disappears?" |
| feat.repository-download-and-delete.scope.retention-erase | in | a document is erased with its custom fields, its import and its file once 7 years have passed since its end; a document still in force is never erased | the company keeps a signed contract for 7 years after it ends, for now (dec.2026-11-12.documents-are-kept-seven-years-after-expiry, dec.2026-11-12.retention-starts-at-the-documents-end) | pm:request-2026-11-12-repository.md "Yes, plus a retention erase" · pm:request-2026-11-12-repository.md "lets keep it 7 years long after expiry for now" |
| feat.repository-download-and-delete.scope.erase-trace | out | a record that an erased document once existed | planned for later; an erase leaves nothing in this version (dec.2026-11-12.an-erase-leaves-no-trace) | pm:request-2026-11-12-repository.md "Nothing shows the record ever existed, note it we can solve it later" |
| feat.repository-download-and-delete.scope.open-download-history | out | a record of who opened or downloaded a signed contract | not for now; added to the planned history feature (Atlas LB-797) | pm:request-2026-11-14-repository-hitansh-answers.md "Not for now, added to the planned history feature" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.repository-download-and-delete.step.download | download one document from its row menu | screen.repository-list.row-download | legal-repository-document.download |
| feat.repository-download-and-delete.step.download-from-details | download the document from its details page | screen.repository-details.download | legal-repository-document.download |
| feat.repository-download-and-delete.step.download-zip | download a whole group as one .zip from its header's menu | screen.repository-list.group-download-zip | legal-repository-document.download-group |
| feat.repository-download-and-delete.step.delete | pick Delete in a row's menu, then Delete in the confirm | screen.repository-delete-dialog.delete | legal-repository-document.delete |
| feat.repository-download-and-delete.step.undo | press Undo on the message while it shows | screen.repository-toast.undo | n/a: it puts the document back while the message shows; when the delete is actually done is q.legal-repository-document-delete-when-the-browser-is-cut-off, for the developers |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.repository-download-and-delete.work.retention-erase | every document past its retention is erased, with its custom fields, its import and its file, and nothing records it | actor.repository-retention-timer | legal-repository-document.erase-after-retention |

## 5. Targets
None: no target with a number is set for the Repository yet. How many downloads and deletes a day, how large a group's .zip may be, and what each may cost is the question below.

## 6. Slices
None: no slice is written yet for part-6-vault.

## 7. Questions about scope
Depth: full, by [dec.2026-11-12.repository-depth](../decisions/dec.2026-11-12.repository-depth.md) (q.repository-depth on [features.md](../part-0-front/features.md)). What is still asked about a download, a delete or the erase sits on that action's own page.

```question
id: q.feat-repository-download-and-delete-load-and-cost
blocks: [feat.repository-download-and-delete]
ask: How many downloads, group .zip downloads and deletes happen a day, how many documents may one group's .zip hold, and what may one download cost? A .zip is built from every file in the group on the server, and the retention erase runs over every document. The person handed these numbers to the developers, answering Dev team on the card pm:request-2026-11-12-repository.md "Expected load and cost for the Repository list, adding files, the details page, and download and delete:".
options: [20 people at once, 300 downloads, 30 group .zip downloads and 20 deletes a day, a .zip of about 500 documents, a download under 1 cent; 100 people at once, 3000 downloads, 300 group .zip downloads and 200 deletes a day, a .zip of about 5000 documents, a download under 5 cents]
recommended: 20 people at once, 300 downloads, 30 group .zip downloads and 20 deletes a day, a .zip of about 500 documents, a download under 1 cent
default_if_no_answer: 20 people at once, 300 downloads, 30 group .zip downloads and 20 deletes a day, a .zip of about 500 documents, a download under 1 cent
door: two-way
level: main
who: [engineering]
status: open
answer: none
```
