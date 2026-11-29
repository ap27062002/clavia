---
slice: slice.lb-1316-upload-md-no-description
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory-2026-11-26/inventory.json
reader: lb-1316-reader
made_at: 2026-11-29T17:35:00Z
status: draft
slice_kind: bug
---

# Today: a .md file whose front matter gives a name but no description is added at once

The code was read on main (f4982109f).

## 1. The ask
> A file whose front matter gives a name but no description opens Create a skill. The name is filled, Description is empty and Create skill is off. Nothing is added yet. The first line of text is used as the description only for a file with no front matter at all.

(Atlas LB-1316, filed from the automated QA run of 2026-11-28, case qa.flow.settings-app.upload-md-with-a-name-and-no-description-opens-the-dialog, severity Normal, Type Bug, Dev Category UI.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:skill.create-skill.r.upload-a-md-file.front-matter-with-no-description-fills-it | rule-differs | skill.create-skill.r.upload-a-md-file | fills the description from the body's first line even when the file has front matter, so the file is added at once instead of opening Create a skill |

Seeds given to find_touched.py: skill.create-skill.r.upload-a-md-file (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| skill.create-skill.r.upload-a-md-file | part-9-settings/skill/create-skill.md | changes | seed: the rule the code does not follow; the book text is kept, the code follows it | t.01, t.02, t.04 |
| skill.create-skill | part-9-settings/skill/create-skill.md | reads | the action of the seed rule | t.03, t.05 |
| skill | part-9-settings/skill/00-about.md | reads | the thing whose name, description and SKILL.md the upload fills | t.03 |
| skill.f.name | part-9-settings/skill/00-about.md | reads | the name the upload takes from the front matter, and, with no front matter, from the file name | t.01 |
| skill.f.description | part-9-settings/skill/00-about.md | reads | the description the upload takes from the front matter, and, with no front matter, from the first line | t.02 |
| skill.f.skill | part-9-settings/skill/00-about.md | reads | the whole SKILL.md the file's body becomes; the upload does not change it | t.04 |
| skill.create-skill.x.an-uploaded-file | part-9-settings/skill/create-skill.md | reads | the example of a file with no front matter; its expected result must not change | t.04 |
| q.skill-the-screen-copies-the-enterprise-chat | part-9-settings/feature-settings-app.md | not touched | the question the rule was answered under; it is answered and stays as it is | n/a: the question is not changed |
| dec.2026-11-16.the-skills-tab-copies-the-enterprise-chat | decisions/dec.2026-11-16.the-skills-tab-copies-the-enterprise-chat.md | not touched | the decision that made the rule decided; it says what the rule says and is not changed | n/a: the decision is not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/skills.ts | n/a | n/a | yes | added by reader: find_touched.py listed no code file (the rule's two sources sit on one line, so its reader split neither); skillFromFile is the whole bug: skills.ts:123 takes the description from the body's first line and skills.ts:121 the name from the file name, whatever the front matter holds |
| fe:clavia/settings/SkillsTab.tsx | n/a | n/a | yes | added by reader: the only caller (SkillsTab.tsx:420) and the dialog it opens when the name or the description is empty (SkillsTab.tsx:422), which the fix does not change |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Before the fix, skillFromFile took the name from the file name whenever the front matter held no name (`name: parsed.name \|\| (base.toUpperCase() === 'SKILL' ? '' : base)`). The fallback now sits after the no-front-matter return, so it runs only for a file with no front matter at all. | skill.create-skill.r.upload-a-md-file | fe:data/skills.ts "name: base.toUpperCase() === 'SKILL' ? '' : base," | no |
| t.02 | Before the fix, skillFromFile took the description from the body's first line whenever the front matter held no description, so a file whose front matter gave a name and no description was added at once. The fallback now sits after the no-front-matter return, so a file with front matter keeps only what the front matter has. | skill.create-skill.r.upload-a-md-file | fe:data/skills.ts "description: firstLine.slice(0, 1024)," | no |
| t.03 | parseSkillMarkdown answers '' for a key the front matter does not hold, so "the file has front matter" and "it gives no name or no description" are told apart; skillFromFile reads the front matter block once through FRONT_MATTER for both. | skill.create-skill.r.upload-a-md-file | fe:data/skills.ts "if (!m) return { name: '', description: '', body: md }" | yes |
| t.04 | With no front matter at all the file name is the name and the first line of text the description, and the rest of the file is the body. | skill.create-skill.r.upload-a-md-file | fe:data/skills.ts "const base = fileName.replace(/\.md$/i, '').trim()" | yes |
| t.05 | Upload Skill opens "Create a skill" with what the file gave when the name or the description is empty, and adds nothing yet. | skill.create-skill.r.upload-a-md-file | fe:clavia/settings/SkillsTab.tsx "if (!found.name \|\| !found.description) return setDialog({ kind: 'create', initial: found })" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no JSON id path for this rule; grep app/src/data/skills.ts for stored ids: the skill row's own id is the only one, and this bug writes no row | 0 |
| used-by | grep app/src for skillFromFile: SkillsTab.tsx:420 is the only caller, so no other screen or automation uses it | 0 |
| history | the rule writes no history row (skill.create-skill writes_history is empty); the upload path calls no automation | 0 |
| timer | grep app/src/data/skills.ts and the upload path for setTimeout, setInterval or a scheduled read: none | 0 |
| shared-code | parseSkillMarkdown is shared with skillOf, which reads a stored row's own SKILL.md; this slice changes its shape not at all | 0 |
| copy | grep app/src for "Upload Skill" and for a copied file path: nothing copies a skill the file made; the create is the only path | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: the upload writes no link and keeps no id inside stored data.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.02 | skill.create-skill.r.upload-a-md-file | if the file gives no description, open "Create a skill" filled with what it has instead | takes the description from the body's first line even when the file has front matter, so it is added at once | wrong-fact |
| d.02 | t.01 | skill.create-skill.r.upload-a-md-file | the name comes from the file name only for a file with no front matter | takes the name from the file name even when the file has front matter and gives no name | wrong-fact |

d.01 and d.02 are code errors: the book is right, and its text is kept. The code follows it.

## 7. Already true?
Answer: no
- t.01 and t.02: both fallbacks apply whatever the file has, and only t.04's no-front-matter case should use them.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None: the book row is decided, the change is one pure helper, and it stores nothing, sends nothing and changes no permission.
