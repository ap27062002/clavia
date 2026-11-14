---
slice: slice.legal-repository-document-set-end-date-edge
finder: scale
status: done
---

# Finder: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|

0 rows. Read `limits.md` (made by `find_limits.py` from the 4 code files cited on
`legal-repository-document.set-end-date`'s page): it names 0 candidate rows — "no limit found in
the cited files." Then read `n_plan`'s code around it anyway, since `limits.md` only catches a
read guarded by a size number (`.take(N)`, paging, a fixed `limit:`), not every loop, and followed
every call the touched action makes: it reads one document (`d`), mutates it in memory (`nd`), and
writes it back as SET/UNSET field ops — no list is read or paged for the `endDate` case (unlike
`counterparty`, which reads up to 25 stored names elsewhere in the same automation, or the
retention timer, which reads every past-retention document on its own nightly sweep). The
rework-the-clock and today-link rules touch exactly one document per save, so there is no
100/200/500/1000-row read, batch or loop on THIS action for the scale finder to flag; the one
number the retention math uses, `plusYears(7)`, is a fixed constant, not a read limit. A scale
hard part for this feature would sit on `legal-repository-document.erase-after-retention`'s own
nightly sweep, a different action, outside this slice's touched rows.
Evidence: `be:backend/entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "Map d = row(v('doc'))"`.
