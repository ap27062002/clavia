#!/usr/bin/env python3
"""Gate a slice plan against the book.

Six checks, each of which caught a real defect in an earlier plan:

  1. every task names a book id, gap row or registry finding
  2. the plan carries decided.md, so no revision is written from memory
  3. no task calls an answered question open
  4. no task builds against a RETIRED rule id
  5. decided.md itself is not stale
  6. every book id a task cites is one the book declares (or decided.md answers)

Check 4 reads the book folder (`folders.book` in product-book.json) directly, not `decided.md`.
`decided.md` is hand-written, so a snapshot cannot be trusted to know what is retired. A plan once
cited three rule ids the product team had just replaced, and this script exited 0, because it
parsed `decided_rules` and never used it in a failure path. The book itself says what is retired:
a replaced id is moved to that page's `old_ids:` list. That is the source, so check 4 reads it.

Run with --self-test to check the predicates themselves, per the pre-mortem skill's rule that a
scope predicate needs positive AND negative cases before it is trusted.
"""
import re
import sys
import pathlib

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[3] / "scripts"))
import settings  # noqa: E402

SLICE = pathlib.Path(__file__).parent
BOOK = settings.load().folder("book")

# `old_ids: [a.r.b, c.r.d -> c.r.e]` on a book page — every id a change note has replaced, with its live id after `->` when named.
OLD_IDS = re.compile(r"^old_ids:\s*\[([^\]]*)\]", re.M)


LIVE_ID = re.compile(r"^id:\s*([a-z0-9.\-~]+)\s*$", re.M)
# `added: [a.r.b]` in a change block: an id the change brings, live before its page is written
ADDED_IDS = re.compile(r"^added:\s*\[([^\]]*)\]", re.M)


def added_ids(text):
    return {i.strip().strip("`") for group in ADDED_IDS.findall(text) for i in group.split(",") if i.strip()}


def book_ids(book=BOOK):
    """(retired, live) — every id the book has replaced, and every id it still declares.
    Empty when the book is unreadable: this check narrows a plan, so a missing book must not
    invent failures."""
    retired, live = set(), set()
    if not book.is_dir():
        return retired, live
    for page in book.glob("**/*.md"):   # every page, not only part-*/*/
        text = page.read_text()
        for group in OLD_IDS.findall(text):
            retired.update(i.partition("->")[0].strip().strip("`") for i in group.split(",") if i.strip())
        live.update(LIVE_ID.findall(text))
        live.update(added_ids(text))
    return retired, live


def resolves(cited, ids):
    """A plan writes ids in short form — `create.r.max-20` for `task.create.r.max-20` —
    so a cited id matches on a whole-segment suffix, never a partial one."""
    cited = cited.split("~", 1)[0]       # a ripple id is retired when its left side is
    return any(full.split("~", 1)[0] == cited or full.split("~", 1)[0].endswith("." + cited)
               for full in ids)


def dead_pat(rid):
    """Match a retired id however a plan spells it: trailing punctuation, a hyphen broken
    across a line, any case, inside a table cell, a code fence or a jq string. Whole-id
    boundaries only, so a retired id that is a PREFIX of a live one does not fire."""
    return re.compile(r"(?<![A-Za-z0-9.\-])" + re.escape(rid).replace(r"\-", r"-\s*")
                      + r"(?![A-Za-z0-9\-])", re.I)


# "`x` is an `old_id`" — the one phrasing that deliberately quotes a retired id as history.
# The old exemption was any line containing the substring "old_id", so "not an old_id" was a
# free pass.
HISTORY = r"`?{0}`?\s+is an\s+`?old_id"

# A registry finding id starts with the app's short name (`app.slug`), "registry", "plan" or "agent".
_PREFIXES = "|".join(re.escape(x) for x in ("registry", "plan", "agent", settings.load().get("app.slug")) if x)

# A registry finding id starts with the app's short name (`app.slug`), "registry", "plan" or "agent".
_PREFIXES = "|".join(re.escape(x) for x in ("registry", "plan", "agent", settings.load().get("app.slug")) if x)

