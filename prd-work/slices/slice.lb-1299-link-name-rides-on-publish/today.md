---
slice: slice.lb-1299-link-name-rides-on-publish
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-1299-reader
made_at: 2026-11-30T03:00:00Z
status: draft
slice_kind: bug
---

# Today: the Publish dialog claims the link name after the publish, and for a Legal Admin too

## 1. The ask
> Frontend half of LB-1299 and LB-1356/LB-1294 (backend already deployed on QA today)

Atlas LB-1299 (QA run 2026-11-28, case qa.flow.playbooks-publish.two-pick-one-name): two owners
pressed Publish with one link name at once; the loser's playbook was still made live with one
version and no link name. Atlas LB-1356 and LB-1294 (cases admin-cannot-set-link-name-r and
admin-cannot-set-audience-r): a Legal Admin who is not the owner set the link name and the audience by
a direct call. The backend half is on QA (2026-11-30): `LB | playbook.publish` 6ae185a10b29da15b96fce87
deploy #14 takes an optional `link_name` and refuses a taken one before it writes a version
("Refused: This URL is already taken. Try another slug. Nothing was written."); `LB | playbook.edit`
6ae9162c9be7ac5b0797fb4b deploy #22 refuses `set_link_name` and `set_audience` for every non-owner.
Engineering (Harshal Kotti, 2026-11-30) decided the dialog sends the name inside the publish call.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact.lb-1299 | rule-differs | obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact | publishes first and sends set_link_name after, so the loser of a race goes live with no link |
| rule-differs:obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view.lb-1356 | rule-differs | obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view | a Legal Admin's first publish of someone else's playbook still sends set_link_name |

Seeds given to find_touched.py: the two rules above.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact | part-2-playbooks/obj-lb-playbook/set-link-name.md | changes | seed; text kept, gains how the loser stays a draft, and a code source | t.01, t.03 |
| obj-lb-playbook.set-link-name.r.a-failed-publish-keeps-no-link | part-2-playbooks/obj-lb-playbook/set-link-name.md | changes | added by reader: its text named the old order (set_link_name after the publish) | t.01, t.03 |
| obj-lb-playbook.set-link-name.r.the-link-name-is-set-once | part-2-playbooks/obj-lb-playbook/set-link-name.md | changes | added by reader: its code source quoted the removed line | t.03 |
| obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view | part-2-playbooks/obj-lb-playbook/set-audience.md | changes | seed; gains the Admin's publish sending neither, and a code source | t.02, t.04 |
| obj-lb-playbook.set-link-name.t.available, .t.taken, .t.copy-waits | part-2-playbooks/obj-lb-playbook/set-link-name.md | reads | the screen words are kept | t.05 |
| obj-lb-playbook.f.unique-name | part-2-playbooks/obj-lb-playbook/00-about.md | reads | the field written; its shape is unchanged | t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/playbooks/PublishPlaybookDialog.tsx | n/a | n/a | yes | run(): saves the draft, publishes, then sends set_link_name and set_audience |
| fe:data/playbookActions.ts | n/a | n/a | yes | usePublishPlaybook maps the publish input; setLinkNameInput builds the edit op |
| fe:data/automationTypes.ts | n/a | n/a | yes | PublishPlaybookInput, the publish automation's input type |
| fe:data/callables.ts | n/a | n/a | yes | PUBLISH_PLAYBOOK binding: parameters and overridable list |
| fe:data/playbookAccess.ts | n/a | n/a | yes | publishGate and isOwner |
| fe:clavia/playbooks/playbookModel.ts | n/a | n/a | yes | refusalWords takes the "Refused:" tag off a refusal |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Before the fix the dialog published first and sent set_link_name only after the publish landed, so a name taken in between left the playbook live with a version and no link name. | obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact | fe:clavia/playbooks/PublishPlaybookDialog.tsx "if (!linkSet) await edit(setLinkNameInput(pb.id, name_))" (origin/main 243a842a5) | no |
| t.02 | Before the fix that same line ran for any viewer, so a Legal Admin who is not the owner sent set_link_name on a first publish; set_audience was already held to the owner. | obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view | fe:clavia/playbooks/PublishPlaybookDialog.tsx "if (audienceDirty && viewerIsOwner) await edit(setAudienceInput(pb.id, audience, people))" | no |
| t.03 | With the fix, linkNameWrites sends the name with the publish on an owner's first publish, through set_link_name only when nothing is published, and nowhere for a non-owner. | obj-lb-playbook.set-link-name.r.a-failed-publish-keeps-no-link | fe:data/playbookAccess.ts "return args.contentChanged ? { withPublish: args.name } : { separately: args.name }" | yes |
| t.04 | The publish wrapper maps linkName to link_name only when it is given. | obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view | fe:data/playbookActions.ts "...(input.linkName ? { link_name: input.linkName } : {})," | yes |
| t.05 | A refusal shows its own words (the "Refused:" tag off) in the dialog and a toast, and keeps the input. | obj-lb-playbook.set-link-name.t.taken | fe:clavia/playbooks/playbookModel.ts "return message.replace(/^\s*Refused:\s*/i, '').trim()" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the link name is a plain field, unique_name; no JSON id path holds it | 0 |
| used-by | grep app/src for setLinkNameInput and usePublishPlaybook: the Publish dialog is the only caller of either | 0 |
| history | the publish writes its history row server side; this change adds none | 0 |
| timer | the name settles after 400 ms before its lookup; unchanged | 0 |
| shared-code | PUBLISH_PLAYBOOK binding is used only by usePublishPlaybook | 0 |
| copy | Duplicate copies no link name | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact | a taken name refuses the publish | the loser goes live with no link | wrong-fact |
| d.02 | t.02 | obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view | only the owner sets the link name | the Admin's dialog sends it | wrong-fact |

Both are code errors; the book is right and the code now follows it.

## 7. Already true?
Answer: no
- t.01, t.02.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | No agreed proof row checks the race or the Admin's publish in proofs.md; the QA cases qa.flow.playbooks-publish.two-pick-one-name and the admin-cannot-* cases are the checks. A proof row is owed to write-proofs. | no | t.01, t.02 |
