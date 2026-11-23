---
id: chg.2026-11-23.upload-busy-says-so
kind: change
title: A second upload while one runs says so, in words that fit another tab
slice: slice.legal-repository-import-upload-busy-says-so
status: open
skill_version: git:746d10f06 files:882d9a07
---

# A second upload while one runs says so, in words that fit another tab

## 1. Why
Hitansh Chandra (QA, Atlas LB-996) uploaded in the Repository while another upload of the same
person already ran in another tab. The server refused the choice with `busyBatch`; the file was
dropped with no clear word, the card switched to the other upload with the server's words in small
red text, and Upload's tooltip asked her to wait for "your" upload or cancel it. The book keeps
Upload off while a batch runs, but names no tooltip and has no case for a second upload that still
reaches the app from a tab that has not caught up. This is a DRAFT: the words come from the QA
ticket, not from the PM team, and wait on the PM team's confirmation (today.md o.01). Nothing here
is a PM decision.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-import.add-from-device.r.a-second-upload-while-one-runs | changed | part-6-vault/legal-repository-import/add-from-device.md | names Upload's tooltip while the card shows, and says a second upload that still gets through sends nothing and shows the same words as a toast, with the card on the running upload; the words are a draft from the QA ticket, decided in decide-cases o.01; the later-part case is decided in decide-cases o.03; why: rule-differs:legal-repository-import.add-from-device.r.a-second-upload-while-one-runs.upload-busy-says-so, d.01, d.02, d.03 |
| legal-repository-import.add-from-device.t.upload-busy | added | part-6-vault/legal-repository-import/add-from-device.md | the tooltip and toast words, as screen text that must match; a draft from the QA ticket, decided in decide-cases o.01; why: request, d.01, d.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-23.upload-busy-says-so
why: QA, Atlas LB-996 - an upload made while another of the same person runs in another tab was dropped with no clear word, and the book names no tooltip and no refusal case
decisions: []
added: [legal-repository-import.add-from-device.t.upload-busy]
changed: [legal-repository-import.add-from-device.r.a-second-upload-while-one-runs]
removed: []
bug: bug.upload-busy-no-clear-word
```

### part-6-vault/legal-repository-import/add-from-device.md, 2. Rules

#### legal-repository-import.add-from-device.r.a-second-upload-while-one-runs · Upload is off while a batch is processing
**While** a batch is processing, **the system shall** turn Upload off for its uploader, for Upload Files, SharePoint and Google Drive alike, until the batch ends, so a second upload cannot start; while the batch's card shows, Upload's tooltip reads "Another upload is in progress. Try again once it's done." (draft words from the QA ticket, decided in decide-cases o.01); **if** a second upload still gets through, from a tab or a device that has not yet read the running upload, **then the system shall** upload none of its files, show the same words as a toast, and show the running upload's card, with Cancel; Upload turns on again when the card reads "Processing completed" or Cancel stops the batch.

### part-6-vault/legal-repository-import/add-from-device.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-repository-import.add-from-device.t.upload-busy | screen.repository-list.upload | Another upload is in progress. Try again once it's done. (draft, decided in decide-cases o.01) | Upload's tooltip while a batch runs and its card shows; the same words show as a toast when a second upload still gets through, and none of its files is uploaded | legal-repository-import.add-from-device.r.a-second-upload-while-one-runs | yes |
