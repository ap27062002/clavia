"""Test feature_proofs.py on the Taskboard sample book, with planted faults.

Run:  python3 test_feature_proofs.py
1. `list` prints the rule, its example and the journey step the writer writes from.
2. A good row for the labels feature passes P20 to P23, and the book's own check finds no new fault.
3. Each planted fault makes the named check fire, and `agree` refuses while one fires.
4. `agree` turns draft rows into agreed, and a second run changes nothing.
5. features_to_write names only features with a rule that has no row.
6. A target the feature page names needs a row (P26); a row may prove a target alone, and its hash holds the
   target's number.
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
sys.path.insert(0, HERE)
import feature_proofs as fp  # noqa: E402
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
          "| screen.label-admin | deleted-item | proof.label-delete-untags |\n")
REVIEW = ("---\nid: proof-review.labels.round-1\nkind: proof-review\nslice: feat.labels\nreviewed_by: rev-1\nround: 1\n"
          "status: done\n---\n\n# Proof review: feat.labels, round 1\n\n## 3. Findings\n\n"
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


def review_file(book, text=REVIEW):
    p = os.path.join(book, "labels-review.md")
    with open(p, "w") as fh:
        fh.write(text)
    return p


def agree(book, review=True, text=REVIEW):
    args = ["agree", book, "--feature", "feat.labels"]
    if review:
        args += ["--review", review_file(book, text)]
    return cli(*args)


def cli(*args):
    p = subprocess.run([sys.executable, os.path.join(HERE, "feature_proofs.py"), *args], capture_output=True, text=True)
    return p.returncode, p.stdout + p.stderr


def book_check(book):
    subprocess.run([sys.executable, os.path.join(WP, "build.py"), book], capture_output=True, text=True)
    p = subprocess.run([sys.executable, os.path.join(WP, "check.py"), book], capture_output=True, text=True)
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

# ---- 2. a good row
ok("planted: with no row, P20 names the rule", firing(book) == {"P20": ["label.delete.r.untag"]}, firing(book))
code0, before = book_check(book)
add_row(book, GOOD)
ok("planted: a screen with no states rows fires P25", list(firing(book)) == ["P25"] and len(firing(book)["P25"]) == 4, firing(book))
add_states(book)
ok("a row from the book, with its screen's states rows, passes every feature check", firing(book) == {}, firing(book))
code1, after = book_check(book)
ok("write-prd's check.py finds no new fault in the book with the feature row", code1 == code0 and after == before,
   sorted(set(after) - set(before)))
code, out = cli("check", book, "--feature", "feat.labels")
ok("check exits 0 and prints P20 to P26 at 0", code == 0 and out.count(" block 0") == 7, out)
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
    fh.write(f"## 3. New and changed rows in full\n\n#### label.delete.r.untag · Keep on closed tasks\n{NEW}\n")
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

# ---- 7. other skills name only checks write-proofs still has (P17, P18 and the S4 step are gone)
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

print("all feature_proofs tests passed" if not fails else f"{len(fails)} failed: {fails}")
sys.exit(1 if fails else 0)
