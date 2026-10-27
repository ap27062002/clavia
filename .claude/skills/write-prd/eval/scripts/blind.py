#!/usr/bin/env python3
"""Copy reader answers to random blind names and remove words that show which book they came from.

Usage:
  python3 blind.py --out RUN/blind --map RUN/hidden/map.json \
      [--reveal WORD ...] [--seed N] [--prefix a] \
      BOOK:READER=PATH [BOOK:READER=PATH ...]

Each answer is given as BOOK:READER=PATH, for example NEW:opus=RUN/raw/new-opus.md.
The answers are shuffled and copied to RUN/blind/a1.md, a2.md, ...
The map (blind name -> book, reader, source file, words replaced) goes to --map.
Keep the map where graders cannot read it.

Words removed: the built-in list below and every --reveal word (pass the book folder
names here), in any case; and every BOOK tag of 2 or more letters, exactly as written.
Each is replaced by "document".
A book's row ids can still hint at its style. The grader prompt tells graders not to guess.
"""
import argparse
import json
import os
import random
import re
import sys

# Words that earlier readers used to name the book or its style.
REVEAL_WORDS = [
    "pilot",
    "rules book", "rule book",
    "entity book", "feature book",
    "design A", "design B", "design C", "design D",
    "write-prd", "PRD sample",
]


def parse_answer(arg):
    if "=" not in arg or ":" not in arg.split("=", 1)[0]:
        sys.exit(f"bad answer argument {arg!r}: use BOOK:READER=PATH")
    label, path = arg.split("=", 1)
    book, reader = label.split(":", 1)
    if not os.path.isfile(path):
        sys.exit(f"answer file not found: {path}")
    return {"book": book, "reader": reader, "source": os.path.abspath(path)}


def reveal_patterns(words, tags):
    """words match in any case; book tags match only as written, so a tag "NEW" leaves "new" alone."""
    out = []
    items = [(w, re.IGNORECASE) for w in set(words)] + [(t, 0) for t in set(tags)]
    # Longest first, so "rules book" is replaced before a shorter word inside it.
    for w, flags in sorted((i for i in items if i[0].strip()), key=lambda i: len(i[0]), reverse=True):
        body = re.escape(w).replace(r"\ ", r"[\s_-]+")
        out.append((w, re.compile(r"(?<![\w-])" + body + r"(?![\w-])", flags)))
    return out


def scrub(text, patterns):
    counts = {}
    for word, pat in patterns:
        text, n = pat.subn("document", text)
        if n:
            counts[word] = n
    return text, counts


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("answers", nargs="+", help="BOOK:READER=PATH")
    ap.add_argument("--out", required=True, help="folder for the blind copies")
    ap.add_argument("--map", required=True, help="where to write the hidden map (JSON)")
    ap.add_argument("--reveal", action="append", default=[], help="another word to remove (repeat)")
    ap.add_argument("--seed", type=int, default=None, help="shuffle seed, to repeat a run exactly")
    ap.add_argument("--prefix", default="a", help="blind name prefix (default a: a1, a2, ...)")
    args = ap.parse_args()

    answers = [parse_answer(a) for a in args.answers]
    words = list(REVEAL_WORDS) + args.reveal
    # A one-letter book tag such as "C" would hit ordinary text, so it is skipped.
    tags = [a["book"] for a in answers if len(a["book"]) >= 2]
    patterns = reveal_patterns(words, tags)

    rng = random.Random(args.seed)
    rng.shuffle(answers)

    os.makedirs(args.out, exist_ok=True)
    os.makedirs(os.path.dirname(os.path.abspath(args.map)), exist_ok=True)
    out_abs = os.path.abspath(args.out)
    map_abs = os.path.abspath(args.map)
    if os.path.commonpath([out_abs, map_abs]) == out_abs:
        sys.exit("the map must not be inside the blind folder: graders read that folder")

    result = {}
    for i, a in enumerate(answers, 1):
        name = f"{args.prefix}{i}"
        with open(a["source"], encoding="utf-8") as fh:
            text = fh.read()
        text, counts = scrub(text, patterns)
        with open(os.path.join(args.out, name + ".md"), "w", encoding="utf-8") as fh:
            fh.write(text)
        result[name] = dict(a, replaced=counts)
        said = ", ".join(f"{w} x{n}" for w, n in counts.items()) or "nothing replaced"
        print(f"{name}.md  <- {a['book']}:{a['reader']}  ({said})")

    with open(args.map, "w", encoding="utf-8") as fh:
        json.dump(result, fh, indent=2)
        fh.write("\n")
    print(f"map written to {args.map} (keep it away from graders)")


if __name__ == "__main__":
    main()
