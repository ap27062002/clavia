"""Give rows a new id in one go: every page of the book, and the gap rows of the work folder.

Way 3 uses it when it splits a too-big action. The writer first moves each rule, example, ripple row, part-way
row and case row to the page of the new action, still under its old id. Then this script gives each one the id
of the new action, so its prefix matches its page again:

    python3 rename_ids.py <book> --to <new action> <old id> [<old id> ...]

`task.finish.r.cancel-reminder` becomes `task.complete.r.cancel-reminder`, and `task.finish~task.l.project`
becomes `task.complete~task.l.project`. With `--map <old>=<new>` instead, any id gets any new id.

For each id it:
1. writes the new id wherever the old one stands as a whole id, on every hand page (built pages are made again
   by build.py);
2. adds `<old> -> <new>` to `old_ids` in the front matter of the page that now defines the new id, so a reader
   who still holds the old id finds the new one (K45, K74);
3. writes the new id in every gap row of `<work>/gaps` whose `book_id` is the old one (K74): every .json file
   there, `candidates.json` and `done/` too, because scan-gaps' join.py builds `gaps.json` again from them;
4. writes the new id wherever the old one stands as a whole id in a row of data/proofs, gaps, states and
   tickets (data.py): a proof row's `proves`, a gap row's `book_id`, a states row's `screen`, a ticket's `rules`,
   and the text around them. A row's own `id` stays, as it does in <work>/gaps (scan-gaps join.py matches closes
   by it). Answers keep theirs: an answer's id is ans.<its question>, so the two must not part.
   Every data file is read before any page is written, so a broken one stops the rename with nothing changed.

It refuses an old id no page defines, a new id some page already defines, and a page that defines none of them.
Run it again with the same ids: it finds the old ids gone and changes nothing.
Prints each file it changed. Then run build.py and check.py.
"""
import argparse
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import data  # noqa: E402
import md  # noqa: E402
from check import work_dir_for  # noqa: E402
from parse import parse  # noqa: E402

SKIP = ("generated", "answers", "templates")


def whole_id(old):
    """A pattern for old as a whole id: not part of a longer id on either side."""
    return re.compile(r"(?<![\w.~-])" + re.escape(old) + r"(?![\w~-]|\.\w)")


def new_id(old, to):
    """old with its action part (the text before .r. .x. .k. or ~) replaced by the action to."""
    m = re.match(r"^(.+?)((?:\.[rxk]\.|~).+)$", old)
    if not m:
        raise SystemExit(f"{old}: not a rule, example, case, ripple or part-way id of an action")
    return to + m.group(2)


def add_old_ids(text, pairs):
    """The page text with each 'old -> new' added to its old_ids front matter list."""
    fm = md.front_matter(text)
    have = md.as_list(fm.get("old_ids"))
    items = have + [f"{o} -> {n}" for o, n in pairs if f"{o} -> {n}" not in have]
    line = "old_ids: [" + ", ".join(items) + "]"
    head, sep, body = text.partition("\n---\n")
    # the whole entry: md.front_matter joins the indented lines under a key to its value
    entry = re.compile(r"(?m)^old_ids:.*(?:\n  .*)*")
    if entry.search(head):
        return entry.sub(lambda m: line, head, count=1) + sep + body
    return head + "\n" + line + sep + body


def rename(book, mapping):
    """Rename each old id to its new id. Returns the files changed."""
    B = parse(book)
    errs = [f"{o}: no page defines it" for o in mapping if o not in B["defs"]]
    errs += [f"{n}: already defined on {sorted(B['defs'][n])[0]}" for n in mapping.values() if n in B["defs"]]
    if errs:
        raise SystemExit("\n".join(errs))
    pats = {o: whole_id(o) for o in mapping}
    home = {}                              # page -> [(old, new)] it now defines
    for o, n in mapping.items():
        home.setdefault(sorted(B["defs"][o])[0], []).append((o, n))
    data_rows = renamed_data(book, mapping, pats)      # reads, and refuses a broken file, before any write
    changed = []
    for path in md.walk(book, skip=SKIP):
        rel = os.path.relpath(path, book)
        with open(path) as f:
            t = f.read()
        new = t
        for o, n in mapping.items():
            new = pats[o].sub(n, new)
        if rel in home:
            new = add_old_ids(new, home[rel])
        if new != t:
            with open(path, "w") as f:
                f.write(new)
            changed.append(rel)
    for kind, rows in data_rows.items():
        data.save(book, kind, rows)
        changed.append(os.path.relpath(data.path(book, kind), book))
    gaps = os.path.join(work_dir_for(book), "gaps")
    for p in gap_files(gaps):
        with open(p) as f:
            got = json.load(f)
        rows = got.get("rows", []) if isinstance(got, dict) else got
        hit = [r for r in rows if isinstance(r, dict) and r.get("book_id") in mapping] if isinstance(rows, list) else []
        if not hit:
            continue
        for r in hit:
            r["book_id"] = mapping[r["book_id"]]
        with open(p, "w") as f:
            json.dump(got, f, indent=2)
            f.write("\n")
        changed.append(os.path.join("gaps", os.path.relpath(p, gaps)))
    return changed


# the data kinds whose rows name book ids
DATA_KINDS = ("proofs", "gaps", "states", "tickets")


def renamed_data(book, mapping, pats):
    """{kind: its rows with the ids renamed}, for each data file a rename changes. Writes nothing."""
    def sub(v):
        if isinstance(v, str):
            for o, n in mapping.items():
                v = pats[o].sub(n, v)
            return v
        if isinstance(v, list):
            return [sub(x) for x in v]
        if isinstance(v, dict):
            return {k: sub(x) for k, x in v.items()}
        return v
    out = {}
    for kind in DATA_KINDS:
        rows = data.load(book, kind)
        new = [dict(sub(r), id=r["id"]) for r in rows]
        if new != rows:
            out[kind] = new
    return out


def gap_files(gaps):
    """Every .json file under <work>/gaps: gaps.json, candidates.json, done/ and a scoped run's own folder. join.py
    builds gaps.json again from candidates.json and done/, so a row renamed in gaps.json alone comes back."""
    return sorted(os.path.join(d, n) for d, _, names in os.walk(gaps) for n in names if n.endswith(".json"))


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("book")
    ap.add_argument("ids", nargs="*", help="old ids, with --to")
    ap.add_argument("--to", help="the new action id each old id moves to")
    ap.add_argument("--map", action="append", default=[], help="<old id>=<new id>")
    a = ap.parse_intermixed_args(argv)
    mapping = dict(m.split("=", 1) for m in a.map)
    if a.ids and not a.to:
        ap.error("old ids need --to <new action>")
    mapping.update({o: new_id(o, a.to) for o in a.ids})
    mapping = {o: n for o, n in mapping.items() if o != n}
    B = parse(a.book)
    mapping = {o: n for o, n in mapping.items() if not (o not in B["defs"] and n in B["defs"])}   # done before
    if not mapping:
        print("nothing to rename")
        return 0
    try:
        changed = rename(a.book, mapping)
    except data.DataError as e:
        raise SystemExit(f"nothing renamed: {e}")
    for rel in changed:
        print(rel)
    return 0


if __name__ == "__main__":
    sys.exit(main())
