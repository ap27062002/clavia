---
finder: code
slice: slice.lb-1778-status-menus-offer-only-allowed
status: done
skill_version: git:37cdd11a5 files:882d9a07
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | One StatusMenu serves both the list's Status cell and Details' Status row. | Changing the menu's rows fixes both places at once; fixing only StatusButton would leave the Details row offering Published on a Draft, and only DetailsTab's own pick would leave the list's cell wrong. | fe:clavia/templates/page/details/DetailsTab.tsx "StatusMenu anchor={at} status={t.status} onPick={pick}" | closed: the change is in StatusMenu, so both callers follow |
| code.2 | The three refusal messages must stay, reachable only by a change sent anyway. | If the offered rows are filtered by dropping statusPick's branches, a page left open or a direct call loses the book's three messages; the refusals must stay in statusPick untouched, and the filter must be a separate list. | fe:clavia/templates/list/statusActions.tsx "if ('refuse' in p) return void toast(p.refuse)" | closed: statusPick is unchanged; a new allowedStatusChanges() list filters the rows |
| code.3 | The current status must stay ticked even though it is not offered. | The menu's `on` tick marks the current status; dropping the current status from the offered list would leave the menu with no tick (a Draft's menu would show Archived with no tick, and the status it is in would be invisible). | fe:clavia/templates/list/toolbar.tsx "on: s === status," | closed: the current status is kept in the list, ticked; the offered changes are what is added |
| code.4 | An archived template's allowed change reads Restore, not Draft. | The offered row for an Archived template is the same Draft status, and the menu's words come from STATUS_LABEL, so a bare "Draft" row would read as a change into Draft with no word that it is the way back; the prototype and the book both say Draft (Restore). | fe:clavia/templates/list/listModel.ts "export const STATUS_LABEL: Record<TemplateStatus, string> = { draft: 'Draft', published: 'Published', archived: 'Archived' }" | closed: the offered row for an archived template carries the word Restore, as the book's control row says |
| code.5 | Details' own STATUS_REFUSAL map and its pick must not drift from statusPick. | Details' Status row refuses through its own map before it archives or restores; if only the menu is filtered and the map says something else, a pick on a page left open answers a different message than the list's cell. | fe:clavia/templates/page/details/DetailsTab.tsx "if (refusal) return void toast(refusal)" | closed: the map keeps the same three strings as statusPick and neither is changed |