ID = re.compile(
    r"`?(?:q\.[a-z0-9.\-]+"
    r"|[a-z\-]+\.(?:r|f|l|s|x|history|keep|conflict|reach)\.[a-z0-9.\-]+"
    r"|[a-z\-]+\.[a-z\-]+\.r\.[a-z0-9.\-]+"
    r"|slice\.[a-z0-9.\-]+|seed:[a-z0-9.\-]+|rule-differs:[a-z0-9.\-~]+"
    r"|privacy:[a-z0-9.\-~]+|missing-action:[a-z0-9.\-]+"
    r"|(?:" + _PREFIXES + r")-[a-z0-9\-]+)`?"
)

# The book ids among ID: questions and rule-shaped ids. A gap row or registry finding is not one.
BOOK_ID = re.compile(
    r"(?<![A-Za-z0-9.:\-])(q\.[a-z0-9.\-]+"
    r"|[a-z\-]+\.(?:r|f|l|s|x|history|keep|conflict|reach)\.[a-z0-9.\-]+"
    r"|[a-z\-]+\.[a-z\-]+\.r\.[a-z0-9.\-]+)"
)

# "this question is open" — a claim ABOUT the question's status.
# Deliberately NOT a bare search for "open": "while a draft is open" is a legitimate
# sentence, and "its question was open" is this plan recording its own correction.
CALLS_IT_OPEN = re.compile(
    r"\b(?:is|remains|stays)\s+(?:still\s+)?(?:open|undecided|unknown)\b"
    r"|\bstill\s+(?:open|undecided)\b"
    r"|\b(?:our call|we decide|the agent decides|yet to be decided)\b",
    re.I,
)


def sentences(text):
    return re.split(r"(?<=[.!?])\s+|\n\n", text)


def check(plan, decided, retired=frozenset(), live=frozenset()):
    answered = set(re.findall(r"^\| `(q\.[a-z0-9.\-]+)` \| \*\*answered\*\*", decided, re.M))
    # Any table row whose first cell is a rule-shaped id, backticks optional and whatever
    # follows it. The old pattern demanded a backticked cell AND a bare `x.md` second cell, so
    # four ordinary spellings parsed as ZERO decided rules and the check silently became a no-op.
    decided_rules = set(re.findall(
        r"^\|\s*`?([a-z][a-z0-9.\-]*\.(?:r|f|l|s|x|history|keep|conflict|reach)\.[a-z0-9.\-~]+)`?\s*\|",
        decided, re.M))
    tasks = re.split(r"^### Task ", plan, flags=re.M)[1:]
    fail = []

    for t in tasks:
        name = t.split("\n", 1)[0].strip()
        if not ID.search(t):
            fail.append(f"Task {name}: names no book id, gap row or registry finding")

    if decided and not decided_rules:
        fail.append("decided.md parsed 0 decided rules — the start condition cannot be checked at "
                    "all; regenerate it from the book in the expected table shape")

    if "decided.md" not in plan:
        fail.append("plan.md does not reference decided.md — the answered-questions table is the "
                    "start condition, not an appendix")

    # Scan task bodies only: the plan's history table quotes what earlier revisions got wrong.
    # The claim must be about the QUESTION, so read only from the question id to the end of its
    # clause. "`q.x` is answered: the sweep places while a draft is open" must pass; the open-claim
    # there belongs to the draft, after the colon.
    for t in tasks:
        name = t.split("\n", 1)[0].strip()
        for s in sentences(t):
            for q in answered:
                if q not in s:
                    continue
                clause = re.split(r"[:;]", s[s.index(q) + len(q):], 1)[0]
                if CALLS_IT_OPEN.search(clause):
                    fail.append(f"Task {name}: calls {q} open, but the book has answered it — "
                                f"{q}{clause.strip()[:90]}")

    # 4. the plan may not build against an id the book has retired — anywhere, the Global
    # Constraints block included: that block is what an executor of one task still reads, and
    # three of revision 3's dead citations lived there. A revision that quotes a retired id
    # deliberately as history says so on the line ("`x` is an `old_id`; never quote it").
    # A short citation that also resolves to a live id is live: `delete.r.in-use` is retired on
    # one thing and current on another, and this check narrows, so ambiguity passes.
    lines = plan.splitlines()
    dead = sorted(r for r in retired if not resolves(r, live))
    for rid in dead:
        short = rid.split(".", 1)[1] if rid.count(".") > 2 else rid
        for spelling in {rid, short}:
            if resolves(spelling, live):
                continue          # `delete.r.in-use` is retired on one thing, live on another
            for m in dead_pat(spelling).finditer(plan):
                n = plan.count("\n", 0, m.start()) + 1
                line = lines[n - 1] if n - 1 < len(lines) else ""
                if re.search(HISTORY.format(re.escape(spelling)), line, re.I):
                    continue
                fail.append(f"line {n}: cites `{spelling}`, which the book has retired (it is in "
                            f"an old_ids list and declared nowhere) — build the rule that "
                            f"replaced it")

    # 5. the start condition itself. decided.md is hand-written, so it goes stale the moment a
    # change note lands — and a plan written from a stale snapshot is stale however carefully it
    # was written. This is what made an earlier plan wrong: its snapshot was generated the day before.
    for rule in sorted(decided_rules):
        if resolves(rule, retired) and not resolves(rule, live):
            fail.append(f"decided.md lists `{rule}` as a decided rule, but the book has retired it "
                        f"— regenerate decided.md from the book before editing the plan")

    # 6. a cited book id must exist. A plan once named operations that existed nowhere, from memory.
    if live:
        cited = {m.group(1).rstrip(".-") for t in tasks for m in BOOK_ID.finditer(t)}
        for cid in sorted(cited):
            if not resolves(cid, live | answered) and not resolves(cid, retired):
                fail.append(f"cites `{cid}`, which the book declares nowhere — copy the id from the book page "
                            f"that defines it")
    return tasks, decided_rules, answered, fail


