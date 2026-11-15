"""Test feature_proofs.py on the Taskboard sample book, with planted faults.

Run:  python3 test_feature_proofs.py
1. `list` prints the rule, its example and the journey step the writer writes from.
2. A good row for the labels feature passes P20 to P23, and the book's own check finds no new fault.
3. Each planted fault makes the named check fire, and `agree` refuses while one fires.
4. `agree` turns draft rows into agreed, and a second run changes nothing.
5. features_to_write names only features with a rule that has no row.
6. A target the feature page names needs a row (P26); a row may prove a target alone, and its hash holds the
   target's number.
7. A rule that names its own feature counts there: P20, agree, its level and D1 (#242).
7 also: pm-loop and D1 give one answer for a door on rules of two features, and R47 lists a rule a deeper
   feature's slice holds on a shallower feature's page with no feature: key.
8. A rule whose result the book's links say is seen on a screen or outside the app needs a row that looks there
   (P27, #234, #248), and a screen's long-content state is read at 2 widths (P28, its own id, #241).
9. After the last review round, a blocking finding handed to the person lets agree pass, and agree closes the
   review so the next one starts at round 1 (#244; the rule itself is the plugin's scripts/review_rounds.py).
10. Other skills name only checks write-proofs still has, and every page that lists a screen's states names
   long-content too.
11. A rule on a thing page needs a row like a rule on an action page (#282).
12. --slice agrees one slice's rows while the rest of the feature has none (#268).
13. The review has a filled section 2 row for every row; a review from before the column has a way out (#280).
14. --slice never asks more than the whole feature, and refuses a slice that touches nothing of it.
15. A thing rule with no home feature: the gate's stop says how to give it one.
16. An action that writes a text field from a screen needs a row that types 60 characters without a pause and
   reads them back after a reload (P30, #326).
17. write-prd's where-items-show and outside-must-not-hold case rows link their rule for P27 (#234, #248).
Exit code 1 if any test fails.
"""
import io
import os
import re
import shutil
import subprocess
import sys
import tempfile
from contextlib import redirect_stdout

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "..", "scripts"))
from run_script import run_script  # noqa: E402  a script run in a fork: same result, no slow start
sys.path.insert(0, HERE)
import feature_proofs as fp  # noqa: E402
import pm_questions  # noqa: E402  (write-prd, on the path feature_proofs sets)
from common import parse, read_book_rows, set_cells  # noqa: E402

WP = os.path.join(os.path.dirname(os.path.dirname(HERE)), "write-prd", "book", "scripts")
GOOD = ('| proof.label-delete-untags | label.delete.r.untag, label.delete~task.l.labels | '
        '"tasks T1 and T2 carry the label Urgent; task T3 carries only Later" | '
        '"actor.member Ben opens screen.label-admin and presses Delete on Urgent" | '
        '"screen: the task board, opened again, shows T1 and T2 with no Urgent tag and T3 still with Later; '
        'stored: 0 task rows name the id of Urgent; fail if: T3 loses Later, or Urgent still shows on the label list" | '
        'screen, stored | draft | not run | none yet | n/a: written from the book |')
STATES = ("\n## Screen states\n\n| screen | state | rows |\n|---|---|---|\n"
          "| screen.label-admin | normal | proof.label-delete-untags |\n"
          "| screen.label-admin | empty | n/a: the label list of a new project shows the words for an empty list |\n"
          "| screen.label-admin | error | n/a: no rule of this feature refuses on this screen |\n"
          "| screen.label-admin | deleted-item | proof.label-delete-untags |\n"
          "| screen.label-admin | long-content | n/a: each label row shows one short name and no fixed-size box |\n")
REVIEW = ("---\nid: proof-review.labels.round-1\nkind: proof-review\nslice: feat.labels\nreviewed_by: rev-1\nround: 1\n"
          "status: done\n---\n\n# Proof review: feat.labels, round 1\n\n"
          "## 2. Every proof\n\n| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |\n"
          "|---|---|---|---|---|\n"
          "| proof.label-delete-untags | delete removes Urgent from the list but leaves it on T1 | T1 and T2 carry Urgent "
          "and T3 only Later, so a build that untags every label or none fails | caught: the board shows Urgent | pass |\n\n"
          "## 3. Findings\n\n"
          "| id | proof | kind | what is wrong | what to change | blocking |\n|---|---|---|---|---|---|\n"
          "| pr1.01 | proof.label-delete-untags | weak-expected | wording | none | no |\n")
fails = []


def ok(name, cond, detail=""):
    print(f"{'ok  ' if cond else 'FAIL'} {name}{(': ' + str(detail)[:120]) if detail and not cond else ''}")
    if not cond:
        fails.append(name)


def fresh():
    d = tempfile.mkdtemp(prefix="feature-proofs-test-")
    shutil.copytree(os.path.join(WP, "fixtures"), os.path.join(d, "fixtures"))
    return os.path.join(d, "fixtures", "sample-book")


def add_row(book, row):
    """A row at the end of the proofs table (the page's states table comes after it)."""
    p = os.path.join(book, "proofs.md")
    t = open(p).read()
    head, sep, tail = t.partition("\n## Screen states")
    open(p, "w").write(head.rstrip("\n") + "\n" + row + "\n" + sep + tail)


def firing(book, feature="feat.labels"):
    B = parse(book)
    page = os.path.join(book, "proofs.md")
    res = fp.run(B, read_book_rows(page), feature, fp.read_states(page))
    return {k: r["items"] for k, r in res.items() if r["items"]}


def add_states(book):
    with open(os.path.join(book, "proofs.md"), "a") as fh:
        fh.write(STATES)


def review_file(book, text=REVIEW, name="labels-review.md"):
    """The review in <work>/proofs/, beside the book (the work folder is <fixtures>/work)."""
    d = os.path.join(os.path.dirname(book), "work", "proofs")
    os.makedirs(d, exist_ok=True)
    p = os.path.join(d, name)
    with open(p, "w") as fh:
        fh.write(text)
    return p


def agree(book, review=True, text=REVIEW):
    args = ["agree", book, "--feature", "feat.labels"]
    if review:
        args += ["--review", review_file(book, text)]
    return cli(*args)


def cli(*args):
    p = run_script([sys.executable, os.path.join(HERE, "feature_proofs.py"), *args], capture_output=True, text=True)
    return p.returncode, p.stdout + p.stderr


def book_check(book):
    run_script([sys.executable, os.path.join(WP, "build.py"), book], capture_output=True, text=True)
    p = run_script([sys.executable, os.path.join(WP, "check.py"), book], capture_output=True, text=True)
    return p.returncode, [ln for ln in p.stdout.splitlines() if " block " in ln and not re.search(r" block 0\b", ln)]


# ---- 1. list
book = fresh()
code, out = cli("list", book, "--feature", "feat.labels")
ok("list prints the rule that needs a row", code == 0 and "label.delete.r.untag" in out and "no row" in out, out)
ok("list prints the rule's example, given, when and then",
   "example label.delete.x.untag" in out and "given: tasks T1 and T2" in out and "then: T1 and T2 have no Urgent tag" in out)
ok("list prints the journey step that runs the feature's action",
   "journey.member-week step 4: label.delete" in out and "Urgent is gone from the label list" in out)
ok("list writes no row", "proof.label" not in open(os.path.join(book, "proofs.md")).read())
ok("a feature the book does not have is refused", cli("list", book, "--feature", "feat.nothing")[0] == 2)

# todo.387998: the first writer of a book made proofs.md by hand, so 00-contents.md went stale (K36), and only
# build.py, which the writer may not run, could fix it. write-prd's build.py makes the empty page; list only lists.
def book_files(b):
    """{relative path: text} of every file in the book but .git."""
    out = {}
    for root, dirs, names in os.walk(b):
        dirs[:] = [x for x in dirs if x != ".git"]
        for n in names:
            out[os.path.relpath(os.path.join(root, n), b)] = open(os.path.join(root, n), errors="replace").read()
    return out


b = fresh()
os.remove(os.path.join(b, "proofs.md"))
before = book_files(b)
code, out = cli("list", b, "--feature", "feat.labels")
ok("planted: list on a book with no proofs page writes no book file, and names build.py",
   code == 2 and "build.py" in out and book_files(b) == before, out)
run_script([sys.executable, os.path.join(WP, "build.py"), b], capture_output=True, text=True)
k36 = run_script([sys.executable, os.path.join(WP, "check.py"), b, "--only", "K36"], capture_output=True, text=True).stdout
made = open(os.path.join(b, "proofs.md")).read() if os.path.isfile(os.path.join(b, "proofs.md")) else ""
ok("planted: write-prd's build.py makes the empty proofs page, and the book's K36 stays at 0",
   made and "K36 block 0" in k36, k36)
ok("the made page has the columns and the states table, and no template comment or example row",
   "| id | proves | setup |" in made and "| screen | state | rows |" in made and "TEMPLATE" not in made
   and "proof.remind-once" not in made and read_book_rows(os.path.join(b, "proofs.md")) == {})
