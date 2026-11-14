---
id: hard-parts.slice.legal-repository-document-set-end-date
kind: hard-parts
slice: slice.legal-repository-document-set-end-date
change: chg.2026-11-14.legal-repository-document-set-end-date
status: done
skill_version: git:a264ba28 files:829bc25f
---
<!-- TEMPLATE for <book>-work/slices/slice.legal-repository-document-set-end-date/hard-parts.md. The hard-part judge writes it.
     Section 1: one row per finder file. rows: how many rows the file has.
     Section 2: id hp.<slug>. found by: finder row ids (book.1, scale.2). Every finder row appears here once.
     becomes: one or more targets split by "; ". Each is a row id in cases.md, a q. id, "proof: <what to prove>", or "out of slice: <slice id>" (a risk left for later: the slice that will take it).
     Example: "label.delete~task.l.labels; proof: a label on task 501 is gone after the delete". check.py H05 checks each target.
     status: kept, or dropped (reason in becomes). Two finder rows of one fault go in one kept row's found by.
     (Older files may have a merged row, "same as hp.<id>" in becomes; H02 counts it with its kept row.)
     Section 3: every prompt, with the hard parts it led to, or "does not apply: <reason>". -->

# Hard parts: slice.legal-repository-document-set-end-date

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 3 |
| code | the code of the touched actions, at the newest version | finders/code.md | 3 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.clock-rework-covers-set-and-clear | A build could rework the retention clock (empty `autoRenewalEndedOn`) only when a new day is picked, and skip it on Clear, or could re-base the clock on a same-day re-pick or a Clear-on-blank that changes nothing. | This change's one rule says "changes or clears"; a split set/clear code path, or a missing no-op guard, would silently break the already-decided answer. | book.1, code.2, code.3 | legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock; be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "if (e != null) set('endDate', e.toString()) else unset('endDate')" · "if (day(d.autoRenewalEndedOn) != null) unset('autoRenewalEndedOn')" · "if ((e == null ? '' : e.toString()) == str(d.endDate)) return out(ok: true, document: view(d, today))" | already decided and already implemented as one unconditional line that runs for both a picked day and Clear, gated by an earlier no-op return for the unchanged case; no grid row or question is missing | dropped |
| hp.mid-delete-and-same-time-already-decided | A build could treat "the document is being erased or deleted while this edit is open" and "two Legal users edit the same document at once" as open risks of this ticket. | This change's action edits the same thing the retention timer and a delete can remove mid-flight, which is exactly the shape a plain build would re-litigate. | book.2 | legal-repository-document.set-end-date~legal-repository-document.s.past-retention; legal-repository-document.set-end-date.k.deleted-link; legal-repository-document.set-end-date.k.same-time | already decided on this action's own page: part-way answer "clear", same-time via the stale-write refusal with a worked example, deleted-link via the gone-document refusal; nothing new for this change | dropped |
| hp.end-date-warn-before-retention-needs-a-proof | A build of the End date UI (t.04, this ticket's own work) could call Update once with the picked day, read `ok`/`document` back and save, and never wire the two-step confirm the backend requires whenever the edit newly crosses into retention. | The confirm gate is shared code, not endDate-specific, so nothing about the `endDate` case in isolation tells a builder it must exist; `today.md`'s own code read (t.01-t.03) never mentions it, and no `prd/proofs.md` row yet exercises this flow through set-end-date. | book.3, code.1 | legal-repository-document.set-end-date.t.erase-warning; be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "if (willBeDue && !wasDue) {" · "if (!isOn(p.confirm)) return out(needsConfirm: true, warning: warning, document: view(d, today))" · "set('eraseNotBefore', now + 24L * 3600 * 1000)" | proof: an End date edit (a picked day or Clear) that would newly put the document more than 7 years past its end warns before saving, saves and sets erase-not-before 24 hours out only when confirmed, and Cancel saves nothing | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: the End date is a date field on the document itself (`endDate`); nothing moves to JSON or to a new id shape for this change |
| Scale and read limits | does not apply: find_limits.py found no read limit in the touched files, and the Update call reads and writes one document row by id, no list or page |
| Abuse | does not apply: the save is checked at the server on every call (legal-repository-document.set-end-date.k.server-check, legal-repository-document.r.every-call-is-checked-at-the-server, both decided); this change adds no new unchecked path |
| Who may do it | does not apply: who_may is unchanged (actor.lawyer, actor.legal-admin), decided via legal-repository-document.r.only-legal-roles-use-the-repository |
| How it reaches people | hp.end-date-warn-before-retention-needs-a-proof |
| Links to other things | does not apply: legal-repository-document.set-end-date touches no link (touches: []); the End date is held on the document itself, not a link |
| History that must survive a delete | does not apply: the history row is legal-repository-document.history.none; nothing is copied into history by this action, before or after the change |
| People part way through | hp.clock-rework-covers-set-and-clear, hp.mid-delete-and-same-time-already-decided |
| Different behaviour per kind | does not apply: this action edits no list of kinds (edits_kinds: []) |
| Two things at the same time | hp.mid-delete-and-same-time-already-decided |
| A trigger or timer that runs twice | hp.clock-rework-covers-set-and-clear |
| Old data and the move to the new rule | does not apply: no field, kind or rule shape is added; existing documents' End date and the day Renewal left Auto are read and written the same way before and after this UI-only change |
