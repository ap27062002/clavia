"""Tests for add_finding.py, with a planted fault: two branches write different findings on one day."""
import shutil
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import add_finding as a  # noqa: E402

errs = []


def check(name, ok):
    print(("ok   " if ok else "FAIL ") + name)
    if not ok:
        errs.append(name)


DATE = "2026-11-07"
main = Path(tempfile.mkdtemp(prefix="findings-add-")) / "findings"
main.mkdir()
(main / "part-1.md").write_text("# Findings: part-1\n\n- **bug** F-2026-11-07-1 · An old one, written by count.\n")
one, two = main.parent / "one", main.parent / "two"
shutil.copytree(main, one)
shutil.copytree(main, two)
id_one = a.add(str(one), "part-1", "bug", "Delete keeps the links.", DATE)
id_two = a.add(str(two), "part-2", "gap", "Rename has no history row.", DATE)
check("planted two-branches-one-day: different words on two branches get different ids", id_one != id_two)
check("the id keeps the shape other files read", a.new_id(DATE, "bug", "x", "").startswith(f"F-{DATE}-"))
text = (one / "part-1.md").read_text()
check("the bullet has the shape of one finding", f"- **bug** {id_one} · Delete keeps the links.\n" in text)
check("the same words again write nothing and give the same id",
      a.add(str(one), "part-1.md", "bug", " Delete  keeps the links. ", DATE) == id_one and (one / "part-1.md").read_text() == text)
taken = a.new_id(DATE, "bug", "same words", "")
(one / "closed").mkdir()
(one / "closed" / "part-1.md").write_text(f"- **bug** {taken} · same words (closed 2026-11-07: TB-1)\n")
again = a.add(str(one), "part-1", "bug", "same words", DATE)
check("planted id-taken-in-closed: a number used in closed/ moves on to the next free one", again != taken)
fid = a.add(str(one), "new-file", "gap", "With a detail.", DATE, ["the quote"])
check("a new file gets its title, and a detail is a sub-bullet",
      (one / "new-file.md").read_text() == f"# Findings: new-file\n\n- **gap** {fid} · With a detail.\n  - the quote\n")
try:
    a.main(["--findings", str(one), "--file", "../outside", "--word", "bug", "--what", "x"])
    check("planted path-as-file: it is refused", False)
except SystemExit as e:
    check("planted path-as-file: it is refused", e.code == 2)
sys.exit(1 if errs else 0)