before = book_files(b)
code, out = cli("list", b, "--feature", "feat.labels")
ok("planted: list writes no book file (00-contents.md, answers/, part pages)", code == 0 and book_files(b) == before,
   sorted(k for k in set(before) | set(book_files(b)) if before.get(k) != book_files(b).get(k)))
add_row(b, GOOD)
k36 = run_script([sys.executable, os.path.join(WP, "check.py"), b, "--only", "K36"], capture_output=True, text=True).stdout
ok("a row the writer adds to the page leaves K36 at 0 with no build", "K36 block 0" in k36, k36)

# ---- 2. a good row
ok("planted: with no row, P20 names the rule", firing(book).get("P20") == ["label.delete.r.untag"], firing(book))
ok("planted: with no row, P29 names the Delete control that starts label.delete",
   [i.split()[0] for i in firing(book).get("P29", [])] == ["screen.label-admin.delete"], firing(book))
code0, before = book_check(book)
add_row(book, GOOD)
ok("planted: a screen with no states rows fires P25 for its 4 states and P28 for long-content",
   sorted(firing(book)) == ["P25", "P28"] and len(firing(book)["P25"]) == 4 and len(firing(book)["P28"]) == 1, firing(book))
add_states(book)
ok("a row from the book, with its screen's states rows, passes every feature check", firing(book) == {}, firing(book))
code1, after = book_check(book)
ok("write-prd's check.py finds no new fault in the book with the feature row", code1 == code0 and after == before,
   sorted(set(after) - set(before)))
code, out = cli("check", book, "--feature", "feat.labels")
ok("check exits 0 and prints P20 and up at 0", code == 0 and out.count(" block 0") == len(fp.FEATURE_CHECKS) == 11, out)
code, out = cli("check", book, "--all")
ok("check --all lists every feature's missing rules as JSON",
   code == 0 and '"feat.labels": []' in out and "project.create.r.name-required" in out, out)

# ---- 3. planted faults
PLANTS = [
    ("P21", "a vague expected", "fail if: T3 loses Later", "fail if: it works correctly"),
    ("P21", "no fail if part", "; fail if: T3 loses Later, or Urgent still shows on the label list", ""),
    ("P21", "only an api part", '"screen: the task board, opened again, shows T1 and T2 with no Urgent tag and T3 still '
     'with Later; stored: 0 task rows name the id of Urgent; fail if: T3 loses Later, or Urgent still shows on the label list"',
     '"api: the delete call answers ok; fail if: it answers an error"'),
    ("P22", "oracle misses stored", "| screen, stored | draft |", "| screen | draft |"),
    ("P23", "a proves id the book does not have", "label.delete.r.untag, label.delete~task.l.labels", "label.delete.r.untag, label.delete.r.gone"),
    ("P23", "proves names no rule", "label.delete.r.untag, label.delete~task.l.labels", "label.delete~task.l.labels"),
    ("P23", "a status not from the list", "| draft | not run |", "| maybe | not run |"),
    ("P20", "a row that proves another feature's rule only", "label.delete.r.untag, label.delete~task.l.labels", "task.create.r.project-active"),
    ("P23", "a locked status (the old slice lock)", "| draft | not run |", "| locked | not run |"),
    ("P24", "agreed with no agreed hash in source", "| draft | not run |", "| agreed | not run |"),
    # todo.478729: the row reaches the delete another way, so the Delete control nobody presses passed P20
    ("P29", "no row presses the control that starts the action", "opens screen.label-admin and presses Delete on Urgent",
     "calls the label delete for Urgent from the API"),
    # the control's words inside another word, with no press: "deleted" held "delete", so the row passed
    ("P29", "a row that only sees a deleted label, and presses nothing", "presses Delete on Urgent",
     "sees that a deleted label is gone"),
    # a longer control id held the control id, so a press on Delete all passed for Delete
    ("P29", "a row that presses a longer control id", "opens screen.label-admin and presses Delete on Urgent",
     "presses screen.label-admin.delete-all"),
]
for cid, name, old, new in PLANTS:
    b = fresh()
    assert old in GOOD, old
    add_row(b, GOOD.replace(old, new))
    add_states(b)
    got = firing(b)
    ok(f"planted: {name} fires {cid}", cid in got, got)
    if cid == "P21":
        code, out = agree(b)
        ok(f"agree refuses while {cid} fires ({name})", code == 1 and "agreed" not in out, out)
# todo.478729: an action started from two controls (Undo on one card kind); the rows press only one of them
b = fresh()
act = os.path.join(b, "part-2-labels", "label", "delete.md")
text = open(act).read()
assert "started_from: [screen.label-admin.delete]" in text
open(act, "w").write(text.replace("started_from: [screen.label-admin.delete]",
                                  "started_from: [screen.label-admin.delete, screen.task-board.remove-label]"))
scr = os.path.join(b, "screens", "index.md")
row = '| screen.label-admin.delete | Delete | each label row | label.delete | actor.member | app:web/LabelAdmin.tsx "Delete" |'
text = open(scr).read()
assert row in text
open(scr, "w").write(text.replace(row, row + "\n| screen.task-board.remove-label | Remove label | each task card's "
                                  'label menu | label.delete | actor.member | app:web/TaskBoard.tsx "Remove label" |'))
add_row(b, GOOD)
add_states(b)
got = firing(b)
ok("planted: a second control that starts the action, pressed by no row, fires P29 and names only it",
   [i.split()[0] for i in got.get("P29", [])] == ["screen.task-board.remove-label"], got)

# #218: the row's action passes through the project list, whose every control starts an action of another
# feature (projects). Its states rows belong to that feature's page: P25 and P28 ask none of feat.labels
b = fresh()
add_row(b, GOOD.replace("Ben opens screen.label-admin", "Ben opens screen.project-list, then screen.label-admin"))
add_states(b)
ok("planted: a screen of another feature that the row only passes through needs no states rows here",
   firing(b) == {}, firing(b))
b = fresh()
add_row(b, GOOD.replace("Ben opens screen.label-admin", "Ben opens screen.task-board, then screen.label-admin"))
scr = os.path.join(b, "screens", "index.md")
row = '| screen.label-admin.delete | Delete | each label row | label.delete | actor.member | app:web/LabelAdmin.tsx "Delete" |'
text = open(scr).read()
assert row in text
open(scr, "w").write(text.replace(row, row + "\n| screen.task-board.remove-label | Remove label | each task card's "
                                  'label menu | label.delete | actor.member | app:web/TaskBoard.tsx "Remove label" |'))
page = os.path.join(b, "proofs.md")
text = open(page).read()
gone = "| screen.task-board | empty | n/a: a project always has its board |\n"
assert gone in text
open(page, "w").write(text.replace(gone, ""))
add_states(b)
got = firing(b)
ok("planted: a screen that also holds a control of this feature still needs its states rows (P25)",
   [i.split(":")[0] for i in got.get("P25", [])] == ["screen.task-board"], got)


def project_pages(book, old, new):
    """Set the status line of the project create and archive pages, the actions of screen.project-list's controls."""
    for f in ("part-1-work/project/create.md", "part-1-work/project/archive.md"):
        p = os.path.join(book, f)
        text = open(p).read()
        assert re.search(old, text, re.M), (f, old)
        open(p, "w").write(re.sub(old, new, text, flags=re.M))


# A screen whose controls start only removed actions has no other owner: no feature's row presses those
# controls. The row passes through it, so P25 and P28 ask its states here
b = fresh()
project_pages(b, r"^status: draft$", "status: removed")
add_row(b, GOOD.replace("Ben opens screen.label-admin", "Ben opens screen.project-list, then screen.label-admin"))
add_states(b)
got = firing(b)
ok("planted: a screen whose controls start only removed actions still needs its states rows (P25, P28)",
   sorted({i.split(":")[0] for k in ("P25", "P28") for i in got.get(k, [])}) == ["screen.project-list"], got)
# While every rule of those other actions waits on a question, that feature asks no row to press them (P29), so
# no feature would ask the screen's states. The labels row that opens it must
b = fresh()
project_pages(b, r"^status: (today|decided)$", "status: unknown")
add_row(b, GOOD.replace("Ben opens screen.label-admin", "Ben opens screen.project-list, then screen.label-admin"))
add_states(b)
got = firing(b)
ok("planted: a screen whose other feature has no rule that needs a row yet still needs its states rows here",
   sorted({i.split(":")[0] for k in ("P25", "P28") for i in got.get(k, [])}) == ["screen.project-list"], got)

STATE_PLANTS = [
    ("a state row naming no proof row", "| screen.label-admin | normal | proof.label-delete-untags |", "| screen.label-admin | normal | proof.nothing |"),
    ("n/a with no reason", "n/a: no rule of this feature refuses on this screen", "n/a"),
    ("a missing state row", "| screen.label-admin | deleted-item | proof.label-delete-untags |\n", ""),
]
for name, old, new in STATE_PLANTS:
    b = fresh()
    add_row(b, GOOD)
    assert old in STATES, old
    with open(os.path.join(b, "proofs.md"), "a") as fh:
        fh.write(STATES.replace(old, new))
    ok(f"planted: {name} fires P25", list(firing(b)) == ["P25"], firing(b))

