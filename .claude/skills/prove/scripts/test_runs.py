"""Test the one slice reader (common.slice_proofs), the one done rule (common.done) and record_runs.py on the
Taskboard sample book, with planted faults.

Run:  python3 test_runs.py
1. A slice's rows are the agreed book rows whose proves names an id the slice touches; a draft row is listed,
   not counted (fix from the 4a review: drafts were required old proofs).
2. done needs a pass with evidence that exists; a pass with a missing file, a fail, or not run is not done.
3. record_runs.py writes last run from proof-results.md, else from evidence.md and results.json, keeps the test
   case id unless the run names a new one (fix from the 4a review), and leaves a not-run row alone.
Exit code 1 if any test fails.
"""
import os
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, HERE)
from common import agreed_hash, done, parse, read_book_rows, run_of, set_cells, slice_proofs  # noqa: E402

WP = os.path.join(os.path.dirname(os.path.dirname(HERE)), "write-prd", "book", "scripts")
ROW = ('| {pid} | label.delete.r.untag, label.delete~task.l.labels | "tasks T1 and T2 carry Urgent" | '
       '"actor.member Ben opens screen.label-admin and presses Delete on Urgent" | '
       '"screen: the task board shows T1 and T2 with no Urgent tag; stored: 0 task rows name Urgent; fail if: T3 loses Later" | '
       'screen, stored | {status} | {last} | {case} | n/a: written from the book |')
fails = []


def ok(name, cond, detail=""):
    print(f"{'ok  ' if cond else 'FAIL'} {name}{(': ' + str(detail)[:140]) if detail and not cond else ''}")
    if not cond:
        fails.append(name)


