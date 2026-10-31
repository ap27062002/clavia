"""Test check.py and lock.py on a small fixture, with planted faults.

Run:  python3 test_check.py
The fixture is a made-up courses app: fixtures/book/ and fixtures/book-work/slices/slice.lesson-delete-safe/.
1. The clean fixture locks and passes every check.
2. Each planted fault makes the named check fail (exit 1).
3. write-back can change a locked proof with a reason; anyone else is refused; prove's lock check agrees.
4. The book proofs page that lock.py writes passes write-prd's own book check.
Exit code 1 if any test fails.
"""
import io
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
from contextlib import redirect_stdout

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, HERE)
import check  # noqa: E402
import lock  # noqa: E402

SLICE = os.path.join("book-work", "slices", "slice.lesson-delete-safe")
fails = []


def fresh():
    d = tempfile.mkdtemp(prefix="write-proofs-test-")
    shutil.copytree(os.path.join(HERE, "fixtures"), os.path.join(d, "f"))
    root = os.path.join(d, "f")
    return root, os.path.join(root, SLICE), os.path.join(root, "book")


def run_lock(slice_dir, book, *extra):
    p = subprocess.run([sys.executable, os.path.join(HERE, "lock.py"), slice_dir, "--book", book, *extra],
                       capture_output=True, text=True)
    return p.returncode, p.stdout + p.stderr


def failing(slice_dir, book, before=None, lock_base=None):
    res = check.run(slice_dir, book, before=before, lock_base=lock_base)
    return {k: r["items"] for k, r in res.items() if r["blocking"] and r["items"]}


def edit(path, old, new, count=1):
    t = open(path).read()
    if old not in t:
        raise AssertionError(f"plant: '{old}' not in {path}")
    open(path, "w").write(t.replace(old, new, count))


def expect(name, got, want):
    if want in got:
        print(f"ok    {name}: {want} fires ({got[want][0][:80]})")
    else:
        fails.append(name)
        print(f"FAIL  {name}: {want} did not fire; failing checks: {sorted(got)}")


def locked_fixture():
    root, s, b = fresh()
    code, out = run_lock(s, b, "--by", "proof-writer-1")
    if code:
        raise AssertionError("clean fixture did not lock:\n" + out)
    return root, s, b


# ---------------------------------------------------------------- 1. clean
root, s, b = locked_fixture()
got = failing(s, b)
if got:
    fails.append("clean")
    print(f"FAIL  clean fixture: {got}")
else:
    print("ok    clean fixture locks and passes every blocking check")

# ---------------------------------------------------------------- 2. planted faults, before the lock
PF = "proofs.md"


def move_waiting_to_proofs(s):
    """Put the waiting proof in '1. Proofs', as if it were locked while its question is still open."""
    f = os.path.join(s, PF)
    lines = open(f).read().splitlines()
    w = next(i for i, ln in enumerate(lines) if ln.startswith("| proof.lesson-delete-while-learning |"))
    row = lines.pop(w)
    row = "|".join(row.split("|")[:-2]) + "|"          # drop the 'waits on' cell
    last = next(i for i, ln in enumerate(lines) if ln.startswith("| proof.lesson-delete-unused-goes |"))
    lines.insert(last + 1, row)
    open(f, "w").write("\n".join(lines) + "\n")


def book_of(s):
    return os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(s))), "book")


def second_json_path(s):
    """The quiz link also sits in unlock.lesson_ids[]; the only hidden-link proof names rules[].lesson_id."""
    edit(os.path.join(book_of(s), "part-1-courses", "quiz", "00-about.md"),
         "| `rules[].lesson_id` |", "| `rules[].lesson_id`, `unlock.lesson_ids[]` |")


HP_LINE = ("| hp.quiz-rule-hidden | the quiz names the lesson inside a JSON list | no used-by row exists | book.1 | "
           "quiz.l.lesson | proof: the delete is refused for a lesson named only inside rules[] | kept |")
HP_MORE = ("\n| hp.move-keeps-quiz | a lesson move must keep the quiz rule pointing at it | the rule holds the id | book.1 | "
           "quiz.l.lesson | out of slice: slice.lesson-move; proof: a moved lesson keeps its quiz rule | kept |")
WAIT_GOOD = ('screen: under "they finish it", Dee finishes L8 and then sees the next lesson; under "they are sent to '
             'the next lesson at once", Dee is on the next lesson; fail if: Dee sees an error page')

