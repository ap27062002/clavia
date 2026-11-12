# scan-gaps

Lists every gap between an app's code and its target product book, one row per gap.
The full steps are in `SKILL.md`. This page is the short version.

## Seed from a findings file first

If the team already wrote bugs down (for example while writing the book), seed `gaps.json` from that file.
Do not start from nothing and do not copy the bugs by hand.

```
python3 <plugin>/skills/scan-gaps/scripts/seed.py <findings folder>                 # shows how many findings will be seeded
python3 <plugin>/skills/scan-gaps/scripts/find.py <book> --as-built <as-built> \
    --inventory <work>/inventory.json --seed <findings folder>
```

Each bullet that starts with a bold word (`- **bug** ...`, `- **privacy** ...`) becomes one candidate row in `gaps.json`.
The confirm agents then give each one a book id and a code quote, or drop it with a reason.
`check.py` fails while any seeded row is still a candidate, so none is forgotten.

The folder is usually `<work>/findings/`. Every finding in it must seed: none may be left out.
A finding written as a table row is not read. `seed.py` and `find.py` name each such file in a `warning: seed:` line.

## Commands

```
python3 <plugin>/skills/scan-gaps/scripts/find.py <book> --inventory <inv> [--as-built <dir>] [--seed <findings folder>]   # step 1
python3 <plugin>/skills/scan-gaps/scripts/join.py <work>/gaps                                                       # after agents write done/
python3 <plugin>/skills/scan-gaps/scripts/check.py <work>/gaps [--draft]                                            # must exit 0 at the end
python3 <plugin>/skills/scan-gaps/scripts/pick_sample.py <work>/gaps --round 1                                      # 20% for the reviewer
python3 <plugin>/skills/scan-gaps/scripts/chunk.py <work>/gaps                                                      # split a part over 60 rows
python3 <plugin>/skills/scan-gaps/scripts/show_code.py <automation.json> --check "quote"                                 # a quote really on one line, no "
python3 <plugin>/skills/scan-gaps/scripts/test_scan.py                                                                   # plants 3 gaps; must pass
```

Python 3 standard library only. Nothing is started; files are only read and written.
It needs `write-prd` beside it in the same `skills/` folder: it reads books with write-prd's own parser.
