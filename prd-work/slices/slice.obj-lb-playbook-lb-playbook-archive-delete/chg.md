---
id: chg.2026-11-13.lb-642-playbook-hard-delete
kind: change
title: A playbook delete is permanent whatever names it, and only the owner or a legal admin deletes (Atlas LB-642)
slice: slice.obj-lb-playbook-lb-playbook-archive-delete
status: open
---

# A playbook delete is permanent whatever names it, and only the owner or a legal admin deletes (Atlas LB-642)

## 1. Why
QA reported on Atlas LB-642 that Delete on a published or contract-used playbook archives it instead. The book had ruled on 2026-11-09 that every delete is complete; Harshal Kotti answered on 2026-11-13 the two points still open: nothing is kept for the contracts and reviews that name the playbook, and only the owner or a legal admin may delete.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-delete.r.a-pinned-reviews-reference-after-a-delete | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | unknown to decided: a delete keeps nothing for the contracts and reviews that name the playbook; why: request, t.03, h.01; decided: dec.2026-11-13.a-playbook-delete-keeps-nothing-for-reviews: nothing is kept, copied or blocked for contracts and reviews; only the owner or a legal admin deletes |
| obj-lb-playbook.lb-playbook-archive-delete.r.the-owner-or-a-legal-admin-deletes | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | confirmed: the owner or a legal admin, nobody else; Delete shown to them on the list row and title menu; the server refuses anyone else; why: request, t.02, t.06, t.08; decided: dec.2026-11-13.a-playbook-delete-keeps-nothing-for-reviews: nothing is kept, copied or blocked for contracts and reviews; only the owner or a legal admin deletes |
| obj-lb-playbook.lb-playbook-archive-delete.r.delete-asks-first | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | the owner or a legal admin is asked first; why: t.04 |
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-contract-review-clause.l.playbook-clause | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | unknown to decided keep: no snapshot, no block; why: request, h.01; decided: dec.2026-11-02.playbook-delete-and-archive: delete for real only a playbook never published and used by no contract, else archive it; a real delete erases clauses and versions and writes one history row of ids; a 6-second Undo in the browser; an Archive item in the title menu; a restored playbook is always a draft; publish refuses an archived playbook; a review under way finishes on its pinned version; a delete that stops half way is finished by pressing Delete again; decided: dec.2026-11-13.a-playbook-delete-keeps-nothing-for-reviews: nothing is kept, copied or blocked for contracts and reviews; only the owner or a legal admin deletes |
| obj-lb-playbook.lb-playbook-archive-delete.t.confirm | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | the dialog no longer says archived instead; why: rule-differs:obj-lb-playbook.lb-playbook-archive-delete.t.confirm, t.04; decided: dec.2026-11-02.playbook-delete-and-archive: delete for real only a playbook never published and used by no contract, else archive it; a real delete erases clauses and versions and writes one history row of ids; a 6-second Undo in the browser; an Archive item in the title menu; a restored playbook is always a draft; publish refuses an archived playbook; a review under way finishes on its pinned version; a delete that stops half way is finished by pressing Delete again |
| obj-lb-playbook.lb-playbook-archive-delete.t.archived-toast | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | the archived toast is taken out; why: rule-differs:obj-lb-playbook.lb-playbook-archive-delete.t.archived-toast, t.05; decided: dec.2026-11-02.playbook-delete-and-archive: delete for real only a playbook never published and used by no contract, else archive it; a real delete erases clauses and versions and writes one history row of ids; a 6-second Undo in the browser; an Archive item in the title menu; a restored playbook is always a draft; publish refuses an archived playbook; a review under way finishes on its pinned version; a delete that stops half way is finished by pressing Delete again |
| obj-lb-playbook.lb-playbook-archive-delete.t.list-item | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | Delete on the row for the owner and a legal admin; why: rule-differs:obj-lb-playbook.lb-playbook-archive-delete.t.list-item, t.06; decided: dec.2026-11-13.a-playbook-delete-keeps-nothing-for-reviews: nothing is kept, copied or blocked for contracts and reviews; only the owner or a legal admin deletes |
| obj-lb-playbook.c.delete-is-real | changed | part-2-playbooks/obj-lb-playbook/00-about.md | names the 2026-11-13 answer; why: request, t.01; decided: dec.2026-11-13.a-playbook-delete-keeps-nothing-for-reviews: nothing is kept, copied or blocked for contracts and reviews; only the owner or a legal admin deletes |
| q.obj-lb-playbook-a-deleted-playbooks-pinned-reviews | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | answered; why: request |
| q.obj-lb-playbook-who-deletes-confirmed | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | the question, answered in chat; why: request |
| obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | its note: v4 was the gap, LB-642 closes it, and the dialog words; why: t.01, t.04 |
| obj-lb-playbook.lb-playbook-archive-delete.r.a-used-or-published-playbook-is-archived-instead | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | stays removed; its note names the rules that replace it; why: t.01 |
| obj-lb-playbook.lb-playbook-archive-delete.r.only-the-owner-deletes | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | stays removed; its note names the rule that replaces it, and drops a screen quote the code no longer has; why: t.02, t.08 |
| obj-lb-playbook.lb-playbook-archive-delete.r.the-screen-says-what-really-happened | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | stays removed; its note names the rule that replaces it, and quotes the old answer instead of the toast the code no longer has; why: t.05 |

