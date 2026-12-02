#!/usr/bin/env python3
"""Counts the 6 health numbers of an app repo, and compares them with the last saved count.

    python3 health.py <repo>                    print the numbers and the change since the last saved count
    python3 health.py <repo> --save             also save them as a row of <book>/data/health.json
    python3 health.py <repo> --days 14 --today 2026-12-02 --json
    python3 health.py <repo> --prs <file> --history <file>     also count ticket and PR times

--prs is the reply of `gh pr list --state merged --json number,title,createdAt,mergedAt`.
--history is {"<ticket key>": <the tracker's issue_history reply for it>}; only its statusId rows are read.
Times are read from the tracker and GitHub, never stored twice (builder/data-shape.md).

Run it on a checkout of the branch to count (main). The folders come from the repo's product-book.json.

The 6 numbers, each counted from one place:
1. ticket and PR times, from --prs and --history:
   a. minutes from a ticket's first move to the in-dev status (atlas.statuses.in-dev) to the first merged PR
      that names its key (atlas.ticket_prefix). The odd ones are counted, never dropped: no move to in-dev,
      and a PR opened before the move. This is when a status was set, not when work began: on LB-1028 it
      read 2 h 40 m against 4 h 02 m measured from the session.
   b. minutes from PR opened to merged, for every merged PR in the window.
2. two-way questions a person answered: answers.json rows in the window whose question is a two-way door.
   An agent may decide a two-way door, so each one is a question a person did not need to answer.
3. code PRs that change the book in the same PR: squash-merged commits in the window (a "(#n)" in the
   subject) that touch the frontend or backend folders, and how many of them also touch the book.
4. rules proven in the last 7 days: rules whose proof row passes now and ran in the last 7 days.
   With no run at all in runs.json, it is not counted.
5. one-way questions open, by level.
6. lessons: written in the window, and open, filed and fixed in all.
A number with nothing to count from says so. It is never shown as 0.

A saved row also holds `book`: the state of every rule that needs a test, and the open questions and
gaps, on that day (book_state). book_site.py reads these rows as the history its dashboard draws:
rules proven each day, what turned red since yesterday, open questions and gaps each week. The nightly
run saves one row each night (lead-loop N4), so the history grows by itself.
"""
import datetime
import json
import os
import re
import statistics
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "..", "..", "..", "scripts"))
import data  # noqa: E402
import md  # noqa: E402
import parse  # noqa: E402
import render  # noqa: E402
import settings  # noqa: E402

PR_SUBJECT = re.compile(r"\(#\d+\)")

# (label, how to read it from the numbers, which way is better). None means not counted.
VIEWS = [
    ("in-dev to first PR, minutes (median)", lambda n: n["ticket_times"]["median"], "down"),
    ("PR opened to merged, minutes (median)", lambda n: n["pr_open_to_merge"]["median"], "down"),
    ("two-way questions a person answered", lambda n: n["two_way_answered_by_people"], "down"),
    ("code PRs that change the book (%)", lambda n: _pct(n["code_prs"]["with_book"], n["code_prs"]["all"]), "up"),
    ("backend PRs that change the book (%)",
     lambda n: _pct(n["code_prs"]["backend_with_book"], n["code_prs"]["backend"]), "up"),
    ("rules proven in the last 7 days", lambda n: n["rules_proven_7_days"]["proven"], "up"),
    ("one-way questions open (main)", lambda n: n["one_way_open"]["main"], "down"),
    ("one-way questions open (edge)", lambda n: n["one_way_open"]["edge"], "down"),
    ("lessons open", lambda n: n["lessons"]["open"], "down"),
    ("lessons fixed", lambda n: n["lessons"]["fixed"], "up"),
]


def _pct(part, whole):
    return None if not whole else round(100 * part / whole)


def _under(path, folders):
    return any(path == f or path.startswith(f.rstrip("/") + "/") for f in folders)


# ---- the counts -----------------------------------------------------------------------------

def code_prs(commits, book, frontend, backend):
    """commits: [(subject, [paths])]. Paths are relative to the repo root."""
    out = {"all": 0, "with_book": 0, "backend": 0, "backend_with_book": 0}
    for subject, paths in commits:
        if not PR_SUBJECT.search(subject):
            continue
        is_backend = any(_under(p, backend) for p in paths)
        if not (is_backend or any(_under(p, frontend) for p in paths)):
            continue
        has_book = any(_under(p, [book]) for p in paths)
        out["all"] += 1
        out["with_book"] += has_book
        out["backend"] += is_backend
        out["backend_with_book"] += is_backend and has_book
    return out


def git_commits(repo, since):
    text = subprocess.run(["git", "-C", repo, "log", "HEAD", f"--since-as-filter={since}", "--no-merges", "--name-only",
                           "--format=@@%s"], capture_output=True, text=True, check=True).stdout
    commits = []
    for line in text.splitlines():
        if line.startswith("@@"):
            commits.append((line[2:], []))
        elif line.strip() and commits:
            commits[-1][1].append(line.strip())
    return commits