plants = [
    # e2e2.18: a hard part whose becomes holds "proof:" after other words was never counted
    ("a kept hard part that becomes 'out of slice: x; proof: y' has no proof", "P03",
     lambda s: edit(os.path.join(s, "hard-parts.md"), HP_LINE, HP_LINE + HP_MORE)),
    # e2e2.19: a waiting proof whose expected is the same under every option waits for nothing
    ("a waiting proof whose expected names no option", "P12",
     lambda s: edit(os.path.join(s, PF), WAIT_GOOD, "screen: to be written when the question is answered; "
                    "fail if: Dee sees an error page")),
    # e2e2.19: a row with no open question proven only by a waiting proof
    ("a row with no open question is proven only by a waiting proof", "P12",
     lambda s: edit(os.path.join(s, PF), "| lesson.delete.k.same-time | none | other-case, part-way |",
                    "| lesson.delete.k.same-time, lesson.delete~enrolment.s.mid-course | none | other-case, part-way |")
     or edit(os.path.join(s, PF), "| lesson.delete~enrolment.s.mid-course | none | part-way |", "| none | none | part-way |")),
    ("a touched row has no proof", "P03",
     lambda s: edit(os.path.join(s, PF), "| lesson.delete~enrolment.s.mid-course | none | part-way |",
                    "| none | none | part-way |")),
    ("a proof has no expected result you can see", "P06",
     lambda s: edit(os.path.join(s, PF), 'screen: back on the lesson list, it no longer shows "Spare"; stored: the lesson table has 0 rows '
                    'with id L7; fail if:', "api: the lesson is handled correctly; fail if:")),
    ("a part-way proof seeds nobody in the state", "P09",
     lambda s: edit(os.path.join(s, PF), "| part-way | enrolment.s.mid-course | none | actor.admin | no |",
                    "| part-way | none | none | actor.admin | no |")),
    ("a history proof does not say what the screen shows", "P10",
     lambda s: edit(os.path.join(s, PF), "screen: Ana's progress page still shows the line \"Finished Decimals, 5 Jan 2026\"; ", "")),
    ("a hidden JSON link proof names the wrong path", "P11",
     lambda s: edit(os.path.join(s, PF), "| rules[].lesson_id |", "| lesson_id |")),
    ("a proof of a settled row does not name its decision", "P05",
     lambda s: edit(os.path.join(s, PF), "| dec.2026-01-10.lesson-delete-blocks-quiz |", "| none |")),
    ("a proof of an open one-way question is not waiting", "P12", move_waiting_to_proofs),
    ("the proof writer is named as a builder", "P16",
     lambda s: open(os.path.join(s, "nebula-brief.md"), "w").write("## automation-agent\nBuilt by proof-writer-1.\n")),
    ("an actor the book does not have", "P08",
     lambda s: edit(os.path.join(s, PF), "| rule, read-back | none | none | actor.admin |", "| rule, read-back | none | none | actor.teacher |")),
    ("a proof of an old rule says kind new", "P02",
     lambda s: edit(os.path.join(s, PF), "| progress-event.r.keeps-title | ripple |", "| progress-event.r.keeps-title | new |")),
    # run.md (second run): P11 read only the first JSON path of a link stored in two places
    ("a link stored at two JSON paths has a proof for only the first", "P11", second_json_path),
    ("the proof writer is also one of the reviewers", "P16",
     lambda s: edit(os.path.join(s, PF), "reviewed_by: proof-reviewer-1", "reviewed_by: proof-reviewer-1, proof-writer-1")),
    # #53: a write checked only where it was made; nothing reads it again from the next place that shows it
    ("a proof of a write rule is not tagged read-back", "P17",
     lambda s: edit(os.path.join(s, PF), "| none | none | rule, read-back |", "| none | none | rule |")),
    ("a read-back proof has no screen: part", "P17",
     lambda s: edit(os.path.join(s, PF), 'screen: back on the lesson list, it no longer shows "Spare"; ', "")),
    ("the rule column is not a rule id", "P04",
     lambda s: edit(os.path.join(s, PF), "| lesson.delete.r.removes-lesson | new | screen, stored |",
                    "| lesson.delete | new | screen, stored |")),
]
UNUSED_SEEN = 'screen: back on the lesson list, it no longer shows "Spare"; '
STORED_L7 = "stored: the lesson table has 0 rows with id L7"
HELD_TWO = UNUSED_SEEN + "screen: the list height read at the start and at the end does not move; "
HELD_GOOD = UNUSED_SEEN + "screen: the list height, read every 25 ms for 3 s, does not move: every reading is the same; "
QUERY_GOOD = "stored: the lesson table has as many rows as the query 'lessons of course C1' gives at run time, less L7"
COMPARE_GOOD = (UNUSED_SEEN + "screen: the list opens faster than before, with old and new builds read alternating in "
                "one window and the spread of 10 runs of the old build given; ")
