"""Tests rename_ids.py on the sample app, Taskboard (#290).

A too-big action `task.finish` was split, and Mark done (`task.complete`) took over one of its rules. The writer moved
the rule block and its example to complete.md under their old ids, so their prefix no longer matches the page, and a
gap row still cites the old rule id, in gaps.json, in candidates.json and in a done/ file. rename_ids.py must give
both the new action's id, list the old ids in old_ids, repoint the gap row in every one of those files (join.py builds
gaps.json again from the other two), and leave a book check.py passes. A second run changes nothing. A wrapped
old_ids list stays one list.

Run: python3 test_rename_ids.py      Exit code 1 when anything is wrong.
"""
import json
import os
import shutil
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import build  # noqa: E402
import check  # noqa: E402
import md  # noqa: E402
import rename_ids  # noqa: E402

FIX = os.path.join(HERE, "fixtures")
PAGE = os.path.join("part-1-work", "task", "complete.md")
OLD_RULE, OLD_EX = "task.finish.r.cancel-reminder", "task.finish.x.reminder-cancelled"


def blocking(book, inv):
    build.build(book)
    res = check.run(book, inv)
    return {k: r["items"] for k, r in res.items() if r["blocking"] and r["items"] and not r.get("skipped")}


def test_wrapped_old_ids():
    """An old_ids list may go on over indented lines (md.front_matter joins them). A new pair goes into the one list,
    and no line of the old list is left behind."""
    text = ("---\nid: task.complete\nold_ids: [task.a.r.one -> task.complete.r.one,\n  task.a.r.two -> task.complete.r.two]\n"
            "status: today\n---\n\n# Mark done\n")
    got = rename_ids.add_old_ids(text, [("task.a.r.three", "task.complete.r.three")])
    fm = md.front_matter(got)
    want = ["task.a.r.one -> task.complete.r.one", "task.a.r.two -> task.complete.r.two",
            "task.a.r.three -> task.complete.r.three"]
    errs = []
    if md.as_list(fm.get("old_ids")) != want or fm.get("status") != "today" or not got.endswith("# Mark done\n"):
        errs.append(f"a wrapped old_ids list became {fm.get('old_ids')!r}, not {want}:\n{got}")
    return errs


def main():
    errs = []
    tmp = tempfile.mkdtemp()
    try:
        shutil.copytree(FIX, os.path.join(tmp, "fixtures"))   # sample-src too, so the source aliases still work
        book = os.path.join(tmp, "fixtures", "sample-book")
        with open(os.path.join(tmp, "fixtures", "inventory.json")) as f:
            inv = json.load(f)
        p = os.path.join(book, PAGE)
        with open(p) as f:
            t = f.read()
        # the moved rule and example still carry the ids of the page they came from
        t = t.replace("task.complete.r.cancel-reminder", OLD_RULE).replace("task.complete.x.reminder-cancelled", OLD_EX)
        with open(p, "w") as f:
            f.write(t)
        gaps = os.path.join(tmp, "fixtures", "sample-book-work", "gaps")
        os.makedirs(os.path.join(gaps, "done"))
        for name, got in (("gaps.json", {"rows": [{"id": "gap.remind-after-done", "book_id": OLD_RULE}]}),
                          ("candidates.json", {"rows": [{"id": "gap.remind-after-done", "book_id": OLD_RULE}]}),
                          (os.path.join("done", "part-1-work.json"), [{"id": "gap.remind-after-done", "book_id": OLD_RULE}])):
            with open(os.path.join(gaps, name), "w") as f:
                json.dump(got, f)
        before = blocking(book, inv)
        if not before:
            errs.append("the planted split (old ids on the new page) passed check.py; the test plants nothing")

        changed = rename_ids.rename(book, {o: rename_ids.new_id(o, "task.complete") for o in (OLD_RULE, OLD_EX)})
        gap_files = [os.path.join("gaps", n) for n in ("gaps.json", "candidates.json", os.path.join("done", "part-1-work.json"))]
        if PAGE not in changed or any(g not in changed for g in gap_files):
            errs.append(f"rename_ids changed {changed}, not the page and every gap file {gap_files}")
        with open(p) as f:
            t = f.read()
        old_ids = md.as_list(md.front_matter(t).get("old_ids"))
        want = [f"{OLD_RULE} -> task.complete.r.cancel-reminder", f"{OLD_EX} -> task.complete.x.reminder-cancelled"]
        if sorted(old_ids) != sorted(want):
            errs.append(f"old_ids is {old_ids}, not {want}")
        body = t.split("\n---\n", 1)[1]
        if OLD_RULE in body or OLD_EX in body:
            errs.append("an old id is still in the page body")
        for g in gap_files:
            with open(os.path.join(tmp, "fixtures", "sample-book-work", g)) as f:
                got = json.load(f)
            row = (got["rows"] if isinstance(got, dict) else got)[0]
            if row["book_id"] != "task.complete.r.cancel-reminder":
                errs.append(f"the gap row in {g} cites {row['book_id']}, not the new rule id")
        after = blocking(book, inv)
        if after:
            errs.append(f"after the rename check.py still blocks: {after}")
        if rename_ids.main([book, "--to", "task.complete", OLD_RULE, OLD_EX]) != 0:
            errs.append("a second run failed")
        with open(p) as f:
            if f.read() != t:
                errs.append("a second run changed the page")
    finally:
        shutil.rmtree(tmp)
    errs += test_wrapped_old_ids()
    for e in errs:
        print("FAIL", e)
    print("ok" if not errs else f"{len(errs)} failed")
    return 1 if errs else 0


if __name__ == "__main__":
    sys.exit(main())
