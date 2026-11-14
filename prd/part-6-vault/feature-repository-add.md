---
id: feat.repository-add
kind: feature
title: Add signed documents
part: part-6-vault
depth: full
status: draft
actors: [actor.lawyer, actor.legal-admin, actor.docusign-connect, actor.sharepoint-picker, actor.google-drive-picker, actor.ocr, actor.signature-check, actor.type-matcher, actor.field-extractor]
load: [q.feat-repository-add-load-and-cost]
cost: [q.feat-repository-add-load-and-cost]
---

# Add signed documents

## 1. Job
When a contract has been signed, wherever it was signed, I want to bring it into one place in a few clicks, from my computer, SharePoint, Google Drive or straight from DocuSign, and have anything that is not fully signed kept out, so I can trust that the Repository holds only what was actually agreed.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.repository-add.scope.upload-files | in | Upload Files opens the computer's own chooser; one file or many at once, with no limit on the number or the size | legal brings in years of signed paper at once | pm:request-2026-11-12-repository.md "One file or many at once" · pm:request-2026-11-12-repository.md "There is no limit on the number of files or the total size." |
| feat.repository-add.scope.add-from-drive | in | Add from SharePoint or Google Drive, in that source's own picker; a picked folder brings in its single PDF, DOC and DOCX files; each file is copied in, never linked | the signed copies often already sit in the company's drive | pm:request-2026-11-12-repository.md "Clavia copies each file in and stores it" |
| feat.repository-add.scope.connect | in | the Upload menu offers only the sources the platform has connected. The platform team connects the one company account; no person connects a source in the app | one company account, connected once for everyone (dec.2026-11-12.one-company-connection) | pm:request-2026-11-12-repository.md "One company connection" · pm:request-2026-11-12-repository.md "This would be handled by us from the platform" |
| feat.repository-add.scope.signed-in-clavia | in | a document sent for signature from an Intake request through DocuSign is fetched in by itself once every signer has signed, the way Intake fetches its envelopes' status: one Repository document per document, exactly once, with no link to the request, and no signature check | what Clavia sends out for signature should not have to be uploaded again (dec.2026-11-12.one-repository-document-per-signed-document, dec.2026-11-13.signed-documents-are-fetched-like-intake) | pm:request-2026-11-12-repository.md "Each signed DocuSign envelope is added exactly once." · pm:request-2026-11-12-repository.md "One per document, unlinked" |
| feat.repository-add.scope.checks | in | every incoming file is checked: signed by every party that must sign, readable, and a single PDF, DOC or DOCX. A file that fails is not added, the person sees why, and nobody may override it | the Repository is the record of what was signed (dec.2026-11-12.only-signed-files-enter-with-no-override) | pm:request-2026-11-12-repository.md "Every file from an upload, SharePoint or Google Drive goes through these checks before it is added." · pm:request-2026-11-12-repository.md "and so no override option appears" |
| feat.repository-add.scope.duplicates | in | a file with the same name, counterparty and type as a document already there is still added, and numbered Name (1), Name (2) | a second signed copy is still a signed copy | pm:request-2026-11-12-repository.md "Its name gets a number, the way a computer names repeated downloads" |
| feat.repository-add.scope.progress | in | one progress card for the batch, its six steps and a line per file, then the result; closing it does not stop the imports | a bulk upload takes a while, and the person wants to know what got in | pm:request-2026-11-12-repository.md "One working card for the batch with six steps and a line per file; Close hides it, imports go on; In process rows stay" |
| feat.repository-add.scope.failed-files-summary | in | once every file of a batch has been checked, its progress card sums up the failed files grouped by reason, one group per reason with a dropdown of its files. Files that pass are added as they pass and wait for nothing. Only the Could not be read group offers Retry; the Not signed by all parties group offers none. At the bottom right, Retry all shows while any file can still be retried, and Skip drops the failed files and closes the card; closing the finished card does the same. Pressing Retry or Retry all closes the card too: the retried files are checked again, once each, every check, and when they are done one short message says how many were uploaded and how many failed again. A file that fails again is dropped | a person sees in one place what did not get in and why, and tries the unreadable files again without picking them again (dec.2026-11-13.failed-files-summary-and-retry) | pm:request-2026-11-13-repository-failed-files.md "For the same reason just show X files couldn't be uploaded for abc reason and then a drop down to see the files that failed" · pm:request-2026-11-13-repository-failed-files.md "retry would be at the reason level and then bottom right we would have retry all and skip" · pm:request-2026-11-13-repository-failed-files.md "No Retry" · pm:request-2026-11-13-repository-failed-files.md "Drop failed files, close card" · pm:request-2026-11-13-repository-failed-files.md "Always, if anything can retry" · pm:request-2026-11-13-repository-failed-files.md "Added as they pass" · pm:request-2026-11-13-repository-failed-files.md "The card should appear only after all the files are processed and evaluated" · pm:request-2026-11-13-repository-failed-files.md "Every check again" · pm:request-2026-11-13-repository-failed-files.md "Drops the failed files" · pm:request-2026-11-13-repository-failed-files.md "After retry it should not again open the cars, just tell these many files failed on retry again" · pm:request-2026-11-13-repository-failed-files.md "Card closes, message after" · pm:request-2026-11-13-repository-failed-files.md "1st option but on success tell x files uploaded successfully in the message" |
| feat.repository-add.scope.extraction | in | the name, counterparty, type, End date, Renewal, Signed date and custom fields are read from the document; a value the document does not hold stays blank; a type below 50% confidence is Other | nobody should type in what the document already says | pm:request-2026-11-12-repository.md "If a value is not found in the document, the field stays blank." · pm:request-2026-11-12-repository.md "It becomes 'Other'" |
| feat.repository-add.scope.ongoing-sync | out | keeping a document in step with its file in SharePoint or Google Drive after it is copied in | planned for later; a file is copied in once | pm:request-2026-11-12-repository.md "There is no ongoing sync in this version." |
| feat.repository-add.scope.image-scans | out | JPG, PNG and TIFF scans as upload types | planned for later | pm:request-2026-11-12-repository.md "Image scans (JPG, PNG, TIFF) are not accepted in this version." |
| feat.repository-add.scope.docusign-outside-clavia | out | a one-time bring-in of signed DocuSign envelopes that were not sent from Clavia | not for now; upload them as files instead (Atlas LB-798) | pm:request-2026-11-14-repository-hitansh-answers.md "A" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.repository-add.step.upload | Upload, then Upload Files, then choose one file or many | screen.repository-upload-menu.upload-files | legal-repository-import.add-from-device |
| feat.repository-add.step.sharepoint | Upload, then SharePoint, pick files or a folder and confirm | screen.repository-sharepoint-picker.confirm | legal-repository-import.add-from-connection |
| feat.repository-add.step.google-drive | Upload, then Google Drive, pick files or a folder and confirm | screen.repository-google-drive-picker.confirm | legal-repository-import.add-from-connection |
| feat.repository-add.step.retry | on the summary of a finished batch, press Retry on the Could not be read group | screen.repository-upload-progress.retry-reason | legal-repository-import.retry |
| feat.repository-add.step.close-progress | close the progress card while the files are still being checked | screen.repository-upload-progress.close | n/a: it hides the card; the imports go on and nothing is written |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.repository-add.work.signed-in-clavia | a status fetch finds an envelope from an Intake request fully signed, and its documents land, one per document, once | actor.docusign-connect | legal-repository-import.add-signed-in-clavia |
| feat.repository-add.work.recognise-text | the text of a scanned file is recognised for the checks and the reading | actor.ocr | legal-repository-import.check |
| feat.repository-add.work.signatures | each incoming file is checked for a signature from every party that must sign | actor.signature-check | legal-repository-import.check |
| feat.repository-add.work.type | the file is placed as one of the seven types, or Other | actor.type-matcher | legal-repository-import.check |
| feat.repository-add.work.fields | the counterparty, dates, Renewal and custom fields are read from the file | actor.field-extractor | legal-repository-import.check |
| feat.repository-add.work.add | a file that passed every check becomes a document, numbered when it is a duplicate | n/a: started by legal-repository-import.check, with no actor of its own | legal-repository-document.add |

