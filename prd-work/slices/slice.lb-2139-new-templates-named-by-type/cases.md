---
id: cases.lb-2139-new-templates-named-by-type
kind: cases
slice: slice.lb-2139-new-templates-named-by-type
change: chg.2026-12-03.new-templates-are-named-by-type
status: draft
skill_version: git:48f782012 files:eb4dcc75
---

# Cases: slice.lb-2139-new-templates-named-by-type

## 1. What changes
A new template made in Describe, Upload or Extract is named by its type's short name and the word Template ("Mutual NDA Template"), with the next number when the name is taken by any template not being deleted, of any status ("Mutual NDA Template (2)"); a template filed under Other keeps its flow's name (Vinay Khatri, 2026-12-03, Atlas LB-2139, dec.2026-12-03.new-templates-are-named-by-type).
Only the name a template is first given changes: no stored shape, link, history row or Publish check changes, and templates already made keep their names.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.upload-group-and-name | legal-template | domain | chg names legal-template.upload-group-and-name.x.two-msa-files-make-two-msa-templates | yes |
| legal-template.describe-name-and-use-files | legal-template | domain | its page points at conv.template-drafting.r.how-the-name-is-set | yes |
| legal-template.extract-build-and-reply | legal-template | domain | its page points at conv.template-drafting.r.how-the-name-is-set | yes |
| legal-template.start-describing | legal-template | create | its page points at conv.template-drafting.r.how-the-name-is-set | yes |
| legal-template.start-extracting | legal-template | domain | its page points at conv.template-drafting.r.how-the-name-is-set | yes |
| legal-template.start-reworking-with-chat | legal-template | domain | its page points at conv.template-drafting.r.how-the-name-is-set | yes |
| legal-template.start-uploading | legal-template | domain | its page points at conv.template-drafting.r.how-the-name-is-set | yes |
| legal-template.take-a-new-version-from-a-file | legal-template | domain | its page points at conv.template-drafting.r.a-taken-name-gets-a-number | yes |
| legal-template.extract-check-the-contracts | legal-template | domain | chg names legal-template.extract-check-the-contracts.x.four-msas | yes |
| legal-template.describe-read-the-ask | legal-template | domain | chg names legal-template.describe-read-the-ask.x.an-msa-for-germany | yes |
| legal-template.describe-use-the-question-sets | legal-template | domain | chg names legal-template.describe-use-the-question-sets.x.questions-mutual-nda | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.upload-group-and-name.k.json-legal-request-templateids | json-id | legal-request | legal-request keeps legal-template ids inside JSON at templateIds[]; the book has no link row | keep | only the name a new template is first given changes; the template id a request keeps in templateIds[] is not touched (dec.2026-12-03.new-templates-are-named-by-type) | none | two-way | see dec.2026-12-03.new-templates-are-named-by-type |
| legal-template.describe-name-and-use-files.k.json-legal-request-templateids | json-id | legal-request | legal-request keeps legal-template ids inside JSON at templateIds[]; the book has no link row | keep | only the name a new template is first given changes; the template id a request keeps in templateIds[] is not touched (dec.2026-12-03.new-templates-are-named-by-type) | none | two-way | see dec.2026-12-03.new-templates-are-named-by-type |
| legal-template.extract-build-and-reply~legal-template.l.owner | ripple | legal-template.l.owner | keep | keep | only the new template's name changes; who owns it, its chat and its versions stay linked as before (dec.2026-12-03.new-templates-are-named-by-type) | none | two-way | see dec.2026-12-03.new-templates-are-named-by-type |
| legal-template.extract-build-and-reply~legal-template.l.conversation | ripple | legal-template.l.conversation | keep | keep | only the new template's name changes; who owns it, its chat and its versions stay linked as before (dec.2026-12-03.new-templates-are-named-by-type) | none | two-way | see dec.2026-12-03.new-templates-are-named-by-type |
| legal-template.extract-build-and-reply.k.json-legal-request-templateids | json-id | legal-request | legal-request keeps legal-template ids inside JSON at templateIds[]; the book has no link row | keep | only the name a new template is first given changes; the template id a request keeps in templateIds[] is not touched (dec.2026-12-03.new-templates-are-named-by-type) | none | two-way | see dec.2026-12-03.new-templates-are-named-by-type |
| legal-template.start-describing~legal-template.l.owner | ripple | legal-template.l.owner | keep | keep | only the new template's name changes; who owns it, its chat and its versions stay linked as before (dec.2026-12-03.new-templates-are-named-by-type) | none | two-way | see dec.2026-12-03.new-templates-are-named-by-type |
| legal-template.start-describing~legal-template.l.conversation | ripple | legal-template.l.conversation | keep | keep | only the new template's name changes; who owns it, its chat and its versions stay linked as before (dec.2026-12-03.new-templates-are-named-by-type) | none | two-way | see dec.2026-12-03.new-templates-are-named-by-type |
| legal-template.start-describing.k.json-legal-request-templateids | json-id | legal-request | legal-request keeps legal-template ids inside JSON at templateIds[]; the book has no link row | keep | only the name a new template is first given changes; the template id a request keeps in templateIds[] is not touched (dec.2026-12-03.new-templates-are-named-by-type) | none | two-way | see dec.2026-12-03.new-templates-are-named-by-type |
| legal-template.start-extracting.k.json-legal-request-templateids | json-id | legal-request | legal-request keeps legal-template ids inside JSON at templateIds[]; the book has no link row | keep | only the name a new template is first given changes; the template id a request keeps in templateIds[] is not touched (dec.2026-12-03.new-templates-are-named-by-type) | none | two-way | see dec.2026-12-03.new-templates-are-named-by-type |
| legal-template.start-reworking-with-chat~legal-template-version.l.template | ripple | legal-template-version.l.template | keep | keep | only the new template's name changes; who owns it, its chat and its versions stay linked as before (dec.2026-12-03.new-templates-are-named-by-type) | none | two-way | see dec.2026-12-03.new-templates-are-named-by-type |
| legal-template.start-reworking-with-chat.k.json-legal-request-templateids | json-id | legal-request | legal-request keeps legal-template ids inside JSON at templateIds[]; the book has no link row | keep | only the name a new template is first given changes; the template id a request keeps in templateIds[] is not touched (dec.2026-12-03.new-templates-are-named-by-type) | none | two-way | see dec.2026-12-03.new-templates-are-named-by-type |
| legal-template.start-uploading.k.json-legal-request-templateids | json-id | legal-request | legal-request keeps legal-template ids inside JSON at templateIds[]; the book has no link row | keep | only the name a new template is first given changes; the template id a request keeps in templateIds[] is not touched (dec.2026-12-03.new-templates-are-named-by-type) | none | two-way | see dec.2026-12-03.new-templates-are-named-by-type |
| legal-template.take-a-new-version-from-a-file~legal-template-version.l.template | ripple | legal-template-version.l.template | keep | keep | only the new template's name changes; who owns it, its chat and its versions stay linked as before (dec.2026-12-03.new-templates-are-named-by-type) | none | two-way | see dec.2026-12-03.new-templates-are-named-by-type |
| legal-template.take-a-new-version-from-a-file.k.json-legal-request-templateids | json-id | legal-request | legal-request keeps legal-template ids inside JSON at templateIds[]; the book has no link row | keep | only the name a new template is first given changes; the template id a request keeps in templateIds[] is not touched (dec.2026-12-03.new-templates-are-named-by-type) | none | two-way | see dec.2026-12-03.new-templates-are-named-by-type |
| legal-template.extract-check-the-contracts.k.json-legal-request-templateids | json-id | legal-request | legal-request keeps legal-template ids inside JSON at templateIds[]; the book has no link row | keep | only the name a new template is first given changes; the template id a request keeps in templateIds[] is not touched (dec.2026-12-03.new-templates-are-named-by-type) | none | two-way | see dec.2026-12-03.new-templates-are-named-by-type |
| legal-template.describe-read-the-ask.k.json-legal-request-templateids | json-id | legal-request | legal-request keeps legal-template ids inside JSON at templateIds[]; the book has no link row | keep | only the name a new template is first given changes; the template id a request keeps in templateIds[] is not touched (dec.2026-12-03.new-templates-are-named-by-type) | none | two-way | see dec.2026-12-03.new-templates-are-named-by-type |
| legal-template.describe-use-the-question-sets.k.json-legal-request-templateids | json-id | legal-request | legal-request keeps legal-template ids inside JSON at templateIds[]; the book has no link row | keep | only the name a new template is first given changes; the template id a request keeps in templateIds[] is not touched (dec.2026-12-03.new-templates-are-named-by-type) | none | two-way | see dec.2026-12-03.new-templates-are-named-by-type |

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.extract-build-and-reply~legal-template.history.created | history | legal-template.history.created | copies nothing; personal none | keep | the history row copies no name; it is written as before, only the template's first name differs (dec.2026-12-03.new-templates-are-named-by-type) | none | two-way | see dec.2026-12-03.new-templates-are-named-by-type |
| legal-template.extract-build-and-reply~legal-template.history.clavia-saved-a-version | history | legal-template.history.clavia-saved-a-version | copies legal-template-version.f.number; personal none | keep | the history row copies no name; it is written as before, only the template's first name differs (dec.2026-12-03.new-templates-are-named-by-type) | none | two-way | see dec.2026-12-03.new-templates-are-named-by-type |
| legal-template.start-describing~legal-template.history.created | history | legal-template.history.created | copies nothing; personal none | keep | the history row copies no name; it is written as before, only the template's first name differs (dec.2026-12-03.new-templates-are-named-by-type) | none | two-way | see dec.2026-12-03.new-templates-are-named-by-type |
| legal-template.start-describing~legal-template.history.clavia-saved-a-version | history | legal-template.history.clavia-saved-a-version | copies legal-template-version.f.number; personal none | keep | the history row copies no name; it is written as before, only the template's first name differs (dec.2026-12-03.new-templates-are-named-by-type) | none | two-way | see dec.2026-12-03.new-templates-are-named-by-type |
| legal-template.start-reworking-with-chat~legal-template.history.clavia-saved-a-version | history | legal-template.history.clavia-saved-a-version | copies legal-template-version.f.number; personal none | keep | the history row copies no name; it is written as before, only the template's first name differs (dec.2026-12-03.new-templates-are-named-by-type) | none | two-way | see dec.2026-12-03.new-templates-are-named-by-type |
| legal-template.take-a-new-version-from-a-file~legal-template.history.clavia-saved-a-version | history | legal-template.history.clavia-saved-a-version | copies legal-template-version.f.number; personal none | keep | the history row copies no name; it is written as before, only the template's first name differs (dec.2026-12-03.new-templates-are-named-by-type) | none | two-way | see dec.2026-12-03.new-templates-are-named-by-type |

## 7. Other rows
None: no other rows yet. The hard-part judge adds them.

## 8. Questions
None: every row is settled by dec.2026-12-03.new-templates-are-named-by-type (two-way, decided by Vinay Khatri). Left for the PM team to confirm in the pull request's review, as the decision says: an Other template keeps its flow's name, and a number can hint that a template the person cannot open has that name. Not built in this slice: Describe's create and a typed apply name the template on the server (uacode), so they keep the old names until the backend half of LB-2139 (today.md o.01).