def _time(value):
    if isinstance(value, (int, float)):
        return datetime.datetime.fromtimestamp(value / 1000, datetime.timezone.utc)
    return datetime.datetime.fromisoformat(value.replace("Z", "+00:00"))


def _median(values):
    return round(statistics.median(values)) if values else None


def merged_in(prs, since):
    return [p for p in prs or [] if p.get("mergedAt") and p["mergedAt"][:10] >= since]


def pr_open_to_merge(prs, since):
    if prs is None:
        return {"prs": 0, "median": None}
    mins = [(_time(p["mergedAt"]) - _time(p["createdAt"])).total_seconds() / 60 for p in merged_in(prs, since)]
    return {"prs": len(mins), "median": _median(mins)}


def ticket_times(prs, history, prefix, in_dev, since):
    """In-dev to the first merged PR naming the key, for each key in history."""
    out = {"tickets": 0, "median": None, "no_in_dev": 0, "pr_before_in_dev": 0, "no_pr": 0}
    if prs is None or history is None or not prefix or not in_dev:
        return out
    key_shape = re.compile(r"\b%s-\d+\b" % re.escape(prefix.rstrip("-")))
    first_pr = {}
    for p in merged_in(prs, since):
        for key in key_shape.findall(p["title"]):
            if key not in first_pr or p["createdAt"] < first_pr[key]:
                first_pr[key] = p["createdAt"]
    mins = []
    for key, reply in sorted(history.items()):
        moves = sorted(_time(r["occurredAt"]) for r in (reply or {}).get("rows", [])
                       if r.get("field") == "statusId" and r.get("newValue") == in_dev)
        if key not in first_pr:
            out["no_pr"] += 1
        elif not moves:
            out["no_in_dev"] += 1
        elif _time(first_pr[key]) < moves[0]:
            out["pr_before_in_dev"] += 1
        else:
            mins.append((_time(first_pr[key]) - moves[0]).total_seconds() / 60)
    out["tickets"], out["median"] = len(mins), _median(mins)
    return out


def two_way_answered(B, answers, since):
    return sum(1 for a in answers
               if a["date"] >= since and (B["questions"].get(a["question"]) or {}).get("door") == "two-way")


def rules_proven(B, proofs, runs, today, days=7):
    start = (datetime.date.fromisoformat(today) - datetime.timedelta(days=days)).isoformat()
    rules = {rid for rid, rule in B["rules"].items() if not parse.is_removed(B, rule)}
    if not runs:
        return {"rules": len(rules), "proven": None}
    proven = set()
    for row in proofs:
        recent = any(r["proof"] == row["id"] and r["time"][:10] >= start for r in runs)
        if recent and render.result_of(B, row, runs) == "pass":
            proven.update(render.common.rules_of_row(B, render.book_row(row)))
    return {"rules": len(rules), "proven": len(proven & rules)}


def one_way_open(B):
    """Open one-way questions, by level, counted as render.py counts them: an edge question only once its
    feature's main questions are answered."""
    out = {"main": 0, "edge": 0}
    pages = render.levels.feature_pages(B)
    for q in B["questions"].values():
        if q.get("door") != "one-way" or q.get("status") == "answered":
            continue
        level = render.levels.question_level(q)
        features = render.levels.question_features(B, q, pages)
        if not features or any(level in render.levels.open_levels(B, f, pages) for f in features):
            out[level] += 1
    return out


# a rule's state, worst first. The dashboard and every saved row use these words.
STATES = ("fail", "wait", "test", "run", "pass")


def book_state(B, book):
    """The state of every rule that needs a test, by feature, and the open questions and gaps.

    fail: a confirmed gap on the rule, or a proof row of it fails. wait: an open question blocks it, or it
    has no proof row while its feature has an open main question. test: no proof row, or a draft or stale
    one. run: an agreed row that never ran. pass: an agreed row that passes. The worst state wins."""
    pages = render.levels.feature_pages(B)
    proofs, runs, gaps = data.load(book, "proofs"), data.load(book, "runs"), data.load(book, "gaps")
    rules = {rid: None for rid in B["rules"] if render.common.needs_row(B, rid, pages)}

    def worse(rid, state):
        if rid in rules and (rules[rid] is None or STATES.index(state) < STATES.index(rules[rid])):
            rules[rid] = state

    for row in proofs:
        state, result = render.state_of(B, row), render.result_of(B, row, runs)
        s = "test" if state in ("draft", "stale") else {"fail": "fail", "pass": "pass"}.get(result, "run")
        for rid in render.common.rules_of_row(B, render.book_row(row)):
            worse(rid, s)
    open_gaps = sorted(g["id"] for g in gaps if g["status"] == "confirmed")
    for g in gaps:
        if g["status"] == "confirmed":
            worse(g["book_id"], "fail")
    open_q, open_main = [], set()
    for qid, q in B["questions"].items():
        if (q.get("status") or "").strip() != "open":
            continue
        open_q.append(qid)
        for rid in md.as_list(q.get("blocks")):
            worse(rid, "wait")
        if render.levels.question_level(q) == "main":
            open_main.update(render.levels.question_features(B, q, pages))
    feature = {rid: render.levels.feature_of_block(B, rid, pages) for rid in rules}
    for rid in rules:
        if rules[rid] is None:
            rules[rid] = "wait" if feature[rid] in open_main else "test"
    return {"rules": len(rules), "not_passing": {r: s for r, s in sorted(rules.items()) if s != "pass"},
            "open_questions": sorted(open_q), "open_gaps": open_gaps,
            "_feature": feature}


