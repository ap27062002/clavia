#!/usr/bin/env python3
"""Planted faults for one_version.py. Run: python3 test_one_version.py"""
import os
os.environ["PRODUCT_BOOK_SETTINGS"] = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "fixtures", "taskboard.product-book.json")
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "..", "scripts"))
from run_script import run_script  # noqa: E402  a script run in a fork: same result, no slow start
SCRIPT = os.path.join(HERE, "one_version.py")


def run(root, *extra):
    return run_script([sys.executable, SCRIPT, "--root", root, *extra], capture_output=True, text=True)


def make(root, files):
    for rel in files:
        path = os.path.join(root, rel)
        os.makedirs(os.path.dirname(path), exist_ok=True)
        open(path, "w").write("{}")


def case(name, files, want_check, want_left=None):
    with tempfile.TemporaryDirectory() as root:
        make(root, files)
        r = run(root)
        assert r.returncode == want_check, f"{name}: check exit {r.returncode}, wanted {want_check}\n{r.stdout}"
        if want_left is not None:
            assert run(root, "--fix").returncode == 0, f"{name}: --fix failed"
            left = sorted(os.path.relpath(os.path.join(d, f), root) for d, _, fs in os.walk(root) for f in fs)
            assert left == sorted(want_left), f"{name}: left {left}, wanted {sorted(want_left)}"
            assert run(root).returncode == 0, f"{name}: still failing after --fix"
    print(f"ok  {name}")


# must pass: one file per item, and names that are not exports
case("one file per item", ["WORKFLOW_DEFINITION/abc_8.json", "ENTITY_TYPE/tb_form_11.json"], 0)
case("non-export names are ignored", ["WORKFLOW_DEFINITION/README.md", "WORKFLOW_DEFINITION/notes.json"], 0)


def bad_file_case(name, text, want_in_output):
    with tempfile.TemporaryDirectory() as root:
        make(root, ["WORKFLOW_DEFINITION/abc_7.json", "WORKFLOW_DEFINITION/abc_8.json"])
        open(os.path.join(root, "WORKFLOW_DEFINITION", "abc_8.json"), "w").write(text)
        for extra in ([], ["--fix"]):
            r = run(root, *extra)
            assert r.returncode == 1, f"{name}: exit {r.returncode} with {extra}, wanted 1\n{r.stdout}"
            assert "abc_8.json" in r.stdout and want_in_output in r.stdout, f"{name}: output\n{r.stdout}"
        assert os.path.exists(os.path.join(root, "WORKFLOW_DEFINITION", "abc_7.json")), f"{name}: --fix deleted a file"
    print(f"ok  {name}")


bad_file_case("planted: export file with git conflict markers",
              '{\n<<<<<<< HEAD\n  "a": 1\n=======\n  "a": 2\n>>>>>>> main\n}\n', "conflict marker on line 2")
bad_file_case("planted: export file with the longer markers of a rename conflict",
              '{\n<<<<<<<< HEAD:a/abc_8.json\n  "a": 1\n========\n  "a": 2\n>>>>>>>> main:b/abc_8.json\n}\n', "conflict marker on line 2")
bad_file_case("planted: export file that is not valid JSON", '{"a": ', "not valid JSON")
with tempfile.TemporaryDirectory() as _root:
    make(_root, ["WORKFLOW_DEFINITION/abc_8.json"])
    open(os.path.join(_root, "WORKFLOW_DEFINITION", "notes.json"), "w").write("<<<<<<< not json")
    assert run(_root).returncode == 0, "a file that is not an export must not be parsed"
print("ok  a file that is not an export is not parsed")

# planted faults: must fail, and --fix must keep only the highest version
case("planted: automation left with version 7 beside 8",
     ["WORKFLOW_DEFINITION/6abd3f3718428644f7fef5d3_7.json", "WORKFLOW_DEFINITION/6abd3f3718428644f7fef5d3_8.json"],
     1, ["WORKFLOW_DEFINITION/6abd3f3718428644f7fef5d3_8.json"])
case("planted: object with 3 versions, numbers sort as numbers not text",
     ["ENTITY_TYPE/tb_email_9.json", "ENTITY_TYPE/tb_email_10.json", "ENTITY_TYPE/tb_email_12.json"],
     1, ["ENTITY_TYPE/tb_email_12.json"])
case("planted: item name that itself ends in _<number>",
     ["ENTITY_TYPE/tb_lp_template_7.json", "ENTITY_TYPE/tb_lp_template_6.json", "ENTITY_TYPE/tb_lp_template_2_1.json"],
     1, ["ENTITY_TYPE/tb_lp_template_7.json", "ENTITY_TYPE/tb_lp_template_2_1.json"])


# ---------------------------------------------------------------------------
# --fix must not delete a file the book still quotes without saying so.
#
# On 2026-10-22 a sync outside dev-loop ran --fix alone. It deleted the superseded exports and
# left 2435 book quotes naming files that were gone: check.py K24 went 51 -> 2435 blocking, and
# dev-loop pick, gated on 0 blocking, refused every ticket until a person noticed. The deletion
# and the repointing were two commands and nothing made them run together.
# ---------------------------------------------------------------------------

