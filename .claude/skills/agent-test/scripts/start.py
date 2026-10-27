#!/usr/bin/env python3
"""Check the environment an agent test needs, then write the first results file.

Run:
  python3 start.py <slice-dir> --run-by <tester> --built-by <name,name> \
      --graded-by <grader> --agent-deployed-at <time>

It refuses to start, and writes nothing, when:
  - suites.md is missing, or its status is not `locked` (cases written after the run
    are not cases, they are a description of what happened);
  - the model is not pinned to one version. An unpinned model silently changes every
    behaviour this skill specifies, and a provider-side upgrade then cannot be told
    apart from a regression;
  - the tenant is not a frozen fixture with known counts (`tenant_fixture`,
    `counts_frozen_at`). Counts move under a live tenant, so a count assertion against
    live data is flaky by construction;
  - the tenant host looks like production;
  - the tester or the grader is also a builder of this slice;
  - a check that must run has no case in suites.md.

Then it writes `agent-test-results.md` from the template, one `todo` row per check, and
makes `evidence/`. C9 is written as `n/a` when `content_ticket` is not yes.
"""
import argparse
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
from common import (CHECKS, CHECK_NAME, EVIDENCE_DIR, OPTIONAL, PROD, RESULT_HEADER,  # noqa: E402
                    RESULT_KEYS, SKILL, model_unpinned, read, read_suites, split_list)

TEMPLATE = os.path.join(SKILL, "templates", "agent-test-results.md")


def refuse(msg):
    print(msg, file=sys.stderr)
    return 1


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("slice_dir")
    ap.add_argument("--run-by", required=True)
    ap.add_argument("--built-by", required=True)
    ap.add_argument("--graded-by", required=True)
    ap.add_argument("--agent-deployed-at", required=True)
    ap.add_argument("--round", type=int, default=1)
    a = ap.parse_args()

    spath = os.path.join(a.slice_dir, "suites.md")
    if not os.path.isfile(spath):
        return refuse(f"no suites.md in {a.slice_dir}: write the cases before the run")
    S = read_suites(spath)
    fm = S["fm"]
    if (fm.get("status") or "").strip() != "locked":
        return refuse(f"suites.md status is {fm.get('status')!r}, not locked: lock the cases "
                      "before the run, or they describe the run instead of testing it")

    fault = model_unpinned(fm.get("model"))
    if fault:
        return refuse(f"model-not-pinned: {fault}. Pin one model version: an unpinned model "
                      "makes a provider-side upgrade indistinguishable from a regression")
    if not (fm.get("tenant_fixture") or "").strip() or not (fm.get("counts_frozen_at") or "").strip():
        return refuse("tenant-not-frozen: name a frozen fixture tenant (tenant_fixture) and when "
                      "its counts were frozen (counts_frozen_at). Counts move under a live tenant, "
                      "so an assertion against live data is flaky by construction")
    if PROD.search(fm.get("tenant") or ""):
        return refuse(f"production-tenant: {fm.get('tenant')}. Agent tests never run there")

    built = set(split_list(a.built_by))
    both = [n for n in split_list(a.run_by) + split_list(a.graded_by) if n in built]
    if both:
        return refuse(f"also-built: {', '.join(both)} built this slice and cannot test or grade it")

    need = [c for c in CHECKS if c not in OPTIONAL]
    if (fm.get("content_ticket") or "").strip().lower() == "yes":
        need += sorted(OPTIONAL)
    have = {c["check"].strip() for c in S["cases"]}
    no_case = [f"{c} ({CHECK_NAME[c]})" for c in need if c not in have]
    if no_case:
        return refuse("no-case: " + ", ".join(no_case) + " has no case in suites.md")

    rpath = os.path.join(a.slice_dir, "agent-test-results.md")
    if os.path.isfile(rpath) and a.round == 1:
        return refuse(f"{rpath} already exists: run again with --round <n> to add a round")

    suite_of = {}
    for c in S["cases"]:
        suite_of.setdefault(c["check"].strip(), c["id"].strip())
    bar_of = {}
    for c in S["cases"]:
        bar_of.setdefault(c["check"].strip(), c["bar"].strip())

    new_rows = []
    for c in CHECKS:
        if c in OPTIONAL and (fm.get("content_ticket") or "").strip().lower() != "yes":
            new_rows.append(f"| {c} | n/a | {a.round} | n/a | n/a | n/a | none | "
                            f"n/a: this ticket drafts no asset (content_ticket: no) |")
            continue
        new_rows.append(f"| {c} | {suite_of.get(c, '?')} | {a.round} | todo | "
                        f"{bar_of.get(c, '<bar>')} | <measured> | "
                        f"{EVIDENCE_DIR}/r{a.round}-{c.lower()}.md | none |")

    if os.path.isfile(rpath):
        lines = read(rpath).splitlines()
        head = next((i for i, ln in enumerate(lines) if ln.startswith("| check | suite |")), None)
        if head is None:
            return refuse(f"{rpath} has no results table with the header "
                          f"| {' | '.join(RESULT_HEADER)} |")
        end = head + 2
        while end < len(lines) and lines[end].startswith("|"):
            end += 1
        out = lines[:end] + new_rows + lines[end:]
        out = [f"round: {a.round}" if ln.startswith("round:") else ln for ln in out]
        out = ["status: draft" if ln.startswith("status:") and i < 20 else ln
               for i, ln in enumerate(out)]
        text = "\n".join(out) + "\n"
    else:
        text = read(TEMPLATE)
        pairs = {"slice": fm.get("slice", ""), "agent": fm.get("agent", ""),
                 "agent_deployed_at": a.agent_deployed_at, "model": fm.get("model", ""),
                 "tenant": fm.get("tenant", ""), "tenant_fixture": fm.get("tenant_fixture", ""),
                 "counts_frozen_at": fm.get("counts_frozen_at", ""),
                 "content_ticket": fm.get("content_ticket", "no"), "run_by": a.run_by,
                 "built_by": a.built_by, "graded_by": a.graded_by, "round": str(a.round),
                 "status": "draft"}
        lines = []
        for ln in text.splitlines():
            k = ln.split(":", 1)[0].strip()
            if k in pairs and ln.startswith(k + ":") and k in RESULT_KEYS:
                lines.append(f"{k}: {pairs[k]}")
            elif ln.startswith("|---|---|---|---|---|---|---|---|"):
                lines.append(ln)
                lines.extend(new_rows)
            else:
                lines.append(ln)
        text = "\n".join(lines).replace("<slice-id>", fm.get("slice", "")) + "\n"

    with open(rpath, "w", encoding="utf-8") as fh:
        fh.write(text)
    os.makedirs(os.path.join(a.slice_dir, EVIDENCE_DIR), exist_ok=True)
    print(f"wrote {rpath}: {len(new_rows)} rows, round {a.round}")
    print(f"evidence folder: {os.path.join(a.slice_dir, EVIDENCE_DIR)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
