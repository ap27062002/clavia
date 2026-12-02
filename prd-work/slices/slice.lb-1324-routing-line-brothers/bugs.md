---
slice: slice.lb-1324-routing-line-brothers
kind: bugs
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.get-request-sends-the-routing-line-outside-legal | S1 | Clavia's get_request read returned the routing line, marked internal, to the person who asked (found by LB-1324's code review) | be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_43.json "so the routing line never leaves the server for a reader outside legal" | code | book is right: legal-activity.r.the-routing-line-is-kept-and-not-shown | n/a | open: proof.the-routing-line-never-reaches-a-reader-outside-legal covers List Activity (gated) only; a Get Request row is owed |
| bug.before-turn-briefs-the-routing-line | S1 | Before Turn puts the routing line in Clavia's hidden brief for the person who asked | be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_128.json "List EV_OPEN = ['submit', 'status', 'team', 'version', 'field', 'assign']" | code | book is right | n/a | open: needs-backend (hp.bt-compiler) |