plants += [
    # #4: a value that must hold still, read only at the two ends of its window, misses a move that comes back
    ("a screen value that must not move is read only at the start and the end", "P18",
     lambda s: edit(os.path.join(s, PF), UNUSED_SEEN, HELD_TWO)),
    ("a held value is read fewer than 3 times", "P18",
     lambda s: edit(os.path.join(s, PF), UNUSED_SEEN, HELD_GOOD.replace("every 25 ms for 3 s", "every 2 s for 3 s"))),
    # #6: a count copied once from data other people keep writing
    ("a count of data the setup does not name is a literal number", "P19",
     lambda s: edit(os.path.join(s, PF), STORED_L7, "stored: the lesson table has 41 rows")),
    ("a before-and-after claim with no same-window arms and no spread", "P19",
     lambda s: edit(os.path.join(s, PF), UNUSED_SEEN, UNUSED_SEEN + "screen: the list opens 50% faster than before; ")),
]
for name, want, plant in plants:
    root, s, b = fresh()
    plant(s)
    expect(name, failing(s, b, before="review"), want)
    code, out = run_lock(s, b, "--by", "proof-writer-1")
    if code == 0:
        fails.append(name + " (lock)")
        print(f"FAIL  {name}: lock.py locked a slice that fails {want}")

# the right form of each P18 and P19 fault is accepted, and locks
for name, check_id, old, new in [
        ("a held value read every 25 ms for 3 s, judged over every reading", "P18", UNUSED_SEEN, HELD_GOOD),
        ("a count of shared data written as the query read at run time", "P19", STORED_L7, QUERY_GOOD),
        ("a comparison read alternating in one window, with the spread", "P19", UNUSED_SEEN, COMPARE_GOOD)]:
    root, s, b = fresh()
    edit(os.path.join(s, PF), old, new)
    got = failing(s, b, before="review")
    code, out = run_lock(s, b, "--by", "proof-writer-1")
    if check_id in got or code:
        fails.append(name)
        print(f"FAIL  {name}: refused ({got.get(check_id) or out[-300:]})")
    else:
        print(f"ok    {name}: accepted and locked")

# ---------------------------------------------------------------- 3. lock faults
HIST_OLD = 'still shows the line "Finished Decimals, 5 Jan 2026"'
HIST_NEW = HIST_OLD.replace("5 Jan", "6 Jan")
HIST = "proof.lesson-delete-keeps-history-name"

root, s, b = locked_fixture()
p = subprocess.run([sys.executable, lock.PROVE_LOCK, os.path.join(s, PF), "--check"], capture_output=True, text=True)
if p.returncode:
    fails.append("prove lock check")
    print(f"FAIL  prove's lock.py --check does not accept the lock:\n{p.stdout}")
else:
    print("ok    prove's own lock.py --check accepts the lock that write-proofs wrote")

edit(os.path.join(s, PF), HIST_OLD, HIST_NEW)
expect("a locked proof changed with no reason row", failing(s, b), "P13")
code, out = run_lock(s, b, "--by", "builder-1")
if code == 0:
    fails.append("lock refuses a silent change")
    print("FAIL  lock.py accepted a changed proof with no --change")
else:
    print("ok    lock.py refuses a changed proof with no --change")
code, out = run_lock(s, b, "--by", "builder-1", "--change", HIST, "--reason", "the builder wanted it",
                     "--decided-by", "person: Saumya")
if code == 0:
    fails.append("lock refuses a builder change")
    print("FAIL  lock.py let a builder change a proof")
else:
    print("ok    lock.py refuses a change by anyone but write-back")
code, out = run_lock(s, b, "--by", "write-back", "--change", HIST,
                     "--reason", "the course started on 6 Jan; the seed date was wrong", "--decided-by", "person: Saumya")
got = failing(s, b)
if code or got:
    fails.append("write-back change")
    print(f"FAIL  write-back change with a reason: lock exit {code}, failing {got}\n{out}")
else:
    print("ok    write-back changes a locked proof with a reason row, and the check passes")
row = [r for r in open(os.path.join(b, "proofs.md")).read().splitlines() if HIST in r][0]
if "| changed |" not in row:
    fails.append("book row status changed")
    print("FAIL  the book row of a changed proof does not say changed")
