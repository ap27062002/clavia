---
id: cases.skill-settings-skills-tab
kind: cases
slice: slice.skill-settings-skills-tab
change: chg.2026-11-16.settings-skills
status: draft
---

# Cases: slice.skill-settings-skills-tab

## 1. What changes
The Skills tab adds, changes and deletes the signed-in person's own Clavia skills, through `Legal Intake | Skills`.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| skill.create-skill | skill | create | Create Skill Manually and Upload Skill | yes |
| skill.edit-skill | skill | edit | the editor's Save | yes |
| skill.delete-skill | skill | delete | the ⋮ menu's Delete | yes |

## 3. Ripple rows
None: a skill links to nothing in Legal Brain. Clavia reads it by name at chat time; a chat that
loaded a deleted skill keeps its past answer (the k.deleted-link rows of each action).

## 4. Part-way rows
None: a skill has no members, runs or queues. A chat mid-turn reads the skill once, at loadSkill.

## 5. Step kind rows
None: no list of kinds.

## 6. History rows
None written: the platform keeps the row's modified time and owner; no history row is written. What a
delete erases and how long anything is kept is open: q.skill-keep-and-erase.

## 7. Other rows
| id | case | rule |
|---|---|---|
| case.who-may | a person not the author changes or deletes | skill.edit-skill.r.only-the-author-changes-it, skill.delete-skill.r.only-the-author-deletes-it |
| case.not-found | the skill is gone | skill.edit-skill.r.a-skill-that-is-gone, skill.delete-skill.r.a-skill-already-gone |
| case.bad-input | name with a line break, too long | skill.create-skill.r.a-name-and-a-description, q.skill-length-limits |
| case.empty-input | blank name or description | skill.create-skill.r.a-name-and-a-description |
| case.same-time | two people pick one name | skill.r.no-two-clavia-skills-share-a-name |
| case.built-in | a call names a built-in or hidden row | skill.r.built-in-skills-are-never-listed |
| case.call-fails | the call drops | skill.create-skill.r.a-failed-save-says-so |

## 8. Questions
- q.skill-whose-chats-use-a-skill (one-way, privacy): answered 2026-11-16, Harshal Kotti, "Everyone's, like ES" (dec.2026-11-16.a-skill-is-offered-in-every-clavia-chat)
- q.skill-the-workspace-legal-skills (one-way): answered 2026-11-16, Harshal Kotti, keep them shown as shared (dec.2026-11-16.workspace-skills-stay-and-show-as-shared)
- q.skill-keep-and-erase (one-way, privacy): open
- q.skill-length-limits (edge): open
- q.skill-zip-upload (two-way): open
