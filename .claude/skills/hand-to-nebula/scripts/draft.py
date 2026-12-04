"""Write the first draft of nebula-brief.md for one slice.

Run:  python3 draft.py <slice-dir> --book <book-dir> [--force]

It reads <slice-dir>/tasks.md and chg.md (if there), and the book, with the slice's proofs in <book>/data/proofs.json.
It picks the UnifyApps Headless agent of each task from its entity, groups the tasks into one
brief per agent call, puts the briefs in build order, and copies in every book row
and proof each brief must quote, word for word.
It also copies each row of <work>/tool-limits.md whose tool the brief's agent uses into its care table.
It leaves "<fill: ...>" marks where an agent must think: how to read each row for
this build, what to take care of, what not to touch, and the read-back to return.
check.py fails while any mark is left.
"""
import argparse
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
from common import (AGENT_FOR_ENTITY, CARES, CARE_WORDS, KEEP_AS_IS, READS_OF_AGENT, SIDES_OF_AGENT,  # noqa: E402
                    TEST_KIND_OF_AGENT, BookText, cell, entity_kind, limit_care, limits_for, read_limits,
                    read_proofs, read_tasks, test_agents)

AGENT_ORDER = ["ua:fde-agent", "ua:automation-agent", "ua:agent-builder", "ua:app-agent",
               "ua:code-app-agent", "ua:page-reviewer", "ua:test-author-agent"]


def pick_test_agent(t, proof_tests):
    """(agent, error) for a test task. The agent the tasks.md row names wins, when the proof can use it.
    With no agent named, plan-tasks' test_agents picks it; a proof that needs both agents is sent back."""
    picks = list(dict.fromkeys(a for p in t["proofs"] for a in test_agents(**proof_tests.get(p, {}))))
    picks = picks or test_agents("")
    if t["agent"]:
        if t["agent"] in picks:
            return t["agent"], None
        return None, (f"{t['id']}: tasks.md names {t['agent']}, but its proof needs {' or '.join(picks)}. "
                      f"plan-tasks fixes the agent.")
    if len(picks) == 1:
        return picks[0], None
    return None, (f"{t['id']}: its proof needs both {' and '.join(picks)}, and tasks.md names no agent. "
                  f"plan-tasks makes one test task per agent, or names the automation agent.")


def plan(tasks, proof_tests=None):
    """Pick each task's agent, its wave and its brief. Stops when a task cannot be placed.
    A test task goes to the agent tasks.md names; with none named, to the agent its proof needs."""
    proof_tests = proof_tests or {}
    errors, by_id = [], {t["id"]: t for t in tasks}
    for t in tasks:
        kind = entity_kind(t["entity"])
        if kind not in AGENT_FOR_ENTITY:
            errors.append(f"{t['id']}: entity '{t['entity']}' has no kind UnifyApps Headless builds ({', '.join(AGENT_FOR_ENTITY)})")
            continue
        if kind == "test":
            agent, err = pick_test_agent(t, proof_tests)
            if err:
                errors.append(err)
                continue
            t["agent"], t["nkind"] = agent, TEST_KIND_OF_AGENT[agent]
        else:
            t["agent"], t["nkind"] = AGENT_FOR_ENTITY[kind]
        if t["side"] not in SIDES_OF_AGENT[t["agent"]] or (kind == "test") != (t["side"] == "test"):
            errors.append(f"{t['id']}: side '{t['side']}' but entity kind '{kind}' is built by {t['agent']} "
                          f"({', '.join(sorted(SIDES_OF_AGENT[t['agent']]))}). Split the task in plan-tasks.")
        for n in t["needs"]:
            if n not in by_id:
                errors.append(f"{t['id']}: needs {n}, which tasks.md does not have")
    if errors:
        sys.exit("Send these back to plan-tasks:\n  " + "\n  ".join(errors))
    # a task runs in the wave after every task of another agent (or another side) it needs;
    # a task of the same agent and side may share the wave, because one agent does its list in order
    wave = {t["id"]: 1 for t in tasks}
    for _ in range(len(tasks) + 1):
        moved = False
        for t in tasks:
            for n in t["needs"]:
                same = by_id[n]["agent"] == t["agent"] and by_id[n]["side"] == t["side"]
                w = wave[n] + (0 if same else 1)
                if w > wave[t["id"]]:
                    wave[t["id"]], moved = w, True
        if not moved:
            break
    else:
        sys.exit("tasks.md: the needs make a loop. Send it back to plan-tasks.")
    groups = {}
    for t in tasks:
        # test briefs come after build briefs; one test brief holds one test task
        key = (wave[t["id"]], t["side"] == "test", AGENT_ORDER.index(t["agent"]), t["agent"],
               t["entity"] if t["agent"] == "ua:code-app-agent" else "",
               t["id"] if t["side"] == "test" else "")
        groups.setdefault(key, []).append(t)
    briefs = []
    for n, key in enumerate(sorted(groups), 1):
        briefs.append({"id": f"brief.{n}", "wave": key[0], "agent": key[3], "tasks": groups[key],
                       "side": groups[key][0]["side"]})
    home = {t["id"]: b["id"] for b in briefs for t in b["tasks"]}
    for b in briefs:
        b["waits_on"] = sorted({home[n] for t in b["tasks"] for n in t["needs"] if home[n] != b["id"]},
                               key=lambda x: int(x.split(".")[1]))
        b["proofs"] = list(dict.fromkeys(p for t in b["tasks"] for p in t["proofs"]))
        # the person's answers (tasks.md 'waits on') the brief's tasks wait for
        b["questions"] = list(dict.fromkeys(q for t in b["tasks"] for q in t.get("waits_on", [])))
    return briefs


