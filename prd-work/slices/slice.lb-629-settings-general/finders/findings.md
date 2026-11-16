---
finder: findings
slice: slice.lb-629-settings-general
status: done
---

# Hard parts found by reading: findings

Read: `prd-work/findings/part-9-settings.md` in full, and every line of `before-2026-11-15.md`, `part-1-chat.md` and `part-4-requests.md` about the settings row, the company name, the profile, legal admins, the settings modal and the generic data sources.

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | The generic storage data sources let any signed-in person read or write any object by hand, so the legal-admin test and the own-row test inside Save Settings guard only the screen's path | this change adds a server check as its who-may answer (r.only-a-legal-admin, r.only-your-own-row) and stores personal free text; a direct UPDATE of `legal_intake_settings` or another person's `ai_agent_user_setting`, or a FETCH of every profile row, goes around both | findings:before-2026-11-15.md "No read of a legal object asks who is reading" · findings:before-2026-11-15.md "any signed-in person can send the call by hand" |
| findings.2 | Save Settings and the screen hold the Legal team and Admin role ids in code, while Update Field reads legalAccess first; QA carries its own legalAccess overrides | on QA the people allowed to change a request and the people allowed to rename the company can differ, or nobody passes the company test; the change ships to QA with this open | findings:part-9-settings.md "the two can disagree about who may change the company name" · findings:before-2026-11-15.md "lacks QA's Settings `legalAccess` overrides" |
| findings.3 | Typed text on a tab is dropped when another tab is shown or the modal closes, marked harmless "while nothing is saved"; General now saves, and only a blur saves | the old finding's reason no longer holds: a tab click blurs and saves, but a close by Escape drops the change with nothing said | findings:before-2026-11-15.md "What is typed on a tab is dropped when another tab is shown or the modal closes" · findings:before-2026-11-15.md "Harmless while nothing is saved" |
| findings.4 | The book does not say whether a box showing the fallback platform name saves that name, nor whether a failed profile read counts as a missing row | a failed read opens the boxes with fallbacks, and an edit then writes over a stored value the person never saw | findings:part-9-settings.md "nor whether a failed read of the profile row counts as a missing row" |
| findings.5 | Full name, alias and free-text instructions are written onto another app's record with no keep or erase rule | personal data starts to be stored by this change, and the erase question is open with the PM, a privacy one-way door | findings:part-9-settings.md "but the book has no keep or erase rule for it" |
| findings.6 | A second deployed automation, Legal Intake Save Profile (6afab75de73a62468def1807), writes the same profile row with its own copy of the checks and limits, and nothing calls it | a later change to Save Settings' limits or who-may leaves a live writer with the old rules; keep or delete is o.06 | findings:part-9-settings.md "Either link it to a use or retire it" |
| findings.7 | The Instructions box says Clavia keeps them in mind across all chats, but Clavia's chat reads neither the alias nor the instructions | the change ships screen text that is false on day one (t.instructions-promise match: no) | findings:part-9-settings.md "Clavia's chat reads neither the alias nor the instructions yet" |
