---
id: cases.legal-repository-import-upload-card-hides-and-notifies
kind: cases
slice: slice.legal-repository-import-upload-card-hides-and-notifies
change: chg.2026-11-19.upload-card-hides-and-notifies-build
status: draft
skill_version: git:746d10f06 files:882d9a07
---

# Cases: slice.legal-repository-import-upload-card-hides-and-notifies

## 1. What changes
LB-906 builds the upload card's ×, the upload notice and Upload details' new layout as the book has them since 18 Nov
After the change the upload card can be hidden with its × until the batch ends, a notice shows when a batch ends out of the card's sight, and Upload details takes its fixed-height layout; all of it is page state in RepositoryUploadsProvider, with no backend, link or activity-row change.
o.01 is two-way: per legal-repository-import.r.hiding-the-card a hidden card stays hidden until the batch ends, also after a reload; the page keeps only the server batch's id and a yes/no hide flag in the browser, dropped when the batch ends, with no file name, no server call and nothing new on the server (hp.hide-and-notice-keyed-by-batch). After a reload once the batch has ended, the server rebuilds the finished card for the list and no notice shows (legal-repository-import.check.k.end-after-a-reload).
o.02 is two-way: "any page" means the pages inside the Shell, where RepositoryUploadsProvider holds the upload; on a route outside it no notice shows, and back in the Shell the finished card is rebuilt from the server's status without a notice (legal-repository-import.check.k.end-outside-the-shell); a layout scope only.
o.03 is two-way: the look values (Show progress 11.5 px #6B6862, Cancel border #E8E4DF, the green tick) are built from the PM's LB-906 design comment; the screen rows lacking them is a book gap for write-prd, not a door.
o.04 is two-way: a batch the Timer ends raises the notice like any other end when a page is watching; the notice is in-app only and sends nothing outside the app.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-repository-import.add-from-device | legal-repository-import | create | added by S2: the card, its ×, its hide-until-end and the notice show the progress of the batch this action starts (legal-repository-import.r.progress-is-one-card-per-batch, legal-repository-import.r.hiding-the-card); the book names no action on these thing rules | yes |
| legal-repository-import.add-from-connection | legal-repository-import | create | added by S2: a SharePoint or Google Drive batch shows the same card, × and notice ("Importing N files from <source>", legal-repository-import.r.progress-is-one-card-per-batch) | yes |
| legal-repository-import.check | legal-repository-import | domain | added by S2: the batch ends when check finishes its last file, which turns the card to Processing completed or raises the notice (legal-repository-import.r.the-upload-notice), and Upload details shows its step and its failed files by reason (legal-repository-import.r.the-failed-files-summary-words) | yes |
| legal-repository-import.retry | legal-repository-import | domain | added by S2: Retry in Upload details runs from the finished card that a closed notice leaves on the list (legal-repository-import.r.the-upload-notice "so its failed files can still be retried"), and its end sets the subtitle "Every file that failed has now been added." (legal-repository-import.r.the-failed-files-summary-words) | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-repository-import.add-from-device~legal-repository-import.l.started-by | ripple | legal-repository-import.l.started-by | keep | keep | the × only hides the card in the page and sends no close or ack call (hp.x-must-not-ack), so the uploader id on each import stays until the card's Close, as legal-repository-import.l.started-by has it | none | two-way | see legal-repository-import.l.started-by |
| legal-repository-import.add-from-connection~legal-repository-import.l.started-by | ripple | legal-repository-import.l.started-by | keep | keep | a SharePoint or Google Drive batch's × hides the card the same way and sends no close or ack call (hp.x-must-not-ack), so the uploader id on each import stays until the card's Close | none | two-way | see legal-repository-import.l.started-by |
| legal-repository-import.check~legal-repository-import.l.document | ripple | legal-repository-import.l.document | keep | keep | how check links a passed file to its Repository document is not part of this change (its backend half is outside the slice); the card, notice and Upload details only read the batch's end and its failed files | none | two-way | see legal-repository-import.l.document |
| legal-repository-import.retry~legal-repository-import.l.started-by | ripple | legal-repository-import.l.started-by | keep | keep | Retry is now also reached from the finished card a closed notice leaves on the list and stays the uploader's own; with two browser tabs a Close in one clears the uploader id and the other tab's Retry is refused (legal-repository-import.check.k.two-browser-tabs), which is the link working as the book has it | none | two-way | see legal-repository-import.l.started-by |

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-repository-import.add-from-device~legal-repository-import.history.none | history | legal-repository-import.history.none | copies nothing; personal none | keep | hiding the card and showing the notice are screen states only; an upload from the device still writes no activity row, as legal-repository-import.history.none says | none | two-way | see legal-repository-import.history.none |
| legal-repository-import.add-from-connection~legal-repository-import.history.none | history | legal-repository-import.history.none | copies nothing; personal none | keep | a connection import shows the same card and notice from screen state only and still writes no activity row, as legal-repository-import.history.none says | none | two-way | see legal-repository-import.history.none |
| legal-repository-import.check~legal-repository-import.history.none | history | legal-repository-import.history.none | copies nothing; personal none | keep | the batch's end now raises the notice or turns the card to Processing completed in the page alone; check still writes no activity row, as legal-repository-import.history.none says | none | two-way | see legal-repository-import.history.none |
| legal-repository-import.retry~legal-repository-import.history.none | history | legal-repository-import.history.none | copies nothing; personal none | keep | Retry from the reached-again finished card and its new subtitle write no activity row, as legal-repository-import.history.none says | none | two-way | see legal-repository-import.history.none |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-repository-import.add-from-device.k.reload-while-hidden | other | legal-repository-import.r.hiding-the-card | the card stays hidden until the batch ends; silent on a reload | keep | per o.01's default and legal-repository-import.r.hiding-the-card the card stays hidden after a reload until the batch ends: the page keeps, in the browser only, the server batch's id with a yes/no hide flag (hp.hide-and-notice-keyed-by-batch), dropped when the batch ends; nothing on the server changes | none | two-way | fe:clavia/repository/RepositoryUploads.tsx "phase: a.done ? 'done' : 'checking'," |
| legal-repository-import.check.k.end-after-a-reload | other | legal-repository-import.r.the-upload-notice | after a reload it does not show again (Ours note) | keep | after a reload the server still returns an ended batch whose card is not closed, with its not-added lines kept until the Close, so the page rebuilds it as the finished card, which shows the next time the uploader is on the Repository list; a rebuilt end was not watched by the page, so it raises no notice, as the Ours note of legal-repository-import.r.the-upload-notice says; a hidden batch that ends after the reload while a Shell page watches it raises the notice, since the browser's hide flag names the batch (o.01) | none | two-way | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "else their newest card not yet closed" |
| legal-repository-import.check.k.end-on-another-shell-page | other | legal-repository-import.r.the-upload-notice | the notice shows on any page or tab of the app other than the Repository list | keep | the notice shows on any Shell page, so RepositoryUploadsProvider must boot the upload engine itself whenever the uploader has a batch running, not only when the Repository screen asks for it (hp.notice-needs-a-watcher-on-every-shell-page) | none | two-way | fe:clavia/repository/uploadsContext.ts "called by the Repository screen, so nobody else boots it" |
| legal-repository-import.check.k.end-outside-the-shell | other | legal-repository-import.r.the-card-shows-on-the-list-only | any page or tab of the app | keep | per o.02's default only pages inside the Shell count: on a route outside it (/assistant/draft/:id, /word/*, /intake/:id/<what>, the requester view, playbook details) the provider is unmounted and no notice shows; on coming back into the Shell the card is rebuilt from the server's status as finished and raises no notice, and shows on the Repository list (hp.pages-outside-the-shell) | none | two-way | fe:App.tsx "element={<PlaybookDetailsPage />}" |
| legal-repository-import.check.k.two-browser-tabs | other | legal-repository-import.r.the-upload-notice | once per batch; silent on browser tabs | keep | each browser tab acts alone: the Ours note of legal-repository-import.r.the-upload-notice says the notice lives in the page that started the batch and watches it, so once per batch holds per watching page, and the PM's "page / tab on platform" names the app's own tabs; each watching tab raises its own notice and the × hides that tab's card only; a Close in one tab ends the batch for the other, whose Retry is then refused and says why in a message (hp.two-browser-tabs) | none | two-way | fe:clavia/repository/RepositoryUploads.tsx "toast.error(answer.error)" |
| legal-repository-import.add-from-device.k.upload-while-hidden | other | legal-repository-import.add-from-device.r.a-second-upload-while-one-runs | Upload is off while a batch runs; silent on what it says once the card is hidden | keep | Upload stays off until the batch ends as legal-repository-import.add-from-device.r.a-second-upload-while-one-runs says; only its tooltip words change, recommended: an upload is still running and a notice will say when it ends, with no way back to the card (q.legal-repository-import-upload-while-the-card-is-hidden). Decided: dec.2026-11-19.upload-off-while-the-card-is-hidden. | q.legal-repository-import-upload-while-the-card-is-hidden | two-way | fe:clavia/repository/RepositoryListScreen.tsx "'Wait until your upload finishes, or cancel it.'" |
| legal-repository-import.add-from-device.k.over-a-waiting-finished-card | other | legal-repository-import.r.the-upload-notice | silent | keep | Upload sits on the Repository list, where the waiting finished card already shows, so a new upload replaces it as Close would, the same as starting an upload over any finished card today; the uploader has the card and its failed files in sight before choosing | none | two-way | fe:clavia/repository/RepositoryUploads.tsx "a finished one is closed as Close would" |
| legal-repository-import.check.k.notice-up-on-the-list | other | legal-repository-import.r.the-upload-notice | the notice closes by × or status only; no notice while the card is open | keep | the notice stays until its × or status is pressed, as legal-repository-import.r.the-upload-notice says, so reaching the list by the rail leaves it beside the finished card; status there closes the notice on the page already open, and if the card was closed first, status only closes the notice | none | two-way | see legal-repository-import.r.the-upload-notice |
| legal-repository-import.check.k.notice-closed-on-the-list | other | legal-repository-import.r.the-upload-notice | × leaves the finished card for the next time the uploader is on the list | keep | hidden on the list, status clears the hide and shows the finished card on the page already open (legal-repository-import.x.the-notice-on-the-list); the notice's × there also shows it at once, because legal-repository-import.r.hiding-the-card holds the card back only until the batch ends, when the notice takes its place, so once the notice is closed nothing holds the card back and the uploader is already on the Repository list | none | two-way | fe:clavia/Shell.tsx "navigate(item.to)" |
| legal-repository-import.check.k.end-under-upload-details | other | legal-repository-import.r.the-upload-notice | silent | keep | Show progress opens from a card that is open, not hidden, so the end counts as the card open: no notice, the card turns to Processing completed under the dialog, and the dialog stays open with its folds and View all choice | none | two-way | fe:clavia/repository/UploadCornerCard.tsx "if (b.phase !== 'done') {" |
| legal-repository-import.check.k.end-on-a-document-page | other | legal-repository-import.r.the-card-shows-on-the-list-only | the card on the list only, the notice on any other page | keep | a document's details page is not the Repository list, so a batch that ends there raises the notice, and the card shows when the uploader is back on the list; the list test is the list's own path, not a /repository prefix (hp.document-page-is-not-the-list) | none | two-way | fe:App.tsx "<RepositoryDocumentPage />" |
| legal-repository-import.check.k.read-fails-while-hidden | other | legal-repository-import.r.hiding-the-card | silent | keep | the book and the code do not say where a status read error or a refused later part shows once the card is hidden; recommended: a refused part brings the card back with its reason, and a failed read stays silent while polling goes on (q.legal-repository-import-an-error-while-the-card-is-hidden). Decided: dec.2026-11-19.an-error-while-the-card-is-hidden. | q.legal-repository-import-an-error-while-the-card-is-hidden | two-way | fe:clavia/repository/RepositoryUploads.tsx "a failed read stops nothing: the card says why" |
| legal-repository-import.retry.k.row-retry-end | other | legal-repository-import.r.the-upload-notice | a retry is a batch of its own; a row retry adds its file as soon as it passes | keep | a file retried from its row stays in the finished batch, whose card has no ×, so its result raises no notice and shows on that row the next time the uploader is on the Repository list (hp.cancel-and-row-retry-ends) | none | two-way | fe:clavia/repository/RepositoryUploads.tsx "in the same batch, the result on each row" |
| legal-repository-import.add-from-device.k.focus-after-hide | other | screen.repository-upload-progress.hide | silent on keyboard and focus | keep | legal-repository-document.r.the-keys-the-request-does-not-give sends focus back to the opening control, but Upload is off and cannot take focus while the batch runs, so the book does not settle where focus goes after the ×; the notice takes no focus and Tab reaches its status and × (q.legal-repository-import-focus-after-the-card-hides). Decided: dec.2026-11-19.focus-after-the-card-hides. | q.legal-repository-import-focus-after-the-card-hides | two-way | fe:clavia/repository/RepositoryListScreen.tsx "disabled={!ready}" |

## 8. Questions

```question
id: q.legal-repository-import-upload-while-the-card-is-hidden
blocks: [legal-repository-import.add-from-device.k.upload-while-hidden]
ask: While a batch is processing, Upload is off for its uploader and its tooltip reads "Wait until your upload finishes, or cancel it." Once the card is hidden with its ×, Cancel is out of reach until the batch ends, and nothing on the list says a batch still runs. What does the off Upload say, and is there a way back to the card?
options: [Upload stays off and its tooltip says an upload is still running and a notice will say when it ends, with no way back to the card | Upload stays off with today's tooltip | pressing the off Upload brings the hidden card back, with Cancel]
recommended: Upload stays off and its tooltip says an upload is still running and a notice will say when it ends, with no way back to the card
default_if_no_answer: Upload stays off and its tooltip says an upload is still running and a notice will say when it ends, with no way back to the card
door: two-way
level: main
who: [product]
status: answered
answer: Upload stays off and its tooltip says an upload is still running and a notice will say when it ends, with no way back to the card (dec.2026-11-19.upload-off-while-the-card-is-hidden)
```

```question
id: q.legal-repository-import-an-error-while-the-card-is-hidden
blocks: [legal-repository-import.check.k.read-fails-while-hidden]
ask: The card is the only place a failed status read or a refused later part of an upload shows its reason. Once the uploader hides the card with its ×, where do these show?
options: [a refused part brings the hidden card back with its reason, and a failed read stays silent while the page keeps reading | both bring the hidden card back with the reason | neither shows until the batch ends and the notice comes]
recommended: a refused part brings the hidden card back with its reason, and a failed read stays silent while the page keeps reading
default_if_no_answer: a refused part brings the hidden card back with its reason, and a failed read stays silent while the page keeps reading
door: two-way
level: edge
who: [product]
status: answered
answer: a refused part brings the hidden card back with its reason, and a failed read stays silent while the page keeps reading, until reads have failed for 1 minute in a row, when the card comes back with the read error (dec.2026-11-19.an-error-while-the-card-is-hidden)
```

```question
id: q.legal-repository-import-focus-after-the-card-hides
blocks: [legal-repository-import.add-from-device.k.focus-after-hide]
ask: The × hides the card that holds the keyboard focus, and Upload, the control that opened it, is off while the batch runs. Where does focus go after the ×?
options: [to the Repository list's page heading | to the list's search box | to the first row of the list]
recommended: to the Repository list's page heading
default_if_no_answer: to the Repository list's page heading
door: two-way
level: edge
who: [product]
status: answered
answer: to the Repository list's page heading (dec.2026-11-19.focus-after-the-card-hides)
```
