# Gaps between the code and the target book

Made by `join.py`. Do not edit by hand: change `done/<part>.json` and run it again.

- Target book: `fixtures/book`
- As-built book: `fixtures/book-as-built`
- Inventory: `fixtures/inventory.json`
- Made: 2026-10-19T00:00:00Z

**4 confirmed, 0 still to check, 0 dropped.**

## Counts

| severity | rows |
|---|---|
| part-way | 1 |
| normal | 3 |

| kind | rows |
|---|---|
| access | 4 |

| slice | rows |
|---|---|
| slice.widget-archive | 1 |
| slice.widget-clone | 1 |
| slice.widget-delete | 1 |
| slice.widget-export | 1 |

| part | rows |
|---|---|
| part-9-fixture | 4 |

## Confirmed: part-way (1)

| id | kind | book id | target says | code does | source | slice |
|---|---|---|---|---|---|---|
| rule-differs:widget.delete.r.in-use-locks | access | widget.delete.r.in-use-locks | [decided] A widget that anything names cannot be deleted. | a delete is never refused. | be:fixture.json:1 "no in-use check" | slice.widget-delete |

## Confirmed: normal (3)

| id | kind | book id | target says | code does | source | slice |
|---|---|---|---|---|---|---|
| rule-differs:widget.archive.r.lock | access | widget.archive.r.lock | An archived widget cannot be edited. | an archived widget can still be edited. | be:fixture.json:8 "no archive lock" | slice.widget-archive |
| rule-differs:widget.clone.r.name-unique | access | widget.clone.r.name-unique | A clone needs a name no other widget has. | a clone is always written, with any name. | be:fixture.json:5 "no name check" | slice.widget-clone |
| rule-differs:widget.export.r.row-cap | access | widget.export.r.row-cap | An export stops at 10,000 rows with a warning. | an export has no row cap. | be:fixture.json:14 "no row cap" | slice.widget-export |
