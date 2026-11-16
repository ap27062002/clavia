---
slice: slice.settings-connector-levels
kind: decision-review
round: 1
reviewer: lb-connector-levels-builder (self-review; the one decision is a person's, so nothing an agent decided is under review)
---

# Decision review, round 1: slice.settings-connector-levels

One decision: dec.2026-11-16.connector-levels (one-way, person Harshal Kotti). No two-way door was decided by an agent.

| measure | count |
|---|---|
| outcomes checked | 1 |
| reference quotes opened | 5 |
| two-way doors re-tested | 0 |
| pre-mortems written | 1 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| dec.2026-11-16.connector-levels | no | yes (c.01) | no | yes (own mailbox) | no | yes (every Legal user sees what the organization's SharePoint account can open) | yes (nobody connects SharePoint or DocuSign in the app) |

The test agrees with the decision's own door_tests.

## Pre-mortem
It went wrong because the organization's SharePoint account reaches folders some lawyers should not
see: everyone now picks through it, in the chat too. Guard: may_change_if names it, and
q.settings-app-which-sharepoint-is-the-organizations asks which account it is on each environment.

## Verdict
Clean: the decision quotes the person's own answers, and every changed row names it.
