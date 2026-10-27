#!/usr/bin/env python3
"""Turn grader JSON files into the summary table, and say if a book passes.

Usage:
  python3 summarise.py --map RUN/hidden/map.json GRADE.json [GRADE.json ...] \
      [--group old=T1-T5 --group new=T6-T8] [--bar old=0.81 --bar new=0.54] \
      [--invented-fact T7.J1] [--test BOOK] [--out RUN/summary.md]

--map     the map blind.py wrote. An older text map ("f1=NEW book (sonnet)" per line) also works.
--group   which tasks make each group. Default: old=T1-T5, new=T6-T8.
--bar     the lowest average recall a book may have in a group. Default: the rules-book
          baseline from eval3, old=0.81 and new=0.54.
--invented-fact  a key fact that, when a wrong claim goes against it, means an invented action
          (for example T7.J1, "there is no program Archive action"). Repeat for more.
          Graders should list these under invented_actions; this also catches the ones
          they put under wrong_claims instead.
--test    the book under test. The exit code is 1 when it fails.

Recall is worked out again from the facts (yes = 1, partly = 0.5), pooled per group:
sum of found / sum of expected. A note is printed when a grader's own number differs by more than 0.01.
A book passes when, for every group, its average recall over all its readers and graders is at
least the bar, and no invented action was found in any of its answers.
"""
import argparse
import json
import re
import sys
from collections import defaultdict
from decimal import ROUND_HALF_UP, Decimal

SCORE = {"yes": 1.0, "partly": 0.5, "no": 0.0}


def load_map(path):
    with open(path, encoding="utf-8") as fh:
        text = fh.read()
    try:
        data = json.loads(text)
        return {k: {"book": v["book"], "reader": v["reader"]} for k, v in data.items()}
    except json.JSONDecodeError:
        pass
    out = {}
    for line in text.splitlines():
        if "=" not in line:
            continue
        name, label = (s.strip() for s in line.split("=", 1))
        m = re.match(r"(.*?)\s*\(([^)]*)\)\s*$", label)
        book, reader = (m.group(1), m.group(2)) if m else (label, "?")
        out[name] = {"book": book, "reader": reader}
    return out


def parse_group(spec):
    name, rng = spec.split("=", 1)
    tasks = []
    for part in rng.split(","):
        m = re.fullmatch(r"T(\d+)(?:-T?(\d+))?", part.strip())
        if not m:
            sys.exit(f"bad --group {spec!r}")
        a, b = int(m.group(1)), int(m.group(2) or m.group(1))
        tasks += [f"T{i}" for i in range(a, b + 1)]
    return name, tasks


def task_score(task):
    facts = task.get("facts", [])
    found = sum(SCORE.get(str(f.get("found", "no")).lower(), 0.0) for f in facts)
    expected = task.get("expected", len(facts))
    return found, expected, len(facts)


def fact_names(text):
    """'T7.J1', 'Key J1: ...', 'J1/J4: ...' -> {'J1', 'J4', 'T7.J1'}."""
    return set(re.findall(r"\b(?:T\d+\.)?[JK]\d+\b", text or ""))


def invented_for(block, invented_facts):
    found = {}
    for ia in block.get("invented_actions", []) or []:
        found[ia.get("quote", "")] = ia.get("action") or ia.get("why", "")
    for wc in block.get("wrong_claims", []) or []:
        task = wc.get("task", "")
        names = fact_names(f"{wc.get('key', '')} {wc.get('why', '')}")
        for f in invented_facts:
            t, j = f.split(".", 1) if "." in f else ("", f)
            if f in names or (j in names and (not t or t == task)):
                found.setdefault(wc.get("quote", ""), f"{f}: {wc.get('why', '')}")
    return found


def r2(x):
    """Round to 2 places, halves up (0.625 -> 0.63), as the old summaries did."""
    return float(Decimal(repr(x)).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP))


