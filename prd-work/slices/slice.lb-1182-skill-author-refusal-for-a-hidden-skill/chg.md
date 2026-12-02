---
id: chg.2026-12-01.lb-1182-skill-author-refusal-for-a-hidden-skill
kind: change
title: A change or delete of someone else's skill says it is not yours; one person's same-time adds keep one skill
slice: slice.lb-1182-skill-author-refusal-for-a-hidden-skill
status: open
---

# A change or delete of someone else's skill says it is not yours

## 1. Why
LB-1182, LB-1194, LB-1381: a person who is not a skill's author cannot read its row, so the change and
delete answered "That skill is gone". `Legal Intake | Skills` v10 on QA asks the platform whether the row
exists (by-id read, `_hasPermission` false) and then answers the book's author refusal. LB-1197: after a
create, v10 reads the names again and a later add of the same name deletes its own row and refuses. The
re-read sees only the caller's own skills, so it is a partial fix: two people at once stay open (finding
F-2026-12-01-118201). The app is not changed.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| skill.edit-skill.r.only-the-author-changes-it | n/a | part-9-settings/skill/edit-skill.md | kept as written; the code now follows it for a row the caller cannot read; v10 source added; why: t.01, t.02 |
| skill.delete-skill.r.only-the-author-deletes-it | n/a | part-9-settings/skill/delete-skill.md | kept as written; same; why: t.01, t.02 |
| skill.r.no-two-clavia-skills-share-a-name | changed | part-9-settings/skill/00-about.md | says how two adds of one name at the same moment are settled; v10 source added; why: t.03 |
| dec.2026-11-16.a-skill-name-is-unique-among-clavia-skills | changed | decisions/ | decided_by records engineering's confirmation on LB-1197 (Harshal Kotti, 2026-11-30) |

## 3. New and changed rows in full

```change
id: chg.2026-12-01.lb-1182-skill-author-refusal-for-a-hidden-skill
why: a non-author was told the skill is gone because the automation could not read the row; the platform's by-id read now says the row exists and the author refusal answers; one person's same-time adds of one name now keep one skill
decisions: [dec.2026-11-16.anyone-adds-a-skill-only-its-author-changes-it, dec.2026-11-16.a-skill-name-is-unique-among-clavia-skills]
added: []
changed: [skill.r.no-two-clavia-skills-share-a-name]
removed: []
```
