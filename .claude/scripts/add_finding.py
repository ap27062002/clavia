"""Write one finding, with an id made from its own words.

    python3 <plugin>/scripts/add_finding.py --findings <work>/findings --file <part file name> \
        --word bug --what "<one or two sentences>" [--detail "<sub-bullet>" ...] [--date yyyy-mm-dd]

The id is F-<date>-<6 digits>, never the next free count. A count gave two branches the same next
id, and their merge held one id twice. The same word and words again in that file writes nothing.
Prints the id.
"""
import argparse
import datetime
import glob
import hashlib
import os
import re
import sys


def folder_text(findings_dir):
    """Every .md file in the findings folder, closed/ and logs/ too, as one text."""
    parts = []
    for path in glob.glob(os.path.join(findings_dir, "**", "*.md"), recursive=True):
        with open(path, encoding="utf-8") as fh:
            parts.append(fh.read())
    return "\n".join(parts)


def new_id(date, word, what, text):
    """F-<date>-<6 digits> from the finding's words. A number already in text moves on to the next free one."""
    taken = set(re.findall(rf"\bF-{date}-(\w+)", text))
    n = int(hashlib.sha1(f"{word}\n{what}".encode()).hexdigest(), 16) % 900000 + 100000
    while str(n) in taken:
        n = n + 1 if n < 999999 else 100000
    return f"F-{date}-{n}"


def append(path, line):
    new = not os.path.exists(path)
    with open(path, "a", encoding="utf-8") as fh:
        if new:
            fh.write(f"# Findings: {os.path.basename(path)[:-3]}\n\n")
        fh.write(line + "\n")


def add(findings_dir, file_name, word, what, date, details=()):
    """Returns the finding's id: the old one when this file already holds these words."""
    what = " ".join(what.split())
    path = os.path.join(findings_dir, file_name[:-3] if file_name.endswith(".md") else file_name) + ".md"
    if os.path.exists(path):
        with open(path, encoding="utf-8") as fh:
            same = re.search(rf"^[-*] \*\*{re.escape(word)}\*\* (F-[\d-]+\w+) · {re.escape(what)}$", fh.read(), re.M)
        if same:
            return same.group(1)
    os.makedirs(findings_dir, exist_ok=True)
    fid = new_id(date, word, what, folder_text(findings_dir))
    append(path, "\n".join([f"- **{word}** {fid} · {what}"] + [f"  - {' '.join(d.split())}" for d in details]))
    return fid


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--findings", required=True)
    ap.add_argument("--file", required=True, help="part-4-segments, for-the-owner, unsorted and so on")
    ap.add_argument("--word", required=True, help="bug, gap, mismatch, privacy, access, stale, book-error, code-quality, log")
    ap.add_argument("--what", required=True)
    ap.add_argument("--detail", action="append", default=[])
    ap.add_argument("--date", default=datetime.date.today().isoformat())
    a = ap.parse_args(argv)
    if os.path.basename(a.file) != a.file:
        ap.error("--file is one file name in the findings folder, not a path")
    print(add(a.findings, a.file, a.word, a.what, a.date, a.detail))
    return 0


if __name__ == "__main__":
    sys.exit(main())
