---
finder: code
slice: slice.lb-1781-non-legal-status-view
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The rows are built inside the open-menu closure, from the first piece of the read's answer, which carries `me` and `counts` together. | While the first piece has not landed, `counts` is the zero record, so a Non-legal person would be offered Published alone for a beat and then see the shared Draft row appear; both land from the same piece, so no half-drawn menu is possible. | fe:clavia/templates/list/listRead.ts "counts: first?.counts ?? ZERO" · fe:clavia/templates/list/listRead.ts "me: first?.me," |
| code.2 | Who is Legal is the server's `me.legal`, not the browser's own idea of the person. | The app has its own `isLegal(p)` over the store's person, and using it would answer differently from the server for a person the store does not hold. | fe:clavia/templates/list/listRead.ts "export interface ListMe {" · fe:clavia/templates/who.ts "export const isLegal = (p: TemplatePerson | undefined)" |
| code.3 | The status order is read by three places, and only the view menu changes. | `STATUS_ORDER` also orders the Status groups and builds the Status cell's own change menu, so a change to the constant itself would move the group headings or the Status cell's options. | fe:clavia/templates/list/listModel.ts "if (key === 'status') return STATUS_ORDER.indexOf(a.value as TemplateStatus)" · fe:clavia/templates/list/toolbar.tsx "ways={STATUS_ORDER.map((s) => ({" |
| code.4 | The chosen view can be a row this person is no longer offered, when a share is taken away while they sit on Draft. | The view lives in the page address, so a stale `?view=draft` would leave the button reading a view whose row is gone, with nothing to switch back to. | fe:clavia/templates/list/listModel.ts "if (s.view !== 'all') p.set('view', s.view)" · fe:clavia/templates/list/listRead.ts "counts: Record<StatusView, number>" |
| code.5 | The filter menus share `FilterMenu`, which draws whatever rows its caller builds. | Filtering inside `FilterMenu` would strip rows from the Type, Owner, Language and Last updated menus too. | fe:clavia/templates/list/TemplatesListScreen.tsx "return <FilterMenu one anchor={pop.anchor} label=\"Status\"" |
