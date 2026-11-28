---
finder: code
slice: slice.lb-1278-sort-by-the-shown-name
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the cell and the sort must read one function, not two copies of the words | before the fix the cell had its own `|| 'Untitled playbook'` and the sort its own `|| ''`; two copies drift, which is this bug. The fix puts the shown name in playbookListRules.ts and both the cell and the sortValue call it | fe:clavia/playbooks/playbookListRules.ts "export const shownName = (name: string | null | undefined)" |
| code.2 | a name of only spaces now shows and sorts as Untitled playbook | the old cell used `||`, so a name of spaces drew a blank cell; shownName trims first. The book says an empty name shows as Untitled playbook and does not speak of spaces; a blank-looking cell was never a wanted state | fe:clavia/playbooks/playbookListRules.ts "(name ?? '').trim() || 'Untitled playbook'" |
| code.3 | ListPage compares sort values with plain < and >, not localeCompare | the shown names are lower-cased before compare, so case does not split them; accents and digits sort by code point. The fix keeps that, as every other text column does | fe:clavia/shared/ListPage.tsx "(x < y ? -1 : x > y ? 1 : 0)" |
| code.4 | the list opens on Last updated, so the bug shows only after the Name heading is pressed | a check that reads the list as it opens passes on the old code; the check must press Name, then read the first rows ascending and again descending | fe:clavia/playbooks/PlaybooksListScreen.tsx "defaultSort={{ key: 'updated', dir: -1 }}" |
| code.5 | search still reads the stored name | typing "untitled" finds no untitled playbook; this slice leaves search as it is (o.01) | fe:clavia/playbooks/PlaybooksListScreen.tsx "searchText={(p) => [p.name, p.ownerName, p.description]" |