# ---- 4. agree
b = fresh()
add_row(b, GOOD)
add_states(b)
code, out = agree(b, review=False)
ok("planted: agree refuses with no review file", code == 1 and "no review file" in out, out)
code, out = agree(b, text=REVIEW.replace("status: done", "status: started"))
ok("planted: agree refuses a review that is not done", code == 1 and "not done" in out, out)
code, out = agree(b, text=REVIEW.replace("| no |", "| yes |"))
ok("planted: agree refuses a review with a blocking finding", code == 1 and "blocking finding pr1.01" in out, out)
code, out = agree(b, text=REVIEW.replace("slice: feat.labels", "slice: feat.tasks"))
ok("planted: agree refuses another feature's review", code == 1 and "not feat.labels" in out, out)
code, out = agree(b)
rows = read_book_rows(os.path.join(b, "proofs.md"))
ok("agree turns the feature's draft rows into agreed and writes the agreed hash", code == 0 and "agreed 1 rows" in out
   and rows["proof.label-delete-untags"]["status"] == "agreed"
   and re.search(r"^n/a: written from the book; agreed hash [0-9a-f]{16}$", rows["proof.label-delete-untags"]["source"]), out)
ok("agree leaves another feature's row alone", rows["proof.remind-once"]["status"] == "draft")
ok("an agreed row with its hash passes P24", firing(b) == {}, firing(b))
code, out = agree(b)
ok("a second agree changes nothing", code == 0 and "agreed 0 rows" in out, out)
# fix from the 4a review: a rule edit after the review makes the row stale
rule_page = os.path.join(b, "part-2-labels", "label", "delete.md")  # the rule's own page, not answers/
text = open(rule_page).read()
open(rule_page, "w").write(re.sub(r"(#### label\.delete\.r\.untag · .*\n+)(\S.*)",
                                r"\1Deleting a label is refused while any task carries it.", text, count=1))
got = firing(b)
ok("planted: a rule sentence changed after agree fires P24 (stale)", list(got) == ["P24"] and "stale" in got["P24"][0], got)
code, out = agree(b)
ok("agree after a fresh review clears the stale row", code == 0 and firing(b) == {}, out)

# a row agreed again after its rule or its expected changed loses its old pass (it tested the old expected)
b = fresh()
add_row(b, GOOD.replace("n/a: written from the book", "n/a: from bug.remind-twice (write-back)"))
add_states(b)
agree(b)
page = os.path.join(b, "proofs.md")
ok("agree keeps the source's own words before the agreed hash",
   read_book_rows(page)["proof.label-delete-untags"]["source"].startswith("n/a: from bug.remind-twice (write-back); agreed hash "))
set_cells(page, {"proof.label-delete-untags": {"last run": "pass 2026-10-01 ev.md", "test case": "TS-9"}})
code, out = agree(b)
row = read_book_rows(page)["proof.label-delete-untags"]
ok("agree on an unchanged row keeps its pass", code == 0 and row["last run"] == "pass 2026-10-01 ev.md", row["last run"])
set_cells(page, {"proof.label-delete-untags": {"expected": row["expected"].replace("with no Urgent tag", "with Urgent")}})
code, out = agree(b)
row = read_book_rows(page)["proof.label-delete-untags"]
ok("planted: agree on a row whose expected changed sets last run to not run and keeps the test case",
   code == 0 and row["last run"] == "not run" and row["test case"] == "TS-9", (row["last run"], out))
set_cells(page, {"proof.label-delete-untags": {"last run": "pass 2026-10-01 ev.md"}})
rule_page = os.path.join(b, "part-2-labels", "label", "delete.md")  # the rule's own page, not answers/
text = open(rule_page).read()
open(rule_page, "w").write(re.sub(r"(#### label\.delete\.r\.untag · .*\n+)(\S.*)",
                                r"\1Deleting a label is refused while any task carries it.", text, count=1))
code, out = agree(b)
ok("planted: agree on a row whose rule changed sets last run to not run",
   read_book_rows(page)["proof.label-delete-untags"]["last run"] == "not run", out)
set_cells(page, {"proof.label-delete-untags": {"status": "draft", "source": "n/a: lock hash 1234",
                                               "last run": "pass 2026-01-02 ev.md"}})
agree(b)
ok("planted: a row upgrade_book turned from locked to draft loses its old pass when agreed",
   read_book_rows(page)["proof.label-delete-untags"]["last run"] == "not run")

# a slice's decision changed the rule's sentence (chg.md section 3): agree --slice hashes the new sentence
sdir = os.path.join(os.path.dirname(b), "slice.label-delete")
os.makedirs(sdir)
NEW = "Deleting a label keeps it on closed tasks."
with open(os.path.join(sdir, "chg.md"), "w") as fh:
    fh.write("```change\nid: chg.2026-11-12.label-keep\nadded: []\nchanged: [label.delete.r.untag]\nremoved: []\n```\n\n"
             f"## 3. New and changed rows in full\n\n#### label.delete.r.untag · Keep on closed tasks\n{NEW}\n")
code, out = cli("agree", b, "--feature", "feat.labels", "--review", review_file(b), "--slice", sdir)
B = parse(b)
row = read_book_rows(page)["proof.label-delete-untags"]
ok("agree --slice writes the hash of the slice's new sentence, which prove's slice reader accepts",
   code == 0 and row["source"].endswith(fp.prove.agreed_hash(B, row, {"label.delete.r.untag": NEW}))
   and fp.prove.stale_rows(B, {"p": row}, fp.prove.new_sentences(sdir)) == {}, out)
# fix from the 4a review: a row with \| inside a cell is found by one splitter (md.split_row)
b = fresh()
add_row(b, GOOD.replace('"tasks T1 and T2 carry the label Urgent; task T3 carries only Later"',
                        '"tasks T1 and T2 carry the label Urgent \\| task T3 carries only Later"'))
add_states(b)
code, out = agree(b)
rows = read_book_rows(os.path.join(b, "proofs.md"))
ok("planted: agree sets a row with an escaped pipe inside a cell, and keeps the pipe",
   code == 0 and "agreed 1 rows" in out and rows["proof.label-delete-untags"]["status"] == "agreed"
   and "Urgent | task" in rows["proof.label-delete-untags"]["setup"], out)

# ---- 5. features_to_write
B = parse(b)
rows = read_book_rows(os.path.join(b, "proofs.md"))
ok("features_to_write names the feature with rules that have no row, not the covered one",
   fp.features_to_write(B, rows, ["feat.labels", "feat.tasks"]) == ["feat.tasks"])
ok("an edge rule waits while the feature is at depth small",
   "project.archive.r.stop-reminders" not in fp.rules_needing_rows(B, "feat.labels")
   and "project.archive.r.stop-reminders" in fp.rules_needing_rows(B, "feat.tasks"))
ok("an unknown rule needs no row until its question is answered",
   "task.remind.r.mail-fails" not in fp.rules_needing_rows(B, "feat.tasks"))

# ---- 6. targets
TARGET_ROW = ('| proof.reminder-within-five-minutes | target.remind-on-time | '
              '"task T1 of project P1 belongs to Ana and is due at 09:00" | '
              '"the clock passes 09:00 with nobody on screen.task-board" | '
              '"stored: 1 history row of type reminded names T1, at most 5 minutes after 09:00; '
              'fail if: no such row by 09:05, or 2 rows name T1" | stored | draft | not run | none yet | '
              'n/a: written from the book |')
b = fresh()
B = parse(b)
code, out = cli("list", b, "--feature", "feat.tasks")
ok("list prints the target the feature page names, with its number and how it is measured",
   "target.remind-on-time [no row]" in out and "number and unit: within 5 minutes" in out
   and "measured how: time from the due date" in out, out)
ok("planted: a target the feature page names with no row fires P26",
   firing(b, "feat.tasks").get("P26") == ["target.remind-on-time"], firing(b, "feat.tasks"))
ok("a feature page that names no target needs no target row", "P26" not in firing(b))
add_row(b, TARGET_ROW)
f = firing(b, "feat.tasks")
ok("a row that proves a target alone passes P23 and settles P26", "P26" not in f and "P23" not in f, f)
ok("the target row belongs to the feature that names the target",
   "proof.reminder-within-five-minutes" in fp.rows_of_feature(B, read_book_rows(os.path.join(b, "proofs.md")), "feat.tasks"))
add_row(b, TARGET_ROW.replace("proof.reminder-within-five-minutes | target.remind-on-time",
                              "proof.nothing-proved | task.f.title"))
ok("planted: a row whose proves names no rule and no target still fires P23",
   any("proof.nothing-proved: proves names no rule and no target" in i for i in firing(b, "feat.tasks").get("P23", [])),
   firing(b, "feat.tasks"))
