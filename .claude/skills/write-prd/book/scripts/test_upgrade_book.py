"""Tests upgrade_book.py on a Taskboard book and work folder with old sources.

Run: python3 test_upgrade_book.py      Exit code 1 when anything is wrong.
"""
import json
import os
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from check import KNOWN_ABOUT  # noqa: E402

SCRIPT = os.path.join(HERE, "upgrade_book.py")
fails = []


def check(ok, what):
    print(f"{'ok  ' if ok else 'FAIL'} {what}")
    if not ok:
        fails.append(what)


def write(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w") as f:
        f.write(text)


def read(path):
    with open(path) as f:
        return f.read()


def run(*args):
    r = subprocess.run([sys.executable, SCRIPT, *args], capture_output=True, text=True)
    return r.returncode, r.stdout + r.stderr


tmp = tempfile.mkdtemp()
try:
    book, work = os.path.join(tmp, "book"), os.path.join(tmp, "work")
    page = os.path.join(book, "part-1-tasks", "task", "complete.md")
    write(page, '| task.complete.r.done | app:server/tasks.py:41 "status = done" · pm:answers.md:7 "yes, at once" |\n'
                'Prose quotes app:server/tasks.py:12 "def complete" too.\n'
                'Already new: app:server/tasks.py "def complete". A time 10:30 "is not a source".\n')
    gaps = os.path.join(work, "gaps", "gaps.json")
    write(gaps, json.dumps([{"id": "g1", "source": 'be:entities/AUTOMATION/remind_3.json:212 "sendReminder"'}]))
    write(os.path.join(book, "known-faults.json"),
          json.dumps({"_about": "old words", "K26": ["a.k.x missing", "b.k.y missing"], "K77": ["c"]}))
    script = os.path.join(work, "notes.py")
    write(script, 'x = "app:server/tasks.py:41 \\"status = done\\""\n')

    code, out = run(book, work, "--dry-run")
    check(code == 0 and "would change 3 files: 4 sources" in out, f"--dry-run counts 4 sources in 3 files: {out.strip()}")
    check("tasks.py:41" in read(page), "--dry-run writes nothing")

    code, out = run(book, work)
    text = read(page)
    check(code == 0 and 'app:server/tasks.py "status = done" · pm:answers.md "yes, at once"' in text,
          "a source cell loses its line numbers")
    check('app:server/tasks.py "def complete" too' in text, "a source in prose loses its line number")
    check('A time 10:30 "is not a source"' in text, "a clock time before a quote is not a source and is kept")
    check(json.loads(read(gaps))[0]["source"] == 'be:entities/AUTOMATION/remind_3.json "sendReminder"',
          "a source inside a JSON string loses its line number")
    known = json.loads(read(os.path.join(book, "known-faults.json")))
    check(known == {"_about": KNOWN_ABOUT, "K26": 2, "K77": 1}, f"known-faults.json keeps a count per check: {known}")
    check("tasks.py:41" in read(script), "a file that is not .md, .json or .yaml is left alone")

    before = {p: read(p) for p in (page, gaps, os.path.join(book, "known-faults.json"))}
    code, out = run(book, work)
    check(code == 0 and "changed 0 files" in out and all(read(p) == t for p, t in before.items()),
          "a second run changes nothing")

    code, out = run(os.path.join(tmp, "no-such-folder"))
    check(code == 2, "a folder that does not exist is refused")
finally:
    shutil.rmtree(tmp)

print("all upgrade_book tests passed" if not fails else f"{len(fails)} failed")
sys.exit(1 if fails else 0)
