# scan-gaps

Lists every gap between an app's code and its target product book, one row per gap.
The full steps are in `SKILL.md`. This page is the short version.

## Seed from the book's findings first

If the team already wrote bugs down (for example while writing the book), seed the gap list from them.
Do not start from nothing and do not copy the bugs by hand.

```
python3 <plugin>/skills/scan-gaps/scripts/seed.py <book>                            # shows how many findings will be seeded
python3 <plugin>/skills/scan-gaps/scripts/find.py <book> --as-built <as-built> \
    --inventory <work>/inventory.json --seed
```

Each open finding in `<book>/data/findings.json` becomes one candidate row. Its kind picks the gap kind.
The confirm agents then give each one a book id and a code quote, or drop it with a reason.
`check.py` fails while any seeded row is still a candidate, so none is forgotten.

Every open finding must seed: none may be left out. A findings file that write-prd's `data.py` refuses stops
`seed.py` and `find.py --seed` with a `refused:` line that names its faults.

## Commands

```
python3 <plugin>/skills/scan-gaps/scripts/find.py <book> --inventory <inv> [--as-built <dir>] [--seed]                     # step 1
python3 <plugin>/skills/scan-gaps/scripts/join.py <work>/gaps                                                       # after agents write done/
python3 <plugin>/skills/scan-gaps/scripts/check.py <work>/gaps [--draft]                                            # must exit 0 at the end
python3 <plugin>/skills/scan-gaps/scripts/pick_sample.py <work>/gaps --round 1                                      # 20% for the reviewer
python3 <plugin>/skills/scan-gaps/scripts/chunk.py <work>/gaps                                                      # split a part over 60 rows
python3 <plugin>/skills/scan-gaps/scripts/show_code.py <automation.json> --check "quote"                                 # a quote really on one line, no "
```

Python 3 standard library only. Nothing is started; files are only read and written.
It needs `write-prd` beside it in the same `skills/` folder: it reads books with write-prd's own parser.