row = read_book_rows(os.path.join(b, "proofs.md"))["proof.reminder-within-five-minutes"]
h1 = fp.prove.agreed_hash(B, row)
g = os.path.join(b, "part-0-front", "goals-duties-cost.md")
open(g, "w").write(open(g).read().replace("| within 5 minutes |", "| within 10 minutes |"))
ok("planted: the target's number changes, so the agreed hash of its row changes (P24 calls it stale)",
   h1 != fp.prove.agreed_hash(parse(b), row))
ok("features_to_write names a feature whose only gap is a target",
   fp.features_to_write(B, {}, ["feat.tasks"]) == ["feat.tasks"]
   and fp.missing_targets(B, {}, "feat.tasks") == ["target.remind-on-time"])

# ---- 7. a rule that names its own feature (#242)
DELETE = os.path.join("part-2-labels", "label", "delete.md")


def edit(book, rel, old, new):
    p = os.path.join(book, rel)
    text = open(p).read()
    assert old in text, old
    open(p, "w").write(text.replace(old, new, 1))


def own_feature(book):
    """label.delete is homed in feat.labels (depth small); feat.tasks (depth full) adds its rule."""
    edit(book, DELETE, "id: label.delete.r.untag\nears: event\n", "id: label.delete.r.untag\nears: event\nfeature: feat.tasks.scope.tasks\n")


b = fresh()
own_feature(b)
B = parse(b)
ok("planted: a rule feat.tasks adds on a page homed in feat.labels needs its row under feat.tasks (P20)",
   "label.delete.r.untag" in fp.missing_rules(B, {}, "feat.tasks")
   and "label.delete.r.untag" not in fp.rules_needing_rows(B, "feat.labels"), fp.missing_rules(B, {}, "feat.tasks"))
add_row(b, GOOD)
add_states(b)
rows = read_book_rows(os.path.join(b, "proofs.md"))
ok("the row of that rule belongs to feat.tasks, so agree --feature feat.tasks reaches it",
   "proof.label-delete-untags" in fp.rows_of_feature(B, rows, "feat.tasks")
   and "proof.label-delete-untags" not in fp.rows_of_feature(B, rows, "feat.labels"))
ok("list for feat.tasks prints the added rule and the journey step of its action",
   "label.delete.r.untag" in cli("list", b, "--feature", "feat.tasks")[1]
   and "journey.member-week step 4: label.delete" in cli("list", b, "--feature", "feat.tasks")[1])
EDGE_RULE = ("\n#### label.delete.r.audit · A deleted label is kept in the audit list\n"
             "**When** a label is deleted, **the system shall** keep its name in the audit list for 30 days.\n\n"
             "```rule\nid: label.delete.r.audit\nears: event\nfeature: {feature}\nlevel: edge\nuses: [task.l.labels]\n"
             "cases: [time]\nstates: []\nstatus: unknown\ndecision: none\nquestions: [q.label-audit-keep]\n"
             "examples: [label.delete.x.untag]\nproofs: []\nsources:\n  - app:server/labels.py \"db.delete(\"\n```\n")
EDGE_Q = ("None: nothing is open.", "```question\nid: q.label-audit-keep\nblocks: [label.delete.r.audit]\n"
          "ask: How long does the audit list keep a deleted label's name?\noptions: [30 days (recommended); for good]\n"
          "default_if_no_answer: wait\ndoor: one-way\nlevel: edge\nwho: product owner\nstatus: open\nanswer: none\n```")


def edge_question(book, feature):
    edit(book, DELETE, "## 3. Examples", EDGE_RULE.format(feature=feature) + "\n## 3. Examples")
    edit(book, DELETE, *EDGE_Q)


def d1_names(book, qid):
    run_script([sys.executable, os.path.join(WP, "build.py"), book], capture_output=True, text=True)
    p = run_script([sys.executable, os.path.join(WP, "check.py"), book, "--done"], capture_output=True, text=True)
    lines = p.stdout.splitlines()
    at = next((i for i, ln in enumerate(lines) if ln.startswith("D1 ")), None)
    return at is not None and any(qid in ln for ln in lines[at:at + 40] if ln.startswith(("D1 ", " ")))


b = fresh()
edge_question(b, "feat.labels.scope.delete")
B = parse(b)
ok("an edge one-way door on a rule of feat.labels (depth small) waits: not open, not in D1",
   not fp.levels.is_open(B, B["questions"]["q.label-audit-keep"]) and not d1_names(b, "q.label-audit-keep"))
b = fresh()
edge_question(b, "feat.tasks.scope.tasks")
B = parse(b)
ok("planted: the same door on a rule feat.tasks (depth full) adds there is open and counts in D1",
   fp.levels.is_open(B, B["questions"]["q.label-audit-keep"]) and d1_names(b, "q.label-audit-keep"))
b = fresh()
edge_question(b, "feat.labels.scope.delete")
edit(b, DELETE, "blocks: [label.delete.r.audit]", "blocks: [label.delete.r.audit, task.create.r.reminder-set]")
B = parse(b)
q = B["questions"]["q.label-audit-keep"]
keys = pm_questions.level_keys(B, q, fp.levels.feature_pages(B))
ok("planted: a door on rules of feat.labels (small) and feat.tasks (full) is open for pm-loop as for D1: one function",
   fp.levels.is_open(B, q) and keys["open"] is True and d1_names(b, "q.label-audit-keep"), keys)


def report_names(book, cid, rid):
    """True when check.py's report cid lists rid."""
    run_script([sys.executable, os.path.join(WP, "build.py"), book], capture_output=True, text=True)
    lines = run_script([sys.executable, os.path.join(WP, "check.py"), book], capture_output=True, text=True).stdout.splitlines()
    at = next((i for i, ln in enumerate(lines) if ln.startswith(cid + " ")), None)
    return at is not None and (rid in lines[at].split() or any(ln.strip().startswith(rid) for ln in lines[at + 1:at + 40]
                                                               if ln.startswith(" ")))


SLICE = ("| slice.add-and-remind |", "| slice.label-on-task | task.create | actor.member | a task added shows no deleted "
         "label | label.delete.r.untag | n/a: nothing blocks it | not ready |\n| slice.add-and-remind |")
b = fresh()
edit(b, "slices.md", *SLICE)
ok("planted: a rule a slice of feat.tasks (full) holds, on a page homed in feat.labels (small), with no feature: key, "
   "is listed by R47 (#242)", report_names(b, "R47", "label.delete.r.untag"))
own_feature(b)
ok("the same rule with feature: feat.tasks.scope.tasks is not listed by R47", not report_names(b, "R47", "label.delete.r.untag"))
b = fresh()
edit(b, DELETE, "id: label.delete.r.untag\nears: event\n", "id: label.delete.r.untag\nears: event\nfeature: feat.tasks.scope.export\n")
code, lines = book_check(b)
ok("planted: a rule whose feature: is not a row marked in fires K78",
   any(ln.startswith("K78 ") for ln in lines)
   and "label.delete.r.untag" in run_script([sys.executable, os.path.join(WP, "check.py"), b],
                                                capture_output=True, text=True).stdout, lines)

# ---- 8. a rule's result is seen where the book's links say (#234, #248), and long content is read at 2 widths (#241)
# P27 reads links only (screen case and text rows, uses, a refusal's started_from, outside case rows), never words.
STORED_ONLY = GOOD.replace('"screen: the task board, opened again, shows T1 and T2 with no Urgent tag and T3 still with '
                           'Later; stored: 0 task rows', '"stored: 0 task rows').replace("| screen, stored | draft |", "| stored | draft |")
SENTENCE = "**the system shall** remove it from the tags of every task that has it, then delete the label."


def no_screen_text_row(book):
    edit(book, DELETE, "## 7. Screen text that must match\n", "## 7. Screen text that must match\nNone: no screen says it.\n\n<!-- ")
    edit(book, DELETE, "## 8. Open questions", "-->\n## 8. Open questions")


def p27(book, feature="feat.labels"):
    return firing(book, feature).get("P27", [])


b = fresh()
add_row(b, STORED_ONLY)
add_states(b)
ok("planted: a rule a screen text row names, proved by a stored part only, fires P27 and names the screen",
   any(i.startswith("label.delete.r.untag: it is seen on screen.label-admin (screen text row label.delete.t.no-warning")
       for i in p27(b)), p27(b))
b = fresh()
add_row(b, GOOD.replace('"actor.member Ben opens screen.label-admin and presses Delete on Urgent"',
                        '"actor.member Ben deletes the label Urgent"'))
ok("planted: a screen: part whose action opens no screen. id fires P27, as the reviewer calls it not-runnable (#234)",
   any(i.startswith("label.delete.r.untag: it is seen on screen.label-admin") for i in p27(b)), p27(b))
