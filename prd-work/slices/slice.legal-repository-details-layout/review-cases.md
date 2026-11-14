---
slice: slice.legal-repository-details-layout
round: 1
status: done
checked: []
skill_version: git:a264ba28 files:829bc25f
---

# Case review: slice.legal-repository-details-layout, round 1

Rows checked: 0. One-way rows checked: 0. `cases.md` has no row in sections 3 to 7
(`list_rows.py`: "actions touched: 0", "required rows: 0 by kind: {}" — `chg.md`'s `changed` list
names only four screen controls, not an action, a thing rule, a field, a link, a part-way state
or a kind, so nothing builds a required row; see section 1's own explanation). No
`<row id> is two-way: no one is part way through` line exists either. So the sample the method
(step 1) would take from sections 3-7 is empty, and `checked: []` is correct, as it was for the
other screen-only slice this book has (`slice.legal-repository-list-count/review-cases.md`).

Read: `chg.md`, `cases.md`, `hard-parts.md`, `finders/book.md`, `finders/code.md`, `today.md`
(sections 4 and 8), and every code and book quote the hard parts and section 1 cite, each found
again on this branch.

With no cases.md row to check, this round instead re-checked the one substantive thing the slice
produced: the three kept hard parts and where each lands.

## Section 1's own claim (o.03)
"`screen.repository-details.where-actions-sit` ... dropped in review round 1: with no screen file
yet, where each control sits is covered by this screen missing-control rows, as for its 3 sibling
rows" is quoted verbatim from `prd-work/gaps/gaps.md` line 825, and the three siblings named there
(`screen.repository-list.where-actions-sit`, `screen.repository-retention-warning.where-actions-sit`,
`screen.repository-toast.where-actions-sit`) are at gaps.md lines 826-828 with the identical
reason. Holds; two-way is correct (no PM question needed).

## Hard part 1: hp.escape-close-nearest-first-is-only-a-flag -> out of slice: slice.legal-repository-field-edit
Re-checked whether `slice.legal-repository-field-edit` or `slice.legal-repository-field-edit-edge`
is the right home, by reading both slices' `chg.md`:
- `slice.legal-repository-field-edit` (LB-745, LB-746) `changed` list includes
  `screen.repository-details.custom-date`, `.custom-date-next-month`, `.custom-date-prev-month`,
  `.custom-text`, `.custom-text-cancel` — the calendar and custom-text popovers themselves, the
  controls that must call `preventDefault()` on their own Escape handler.
- `slice.legal-repository-field-edit-edge` (LB-746) `changed` list is only the four edge-case
  rules (gone-document save, same-day pick, spaces around a value, the Today link) — no screen
  control, no popover.
So `slice.legal-repository-field-edit` is the right target: it is the one that builds a popover
with its own Escape handling. `field-edit-edge` would be wrong; the judge's target holds.

One thing the hard part's own "why it is hard" column understates: it names six tickets
(LB-745/749/750/752/753/756) plus "the switcher" as pages/controls that must each remember the
`preventDefault()` contract, but only `slice.legal-repository-field-edit` is named as the
`out of slice` target. `slice.legal-repository-document-set-counterparty` (LB-749),
`-set-end-date` (LB-750), `-set-renewal` (LB-752), `-set-type` (LB-753), `-set-terminated`
(LB-756) and `slice.legal-repository-details-switcher` (LB-757) exist as separate slices and are
not named. Not a blocking fault here (H05 only asks for one valid target, and `field-edit` — the
first popover built on this page — is a correct one), but worth a non-blocking note: each of
those later slices' own `code` finder should independently re-find this same global listener when
it builds its own Escape handler, since the contract lives in code (`RepositoryDocumentPage.tsx`),
not in a list anywhere that tracks who still owes it.

## Hard part 2: hp.scroll-not-restored-on-return -> proof
Re-checked the book citation. `legal-repository-document.r.the-details-page-opens-in-place`
(book:part-6-vault/legal-repository-document/00-about.md) reads: "on '← Repository', × or Escape
shall bring the list back with its filters, search, grouping and sort as they were". That is
exactly the four things the hard part says the rule names — filters, search, grouping, sort — and
no fifth word for scroll position. Holds.

## Hard part 3: hp.no-focus-return-after-close -> proof
Re-checked the book citation. `legal-repository-document.r.the-keys-the-request-does-not-give`
reads: "...focus goes back to the control that opened it, as on Intake", scoped (by the rule's
own `#### ... Menus, dropdowns, calendars, the switcher and the delete dialog use standard keys`
heading and its opening sentence) to "the Upload menu, the Document Field dropdowns, the
calendars, the switcher and the delete dialog". Nothing in that rule, or elsewhere on the page's
book pages, names what focus does when the details page itself closes (Back, Close or Escape back
to the list) — the exact gap the hard part claims. Holds.

Both proof-bound evidence quotes (`RepositoryDocumentPage.tsx "const back = ...`" and
`DetailPage.tsx "navigate(to)"`) are found verbatim in the files cited.

## Findings
None blocking. One non-blocking note recorded above (hard part 1's `out of slice` target names
only the first of several affected slices).

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | hp.escape-close-nearest-first-is-only-a-flag | unclear | slice:hard-parts.md "found by | book.1, code.1"; also true of slice:slice.legal-repository-document-set-counterparty/chg.md, slice.legal-repository-document-set-end-date/chg.md, slice.legal-repository-document-set-renewal/chg.md, slice.legal-repository-document-set-type/chg.md, slice.legal-repository-document-set-terminated/chg.md, slice.legal-repository-details-switcher/chg.md (each builds a control on this same page) | no | open |
