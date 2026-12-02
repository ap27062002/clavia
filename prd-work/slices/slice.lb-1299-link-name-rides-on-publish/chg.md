---
id: chg.2026-11-30.lb-1299-link-name-rides-on-publish
kind: change
title: The owner's first publish carries the link name, and a viewer who is not the owner sends none
slice: slice.lb-1299-link-name-rides-on-publish
status: open
---

# The owner's first publish carries the link name, and a viewer who is not the owner sends none

## 1. Why
LB-1299: the loser of a link name race was made live with no link, because the dialog published
first and claimed the name after. LB-1356 and LB-1294: a Legal Admin who is not the owner could set
the link name and the audience. The backend now takes the name inside the publish and refuses both
edit ops for a non-owner; the dialog follows (dec.2026-11-30.the-link-name-rides-on-the-publish,
decided by engineering, Harshal Kotti). The rules already said this; their text gains how, and their
code sources move to the new lines.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact | changed | part-2-playbooks/obj-lb-playbook/set-link-name.md | target text kept; the loser stays a draft with no new version, because the first publish claims the name before it writes one; why: rule-differs:obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact.lb-1299, d.01 |
| obj-lb-playbook.set-link-name.r.a-failed-publish-keeps-no-link | changed | part-2-playbooks/obj-lb-playbook/set-link-name.md | the name rides in the publish call, written with the version or not at all; why: t.03 |
| obj-lb-playbook.set-link-name.r.the-link-name-is-set-once | changed | part-2-playbooks/obj-lb-playbook/set-link-name.md | code source moved to linkNameWrites; why: t.03 |
| obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view | changed | part-2-playbooks/obj-lb-playbook/set-audience.md | target text kept; a Legal Admin's publish sends neither; why: rule-differs:obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view.lb-1356, d.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-30.lb-1299-link-name-rides-on-publish
why: LB-1299, LB-1356, LB-1294 — the dialog claimed the link name after the publish, and for a Legal Admin too
bug: bug.lb-1299-loser-goes-live
decisions: [dec.2026-11-30.the-link-name-rides-on-the-publish]
added: []
changed: [obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact, obj-lb-playbook.set-link-name.r.a-failed-publish-keeps-no-link, obj-lb-playbook.set-link-name.r.the-link-name-is-set-once, obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view]
removed: []
```

### part-2-playbooks/obj-lb-playbook/set-link-name.md, 2. Rules

#### obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact · No two artifacts of any kind share a link name
**If** the link name is already held by any artifact, a playbook or any other kind, **then the system shall** refuse the publish, write no link name, and say "This URL is already taken. Try another slug"; the server enforces it, so of two people who pick one name at once only one gets it, and the other's playbook stays a draft with no new version: the first publish carries the name and claims it before it writes a version.

#### obj-lb-playbook.set-link-name.r.a-failed-publish-keeps-no-link · A publish that does not happen keeps no link name
**If** the publish fails or is refused, **then the system shall** not write a link name for it: since LB-1299 the owner's first publish carries the name inside the publish call, which writes the name and the version together or neither, so the field stays open and the name is never held for a playbook that never went out.

### part-2-playbooks/obj-lb-playbook/set-audience.md, 2. Rules

#### obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view · Only the owner sets who can view a playbook and its link name
**If** anyone but the playbook's owner asks to set who can view it or its link name, **then the system shall** refuse and write nothing, **and shall** refuse a Legal Admin who does not own it the same as anybody else; editors change the draft, and only the owner presses Publish. A Legal Admin who publishes a playbook they do not own sends neither, so their publish goes through with no link name and no refusal.
