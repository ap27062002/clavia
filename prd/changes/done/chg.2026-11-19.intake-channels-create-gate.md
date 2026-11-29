---
id: chg.2026-11-19.intake-channels-create-gate
kind: change
title: A channel gets its own piece of work to pass the create run's gate, and 61 older rules name their own feature again
status: done
---

# A channel gets its own piece of work to pass the create run's gate, and 61 older rules name their own feature again

## 1. Why
Saumya Pandey, engineering lead, asked for Intake part 2's tickets to cover the work end to end. Nothing let a channel through the create run's gate: today it lets in only a signed-in person (`be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_72.json "boolean signedIn = hasId || email"`), so every request raised from a channel would be refused. This note gives that its own action page, not built yet, and moves the rule that says it there with rename_ids.py. The open one-way q.legal-request-channel-how-the-run-knows-the-channel-called is reused, not asked again.

It also fixes F-2026-11-19-728659: adding Intake part 2's actions moved 61 thing rules into feat.intake-channels, because a thing rule with no `feature:` takes the home of its thing's first action by name. Each now names the home it had before 83698fac.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-intake-settings.let-a-channel-caller-create | added | part-9-settings/legal-intake-settings/let-a-channel-caller-create.md | letting a real channel call through the create run's gate; not built yet; started by the raising and the lift-out |
| legal-intake-settings.let-a-channel-caller-create.r.a-channel-call-keeps-its-sender | changed | part-9-settings/legal-intake-settings/let-a-channel-caller-create.md | moved from the create run's page (old id legal-intake-settings.legal-intake-create-request.r.a-channel-call-keeps-its-sender), with its two examples; it now follows its action's feature and quotes today's gate |
| legal-intake-settings.let-a-channel-caller-create.x.a-matched-sender-keeps-their-key | added | part-9-settings/legal-intake-settings/let-a-channel-caller-create.md | a matched sender who is not signed in keeps their user key |
| feat.intake-channels.scope.a-channel-may-create | added | part-4-requests/feature-intake-channels.md | a channel may call the one create run though it is not a signed-in person |
| feat.intake-channels.work.the-create-gate | added | part-4-requests/feature-intake-channels.md | the piece of work, with its action |
| legal-intake-settings.legal-intake-create-request | changed | part-9-settings/legal-intake-settings/legal-intake-create-request.md | the gate's words point at the new action; started_by is now the new action, which the raising and the lift-out start, so the chain is raising, gate, create run |
| journey.omar-mails-legal-and-asks-again-in-slack, journey.omar-has-a-wrong-join-undone | changed | journeys.md | a step for the gate after each raising and after the lift-out, before the create run |
| legal-intake-settings actions table | changed | part-9-settings/legal-intake-settings/00-about.md | a row for the new action |
| legal-request.r.* (60 rules) | changed | part-4-requests/legal-request/00-about.md | each names `feature: feat.intake-work.scope.prototype-controls`, its home before 83698fac |
| legal-intake-settings.r.one-row-keyed-default | changed | part-9-settings/legal-intake-settings/00-about.md | names `feature: feat.intake-submit.scope.key-and-draft`, its home before 83698fac |

## 3. New and changed rows in full

```change
id: chg.2026-11-19.intake-channels-create-gate
why: nothing let a channel through the create run's gate, and adding the channel actions moved 61 older rules into the wrong feature
decisions: []
added: [legal-intake-settings.let-a-channel-caller-create, legal-intake-settings.let-a-channel-caller-create.x.a-matched-sender-keeps-their-key, feat.intake-channels.scope.a-channel-may-create, feat.intake-channels.work.the-create-gate]
changed: [legal-intake-settings.let-a-channel-caller-create.r.a-channel-call-keeps-its-sender, legal-intake-settings.legal-intake-create-request, legal-intake-settings.r.one-row-keyed-default]
removed: []
```