else:
    print("ok    the book row of a changed proof says changed")

root, s, b = locked_fixture()
edit(os.path.join(s, PF), HIST_OLD, HIST_NEW)
now = lock.read_proofs(os.path.join(s, PF))
old_h = now["lock"][HIST]["hash"].strip()
new_h = [x for x in lock.lock_check(now) if x[0] == HIST][0][2]
lock.add_rows(os.path.join(s, PF), "3. Changed after lock", lock.CHANGED_HEADER,
              [[HIST, old_h, new_h, "it read better", "builder-1"]])
expect("a change row decided by a builder, not a person or a decision", failing(s, b), "P13")

root, s, b = locked_fixture()
base = os.path.join(root, "old-proofs.md")
shutil.copy(os.path.join(s, PF), base)
t = open(os.path.join(s, PF)).read()
t = "\n".join(ln for ln in t.splitlines() if not ln.startswith("| proof.lesson-delete-unused-goes | ")
              or "| new |" in ln) + "\n"            # drop its lock row, keep its proof row
open(os.path.join(s, PF), "w").write(t)
expect("a lock row is removed", failing(s, b, lock_base=base), "P14")

root, s, b = locked_fixture()
bp = os.path.join(b, "proofs.md")
t = re.sub(r'(\| proof\.lesson-delete-mid-course-learner \|.*)"[0-9a-f]{16}"', r'\1"0000000000000000"', open(bp).read())
open(bp, "w").write(t)
expect("the book row does not name the lock hash", failing(s, b), "P15")

root, s, b = locked_fixture()
edit(os.path.join(s, PF), "| yes | after-write-back |", "| yes | yes |")
expect("book: yes for a proof whose rule is not in the book yet", failing(s, b), "P15")

# P15 runs before the lock too, so the writer sees it before lock.py
root, s, b = fresh()
edit(os.path.join(s, PF), "| yes | after-write-back |", "| yes | yes |")
expect("book: yes for a rule not in the book, seen before the lock", failing(s, b, before="review"), "P15")

# lock.py sets status: locked; a locked file that still says draft fails P13
root, s, b = locked_fixture()
if "\nstatus: locked\n" in open(os.path.join(s, PF)).read():
    print("ok    lock.py sets front matter status: locked when every proof is locked")
else:
    fails.append("status locked")
    print("FAIL  lock.py left the front matter status as it was")
edit(os.path.join(s, PF), "\nstatus: locked\n", "\nstatus: draft\n")
expect("every proof is locked but status still says draft", failing(s, b), "P13")

# lock.py --open-finding writes section 6, and the slice still passes
root, s, b = fresh()
code, out = run_lock(s, b, "--by", "proof-writer-1", "--open-finding",
                     "pr3.02: a read cut short cannot be set up from outside", "--why", "needs the person")
t = open(os.path.join(s, PF)).read()
if code == 0 and "| pr3.02 | a read cut short cannot be set up from outside | needs the person |" in t \
        and "None: no open review findings." not in t and not failing(s, b):
    print("ok    lock.py --open-finding writes '6. Open findings' and the slice passes")
else:
    fails.append("open finding")
    print(f"FAIL  lock.py --open-finding (exit {code}):\n{out}\n{failing(s, b)}")
edit(os.path.join(s, PF), "| needs the person |", "|  |")
expect("an open finding with an empty cell", failing(s, b), "P01")

# an older proofs.md with no section 6: the check says so; lock.py adds it
root, s, b = fresh()
edit(os.path.join(s, PF), "\n## 6. Open findings\nNone: no open review findings.\n", "\n")
expect("proofs.md has no '6. Open findings'", failing(s, b, before="review"), "P01")
code, out = run_lock(s, b, "--by", "proof-writer-1")
if code == 0 and "## 6. Open findings" in open(os.path.join(s, PF)).read():
    print("ok    lock.py adds a missing '6. Open findings' with a None line")
else:
    fails.append("lock adds section 6")
    print(f"FAIL  lock.py did not add section 6 (exit {code}):\n{out}")

# ---------------------------------------------------------------- 3a. reviewed_by (run.md, second run)
# before any review, the writer's --before-review run must pass with reviewed_by still empty
root, s, b = fresh()
edit(os.path.join(s, PF), "reviewed_by: proof-reviewer-1", "reviewed_by: <fresh proof reviewer agent name>")
got = failing(s, b, before="review")
if got.get("P01"):
    fails.append("empty reviewed_by before review")
    print(f"FAIL  an empty reviewed_by before any review must pass P01 with --before-review: {got['P01']}")
