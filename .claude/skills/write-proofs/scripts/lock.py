"""Lock the proofs of one slice, and copy them into the book's proofs page.

First lock (the main session, after the fresh review passes):
    python3 lock.py <slice-dir> --book <book-dir> --by <proof writer name>

Change a locked proof (only step S9, write-back, with a reason and who decided):
    python3 lock.py <slice-dir> --book <book-dir> --by write-back --change <proof id> \
        --reason "<why>" --decided-by "person: <name>" | <dec id>

Lock with review findings the writer could not close (they go to the person; review-pack shows them):
    python3 lock.py <slice-dir> --book <book-dir> --by <writer> --open-finding "pr3.02: <what>" \
        [--open-finding "<id>: <what>"] [--why "<why it is left open>"]

Other options, as in check.py: --book-proofs <file>, --decisions-dir <dir>.

What it does:
1. Runs check.py's checks with --before-lock. It locks nothing while any blocking check fails, and that
   includes P01's reviewer part: a reviewer in reviewed_by and a proof-review file from each one.
2. Runs prove's lock.py on proofs.md for the hash rows (the one lock hash, the same one prove checks in S8),
   and adds a row to "2. Lock" for each proof that has none.
3. For a locked proof whose hash changed: refuses, unless --change names it, --by is write-back, and
   --reason and --decided-by are given. Then it adds a row to "3. Changed after lock". The lock row stays.
4. For each locked proof with book: yes: adds or updates its row in the book's proofs page.
5. Writes "6. Open findings": a row per --open-finding, or "None: no open review findings." when the
   section is missing. Adds the section if an older proofs.md has none.
6. Sets front matter status: locked when every proof in "1. Proofs" is locked.
It never edits a proof row.
"""
import argparse
import os
import re
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
import check  # noqa: E402
from common import (BOOK_HEADER, CHANGED_HEADER, DEC_ID, LOCK_HEADER, OPEN_HEADER, OPEN_SECTION, PROVE_LOCK, as_list, lock_check, parse,  # noqa: E402
                    quoted, read, read_proofs, shape)

TEMPLATE = os.path.join(os.path.dirname(os.path.dirname(os.path.realpath(__file__))), "templates", "book-proofs.md")
WRITE_BACK = "write-back"


def add_rows(path, section, header, new_rows):
    """Append rows to the table under '## <section>'. A 'None: ...' line there becomes the table."""
    lines = read(path).splitlines()
    start = lines.index(f"## {section}")
    end = next((i for i in range(start + 1, len(lines)) if lines[i].startswith("## ")), len(lines))
    head = "| " + " | ".join(header) + " |"
    body = lines[start + 1:end]
    if head not in body:
        body = [ln for ln in body if not ln.startswith("None:")]
        while body and not body[-1].strip():
            body.pop()
        body += [head, "|" + "---|" * len(header)]
    last = max(i for i, ln in enumerate(body) if ln.startswith("|"))
    body[last + 1:last + 1] = ["| " + " | ".join(r) + " |" for r in new_rows]
    if end < len(lines) and body and body[-1].strip():
        body.append("")
    lines[start + 1:end] = body
    with open(path, "w") as fh:
        fh.write("\n".join(lines) + "\n")


def ensure_open_section(path):
    """Add '## 6. Open findings' with a None line when proofs.md has no such section."""
    t = read(path)
    if f"## {OPEN_SECTION}" in t.splitlines():
        return
    with open(path, "w") as fh:
        fh.write(t.rstrip("\n") + f"\n\n## {OPEN_SECTION}\nNone: no open review findings.\n")


def open_finding_rows(path, items, why):
    """Rows for each '<id>: <what>' not yet in section 6."""
    have = {r["finding"].strip() for r in read_proofs(path)["open"]}
    rows = []
    for it in items:
        fid, sep, what = it.partition(":")
        fid, what = fid.strip(), what.strip()
        if not sep or not fid or not what:
            sys.exit(f"--open-finding '{it}': write it as '<finding id>: <what>'")
        if fid not in have:
            rows.append([fid, what.replace("|", "/"), why.replace("|", "/")])
    return rows


