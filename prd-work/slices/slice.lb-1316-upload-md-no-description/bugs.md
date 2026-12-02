---
slice: slice.lb-1316-upload-md-no-description
kind: bugs
---

# Bugs: slice.lb-1316-upload-md-no-description

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.upload-md-no-description-is-added-at-once | S1 | a .md file whose front matter gives a name and no description was added at once with the body's first line as its description, instead of opening Create a skill filled with the name and an empty Description | fe:data/skills.ts "description: parsed.description \|\| firstLine.slice(0, 1024)" | code | book is right: skill.create-skill.r.upload-a-md-file | n/a | n/a |
