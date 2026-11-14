---
id: dec.2026-11-14.playbook-sharing-who-else-sees
kind: decision
title: Besides who the owner picks, an editor sees a playbook in every state and a Legal Admin sees every playbook
status: agreed
skill_version: git:a264ba28 files:829bc25f
---

# Besides who the owner picks, an editor sees a playbook in every state and a Legal Admin sees every playbook

## 1. Question
`obj-lb-playbook.r.who-may-see-a-playbook` was reopened on 2026-11-03 at Saumya Pandey's request,
along with the other playbook sharing rules (pm:request-2026-11-03-playbook-sharing-questions.md
"add sharing questions as well in open questions"). Besides the people the owner picks to view a
playbook, who else may see it — and does the server check it?

## 2. Choice

```decision
id: dec.2026-11-14.playbook-sharing-who-else-sees
question: Besides the people the owner picks to view a playbook, who else may see it?
options: [as decided: editors see it in every state, and a Legal Admin sees every playbook; editors see it in every state, and a Legal Admin sees only what is shared with them; only the owner and the picked viewers see it, and a Legal Admin sees only published playbooks]
chosen: as decided: editors see it in every state, and a Legal Admin sees every playbook
reason: pm:answers.md "as decided: editors see it in every state, and a Legal Admin sees every playbook"
door: one-way
decided_by: Sujal Aggarwal
date: 2026-11-14
answers: [q.playbook-sharing-who-else-sees]
changes: [obj-lb-playbook.r.who-may-see-a-playbook, canvas.l.playbook, obj-lb-playbook.lb-playbook-archive-archive~canvas.l.playbook, obj-lb-playbook.s.draft, obj-lb-playbook.set-audience.t.share-on-a-draft]
may_change_if: the Teams and Roles overlay maps Admin, Senior and Junior onto stored roles in a way that changes who counts as a Legal Admin (dec.2026-11-01.teams-and-roles-decide-visibility)
```

## 3. Why
This confirms the rule's own recommended option, already carried by the two earlier decisions this
rule was reopened out of —
[dec.2026-10-31.playbook-publish-follows-chargepoint](dec.2026-10-31.playbook-publish-follows-chargepoint.md)
and
[dec.2026-11-02.who-may-see-and-change-a-playbook](dec.2026-11-02.who-may-see-and-change-a-playbook.md)
— and matches the condition `obj-lb-playbook.c.may-see`, which already states this outcome in full:
anyone who may edit sees it in every state, besides its owner, anyone the chat is shared with and an
Admin on the Legal team, and the audience only adds viewers, never takes an editor away. No rule
text changes; `obj-lb-playbook.r.who-may-see-a-playbook` moves from `unknown` back to `decided`.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