def set_status_locked(path):
    """Front matter status: locked (only inside the first --- block)."""
    lines = read(path).splitlines()
    if not lines or lines[0].strip() != "---":
        return False
    end = next((i for i in range(1, len(lines)) if lines[i].strip() == "---"), None)
    if end is None:
        return False
    for i in range(1, end):
        if re.match(r"^status:", lines[i]):
            lines[i] = "status: locked"
            break
    else:
        lines.insert(end, "status: locked")
    with open(path, "w") as fh:
        fh.write("\n".join(lines) + "\n")
    return True


def write_book_rows(book_proofs, rows):
    """Add or update rows {proof id: cells} in the book's proofs page. Makes the page from the template if missing."""
    if not os.path.isfile(book_proofs):
        t = read(TEMPLATE)
        # keep the header; drop the made-up example row and its note
        t = "\n".join(ln for ln in t.splitlines() if not ln.startswith("| proof.") and "EXAMPLE" not in ln) + "\n"
        with open(book_proofs, "w") as fh:
            fh.write(t)
    lines = read(book_proofs).splitlines()
    head = "| " + " | ".join(BOOK_HEADER) + " |"
    if head not in lines:
        sys.exit(f"{book_proofs}: no '{head}' table. Use templates/book-proofs.md.")
    start = lines.index(head) + 2
    end = start
    while end < len(lines) and lines[end].startswith("|"):
        end += 1
    have = {re.split(r"\s*\|\s*", ln.strip("| "))[0]: n for n, ln in enumerate(lines[start:end], start)}
    last = BOOK_HEADER.index("last run")
    for pid, cells in rows.items():
        if pid in have:
            # keep the last run cell write-back wrote; a new lock never makes a run 'not run' again (e2e2.15)
            old = [c.strip() for c in re.split(r"(?<!\\)\|", lines[have[pid]].strip())[1:-1]]
            if len(old) == len(BOOK_HEADER) and not old[last].startswith("not run"):
                cells = list(cells)
                cells[last] = old[last]
            lines[have[pid]] = "| " + " | ".join(cells) + " |"
        else:
            lines.insert(end, "| " + " | ".join(cells) + " |")
            end += 1
    with open(book_proofs, "w") as fh:
        fh.write("\n".join(lines) + "\n")


def is_ignored(path):
    """True when git ignores this file (a scratch slice file). False outside a git repo."""
    try:
        res = subprocess.run(["git", "check-ignore", "-q", path], cwd=os.path.dirname(path) or ".",
                             capture_output=True)
    except OSError:
        return False
    return res.returncode == 0


def source_of(B, proofs_md, pid, lock_hash):
    """A book source for the proof's lock row: <alias>:<path>:<line> "<hash>", so the book's own check finds it.
    The line is found by the proof id each time lock.py runs, never kept from an older run: proofs added later
    move the lock rows (the second run broke 29 sources by 6 lines). Every run rewrites every source.
    With no book alias above the slice folder: an n/a line that still names the file and the hash.
    A slice file that git ignores is scratch and is never committed, so a link to it breaks on every other
    laptop, so every other laptop would see a broken link. Then the book row itself is the lasting copy: n/a, with the hash."""
    full = os.path.abspath(proofs_md)
    if is_ignored(full):
        return f"n/a: the slice file is scratch, not in git; this row is the lasting copy; lock hash {lock_hash}"
    line = next((n for n, ln in enumerate(read(full).splitlines(), 1)
                 if ln.startswith(f"| {pid} | {lock_hash} |")), 0)
    best = None
    for alias, base in B["aliases"].items():
        base = os.path.abspath(base)
        if full.startswith(base + os.sep) and (best is None or len(base) > len(best[1])):
            best = (alias, base)
    if best and line:
        return f'{best[0]}:{os.path.relpath(full, best[1])}:{line} "{lock_hash}"'
    return f"n/a: no book alias holds the work folder; {full} lock hash {lock_hash}"


