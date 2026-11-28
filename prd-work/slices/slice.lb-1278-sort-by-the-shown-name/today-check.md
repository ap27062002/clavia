---
slice: slice.lb-1278-sort-by-the-shown-name
kind: today-check
checker: lb-1278-checker
made_at: 2026-11-28T14:30:00Z
status: done
skill_version: git:37cdd11a5 files:882d9a07
---

# Today check: sorting the Playbooks list by Name puts every untitled playbook first

Sample from `check.py --sample`: t.02, t.03, t.05 (3 of 5 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.02 | yes | yes | yes | origin/main PlaybooksListScreen.tsx: the Name column (line 196 "label: 'Name',") draws `p.name \|\| 'Untitled playbook'` (line 201) but sorts by `(p.name \|\| '').toLowerCase()` (line 205), so an untitled playbook's sort value is ''. On the branch the quote is line 197, and both the cell and the sortValue call shownName |
| t.03 | yes | yes | yes | ListPage.tsx line 336 compares sortValue with plain < and > times sort.dir, in the browser, when no onSortChange is given (the Playbooks list gives none). '' is below every non-empty string, so it comes first ascending and last descending. Owner sorts by p.ownerName.toLowerCase() (origin/main line 243, branch line 245), the words its cell shows |
| t.05 | yes | yes | yes | PlaybooksListScreen.tsx: defaultSort={{ key: 'updated', dir: -1 }} (origin/main line 419, branch line 421), so the list opens on Last updated, newest first; Name sorts only once its heading is pressed |
