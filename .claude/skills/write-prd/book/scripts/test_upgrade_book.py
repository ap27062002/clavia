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
from parse import OLD_PROOFS_COLS, PROOFS_COLS  # noqa: E402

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
    proofs = os.path.join(book, "proofs.md")
    write(proofs, "---\nid: book.proofs\nkind: proofs\ntitle: Proofs\nstatus: draft\n---\n\n# Proofs\n\n"
                  "| id | proves | setup | action | oracle | status | last run | source |\n|---|---|---|---|---|---|---|---|\n"
                  '| proof.remind-once | task.remind.r.send-once | "task T1 is due" | "the job runs" | stored, screen | locked '
                  '| 2026-10-20 pass; test case: TS-77 | n/a: this row is the lasting copy; lock hash 0123 |\n'
                  '| proof.untag | label.delete.r.untag | "T1 has Urgent" | "Ben deletes Urgent" | stored | locked | not run '
                  '| n/a: this row is the lasting copy; lock hash 4567 |\n'
                  '| proof.pipe | task.create.r.name | "a task named A \\| B" | "Ana saves" | stored | locked | not run '
                  '| n/a: lock hash 89ab |\n')

    code, out = run(book, work, "--dry-run")
    check(code == 0 and "would change 4 files: 4 sources" in out and "6 proof rows" in out,
          f"--dry-run counts 4 sources in 4 files and 6 proof row changes (3 widened, 3 made draft): {out.strip()}")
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
    page_rows = [ln for ln in read(proofs).splitlines() if ln.startswith("| proof.")]
    check("| id | proves | setup | action | expected | oracle | status | last run | test case | source |" in read(proofs),
          "the proofs page gets the expected and test case columns")
    check(page_rows[0] == '| proof.remind-once | task.remind.r.send-once | "task T1 is due" | "the job runs" | '
          'n/a: in the slice file named in source | stored, screen | draft | 2026-10-20 pass | TS-77 | '
          'n/a: this row is the lasting copy; lock hash 0123 |',
          f"a test case id moves out of last run into its own column, a locked row becomes draft, and no cell is lost: {page_rows[0]}")
    check(page_rows[1].endswith("| not run | none yet | n/a: this row is the lasting copy; lock hash 4567 |"),
          f"a row with no test case says none yet: {page_rows[1]}")
    check(page_rows[2] == '| proof.pipe | task.create.r.name | "a task named A \\| B" | "Ana saves" | '
          'n/a: in the slice file named in source | stored | draft | not run | none yet | n/a: lock hash 89ab |',
          f"planted: a row with a pipe inside a cell is widened like any other, and keeps the pipe: {page_rows[2]}")

    import io
    from contextlib import redirect_stderr
    from upgrade_book import OLD_READER, proof_rows_to_draft, proofs_with_new_columns
    head = "| " + " | ".join(OLD_PROOFS_COLS) + " |"
    new, n = proofs_with_new_columns("# Proofs\n\n" + head)
    check(n == 0 and new.endswith("|---|---|---|---|---|---|---|---|---|---|"),
          "planted: a header on the last line gets a separator and no error")
    err = io.StringIO()
    with redirect_stderr(err):
        new, n = proofs_with_new_columns(head + "\n|---|---|---|---|---|---|---|---|\n"
                                         '| proof.e | task.x.r.y | "a | b" | "a" | stored | locked | not run | n/a: h |\n')
    check(n == 0 and "line 3: 9 cells, not 8" in err.getvalue(),
          f"planted: a row with a stray pipe is left as it is and named on stderr: {err.getvalue().strip()}")
    new, n = proof_rows_to_draft("| " + " | ".join(PROOFS_COLS) + " |\n"
                                 '| proof.c | task.x.r.y | "s" | "a" | "stored: x; fail if: y" | stored | changed | not run | none yet | n/a |\n'
                                 '| proof.a | task.x.r.y | "s" | "a" | "stored: x; fail if: y" | stored | agreed | not run | none yet | n/a |\n')
    check(n == 1 and "| changed |" not in new and "| agreed |" in new,
          "a changed row becomes draft; an agreed row stays")

    before = {p: read(p) for p in (page, gaps, proofs, os.path.join(book, "known-faults.json"))}
    code, out = run(book, work)
    check(code == 0 and "changed 0 files" in out and all(read(p) == t for p, t in before.items()),
          "a second run changes nothing")

    # #208: join.py refuses a confirmed trap row with no reader, so old rows get a plain mark, and only they do
    gaps_dir = os.path.join(tmp, "app-work", "gaps")
    trap_old = {"id": "seed:hazard-empty-test@app:a.py", "status": "confirmed", "keep_near": ""}
    trap_dropped = {"id": "seed:hazard-empty-test@app:b.py", "status": "dropped", "reason": "guarded"}
    trap_named = {"id": "seed:hazard-empty-test@app:c.py", "status": "confirmed", "reader": "a filter: matches empty rows"}
    plain = {"id": "rule-differs:task.list.r.limit", "status": "confirmed"}
    done_file = os.path.join(gaps_dir, "done", "part-1.json")
    write(done_file, json.dumps([trap_old, trap_dropped, trap_named, plain]))
    list_file = os.path.join(gaps_dir, "gaps.json")
    write(list_file, json.dumps({"made_at": "x", "rows": [trap_old, trap_dropped, trap_named, plain]}))
    notes_file = os.path.join(gaps_dir, "notes", "a.json")
    write(notes_file, json.dumps([trap_old]))
    only_named = os.path.join(gaps_dir, "done", "part-2.json")
    write(only_named, json.dumps([plain]) + "\n")
    before_named = read(only_named)
    code, out = run(os.path.join(tmp, "app-work"))
    done_rows = json.loads(read(done_file))
    list_rows = json.loads(read(list_file))
    check(code == 0 and "2 trap rows" in out, f"old trap rows are counted, in a done file and in gaps.json: {out.strip()}")
    check(done_rows[0]["reader"] == list_rows["rows"][0]["reader"] == OLD_READER,
          "planted: an old confirmed trap row gets the same mark in its done file and in gaps.json")
    check(list(list_rows["rows"][0])[-1] == "reader", "the mark goes last, where join.py puts it")
    check("reader" not in done_rows[1] and "reader" not in done_rows[3],
          "a dropped trap row and a row that is not a trap get no mark")
    check(done_rows[2]["reader"] == trap_named["reader"], "a reader already written is kept")
    check(list_rows["made_at"] == "x", "the rest of gaps.json is kept")
    check("reader" not in read(notes_file), "a JSON file that is not a gap list is left alone")
    check(read(only_named) == before_named, "a done file with no old trap row is not rewritten")
    before = read(done_file)
    code, out = run(os.path.join(tmp, "app-work"))
    check("changed 0 files" in out and read(done_file) == before, "a second run marks nothing")

    # #213: questions whose options were split with ' / ' get ';' once, so K28 reads 2+ options
    import md  # noqa: E402
    qbook = os.path.join(tmp, "q-book")
    qpage = os.path.join(qbook, "part-1-tasks", "task", "complete.md")
    write(qpage, "```question\nid: task.complete.q.undo\nask: Can a person undo a done task?\n"
                 "options: yes, for a day / yes, always / no (see #455)\nstatus: open\n```\n\n"
                 "```question\nid: task.complete.q.list\nask: Which list shows a done task?\n"
                 "options: [open / closed tasks; all tasks]\nstatus: open\n```\n\n"
                 "```question\nid: task.complete.q.who\nask: Who sees it?\n"
                 "options: [the owner (or / and the team) / everyone]\nstatus: open\n```\n\n"
                 "```question\nid: task.complete.q.one\nask: Is it one option?\noptions: just this\nstatus: open\n```\n\n"
                 "```rule\nid: task.complete.r.note\nsays: a rule line options: a / b is not a question\n```\n"
                 "```decision\nid: dec.status\noptions: open / done\n```\n")
    # another kind of app: a chat app's question that is already right
    chat = os.path.join(qbook, "part-2-chat", "message", "send.md")
    chat_text = ("```question\nid: message.send.q.edit\nask: Can a sent message be edited?\n"
                 "options: no; yes, for 5 minutes / with a mark; yes, always\nstatus: open\n```\n")
    write(chat, chat_text)
    code, out = run(qbook)
    qtext = read(qpage)
    blocks = {d["id"]: d for d, _ in md.fenced(qtext, "question")}
    check(code == 0 and "2 questions got ';' between options" in out, f"old ' / ' questions are counted: {out.strip()}")
    check(md.split_options(blocks["task.complete.q.undo"]["options"]) == ["yes, for a day", "yes, always",
                                                                             "no (see #455)"],
          "a ' / ' options line is split with ';', and a '#' in it is kept")
    check(blocks["task.complete.q.list"]["options"] == "[open / closed tasks; all tasks]",
          "a ' / ' inside one option of a valid list stays")
    check(md.split_options(blocks["task.complete.q.who"]["options"]) == ["the owner (or / and the team)", "everyone"],
          "a ' / ' inside brackets does not split")
    check(blocks["task.complete.q.one"]["options"] == "just this", "a one-option question with no ' / ' is left for K28")
    check("options: a / b is not a question" in qtext and "options: open / done" in qtext,
          "rules and decisions are left alone")
    check(read(chat) == chat_text, "a chat app's valid question with ' / ' inside an option is not changed")
    code, out = run(qbook)
    check("changed 0 files" in out, "a second run changes no question")

    code, out = run(os.path.join(tmp, "no-such-folder"))
    check(code == 2, "a folder that does not exist is refused")
finally:
    shutil.rmtree(tmp)

print("all upgrade_book tests passed" if not fails else f"{len(fails)} failed")
sys.exit(1 if fails else 0)
