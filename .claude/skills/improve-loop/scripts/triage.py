#!/usr/bin/env python3
"""Stage 2 (triage): group evidence rows by ROOT CAUSE, by script-checked rules, agent-judged
grouping.

A person or agent reads `collect.py`'s evidence rows and decides which ones share one cause --
that judgment is not scriptable (CLAUDE.md: "scripts count, agents judge"). What IS scriptable,
and what this file checks, is the shape every cause group must have before it may become a
GitHub issue:

  1. every evidence id a cause names is a real row with real evidence (common.has_evidence) --
     a row with no "where" or an empty/placeholder "what" is refused outright.
  2. the cause's own words (its "cause" field) carry no app-specific word or ticket id
     (common.app_specific_words_in) -- CLAUDE.md: "Write the kind of miss in general words."
  3. a cause names a real "fix_lives_in" (which skill, book part, scan-gaps, CLAUDE.md, a
     repo script/CI, or Atlas setup) and a real "area" for its GitHub label.
  4. two evidence rows naming the same cause slug fold into ONE group -- the group count is
     never "one issue per row."
  5. a cause whose fix lives in a tool we do not own names it as "tool". It goes to the repo
     improve.tool_repos lists that word under. With no such repo it is "unroutable", never
     filed in our own repo.

Input shape (causes.json), written by the triaging agent:

    {"causes": [{"slug": "...", "cause": "<general words>", "fix_lives_in": "...",
                 "area": "...", "evidence_ids": ["todo.1", "design-loop.md:...:1"],
                 "tool": "<only when the fix lives in a tool we do not own>"}]}

    python3 triage.py --evidence evidence.json --causes causes.json

Exit 1 if any cause fails a check; prints the refusals and, on success, the grouped causes
ready for `dedupe.py`.

Also reports the remainder: evidence rows this run's causes do not cover and that write_back.py
has never marked with an issue link. Nothing before this read that count across runs, so rows
raised by a run that never reached this step piled up in `notes/skills-todo.md` forever,
invisible to every later run and every person (#844).
"""
import argparse
import json
import re
import sys

import common

OLDEST_FIRST = 5
_TRAILING_NUMBER = re.compile(r"\.(\d+)$")


def load(p):
    with open(p, encoding="utf-8") as fh:
        return json.load(fh)


def by_id(evidence):
    return {r["id"]: r for r in evidence["rows"]}


def _order_key(row):
    """Numeric-tailed ids (todo.1, todo.2, ...) sort oldest-first by number; anything else
    (a pilot-derived id, with no run order to read) sorts after them, by its own text."""
    m = _TRAILING_NUMBER.search(row["id"])
    return (0, int(m.group(1))) if m else (1, row["id"])


def remainder(evidence, ok_causes):
    """Rows no cause filed THIS run covers, and that carry no issue link yet (write_back.py
    never ran for them) -- the backlog `collect.py` sees every run and no run has reported
    (#844)."""
    covered = {eid for c in ok_causes for eid in c["evidence_ids"]}
    out = [r for r in evidence["rows"]
           if r["id"] not in covered and "-> #" not in str(r.get("fix_hint", ""))]
    out.sort(key=_order_key)
    return out


def check_causes(causes, evidence_by_id):
    """Returns (ok_causes, problems). Each ok cause gets its evidence rows attached."""
    problems = []
    ok = []
    seen_ids = set()
    slugs = [c["slug"] for c in causes]
    for c in causes:
        slug = c["slug"]
        dupe_slugs = [s for s in slugs if s == slug]
        if len(dupe_slugs) > 1 and causes.index(c) != slugs.index(slug):
            continue  # the second+ dict with the same slug is folded into the first below
        group = [cc for cc in causes if cc["slug"] == slug]
        evidence_ids = sorted({eid for cc in group for eid in cc["evidence_ids"]})
        rows = []
        bad_ids = []
        for eid in evidence_ids:
            row = evidence_by_id.get(eid)
            if row is None:
                bad_ids.append(f"{eid}: no such evidence row")
                continue
            if not common.has_evidence(row):
                bad_ids.append(f"{eid}: no real evidence (empty where/what, or a placeholder)")
                continue
            rows.append(row)
        if bad_ids:
            problems.append({"slug": slug, "problem": "evidence", "detail": bad_ids})
            continue
        tool = c.get("tool", "").strip()
        if tool:
            trackers = [r for r, words in common.TOOL_REPOS.items() if tool in words]
            if not trackers or (c.get("repo") and c["repo"] not in trackers):
                problems.append({"slug": slug, "problem": "unroutable", "detail": [
                    f"no tracker for the tool '{tool}'" + (f" is {c['repo']}" if c.get("repo") else "")
                    + "; add its repo to improve.tool_repos in product-book.json, with the word "
                    f"'{tool}', or report it to the tool's owner by hand. It is never filed in our repo."]})
                continue
            c = {**c, "repo": c.get("repo") or trackers[0]}
        repo = c.get("repo") or common.default_repo(c)
        if repo not in common.TOOL_REPOS:
            problems.append({"slug": slug, "problem": "unknown repo", "detail": [repo, *common.TOOL_REPOS]})
            continue
        app_words = [w for w in common.app_specific_words_in(c.get("cause", "")) if w not in common.TOOL_REPOS[repo]]
        if app_words:
            problems.append({"slug": slug, "problem": "app-specific words in cause text",
                              "detail": app_words})
            continue
        if not c.get("fix_lives_in", "").strip():
            problems.append({"slug": slug, "problem": "no fix_lives_in", "detail": []})
            continue
        if not c.get("area", "").strip():
            problems.append({"slug": slug, "problem": "no area", "detail": []})
            continue
        seen_ids |= set(evidence_ids)
        ok.append({**c, "repo": repo, "evidence_ids": evidence_ids, "evidence": rows})
    return ok, problems


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--evidence", required=True)
    ap.add_argument("--causes", required=True)
    args = ap.parse_args()
    evidence = load(args.evidence)
    causes = load(args.causes)["causes"]
    ok, problems = check_causes(causes, by_id(evidence))
    rem = remainder(evidence, ok)
    print(json.dumps({
        "causes": ok,
        "problems": problems,
        "remainder_count": len(rem),
        "remainder_oldest": [r["id"] for r in rem[:OLDEST_FIRST]],
    }, indent=2))
    sys.exit(1 if problems else 0)


if __name__ == "__main__":
    main()