def fmt(x):
    if x is None:
        return "-"
    s = f"{r2(x):.2f}"
    return s[1:] if s.startswith("0.") else s


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("grades", nargs="+")
    ap.add_argument("--map", required=True)
    ap.add_argument("--group", action="append", default=[])
    ap.add_argument("--bar", action="append", default=[])
    ap.add_argument("--invented-fact", action="append", default=[])
    ap.add_argument("--test", help="book under test; exit 1 when it fails")
    ap.add_argument("--out", help="also write the summary to this file")
    args = ap.parse_args()

    names = load_map(args.map)
    groups = dict(parse_group(g) for g in (args.group or ["old=T1-T5", "new=T6-T8"]))
    bars = {"old": 0.81, "new": 0.54}
    for b in args.bar:
        k, v = b.split("=", 1)
        bars[k] = float(v)
    order = list(groups) + ["all"]
    groups["all"] = sorted({t for ts in groups.values() for t in ts}, key=lambda t: int(t[1:]))

    graders = []
    cell = {}  # (blind, grader, group) -> recall
    wrong = defaultdict(list)  # blind -> [count per grader]
    invented = defaultdict(dict)  # blind -> {quote: why}
    warnings = []
    for path in args.grades:
        with open(path, encoding="utf-8") as fh:
            g = json.load(fh)
        gid = g.get("context") or g.get("context_id") or path
        gid = gid.replace("-answers", "")
        graders.append(gid)
        for blind, block in (g.get("per_answer") or {}).items():
            if blind not in names:
                warnings.append(f"{gid}: {blind} is not in the map")
                continue
            by_task = {}
            for t in block.get("tasks", []):
                f, e, n = task_score(t)
                if n != e:
                    warnings.append(f"{gid} {blind} {t.get('t')}: {n} facts listed, expected {e}")
                by_task[t.get("t")] = (f, e)
            for gname, tasks in groups.items():
                f = sum(by_task[t][0] for t in tasks if t in by_task)
                e = sum(by_task[t][1] for t in tasks if t in by_task)
                if e:
                    cell[(blind, gid, gname)] = f / e
                    own_key = {"old": "recall_t1_t5", "new": "recall_t6_t8", "all": "recall_all"}.get(gname, "")
                    own = block.get(own_key, block.get("total_recall") if gname == "all" else None)
                    if isinstance(own, (int, float)) and abs(own - f / e) > 0.01:
                        warnings.append(f"{gid} {blind} {gname}: grader said {own:.3f}, facts give {f / e:.3f}")
            wrong[blind].append(len(block.get("wrong_claims", []) or []))
            for q, why in invented_for(block, args.invented_fact).items():
                invented[blind][q] = why

    used_groups = [gn for gn in order if any(k[2] == gn for k in cell)]
    blinds = sorted({k[0] for k in cell}, key=lambda b: (names[b]["book"], names[b]["reader"]))
    lines = ["# Eval summary", "", f"Graders: {', '.join(graders)}. Recall pooled per group (yes = 1, partly = 0.5).", ""]

    head = ["Reader", "Blind"] + [f"{gn} ({'/'.join(graders)})" for gn in used_groups] + ["All, average", "Wrong claims", "Invented"]
    lines += ["| " + " | ".join(head) + " |", "|" + "---|" * len(head)]
    for b in blinds:
        row = [f"{names[b]['book']} {names[b]['reader']}", b]
        for gn in used_groups:
            row.append(" / ".join(fmt(cell.get((b, g, gn))) for g in graders))
        alls = [cell[(b, g, "all")] for g in graders if (b, g, "all") in cell]
        row.append(f"**{fmt(sum(alls) / len(alls))}**" if alls else "-")
        row.append(" / ".join(str(n) for n in wrong[b]))
        row.append(str(len(invented[b])))
        lines.append("| " + " | ".join(row) + " |")

    books = sorted({names[b]["book"] for b in blinds})
    lines += ["", "## By book (average over readers and graders)", ""]
    head = ["Book"] + used_groups + ["Invented actions", "Verdict"]
    lines += ["| " + " | ".join(head) + " |", "|" + "---|" * len(head)]
    verdicts = {}
    for book in books:
        bb = [b for b in blinds if names[b]["book"] == book]
        row = [book]
        fails = []
        for gn in used_groups:
            vals = [cell[(b, g, gn)] for b in bb for g in graders if (b, g, gn) in cell]
            avg = sum(vals) / len(vals) if vals else None
            row.append(fmt(avg))
            if gn in bars and avg is not None and r2(avg) < bars[gn]:
                fails.append(f"{gn} {fmt(avg)} < {fmt(bars[gn])}")
        n_inv = sum(len(invented[b]) for b in bb)
        row.append(str(n_inv))
        if n_inv:
            fails.append(f"{n_inv} invented action quotes")
        verdicts[book] = fails
        row.append("PASS" if not fails else "FAIL: " + "; ".join(fails))
        lines.append("| " + " | ".join(row) + " |")
    lines += ["", "Bar: " + ", ".join(f"{k} >= {fmt(v)}" for k, v in bars.items() if k in used_groups) + ", and no invented action."]

    if any(invented.values()):
        lines += ["", "## Invented actions", ""]
        for b in blinds:
            for q, why in invented[b].items():
                lines.append(f"- {names[b]['book']} {names[b]['reader']} ({b}): \"{q[:120]}\" - {why[:160]}")
    if warnings:
        lines += ["", "## Notes from the script", ""] + [f"- {w}" for w in warnings]

    text = "\n".join(lines) + "\n"
    print(text)
    if args.out:
        with open(args.out, "w", encoding="utf-8") as fh:
            fh.write(text)
    if args.test:
        if args.test not in verdicts:
            sys.exit(f"--test {args.test!r} is not a book in the map ({', '.join(books)})")
        sys.exit(1 if verdicts[args.test] else 0)


if __name__ == "__main__":
    main()