def lessons(rows, since):
    out = {"written": sum(1 for r in rows if r["date"] >= since)}
    for status in ("open", "filed", "fixed"):
        out[status] = sum(1 for r in rows if r["status"] == status)
    return out


def count(repo, days=14, today=None, prs=None, history=None):
    """{"id", "date", "since", "numbers"} for the repo as checked out now."""
    today = today or datetime.date.today().isoformat()
    since = (datetime.date.fromisoformat(today) - datetime.timedelta(days=days)).isoformat()
    s = settings.load(repo)
    root = str(s.repo_root) if s.path else os.path.abspath(repo)
    book_name = (s.folder_names("book") or ["prd"])[0]
    book = os.path.join(root, book_name)
    B = parse.parse(book)
    load = lambda kind: data.load(book, kind)  # noqa: E731
    numbers = {
        "ticket_times": ticket_times(prs, history, s.get("atlas.ticket_prefix"), s.get("atlas.statuses.in-dev"), since),
        "pr_open_to_merge": pr_open_to_merge(prs, since),
        "two_way_answered_by_people": two_way_answered(B, load("answers"), since),
        "code_prs": code_prs(git_commits(root, since), book_name, s.folder_names("frontend"), s.folder_names("backend")),
        "rules_proven_7_days": rules_proven(B, load("proofs"), load("runs"), today),
        "one_way_open": one_way_open(B),
        "lessons": lessons(load("lessons"), since),
    }
    state = book_state(B, book)
    state.pop("_feature")
    return {"id": f"health.{today}", "date": today, "since": since, "numbers": numbers, "book": state}, book


# ---- the page -------------------------------------------------------------------------------

def table(now, last):
    out = [f"Health of the last {(datetime.date.fromisoformat(now['date']) - datetime.date.fromisoformat(now['since'])).days} "
           f"days ({now['since']} to {now['date']})", "",
           f"| number | now | last count{' (' + last['date'] + ')' if last else ''} | change |", "|---|---|---|---|"]
    for label, read, better in VIEWS:
        a = read(now["numbers"])
        b = read(last["numbers"]) if last else None
        if a is None:
            change = "not counted"
        elif b is None:
            change = "first count"
        elif a == b:
            change = "same"
        else:
            good = (a < b) == (better == "down")
            change = f"{'+' if a > b else ''}{a - b} ({'better' if good else 'worse'})"
        out.append(f"| {label} | {'not counted' if a is None else a} | {'' if b is None else b} | {change} |")
    n = now["numbers"]
    proven = n["rules_proven_7_days"]
    out += ["", f"{n['code_prs']['with_book']} of {n['code_prs']['all']} code PRs changed the book in the same PR. "
                + (f"{proven['proven']} of {proven['rules']} rules were proven by a run in the last 7 days."
                   if proven["proven"] is not None else "No proof run is saved yet, so no rule counts as proven."),
            f"Ticket times: {n['ticket_times']['tickets']} tickets counted; left out {n['ticket_times']['no_in_dev']} with no "
            f"move to in-dev, {n['ticket_times']['pr_before_in_dev']} with a PR opened before it, "
            f"{n['ticket_times']['no_pr']} with no merged PR in the window."]
    return "\n".join(out) + "\n"


def main(argv=None):
    argv = list(sys.argv[1:] if argv is None else argv)
    opts = {"--days": "14", "--today": None, "--prs": None, "--history": None}
    flags = set()
    args = []
    i = 0
    while i < len(argv):
        if argv[i] in opts:
            opts[argv[i]] = argv[i + 1]
            i += 2
            continue
        if argv[i] in ("--save", "--json"):
            flags.add(argv[i])
        else:
            args.append(argv[i])
        i += 1
    if len(args) != 1:
        print("usage: health.py <repo> [--days N] [--today YYYY-MM-DD] [--prs <file>] [--history <file>] [--save] [--json]",
              file=sys.stderr)
        return 2
    try:
        read = lambda path: json.load(open(path)) if path else None  # noqa: E731
        now, book = count(args[0], int(opts["--days"]), opts["--today"], read(opts["--prs"]), read(opts["--history"]))
        saved = [r for r in data.load(book, "health") if r["date"] < now["date"]]
        last = max(saved, key=lambda r: r["date"]) if saved else None
        if "--save" in flags:
            data.set_row(book, "health", now)
    except data.DataError as e:
        print(f"refused: {e}", file=sys.stderr)
        return 1
    print(json.dumps(now, indent=1) if "--json" in flags else table(now, last), end="")
    return 0


if __name__ == "__main__":
    sys.exit(main())
