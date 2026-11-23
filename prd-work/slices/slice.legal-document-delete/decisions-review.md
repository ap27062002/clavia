---
slice: slice.legal-document-delete
kind: decision-review
round: 1
reviewer: decision-reviewer-lb1020
judged: d67595929f240292cc706a0a76527e9c29cfdb6cf805baece96b56118cb99680
status: done
skill_version: git:746d10f0 files:882d9a07
---

# Decision review, round 1: slice.legal-document-delete

| measure | count |
|---|---|
| outcomes checked | 0 |
| reference quotes opened | 0 |
| two-way doors re-tested | 0 |
| pre-mortems written | 0 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|

## Pre-mortems
None: this slice has no decision outcome. list_open.py found no open question and no one-way row, questions.md says "None: no one-way doors", and blind_doors.py wrote no copy. I tried to break that "nothing to decide" claim and it holds:

- **cases.md, 6 rows.** The 5 ripple rows keep what the book already says (cascade, clear, keep, keep, cascade); the built change (5c0cb13d) only filters ids out of the page's documents read after the delete answers ok, so no server step, link or stored field moves. No row hides a door.
- **o.02, the outcome rule** (carried by the owed write-prd fix of bug.deleted-document-stays-in-tab). It is a screen behaviour of the deleter's own page: an id whose delete answered ok is dropped from every later read for the page's life, kept in page memory only (`deletedDocIds`), starting empty on each load. Door tests: stored data no (nothing written), people part way no (a request page has no members, runs or queues the filter changes), deletes data no (the server delete is unchanged and already decided under dec.2026-11-03.a-document-delete-is-permanent-and-legal-only), sends no, money no, law or privacy no (it hides, never shows, a deleted document; erase rules unchanged), permissions no (legal-document.delete.r.only-legal-may-delete unchanged, the filter runs only after an allowed delete). Hiding for the page's life is only safe because a delete cannot be undone; that is decided (legal-document.delete.r.nothing-brings-a-deleted-document-back, q.legal-document-delete-is-reversible-after-all answered "the permanent rule stands"), so the filter cannot hide a document that comes back.
- **legal-document.delete.k.deleted-on-show, the pane choice.** Falling to the first document left or the empty state, with the address still naming the gone id, is a screen choice the code already makes on any unmatched id (`docs.find((d) => d.id === docId) ?? docs[0]`). The editor leaving the gone document drops unsaved words, but that loss is already a book rule (legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost) and comes from the decided delete, not from this pick. No stored data, send, permission or privacy change, so it is a two-way screen pick for write-prd, not a PM question.
- **Hard parts left out of slice** (chat viewer, other people's open pages, half-way delete) are risks with named slices; each of those slices must ask its own doors (the other-pages one touches what other people see), but none is decided here.

It is 3 months later and this slice failed. The likely reason: the owed write-prd fix of bug.deleted-document-stays-in-tab is never written, so legal-document.delete.k.changed-while-open keeps its false n/a and the proofs from hp.late-or-stale-read-brings-it-back and hp.failed-read-keeps-old-rows have no rule to hang on. Guarded only by chg.md naming o.02 and bugs.md holding the row as todo; the next line steps must carry it.