else:
    print("ok    an empty reviewed_by before any review passes P01 with --before-review")
expect("reviewed_by still empty at the lock", failing(s, b), "P01")

# #10 planted: lock.py runs before any review. It must refuse and write no lock row.
def lock_rows(slice_dir):
    return [ln for ln in open(os.path.join(slice_dir, PF)).read().split("## 2. Lock", 1)[1].split("## 3.", 1)[0]
            .splitlines() if ln.startswith("| proof.")]


root, s, b = fresh()
edit(os.path.join(s, PF), "reviewed_by: proof-reviewer-1", "reviewed_by: <fresh proof reviewer agent name>")
os.remove(os.path.join(s, "proof-review.md"))
code, out = run_lock(s, b, "--by", "proof-writer-1")
if code and not lock_rows(s):
    print("ok    planted: lock.py refuses with no reviewer and no review file, and writes no lock row")
else:
    fails.append("lock before review")
    print(f"FAIL  lock.py locked with no reviewer and no review file (exit {code}, rows {len(lock_rows(s))}):\n{out}")

# a reviewer is named, but wrote no review file: still refused
root, s, b = fresh()
os.remove(os.path.join(s, "proof-review.md"))
code, out = run_lock(s, b, "--by", "proof-writer-1")
if code and not lock_rows(s):
    print("ok    planted: lock.py refuses when a named reviewer wrote no proof-review file")
else:
    fails.append("lock with no review file")
    print(f"FAIL  lock.py locked with no review file (exit {code}, rows {len(lock_rows(s))}):\n{out}")
expect("a named reviewer with no review file, after the lock", failing(s, b), "P01")

# the writer's --before-review run still passes before any reviewer exists
root, s, b = fresh()
edit(os.path.join(s, PF), "reviewed_by: proof-reviewer-1", "reviewed_by: <fresh proof reviewer agent name>")
os.remove(os.path.join(s, "proof-review.md"))
got = failing(s, b, before="review")
if got:
    fails.append("writer before review")
    print(f"FAIL  the writer's --before-review run must pass before any review: {got}")
else:
    print("ok    the writer's --before-review run passes before any reviewer exists")
expect("--before-lock still checks the reviewer", failing(s, b, before="lock"), "P01")

# two review rounds: reviewed_by lists both names; a round file by someone not listed fails
root, s, b = locked_fixture()
open(os.path.join(s, "proof-review.md"), "w").write("---\nreviewed_by: proof-reviewer-1\n---\n")
open(os.path.join(s, "proof-review-round-2.md"), "w").write("---\nreviewed_by: proof-reviewer-2\n---\n")
expect("a round 2 reviewer missing from reviewed_by", failing(s, b), "P01")
edit(os.path.join(s, PF), "reviewed_by: proof-reviewer-1", "reviewed_by: proof-reviewer-1, proof-reviewer-2")
got = failing(s, b)
if got:
    fails.append("two reviewers")
    print(f"FAIL  reviewed_by with one name per round must pass: {got}")
else:
    print("ok    reviewed_by with one name per round passes")

# a proof that names both JSON paths of a link passes P11
root, s, b = fresh()
second_json_path(s)
edit(os.path.join(s, PF), "| rules[].lesson_id |", "| rules[].lesson_id, unlock.lesson_ids[] |")
got = failing(s, b, before="review")
if got.get("P11"):
    fails.append("two json paths")
    print(f"FAIL  a proof naming both JSON paths must pass P11: {got['P11']}")
else:
    print("ok    a proof naming both JSON paths of a link passes P11")

# ---------------------------------------------------------------- 3b. hp ids, last run cells, sources after new proofs
# e2e2.18: a proof may name a kept hard part (hp.) in rows
root, s, b = fresh()
edit(os.path.join(s, "hard-parts.md"), HP_LINE, HP_LINE + HP_MORE)
edit(os.path.join(s, PF), "| lesson.delete.k.same-time | none | other-case, part-way |",
     "| lesson.delete.k.same-time, hp.move-keeps-quiz | none | other-case, part-way |")
got = failing(s, b, before="review")
if "P04" in got or "P03" in got:
    fails.append("hp ids in rows")
    print(f"FAIL  a proof naming a kept hard part in rows must pass P03 and P04: {got.get('P04') or got.get('P03')}")
