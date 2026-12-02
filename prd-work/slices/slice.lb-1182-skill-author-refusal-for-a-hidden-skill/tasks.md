# Tasks: slice.lb-1182-skill-author-refusal-for-a-hidden-skill

| task | side | entity | rows | proofs | done |
|---|---|---|---|---|---|
| t.01 ask the platform whether the target exists (by-id read) and answer the author refusal for a hidden row | BE | Legal Intake \| Skills 6afb046bd2aaf318a5db7891 | skill.edit-skill.r.only-the-author-changes-it, skill.delete-skill.r.only-the-author-deletes-it | proof.skill-ben-cannot-change-or-delete-anas | v10 |
| t.02 read the names again after a create; a later same-name add deletes its own row and refuses | BE | same | skill.r.no-two-clavia-skills-share-a-name | qa.api.settings-app.skill-two-creates-of-one-name-at-once | v10 |
| t.03 export, doc, book, decision, findings | book | backend/entities, backend/docs, prd | all above | all above | this PR |
