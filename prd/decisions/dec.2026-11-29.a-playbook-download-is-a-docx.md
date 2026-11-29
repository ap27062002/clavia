---
id: dec.2026-11-29.a-playbook-download-is-a-docx
kind: decision
title: A Playbooks row's Download gives a Word .docx
status: agreed
---

# A Playbooks row's Download gives a Word .docx

## 1. Question
A row's Download says it gives "a Word file" (obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version).
The code builds an HTML string, names it `.doc` and saves it as `application/msword`. The automated QA case
`qa.flow.playbooks-list.download-owner-gets-current` expects one `.docx` file, and found `…-dl-1.doc` of type
`application/msword` instead (prd-work/qa/findings.md). Which file does the row's Download give?

## 2. Choice

```decision
id: dec.2026-11-29.a-playbook-download-is-a-docx
question: What file does Download on a Playbooks list row give: the HTML .doc the code makes today, or a Word .docx?
options: [a Word .docx: the same sections, clauses, positions and fallbacks, named <playbook>.docx and saved as the WordprocessingML type | the HTML .doc of today, kept as it is]
chosen: a Word .docx: the same sections, clauses, positions and fallbacks, named <playbook>.docx and saved as the WordprocessingML type
reason: engineering decided it on 2026-11-29 (Harshal Kotti, Atlas LB-1276): "the Playbook download gives a `.docx` file, the kind Word makes today. It holds the same sections, clauses, positions and fallbacks as now". The QA run's finding says the row saved "one file named '...-dl-1.doc', type application/msword... NOT a .docx". The rule's own words do not change beyond the file's kind, and no person needs to answer
door: two-way
decided_by: engineering
date: 2026-11-29
answers: []
changes: [obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version]
may_change_if: the PM wants the row's Download to give the HTML .doc again
```

## 3. Why
**Not a one-way door.** Nothing is stored, sent or deleted: the browser builds the file from the playbook it
already read, and the words are undone by changing them back.

**What a `.docx` is.** A zip of XML parts Word opens, with `word/document.xml` holding the body. The same
sections, each clause's number and title, its covers, starting position, drafting, fallbacks, not-acceptable
and drafting lines, and the same name, in the same order, are written as the document's paragraphs; the title
and the section headings carry the file's own styles. The file is named `<playbook>.docx` and saved as
`application/vnd.openxmlformats-officedocument.wordprocessingml.document`.

**What is kept.** The rule's own case is unchanged: the owner gets the playbook as it reads now, anyone else
the version published, and no published version means "Couldn't download this playbook. Try again." with
nothing saved. How the row's menu mounts the download and how the two reads work are untouched.