b = fresh()
no_screen_text_row(b)
add_row(b, STORED_ONLY)
add_states(b)
ok("with no link to a screen, a rule proved by stored data needs no screen part", not p27(b), p27(b))
for words in ("**the system shall** place a hold on the payment of every task that has it.",
              "**the system shall** list the rows in the CSV export, one per task that has it."):
    edit(b, DELETE, SENTENCE, words)
    ok(f"planted: words alone ('{words[19:40]}...') never ask for a screen part: no false P27", not p27(b), p27(b))
    edit(b, DELETE, words, SENTENCE)
edit(b, DELETE, "uses: [task.l.labels]\ncases: [link]", "uses: [task.l.labels, screen.label-admin]\ncases: [link]")
edit(b, DELETE, SENTENCE, "**the system shall** keep both kinds together in one column.")
ok("planted: a rule whose uses name the screen, proved by stored data only, fires P27 (#234)",
   any(i.startswith("label.delete.r.untag: it is seen on screen.label-admin (its uses name screen.label-admin)")
       for i in p27(b)), p27(b))

NAME_ROW = ('| proof.project-needs-name | project.create.r.name-required | "actor.member Ana has no project" | '
            '"actor.member Ana opens screen.project-list and presses New project with the name empty" | '
            '"stored: 0 project rows; fail if: a project with an empty name is stored" | stored | draft | not run | '
            'none yet | n/a: written from the book |')
b = fresh()
add_row(b, NAME_ROW)
got = p27(b, "feat.tasks")
ok("planted: a refusal of an action started from a screen, proved by stored data only, fires P27 (#234)",
   any(i.startswith("project.create.r.name-required: it is seen on screen.project-list (it refuses, and project.create "
                    "starts from screen.project-list.new-project)") for i in got), got)
set_cells(os.path.join(b, "proofs.md"), {"proof.project-needs-name": {
    "expected": '"screen: screen.project-list says a name is needed, and lists no new project; stored: 0 project rows; '
                'fail if: a project with an empty name is stored"', "oracle": "screen, stored"}})
ok("a row that opens that screen and reads the refusal there settles P27",
   not [i for i in p27(b, "feat.tasks") if i.startswith("project.create")], p27(b, "feat.tasks"))

b = fresh()
got = p27(b, "feat.tasks")
ok("planted: the sample's reminder email (its outside case row names its example), proved by what it does, "
   "fires P27 (#248)", any(i.startswith("task.remind.r.send-once: it hands a value to someone outside the app "
                                        "(case row task.remind.k.outside names it)") for i in got), got)
page = os.path.join(b, "proofs.md")
row = read_book_rows(page)["proof.remind-once"]
for part, settles, name in (
        ("run: the email body, as actor.member Ana gets it, holds the task title and the due time, under 2 KB", True,
         "a row that reads the email as actor.member Ana gets it settles P27"),
        ("run: the email body, as actor.member Ana receives it, holds the task title and the due time", True,
         "planted: other words for it ('as Ana receives it') settle P27 too: the reader's actor id counts, not the verb"),
        ("run: the snippet, as the site owner gets it, holds the task title", False,
         "planted: a reader named with no actor id does not settle P27")):
    set_cells(page, {"proof.remind-once": {"expected": row["expected"].replace("; fail if:", f"; {part}; fail if:"),
                                           "oracle": "stored, screen, run"}})
    ok(name, bool(p27(b, "feat.tasks")) != settles, p27(b, "feat.tasks"))
set_cells(page, {"proof.remind-once": {"expected": row["expected"].replace(
    "fail if:", "fail if: the email as actor.member Ana gets it holds an internal host;"), "oracle": row["oracle"]}})
ok("planted: naming the reader only in fail if: does not settle P27", bool(p27(b, "feat.tasks")), p27(b, "feat.tasks"))

LONG = ('| proof.label-names-fit | label.delete.r.untag | "label Urgent and a label named Waiting for the legal team to '
        'sign the contract of the new office; 60 labels, more than the list shows" | '
        '"actor.member Ben opens screen.label-admin" | "screen: at {widths}, each label row shows its whole Delete button '
        'inside the row, and a long name ends in an ellipsis with the full name on hover; fail if: the Delete button is '
        'cut or sits outside its row" | screen | draft | not run | none yet | n/a: written from the book |')
for widths, fires, name in (("1280 px wide", True, "planted: a long-content row read at one width fires P28 (#241)"),
                            ("1280 px and 390 px wide", False, "a long-content row read at 2 widths passes P28")):
    b = fresh()
    add_row(b, GOOD)
    add_row(b, LONG.format(widths=widths))
    with open(os.path.join(b, "proofs.md"), "a") as fh:
        fh.write(STATES.replace("n/a: each label row shows one short name and no fixed-size box", "proof.label-names-fit"))
    got = firing(b).get("P28", [])
    ok(name, any("long-content: proof.label-names-fit" in i for i in got) == fires, got)
b = fresh()
add_row(b, GOOD)
with open(os.path.join(b, "proofs.md"), "a") as fh:
    fh.write(STATES.replace("| screen.label-admin | long-content | n/a: each label row shows one short name and no fixed-size box |\n", ""))
ok("planted: a states table written before long-content (4 rows) still passes P25, and only the new P28 fires (#241)",
   list(firing(b)) == ["P28"] and firing(b)["P28"] == ["screen.label-admin: no states row for long-content (the table is "
                                                       "screen | state | rows)"], firing(b))
ok("planted: P25's name lists each of its states", all(s in dict(fp.FEATURE_CHECKS)["P25"] for s in fp.STATES)
   and fp.LONG in dict(fp.FEATURE_CHECKS)["P28"])

# ---- 9. the review loop always has a way out (#244)
FIND = "F-2026-11-12-123456"


def review_round(book, n, handed=None, blocking="yes", note=FIND, keep_earlier=True):
    """Round n of the labels review, with one finding; `handed` writes it under Open findings."""
    text = REVIEW.replace("round: 1", f"round: {n}").replace("| no |", f"| {blocking} |")
    if handed:
        text += f"\n## Open findings\n\n| finding | what | why left open |\n|---|---|---|\n| {handed} | {note}: the wording | the writer and reviewer disagree on it |\n"
    if keep_earlier:
        for k in range(1, n):
            review_file(book, REVIEW.replace("round: 1", f"round: {k}"), f"labels-review-round-{k}.md")
    return review_file(book, text)


def findings(book):
    d = os.path.join(os.path.dirname(book), "work", "findings")
    os.makedirs(d, exist_ok=True)
    open(os.path.join(d, "labels.md"), "w").write(f"# Findings: labels\n\n- **doubt** {FIND} · proof row wording\n")


def agree_with(book, path):
    return cli("agree", book, "--feature", "feat.labels", "--review", path)


b = fresh()
add_row(b, GOOD)
add_states(b)
findings(b)
code, out = agree_with(b, review_round(b, 3))
ok("planted: after round 3, a blocking finding not handed to the person blocks, and says how to hand it",
   code == 1 and "hand it to the person under 'Open findings'" in out, out)
code, out = agree_with(b, review_round(b, 2, handed="pr1.01"))
ok("planted: a finding handed to the person in round 2 is refused", code == 1 and "only round 3" in out, out)
code, out = agree_with(b, review_round(b, 4, handed="pr1.01"))
ok("planted: a fourth round is refused: the review runs at most 3", code == 1 and "at most 3 rounds" in out, out)
code, out = agree_with(b, review_round(b, 3, handed="pr1.01", note="no finding id"))
ok("planted: a handed finding that names no finding in <work>/findings/ is refused",
   code == 1 and "the id add_finding.py gave" in out, out)
shutil.rmtree(os.path.join(os.path.dirname(b), "work", "proofs"))
code, out = agree_with(b, review_round(b, 3, handed="pr1.01", keep_earlier=False))
ok("planted: round 3 with rounds 1 and 2 not kept is refused", code == 1 and "labels-review-round-1.md is missing" in out, out)
code, out = agree_with(b, review_round(b, 3, handed="pr1.01"))
proofs_dir = os.path.join(os.path.dirname(b), "work", "proofs")
ok("planted: round 3 with its blocking finding handed to the person lets agree pass, with the finding named",
   code == 0 and "agreed 1 rows" in out and f"pr1.01 ({FIND})" in out
   and read_book_rows(os.path.join(b, "proofs.md"))["proof.label-delete-untags"]["status"] == "agreed", out)
moved = [f for r, _, fs in os.walk(os.path.join(proofs_dir, "agreed")) for f in fs]
ok("agree closes the review: round 3 and rounds 1 and 2 move to agreed/, so the next review starts at round 1",
   not [f for f in os.listdir(proofs_dir) if f.endswith(".md")]
   and sorted(moved) == ["labels-review-round-1.md", "labels-review-round-2.md", "labels-review.md"], (moved, out))

