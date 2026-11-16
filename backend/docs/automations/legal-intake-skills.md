---
nebula: 3
slug: "legal-intake-skills"
name: "Settings › Skills (Legal Intake | Skills)"
summary: "One callable automation creates, updates and deletes a Clavia skill on e_skill_ai_agent: anyone signed in adds, only the author changes or deletes, built-in and hidden skills are refused, names are unique among Clavia's skills. Data source e_6afb052e28ac06493f1dd978."
entities: [{"kind":"automation","name":"Legal Intake | Skills"}]
planIds: []
updatedAt: "2026-11-16T18:00:00.000Z"
---
## What it does
`Legal Intake | Skills` (6afb046bd2aaf318a5db7891, version 4, deployed) is the only writer of the
Settings › Skills tab (book: skill, skill.create-skill, skill.edit-skill, skill.delete-skill). The
page calls it through the code-app data source `Skills` (e_6afb052e28ac06493f1dd978, binding `SKILLS`
in `app/src/data/callables.ts`). The tab reads the list itself with `useData` on `e_skill_ai_agent`
where `properties.accessibleTo` EQUAL `ai_agent/clavia_agent` (`app/src/data/skills.ts`).

Inputs: `op` (create, update, delete), `skillId`, `name`, `description`, `body`.
Answer: `{ success, message, skillId, name }`.

## The record
The platform's own `e_skill_ai_agent`, shared with the enterprise chat and every other agent. A
Clavia skill is a row with `accessibleTo` = `["ai_agent/clavia_agent"]`, `enabled` true, `isHidden`
false, `files` []. `skill` holds the SKILL.md: front matter `name` and `description`, each one line written
as a JSON string (`name: "lb \\"q\\""`; JSON is valid YAML, so a colon, ` #` or a leading `[` stays
text), then the body (by hand: `# <name>`, a blank line, the description). `ownerUserId` is stamped by the
platform from the run user; it is the author.

## Checks, in order
1. Guest (no signed-in user): "Not signed in. Nothing was saved."
2. Unknown op.
3. update/delete: row gone: "That skill is gone. It may have been deleted. Nothing was saved." (or "deleted").
4. update/delete: not a Clavia row, one of the five built-ins (clavia_intake_drafting_skill,
   clavia_request_assistant_skill, clavia_word_addin_skill, clavia_document_review_skill,
   clavia_clause_guidance_skill) or hidden: "That skill cannot be changed here. Nothing was saved."
5. update/delete: caller is not `ownerUserId`: "Only the person who added a skill can change or delete it. Nothing was saved."
6. create/update: name empty, with a line break, or over 100 characters; description empty or over
   1024; SKILL.md over 100000.
7. create/update: another Clavia skill has the name, ignoring case and end spaces:
   `A skill named "<name>" already exists. Pick another name. Nothing was saved.`

Then delete_record_by_id, update_record_fields_by_id (name, description, skill) or create_record.
After a create or an update it deploys the row (`standard_entities_deploy_entity`,
deployChildEntities true) as the caller, as the enterprise chat's own saves do (Skill | Save Skill
with Tools 6a27dce19d9dda32c2f9b9d4, Skill Creator | Save Skill From The UI 6ad7e4311528004d23380dfc).
Clavia then reads the deployed text: a skill updated to say QUINCE answered with it (case
e_6afb16b9d2aaf318a5ddcf2e, runs 6afb15d286ad1406e626baaf create, 6afb16b1d2aaf318a5ddcef4 update,
6afb16ddf903903b56612a77 delete).

## Whose chats offer a skill
Deploying does not narrow who is offered a skill. On UAT, 2026-11-16, as user 51870 (a tenant
admin): the enterprise chat offered 1348 skills in loadSkill, other people's personal ones included
(ztest-* of 111729, SMK-*, Automation-Testingg-*; case e_6afb0db45f427533ee624217, read whole with
`fullValues: ["toolDescriptions"]`). Clavia offered 116396's skills both before and after one was
deployed (cases e_6afb0e370d0d4429318b5058, e_6afb16500d0d4429318c1fda). Both agents offer every
skill scoped to them; how a non-admin is filtered is not tested (no second session).

## Logging
Variable and node-level logging are off (version 2): a run reads up to 1000 Clavia skills, other
people's included, and their text must not land in run logs. Run logging stays on.

## Tested on orbit UAT, 2026-11-16 (user 51870)
| case | run |
|---|---|
| create | 6afb04770d0d4429318a2bad |
| duplicate name refused | 6afb047e1a8e6965e9e8da94 |
| empty name refused | 6afb04a80d0d4429318a3274 |
| enterprise chat row refused | 6afb04821a8e6965e9e8db20 |
| built-in refused | 6afb04870d0d4429318a2de0 |
| gone refused | 6afb0489d2aaf318a5db7b78 |
| unknown op refused | 6afb048cd2aaf318a5db7c1b |
| update | 6afb04aa1a8e6965e9e8e1a0 |
| delete | 6afb04b51a8e6965e9e8e318 |
| delete again (gone) | 6afb04b85f427533ee60ffa3 |
| another person's delete refused (user 51870 on rows owned by 116396) | 6afb0b8dd2aaf318a5dc6609, 6afb0b8e86ad1406e625c4f4 |

| version 2: name `lb-qa-colon "q"`, description `Use when: an NDA arrives #fast, ...` stored JSON-quoted | 6afb0bf95f427533ee620938, 6afb0bfe1a8e6965e9ebfbdf |

- **The author is the caller.** Rows made by these tool runs carry ownerUserId 51870 (the tool's
  user); rows made from the tab on localhost carry 116396 (the person signed in there), and the
  tool's delete of those was refused as not the author.
- **The Clavia filter works.** The fetch node filters `properties_accessibleTo` EQUAL
  `ai_agent/clavia_agent` (the storage column name; the app's `useData` says
  `properties.accessibleTo`). The duplicate-name refusal (run 6afb047e1a8e6965e9e8da94) could only
  fire from a Clavia row that fetch returned; the Groovy step also re-checks accessibleTo on each row.
- **A quoted front matter loads.** Clavia called `loadSkill(["lb-qa-colon"])` and answered TANGERINE
  (case e_6afb0c27d2aaf318a5dc7244, read with read_trace).

Clavia loaded a skill made on the tab and followed it (case e_6afb06a85ba6a72d79c77e9e). As user
86073 it loaded the same skill (case e_6afb06ed5f427533ee615a6f): skills reach every Clavia chat,
which is open with the PM (q.skill-whose-chats-use-a-skill).
