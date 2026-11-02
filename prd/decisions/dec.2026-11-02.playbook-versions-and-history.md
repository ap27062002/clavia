---
id: dec.2026-11-02.playbook-versions-and-history
kind: decision
title: A version is made only on publish and duplicate, publish refuses an empty clause, Restore goes back into the draft, and history rows keep ids only
status: agreed
---

# A version is made only on publish and duplicate, publish refuses an empty clause, Restore goes back into the draft, and history rows keep ids only

## 1. Question
When is a playbook version saved, and who may open an old one? May a playbook with an empty clause be published? Is there a Restore control, and who may use it? What history does a publish write, and how long is it kept? What happens to a clause a contract review cites when it is removed?

## 2. Choice

```decision
id: dec.2026-11-02.playbook-versions-and-history
question: When are playbook versions and history rows made, who may open and restore a version, and what is kept?
options: [a version only on publish and duplicate; anyone who may see opens every version, read only; publish refuses a clause with no Starting Position; an owner or editor restores an old version into the draft, and publishing stays separate; each publish and restore writes one history row of ids, kept forever; a clause a review cites is removed and the review reads it from its pinned version | a version also on each agent save | no Restore control]
chosen: a version only on publish and duplicate; anyone who may see opens every version, read only; publish refuses a clause with no Starting Position; an owner or editor restores an old version into the draft, and publishing stays separate; each publish and restore writes one history row of ids, kept forever; a clause a review cites is removed and the review reads it from its pinned version
reason: the PM answered each part in chat on 2026-11-02. pm:answers.md "a version is saved only on publish and on duplicate". pm:answers.md "anyone who may see a playbook may open each of its older versions, read only". pm:answers.md "publish refuses a playbook that has a clause with no Starting Position". pm:answers.md "add a Restore control". pm:answers.md "copies no names or emails". pm:answers.md "forever, ids only". pm:answers.md "remove it, and the review uses its version". The same answer asked for the whole app that a deleted linked thing shows a plain deleted state, pm:answers.md "show a plain deleted state, never a blank or a crash". pm:answers.md "publish refuses a playbook with no clauses at all".
door: one-way
decided_by: Saumya Pandey
date: 2026-11-02
answers: [q.obj-lb-playbook-version-when-made, q.obj-lb-playbook-version-who-opens-old, q.obj-lb-playbook-version-publish-refuses-empty, q.obj-lb-playbook-restore-version-control, q.obj-lb-playbook-version-publish-history-row, q.obj-lb-playbook-history-kept-for, q.obj-lb-playbook-clause-remove-a-cited-clause, q.obj-lb-playbook-replaced-clause-a-review-cites, q.obj-lb-playbook-version-publish-no-clauses]
changes: [obj-lb-playbook-version.r.a-version-is-made-only-on-publish-and-duplicate, obj-lb-playbook-version.r.anyone-who-may-see-opens-every-version, obj-lb-playbook-version.lb-playbook-publish.r.a-clause-with-no-starting-position-is-refused, obj-lb-playbook-version.lb-playbook-publish.r.each-publish-writes-one-history-row, obj-lb-playbook.lb-playbook-import-from-eb.r.clauses-the-agent-dropped-are-removed, obj-lb-playbook.lb-playbook-duplicate.r.the-copy-gets-version-1, obj-lb-playbook.lb-playbook-restore-version.r.restore-writes-the-old-clauses-into-the-draft, obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore, obj-lb-playbook.lb-playbook-restore-version.r.a-restore-writes-one-history-row, obj-lb-playbook.lb-playbook-restore-version.r.a-clause-a-review-cites-is-removed-too, obj-lb-playbook-clause.remove.r.versions-keep-a-removed-clause, obj-lb-playbook-clause.remove.r.a-clause-a-review-cites-is-removed-too, conv.deleted-link.r.a-deleted-link-reads-as-deleted, obj-lb-playbook-clause.remove~obj-lb-contract-review-clause.l.playbook-clause, obj-lb-playbook-clause.remove~obj-lb-playbook-version.l.snapshot-clauses, obj-lb-playbook-version.history.published, obj-lb-playbook-version.l.author, obj-lb-playbook-version.l.snapshot-clauses, obj-lb-playbook-version.lb-playbook-publish.t.finish-clauses, obj-lb-playbook.history.playbook-events, obj-lb-playbook.l.last-editor, obj-lb-playbook.l.owner, obj-lb-playbook.l.shared-with, obj-lb-playbook.lb-playbook-archive-delete~chat-thread.l.playbook, obj-lb-playbook.lb-playbook-archive-delete~legal-request.l.playbook, obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook-version.l.playbook, obj-lb-playbook.lb-playbook-import-from-eb~obj-lb-contract-review-clause.l.playbook-clause, obj-lb-playbook.lb-playbook-import-from-eb~obj-lb-playbook-clause.l.playbook, obj-lb-playbook.lb-playbook-restore-version~obj-lb-contract-review-clause.l.playbook-clause, obj-lb-playbook.lb-playbook-restore-version~obj-lb-playbook-clause.l.playbook, obj-lb-playbook.lb-playbook-restore-version.r.restore-version-sits-in-the-title-menu, obj-lb-playbook.lb-playbook-restore-version.t.menu-item, chat-thread.l.playbook, legal-request.l.playbook, obj-lb-contract-review-clause.l.playbook-clause, conv.deleted-link.r.a-gone-person-reads-deleted-user, obj-lb-playbook-version.lb-playbook-publish.r.a-playbook-with-no-clauses-is-refused]
may_change_if: a law asks the firm to erase a person's id from history, not only their name
```

## 3. Why
**Where history rows are stored is the developers' call.** The four kinds are on `kinds-playbook-history.md`. No object holds them yet, and that is a findings row.

**Today is a gap.** Publish writes no history row and lets an empty clause through. Restore has no control and writes no history. The whole-app deleted-state rule lives on `conventions/deleted-link.md`, and parts other than Playbooks still owe the same check.

**Reopened on 2026-11-03.** Saumya Pandey asked for the Playbooks sharing rules to go back to the PM team (pm:request-2026-11-03-playbook-sharing-questions.md "add sharing questions as well in open questions"). obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view is unknown again, on q.playbook-sharing-who-publishes, and this decision no longer carries it.
