---
id: chg.2026-12-01.lb-1324-routing-line-brothers
kind: change
title: Get Request and Before Turn keep the routing line on the server too
slice: slice.lb-1324-routing-line-brothers
status: open
---

# Get Request and Before Turn keep the routing line on the server too

## 1. Why
LB-1324 made `Legal Intake | List Activity (gated)` stop sending a reader outside legal an internal line
just because they wrote it (or Clavia wrote it for them). Two other reads copied the same old test:
`Legal Intake | Get Request` (Clavia's get_request tool) and `Legal Intake | Before Turn` (Clavia's hidden
brief on every turn). Both use List Activity (gated) v35's exact test now: a line the reader wrote, or
Clavia wrote for them, reaches them only when it is not marked internal or is their reply under a line.
Get Request v43 is deployed on QA. Before Turn's change is written but QA's compiler refuses to save
Before Turn as it stands, so it waits on the backend owner. No app code changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-activity.r.the-routing-line-is-kept-and-not-shown | changed | part-4-requests/legal-activity/00-about.md | the paragraph says Get Request now meets the rule and Before Turn does not yet; a source quotes the Get Request v43 export; why: d.01, d.02 |

## 3. New and changed rows in full

```change
id: chg.2026-12-01.lb-1324-routing-line-brothers
why: two more reads sent the routing line marked internal to the person who asked; Get Request now follows the rule, Before Turn waits on the backend
decisions: []
added: []
changed: [legal-activity.r.the-routing-line-is-kept-and-not-shown]
removed: []
```

The rule's sentence is unchanged; only its paragraph and sources change (see the PR diff of
part-4-requests/legal-activity/00-about.md).
