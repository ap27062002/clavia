---
slice: slice.lb-871-repository-status-dropdown
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb871
made_at: 2026-11-16T09:26:41Z
status: draft
slice_kind: bug
skill_version: git:c887d863 files:882d9a07
---

# Today: a terminated Repository document is set back with an Undo link, not from its Status field

The code was read on branch fix/lb-871-status-dropdown, merged with origin/main (171c28cd: "LB-883:
Download ZIP on a group shows feedback while the .zip is prepared (#693)").

## 1. The ask
> Atlas LB-871: Repository document Status dropdown lists Active/Expired/Terminated, inline Undo
> removed.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.set-terminated.r.undo-clears-the-date.undo-link-not-the-status-field | rule-differs | legal-repository-document.set-terminated.r.undo-clears-the-date | a terminated document's Status showed "Terminated · <date>" and an inline Undo link, with no dropdown, so the other choice could not be picked from the Status field |

Seeds given to find_touched.py: legal-repository-document.set-terminated.r.undo-clears-the-date,
legal-repository-document.set-terminated.r.terminated-ends-it-that-day.

The first round of this slice covered only the part of LB-871 that changes no stored value: one
Status dropdown on every document, no Undo link, Terminated set and cleared from it, and Active or
Expired greyed out while q.legal-repository-document-hand-set-status-storage was open (t.04).

Second round, 17 Nov 2026: the PM (Hitansh Chandra) answered that question on Atlas LB-871 (the four
answers are quoted in chg.md §1): a hand-set Active or Expired is allowed for a Legal Admin or the
owner and wins over the dates; a hand-set Active made on or before the End date turns Expired the
day after it, and one made after stays Active; a change to End date or Renewal warns, naming Status,
and drops the hand-set status; a hand-set Expired does not start the 7-year clock. The app side is
built here (t.05 to t.09) against the contract in prd-work/notes/lb-871-backend-prompt.md; the
backend is built separately on QA. The answers are not yet in prd-work/pm/answers.md; the book PR
#758 (`book/lb-871-hand-set-status`) writes the rows.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document.set-terminated.r.undo-clears-the-date | part-6-vault/legal-repository-document/set-terminated.md | reads | seed; the code now follows it as written: the undo is a pick in the Status field | t.01, t.02 |
| legal-repository-document.set-terminated.r.terminated-ends-it-that-day | part-6-vault/legal-repository-document/set-terminated.md | reads | seed; still the same `terminated` op, now reached from the one dropdown on every document | t.03 |
| legal-repository-document.set-terminated | part-6-vault/legal-repository-document/set-terminated.md | reads | action of the seeds | t.01, t.03 |
| legal-repository-document.set-terminated.t.set-to-terminated | part-6-vault/legal-repository-document/set-terminated.md | reads | screen text of the seed action; the save message is unchanged by this slice | n/a: message code not changed |
| legal-repository-document.set-terminated.t.set-back | part-6-vault/legal-repository-document/set-terminated.md | reads | screen text of the seed action; the save message is unchanged by this slice | n/a: message code not changed |
| legal-repository-document.set-terminated.x.ana-ends-the-birch-nda | part-6-vault/legal-repository-document/set-terminated.md | reads | example of r.terminated-ends-it-that-day | t.03 |
| legal-repository-document.set-terminated.x.an-expired-msa-is-terminated | part-6-vault/legal-repository-document/set-terminated.md | reads | example of r.terminated-ends-it-that-day | t.03 |
| legal-repository-document.set-terminated.x.an-auto-renewing-dpa-is-terminated | part-6-vault/legal-repository-document/set-terminated.md | reads | example of r.terminated-ends-it-that-day | t.03 |
| legal-repository-document.set-terminated.x.ana-undoes-it-next-day | part-6-vault/legal-repository-document/set-terminated.md | reads | example of r.undo-clears-the-date: "opens its Status field (Active, Terminated) and picks Active" | t.01, t.02 |
| dec.2026-11-12.terminated-can-be-undone | decisions/dec.2026-11-12.terminated-can-be-undone.md | reads | decision both seed rules name | n/a: decided, not changed |
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | reads | thing of the seeds | n/a: no thing row changes |
| legal-repository-document.c.is-expired | part-6-vault/legal-repository-document/00-about.md | reads | the worked-out status after a clear; the screen now picks which choice clears with the same test | t.02 |
| legal-repository-document.f.terminated-on | part-6-vault/legal-repository-document/00-about.md | reads | the one field the op sets or clears; its shape is unchanged | t.03 |
| legal-repository-document.f.terminated-while-in-force | part-6-vault/legal-repository-document/00-about.md | reads | set and cleared by the same op, unchanged | t.03 |
| legal-repository-document.f.last-updated | part-6-vault/legal-repository-document/00-about.md | reads | moves on the same op, unchanged | n/a: backend not changed |
| legal-repository-document.f.erase-not-before | part-6-vault/legal-repository-document/00-about.md | reads | named by r.undo-clears-the-date; backend not changed | n/a: backend not changed |
| legal-repository-document.f.owner | part-6-vault/legal-repository-document/00-about.md | reads | named by r.terminated-ends-it-that-day (who sees the result); not changed | n/a: backend not changed |
| legal-repository-document.f.shared-with | part-6-vault/legal-repository-document/00-about.md | reads | named by r.terminated-ends-it-that-day; not changed | n/a: backend not changed |
| legal-repository-document.f.general-access | part-6-vault/legal-repository-document/00-about.md | reads | named by r.terminated-ends-it-that-day; not changed | n/a: backend not changed |
| legal-repository-document.s.active | part-6-vault/legal-repository-document/00-about.md | reads | state a clear can land on | t.02 |
| legal-repository-document.s.expired | part-6-vault/legal-repository-document/00-about.md | reads | state a clear can land on | t.02 |
| legal-repository-document.s.terminated | part-6-vault/legal-repository-document/00-about.md | reads | state the op sets | t.03 |
| legal-repository-document.s.past-retention | part-6-vault/legal-repository-document/00-about.md | reads | named by r.undo-clears-the-date; backend not changed | n/a: backend not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/repository/RepositoryDocumentPage.tsx | n/a | n/a | yes | added by reader: the Status field, its choices (`statusChoices`, `workedOutStatus`) and the save call |
| fe:clavia/shared/Menus.tsx | n/a | n/a | yes | added by reader: `ChoiceMenu`; second round: back as on main, no greyed choice needed |
| fe:data/repository.ts | n/a | n/a | yes | second round: the `status` op, statusSet / statusSetOn / statusWorkedOut, confirmStatus, confirmFor |
| fe:clavia/shared/ClaviaConfirm.tsx | n/a | n/a | yes | second round: the held-back save's dialog; its title and words now come from `confirmCopy` |
| fe:clavia/intake/common.tsx | n/a | n/a | yes | added by reader: the other `ChoiceMenu` caller; it passes no `disabled`, so it is unchanged |
| be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json | 8 | 8 | yes | added by reader: Legal Repository Update; op `terminated` sets or clears the termination date; not changed |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Before this change, a terminated document's Status had no dropdown: it showed "Terminated · <date>" and a separate Undo link that cleared the date. | legal-repository-document.set-terminated.r.undo-clears-the-date | fe:clavia/repository/RepositoryDocumentPage.tsx "<StatusField d={d} busy={saving} onPick={(edit) => void run(edit)} />" | no |
| t.02 | Now every document has one Status dropdown listing Active, Expired, Terminated, and no Undo link. On a terminated document, Active or Expired ends the termination (second round: through the `status` op, which the server uses to end it; the first round's `workedOutStatus` guess is gone). | legal-repository-document.set-terminated.r.undo-clears-the-date | fe:clavia/repository/RepositoryDocumentPage.tsx "const choices: StatusChoice[] = (['active', 'expired', 'terminated'] as const)" | yes |
| t.03 | Terminated sends value `terminated` to the same Update op as before; the backend sets the termination date to today on it and clears it on any other value. | legal-repository-document.set-terminated.r.terminated-ends-it-that-day | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "boolean on = val in ['terminated', 'true', 'yes']" | yes |
| t.04 | First round only: any other Active or Expired choice showed greyed out with the hover text "Not available yet: how a hand-picked status is kept is still being decided." and sent nothing. Gone in the second round. | none | n/a: removed (see `git log` of this branch, commit 700e238c) | not-in-book |
| t.05 | Every choice in the Status dropdown is pickable by an Editor. Terminated sends `terminated: 'terminated'`; Active or Expired sends `status: <it>`, on a terminated document too; the current one sends nothing. | legal-repository-document.set-terminated.r.hand-set-active-or-expired-storage | fe:clavia/repository/RepositoryDocumentPage.tsx "edit: key === 'terminated' ? { op: 'terminated', value: 'terminated' } : { op: 'status', value: key }" | yes (book PR #758) |
| t.06 | A hand-set status (`statusSet` not empty) shows "<Status> set by hand · <day>" under the Status, to Editors and Viewers. There is no fourth choice: picking the status the dates give is the way back (the server stores nothing and clears the hand-pick). | legal-repository-document.set-terminated.r.a-hand-set-active-before-the-end-date-expires-after-it | fe:clavia/repository/RepositoryDocumentPage.tsx "if (!d.statusSet || d.status === 'terminated') return ''" | yes (book PR #758) |
| t.07 | The page never works the status out; it draws `status` and `statusLabel` from Get and Update. | legal-repository-document.r.status-is-worked-out-when-read | fe:clavia/repository/RepositoryDocumentPage.tsx "The page never works the status out itself" | yes |
| t.08 | A held-back save (`needsConfirm`) shows one dialog whose title follows `confirmFor`: "Clear the Status set by hand?", "Erase this document in 24 hours?" (unchanged), or "Clear the hand-set Status and erase in 24 hours?"; the lead is the server's warning; Save resends with `confirmStatus` and/or `confirm`; Cancel saves nothing. An answer with no `confirmFor` reads as the erase one. | none | fe:clavia/repository/RepositoryDocumentPage.tsx "export function confirmCopy" | yes (legal-repository-document.r.an-end-date-or-renewal-edit-drops-a-hand-set-status, screen.repository-status-warning, book PR #758; the title words are ours) |
| t.09 | The save message for the `status` op is "Status set to <Label>." (the LB-874 pattern). | none | fe:clavia/repository/RepositoryDocumentPage.tsx "case 'status':" | not-in-book |

The old line of t.01 (`className="mx-link rp-st-undo"` with `onUndo`) is gone on this branch; the
quote is the line that replaced it. It is in `git show origin/main:app/src/clavia/repository/RepositoryDocumentPage.tsx`.

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | inventory json_id_paths for legal-repository-document; touched.json lists none | 0 |
| used-by | grep for callers of `ChoiceMenu` and of `statusChoices` in app/src | 0 |
| history | grep for an Activity or history line written by the `terminated` op | 0 |
| timer | grep the retention run for `terminatedOn`; it reads the field, which this change does not reshape | 0 |
| shared-code | `ChoiceMenu` is shared with intake/common.tsx; the new props are optional and intake passes none | 0 |
| copy | grep for another Status control or Undo link on the Repository list | 0 |

### Found
None: the change is on the screen only. The one Update op and the field it writes are unchanged.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-repository-document.set-terminated.r.undo-clears-the-date | the undo is a pick of the other choice in the Status field | before this change: a separate Undo link, no dropdown on a terminated document | wrong-fact |
| d.02 | t.05, t.06, t.08 | legal-repository-document.set-terminated.r.hand-set-active-or-expired-storage | `unknown` on the book branch `book/repository-qa-871-887-888`; the PM answered on Atlas LB-871, 17 Nov 2026 | sends `status` for Active or Expired, asks before a save that clears it | missing-in-book |
| d.03 | t.05 | legal-repository-document.f.status-by-hand | the book PR #758 names it `statusByHand` | the backend contract stores and returns `statusSet` (with statusSetOn, statusSetBy; prd-work/notes/lb-871-backend-prompt.md §1); the page reads `statusSet` | wrong-fact (name only) |

d.01 is a code error: the book is right. d.02 and d.03 are the part of LB-871 the PM answered on
17 Nov 2026; they reach the book through the book PR #758 (`book/lb-871-hand-set-status`), not
through this slice.

## 7. Already true?
Answer: part
- t.02 and t.03: the decided rules are now followed from one dropdown, with no Undo link.
- t.05 to t.09: the app side of the hand-set status is built; the backend is built separately on QA.
- No Renewal row is on the document page today, so the Renewal side of PM answer 3 has no screen.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | How is a hand-picked Active or Expired kept, and what happens to it when End date, Renewal or the 7-year clock change? (q.legal-repository-document-hand-set-status-storage). Answered by the PM on Atlas LB-871, 17 Nov 2026; not yet in prd-work/pm/answers.md. | yes, decided by a person | t.05, t.08 |
| o.03 | The stored field's name: `statusByHand` in the book PR #758, `statusSet` in the backend contract. One of them should change. | no | t.05 |
| o.02 | The save message is "Status set to <value>." with no "by <person>" (the LB-874 pattern); main's t.set-back still says "by <person>". The book branch updates it. Not changed here. | no | n/a |
