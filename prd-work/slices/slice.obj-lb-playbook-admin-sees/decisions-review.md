---
slice: slice.obj-lb-playbook-admin-sees
kind: decision-review
round: 1
reviewer: lb-766-agent (reviewing its own cases.md and hard-parts.md; no separate decision maker ran, since the one-way door this slice touches was already decided on 2026-11-02, before this slice existed)
judged: n/a
---

# Decision review, round 1: slice.obj-lb-playbook-admin-sees

| measure | count |
|---|---|
| outcomes checked | 0 |
| reference quotes opened | 2 |
| two-way doors re-tested | 2 |
| pre-mortems written | 2 |

No new decision page is written by this slice: the rule it builds
(obj-lb-playbook.r.an-admin-reads-drafts-too) is already `status: decided`
(decision: dec.2026-11-02.who-may-see-and-change-a-playbook), so there is no outcome of this
slice's own to blind-door-test.

## Blind door tests
None: no new outcome. The decision this slice follows was already blind-door-tested when it was
made (dec.2026-11-02.who-may-see-and-change-a-playbook).

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| f.01 | cases.md 7, obj-lb-playbook.r.an-admin-reads-drafts-too~sharing-setting | wrong-door (checked) | the sharing kill-switch (`sharingOn()`) is a deploy config, not a per-person permission; kept two-way, not one-way, because nobody is hurt differently by person — it is on for everyone or off for everyone, and it is on in every deploy today (`SHARING.enableArtifactSharing: true`) | no | fixed (confirmed two-way, no change needed) |
| f.02 | cases.md 7, obj-lb-playbook.lb-playbook-archive-archive~qa-automation-owner-gate | missed-reference-page (checked) | re-opened the LB-642 done gap row (`be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_5.json`) to confirm the automation's own refusal wording is what the app would show, not a generic error; confirmed `archiveWords`/`unarchiveWords` already fall back to the automation's own `message` | no | fixed (confirmed, noted in today.md o.02 and the PR) |

## Pre-mortems
- It is 3 months later and "the list and the playbook page carry the Admin case" failed: an Admin reports they still cannot see a colleague's draft. The likely reason: the app's `sharing` setting was turned off for a tenant, so `PlaybooksListScreen` falls back to `isOwner` for everyone including Admins. Does the outcome already guard against it? no — this is the known, accepted limit from cases.md o.01/hard-parts hp.sharing-kill-switch, called out in the PR rather than silently fixed, since the setting is always on today and changing that is a separate, larger decision.
- It is 3 months later and "Archive/Restore are offered to the admin" failed: an Admin clicks Archive on someone else's playbook and nothing happens, with no error shown. The likely reason: the backend automation on QA still refuses a non-owner archive (LB-642's known gap). Does the outcome already guard against it? yes — `archiveWords`/`unarchiveWords` already show the automation's own refusal words via `toast`, so the Admin sees why, even though the underlying backend gap is not fixed by this slice (called out in today.md o.02, cases.md, and the PR).
