"""Writer helper: fixes two things a writer gets wrong by hand, in every hand page of a book.

1. A source quote that holds escaped double quotes is cut to its longest plain piece,
   because a source quote may not hold a double quote.
2. With --perm, a permission name (<word>.<verb> for each word given, like project.write)
   outside backticks and quotes is put in backticks, so the id reader never takes it for an action id.

Run:  python3 tidy.py <book-dir> [--perm word,word] [--verbs read,write,approve,manage]
Prints the files it changed.
"""
import argparse
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import md  # noqa: E402

SKIP = ("generated", "answers", "check", "scripts", "templates")
SRC = re.compile(r'([a-z]+:[^\s:"]+:\d+ )"((?:[^"\\]|\\")*\\"(?:[^"\\]|\\")*)"')


def perm_pattern(words, verbs):
    if not words:
        return None
    return re.compile(r"(?<![`\w.])((?:" + "|".join(map(re.escape, words)) + r")\.(?:" +
                      "|".join(map(re.escape, verbs)) + r"))(?![`\w])")


def fix_perm(line, perm):
    # skip text inside backticks and double quotes
    parts = re.split(r'(`[^`]*`|"[^"]*")', line)
    return "".join(p if p.startswith(("`", '"')) else perm.sub(r"`\1`", p) for p in parts)


def tidy_text(t, perm):
    n = SRC.sub(lambda m: f'{m.group(1)}"{max((x.strip(" ,:{}()") for x in m.group(2).split(chr(92) + chr(34))), key=len)}"', t)
    if not perm:
        return n
    out, fence = [], False
    for ln in n.split("\n"):
        if ln.startswith("```"):
            fence = not fence
        if fence and re.match(r"\s*- [a-z]+:\S+:\d+ ", ln):
            out.append(ln)  # a source line inside a block
        else:
            out.append(fix_perm(ln, perm))
    return "\n".join(out)


def main(argv=None):
    ap = argparse.ArgumentParser(description="Tidy source quotes and permission names in a product book.")
    ap.add_argument("book")
    ap.add_argument("--perm", default="", help="comma list of permission words, like project,admin")
    ap.add_argument("--verbs", default="read,write,approve,manage", help="comma list of permission verbs")
    a = ap.parse_args(argv)
    perm = perm_pattern([w for w in a.perm.split(",") if w], [v for v in a.verbs.split(",") if v])
    for p in md.walk(a.book, skip=SKIP):
        with open(p) as f:
            t = f.read()
        n = tidy_text(t, perm)
        if n != t:
            with open(p, "w") as f:
                f.write(n)
            print("tidied", os.path.relpath(p, a.book))
    return 0


if __name__ == "__main__":
    sys.exit(main())
