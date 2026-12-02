# Make the slice files (short path), the loop way

Use this instead of reading `.claude/skills/check-today/SKILL.md`. The scripts below are the judge: run them, fix
what they name, run them again. `<sid>` = the slice id. `<dir>` = `prd-work/slices/<sid>`.

## A. The touched list
1. Seeds = the book ids the slice fixes (its gap rows' book ids, or the rows the ticket changes).
2. Run `python3 .claude/skills/check-today/scripts/find_touched.py prd --inventory prd-work/inventory.json --out <dir> --slice <sid> --seed <id>,<id>`.
3. It writes `<dir>/touched.json`. Every row and code file in it goes in today.md.

## B. today.md
1. Copy `.claude/skills/check-today/templates/today.md` to `<dir>/today.md`. Keep its 8 headings and table headers.
2. Front matter: `slice: <sid>`, `from: gaps`, `book: prd`, `as_built: same as book`, `inventory: prd-work/inventory.json`,
   `reader: loop-<ticket>`, `status: draft`, `slice_kind: bug` (a ticket fixing code) or `feature`.
3. Section 1: quote the ticket ask with `> `. Then one row per gap row.
4. Section 2: one row per book row of touched.json. role = changes, reads or not touched.
5. Section 3: one row per code file of touched.json. Read each one. `read: yes`.
6. Section 4: one claim per behaviour of today's code: `t.01`, `t.02`, ...
   a. source = `fe:<path under app/src> "<3 to 8 words copied from ONE code line>"`. Backend: `be:<path under backend>`.
   b. Never quote a comment, a tooltip, help or placeholder text. Never quote the book.
   c. agree = yes (the book says the same), no (it says other), or not-in-book.
7. Section 5: search all 6 kinds (json, used-by, history, timer, shared-code, copy). Write how. 0 found is fine.
8. Section 6: one row for every claim with agree no or not-in-book.
9. Section 7: `Answer: no`, `part` or `yes`, naming claims. yes = main already does it: stop the build.
10. Section 8: open points. one-way door = yes for stored data shape, messages to real people, people part way
    through, deleting data, money, law, privacy, permissions.

## C. chg.md
1. Copy `.claude/skills/check-today/templates/chg.md` to `<dir>/chg.md`. Id `chg.<today yyyy-mm-dd>.<slug>`. Front matter `slice: <sid>`.
2. One row per book id the slice builds. A row the book already has: `changed`, its text kept,
   what = `target text kept; the code must follow it; why: <gap id>`.
3. A feature slice adds no row.

## D. bugs.md (bug slice only)
1. Copy `.claude/skills/write-back/templates/bugs.md` to `<dir>/bugs.md`. One row per bug.
2. class `code`: the book is right. Write `book is right: <book id>`.
3. class `book`: the book is wrong or silent. Fix the book first (the build_slice step says how).

## E. finders/code.md
Write `<dir>/finders/code.md`:
```
---
finder: code
slice: <sid>
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | <one thing in the code that makes this change easy to get wrong> | <why> | fe:<path> "<words from one line>" |
```
0 rows is fine: keep the header and write `None found.` under it.

## F. The judge
1. Run `python3 .claude/skills/check-today/scripts/check.py <dir> --book prd --inventory prd-work/inventory.json`.
2. It prints counts and the failing check ids (T1, T4, C2, ...). Fix the first failing one. Run it again.
3. Done when every blocking count is 0. After 6 runs that still block: stop with the check id and its message.
4. Run `bash .claude/lb-loops/scripts/build-slice.sh <sid>`. Done when `missing` is `[]`.
