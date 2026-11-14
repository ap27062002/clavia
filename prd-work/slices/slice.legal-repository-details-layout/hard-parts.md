---
id: hard-parts.slice.legal-repository-details-layout
kind: hard-parts
slice: slice.legal-repository-details-layout
change: chg.2026-11-14.legal-repository-details-layout
status: done
skill_version: git:a264ba28 files:829bc25f
---
<!-- TEMPLATE for <book>-work/slices/slice.legal-repository-details-layout/hard-parts.md. The hard-part judge writes it.
     Section 1: one row per finder file. rows: how many rows the file has.
     Section 2: id hp.<slug>. found by: finder row ids (book.1, scale.2). Every finder row appears here once.
     becomes: one or more targets split by "; ". Each is a row id in cases.md, a q. id, "proof: <what to prove>", or "out of slice: <slice id>" (a risk left for later: the slice that will take it).
     Example: "label.delete~task.l.labels; proof: a label on task 501 is gone after the delete". check.py H05 checks each target.
     status: kept, or dropped (reason in becomes). Two finder rows of one fault go in one kept row's found by.
     (Older files may have a merged row, "same as hp.<id>" in becomes; H02 counts it with its kept row.)
     Section 3: every prompt, with the hard parts it led to, or "does not apply: <reason>". -->

# Hard parts: slice.legal-repository-details-layout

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
| hp.escape-close-nearest-first-is-only-a-flag | The book's "Escape shall first close any open menu, editor, calendar or dialog" is, in code, a single `!e.defaultPrevented` check on one global listener. | This slice wires the base Escape listener before any editor, calendar, menu or dialog exists on the page to close first (today.md t.02). Every later ticket that adds one of those (LB-745/749/750/752/753/756: Document Field dropdowns and calendars, the switcher, custom-text/date boxes) must remember to call `preventDefault()` on its own Escape handler, or this listener fires first and the person is sent back to the list instead of having their popover closed — a contract this slice creates but cannot itself test, since nothing to close exists yet. | book.1, code.1 | legal-repository-document.r.the-details-page-opens-in-place; fe:clavia/repository/RepositoryDocumentPage.tsx "!e.defaultPrevented) navigate(back)" | out of slice: slice.legal-repository-field-edit | kept |
| hp.scroll-not-restored-on-return | `legal-repository-document.r.the-details-page-opens-in-place` names exactly four things the list keeps "as they were": filters, search, grouping and sort, not scroll position; the list re-mounts and re-reads its scroll-batches from the start on every navigate. | A person who opens a document 60 rows down the list and comes back by Back, Close or Escape lands at the top of the list, not where they left off. The book's plain words do not promise otherwise, but a build or a reviewer could easily read "as they were" as covering this too. | book.2, code.2 | legal-repository-document.r.the-details-page-opens-in-place; fe:clavia/repository/RepositoryDocumentPage.tsx "/repository${from}" | proof: after Back, Close or Escape, the list shows with its filters, search, grouping and sort exactly as they were, and is not required to keep its scroll position | kept |
| hp.no-focus-return-after-close | A sibling rule gives "focus goes back to the control that opened it" only for the Upload menu, dropdowns, calendars, the switcher and the delete dialog; nothing names what keyboard focus does when the details page itself closes, and `navigate()` carries no focus management. | A keyboard user who opens a document with Enter, then presses Escape or clicks Back or Close, has nothing told to them about where focus lands; the browser's default (usually the document body) loses their place in the list they were just using the keyboard in. | book.3, code.3 | legal-repository-document.r.the-keys-the-request-does-not-give; fe:clavia/shared/DetailPage.tsx "navigate(to)" | proof: after Back, Close or Escape, keyboard focus lands on a focusable element on the list page, not lost to the document body | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: chg.md changes only screen controls (back, divider, close, escape); no field, table or stored shape is touched |
| Scale and read limits | does not apply: finders/scale.md found no read limit in the two files this change touches (RepositoryDocumentPage.tsx, DetailPage.tsx#BackLink) |
| Abuse | does not apply: these are local screen controls with no new server call for a bad actor to skip; the existing role gate on the Get/Update automations already covers the read (today.md t.04) |
| Who may do it | does not apply: role is already checked server-side on the Get/Update automations (today.md t.04, legal-repository-document.r.every-call-is-checked-at-the-server); this change adds no new call |
| How it reaches people | does not apply: nothing here sends to a person; it is a local screen transition with no email, webhook or outside system |
| Links to other things | led to hp.escape-close-nearest-first-is-only-a-flag: every later control this page gets "links" into this change's Escape listener through the preventDefault flag it must set |
| History that must survive a delete | does not apply: cases.md §6 finds no history rule naming Back, Close, Escape or the divider |
| People part way through | does not apply: cases.md §4 finds no part-way row; nobody is "inside" a run this change touches |
| Different behaviour per kind | does not apply: this change edits no list of kinds |
| Two things at the same time | does not apply: this page writes nothing today (today.md t.03); a same-time race between a save and a close belongs to slice.legal-repository-field-edit once it adds a save, which hp.escape-close-nearest-first-is-only-a-flag already points at |
| A trigger or timer that runs twice | does not apply: cases.md §6 finds no fires-again row for this change |
| Old data and the move to the new rule | no old data is moved by this change; the two UI-state gaps this run found that the standard prompts do not name — scroll position and keyboard focus after Back, Close or Escape — are recorded here as hp.scroll-not-restored-on-return and hp.no-focus-return-after-close |
