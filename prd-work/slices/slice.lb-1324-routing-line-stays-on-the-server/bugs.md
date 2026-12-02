---
slice: slice.lb-1324-routing-line-stays-on-the-server
kind: bugs
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.list-activity-sends-the-routing-line-outside-legal | S1 | the person who asked read their own request's activity and got the routing line, marked internal, "could not route this request" (LB-1324, the automated QA run's case qa.api.intake-triage.requester-activity-read-holds-no-internal-routing-line) | be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_34.json "Map who = [name: 'Clavia', agent: true, onBehalfOf: me]" | code | book is right: legal-activity.r.the-routing-line-is-kept-and-not-shown with obj-lb-request-activity.lb-intake-post-activity.r.the-read-asks-for-marked-rows-only | n/a | proof.the-routing-line-never-reaches-a-reader-outside-legal |
