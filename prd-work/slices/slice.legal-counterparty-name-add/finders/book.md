---
finder: book
slice: slice.legal-counterparty-name-add
status: done
---

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | today.md section 8 (o.01, o.02) tells decide-cases that the two-near-names race and a failed add's partial success are still open for the PM. | re-checked: both backing questions are already status: answered on legal-counterparty-name.add's own page, decided 2026-11-14 by Sujal Aggarwal; and today.md's own table already marks both o.01 and o.02's one-way-door column no. Since neither is marked yes, check.py C12 asks nothing of this slice for them | book id legal-counterparty-name.add.r.two-near-names-at-once (status answered); book id legal-counterparty-name.add.r.a-failed-add-leaves-the-record-saved (status answered) |
| book.2 | legal-counterparty-name.add has 4 starters, but this slice's own code read (today.md section 3) opened only one: legal-repository-document.set-counterparty's path through the Update automation. | the other 3 starters (legal-repository-document.add, legal-activity.legal-intake-update-field, legal-intake-settings.legal-intake-create-request) were not opened; Intake's own automations are a separate deployment from the Repository one read here, so the required history row's "no history row written" claim, and the rule a-drafts-name-joins-on-submit, are not shown true for all 4 starters by reading only one | book id legal-counterparty-name.add (started_by names 4 actions); book id legal-counterparty-name.add.r.a-new-name-is-stored-as-saved ("any starter but a Legal user's typing") |

No row for prompts 1, 4, 7, 9, 11, 12: nothing on the touched pages names a stored-shape change, a role check this action runs on its own, a history row this change writes, a step-kind list, a trigger/timer, or old data to move. Prompt 8 does not apply: legal-counterparty-name has no part-way state.
