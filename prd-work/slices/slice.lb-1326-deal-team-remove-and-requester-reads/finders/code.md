# Code finder: slice.lb-1326-deal-team-remove-and-requester-reads

| id | where | what | quote |
|---|---|---|---|
| c.01 | Change Deal Team v44, remove step | the remove caller test | be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_44.json "boolean isRequester = (meId != '' && meId == str(sub.userId))" |
| c.02 | Change Deal Team v44, remove step | assignee and name cleared together | be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_44.json "removing the assignee also unassigns the request" |
| c.03 | List Activity (gated) v32, access step | requester layer for the deal team | be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_32.json "LB-1291: a deal-team member reads the requester's side" |
| c.04 | app | the app sends request id, user id and add/remove only; no app change needed | fe:clavia/intake/RequestPage.tsx "onPick={(id) => void changeTeam('add', id)}" |