def think_rows(b, book):
    rows, seen = [], set()
    for t in b["tasks"]:
        for r in t["rows"]:
            if r in seen:
                continue
            seen.add(r)
            q = book.quote(r) or "NOT IN THE BOOK OR THE CHANGE NOTE"
            rows.append((r, "build", q, f"<fill: what {r} means for {t['id']}>"))
    for t in b["tasks"]:
        for k in book.keep_rows_for(t["rows"]):
            if k not in seen:
                seen.add(k)
                rows.append((k, "keep", book.quote(k), KEEP_AS_IS))
    return rows


def write(slice_dir, book_dir, briefs, tasks, proofs, book, limits=()):
    sid = os.path.basename(os.path.abspath(slice_dir).rstrip(os.sep))
    out = ["---", f"id: nebula-brief.{sid.removeprefix('slice.')}", "kind: nebula-brief", f"slice: {sid}",
           f"book: {book_dir}", "status: draft", "---", "",
           f"# UnifyApps Headless briefs: {sid}", "",
           "One ## heading per UnifyApps Headless agent call. Send them wave by wave. A brief waits for every brief it names.",
           "Build briefs (side backend or frontend) go to UnifyApps Headless now, before release-to-test (S7). "
           "Test briefs (side test) go after S7 has put the build on the test tenant.", "",
           "**Build order**", "", "| wave | brief | agent | side | tasks | waits on |", "|---|---|---|---|---|---|"]
    for b in briefs:
        out.append(f"| {b['wave']} | {b['id']} | {b['agent']} | {b['side']} | "
                   f"{', '.join(t['id'] for t in b['tasks'])} | {', '.join(b['waits_on']) or 'nothing'} |")
    out += ["", "**Every task and its brief**", "", "| task | side | brief |", "|---|---|---|"]
    home = {t["id"]: b["id"] for b in briefs for t in b["tasks"]}
    for t in tasks:
        out.append(f"| {t['id']} | {t['side']} | {home[t['id']]} |")
    out.append("")
    for b in briefs:
        out += [f"## {b['id']} · <fill: what this call builds, in plain words>", "", "```brief", f"id: {b['id']}",
                f"agent: {b['agent']}", f"side: {b['side']}", f"wave: {b['wave']}",
                f"tasks: [{', '.join(t['id'] for t in b['tasks'])}]", f"proofs: [{', '.join(b['proofs'])}]",
                f"waits_on: [{', '.join(b['waits_on'])}]"]
        if b["questions"]:
            out.append(f"questions: [{', '.join(b['questions'])}]")
        out += ["```", "",
                "### What to build", "", "| task | nebula kind | entity | done when |", "|---|---|---|---|"]
        for t in b["tasks"]:
            out.append(f"| {t['id']} | {t['nkind']} | {cell(t['entity'])} | <fill: done when, from: {cell(t['task'])}> |")
        for t in b["tasks"]:
            if t.get("waits_on"):
                out += ["", f"{t['id']} waits on the person's answer to {', '.join(t['waits_on'])}. "
                        f"Do not build it until the answer is in the book."]
        out += ["", "### How to think about it", "",
                "| id | role | text in the book | what it means for this build |", "|---|---|---|---|"]
        for r, role, q, meaning in think_rows(b, book):
            out.append(f"| {r} | {role} | {cell(q)} | {meaning} |")
        out += ["", "<fill: 3 to 6 sentences. The nested case this build must not miss, and why.>", "",
                "### What to take care of", "", "| care | for this build | source |", "|---|---|---|"]
        for c in CARES:
            out.append(f"| {c} | <fill: {CARE_WORDS[c]}; or n/a: reason> | <fill: code quote or book id> |")
        for lim in limits_for(b["agent"], limits):
            out.append("| " + " | ".join(cell(v) for v in limit_care(lim)) + " |")
        out += ["", "### What not to touch", "",
                "- Releases: no deploy and no publish. release-to-test (S7) does them with the person's yes.",
                "- Old rows: no backfill and no data fix. release-to-test (S7) moves old data."]
        if b["side"] == "move":
            out.append("- This is a data move. Build the one-off and save it. Never run it, not even on test data: "
                       "release-to-test (S7) runs it after the person answers its question. Your read-back shows "
                       "the saved one-off, never rows moved.")
        out += [
                "- <fill: the entities next to this build that it must leave as they are>"]
        if b["agent"] == "ua:automation-agent" and b["side"] == "backend":
            out.append("- Calls across automations: test-run each changed automation on its own. A callable runs its "
                       "deployed version, so a read-back that goes through a call waits for release-to-test (S7).")
        out += ["",
                "### Proofs it must pass", "", "| proof | expected |", "|---|---|"]
        for p in b["proofs"]:
            out.append(f"| {p} | {cell(proofs.get(p, 'NOT AN AGREED ROW OF THE BOOK'))} |")
        reads = ", ".join(sorted(READS_OF_AGENT[b["agent"]]))
        out += ["", "### Read-back evidence to return", "", "| task | read with | the read-back must show |",
                "|---|---|---|"]
        for t in b["tasks"]:
            out.append(f"| {t['id']} | <fill: one of {reads}> | <fill: the exact line to quote> |")
        out.append("")
    return "\n".join(out)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("slice_dir")
    ap.add_argument("--book", required=True)
    ap.add_argument("--force", action="store_true")
    a = ap.parse_args()
    dst = os.path.join(a.slice_dir, "nebula-brief.md")
    if os.path.exists(dst) and not a.force:
        sys.exit(f"{dst} exists. Pass --force to write it again (agent text is lost).")
    tasks = read_tasks(os.path.join(a.slice_dir, "tasks.md"))
    proofs, proof_tests, stops = read_proofs(a.book, a.slice_dir)
    if stops:
        sys.exit("The slice's proofs are not ready:\n  " + "\n  ".join(stops))
    book = BookText(a.book, os.path.join(a.slice_dir, "chg.md"), os.path.join(a.slice_dir, "cases.md"))
    briefs = plan(tasks, proof_tests)
    with open(dst, "w") as fh:
        fh.write(write(a.slice_dir, a.book.rstrip("/"), briefs, tasks, proofs, book, read_limits(a.slice_dir)))
    print(f"wrote {dst}: {len(briefs)} briefs, {len(tasks)} tasks, "
          f"{len(set(range(1, 1 + max((b['wave'] for b in briefs), default=0))))} waves")


if __name__ == "__main__":
    main()
