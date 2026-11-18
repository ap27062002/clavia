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
| feat.repository-add.scope.signed-in-clavia | in | a document sent for signature from an Intake request through DocuSign is fetched in by itself once every signer has signed, the way Intake fetches its envelopes' status: one Repository document per document, exactly once, linked to its request and keeping the envelope's certificate of completion, and no signature check | what Clavia sends out for signature should not have to be uploaded again (dec.2026-11-12.one-repository-document-per-signed-document, dec.2026-11-13.signed-documents-are-fetched-like-intake) | pm:request-2026-11-12-repository.md "Each signed DocuSign envelope is added exactly once." · pm:request-2026-11-12-repository.md "One per document" · pm:request-2026-11-19-repository-clavia-request-and-certificate.md "(1) the document keeps a link to its Intake request;" |
| feat.repository-add.scope.checks | in | every incoming file is checked: signed by every party that must sign, readable, and a single PDF, DOC or DOCX. A file that fails is not added, the person sees why, and nobody may override it | the Repository is the record of what was signed (dec.2026-11-12.only-signed-files-enter-with-no-override) | pm:request-2026-11-12-repository.md "Every file from an upload, SharePoint or Google Drive goes through these checks before it is added." · pm:request-2026-11-12-repository.md "and so no override option appears" |
| feat.repository-add.scope.duplicates | in | a file with the same name, counterparty and type as a document already there is still added, and numbered Name (1), Name (2) | a second signed copy is still a signed copy | pm:request-2026-11-12-repository.md "Its name gets a number, the way a computer names repeated downloads" |
| feat.repository-add.scope.progress | in | one card in the list's bottom-right corner, on the list only: "Uploading N files" (or "Importing N files from <source>"), Cancel, the time left, a bar and the current step's name with Show progress, no "Step <n> of 6"; a round × that hides the card until the batch ends; then "Processing completed" with what was added and what failed, or, when the card was hidden or the uploader is on another page, a top-right notice "Upload process completed · Check status". Each file is added as it passes but the list shows a batch's files together when it ends; Cancel takes back what the batch added; Upload is off while one runs | a bulk upload takes a while, and the person wants to know what got in | pm:request-2026-11-15-repository-upload-corner.md "Position: bottom-right corner of the Repository list, floating over it. It doesn’t move the list." · pm:request-2026-11-15-repository-upload-corner.md "Cancel: stops processing, closes the card and shows “Upload cancelled. Nothing was added.” Nothing from that upload is added." · pm:request-2026-11-18-repository-upload-together-and-notice.md "Add: while the batch runs, a round × on the card's top-right corner; its tooltip reads" · pm:request-2026-11-18-repository-upload-together-and-notice.md "Close. We'll notify once completed" · pm:request-2026-11-18-repository-upload-together-and-notice.md "but in the list view they would only be shown once whole processing is ending" |
| feat.repository-add.scope.failed-files-summary | in | View details on a finished card, or Show progress while it runs, opens Upload details: the failed files by reason, each reason marked and folded until opened, then the files still being checked, five at first. A file that could not be read is retried from its row or the footer's Retry, once only; the footer's Retry runs as a batch of its own; a file not signed by all parties never is | a scan that failed once often reads on a second try, and the person needs to see what did not get in | pm:request-2026-11-15-repository-upload-corner.md "Upload details window" · pm:request-2026-11-15-repository-upload-corner.md "No. No retry on the section, no retry on its files, and it is never included in Retry all." · pm:request-2026-11-18-repository-upload-together-and-notice.md "The files in process show the first five, then" · pm:request-2026-11-18-repository-upload-together-and-notice.md "View all N files" · pm:request-2026-11-18-repository-upload-together-and-notice.md ", which opens the full list in place;" · pm:request-2026-11-18-repository-upload-together-and-notice.md "goes back to five. The choice holds until the dialog is closed." · pm:request-2026-11-18-repository-upload-together-and-notice.md "They would be treated as a separate batch, the first processing should the add the ones already done." |
| feat.repository-add.scope.extraction | in | the name, counterparty, type, End date, Signed date and custom fields are read from the document, Renewal among the custom fields when the document says how it renews (dec.2026-11-18.renewal-is-only-a-custom-field); a value the document does not hold stays blank; a type below 50% confidence is Other | nobody should type in what the document already says | pm:request-2026-11-12-repository.md "If a value is not found in the document, the field stays blank." · pm:request-2026-11-12-repository.md "It becomes 'Other'" |
| feat.repository-add.scope.ongoing-sync | out | keeping a document in step with its file in SharePoint or Google Drive after it is copied in | planned for later; a file is copied in once | pm:request-2026-11-12-repository.md "There is no ongoing sync in this version." |
| feat.repository-add.scope.image-scans | out | JPG, PNG and TIFF scans as upload types | planned for later | pm:request-2026-11-12-repository.md "Image scans (JPG, PNG, TIFF) are not accepted in this version." |
| feat.repository-add.scope.docusign-outside-clavia | out | a one-time bring-in of signed DocuSign envelopes that were not sent from Clavia | not for now; upload them as files instead (Atlas LB-798) | pm:request-2026-11-14-repository-hitansh-answers.md "A" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.repository-add.step.upload | Upload, then Upload Files, then choose one file or many | screen.repository-upload-menu.upload-files | legal-repository-import.add-from-device |
| feat.repository-add.step.sharepoint | Upload, then SharePoint, pick files or a folder and confirm | screen.repository-sharepoint-picker.confirm | legal-repository-import.add-from-connection |
| feat.repository-add.step.google-drive | Upload, then Google Drive, pick files or a folder and confirm | screen.repository-google-drive-picker.confirm | legal-repository-import.add-from-connection |
| feat.repository-add.step.retry | in Upload details, retry a file that could not be read | screen.repository-upload-details.retry-file | legal-repository-import.retry |
| feat.repository-add.step.close-progress | cancel an upload while it is processing | screen.repository-upload-progress.cancel | n/a: it stops the batch and adds nothing |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.repository-add.work.signed-in-clavia | a status fetch finds an envelope from an Intake request fully signed, and its documents land, one per document, once | actor.docusign-connect | legal-repository-import.add-signed-in-clavia |
| feat.repository-add.work.recognise-text | the text of a scanned file is recognised for the checks and the reading | actor.ocr | legal-repository-import.check |
| feat.repository-add.work.signatures | each incoming file is checked for a signature from every party that must sign | actor.signature-check | legal-repository-import.check |
| feat.repository-add.work.type | the file is placed as one of the seven types, or Other | actor.type-matcher | legal-repository-import.check |
| feat.repository-add.work.fields | the counterparty, dates and custom fields, Renewal among them, are read from the file | actor.field-extractor | legal-repository-import.check |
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