else:
    print("ok    a proof may name a kept hard part (hp.) in its rows")

# e2e2.15: a second lock keeps write-back's last run cell, and every source points at its lock row again
root, s, b = locked_fixture()
bp = os.path.join(b, "proofs.md")
text = open(bp).read()
pid = "proof.lesson-delete-unused-goes"
row = next(ln for ln in text.splitlines() if ln.startswith(f"| {pid} |"))
cells = row.split(" | ")
done = row.replace(" | not run", " | 2026-10-19 pass", 1)
open(bp, "w").write(text.replace(row, done))
f = os.path.join(s, PF)
lines = open(f).read().splitlines()
first = next(i for i, ln in enumerate(lines) if ln.startswith("| proof.lesson-delete-unused-goes |"))
extra = lines[first].replace("proof.lesson-delete-unused-goes", "proof.lesson-delete-unused-goes-again")
lines.insert(first + 1, extra)                       # a proof added after the lock moves every lock row by one
open(f, "w").write("\n".join(lines) + "\n")
code, out = run_lock(s, b, "--by", "proof-writer-1")
after = open(bp).read()
proofs_lines = open(f).read().splitlines()
bad_src = []
for ln in after.splitlines():
    m = re.search(r':(\d+) "([0-9a-f]{16})"', ln)
    if ln.startswith("| proof.") and m:
        n, h = int(m.group(1)), m.group(2)
        if n > len(proofs_lines) or h not in proofs_lines[n - 1]:
            bad_src.append(ln.split(" | ")[0])
if code or "2026-10-19 pass" not in after or bad_src:
    fails.append("lock keeps cells and sources")
    print(f"FAIL  a second lock must keep the last run cell and point every source at its lock row "
          f"(exit {code}, broken sources {bad_src})\n{out}")
else:
    print("ok    a second lock keeps write-back's last run cell, and every source points at its lock row")

# ---------------------------------------------------------------- 4. the book page passes write-prd's check
WP = os.path.join(os.path.dirname(os.path.dirname(HERE)), "write-prd", "book", "scripts")


def book_check(book):
    subprocess.run([sys.executable, os.path.join(WP, "build.py"), book], capture_output=True, text=True)
    p = subprocess.run([sys.executable, os.path.join(WP, "check.py"), book], capture_output=True, text=True)
    return p.returncode, [ln for ln in p.stdout.splitlines() if " block " in ln and not re.search(r" block 0\b", ln)]


d = tempfile.mkdtemp(prefix="write-proofs-book-")
shutil.copytree(os.path.join(WP, "fixtures"), os.path.join(d, "fixtures"))   # the sample book and its source
book = os.path.join(d, "fixtures", "sample-book")
code0, before = book_check(book)
with redirect_stdout(io.StringIO()):
    lock.write_book_rows(os.path.join(book, "proofs.md"), {
        "proof.remind-once-only": ["proof.remind-once-only", "task.remind.r.send-once",
                                   '"task T1 is due at 09:00, e.g. set by Ana"', '"actor.reminder-timer runs at 09:05"',
                                   "stored, screen", "locked", "not run; test case: none yet",
                                   "n/a: no book alias holds the work folder; proofs.md lock hash 0123456789abcdef"]})
code1, after = book_check(book)
if code1 != code0 or after != before:
    fails.append("write-prd book check")
    print(f"FAIL  write-prd's check.py gets new faults from the proofs page: {sorted(set(after) - set(before))}")
else:
    print(f"ok    write-prd's check.py finds no new fault in a book with a proofs page written by lock.py "
          f"(exit {code1} before and after)")

# ---------------------------------------------------------------- 5. a scratch slice file is never a source
# planted: the slice folder is ignored by git, as a work folder's scratch slices are
root, s, b = fresh()
subprocess.run(["git", "init", "-q", root], check=True)
open(os.path.join(root, ".gitignore"), "w").write(os.path.relpath(s, root) + "/\n")
code, out = run_lock(s, b, "--by", "proof-writer-1")
page = open(os.path.join(b, "proofs.md")).read()
if code or "n/a: the slice file is scratch" not in page or os.path.relpath(s, root) + "/proofs.md:" in page:
    fails.append("scratch slice source")
    print("FAIL  lock.py linked the book to a slice file git ignores")
else:
    print("ok    planted: a slice file git ignores gets an n/a source, not a link that breaks")

print()
if fails:
    print(f"{len(fails)} test(s) failed: {fails}")
    sys.exit(1)
print("all tests passed")
