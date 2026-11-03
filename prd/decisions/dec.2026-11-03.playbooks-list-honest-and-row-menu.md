---
id: dec.2026-11-03.playbooks-list-honest-and-row-menu
kind: decision
title: The Playbooks list says what went wrong, and a row's Copy Link and Download follow the playbook's state and owner
status: agreed
---

# The Playbooks list says what went wrong, and a row's Copy Link and Download follow the playbook's state and owner

## 1. Question
Two open points from the line, both on the Playbooks list.

LB-308 (slice.obj-lb-playbook-list-paging, o.01 to o.04): the screen page's Error state and its
piece-fails case wrote today's behaviour as the answer. A refused read showed one fixed sentence and
never its reason. A failed clause-count read left a dash with no word. A count cut at 300 clause
rows was shown as true, and a read cut at 200 playbooks said nothing. What must the list show for a
refused, failed, cut or status-less answer?

LB-309 (slice.obj-lb-playbook-list-row-menu, o.01 and o.02): the row menu holds Copy Link and
Download only (obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download). What does Copy
Link copy for a draft or an archived playbook, which has no working link page? Which version does
Download give someone who is not the owner?

## 2. Choice

```decision
id: dec.2026-11-03.playbooks-list-honest-and-row-menu
question: What does the Playbooks list show when a read goes wrong, and what do a row's Copy Link and Download give?
options: [an honest list: a refused read shows its reason in the error line, a failed clause count shows a dash and never 0, a cut list or count says so, and an answer with no status counts as a failure; Copy Link copies the link page once published, else the playbook's own page; Download gives the owner the current draft and anyone else the published version | today's code: one fixed error sentence, a dash with no word, cut counts shown as true]
chosen: an honest list: a refused read shows its reason in the error line, a failed clause count shows a dash and never 0, a cut list or count says so, and an answer with no status counts as a failure; Copy Link copies the link page once published, else the playbook's own page; Download gives the owner the current draft and anyone else the published version
reason: given in chat on 2026-11-03, pm:request-2026-11-03-playbooks-list-honest-and-row-menu.md "a refused answer shows its reason in the error line", pm:request-2026-11-03-playbooks-list-honest-and-row-menu.md "A failed clause count shows a dash, not 0", pm:request-2026-11-03-playbooks-list-honest-and-row-menu.md "A list cut at 300 says so", pm:request-2026-11-03-playbooks-list-honest-and-row-menu.md "An answer with no status counts as a failure". For the row menu, pm:request-2026-11-03-playbooks-list-honest-and-row-menu.md "Download: a non-owner gets the published version, the owner the current draft" and pm:request-2026-11-03-playbooks-list-honest-and-row-menu.md "Copy Link: the link page once published, else the playbook's own page"
door: one-way
decided_by: Sujal Aggarwal
date: 2026-11-03
answers: []
changes: [obj-lb-playbook.r.the-list-says-what-went-wrong, obj-lb-playbook.r.a-row-copy-link-copies-the-link-page-once-published, obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version]
may_change_if: the data layer gains a paged read of a stored object, so the list can read every playbook and every clause row instead of saying it was cut
```

## 3. Why
**One-way door.** Download decides who can take a playbook's draft text out of the app (privacy):
only its owner. Everyone else gets the version published, the only one they were shown.

**What "cut" means here.** Two reads can stop at their limit: the playbook read at 200 playbooks
(obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time) and the clause-count read at 300
clause rows (obj-lb-playbook.r.the-list-figures). The choice says "a list cut at 300 says so, and
pages the rest if the data layer allows". The data layer reads a stored object in one page only (it
pages gated automation reads, not stored-object reads), so neither read pages the rest yet: each
says it was cut. A count read that was cut cannot say which playbooks it counted short, so every
Clauses cell shows a dash then, never a number that may be wrong.

**What "no status" means here.** The list's reads are stored-object reads, whose answer carries no
`success` field. An answer of the wrong shape (no records list) already counts as a failure. Once the
row menu holds only Copy Link and Download, the list calls no automation, so no automation answer
with a missing `success` reaches it. `unwrap`, which every automation call of the app shares, is not
changed by this decision (slice.obj-lb-playbook-list-paging o.03).

**What a reason is.** Only a refusal the platform or an automation answered carries words meant for
a person. Any other error's text (a response of the wrong shape, an internal log line) is not shown;
the fixed sentence stays for it.
