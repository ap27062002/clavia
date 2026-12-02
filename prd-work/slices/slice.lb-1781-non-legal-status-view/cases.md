---
id: cases.lb-1781-non-legal-status-view
kind: cases
slice: slice.lb-1781-non-legal-status-view
change: chg.2026-12-02.lb-1781-non-legal-status-view
status: done
---

# Cases: slice.lb-1781-non-legal-status-view

The change is which rows one status menu offers. It stores nothing, sends nothing, deletes nothing and changes no
record's reach: the same person may see the same templates, and the view only decides which of them the list shows.
`size_slice.py` said full because the copied book row's own words hold "who may" (its `uses:` names
legal-template.c.may-see); that rule is not changed.

## 1. What changes

target text kept; the code must follow it (gap rows
rule-differs:legal-template.r.the-status-view-counts.lb-1781 and
rule-differs:screen.templates-list.status-option.lb-1781). The cases below are the behaviour the built screen
must show; each is a browser check, and each is also read by the dom test
`app/src/clavia/templates/list/statusViewMenu.dom.test.ts`:

- a Non-legal person who may see no draft and no archived template opens the status view: the menu reads All Status
  <n> and Published <n>, with no Draft row and no Archived row.
- a draft is shared with them and they open it again: the menu reads All Status <n+1>, Draft 1 and Published <n>,
  with still no Archived row.
- an archived template is shared with them (an Archived template is seen as a draft is,
  dec.2026-11-27.an-archived-template-is-seen-as-a-draft): the Archived row shows while the server's count for it is
  above 0.
- a Legal person (a lawyer or a Legal Admin) opens it: All Status, Draft, Published and Archived, each with its mark
  and its count.
- a view is picked: the button reads the chosen view, and All Status stays the default.
- any row's count is the server's own count for that status, read with the list.
- the Status cell and the Details Status row are unchanged: they offer the status changes they did (the ticket's
  `out` ask, a separate ticket).
- a Draft row shown while its count is above 0 keeps the list's own empty state for a view with nothing in it
  (legal-template.r.empty-nothing-under-a-status), which is unchanged.

## 2. Actions the change touches

None: the change reaches no action. The rule it follows, legal-template.r.the-status-view-counts, is an always-true
rule of the legal-template thing (part-3-templates/legal-template/00-about.md, section 9), and its `uses` name
legal-template.c.may-see and legal-template.f.status, neither of which changes.

## 3. Ripple rows

None: the change stores no link and writes no record; who may see which template is unchanged
(legal-template.c.may-see, legal-template.r.a-non-legal-person-sees-published-and-shared-drafts).

## 4. Part-way rows

None: a person part way through keeps the list and the view they were on; nothing about their work changes, and a
person sitting on Draft when a share is taken away can still pick All Status or Published.

## 5. Step kind rows

None: no touched action edits a list of kinds that has an outside effect; the menu offers a view and writes nothing.

## 6. History rows

None: the view is a choice on the screen, kept in the page address (feat.templates-list.scope.same-as-intake), and
no history row is written.

## 7. Other rows

None: the ticket's parent request also asks the Status cell and the Details Status row to offer only the allowed
status changes; decide marked that `out` of this slice, a separate ticket from the same request, so it is not a row
here.

## 8. Questions

None: the rule is decided by a person (dec.2026-12-02.non-legal-status-view-hides-draft-and-archived, Hitansh
Chandra, 2026-12-02) and the book carries it.
