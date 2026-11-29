---
slice: slice.lb-1379-skill-name-and-description-counts
kind: bugs
skill_version: git:9f4621e8a files:0
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.skill-boxes-cut-the-text-with-no-word | S1 | Skill name and Description stop at 100 and 1024 characters with no line saying so, so a person typing a long description loses its last characters and nothing explains it (gap rule-differs:skill.create-skill.r.length-limits.lb-1379) | gaps | code | book is right: skill.create-skill.r.length-limits | n/a | n/a |
