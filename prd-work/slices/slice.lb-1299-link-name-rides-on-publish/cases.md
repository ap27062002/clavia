---
id: cases.lb-1299-link-name-rides-on-publish
kind: cases
slice: slice.lb-1299-link-name-rides-on-publish
change: chg.2026-11-30.lb-1299-link-name-rides-on-publish
status: draft
---

# Cases: slice.lb-1299-link-name-rides-on-publish

## 1. What changes
The owner's first publish sends the link name inside the publish call; a non-owner sends none; set_link_name stays only for an owner whose press publishes nothing.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| obj-lb-playbook.set-link-name | obj-lb-playbook | domain | where the name is sent | yes |
| obj-lb-playbook.set-audience | obj-lb-playbook | domain | who may send the name | yes |
| obj-lb-playbook-version.lb-playbook-publish | obj-lb-playbook-version | domain | the publish call now carries the name | yes |

## 3. Ripple rows
None: no link changes; unique_name is written by the same automation family as before.

## 4. Part-way rows
None: a dialog open before the release sends the old way until reloaded; the server refuses a taken name or a non-owner either way.

## 5. Step kind rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| k.publish-then-name | step | obj-lb-playbook.set-link-name.r.a-failed-publish-keeps-no-link | a refused publish keeps no name | keep | name and version are one call, so neither or both | none | two-way | fe:clavia/playbooks/PublishPlaybookDialog.tsx "await publish({ playbookKey: pb.id, linkName: linkWrites.withPublish })" |

## 6. History rows
None: n/a: the publish history row is unchanged.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| k.same-time | other | obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact | one of two gets the name | keep | the loser's publish is refused, its draft kept | none | two-way | fe:data/playbookAccess.ts "return args.contentChanged ? { withPublish: args.name } : { separately: args.name }" |
| k.who-may | other | obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view | owner only | keep | a non-owner sends no name and no audience | none | answered by PM 2026-11-23 | fe:data/playbookAccess.ts "if (!args.viewerIsOwner || args.linkSet) return {}" |

## 8. Grid by case
| case | answered by |
|---|---|
| happy path | owner's first publish carries the name (t.03) |
| not allowed | a non-owner sends no name (k.who-may) |
| not found | n/a: the publish refuses an unknown key as before |
| bad / empty input | obj-lb-playbook.set-link-name.r.the-link-name-shape, unchanged |
| too many | n/a |
| two at once | k.same-time |
| half-done step | k.publish-then-name |
| linked thing gone | n/a: no linked thing |
| part way | section 4 |
| history | n/a |
| screen states | normal: Published banner; error: "This URL is already taken. Try another slug. Nothing was written." in the dialog and a toast, draft kept |

## 9. Questions
None.
