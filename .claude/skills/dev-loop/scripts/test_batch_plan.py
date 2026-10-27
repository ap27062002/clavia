#!/usr/bin/env python3
"""Fixture test for batch_plan.py. Plants faults the script must catch, and cases that must
pass. Run: python3 <plugin>/skills/dev-loop/scripts/test_batch_plan.py
"""
import json
import os
os.environ["PRODUCT_BOOK_SETTINGS"] = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "fixtures", "taskboard.product-book.json")
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
SCRIPT = os.path.join(HERE, "batch_plan.py")


def ticket(tid, slice_id, module, path="short", severity="normal", pm_open=False, files=None):
    return {
        "ticket": tid, "slice": slice_id, "module": module, "path": path,
        "severity": severity, "pm_question_open": pm_open, "files": files or [],
    }


def run(tickets):
    with tempfile.TemporaryDirectory() as d:
        p = os.path.join(d, "tickets.json")
        with open(p, "w") as f:
            json.dump(tickets, f)
        proc = subprocess.run([sys.executable, SCRIPT, "--tickets", p],
                               capture_output=True, text=True)
        out = json.loads(proc.stdout) if proc.stdout.strip() else {"batches": []}
        return proc.returncode, out["batches"], proc.stderr


def batch_with(batches, tid):
    for b in batches:
        if tid in b["tickets"]:
            return b
    return None


def main():
    fails = []

    def check(name, cond):
        if not cond:
            fails.append(name)

    # --- must pass: same module, same path -> one batch of 2
    rc, batches, _ = run([
        ticket("TB-1", "slice.form-clone", "form"),
        ticket("TB-2", "slice.form-create", "form"),
    ])
    b = batch_with(batches, "TB-1")
    check("pass: same module batches together", b is not None and set(b["tickets"]) == {"TB-1", "TB-2"})
    check("pass: reason names the module", "form" in b["reason"])

    # --- must pass: shared code file, different module -> still one batch
    rc, batches, _ = run([
        ticket("TB-3", "slice.a", "a", files=["be:entities/X_7.json"]),
        ticket("TB-4", "slice.b", "b", files=["be:entities/X_7.json"]),
    ])
    b = batch_with(batches, "TB-3")
    check("pass: shared file batches together", b is not None and set(b["tickets"]) == {"TB-3", "TB-4"})

    # --- planted fault 1: an open PM question must go alone, never in a batch
    rc, batches, _ = run([
        ticket("TB-5", "slice.form-clone", "form"),
        ticket("TB-6", "slice.form-create", "form", pm_open=True),
    ])
    b5, b6 = batch_with(batches, "TB-5"), batch_with(batches, "TB-6")
    check("fault: PM-question ticket goes alone", b6 is not None and b6["tickets"] == ["TB-6"])
    check("fault: PM-question ticket does not drag its module-mate along",
          b5 is not None and b5["tickets"] == ["TB-5"])

    # --- planted fault 2: a one-way-door severity ticket goes alone
    rc, batches, _ = run([
        ticket("TB-7", "slice.form-clone", "form"),
        ticket("TB-8", "slice.form-delete", "form", severity="one-way-door"),
    ])
    b8 = batch_with(batches, "TB-8")
    check("fault: one-way-door ticket goes alone", b8 is not None and b8["tickets"] == ["TB-8"])

    # law / privacy / part-way must behave the same way
    for sev in ("law", "privacy", "part-way"):
        rc, batches, _ = run([ticket("TB-9", "slice.x", "form", severity=sev)])
        b = batch_with(batches, "TB-9")
        check(f"fault: severity {sev} goes alone", b is not None and b["tickets"] == ["TB-9"])

    # --- planted fault 3: mixed short/full on the same module must split, never batch together
    rc, batches, _ = run([
        ticket("TB-10", "slice.form-clone", "form", path="short"),
        ticket("TB-11", "slice.form-create", "form", path="full"),
    ])
    b10, b11 = batch_with(batches, "TB-10"), batch_with(batches, "TB-11")
    check("fault: mixed path never shares a batch",
          b10 is not None and b11 is not None and b10["tickets"] != b11["tickets"]
          and "TB-11" not in b10["tickets"] and "TB-10" not in b11["tickets"])

    # --- planted fault 4: more than 5 connected tickets must split into chunks of at most 5
    many = [ticket(f"TB-{i}", f"slice.form-x{i}", "form") for i in range(20, 27)]  # 7 tickets
    rc, batches, _ = run(many)
    sizes = [len(b["tickets"]) for b in batches if any(t["ticket"] in b["tickets"] for t in many)]
    check("fault: no batch exceeds 5", all(s <= 5 for s in sizes))
    check("fault: all 7 tickets are still accounted for", sum(sizes) == 7)

    # --- planted fault 5: two tickets, different modules, no shared file -> must split (not batched)
    rc, batches, _ = run([
        ticket("TB-30", "slice.a", "form"),
        ticket("TB-31", "slice.b", "email"),
    ])
    b30, b31 = batch_with(batches, "TB-30"), batch_with(batches, "TB-31")
    check("fault: different module, no shared file -> split",
          b30["tickets"] == ["TB-30"] and b31["tickets"] == ["TB-31"])

    # --- planted fault 6: one with a shared file, even across different modules, must be batched
    rc, batches, _ = run([
        ticket("TB-32", "slice.a", "form", files=["be:entities/Y_1.json"]),
        ticket("TB-33", "slice.b", "email", files=["be:entities/Y_1.json", "fe:app/src/z.tsx"]),
    ])
    b32 = batch_with(batches, "TB-32")
    check("fault: shared file across modules batches together",
          b32 is not None and set(b32["tickets"]) == {"TB-32", "TB-33"})

    # --- extra: a lone ticket with no module-mate and no shared file is its own single batch, named why
    rc, batches, _ = run([ticket("TB-40", "slice.lonely", "widget")])
    b40 = batch_with(batches, "TB-40")
    check("pass: a true single ticket gets its own batch with a reason",
          b40 is not None and b40["tickets"] == ["TB-40"] and b40["reason"])

    if fails:
        print("FAILED:")
        for f in fails:
            print(" -", f)
        sys.exit(1)
    print("batch_plan.py: all checks passed")


if __name__ == "__main__":
    main()
