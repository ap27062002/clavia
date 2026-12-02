---
slice: slice.lb-1781-non-legal-status-view
round: 1
status: done
checked: []
---

# Case review: slice.lb-1781-non-legal-status-view, round 1

Counts: 0 rows checked (0 one-way; the sample is empty, because this change reaches no action and its cases are the
prose list in cases.md section 1); 0 new findings; 0 blocking findings open.

The change is which rows the Templates status menu offers. Nothing is stored, sent or deleted, and who may see
which template is unchanged (legal-template.c.may-see), so every case is two-way. The reviewer re-read the rule and
its example in the book (legal-template.r.the-status-view-counts, legal-template.x.nora-sees-no-draft-view), the
screen row (screen.templates-list.status-option) and the code the slice changes
(`app/src/clavia/templates/list/TemplatesScreen.tsx`'s view menu, `listModel.ts`'s `viewChoices`): the rows follow
the list read's own answer (`me.legal` and the counts for each status), the button still reads the chosen view with
All Status the default, and the Status cell's own change menu is untouched — the ticket's parent request's other
ask, which decide marked `out`. The four cases the ticket asks for are proved by the dom test
`app/src/clavia/templates/list/statusViewMenu.dom.test.ts` (4 tests, green), and the menu's look is the prototype's
own (`.loop/proof/design/status-view.png`, `.loop/design.json`).

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