# ---- 10. other skills name only checks write-proofs still has (P17, P18 and the S4 step are gone)
SKILLS_DIR = os.path.dirname(os.path.dirname(HERE))
have = {cid for cid, _ in fp.FEATURE_CHECKS}
named = []
for r, ds, ns in os.walk(SKILLS_DIR):
    ds[:] = [d for d in ds if d != "fixtures"]
    for n in ns:
        if n.endswith((".md", ".py")) and n != os.path.basename(__file__):
            text = open(os.path.join(r, n), encoding="utf-8").read()
            named += [(n, f"P{m}") for m in re.findall(r"write-proofs P(\d+)", text) if f"P{m}" not in have]
            named += [(n, "S4") for _ in re.findall(r"write-proofs \(S4\)", text)]
ok("planted: no skill names a write-proofs check or step that is gone", named == [], named)
stale = []
for r, ds, ns in os.walk(SKILLS_DIR):
    ds[:] = [d for d in ds if d != "fixtures"]
    for n in ns:
        if n.endswith((".md", ".py")):
            text = open(os.path.join(r, n), encoding="utf-8").read()
            if "deleted-item" in text and fp.LONG not in text:
                stale.append(os.path.relpath(os.path.join(r, n), SKILLS_DIR))
ok("planted: every page that lists a screen's states names long-content too (P28)", stale == [], stale)

# ---- 11. a rule on a thing page needs a row like a rule on an action page (#282)
# todo.333380: project.r.who-may lives on the project thing page with no action, so it was never listed, while
# prove's build gate asked a row for it
b = fresh()
B = parse(b)
ok("planted: a thing rule with no action needs a row in its thing's home feature (P20)",
   "project.r.who-may" in fp.missing_rules(B, {}, "feat.tasks")
   and "project.r.who-may" not in fp.rules_needing_rows(B, "feat.labels"), fp.missing_rules(B, {}, "feat.tasks"))
ok("planted: list prints the thing rule with its example", "project.r.who-may" in cli("list", b, "--feature", "feat.tasks")[1]
   and "example project.x.outsider-refused" in cli("list", b, "--feature", "feat.tasks")[1])
ok("prove's needs_row asks a thing rule the same as an action rule",
   fp.prove.needs_row(B, "project.r.who-may") and not fp.prove.level_not_open(B, "project.r.who-may"))
edit(b, os.path.join("part-1-work", "project", "00-about.md"), "id: project.r.who-may\nears: ubiquitous\n",
     "id: project.r.who-may\nears: ubiquitous\nlevel: edge\nfeature: feat.labels.scope.labels\n")
B = parse(b)
ok("planted: an edge thing rule in a feature at depth small waits, and prove calls it level_not_open",
   "project.r.who-may" not in fp.rules_needing_rows(B, "feat.labels") and fp.prove.level_not_open(B, "project.r.who-may"))

# ---- 12. a slice is agreed on its own rules, not the whole feature (#268)
# todo.625347: a feature with hundreds of rules and no rows could not agree one slice's 2 rules
b = fresh()
own_feature(b)      # label.delete.r.untag is feat.tasks' rule; feat.tasks has many other rules with no row
add_row(b, GOOD)
add_states(b)
sdir = os.path.join(os.path.dirname(b), "work", "slices", "slice.label-delete")
os.makedirs(sdir)
open(os.path.join(sdir, "chg.md"), "w").write("```change\nid: chg.2026-11-12.label-delete\nadded: []\n"
                                              "changed: [label.delete.r.untag]\nremoved: []\n```\n")
B = parse(b)
ok("the rest of feat.tasks has rules with no row", len(fp.missing_rules(B, read_book_rows(os.path.join(b, "proofs.md")),
                                                                         "feat.tasks")) >= 3)
code, out = cli("check", b, "--feature", "feat.tasks")
ok("check on the whole feature still blocks on the other rules", code == 1 and "P20 block 0" not in out, out)
code, out = cli("check", b, "--feature", "feat.tasks", "--slice", sdir)
ok("planted: check --slice asks only the slice's rule and its row, so it passes", code == 0, out)
code, out = cli("list", b, "--feature", "feat.tasks", "--slice", sdir)
ok("list --slice prints only the slice's rule", "label.delete.r.untag" in out and "task.create.r" not in out, out)
review = review_file(b, REVIEW.replace("slice: feat.labels", "slice: feat.tasks"), "tasks-review.md")
code, out = cli("agree", b, "--feature", "feat.tasks", "--review", review, "--slice", sdir)
ok("planted: agree --slice agrees the slice's row while the feature's other rules have none",
   code == 0 and "agreed 1 rows" in out
   and read_book_rows(os.path.join(b, "proofs.md"))["proof.label-delete-untags"]["status"] == "agreed", out)
ok("the feature still shows in the proofs step for its other rules",
   fp.features_to_write(parse(b), read_book_rows(os.path.join(b, "proofs.md")), ["feat.tasks"]) == ["feat.tasks"])

# ---- 13. the review reads every row, and says how its setup forces the condition it claims (#280)
# todo.17, todo.621930: a cap test one past the cap, a race by rough timing, a state the writer guessed; only a
# reviewer that walked each row's setup caught them, and nothing made it say so for every row
b = fresh()
add_row(b, GOOD)
add_states(b)
code, out = agree(b, text=re.sub(r"\| proof\.label-delete-untags \| delete removes.*\n", "", REVIEW))
ok("planted: a review whose section 2 leaves out a row is refused", code == 1 and "no row for proof.label-delete-untags" in out, out)
code, out = agree(b, text=REVIEW.replace("| T1 and T2 carry Urgent and T3 only Later, so a build that untags every label or none fails |",
                                         "| n/a |"))
ok("planted: a section 2 row with no word on how the setup forces it is refused",
   code == 1 and "'how the setup forces it' is blank" in out, out)
OLD_REVIEW = (REVIEW.replace("| how the setup forces it ", "")
              .replace("| T1 and T2 carry Urgent and T3 only Later, so a build that untags every label or none fails ", "")
              .replace("|---|---|---|---|---|", "|---|---|---|---|"))
code, out = agree(b, text=OLD_REVIEW)
ok("a review written before the column is refused", code == 1 and f"no '{fp.FORCES}' column" in out, out)
# the card and template allow "none found" in the wrong build cell after the reviewer tried; agree once refused it
# because it counted words (LINE.md lesson 15: a card and its check say one thing)
code, out = agree(b, text=REVIEW.replace("| delete removes Urgent from the list but leaves it on T1 |", "| none found |"))
ok("planted: 'none found' in the wrong build cell, as the card allows, is agreed", code == 0 and "agreed 1 rows" in out, out)
b = fresh()
add_row(b, GOOD)
add_states(b)
code, out = agree(b, text=REVIEW.replace("| T1 and T2 carry Urgent and T3 only Later, so a build that untags every label or none fails |",
                                         "| none found |"))
ok("'none found' never fills the how-the-setup-forces-it cell", code == 1 and "'how the setup forces it' is blank" in out, out)
code, out = agree(b, text=REVIEW.replace("| T1 and T2 carry Urgent and T3 only Later, so a build that untags every label or none fails |",
                                         "| <how the setup forces it> |"))
ok("a cell left as the template's <placeholder> is blank", code == 1 and "'how the setup forces it' is blank" in out, out)
# a review written before the column, already at round 3: "run one more round" asked for round 4, which the round
# cap refuses, so the review had no way out (LINE.md lesson 6)
b = fresh()
add_row(b, GOOD)
add_states(b)
for k in (1, 2):
    review_file(b, OLD_REVIEW.replace("round: 1", f"round: {k}"), f"labels-review-round-{k}.md")
code, out = cli("agree", b, "--feature", "feat.labels", "--review", review_file(b, OLD_REVIEW.replace("round: 1", "round: 3")))
ok("planted: an old review at round 3 is told to write round 3 again, not to run a round 4",
   code == 1 and "same round 3" in out and "keeps round: 3" in out and "one more round" not in out, out)
code, out = cli("agree", b, "--feature", "feat.labels", "--review", review_file(b, REVIEW.replace("round: 1", "round: 3")))
ok("round 3 written again with the column is agreed: the way out keeps the round cap", code == 0 and "agreed 1 rows" in out, out)
for card in ("proof-writer.md", "proof-reviewer.md"):
    text = open(os.path.join(os.path.dirname(HERE), "agents", card)).read()
    ok(f"the {card} card asks the setup to force the condition: a cap well past, a race by order, the caller's claim, "
       "the rule walked with the setup's values",
       all(w in text for w in ("cap", "both reads", "caller", "walk")), card)
template = open(os.path.join(os.path.dirname(HERE), "templates", "proof-review.md")).read()
ok("the review template has the column agree reads", f"| {fp.FORCES} |" in template)

# ---- 14. --slice never asks more than the whole feature, and never passes on nothing (#268)
# label.delete starts from 2 controls. Row A proves untag and presses Delete; row B proves another rule and presses
# Remove label. A slice that changes only untag once failed P29 for Remove label, while the whole feature passed.
b = fresh()
t2 = open(os.path.join(b, DELETE)).read()
t2 = t2.replace("started_from: [screen.label-admin.delete]",
                "started_from: [screen.label-admin.delete, screen.task-board.remove-label]")
