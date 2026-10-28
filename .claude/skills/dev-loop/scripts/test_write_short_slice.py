#!/usr/bin/env python3
"""Planted cases for write_short_slice.py, on a made-up batch. Run: python3 test_write_short_slice.py
write-back's own test (write-back/scripts/test_check.py) runs the files it writes through start.py."""
import json
import os
import sys
import tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
os.environ["PRODUCT_BOOK_SETTINGS"] = os.path.join(HERE, "..", "fixtures", "taskboard.product-book.json")
sys.path.insert(0, HERE)
import write_short_slice  # noqa: E402

failures = []


def say(ok, msg):
    print(("ok   " if ok else "FAIL ") + msg)
    if not ok:
        failures.append(msg)


def save(path, data):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as fh:
        fh.write(data if isinstance(data, str) else json.dumps(data))


def read(path):
    with open(path, encoding="utf-8") as fh:
        return fh.read()


def gap(gid, book_id, sid, ticket):
    return {"id": gid, "book_id": book_id, "slice": sid, "ticket": ticket, "target_says": "one reminder",
            "code_does": "two | reminders"}


def main():
    with tempfile.TemporaryDirectory() as tmp:
        work = os.path.join(tmp, "work")
        rows = [gap("g1", "task.remind.r.send-once", "slice.a", "TB-1"), gap("g2", "task.complete", "slice.a", "TB-1"),
                gap("g3", "task.edit.r.title", "slice.b", "TB-2"), gap("g4", "task.move.r.due", "slice.c", "TB-3")]
        save(os.path.join(work, "gaps", "gaps.json"), {"rows": [{k: r[k] for k in ("id", "slice")} for r in rows]})
        save(os.path.join(tmp, "batch.json"), {"groups": [{"gaps": rows[:2]}, {"gaps": rows[2:]}]})
        save(os.path.join(work, "slices", "slice.b", "chg.md"), "check-today's own note\n")
        save(os.path.join(work, "slices", "slice.b", "size.json"), {"decision": "full"})
        save(os.path.join(work, "slices", "slice.c", "proofs.md"), "the full line's proofs\n")
        code = write_short_slice.main(["--batch", os.path.join(tmp, "batch.json"), "--work", work, "--date", "2026-02-01"])
        a = os.path.join(work, "slices", "slice.a")
        chg, proof = read(os.path.join(a, "chg.md")), read(os.path.join(a, "proof.md"))
        say(code == 0 and "id: chg.2026-02-01.a\n" in chg and "changed: [task.remind.r.send-once, task.complete]" in chg,
            "chg.md names every book id the slice's gap rows fix as changed")
        say("| proof.task-remind-r-send-once | task.remind.r.send-once | run |" in proof and "task.complete |" not in proof,
            "proof.md has one row per rule, none for an action id")
        say("the code still does: two \\| reminders |" in proof, "a | in a gap row's words does not break the table")
        say(read(os.path.join(work, "slices", "slice.b", "chg.md")) == "check-today's own note\n",
            "a chg.md that is there is never overwritten")
        say(not os.path.exists(os.path.join(work, "slices", "slice.b", "proof.md")), "no proof.md when size.json says full")
        say(not os.path.exists(os.path.join(work, "slices", "slice.c", "proof.md")), "no proof.md when proofs.md is there")
        say(write_short_slice.main(["--batch", os.path.join(tmp, "missing.json"), "--work", work]) == 2,
            "exit 2 when batch.json cannot be read")
    print(f"\n{len(failures)} failures")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
