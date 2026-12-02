---
id: chg.2026-11-29.lb-1276-playbook-download-docx
kind: change
title: A Playbooks row's Download saves a Word .docx
slice: slice.lb-1276-playbook-download-docx
status: open
---

# A Playbooks row's Download saves a Word .docx

## 1. Why
LB-1276 (the automated QA run of 2026-11-28, case qa.flow.playbooks-list.download-owner-gets-current):
the row's Download saved one file named `…-dl-1.doc` of type `application/msword`, an HTML document, where
the case expects one `.docx`. Engineering decided on 2026-11-29 (Harshal Kotti) that the file is a Word
`.docx` holding the same sections, clauses, positions and fallbacks (dec.2026-11-29.a-playbook-download-is-a-docx).
This is a code error: the book row now says the file's kind, and the code follows it (t.01, t.02, d.01).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version | changed | part-2-playbooks/obj-lb-playbook/00-about.md | the file is a Word `.docx`, still of the playbook as it reads now for its owner and of the published version for anyone else; why: dec.2026-11-29.a-playbook-download-is-a-docx, t.01, d.01 |
| feat.playbooks-list.step.download | changed | part-2-playbooks/feature-playbooks-list.md | the step downloads the playbook as a Word `.docx` file; why: dec.2026-11-29.a-playbook-download-is-a-docx, t.02, d.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-29.lb-1276-playbook-download-docx
why: a row's Download saved an HTML .doc of type application/msword; the book row now says a Word .docx, decided by engineering, and the code builds one with jszip
decisions: [dec.2026-11-29.a-playbook-download-is-a-docx]
added: []
changed: [obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version, feat.playbooks-list.step.download]
removed: []
```

### part-2-playbooks/obj-lb-playbook/00-about.md, 9. Always-true rules

#### obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version · A row's Download gives the owner the current draft and anyone else the published version
**The system shall** build, for Download on a Playbooks list row, a Word `.docx` file of the playbook as it reads now when the person is its owner, and of its published version for anyone else; when there is no published version to give, it says "Couldn't download this playbook. Try again." and saves nothing.

### part-2-playbooks/feature-playbooks-list.md, 3. How a user does it

| id | step | screen control | action |
|---|---|---|---|
| feat.playbooks-list.step.download | download it as a Word `.docx` file | screen.playbooks-list-screen.download | n/a: the browser builds the file and writes nothing |
