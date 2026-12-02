---
slice: slice.lb-1316-upload-md-no-description
kind: today-check
checker: lb-1316-checker
---

# Check: sample of the claims re-opened

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | fe:data/skills.ts:131 reads `name: base.toUpperCase() === 'SKILL' ? '' : base,` inside the no-front-matter branch (line 123 returns `parsed` first when `FRONT_MATTER.test(md)`), so the file name reaches only a file with no front matter at all |
| t.02 | yes | yes | yes | fe:data/skills.ts:132 reads `description: firstLine.slice(0, 1024),` in the same branch; the front-matter branch returns `parsed`, whose description is `''` when the front matter gives none (parseSkillMarkdown, line 108-112) |
| t.03 | yes | yes | yes | fe:data/skills.ts:104-112: `if (!m) return { name: '', description: '', body: md }` answers empty strings for a key the front matter does not hold, and `FRONT_MATTER` (line 101) is the one pattern both `parseSkillMarkdown` and `skillFromFile` read |
