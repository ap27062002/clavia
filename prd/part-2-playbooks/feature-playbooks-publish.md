---
id: feat.playbooks-publish
kind: feature
title: Publish a playbook and choose who sees it
part: part-2-playbooks
depth: full
status: draft
actors: [actor.lawyer, actor.legal-admin, actor.requester, actor.clavia]
---

# Publish a playbook and choose who sees it

## 1. Job
When a playbook is ready, I want to publish it as a fixed version and choose who can view it, so I can let reviewers and Clavia use it while I keep working on the next draft.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.playbooks-publish.scope.publish | in | one Publish dialog gives the playbook a link name, decides who can view it, and publishes a version | the PM chose the ChargePoint way, with no separate Share | pm:answers.md "one Publish dialog that also decides who can view, and no Unpublish" |
| feat.playbooks-publish.scope.who-publishes | in | who presses Publish: the playbook's owner, and an Admin on the Legal team on any playbook (2026-11-17). An editor who is neither — somebody the playbook's chat is shared with — changes the draft and cannot set it live | one person signs off what reviews use, and the PM gave an Admin every action on every playbook | pm:answers.md "an Admin on the Legal team may do every action on every playbook, their own and anybody else's" · pm:answers.md "owner only: editors change the draft, and only the owner presses Publish, so one person signs off what reviews use" |
| feat.playbooks-publish.scope.set-audience | in | who can view: only named people, or everyone at the workspace when the app's settings offer it | the app's settings decide which choices are offered | pm:answers.md "the app's own settings decide whether" |
| feat.playbooks-publish.scope.set-link-name | in | a link name the owner picks at the first publish, unique across every kind of artifact | a link must open one playbook and never another | pm:answers.md "unique across every kind of artifact, not only playbooks" |
| feat.playbooks-publish.scope.no-empty-clause | in | publish refuses a playbook with a clause that has no Starting Position, and lists those clauses | a reviewer must never meet an empty clause. Today publish lets it through, which is a gap | pm:answers.md "publish refuses a playbook that has a clause with no Starting Position" |
| feat.playbooks-publish.scope.versions | in | a version is saved only on publish and on duplicate; anyone who may see a playbook opens each older version, read only | a review must point at a version that never changes | pm:answers.md "a version is saved only on publish and on duplicate" · pm:answers.md "anyone who may see a playbook may open each of its older versions, read only" |
| feat.playbooks-publish.scope.restore-version | in | Restore on an older version writes it back into the draft; publishing it stays a separate step. Not built yet | the PM asked for it on 2026-11-02 | pm:answers.md "add a Restore control" |
| feat.playbooks-publish.scope.history | in | each publish and each restore writes one history row with ids only | the PM asked for a record that copies no names or emails | pm:answers.md "copies no names or emails" |
| feat.playbooks-publish.scope.server-enforces | in | the server enforces who may see a playbook, and Clavia's tools read only what the person could open | today the screens only hide a restricted playbook | pm:answers.md "the server enforces who may see a playbook" · pm:answers.md "the agent's tools read only what the person could open on screen" |
| feat.playbooks-publish.scope.unpublish | out | an Unpublish control | the PM chose no Unpublish | pm:answers.md "and no Unpublish" |
| feat.playbooks-publish.scope.public-link | out | a public "Anyone with the link" choice | the PM chose the ChargePoint way, which has none | pm:answers.md "there is no public" |
| feat.playbooks-publish.scope.share-dialog | out | today's separate Share dialog. Its controls stay on the screens page as today's, and removing it is a gap | one Publish dialog decides who can view | pm:answers.md "Vercel's separate Publish and Share was the other option" |
| feat.playbooks-publish.scope.match-contract | out | matching a contract to a playbook | it writes a contract, so it belongs to part-7-contracts | be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json "Set the contract's playbook" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.playbooks-publish.step.open-dialog | press Publish | screen.playbook-artifact.publish | n/a: it opens the Publish dialog and writes nothing |
| feat.playbooks-publish.step.link-name | pick the link name | screen.publish-playbook-dialog.link-name | obj-lb-playbook.set-link-name |
| feat.playbooks-publish.step.who-can-view | choose who can view it | screen.publish-playbook-dialog.who-can-view | n/a: the choice is held in the dialog and written only by Publish |
| feat.playbooks-publish.step.publish | publish | screen.publish-playbook-dialog.publish-changes-publish | obj-lb-playbook-version.lb-playbook-publish |
| feat.playbooks-publish.step.copy-link | copy the link | screen.url-field.copied-copy-link | n/a: it puts the link on the clipboard and writes nothing |
| feat.playbooks-publish.step.old-version | open an older version | screen.playbook-artifact.versions | canvas.set-version |
| feat.playbooks-publish.step.restore | restore an older version into the draft | screen.playbook-artifact.restore-version | obj-lb-playbook.lb-playbook-restore-version |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.playbooks-publish.work.agent-reads | Clavia's tools read the live playbooks, to answer and to pick one for a contract | actor.clavia | n/a: a read; its rules are on obj-lb-playbook/00-about.md |

## 5. Targets
None: no target with a number has been set for Playbooks yet.

## 6. Slices
None: no slice is written yet for part-2-playbooks.

## 7. Questions about scope
None: depth is full, from [dec.2026-11-02.playbooks-depth](../decisions/dec.2026-11-02.playbooks-depth.md). The dialog, the audience and the link name come from [dec.2026-10-31.playbook-publish-follows-chargepoint](../decisions/dec.2026-10-31.playbook-publish-follows-chargepoint.md). Versions and history come from [dec.2026-11-02.playbook-versions-and-history](../decisions/dec.2026-11-02.playbook-versions-and-history.md).
