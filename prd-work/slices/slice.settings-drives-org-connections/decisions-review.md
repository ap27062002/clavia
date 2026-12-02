---
slice: slice.settings-drives-org-connections
kind: decision-review
round: 1
reviewer: lb-1562-org-drives-builder (self-review; the one decision is a person's, so nothing an agent decided is under review)
---

# Decision review, round 1: slice.settings-drives-org-connections

One decision: dec.2026-12-01.the-drives-are-the-organizations-connections (one-way, person Harshal Kotti).
No two-way door was decided by an agent. Who may connect was not decided anew: it is copied from
SharePoint's organization row (dec.2026-11-16.connector-levels): nobody connects from the app.

| measure | count |
|---|---|
| outcomes checked | 1 |
| reference quotes opened | 3 |
| two-way doors re-tested | 0 |
| pre-mortems written | 1 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| dec.2026-12-01.the-drives-are-the-organizations-connections | yes (three optional fields) | yes (c.01) | no | no | no | yes (one account's files for everyone) | yes (nobody connects the drives in the app) |

The test agrees with the decision's own door_tests.

## Pre-mortem
It went wrong because an admin connected a person's own Google Drive as the organization's, and every
Clavia user saw that person's newest files. Guard: the finding for Apoorva Ankit names it, and nothing
is exposed until an admin names a connection on the settings row.

## Verdict
Clean: the decision quotes the person's own answer, and every changed row names it.
