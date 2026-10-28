"""The `judged:` line a fresh review writes: one sha256 over the files it read.

A review judges one version of its files. If a file changes after the review, its hash no longer
matches, and the check that reads the review blocks (plan-tasks P15, make-decisions D16): the
version that ships was never judged.

    python3 <plugin>/scripts/judged.py <file> [<file> ...]      prints  judged: <sha256>

The hash is over each file's name and bytes, sorted by name, so the order of the files and the
folder they are named from do not change it. A missing file is left out.
"""
import hashlib
import os
import sys


def judged(paths):
    h = hashlib.sha256()
    for name, digest in sorted((os.path.basename(p), hashlib.sha256(open(p, "rb").read()).hexdigest())
                               for p in paths if os.path.isfile(p)):
        h.update(f"{name} {digest}\n".encode())
    return h.hexdigest()


def judged_fault(written, paths):
    """None when the review's `judged:` value is the hash of paths now, else a plain fault."""
    command = "python3 <plugin>/scripts/judged.py " + " ".join(paths)
    written = (written or "").strip()
    if not written:
        return f"no judged: line; the reviewer runs '{command}' on the files it read and writes its line"
    now = judged(paths)
    if written != now:
        return (f"the files changed after the review judged them (judged: {written[:12]}, now {now[:12]}); "
                f"the version that ships was never reviewed: run a fresh review. Files: "
                f"{', '.join(os.path.basename(p) for p in paths)}")
    return None


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(__doc__.strip(), file=sys.stderr)
        sys.exit(2)
    print(f"judged: {judged(sys.argv[1:])}")
