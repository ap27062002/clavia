---
id: bugs.legal-request-signed-moves-itself
slice: slice.legal-request-signed-moves-itself
skill_version: git:3c1df3f5 files:a85c1012
---

# Bugs found during slice.legal-request-signed-moves-itself

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.signing-run-keeps-s30 | S1 | the saved signing run never moves a fully signed request to Signed | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json "String k = outN == n ? 'signature'" | code | book is right: legal-request.r.a-fully-signed-request-moves-itself | n/a | n/a |
| bug.signed-filter-empty-in-open | S1 | picking Signed in Open, Unassigned or Assigned to Me lists nothing, and its count is 0 | fe:data/intakeRecords.ts "filter: { operator: 'IN', value: OPEN_STATUSES }" | code | book is right: legal-request.r.a-fully-signed-request-moves-itself | n/a | n/a |
| bug.row-still-marks-completed | S1 | the list row menu still offers Mark as Completed | fe:clavia/intake/IntakeListScreen.tsx "label: 'Mark as Completed', icon: 'use' as const, onSelect" | code | book is right: feat.intake-list.scope.row-actions | n/a | n/a |
| bug.ready-banner-still-drawn | S1 | the request page still draws the everything-is-signed banner and its Mark as completed button | fe:clavia/intake/RequestPage.tsx "const readyBanner = readyToComplete(r.legal_status, docs)" | code | book is right: legal-request.r.a-fully-signed-request-moves-itself | n/a | n/a |