t2 = t2.replace("## 3. Examples", "\n#### label.delete.r.keep-name · A removed label keeps its name in the task history\n"
                "**When** a label is removed from a task, **the system shall** keep its name in that task's history.\n\n"
                "```rule\nid: label.delete.r.keep-name\nears: event\nuses: [task.l.labels]\ncases: [link]\nstates: []\n"
                "status: today\ndecision: none\nquestions: []\nexamples: [label.delete.x.untag]\nproofs: []\nsources:\n"
                "  - app:server/labels.py \"db.delete(\"\n```\n\n## 3. Examples", 1)
open(os.path.join(b, DELETE), "w").write(t2)
CONTROL = '| screen.label-admin.delete | Delete | each label row | label.delete | actor.member | app:web/LabelAdmin.tsx "Delete" |'
edit(b, os.path.join("screens", "index.md"), CONTROL, CONTROL + "\n| screen.task-board.remove-label | Remove label | each task "
     'card\'s label menu | label.delete | actor.member | app:web/TaskBoard.tsx "Remove label" |')
add_row(b, GOOD)
add_row(b, GOOD.replace("proof.label-delete-untags", "proof.label-keep-name")
        .replace("label.delete.r.untag, label.delete~task.l.labels", "label.delete.r.keep-name")
        .replace("opens screen.label-admin and presses Delete on Urgent",
                 "opens screen.task-board and presses Remove label on T1's Urgent"))
add_states(b)
with open(os.path.join(b, "proofs.md"), "a") as fh:
    fh.write("".join(f"| screen.task-board | {s} | proof.label-keep-name |\n" for s in fp.STATES)
             + "| screen.task-board | long-content | n/a: each card shows one short name and no fixed-size box |\n")
slices = os.path.join(os.path.dirname(b), "work", "slices")
sdir = os.path.join(slices, "slice.label-delete")
os.makedirs(sdir)
open(os.path.join(sdir, "chg.md"), "w").write("```change\nid: chg.2026-11-12.label-delete\nadded: []\n"
                                              "changed: [label.delete.r.untag]\nremoved: []\n```\n")
code, out = cli("check", b, "--feature", "feat.labels")
ok("the whole feature passes: row B presses Remove label", code == 0, out)
code, out = cli("check", b, "--feature", "feat.labels", "--slice", sdir)
ok("planted: --slice counts a press in any row of the feature, so it passes where the whole feature passes",
   code == 0 and "P29 block 0" in out, out)
# an empty folder, or a slice of another feature, once checked nothing and passed; agree then agreed 0 rows and
# closed the feature's review
empty = os.path.join(slices, "slice.typo")
os.makedirs(empty)
code, out = cli("check", b, "--feature", "feat.labels", "--slice", empty)
ok("planted: --slice on a folder with no chg.md is refused", code == 2 and "no chg.md" in out, out)
code, out = cli("agree", b, "--feature", "feat.labels", "--slice", empty, "--review", review_file(b))
ok("agree --slice on a folder with no chg.md agrees nothing and keeps the review",
   code == 2 and "agreed" not in out and os.path.isfile(os.path.join(slices, "..", "proofs", "labels-review.md")), out)
other = os.path.join(slices, "slice.task-create")
os.makedirs(other)
open(os.path.join(other, "chg.md"), "w").write("```change\nid: chg.2026-11-12.task-create\nadded: []\n"
                                               "changed: [task.create.r.needs-project]\nremoved: []\n```\n")
code, out = cli("agree", b, "--feature", "feat.labels", "--slice", other, "--review", review_file(b))
ok("planted: a slice that touches no rule of the feature is refused", code == 2 and "touches no rule of feat.labels" in out, out)

# ---- 15. a thing rule on a thing no action touches has no home feature (#282)
# workspace.r.who-may: needs_row says yes, but no action names a feature, so no feature's proofs step lists it.
# The gate's stop once said "run the proofs step for the feature", which nobody could do.
b = fresh()
about = open(os.path.join(b, "part-1-work", "project", "00-about.md")).read()
os.makedirs(os.path.join(b, "part-1-work", "workspace"))
open(os.path.join(b, "part-1-work", "workspace", "00-about.md"), "w").write(
    about.replace("project", "workspace").replace("Project", "Workspace"))
B = parse(b)
RID = "workspace.r.who-may"
ok("the thing rule needs a row and has no home feature",
   fp.prove.needs_row(B, RID) and fp.levels.feature_of_block(B, RID) is None
   and not any(RID in fp.rules_needing_rows(B, f) for f in fp.levels.feature_pages(B)))
sdir = os.path.join(os.path.dirname(b), "work", "slices", "slice.ws")
os.makedirs(sdir)
open(os.path.join(sdir, "chg.md"), "w").write(f"```change\nid: chg.2026-11-12.ws\nadded: []\nchanged: [{RID}]\nremoved: []\n```\n")
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(HERE)), "plan-tasks", "scripts"))
import importlib.util  # noqa: E402
_spec = importlib.util.spec_from_file_location("plan_tasks_common", os.path.join(
    os.path.dirname(os.path.dirname(HERE)), "plan-tasks", "scripts", "common.py"))
plan_common = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(plan_common)
stops, _ = plan_common.proof_stops(B, fp.prove.slice_proofs(B, b, sdir))
ok("planted: the gate's stop says how to give the rule a home, not 'run the proofs step for the feature'",
   len(stops) == 1 and "feature: feat.<page>.scope.<row>" in stops[0] and "for the feature" not in stops[0], stops)
edit(b, os.path.join("part-1-work", "workspace", "00-about.md"), "id: workspace.r.who-may\n",
     "id: workspace.r.who-may\nfeature: feat.tasks.scope.tasks\n")
B = parse(b)
ok("with its own feature: key the rule has a home, and that feature lists it (P20)",
   RID in fp.missing_rules(B, {}, "feat.tasks"), fp.missing_rules(B, {}, "feat.tasks"))

# ---- 16. a text box typed fast keeps every key (P30, #326)
# todo.950609: a box whose effect reported to its parent on each key dropped 1 character in 50 ('juliet' saved as
# 'juiet'), and every test typed a short word or paused between keys
b = fresh()
got = firing(b, "feat.tasks").get("P30", [])
ok("planted: task.create writes a text field from a screen, and no row types fast there: P30 fires",
   any(i.startswith("task.create writes task.f.assignee-email, task.f.title from screen.task-board") for i in got), got)
ok("task.remind writes no text field from a screen (a timer starts it), so P30 never asks it",
   not any(i.startswith("task.remind") for i in got), got)
ok("label.delete writes no text field, so feat.labels has no P30 item", not firing(b).get("P30"), firing(b))
FAST = ('| proof.title-typed-fast | task.create.r.project-active | "project P1 is active; actor.member Ana is in it" | '
        '"actor.member Ana opens screen.task-board, presses Add task and {how}" | '
        '"screen: {read}; stored: the task row of T1 holds the title; fail if: {fail}" | screen, stored | draft | '
        'not run | none yet | n/a: written from the book |')
TYPED = "types a 64-character title without a pause"
SEEN = "after a reload, screen.task-board shows the card of T1 with all 64 characters of the title, in order"
for how, read, fail, settles, name in (
        (TYPED, SEEN, "a character is missing or out of order", True,
         "a row that types 64 characters without a pause and reads them after a reload settles P30"),
        ("types a 20-character title without a pause", SEEN, "a character is missing", False,
         "planted: 20 characters, under 60, do not settle P30"),
        ("types a 64-character title", SEEN, "a character is missing", False,
         "planted: typing with no 'without a pause' does not settle P30"),
        (TYPED, "screen.task-board shows the card of T1", "a character is missing", False,
         "planted: no read back after a reload does not settle P30"),
        (TYPED, "screen.task-board shows the card of T1", "after a reload the title is cut", False,
         "planted: a reload named only in fail if: does not settle P30"),
        (TYPED, "the board does not reload, and the card of T1 shows the title", "a character is missing", False,
         "planted: 'does not reload' is no read back after a reload, so P30 stays (#337)"),
        ("types 64 characters into the search box without a pause", SEEN, "a character is missing", False,
         "planted: 64 characters typed into the search box, not the title box, do not settle P30 (#337)"),
        ("types a 64-character title with no delay between keys",
         "after the page refreshes, screen.task-board shows all 64 characters of the title of T1", "a key is missing",
         True, "'with no delay between keys' and 'after the page refreshes' settle P30 (#337)"),
        ("types the 64-character title without a pause", SEEN, "a character is missing", True,
         "'types the 64-character title' settles P30: any word may come before the count (#337)"),
        ("types 64 characters into task.f.title without a pause", SEEN, "a character is missing", True,
         "a row that names the field by its id settles P30"),
        (TYPED, "after a reload, screen.task-board shows the card of T1", "a character is missing", False,
         "planted: a reload part that never names the title reads no saved title, so P30 stays (#337)")):
    b = fresh()
    add_row(b, FAST.format(how=how, read=read, fail=fail))
    got = [i for i in firing(b, "feat.tasks").get("P30", []) if i.startswith("task.create")]
    ok(name, (not got) == settles, got)

