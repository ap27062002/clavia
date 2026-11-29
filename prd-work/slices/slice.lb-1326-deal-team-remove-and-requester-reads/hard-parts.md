---
id: hard-parts.slice.lb-1326-deal-team-remove-and-requester-reads
kind: hard-parts
slice: slice.lb-1326-deal-team-remove-and-requester-reads
change: chg.2026-11-30.lb-1326-deal-team-remove-and-requester-reads
status: done
---

# Hard parts: slice.lb-1326-deal-team-remove-and-requester-reads

| id | hard part | why | becomes | status |
|---|---|---|---|---|
| hp.requester-match | the requester is stored as a submitter object, sometimes with an email and no user id | a test on the user id alone would refuse a legal requester filed by email | the test matches user id or email (case-insensitive) | done |
| hp.standard-flag | both automations are standard on QA, and an import can put old code back | a later UAT to QA import may revert v44 / v32 | flag cleared only for the save and restored (runs 6b0c91f391f33f70ab7dee24, 6b0c91f591f33f70ab7dee64); exports saved here | done |
| hp.legal-admin-not-run | the positive legal-requester removal and the Legal Admin refusal were not run as those users | the test user holds no legal-side or admin role | checked in the app on QA as a person who is not the assignee (PR browser check) | open, for QA |
