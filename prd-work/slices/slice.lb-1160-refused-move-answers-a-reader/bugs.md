---
slice: slice.lb-1160-refused-move-answers-a-reader
kind: bugs
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.update-field-who-may-refusal-answers-no-request | S1 | a lawyer who is not a request's owner moved its status by hand and was refused with the right sentence, but the answer held no request, so the screen had nothing to show it from (LB-1160, the automated QA run's case qa.api.intake-work.refused-move-still-answers-with-the-request) | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "Only the assignee or a legal admin can change the status, so nothing was changed." | code | book is right: legal-activity.legal-intake-update-field.r.a-refused-change-writes-nothing-and-still-answers-with-the-request | n/a | n/a |