## 3. New and changed rows in full

```change
id: chg.2026-11-13.lb-642-playbook-hard-delete
why: QA found the delete still archived; the PM answers close the two open points
decisions: [dec.2026-11-02.playbook-delete-and-archive, dec.2026-11-13.a-playbook-delete-keeps-nothing-for-reviews]
added: []
changed: [obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional, obj-lb-playbook.lb-playbook-archive-delete.r.a-used-or-published-playbook-is-archived-instead, obj-lb-playbook.lb-playbook-archive-delete.r.only-the-owner-deletes, obj-lb-playbook.lb-playbook-archive-delete.r.the-screen-says-what-really-happened, obj-lb-playbook.lb-playbook-archive-delete.r.a-pinned-reviews-reference-after-a-delete, obj-lb-playbook.lb-playbook-archive-delete.r.the-owner-or-a-legal-admin-deletes, obj-lb-playbook.lb-playbook-archive-delete.r.delete-asks-first, obj-lb-playbook.lb-playbook-archive-delete~obj-lb-contract-review-clause.l.playbook-clause, obj-lb-playbook.lb-playbook-archive-delete.t.confirm, obj-lb-playbook.lb-playbook-archive-delete.t.archived-toast, obj-lb-playbook.lb-playbook-archive-delete.t.list-item, obj-lb-playbook.c.delete-is-real, q.obj-lb-playbook-a-deleted-playbooks-pinned-reviews, q.obj-lb-playbook-who-deletes-confirmed]
removed: []
```

### part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md, 2. Rules

#### obj-lb-playbook.lb-playbook-archive-delete.r.a-pinned-reviews-reference-after-a-delete · A delete keeps nothing for the contracts and reviews that name the playbook
**When** a playbook is deleted, **the system shall** erase it, every clause row and every version row even when a contract names it or a contract review pinned one of its versions, and **shall not** copy a snapshot onto the review, keep a row for it, archive the playbook instead, or refuse the delete for it; the review keeps its own rows, and where it names the playbook, its version or its clause, it reads as deleted (see conv.deleted-link.r.a-deleted-link-reads-as-deleted).

#### obj-lb-playbook.lb-playbook-archive-delete.r.the-owner-or-a-legal-admin-deletes · The owner, or an Admin on the Legal team, deletes a playbook
**When** the person who asks owns the playbook, or is a legal admin (on the Legal team and holding the Admin role), **the system shall** show them Delete on the playbook's list row and in its title menu, and run the delete; **if** the person is neither, **then it shall** not show Delete, and the server shall refuse the call, write nothing, and say so.

#### obj-lb-playbook.lb-playbook-archive-delete.r.delete-asks-first · Delete asks before it does anything
**When** the owner or a legal admin chooses Delete, **the system shall** first ask in a "Delete Playbook" dialog, and shall do nothing unless they press Delete in it.

#### obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional · Every delete is complete, with no condition at all
**When** a delete is sent, **the system shall** delete the playbook for real, whoever published it and whatever names it — published or not, named by contracts or by none — and **shall not** turn the delete into an archive or refuse it for the playbook's state.

