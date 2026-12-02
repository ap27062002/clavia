---
finder: code
slice: slice.lb-1316-upload-md-no-description
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | `skillFromFile` is the only place that tells "has front matter" from "has none", and `parseSkillMarkdown` throws that fact away: it answers `{ name: '', description: '', body: md }` for both a file with no front matter and one whose front matter gives neither key. | Moving the two fallbacks behind a single "has front matter" test is the whole fix; testing `parsed.name` or `parsed.description` instead cannot tell the two apart, and a file whose front matter gives neither would still take the file name. | fe:data/skills.ts "if (!m) return { name: '', description: '', body: md }" |
| code.2 | Both fallbacks used to sit in one `return` with `\|\|`, so the file name reached a file that HAD front matter whenever the front matter gave no name — the same miss as the reported description one, in the same line pair. | Fixing only the description would leave the name wrong and the ticket's own case (name given, description not) passing by accident; the two must change together. | fe:data/skills.ts "name: parsed.name \|\| (base.toUpperCase() === 'SKILL' ? '' : base)" |
| code.3 | The front matter pattern is not anchored to a shape `parseSkillMarkdown` owns: it is built inside the function, so a "has front matter" test elsewhere would be a second copy of a regex with `\uFEFF`, `\r?\n` and the trailing-blank-line branch to keep in step. | The fix hoists the one pattern to a module constant `FRONT_MATTER` and uses it in both places, so the two readings cannot drift. | fe:data/skills.ts "const m = /^\\uFEFF?---[ \\t]*\\r?\\n" |
| code.4 | `SkillsTab.upload` opens "Create a skill" when `!found.name \|\| !found.description`, and `skillFromFile`'s empty description is the only thing that opens it for a file with front matter: the dialog's `initial` is what fills Skill name. | The screen side needs no change, and the fix must leave the name the file gave in `parsed.name` untouched so the dialog opens filled with it, not empty. | fe:clavia/settings/SkillsTab.tsx "if (!found.name \|\| !found.description) return setDialog({ kind: 'create', initial: found })" |
| code.5 | `skillOf` reads a STORED row through the same `parseSkillMarkdown`, and `SkillsTab`'s Save writes the front matter back; a change to that function's shape would move what an existing skill's editor shows. | The fix touches only `skillFromFile`, after the parse, so a stored row's own SKILL.md still yields the same name, description and body. | fe:data/skills.ts "description: text(row.description) \|\| parsed.description," |
