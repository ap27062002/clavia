---
id: hard-parts.slice.lb-1781-non-legal-status-view
kind: hard-parts
slice: slice.lb-1781-non-legal-status-view
change: chg.2026-12-02.lb-1781-non-legal-status-view
status: done
---

# Hard parts: slice.lb-1781-non-legal-status-view

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 5 |
| code | the code of the touched actions, at the newest version | finders/code.md | 5 |
| reference | the reference product docs (the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 1 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.share-list-is-what-keeps-a-row | The rule keeps a row only while the person is on the share list of a template that row holds. | Gating on the person's role alone would hide a Draft a Non-legal Editor may see, and gating on nothing would leave the rows the ticket is about; the server's count for the row is what says a shared one exists. | book.1 | legal-template.r.the-status-view-counts | proof: a Non-legal person with nothing shared sees All Status and Published only, and the Draft row appears once a draft is shared with them | kept |
| hp.legal-and-the-button-stay | A Legal person keeps all four rows, and All Status stays the default with the button reading the chosen view. | The rows are filtered, not the view: dropping All Status, or letting the button fall back, breaks the rule's other half. | book.2 | legal-template.r.the-status-view-counts | proof: a Legal person sees all four rows with their marks and counts, and the button reads the chosen view with All Status the default | kept |
| hp.counts-are-the-servers | The counts move with a share, so a row that appears must carry the server's own count for that status. | Counting the rows loaded would read 0 for a status whose templates are not in the first piece, and the example's "All Status 8, Draft 1 and Published 7" would not hold. | book.3 | legal-template.x.nora-sees-no-draft-view | proof: each row reads the count the server sent for that status, and the Draft row appears at 1 after the share | kept |
| hp.empty-state-while-a-row-shows | A row kept for a shared draft is shown while its count is above 0, and the empty state for a view with nothing in it is unchanged. | The rows and the empty state read the same counts, so a change to one could make the list say "Nothing under Draft." while no Draft row is offered. | book.4 | legal-template.r.empty-nothing-under-a-status | proof: the empty state for a view with nothing in it still reads "Nothing under <view>." | kept |
| hp.status-cell-is-another-ticket | The Status cell and the Details Status row offering only the allowed status changes is not this ticket's work. | The rule's own `uses` name legal-template.f.status, so a build could widen into the Status cell's change menu, which decide marked `out`. | book.5 | screen.template-page.detail-status-option | proof: the Status cell's own change menu still offers every status change it did | kept |
| hp.the-server-says-who-is-legal | Who is Legal must come from the list read's `me`, not from the app's own idea of the person. | The app has its own `isLegal(p)` over the store's person, and using it would answer differently from the server for a person the store does not hold. | code.2 | fe:clavia/templates/list/listRead.ts "export interface ListMe {" | proof: the rows follow the list read's `me.legal`, not the store's person | kept |
| hp.only-the-view-menu-changes | The status order is read by the group headings and by the Status cell's change menu as well. | A change to `STATUS_ORDER` itself would move the group headings or the Status cell's options. | code.3 | fe:clavia/templates/list/toolbar.tsx "ways={STATUS_ORDER.map((s) => ({" | proof: the Status cell's change menu and the Status group headings still list every status | kept |
| hp.a-stale-view-in-the-address | The chosen view can be a row this person is no longer offered when a share is taken away. | The view lives in the page address, so a stale `?view=draft` would leave the button reading a view whose row is gone. | code.4 | fe:clavia/templates/list/listModel.ts "if (s.view !== 'all') p.set('view', s.view)" | proof: a person sitting on Draft when the share goes can still pick All Status or Published | kept |
| hp.filter-menu-is-shared | The filter menus share `FilterMenu`, which draws whatever rows its caller builds. | Filtering inside `FilterMenu` would strip rows from the Type, Owner, Language and Last updated menus too. | code.5 | fe:clavia/templates/list/toolbar.tsx "export function FilterMenu({" | proof: the Type, Owner, Language and Last updated menus still draw every value the server offered | kept |
| hp.rows-come-with-me | The rows are built from the first piece of the read's answer, which carries `me` and `counts` together. | While the first piece has not landed `counts` is the zero record, so the menu must not draw its rows from a half-arrived answer. | code.1 | fe:clavia/templates/list/listRead.ts "counts: first?.counts ?? ZERO" | proof: the menu draws no rows before the read answers | kept |
| hp.the-open-object-view | The stored legal_template object lets every signed-in person view every row, so the gated list read is what decides who may see a draft. | The rows must follow the gated read's answer, never a hand-sent read of the open object. | findings.1 | findings:part-3-templates.md "its one grant is View to GLOBAL" | out of slice: slice.legal-template-close-open-view | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: the change stores nothing; the view is a choice in the page address (feat.templates-list.scope.same-as-intake) |
| Scale and read limits | does not apply: limits.md found no limit line in the cited files, and the menu draws at most four rows |
| Abuse | does not apply: the rows only narrow a list, and the server checks every read (legal-template.r.the-server-checks-every-action) |
| Who may do it | hp.share-list-is-what-keeps-a-row; hp.the-server-says-who-is-legal; hp.the-open-object-view |
| How it reaches people | does not apply: nothing is sent and no message changes |
| Links to other things | hp.only-the-view-menu-changes; hp.filter-menu-is-shared |
| History that must survive a delete | does not apply: picking a view writes no history row |
| People part way through | hp.a-stale-view-in-the-address |
| Different behaviour per kind | hp.legal-and-the-button-stay: a Legal person and a Non-legal person get different rows, which is the rule itself |
| Two things at the same time | hp.rows-come-with-me |
| A trigger or timer that runs twice | does not apply: no trigger or timer reads the view |
| Old data and the move to the new rule | hp.empty-state-while-a-row-shows: an address holding `?view=draft` from before the change still opens, and the person can pick another view |