def book_row(B, proofs_md, pid, r, lock_hash, now_hash):
    """The book row of one proof: id | proves | setup | action | oracle | status | last run | source."""
    ids = [r["rule"].strip()] + as_list(r.get("rows"))
    proves = [i for i in ids if shape(i) and not i.startswith("hp.") and i in B["defs"]]
    for i in list(proves):                       # the rule each ripple or part-way row names, so prove finds it
        br = B["ripple"].get(i) or B["partway"].get(i) or {}
        rule = br.get("rule", "").strip()
        if shape(rule) == "rule" and rule in B["defs"] and rule not in proves:
            proves.append(rule)
    last = "not run"
    if "screen" in as_list(r.get("oracle")):
        last += "; test case: none yet"
    return [pid, ", ".join(proves), quoted(r["setup"]), quoted(r["action"]), r["oracle"].strip(),
            "locked" if now_hash == lock_hash else "changed", last, source_of(B, proofs_md, pid, lock_hash)]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("slice_dir")
    ap.add_argument("--book", required=True)
    ap.add_argument("--by", required=True)
    ap.add_argument("--book-proofs")
    ap.add_argument("--decisions-dir")
    ap.add_argument("--change")
    ap.add_argument("--reason", default="")
    ap.add_argument("--decided-by", default="")
    ap.add_argument("--open-finding", action="append", default=[],
                    help="'<finding id>: <what>', a review finding left open for the person; repeat for more")
    ap.add_argument("--why", default="the writer could not close it after the last review round; the person decides")
    a = ap.parse_args()
    ensure_open_section(os.path.join(a.slice_dir, "proofs.md"))

    res = check.run(a.slice_dir, a.book, a.book_proofs, a.decisions_dir, before="lock")
    bad = [f"{k}: {r['items'][0]}" for k, r in res.items() if r["blocking"] and r["items"] and not r.get("skipped")]
    if bad:
        print("Not locked. Fix these first (run check.py for the full list):")
        print("\n".join(bad))
        sys.exit(1)
    if a.change:
        by = a.decided_by.strip()
        if a.by != WRITE_BACK or not a.reason.strip() or not (by.startswith("person:") or DEC_ID.match(by)):
            sys.exit(f"--change needs --by {WRITE_BACK}, a --reason, and --decided-by 'person: <name>' or a "
                     f"decision id. A builder never changes a proof.")

    path = os.path.join(a.slice_dir, "proofs.md")
    P = read_proofs(path)
    got = subprocess.run([sys.executable, PROVE_LOCK, path, "--by", a.by], capture_output=True, text=True)
    if got.returncode:
        sys.exit(f"prove's lock.py failed:\n{got.stdout}{got.stderr}")
    printed = {}
    for ln in got.stdout.splitlines():
        cells = [c.strip() for c in ln.strip().strip("|").split("|")]
        if len(cells) == len(LOCK_HEADER) and cells[0].startswith("proof."):
            printed[cells[0]] = cells

    new_locks, changes, refused = [], [], []
    for pid, locked, now, result in lock_check(P):
        if result == "not-locked":
            new_locks.append(printed[pid])
        elif result == "changed-no-reason":
            if pid != a.change:
                refused.append(pid)
            else:
                changes.append([pid, locked, now, a.reason.replace("|", "/"), a.decided_by.strip()])
    if refused:
        print("Refused: these locked proofs changed with no row in '3. Changed after lock'. Undo the edit, "
              "or let write-back change them with --change:")
        print("\n".join(refused))
        sys.exit(1)
    if new_locks:
        add_rows(path, "2. Lock", LOCK_HEADER, new_locks)
    if changes:
        add_rows(path, "3. Changed after lock", CHANGED_HEADER, changes)

    opens = open_finding_rows(path, a.open_finding, a.why)
    if opens:
        add_rows(path, OPEN_SECTION, OPEN_HEADER, opens)
    P = read_proofs(path)
    all_locked = all(res != "not-locked" for _, _, _, res in lock_check(P))
    if all_locked and P["fm"].get("status", "").strip() != "locked":
        set_status_locked(path)
        P = read_proofs(path)
    B = parse(a.book)
    bp = a.book_proofs or os.path.join(a.book, "proofs.md")
    rows = {}
    for pid, locked, now, result in lock_check(P):
        r = P["proofs"][pid]
        if r.get("book", "").strip() == "yes" and locked != "none":
            rows[pid] = book_row(B, path, pid, r, locked, now)
    if rows:
        write_book_rows(bp, rows)
    print(f"locked {len(new_locks)} new, changed {len(changes)}, book rows written {len(rows)}, "
          f"open findings added {len(opens)}, status {P['fm'].get('status', '').strip()}")


if __name__ == "__main__":
    main()