## 5. Targets
None: no target with a number is set for the Repository yet. A bulk upload has no limit and every file is read four ways, so its load and cost are the question below.

## 6. Slices
None: no slice is written yet for part-6-vault.

## 7. Questions about scope
Depth: full, by [dec.2026-11-12.repository-depth](../decisions/dec.2026-11-12.repository-depth.md) (q.repository-depth on [features.md](../part-0-front/features.md)). What is still asked about an incoming file sits on the legal-repository-import pages and on legal-repository-document/add.md.

```question
id: q.feat-repository-add-load-and-cost
blocks: [feat.repository-add]
ask: How many files arrive a day, how many people upload at once, and what may one file cost? A bulk upload has no limit on the number of files or their size, and every file runs text recognition, a signature check that reads text and images with AI, a type matcher and a field extractor. The answer sizes the queue that runs the checks and the AI calls. The person handed these numbers to the developers, answering Dev team on the card pm:request-2026-11-12-repository.md "Expected load and cost for the Repository list, adding files, the details page, and download and delete:".
options: [10 people uploading at once, 500 files a day, the largest batch about 200 files, a file under 10 cents; 50 people uploading at once, 5000 files a day, the largest batch about 2000 files, a file under 25 cents; 5 people uploading at once, 100 files a day, the largest batch about 50 files, a file under 5 cents]
recommended: 10 people uploading at once, 500 files a day, the largest batch about 200 files, a file under 10 cents
default_if_no_answer: 10 people uploading at once, 500 files a day, the largest batch about 200 files, a file under 10 cents
door: two-way
level: main
who: [engineering]
status: open
answer: none
```