def self_test():
    decided = ("| `q.foo-bar` | **answered** | take the key off | product owner | delete.md |\n"
               "| `task.create.r.max-40` | create.md | dec.2026-10-20.task-forty |\n")
    cases = [
        # (name, plan, must_fail)
        ("positive: a task calls an answered question open",
         "### Task 1: x\n**Book:** `task.r.first-match`\ndecided.md\n"
         "`q.foo-bar` is still open, so this is our call.\n", True),
        ("negative: a draft being open is not a claim about a question",
         "### Task 1: x\n**Book:** `task.r.first-match`\ndecided.md\n"
         "`q.foo-bar` is answered: the sweep keeps placing while a draft is open.\n", False),
        ("negative: recording that an earlier revision called it open",
         "### Task 1: x\n**Book:** `task.r.first-match`\ndecided.md\n"
         "Revision 2 deferred this on the belief that its question was open.\n"
         "`q.foo-bar` is answered.\n", False),
        ("positive: a task with no book id",
         "### Task 1: x\ndecided.md\nJust do the thing.\n", True),
        ("negative: a task citing a registry finding only",
         "### Task 1: x\ndecided.md\nRegistry `registry-cached-count-not-an-oracle` applies.\n", False),
        ("positive: plan without decided.md",
         "### Task 1: x\n**Book:** `task.r.first-match`\n", True),
        ("positive: a task building against a retired rule id",
         "### Task 1: x\ndecided.md\n**Book:** `task.create.r.max-20` (`decided`)\n", True),
        ("positive: the same id in short form, as a plan actually writes it",
         "### Task 1: x\ndecided.md\n**Book:** `create.r.max-20` (`decided`)\n", True),
        ("positive: a retired id in the Global Constraints block, outside every task",
         "## Global Constraints\n- At most 20. `create.r.max-20` (`decided`).\n"
         "### Task 1: x\ndecided.md\n**Book:** `create.r.max-40`\n", True),
        ("negative: the rule that replaced it",
         "### Task 1: x\ndecided.md\n**Book:** `task.create.r.max-40` (`decided`)\n", False),
        ("negative: quoting a retired id deliberately, as history",
         "### Task 1: x\ndecided.md\n**Book:** `task.create.r.max-40`\n"
         "`task.create.r.max-20` is an old_id; never quote it as live.\n", False),
        ("negative: a short id retired on one thing but live on another",
         "### Task 1: x\ndecided.md\n**Book:** `delete.r.in-use`\n", False),
        ("positive: a retired id with trailing punctuation",
         "### Task 1: x\ndecided.md\nBuild the gate against task.create.r.max-20.\n", True),
        ("positive: a retired id with 'not an old_id' on the line",
         "### Task 1: x\ndecided.md\n| `task.create.r.max-20` | create.md | not an old_id |\n", True),
        ("positive: a retired id whose hyphen is broken across a line",
         "### Task 1: x\ndecided.md\n**Book:** `task.create.r.max-\n20` (`decided`)\n", True),
        ("positive: a retired id in a different case",
         "### Task 1: x\ndecided.md\n**Book:** `Segmentation.Create.R.Max-20`\n", True),
        ("positive: a retired id inside a jq string",
         "### Task 1: x\ndecided.md\n**Book:** `create.r.max-40`\n"
         "Gate. `jq -e '.rules | index(\"task.create.r.max-20\")' evidence/1.json`\n", True),
        ("negative: a live id that a retired id is a prefix of",
         "### Task 1: x\ndecided.md\n**Book:** `task.create.r.max-20-approved`\n", False),
        ("positive: decided.md parses zero rules, so the check is a no-op",
         "### Task 1: x\ndecided.md\n**Book:** `create.r.max-40`\n", True,
         "| `q.foo-bar` | **answered** | x | product owner | delete.md |\n"
         "- task.create.r.max-40 is decided in create.md\n"),
        ("positive: decided.md lists a retired rule with no backticks",
         "### Task 1: x\ndecided.md\n**Book:** `create.r.max-40`\n", True,
         "| `q.foo-bar` | **answered** | x | product owner | delete.md |\n"
         "| task.create.r.max-20 | create.md | dec.2026-10-18 |\n"),
        ("positive: decided.md itself lists a retired rule",
         "### Task 1: x\ndecided.md\n**Book:** `create.r.max-40`\n", True,
         "| `q.foo-bar` | **answered** | x | product owner | delete.md |\n"
         "| `task.create.r.max-20` | create.md | dec.2026-10-18.task-twenty |\n"),
        ("positive: a task cites a rule id the book declares nowhere",
         "### Task 1: x\ndecided.md\n**Book:** `task.share.r.cross-workspace`\n", True),
        ("positive: a task cites a question id that is neither in the book nor answered",
         "### Task 1: x\ndecided.md\n**Book:** `task.r.first-match`, `q.made-up-question`\n", True),
    ]
    retired = {"task.create.r.max-20", "other-thing.delete.r.in-use"}
    live = {"task.create.r.max-40", "task.create.r.max-20-approved",
            "task.delete.r.in-use", "task.r.first-match"}
    bad = 0
    for case in cases:
        name, plan, must_fail = case[:3]
        dec = case[3] if len(case) > 3 else decided
        _, _, _, fail = check(plan, dec, retired, live)
        got = bool(fail)
        if got != must_fail:
            bad += 1
            print(f"SELF-TEST FAIL: {name} — expected {'fail' if must_fail else 'pass'}, got {fail}")
        else:
            print(f"ok: {name}")
    new = added_ids("```change\nadded: [task.share, task.share.r.cross-workspace]\n```\n")
    _, _, _, fail = check("### Task 1: x\ndecided.md\n**Book:** `task.share.r.cross-workspace`\n", decided,
                          retired, live | new)
    if fail:
        bad += 1
        print(f"SELF-TEST FAIL: negative: an id the change note adds must pass — got {fail}")
    else:
        print("ok: negative: an id the change note adds")
    print("self-test clean" if not bad else f"{bad} self-test failure(s)")
    return 1 if bad else 0


if __name__ == "__main__":
    if "--self-test" in sys.argv:
        sys.exit(self_test())
    retired, live = book_ids()
    if live and (SLICE / "chg.md").is_file():
        live |= added_ids((SLICE / "chg.md").read_text())
    tasks, decided_rules, answered, fail = check(
        (SLICE / "plan.md").read_text(), (SLICE / "decided.md").read_text(), retired, live
    )
    print(f"{len(tasks)} tasks, {len(decided_rules)} decided rules, {len(answered)} answered "
          f"questions, {len(retired)} retired and {len(live)} live ids in the book")
    for f in fail:
        print("FAIL:", f)
    print("OK" if not fail else f"{len(fail)} problem(s)")
    sys.exit(1 if fail else 0)