def write(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w") as fh:
        fh.write(text)


def fresh(rows):
    root = tempfile.mkdtemp(prefix="prove-runs-test-")
    shutil.copytree(os.path.join(WP, "fixtures", "sample-book"), os.path.join(root, "book"))
    page = os.path.join(root, "book", "proofs.md")
    t = open(page).read()
    head, sep, tail = t.partition("\n## Screen states")
    write(page, head.rstrip("\n") + "\n" + "\n".join(rows) + "\n" + sep + tail)
    sdir = os.path.join(root, "work", "slices", "slice.label-delete")
    write(os.path.join(sdir, "chg.md"), "---\nslice: slice.label-delete\n---\n```change\nid: chg.2026-11-03.label-delete\n"
          "added: []\nchanged: [label.delete.r.untag]\nremoved: []\ndecisions: []\n```\n")
    return root, os.path.join(root, "book"), sdir


def run(root, book, sdir, *extra):
    p = subprocess.run([sys.executable, os.path.join(HERE, "record_runs.py"), book, sdir, "--root", root,
                        "--date", "2026-11-03", *extra], capture_output=True, text=True)
    return p.returncode, p.stdout + p.stderr


# ---- 1. slice_proofs
root, book, sdir = fresh([ROW.format(pid="proof.untag", status="agreed", last="not run", case="none yet"),
                          ROW.format(pid="proof.untag-draft", status="draft", last="not run", case="none yet")])
S = slice_proofs(parse(book), book, sdir)
ok("an agreed row whose proves names the slice's rule is the slice's proof", list(S["proofs"]) == ["proof.untag"], S)
ok("planted: a draft row of the slice is listed, not counted (4a review: drafts became old proofs)",
   S["draft"] == ["proof.untag-draft"])
ok("another feature's row is not the slice's", "proof.remind-once" not in S["proofs"] and "proof.remind-once" not in S["draft"])
ok("the slice's rule is covered, so no_proof is empty", S["no_proof"] == {}, S["no_proof"])
root2, book2, sdir2 = fresh([])
S2 = slice_proofs(parse(book2), book2, sdir2)
ok("planted: a slice whose rule has no agreed row lists it under no_proof", list(S2["no_proof"]) == ["label.delete.r.untag"])
# #211: a rule the book marks removed is kept only for its history; a slice that reaches it asks no row of it
page = os.path.join(book2, "part-2-labels", "label", "delete.md")
t = open(page).read()
write(page, t.replace("## 3. Examples", "#### label.delete.r.warn-first · Deleting a label asks first\n**When** a member "
                      "deletes a label, **the system shall** ask first.\n\n```rule\nid: label.delete.r.warn-first\n"
                      "ears: event\nuses: []\ncases: []\nstates: []\nstatus: removed\ndecision: none\nquestions: []\n"
                      "examples: []\nproofs: []\nsources: []\n```\n\n## 3. Examples", 1))
write(os.path.join(sdir2, "cases.md"), "## 3. Ripple rows\n| id | row kind | other end | book says | answer | reason | "
      "question | door | source |\n|---|---|---|---|---|---|---|---|---|\n| label.delete~task.l.labels | end-of-life | "
      "task.l.labels | clear | clear | the label leaves every task; it no longer asks first, see "
      "label.delete.r.warn-first | none | two-way | see label.delete~task.l.labels |\n")
S2 = slice_proofs(parse(book2), book2, sdir2)
ok("planted: a rule the book marks removed is in no_proof of no slice that reaches it (#211)",
   "label.delete.r.warn-first" not in S2["no_proof"] and "label.delete.r.untag" in S2["no_proof"], S2["no_proof"])
# a dev-loop short-path slice whose gap names the action, not a rule
root3, book3, sdir3 = fresh([ROW.format(pid="proof.untag", status="agreed", last="not run", case="none yet")])
write(os.path.join(sdir3, "chg.md"), "```change\nid: chg.2026-11-03.label-delete\nadded: []\nchanged: [label.delete]\n"
      "removed: []\ndecisions: []\n```\n")
S3 = slice_proofs(parse(book3), book3, sdir3)
ok("planted: a slice whose chg.md names an action has the rows of that action's rules",
   list(S3["proofs"]) == ["proof.untag"] and S3["no_proof"] == {}, S3)
# a row write-back added after prove ran: not in write-back-start.json, not run yet; it runs in the next slice
root4, book4, sdir4 = fresh([ROW.format(pid="proof.untag", status="agreed", last="pass 2026-11-03 x.md", case="none yet"),
                             ROW.format(pid="proof.untag-late", status="agreed", last="not run", case="none yet"),
                             ROW.format(pid="proof.untag-late-draft", status="draft", last="not run", case="none yet")])
write(os.path.join(sdir4, "write-back-start.json"), '{"proofs": ["proof.untag"]}')
S4 = slice_proofs(parse(book4), book4, sdir4)
ok("planted: rows write-back added after prove (agreed or draft) are out of the slice's rows and listed apart",
   list(S4["proofs"]) == ["proof.untag"] and S4["draft"] == []
   and sorted(S4["added_after_prove"]) == ["proof.untag-late", "proof.untag-late-draft"], S4)
write(os.path.join(sdir4, "write-back-start.json"), '{"proofs": ["proof.untag", "proof.untag-late", "proof.untag-late-draft"]}')
S4 = slice_proofs(parse(book4), book4, sdir4)
ok("a row that was in write-back-start.json still counts, not run or not",
   sorted(S4["proofs"]) == ["proof.untag", "proof.untag-late"] and S4["added_after_prove"] == {}, S4)
# a decision (S3) changes the rule's sentence in chg.md section 3; the book changes only at S9
root5, book5, sdir5 = fresh([ROW.format(pid="proof.untag", status="agreed", last="pass 2026-11-03 x.md", case="none yet")])
NEW = "Deleting a label is refused while any task carries it."
with open(os.path.join(sdir5, "chg.md"), "a") as fh:
    fh.write(f"\n## 3. New and changed rows in full\n\n#### label.delete.r.untag · Refuse while in use\n{NEW}\n")
B5 = parse(book5)
S5 = slice_proofs(B5, book5, sdir5)
ok("planted: a row agreed for the rule's old sentence is stale for the slice whose decision changed it",
   S5["proofs"] == {} and S5["draft"] == ["proof.untag"] and "old sentence" in S5["stale"]["proof.untag"], S5)
row = read_book_rows(os.path.join(book5, "proofs.md"))["proof.untag"]
set_cells(os.path.join(book5, "proofs.md"), {"proof.untag": {
    "source": f"n/a: written from the book; agreed hash {agreed_hash(B5, row, {'label.delete.r.untag': NEW})}"}})
ok("the row agreed again for the new sentence (agree --slice) is the slice's again",
   list(slice_proofs(B5, book5, sdir5)["proofs"]) == ["proof.untag"])
ok("a row of the same rule with the old sentence's hash is not stale for a slice that changes nothing",
   slice_proofs(parse(book), book, sdir)["stale"] == {})

# ---- 2. done
ok("run_of reads pass, date and evidence", run_of("pass 2026-11-03 work/x/evidence.md") == ("pass", "2026-11-03", "work/x/evidence.md"))
ok("run_of reads not run and junk as not run", run_of("not run")[0] == "not run" and run_of("passed yesterday")[0] == "not run")
write(os.path.join(root, "work", "e.md"), "x")
good = {"p": {"last run": "pass 2026-11-03 work/e.md"}}
ok("a pass with evidence that exists is done", done(good, root, "2026-11-03") == (True, {}))
ok("a pass with a link is done", done({"p": {"last run": "pass 2026-11-03 https://atlas/x"}}, root, "2026-11-03")[0])
for name, cell in (("a missing evidence file", "pass 2026-11-03 work/gone.md"), ("a fail", "fail 2026-11-03 work/e.md"),
                   ("not run", "not run")):
    d, why = done({"p": {"last run": cell}}, root, "2026-11-03")
    ok(f"planted: {name} is not done", not d and "p" in why, why)
d, why = done(good, root, "2026-11-04")
ok("planted: a pass from before the slice's release is not done (an older slice's pass)", not d and "before" in why["p"], why)
ok("planted: with no day to count from, no pass counts", not done(good, root, "")[0])

# ---- 2b. the day a pass counts from: release.md, else the change id's date
ok("counts_from is the change id's date when there is no release.md", S["counts_from"] == "2026-11-03", S["counts_from"])
write(os.path.join(sdir, "release.md"), "---\nslice: slice.label-delete\nreleased_at: 2026-12-01T10:00:00Z\n---\n")
ok("counts_from is the release day when release.md has released_at",
   slice_proofs(parse(book), book, sdir)["counts_from"] == "2026-12-01")

# ---- 3. record_runs.py from proof-results.md
root, book, sdir = fresh([ROW.format(pid="proof.untag", status="agreed", last="not run", case="TS-77")])
write(os.path.join(sdir, "proof-results.md"), "---\nround: 2\n---\n## 2. Results\n\n| proof | round | result | evidence | kind | rule | bug |\n"
      "|---|---|---|---|---|---|---|\n| proof.untag | 1 | fail | evidence/r1-untag.md | new | label.delete.r.untag | bug: bug.x |\n"
      "| proof.untag | 2 | pass | evidence/r2-untag.md | new | label.delete.r.untag | none |\n")
write(os.path.join(sdir, "evidence", "r2-untag.md"), "```evidence\nid: ev.1\nkind: screen\n```\n")
code, out = run(root, book, sdir, "--check")
r = read_book_rows(os.path.join(book, "proofs.md"))["proof.untag"]
ok("last run takes the highest round's result, the date and the evidence path from the repo root",
   r["last run"] == "pass 2026-11-03 work/slices/slice.label-delete/evidence/r2-untag.md", r["last run"])
ok("planted: the test case id is kept when the run names none (4a review: a re-lock wiped it)", r["test case"] == "TS-77", r)
ok("the slice is done and --check exits 0", code == 0 and "done: every row" in out, out)
write(os.path.join(sdir, "evidence", "r2-untag.md"), "```evidence\nid: ev.1\nkind: screen\ntest_case: TS-78\n```\n")
run(root, book, sdir)
ok("a run that names a new test case writes it", read_book_rows(os.path.join(book, "proofs.md"))["proof.untag"]["test case"] == "TS-78")
os.remove(os.path.join(sdir, "evidence", "r2-untag.md"))
code, out = run(root, book, sdir, "--check")
ok("planted: a pass whose evidence file is gone is not done, and --check exits 1", code == 1 and "no evidence at" in out, out)

# ---- 3a. an evidence cell with one file per oracle, run from a folder reached through a link
root, book, sdir = fresh([ROW.format(pid="proof.untag", status="agreed", last="not run", case="none yet")])
write(os.path.join(sdir, "proof-results.md"), "## 2. Results\n\n| proof | round | result | evidence | kind | rule | bug |\n"
      "|---|---|---|---|---|---|---|\n| proof.untag | 1 | pass | evidence/r1-untag.md, evidence/r1-untag-stored.md | new | "
      "label.delete.r.untag | none |\n")
write(os.path.join(sdir, "evidence", "r1-untag.md"), "```evidence\nid: ev.1\nkind: screen\n```\n")
write(os.path.join(sdir, "evidence", "r1-untag-stored.md"), "```evidence\nid: ev.2\nkind: stored\ntest_case: TS-5\n```\n")
link = tempfile.mkdtemp(prefix="prove-runs-link-") + "/repo"
os.symlink(root, link)
code, out = run(link, os.path.join(link, "book"), os.path.join(root, "work", "slices", "slice.label-delete"), "--check")
cell = read_book_rows(os.path.join(book, "proofs.md"))["proof.untag"]
ok("planted: both evidence files of a pass are kept, from the repo root with no '../' (the link and the real folder are one)",
   cell["last run"] == "pass 2026-11-03 work/slices/slice.label-delete/evidence/r1-untag.md, "
                       "work/slices/slice.label-delete/evidence/r1-untag-stored.md" and cell["test case"] == "TS-5"
   and code == 0, (cell["last run"], out))
os.remove(os.path.join(sdir, "evidence", "r1-untag-stored.md"))
ok("planted: a pass whose second evidence file is gone is not done", run(root, book, sdir, "--check")[0] == 1)

# ---- 3c. a row the page reads but set_cells cannot write (a person's extra cell) is never reported as done
root, book, sdir = fresh([ROW.format(pid="proof.untag", status="agreed", last="not run", case="none yet") + " note |"])
write(os.path.join(sdir, "proof-results.md"), "## 2. Results\n\n| proof | round | result | evidence | kind | rule | bug |\n"
      "|---|---|---|---|---|---|---|\n| proof.untag | 1 | pass | evidence/r1-untag.md | new | label.delete.r.untag | none |\n")
write(os.path.join(sdir, "evidence", "r1-untag.md"), "```evidence\nid: ev.1\nkind: screen\n```\n")
code, out = run(root, book, sdir)
ok("planted: an 11-cell row that was not written makes record_runs exit 1 and name it, not say done",
   code == 1 and "not written" in out and "proof.untag" in out and "done: every row" not in out, out)

# ---- 3b. from evidence.md and results.json (dev-loop)
root, book, sdir = fresh([ROW.format(pid="proof.untag", status="agreed", last="not run", case="none yet"),
                          ROW.format(pid="proof.untag-api", status="agreed", last="not run", case="none yet")])
write(os.path.join(sdir, "evidence.md"), "# Evidence\n\n| row | address | expected | seen | result | attachment |\n|---|---|---|---|---|---|\n"
      "| proof.untag | /labels | no Urgent tag | T1 and T2 show no Urgent tag | pass | https://atlas/f/1 |\n")
write(os.path.join(root, "results.json"), '{"results": [{"id": "t1", "rule": "label.delete.r.untag", "status": "pass"}]}')
code, out = run(root, book, sdir, "--results", os.path.join(root, "results.json"), "--check")
rows = read_book_rows(os.path.join(book, "proofs.md"))
ok("a screen row of evidence.md gives its proof a pass with evidence.md as the evidence",
   rows["proof.untag"]["last run"] == "pass 2026-11-03 work/slices/slice.label-delete/evidence.md", rows["proof.untag"])
ok("a row with no screen line gets its result from the test rows of its rules",
   rows["proof.untag-api"]["last run"].startswith("pass 2026-11-03"), rows["proof.untag-api"])
ok("the slice is done", code == 0, out)
write(os.path.join(root, "results.json"), '{"results": [{"id": "t1", "rule": "label.delete.r.untag", "status": "fail", "why": "x"}]}')
write(os.path.join(sdir, "evidence.md"), "# Evidence\n\n| row | address | expected | seen | result | attachment |\n|---|---|---|---|---|---|\n"
      "| proof.untag | /labels | no Urgent tag | Urgent still shows | fail | https://atlas/f/2 |\n")
code, out = run(root, book, sdir, "--results", os.path.join(root, "results.json"), "--check")
rows = read_book_rows(os.path.join(book, "proofs.md"))
ok("planted: a failed screen line and a failed test row make both rows fail, and the slice is not done",
   rows["proof.untag"]["last run"].startswith("fail") and rows["proof.untag-api"]["last run"].startswith("fail") and code == 1, out)
root, book, sdir = fresh([ROW.format(pid="proof.untag", status="agreed", last="pass 2026-10-01 old.md", case="none yet")])
code, out = run(root, book, sdir, "--check")
ok("planted: a slice with no run file leaves last run as it is, and is not done here (old evidence is gone)",
   read_book_rows(os.path.join(book, "proofs.md"))["proof.untag"]["last run"] == "pass 2026-10-01 old.md" and code == 1, out)

# #281: a named results file that is not there is a run that did not happen, never a run that found nothing
root, book, sdir = fresh([ROW.format(pid="proof.untag", status="agreed", last="not run", case="none yet")])
code, out = run(root, book, sdir, "--results", os.path.join(root, "no-such-results.json"))
ok("planted: --results naming a missing file stops record_runs.py and writes nothing",
   code == 2 and "is not a file" in out and read_book_rows(os.path.join(book, "proofs.md"))["proof.untag"]["last run"]
   == "not run", out)

print("all record_runs tests passed" if not fails else f"{len(fails)} failed: {fails}")
sys.exit(1 if fails else 0)
