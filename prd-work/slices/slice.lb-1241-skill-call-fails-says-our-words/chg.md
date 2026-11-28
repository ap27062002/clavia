---
id: chg.2026-11-28.lb-1241-skill-call-fails-says-our-words
kind: change
title: A skill save or delete whose call drops says the dialog's own sentence, in red
slice: slice.lb-1241-skill-call-fails-says-our-words
status: open
---

# A skill save or delete whose call drops says the dialog's own sentence, in red

## 1. Why
LB-1241 and LB-1242 (QA run 2026-11-28): a skill save or delete whose call dropped showed the browser's 'Failed to fetch', and the delete line was grey. The fix is in `fe:clavia/settings/SkillsTab.tsx` and `skills.css`. No backend change, and no book row changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| skill.delete-skill.r.a-skill-already-gone | n/a | part-9-settings/skill/delete-skill.md | kept as written; the code now follows it; why: rule-differs:skill.delete-skill.r.a-skill-already-gone.call-drops-browser-words, t.01, t.02 |
| skill.edit-skill.r.a-skill-that-is-gone | n/a | part-9-settings/skill/edit-skill.md | kept as written; the code now follows it; why: rule-differs:skill.edit-skill.r.a-skill-that-is-gone.call-drops-browser-words, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-28.lb-1241-skill-call-fails-says-our-words
why: a dropped skill save or delete now shows the dialog's own sentence, in red; the book is kept
decisions: []
added: []
changed: []
removed: []
```
