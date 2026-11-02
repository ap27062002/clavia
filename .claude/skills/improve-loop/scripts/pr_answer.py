#!/usr/bin/env python3
"""Read a pull request's "found or missed by the book" answer.

Every PR in an app with a product book must say where its work came from: found by the book
(a gap row, a check, a proof), or missed by it (a person, a test or a review found it). A
missed PR must also name the system fix: a product-book issue or PR, a `self-improve` issue,
or a `skills-todo` line.

This file holds the one reader of that answer. Two callers use it:
  - the PR check (templates/pr-check.yml), which refuses a PR with no answer
  - collect.py --prs, which turns each merged "missed" PR into one evidence row

The answer is written in many shapes, so the reader accepts any of them:
  "## Found or missed?" then "**Missed.** ..." on the next line
  "**Found or missed:** found. ..."
  "**Found by the book:** ..." / "Missed by the book (layout) ..."
  "Found by the book, or missed? The book missed it."

    python3 pr_answer.py check --body-file body.md [--author <login>] [--files-file files.txt] [--branch <name>]

Prints the answer and exits 0, or prints what is missing and exits 1. A PR from a bot, one that
changes only files under .claude/, or the skills copy's own PR (branch product-book/update-skills)
is skipped and exits 0.
"""
import argparse
import re
import sys

QUESTION = re.compile(r"\bfound\b.{0,25}?\bmissed\b(\s+by\s+the\s+book)?", re.I)
BY_THE_BOOK = re.compile(r"\b(found|missed)\s+by\s+the\s+book\b", re.I)
WORD = re.compile(r"\b(found|missed)\b", re.I)
MARKUP = re.compile(r"[#*`>]+")
LEADING = re.compile(r"^[\s:?\-—–.!,]+")

SYSTEM_FIX = re.compile(
    r"(product-book/(?:issues|pull)/\d+|product-book#\d+|self-improve|skills-todo)", re.I)

# Files a PR may change and still be skipped: the skills copy every app carries.
COPY_PREFIX = ".claude/"
# The branch the copy Action pushes. Its PR also upgrades the book, so it changes more than
# .claude/, and it is opened with a person's token, so it does not look like a bot's PR.
COPY_BRANCH = "product-book/update-skills"


def _strip(text):
    """The words of a line, without markdown marks or the punctuation left before them."""
    return LEADING.sub("", " ".join(MARKUP.sub(" ", text).split()))


def read_answer(body):
    """{"answer": "found" | "missed" | "unclear" | "none", "text": the answer's words,
    "system_fix": [each link or word that names a system fix]}."""
    lines = (body or "").splitlines()
    # The first line that ANSWERS wins. A line that only mentions the question ("adds the
    # found or missed check") has no found/missed after it; it is noted as "unclear" and the
    # reading goes on, so a mention above the real answer never hides it.
    answer, text = "none", ""
    for i, line in enumerate(lines):
        q = QUESTION.search(line)
        if q:
            rest = _strip(line[q.end():])
            if not rest:
                rest = next((_strip(x) for x in lines[i + 1:] if _strip(x)), "")
            # The answer comes first ("Missed.", "The book missed it", "Mostly found"). A
            # found/missed later in the sentence is prose, not the answer.
            w = WORD.search(" ".join(rest.split()[:4]))
            if w:
                return _result(w.group(1).lower(), rest, body)
            if answer == "none":
                answer, text = "unclear", rest
            continue
        b = BY_THE_BOOK.search(line)
        if b:
            return _result(b.group(1).lower(), _strip(line[b.start():]), body)
    return _result(answer, text, body)


def _result(answer, text, body):
    fixes = sorted({m.group(1) for m in SYSTEM_FIX.finditer(body or "")})
    return {"answer": answer, "text": text[:400], "system_fix": fixes}


def skip_reason(author, files, branch=""):
    """Why a PR needs no answer, or "" when it does."""
    if branch == COPY_BRANCH:
        return f"the skills copy ({COPY_BRANCH})"
    login = (author or "").lower()
    if login.endswith("[bot]") or login.startswith("app/"):
        return f"opened by a bot ({author})"
    if files and all(f.startswith(COPY_PREFIX) for f in files):
        return f"changes only {COPY_PREFIX} files"
    return ""


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    c = sub.add_parser("check", help="refuse a PR body with no found-or-missed answer")
    c.add_argument("--body-file", required=True)
    c.add_argument("--author", default="")
    c.add_argument("--files-file", help="one changed file path per line")
    c.add_argument("--branch", default="", help="the PR's head branch")
    args = ap.parse_args()

    body = open(args.body_file, encoding="utf-8").read()
    files = []
    if args.files_file:
        files = [x.strip() for x in open(args.files_file, encoding="utf-8") if x.strip()]
    why = skip_reason(args.author, files, args.branch)
    if why:
        print(f"skipped: {why}")
        return 0
    r = read_answer(body)
    if r["answer"] in ("none", "unclear"):
        print("This PR does not say if the book found or missed its work.\n"
              "Add a line like one of these to the PR description:\n"
              "  **Found or missed:** found. <the gap row, check or proof that found it>\n"
              "  **Found or missed:** missed. <who found it> System fix: <product-book issue or PR,\n"
              "  a self-improve issue, or a skills-todo line>")
        return 1
    if r["answer"] == "missed" and not r["system_fix"]:
        print("This PR says the book missed its work, but names no system fix.\n"
              "Link a product-book issue or PR, a self-improve issue, or a skills-todo line.")
        return 1
    print(f"{r['answer']}: {r['text'][:120]}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
