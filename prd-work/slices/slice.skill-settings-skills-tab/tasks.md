---
id: tasks.skill-settings-skills-tab
kind: tasks
slice: slice.skill-settings-skills-tab
change: chg.2026-11-16.settings-skills
planned_by: harshal-skills-agent
status: done
---

# Tasks: slice.skill-settings-skills-tab

## 1. Size
| measure | value |
|---|---|
| feature | feat.settings-app |
| depth | full |
| rules | 18 |
| proofs | 9 (draft) |
| layers | automation, page |

## 2. Build items
| entity | layer | why it is touched | source |
|---|---|---|---|
| Legal Intake \| Skills (6afb046bd2aaf318a5db7891, v4) | automation (backend) | create, update, delete a Clavia skill with the author and name checks | skill.create-skill, skill.edit-skill, skill.delete-skill |
| data source e_6afb052e28ac06493f1dd978 (`SKILLS`) | page (frontend) | the code app's callable for the automation | skill.create-skill |
| app/src/data/skills.ts | page (frontend) | useSkills read and useSkillAction write | skill.r.kept-on-the-enterprise-chat-object-scoped-to-clavia |
| app/src/clavia/settings/SkillsTab.tsx, skills.css | page (frontend) | list, search, Add menu, Create, editor, Delete confirm | screen.settings.skills-* |

## 3. Tasks
| id | task | rows | proofs | status |
|---|---|---|---|---|
| t.1 | build and deploy `Legal Intake \| Skills`, link it to the solution, export it | skill.create-skill.r.*, skill.edit-skill.r.*, skill.delete-skill.r.*, skill.r.* | proof.skill-a-guest-and-an-empty-name-are-refused, proof.skill-ben-cannot-change-or-delete-anas, proof.skill-built-ins-stay-out-and-unchanged | done |
| t.2 | make the data source and the read wrapper | skill.r.kept-on-the-enterprise-chat-object-scoped-to-clavia | proof.skill-ana-creates-one-and-clavia-loads-it | done |
| t.3 | build the tab and its dialogs | screen.settings.skills-* | proof.skill-ana-creates-one-and-clavia-loads-it, proof.skill-an-uploaded-md-file-adds-a-skill, proof.skill-a-name-already-taken-is-refused, proof.skill-ana-changes-hers-and-clavia-follows, proof.skill-ana-deletes-hers-after-a-confirm, proof.skill-gone-in-another-tab-says-so | done |
