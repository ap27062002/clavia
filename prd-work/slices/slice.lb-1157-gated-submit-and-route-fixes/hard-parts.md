---
id: hard-parts.slice.lb-1157-gated-submit-and-route-fixes
kind: hard-parts
slice: slice.lb-1157-gated-submit-and-route-fixes
change: chg.2026-11-30.lb-1157-gated-submit-and-route-fixes
status: done
---

# Hard parts: slice.lb-1157-gated-submit-and-route-fixes

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the create-request page's rules and proofs | (inline) | 1 |
| code | Create Request (gated) v74, Route Request v31, out/A/report.json test runs | (inline) | 3 |
| findings | prd-work/findings/part-9-settings.md | (inline) | 1 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.legal-raised-line | A request legal raises now keeps a Clavia line | the PM's rule and its agreed proof want the submitted line only; the build writes two | book | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_74.json "gave this to " | legal-intake-settings.legal-intake-create-request.k.legal-raised-gets-clavia-line; q.legal-intake-settings-create-request-a-legal-raised-request-gets-clavias-opening-line | kept |
| hp.run-as-lawyer | The side-role read can only be proven by a real submit as a lawyer | a test run cannot run as another user; the probe used the real roles of 531503 and 531502 | code | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_74.json "LB-1154: read the caller's roles in the app (a failed read holds no role)" | proof: proof.legal-intake-a-lawyer-raises-her-own-request-and-holds-it | kept |
| hp.route-shared | Route Request is also called by Re-route and a channel's create | the Clavia-recorded line and the default due date reach them too | code | be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_31.json "dueSource = 'default'" | legal-intake-settings.legal-intake-create-request.k.asked-date-wins | kept |
| hp.user-key-still-passed | A user key sent on a browser call is still passed on | the decision covers name and email only | code | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_74.json "fwd_submitter_email: (channelCall ? text(value('submitter_email')) : email).toString()" | legal-intake-settings.legal-intake-create-request.k.channel-call-keeps-sender | kept |
