---
id: chg.2026-11-14.legal-repository-import-add-from-device
kind: change
title: Upload signed files from the computer into the Repository
slice: slice.legal-repository-import-add-from-device
status: open
---

# Upload signed files from the computer into the Repository

## 1. Why
Upload Files (feat.repository-add.scope.upload-files) is built on branch feat/repository-upload. Its action, its three edge rules and the Upload button were gap rows; the book's rows are right and keep their text, and the code now follows them, with two exceptions the code must still meet or the PM must decide: leaving before the whole choice is sent drops the sent files too (d.04), and the start message shows once the files are sent, not when they are chosen (d.03). The code also shows four screen states the book does not name (d.01, d.02, d.05, d.06).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-import.add-from-device | changed | part-6-vault/legal-repository-import/add-from-device.md | target text kept; the code must follow it; why: missing-action:legal-repository-import.add-from-device, t.03, t.07, t.08 |
| legal-repository-import.add-from-device.r.each-chosen-file-becomes-an-import | changed | part-6-vault/legal-repository-import/add-from-device.md | target text kept; the code must follow it; why: t.07, t.08, t.09, t.18 |
| legal-repository-import.add-from-device.r.the-start-message | changed | part-6-vault/legal-repository-import/add-from-device.md | target text kept; the code must follow it; the code shows the message only once the files are sent and imported, with Sending lines before, and counts the files sent (d.03): open point o.03, a question for the PM, not a row this slice adds; why: t.10, t.11, d.03 |
| legal-repository-import.add-from-device.r.one-file-reads-uploading-1-file | changed | part-6-vault/legal-repository-import/add-from-device.md | target text kept; the code must follow it; why: missing-action:legal-repository-import.add-from-device.r.one-file-reads-uploading-1-file, t.12 |
| legal-repository-import.add-from-device.r.a-second-upload-while-one-runs | changed | part-6-vault/legal-repository-import/add-from-device.md | target text kept; the code must follow it; why: missing-action:legal-repository-import.add-from-device.r.a-second-upload-while-one-runs, t.13 |
| legal-repository-import.add-from-device.r.leaving-while-files-are-sent | changed | part-6-vault/legal-repository-import/add-from-device.md | target text kept; the code must follow it: today leaving before the whole choice is sent imports nothing of it, the sent files included (d.04), so the code changes; why: missing-action:legal-repository-import.add-from-device.r.leaving-while-files-are-sent, t.14, t.15, d.04 |
| legal-repository-import.add-from-device.t.upload-files | changed | part-6-vault/legal-repository-import/add-from-device.md | target text kept; its match becomes yes at write-back; why: t.03 |
| legal-repository-import.add-from-device.t.started | changed | part-6-vault/legal-repository-import/add-from-device.md | target text kept; its match becomes yes at write-back; why: t.10 |
| legal-repository-import.add-from-device.t.started-one | changed | part-6-vault/legal-repository-import/add-from-device.md | target text kept; its match becomes yes at write-back; why: t.12 |
| legal-repository-import.add-from-device~legal-repository-import.l.started-by | changed | part-6-vault/legal-repository-import/add-from-device.md | target text kept; the code must follow it; why: t.08 |
| legal-repository-import.s.in-process | changed | part-6-vault/legal-repository-import/00-about.md | target text kept; the code must follow it; why: t.08 |
| legal-repository-import.l.started-by | changed | part-6-vault/legal-repository-import/00-about.md | target text kept; the code must follow it; why: t.08 |
| legal-repository-import.r.only-single-pdf-doc-or-docx-files | changed | part-6-vault/legal-repository-import/00-about.md | target text kept; the code must follow it; a file of another type chosen anyway is skipped and counted (d.02): open point o.02, a question for the PM, not a row this slice adds; why: t.04, t.05, d.02 |
| legal-repository-import.r.no-limit-on-files-or-size | changed | part-6-vault/legal-repository-import/00-about.md | target text kept; the code must follow it; why: t.06 |
| kind.legal-repository-source.device-upload | changed | part-6-vault/kinds-legal-repository-source.md | target text kept; the code must follow it; why: t.20 |
| screen.repository-list.upload | changed | screens/part-6-vault.md | target text kept; the code must follow it; Upload drawn off while the uploader starts (d.01): open point o.01, a question for the PM, not a row this slice adds; why: missing-screen-control:screen.repository-list.upload, t.01, t.02, d.01 |
| screen.repository-upload-menu.upload-files | changed | screens/part-6-vault.md | target text kept; the code must follow it; a file the uploader could not send and a refused add-files show "Could not be uploaded" (d.05, d.06): open point o.05, a question for the PM, not a row this slice adds; why: t.03, t.16, t.17, d.05, d.06 |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.legal-repository-import-add-from-device
why: Upload Files makes one In process import per chosen file, in one batch, as the action and its rules say
decisions: []
added: []
changed: [legal-repository-import.add-from-device, legal-repository-import.add-from-device.r.each-chosen-file-becomes-an-import, legal-repository-import.add-from-device.r.the-start-message, legal-repository-import.add-from-device.r.one-file-reads-uploading-1-file, legal-repository-import.add-from-device.r.a-second-upload-while-one-runs, legal-repository-import.add-from-device.r.leaving-while-files-are-sent, legal-repository-import.add-from-device.t.upload-files, legal-repository-import.add-from-device.t.started, legal-repository-import.add-from-device.t.started-one, legal-repository-import.add-from-device~legal-repository-import.l.started-by, legal-repository-import.s.in-process, legal-repository-import.l.started-by, legal-repository-import.r.only-single-pdf-doc-or-docx-files, legal-repository-import.r.no-limit-on-files-or-size, kind.legal-repository-source.device-upload, screen.repository-list.upload, screen.repository-upload-menu.upload-files]
removed: []
```

```page
id: legal-repository-import.add-from-device
thing: legal-repository-import
verb: create
touches: [legal-repository-import.l.started-by]
writes_fields: [legal-repository-import.f.file-name, legal-repository-import.f.source, legal-repository-import.f.batch, legal-repository-import.f.state, legal-repository-import.f.file, legal-repository-import.f.started-by, legal-repository-import.f.created-on]
writes_history: []
edits_kinds: []
```

### part-6-vault/legal-repository-import/add-from-device.md, 2. Rules

#### legal-repository-import.add-from-device.r.each-chosen-file-becomes-an-import · Each chosen file becomes one In process import
**When** a Legal user chooses one or more files in the computer's file chooser that "Upload Files" opened, **the system shall** make one import for each file, In process, with source Device upload, the file's own name, the person as the one who started it, and one batch shared by every file of that choice, and shall start legal-repository-import.check for each.

#### legal-repository-import.add-from-device.r.the-start-message · A message says the upload has started
**When** the files are chosen, **the system shall** show the message "Uploading N files. They show as In process until done.", N being the number of files chosen, through the app's one message area.

#### legal-repository-import.add-from-device.r.one-file-reads-uploading-1-file · One file reads "Uploading 1 file"
**When** only one file is chosen or picked, **the system shall** word the start message "Uploading 1 file. It shows as In process until done." and title the progress card "Uploading 1 file", in the singular, and use the plural for any other number.

#### legal-repository-import.add-from-device.r.a-second-upload-while-one-runs · A second upload while one runs is a batch of its own
**While** a batch is still being checked, **when** the same Legal user uploads more files, **the system shall** make the new files a batch of their own, with a progress card of their own, and leave the first batch running.

#### legal-repository-import.add-from-device.r.leaving-while-files-are-sent · Leaving while files are still being sent
**If** the person leaves or reloads the page while some chosen files are still being sent from their computer, **then the system shall** first warn them in the browser; if they leave, the files already sent go on through the checks, and the files not yet sent are dropped with no import.

### part-6-vault/legal-repository-import/add-from-device.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-repository-import.add-from-device.t.upload-files | screen.repository-upload-menu.upload-files | Upload Files | not built yet, so nothing shows today; once built, the computer's own file chooser opens, and the files chosen each become an import | legal-repository-import.add-from-device.r.each-chosen-file-becomes-an-import | no |
| legal-repository-import.add-from-device.t.started | screen.repository-upload-menu.upload-files | Uploading N files. They show as In process until done. | not built yet, so nothing shows today; once built, each file is an In process import, shown at the top of the uploader's list only | legal-repository-import.add-from-device.r.the-start-message | no |
| legal-repository-import.add-from-device.t.started-one | screen.repository-upload-menu.upload-files | Uploading 1 files. They show as In process until done. (the request's words with N = 1) | not built yet, so nothing shows today; once built, one file reads in the singular, "Uploading 1 file. It shows as In process until done." | legal-repository-import.add-from-device.r.one-file-reads-uploading-1-file | no |

### part-6-vault/legal-repository-import/add-from-device.md, 4. Ripple

| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-repository-import.add-from-device~legal-repository-import.l.started-by | legal-repository-import.l.started-by | keep | the person who chose the files is not changed; each new import names them, so only they see its In process row | legal-repository-import.add-from-device.r.each-chosen-file-becomes-an-import | decided | see legal-repository-import.add-from-device.r.each-chosen-file-becomes-an-import |

### part-6-vault/legal-repository-import/00-about.md, 3. States

| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| legal-repository-import.s.in-process | In process | the file is in and its checks are running; it cannot be opened yet | `state = in-process` | legal-repository-import.add-from-device; legal-repository-import.add-from-connection; legal-repository-import.add-signed-in-clavia; legal-repository-import.retry, as a new import for a file Not added as unreadable | legal-repository-import.check | no | pm:request-2026-11-12-repository.md "marker; the other cells stay blank." |

### part-6-vault/legal-repository-import/00-about.md, 6. Links it stores

| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-repository-import.l.started-by | n/a: a platform user of the tenant, which is not a record of this app and has no page | `startedBy` | one | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | n/a: an import is never copied | pm:request-2026-11-12-repository.md "Only the uploader sees them, always at the top" |

### part-6-vault/legal-repository-import/00-about.md, 9. Always-true rules

#### legal-repository-import.r.only-single-pdf-doc-or-docx-files · Only single PDF, DOC or DOCX files come in
**The system shall** accept only single PDF, DOC or DOCX files: the computer's file chooser offers no other type, and from a SharePoint or Google Drive folder only its accepted files are considered, never the folder itself or another type.

#### legal-repository-import.r.no-limit-on-files-or-size · An upload has no limit on files or size
**The system shall** accept any number of files, of any total size, in one upload or pick.

### part-6-vault/kinds-legal-repository-source.md, 2. Kinds

| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-repository-source.device-upload | `device-upload` | Device upload | planned | legal-repository-import.add-from-device | n/a: it is a value on the record and stores no id | no | n/a: a stored value is not a trigger | pm:request-2026-11-12-repository.md "uploaded from a computer." |

### screens/part-6-vault.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-list.upload | Upload | ours: the header row, on the right; the page's only primary button | no action: opens screen.repository-upload-menu | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "the page's only primary button. It opens a menu:" |
| screen.repository-upload-menu.upload-files | Upload Files | ours: the Upload menu, first item | legal-repository-import.add-from-device | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "opens the computer's own file chooser straight away." |

