---
id: chg.2026-11-29.lb-1316-upload-md-no-description
kind: change
title: A .md file whose front matter gives no description opens Create a skill
slice: slice.lb-1316-upload-md-no-description
status: open
---

# A .md file whose front matter gives no description opens Create a skill

## 1. Why
LB-1316 (automated QA run, 2026-11-28): a .md file whose front matter gives a name but no
description was added at once, with the body's first line as its description. The book is right
(skill.create-skill.r.upload-a-md-file: take the name and the description from its front matter, or,
with none, the name from the file name and the description from its first line of text; if the file
gives no name or no description, open "Create a skill" filled with what it has instead). The code
applied both fallbacks whatever the file had (t.01, t.02, d.01, d.02). This is a code error: the
book text is kept, and the code follows it.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| skill.create-skill.r.upload-a-md-file | changed | part-9-settings/skill/create-skill.md | target text kept; the code must follow it: the file name and the first line are used only for a file with no front matter, and a front matter that gives no name or no description leaves it empty, so "Create a skill" opens; why: rule-differs:skill.create-skill.r.upload-a-md-file.front-matter-with-no-description-fills-it, t.01, t.02, d.01, d.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-29.lb-1316-upload-md-no-description
why: a .md file whose front matter gave a name and no description was added at once with the first line as its description; the book text is kept, and the code uses the file name and the first line only for a file with no front matter at all
decisions: []
added: []
changed: [skill.create-skill.r.upload-a-md-file]
removed: []
```

### part-9-settings/skill/create-skill.md, 2. Rules

#### skill.create-skill.r.upload-a-md-file · An uploaded .md file adds a skill from its front matter
**When** a person uploads a .md file, **the system shall** take the name and the description from its front matter, or, with none, the name from the file name and the description from its first line of text, and the rest as the body, and create the skill; **if** the file gives no name or no description, **then the system shall** open "Create a skill" filled with what it has instead.
