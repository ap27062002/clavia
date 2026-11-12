"""The `judged:` line a fresh review writes: one sha256 over the files it read.

A review judges one version of its files. If a file changes after the review, its hash no longer
matches, and the check that reads the review blocks (plan-tasks P15, make-decisions D16): the
version that ships was never judged.

    python3 <plugin>/scripts/judged.py <file> [<file> ...]      prints  judged: <sha256>

The hash is over each file's name and bytes, sorted by name, so the order of the files and the
folder they are named from do not change it. A missing file is left out.
The `skill_version:` line is left out too. It says which skills made the file, not what the file
says, and each step writes it last, after the review (LINE.md). With it in the hash, the stamp
alone made D16 and P15 say the shipped version was never reviewed (#233).
A `judged:` line written before #233 is a hash of the whole files, stamp and all. It still counts,
so a review that was right before this change is not stale after it.
"""
import hashlib
import os
import re
import sys

STAMP = re.compile(rb"^skill_version:.*\n", re.M)   # check-today/scripts/skill_version.py writes it


def content(path, whole=False):
    """The bytes a review judges: the file without its skill_version line (whole: every byte, as before #233)."""
    text = open(path, "rb").read()
    if whole:
        return text
    text = STAMP.sub(b"", text)
    return text[len(b"---\n---\n"):] if text.startswith(b"---\n---\n") else text   # a stamp-only front matter


def judged(paths, whole=False):
    h = hashlib.sha256()
    for name, digest in sorted((os.path.basename(p), hashlib.sha256(content(p, whole)).hexdigest())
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
    if written not in (now, judged(paths, whole=True)):
        return (f"the files changed after the review judged them (judged: {written[:12]}, now {now[:12]}); "
                f"the version that ships was never reviewed: run a fresh review. Files: "
                f"{', '.join(os.path.basename(p) for p in paths)}")
    return None


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(__doc__.strip(), file=sys.stderr)
        sys.exit(2)
    print(f"judged: {judged(sys.argv[1:])}")
