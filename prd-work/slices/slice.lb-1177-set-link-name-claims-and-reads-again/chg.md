---
id: chg.2026-11-30.lb-1177-set-link-name-claims-and-reads-again
kind: change
title: set_link_name claims a link name and reads again, so two playbooks never keep one name
slice: slice.lb-1177-set-link-name-claims-and-reads-again
status: open
---

# set_link_name claims a link name and reads again, so two playbooks never keep one name

## 1. Why
LB-1177 (automated QA run LB-1123, 2026-11-28): `set_link_name` on `LB | playbook.edit` paged only
live playbooks and wrote the name with no read after the write, so two drafts given one name at the
same moment both kept it, and a name held by a draft or an archived playbook was not seen. The book
already says only one of two gets the name, and that the server holds it
(obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact,
dec.2026-11-30.the-server-shapes-claims-and-keeps-the-link-name). `LB | playbook.publish` already
claims and reads again; `set_link_name` now does the same. This is a code error: the book text is
kept, and only the section 1 words and the rule's sources follow the code.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact | changed | part-2-playbooks/obj-lb-playbook/set-link-name.md | the rule's sentence is kept; its sources gain the edit automation's own lines for the any-status check and the earlier-claim-keeps-it read; why: t.02, t.03, d.01, rule-differs:obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact.lb-1177 |
| obj-lb-playbook.set-link-name | changed | part-2-playbooks/obj-lb-playbook/set-link-name.md | section 1 words follow the code: since LB-1177 set_link_name looks at every other playbook in any status, claims, reads again and gives the name back to the earlier claim; why: t.02, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-30.lb-1177-set-link-name-claims-and-reads-again
why: set_link_name saw only live playbooks and never read after its write, so two drafts could keep one link name; the book text is kept and the code follows it
decisions: [dec.2026-11-30.the-server-shapes-claims-and-keeps-the-link-name]
added: []
changed: [obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact, obj-lb-playbook.set-link-name]
removed: []
```

### part-2-playbooks/obj-lb-playbook/set-link-name.md, 2. Rules

#### obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact · No two artifacts of any kind share a link name
**If** the link name is already held by any artifact, a playbook or any other kind, **then the system shall** refuse the publish, write no link name, and say "This URL is already taken. Try another slug"; the server enforces it, so of two people who pick one name at once only one gets it, and the other's playbook stays a draft with no new version: the first publish carries the name and claims it before it writes a version.