#### obj-lb-playbook.lb-playbook-archive-delete.r.a-used-or-published-playbook-is-archived-instead · A playbook that was published, or that any contract names, is archived instead of deleted
**If** the playbook was ever published, or any contract, open or closed, names it, **then the system shall** not delete it, and shall archive it instead and answer how many contracts name it and how many of them are open. (This guard was removed outright: the PM ruled on 2026-11-09 that a delete is complete, without any condition — obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional.)

#### obj-lb-playbook.lb-playbook-archive-delete.r.only-the-owner-deletes · Only the owner may delete a playbook
**If** the person who asks is not the playbook's owner, **then the system shall** refuse, write nothing, and say "Only the owner of this playbook can archive, unarchive or delete it. Nothing was written." (Overruled 2026-11-09: the owner keeps the delete and a Legal Admin now has it on every playbook — obj-lb-playbook.lb-playbook-archive-delete.r.the-owner-or-a-legal-admin-deletes.)

#### obj-lb-playbook.lb-playbook-archive-delete.r.the-screen-says-what-really-happened · When the delete became an archive, the playbook comes back and the screen says so
**When** the answer says the playbook was archived instead, **the system shall** put the playbook back in the list, as archived, and say "“<name>” was archived, not deleted —" with the number of open contracts that still use it. (A delete no longer becomes an archive — obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional — so this screen behaviour goes with the guard; it is kept as the record of today's code.)

### part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md, 4. Ripple

| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-contract-review-clause.l.playbook-clause | obj-lb-contract-review-clause.l.playbook-clause | keep | the review clause row stays (it is part-7's record) and keeps the clause key it holds; the delete erases that clause and the version the review pinned anyway, copies no snapshot onto the review, and is not refused for it; where the review names the playbook, version or clause it reads as deleted | obj-lb-playbook.lb-playbook-archive-delete.r.a-pinned-reviews-reference-after-a-delete | decided | see obj-lb-playbook.lb-playbook-archive-delete.r.a-pinned-reviews-reference-after-a-delete |

### part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-delete.t.confirm | screen.confirm-delete-playbook.delete | This will permanently delete “<name>” with its clauses and versions, even if it was published or a contract uses it. | the delete is complete, with no condition, versions included, and nothing is archived instead; the dialog no longer says it is archived instead | obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional | yes |
| obj-lb-playbook.lb-playbook-archive-delete.t.archived-toast | screen.confirm-delete-playbook.delete | n/a: no words; LB-642 takes out the toast “<name>” was archived, not deleted | a delete never becomes an archive any more, so no screen says it did; a refused delete brings the row back with the automation's own words | obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional | yes |
| obj-lb-playbook.lb-playbook-archive-delete.t.list-item | screen.playbooks-list-screen.delete | Delete | asks first, then deletes with Undo as the title menu's Delete does; on the row for the owner and for a legal admin, and for nobody else | obj-lb-playbook.lb-playbook-archive-delete.r.the-owner-or-a-legal-admin-deletes | yes |

### part-2-playbooks/obj-lb-playbook/00-about.md, 8. Conditions

| id | name | test, in plain words | source |
|---|---|---|---|
| obj-lb-playbook.c.delete-is-real | a delete may really delete | always: on 2026-11-09 the PM removed every condition, so every delete is complete — published or not, named by contracts or by none — and none archives instead (obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional). Nothing is kept for the contracts and reviews that name it (obj-lb-playbook.lb-playbook-archive-delete.r.a-pinned-reviews-reference-after-a-delete). Automation version 4 deleted only a never-published playbook no contract references, and archived any other, the gap `f.playbook-delete-still-conditioned-and-owner-only`, closed by Atlas LB-642 | pm:answers.md "completely and without any condition" · pm:answers.md "there is no contract playbook relation to be established" |

### part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md, 8. Open questions

q.obj-lb-playbook-a-deleted-playbooks-pinned-reviews is answered (pm:answers.md "there is no contract playbook relation to be established"), and q.obj-lb-playbook-who-deletes-confirmed is added, answered (pm:answers.md "No one other should be able to delete").