def repo_with_book(entities, book_pages, contents=None):
    """A temp <repo>/backend/entities + <repo>/book. Returns (tmpdir, root). Caller cleans up.

    find_book() walks two levels up from --root, so the layout has to be the real one.
    `contents` gives real text to an entity file; anything not named there gets `{}`, which is
    enough for the deletion tests but not for repointing -- repoint_quotes has to FIND the
    quoted words in the surviving file, so a test that expects a move must supply them.
    """
    tmp = tempfile.mkdtemp()
    root = os.path.join(tmp, "backend", "entities")
    make(root, entities)
    for rel, text in (contents or {}).items():
        open(os.path.join(root, rel), "w").write(text)
    book = os.path.join(tmp, "book")
    for rel, text in book_pages.items():
        path = os.path.join(book, rel)
        os.makedirs(os.path.dirname(path), exist_ok=True)
        open(path, "w").write(text)
    return tmp, root


def book_case(name, entities, book_pages, args, want_code, want_left, want_in_err=None,
              want_book=None, contents=None):
    import shutil
    tmp, root = repo_with_book(entities, book_pages, contents)
    try:
        r = run(root, "--fix", *args)
        assert r.returncode == want_code, \
            f"{name}: exit {r.returncode}, wanted {want_code}\n{r.stdout}\n{r.stderr}"
        left = sorted(os.path.relpath(os.path.join(d, f), root)
                      for d, _, fs in os.walk(root) for f in fs)
        assert left == sorted(want_left), f"{name}: left {left}, wanted {sorted(want_left)}"
        if want_in_err:
            assert want_in_err in r.stderr, f"{name}: stderr lacks {want_in_err!r}\n{r.stderr}"
        if want_book:
            for rel, must in want_book.items():
                got = open(os.path.join(tmp, "book", rel)).read()
                assert must in got, f"{name}: book page {rel} lacks {must!r}\n{got}"
        print(f"ok  {name}")
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


BOTH = ["WORKFLOW_DEFINITION/6abd3f37_7.json", "WORKFLOW_DEFINITION/6abd3f37_8.json"]
CITES_7 = 'r.gate: be:entities/WORKFLOW_DEFINITION/6abd3f37_7.json "refuse a dead list"\n'

# planted: the regression itself. The book quotes _7; --fix alone must REFUSE, delete nothing.
book_case("planted: --fix alone deletes a file the book still quotes",
          BOTH, {"part-1/thing/00-about.md": CITES_7}, [],
          want_code=4, want_left=BOTH, want_in_err="REFUSED")

# --no-repoint is the explicit choice to break them: it deletes, and still names the count.
book_case("--no-repoint deletes anyway and reports the count",
          BOTH, {"part-1/thing/00-about.md": CITES_7}, ["--no-repoint"],
          want_code=0, want_left=["WORKFLOW_DEFINITION/6abd3f37_8.json"])

# --repoint deletes and moves the quote onto the surviving file, at its real new line.
# _8.json carries the quoted words on line 4, so the move has somewhere real to land.
NEW8 = '{\n "nodes": [\n  {"name": "a"},\n  {"name": "refuse a dead list"}\n ]\n}\n'
book_case("--repoint moves the quote onto the newest file",
          BOTH, {"part-1/thing/00-about.md": CITES_7}, ["--repoint"],
          want_code=0, want_left=["WORKFLOW_DEFINITION/6abd3f37_8.json"],
          want_book={"part-1/thing/00-about.md":
                     'be:entities/WORKFLOW_DEFINITION/6abd3f37_8.json "refuse a dead list"'},
          contents={"WORKFLOW_DEFINITION/6abd3f37_8.json": NEW8})

# planted: --repoint must NOT report success when the words are genuinely gone from the new file.
# That is the one case a person has to see: the code really changed, the rule may now be wrong.
book_case("planted: --repoint exits non-zero when the words are gone from the new file",
          BOTH, {"part-1/thing/00-about.md": CITES_7}, ["--repoint"],
          want_code=5, want_left=["WORKFLOW_DEFINITION/6abd3f37_8.json"],
          want_in_err="need write-back or a person",
          contents={"WORKFLOW_DEFINITION/6abd3f37_8.json": '{"nodes": [{"name": "something else"}]}'})

# must NOT refuse: the book quotes the version that SURVIVES. Refusing here would deadlock --fix
# forever, since the highest version is exactly the one every healthy citation points at.
book_case("a quote on the surviving version does not refuse",
          BOTH,
          {"part-1/thing/00-about.md":
           'r.gate: be:entities/WORKFLOW_DEFINITION/6abd3f37_8.json "refuse a dead list"\n'},
          [], want_code=0, want_left=["WORKFLOW_DEFINITION/6abd3f37_8.json"])

# must NOT refuse: a different item that merely starts with the same characters. Matching on a
# substring of the path instead of the parsed (kind, item, version) would confuse these two.
book_case("planted: an item id that is a prefix of the deleted one is not confused",
          BOTH,
          {"part-1/thing/00-about.md":
           'r.gate: be:entities/WORKFLOW_DEFINITION/6abd3f37ff_7.json "other item"\n'},
          [], want_code=0, want_left=["WORKFLOW_DEFINITION/6abd3f37_8.json"])

# must NOT refuse: same item and version, but another KIND. Same reason as above.
book_case("a same-numbered file under a different kind is not confused",
          BOTH,
          {"part-1/thing/00-about.md":
           'r.gate: be:entities/ENTITY_TYPE/6abd3f37_7.json "an object, not the automation"\n'},
          [], want_code=0, want_left=["WORKFLOW_DEFINITION/6abd3f37_8.json"])

# a checkout with no book beside --root keeps the old behaviour exactly.
case("no book beside the root: --fix behaves as before",
     ["WORKFLOW_DEFINITION/6abd3f37_7.json", "WORKFLOW_DEFINITION/6abd3f37_8.json"],
     1, ["WORKFLOW_DEFINITION/6abd3f37_8.json"])

print("all one_version tests passed")
