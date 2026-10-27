#!/usr/bin/env python3
"""Measure a loop run from its own transcripts, and turn what was slow or costly into evidence rows.

A loop never accepts a slow or costly run as normal (owner's rule, 2026-10-20). This script reads
the main session's transcript (from a start time) and each agent's transcript, and writes:
- a table: per part, turns, tool calls, tokens re-read, output, weighted tokens, minutes;
- evidence rows in `collect.py`'s shape ({id, source, where, what, fix_hint}) for every limit
  passed, which `/improve-loop` groups into issues like any other fault.

    python3 measure_run.py --main <session.jsonl> --since 2026-10-20T11:38:00Z \
        --agent "builder: snippet=<agent>.jsonl" --agent ... --out measure.json

Weighted tokens use API price ratios: re-read 0.1, cache write 1.25, output 5 (of one input token).
"""
import argparse
import collections
import json
import sys
from datetime import datetime

LIMITS = {
    "tool_reply_chars": 20_000,   # one tool reply bigger than this is re-read on every later turn
    "avg_context": 200_000,       # an agent working at this context per turn
    "part_minutes": 15,           # one part running longer than this
    "main_share": 0.30,           # the main thread's share of the run's weighted tokens
    "same_target_reads": 3,       # the same file or record read this many times by one part
}


def when(stamp):
    return datetime.fromisoformat(stamp.replace("Z", "+00:00")).timestamp() if stamp else None


def read_part(path, since=None):
    seen, n = set(), collections.Counter()
    times, replies, targets, names = [], [], collections.Counter(), {}
    for line in open(path, encoding="utf-8", errors="ignore"):
        try:
            e = json.loads(line)
        except ValueError:
            continue
        if not isinstance(e, dict):
            continue
        t = when(e.get("timestamp"))
        if since and t and t < since:
            continue
        if t:
            times.append(t)
        m = e.get("message") if isinstance(e.get("message"), dict) else {}
        content = m.get("content") if isinstance(m.get("content"), list) else []
        if e.get("type") == "assistant":
            for c in content:
                if isinstance(c, dict) and c.get("type") == "tool_use":
                    n["tools"] += 1
                    names[c["id"]] = c["name"].split("__")[-1]
                    target = json.dumps(c.get("input", {}), sort_keys=True)
                    reads = ("Read", "open", "get", "fetch", "read", "inspect", "describe", "search")
                    if names[c["id"]].startswith(reads) and any(
                            k in target for k in ('"file_path"', '"recordIds"', '"workflowId"', '"identifier"')):
                        targets[(names[c["id"]], target[:300])] += 1
            u, mid = m.get("usage"), m.get("id")
            if u and mid not in seen:
                seen.add(mid)
                n["turns"] += 1
                n["read"] += u.get("cache_read_input_tokens", 0) + u.get("input_tokens", 0)
                n["write"] += u.get("cache_creation_input_tokens", 0)
                n["out"] += u.get("output_tokens", 0)
        for c in content:
            if isinstance(c, dict) and c.get("type") == "tool_result" and c.get("tool_use_id") in names:
                replies.append((names[c["tool_use_id"]], len(json.dumps(c.get("content")))))
    n["weighted"] = n["read"] * 0.1 + n["write"] * 1.25 + n["out"] * 5
    n["minutes"] = sum(min(b - a, 600) for a, b in zip(times, times[1:])) / 60
    n["avg_context"] = (n["read"] + n["write"]) // max(n["turns"], 1)
    return n, replies, targets


def measure(parts, since=None):
    """parts: [(name, path, is_main)]. Returns (table rows, evidence rows)."""
    rows, evidence = [], []
    for name, path, is_main in parts:
        n, replies, targets = read_part(path, since if is_main else None)
        rows.append({"part": name, **{k: n[k] for k in ("turns", "tools", "read", "write", "out", "weighted", "minutes", "avg_context")}})

        def add(what, hint):
            evidence.append({"id": f"measure.{len(evidence) + 1}", "source": "measure_run.py", "where": name,
                             "what": what, "fix_hint": hint})
        if n["avg_context"] > LIMITS["avg_context"]:
            add(f"worked at {n['avg_context']:,} tokens of context per turn over {n['turns']} turns",
                "start this part fresh, or give it a smaller brief")
        if n["minutes"] > LIMITS["part_minutes"]:
            add(f"ran {n['minutes']:.0f} min", "split it, run it in parallel, or move the mechanical part to a script")
        big = collections.Counter()
        for tool, size in replies:
            if size > LIMITS["tool_reply_chars"]:
                big[tool] += size
        for tool, size in big.most_common(3):
            add(f"{tool} replies over {LIMITS['tool_reply_chars']:,} characters, {size:,} in all",
                "ask the tool for fewer fields or a short reply; read big results in a script")
        for (tool, target), k in targets.most_common(3):
            if k >= LIMITS["same_target_reads"]:
                add(f"{tool} on the same target {k} times: {target[:120]}", "read it once and keep the answer")
    total = sum(r["weighted"] for r in rows) or 1
    for r in rows:
        r["share"] = r["weighted"] / total
        if r["part"].startswith("main") and r["share"] > LIMITS["main_share"]:
            evidence.append({"id": f"measure.{len(evidence) + 1}", "source": "measure_run.py", "where": r["part"],
                             "what": f"the main thread is {r['share']:.0%} of the run's weighted tokens",
                             "fix_hint": "the main thread only hands out work: move its lookups into pick.py and its follow-ups into new agents"})
    return rows, evidence


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--main", required=True, help="the main session's transcript (.jsonl)")
    ap.add_argument("--since", help="ISO time the run started, for a session that did other work first")
    ap.add_argument("--agent", action="append", default=[], help='"<name>=<transcript path>", one per agent')
    ap.add_argument("--out", help="write {table, evidence} as JSON here")
    a = ap.parse_args(argv)
    parts = [("main thread", a.main, True)] + [(s.split("=", 1)[0], s.split("=", 1)[1], False) for s in a.agent]
    rows, evidence = measure(parts, when(a.since) if a.since else None)
    print(f"{'part':30}{'turns':>6}{'tools':>6}{'re-read':>13}{'output':>9}{'weighted':>10}{'min':>6}{'share':>7}")
    for r in rows:
        print(f"{r['part'][:30]:30}{r['turns']:6}{r['tools']:6}{r['read']:13,}{r['out']:9,}{r['weighted'] / 1e6:9.2f}M{r['minutes']:6.0f}{r['share']:7.0%}")
    print(f"total {sum(r['weighted'] for r in rows) / 1e6:.2f}M weighted; {len(evidence)} slow or costly finding(s)")
    for e in evidence:
        print(f"  {e['id']}  {e['where']}: {e['what']}  -> {e['fix_hint']}")
    if a.out:
        json.dump({"table": rows, "evidence": evidence}, open(a.out, "w"), indent=1)
    return 0


if __name__ == "__main__":
    sys.exit(main())