# every type cell that holds typed words is a text field, not only the exact cell "text" (#337)
for kind in ("long text", "string", "text (markdown)"):
    b = fresh()
    edit(b, os.path.join("part-1-work", "task", "00-about.md"), "| task.f.title | title | `title` | text |",
         f"| task.f.title | title | `title` | {kind} |")
    got = firing(b, "feat.tasks").get("P30", [])
    ok(f"planted: a title of type '{kind}' is a text field, and P30 fires on it",
       any(i.startswith("task.create writes") and "task.f.title" in i for i in got), got)
b = fresh()
for cell in ("| task.f.title | title | `title` | text |",
             "| task.f.assignee-email | assignee email | `assignee_email` | text |"):
    edit(b, os.path.join("part-1-work", "task", "00-about.md"), cell, cell.replace("| text |", "| number |"))
got = firing(b, "feat.tasks").get("P30", [])
ok("an action that writes no text-like field (like a game's score, a number) gets no P30 item",
   not any(i.startswith("task.create") for i in got), got)
# another kind of app: a chat app's message box, a field of type 'long text' named 'message'
CHAT = {"screen.chat-room"}
ok("chat app: a row that types a 300-character message without a pause and reads it after a reload settles P30",
   fp.types_fast("actor.member Ana opens screen.chat-room and types a 300-character message without a pause",
                 "screen: after a reload, screen.chat-room shows the whole message, all 300 characters; "
                 "fail if: a character is missing", CHAT, "message.f.body", "message"))
ok("planted: chat app: typing into the room's search box does not settle the message box",
   not fp.types_fast("actor.member Ana opens screen.chat-room and types 300 characters into the search box "
                     "without a pause", "screen: after a reload, screen.chat-room shows the message",
                     CHAT, "message.f.body", "message"))

# P30 asks only for a field a person types free words into, from a control a person uses. A text field that holds
# a time of day, a time zone, a day of the month or a value the system writes, and an action that only a screen's
# load or timer starts, have nothing a person can type 60 characters into, so no honest row could settle them.
TASK_ABOUT = os.path.join("part-1-work", "task", "00-about.md")
TASK_CREATE = os.path.join("part-1-work", "task", "create.md")
TITLE_ROW = ("| task.f.title | title | `title` | text | yes | no | n/a: not an id | what the work is | "
             "app:server/tasks.py \"title\" |")
WRITES = ("writes_fields: [task.f.title, task.f.project, task.f.assignee-email, task.f.due-at, task.f.labels, "
          "task.f.reminder-state]")


def only_writes(book, fid, meaning):
    """task.create writes one new text field (and the task's project, an id), and nothing else a person types."""
    short = fid.split(".")[-1]
    edit(book, TASK_ABOUT, TITLE_ROW, TITLE_ROW + f"\n| {fid} | {short} | `{short}` | text | no | no | "
                                                  f"n/a: not an id | {meaning} | app:server/tasks.py \"{short}\" |")
    edit(book, TASK_CREATE, WRITES, f"writes_fields: [task.f.project, {fid}]")


def p30_items(book):
    return [i for i in firing(book, "feat.tasks").get("P30", []) if i.startswith("task.create")]


for fid, meaning, name in (
        ("task.f.remind-time", "the hour and minute the reminder goes, `HH:MM` on a 24-hour clock",
         "a time of day (HH:MM)"),
        ("task.f.remind-zone", "the time zone the reminder time is read in, for example Europe/Paris", "a time zone"),
        ("task.f.repeat-day", "the day of the month a monthly task comes back, 1 to 28, or last", "a day of the month"),
        ("task.f.last-result", "what the last run of the reminder did: sent, skipped, or failed with a reason",
         "a value the system writes")):
    b = fresh()
    only_writes(b, fid, meaning)
    got = p30_items(b)
    ok(f"task.create writes only {name} from a screen: nobody types 60 characters there, so P30 does not fire",
       not got, got)

b = fresh()
only_writes(b, "task.f.note", "a note a person writes after the last run of the reminder")
got = p30_items(b)
ok("planted: a note a person writes still fires P30, even when its meaning names a run",
   any("task.f.note" in i for i in got), got)

# a field people type into elsewhere, which this action fills by itself: its meaning names this action's rule in a
# clause that says the system writes it, so nobody types there and P30 does not ask this action
for meaning, fires, name in (
        ("the task's short name; a person may type any name over it (task.rename.r.sets-the-name); and adding a task "
         "fills it from the project's next number (task.create.r.project-active)", False,
         "task.create only fills a field people type elsewhere (its clause names no person): P30 does not fire"),
        ("the task's short name; a person types it in the Add task form (task.create.r.project-active)", True,
         "planted: the clause naming task.create says a person types it: P30 still fires"),
        ("the task's short name; a person may type any name over it (task.rename.r.sets-the-name)", True,
         "planted: no clause names task.create, so P30 still asks it"),
        ("the task's short name; adding a task fills it from a number (task.create.r.project-active); "
         "and a person may type over it when adding (task.create.r.project-active)", True,
         "planted: one clause naming task.create says a person types it: P30 still fires")):
    b = fresh()
    only_writes(b, "task.f.short", meaning)
    got = p30_items(b)
    ok(name, any("task.f.short" in i for i in got) == fires, got)

ADD_TASK = "| screen.task-board.add-task | Add task | top of the board | task.create |"
for words in ("On load: board sync", "Timer: board sync"):
    b = fresh()
    edit(b, os.path.join("screens", "index.md"), ADD_TASK, ADD_TASK.replace("| Add task |", f"| {words} |"))
    got = p30_items(b)
    ok(f"task.create started only by '{words}': no person types there, so P30 does not fire", not got, got)

b = fresh()
only_writes(b, "task.f.name", "the name a person gives the task, 1 to 80 characters")
got = p30_items(b)
ok("planted: task.create writes a free-text name from the Add task form, with no typing row: P30 fires",
   any(i.startswith("task.create writes task.f.name from screen.task-board") for i in got), got)

# ---- 17. write-prd's new case kinds link a rule to where it is seen (K104 for #234, K105 for #248)
# A rule a screen's where-items-show row names is seen on that screen; a rule an outside-must-not-hold row names hands
# a value outside. P27 reads both from the case rows, never from the rule's words.
# P27 already read a screen case row of any kind before K104 (#337), so the new part is K104 itself: a screen with
# no where-items-show row is a gap in the book, so the rule that says where things show gets its link
b = fresh()
edit(b, os.path.join("screens", "index.md"),
     "| screen.label-admin.k.where-items-show | where-items-show | n/a: the page shows one kind of item, labels, in one list |\n",
     "")
code_k, lines_k = book_check(b)
ok("planted: a screen with no where-items-show row fails write-prd's K104, so the book links where a rule shows",
   code_k == 1 and any(ln.lstrip().startswith("K104") for ln in lines_k), lines_k)
b = fresh()
no_screen_text_row(b)
add_row(b, STORED_ONLY)
add_states(b)
edit(b, os.path.join("screens", "index.md"),
     "| screen.label-admin.k.where-items-show | where-items-show | n/a: the page shows one kind of item, labels, in one list |",
     "| screen.label-admin.k.where-items-show | where-items-show | label.delete.r.untag |")
ok("planted: a rule a where-items-show row names, proved by stored data only, fires P27 for that screen (#234)",
   any(i.startswith("label.delete.r.untag: it is seen on screen.label-admin (screen case row "
                    "screen.label-admin.k.where-items-show names it)") for i in p27(b)), p27(b))
b = fresh()
edit(b, os.path.join("part-1-work", "task", "remind.md"), "| task.remind.k.outside | outside | task.remind.x.sent-once |",
     "| task.remind.k.outside | outside | n/a: planted, so only the new row links the rule |")
edit(b, os.path.join("part-1-work", "task", "remind.md"), "cases: [time, outside]", "cases: [time]")
ok("with no outside link, the reminder rule is not asked a reader's row", not p27(b, "feat.tasks"), p27(b, "feat.tasks"))
edit(b, os.path.join("part-1-work", "task", "remind.md"),
     "| task.remind.k.outside-must-not-hold | outside-must-not-hold | n/a: the email holds only the task's title and due "
     "date, both typed by a member, and no link or host |",
     "| task.remind.k.outside-must-not-hold | outside-must-not-hold | task.remind.r.send-once |")
got = p27(b, "feat.tasks")
ok("planted: a rule an outside-must-not-hold row names needs a row that reads the output as its reader gets it (#248)",
   any(i.startswith("task.remind.r.send-once: it hands a value to someone outside the app (case row "
                    "task.remind.k.outside-must-not-hold names it)") for i in got), got)

print("all feature_proofs tests passed" if not fails else f"{len(fails)} failed: {fails}")
sys.exit(1 if fails else 0)
