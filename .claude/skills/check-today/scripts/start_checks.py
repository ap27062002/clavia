#!/usr/bin/env python3
"""The checks that stop a slice at its start, before any agent works on it.

    python3 <plugin>/skills/check-today/scripts/start_checks.py <slice-dir> --book <book>
        [--automation <id>[=<deployed version>,<newest saved version>]] ... [--frontend <dir>] [--no-gh]

A stop found in the middle of a run costs everything done before it (2 December 2026: in one run a tracker
sign-in took 18.7 minutes mid-run; in another app 17 of 19 'ready' tickets stopped late on a question a short
read of the book showed, and one fix had to wait on a version another person saved and never deployed). Each line
is `stop <what>: <why>`, `ok <what>`, or `not checked <what>: <why>` when the check could not run (never ok).
Exit 1 when any line stops.

  automation  for each automation the change edits: the newest export in <backend>/ is the deployed version, and
              no saved version is newer than the deployed one (someone's work not deployed: building on top of it
              ships their change too, so a person decides). Pass the versions read from the tenant as
              <id>=<deployed>,<newest saved>; without them the line says "not checked".
  open PR     no other open pull request changes the export of an automation the slice edits (gh, run in the
              backend repo's folder; a file counts only when it is <id>_<version>.json of that same id).
  sign-in     <frontend>/.env.local holds a TEST_SESSION_COOKIE, which the deployed test rows need.
  questions   no open one-way question in the book names a rule the slice changes (chg.md).
  risk        reports whether the slice is light or carries risk (decide-cases risk_of). Never a stop.
Before chg.md exists, questions and risk say "not checked": run the checks again once the reader wrote it.
"""
import argparse
import importlib.util
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILLS = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, os.path.join(SKILLS, "write-prd", "book", "scripts"))
sys.path.append(os.path.join(os.path.dirname(SKILLS), "scripts"))
import md  # noqa: E402  (write-prd)
from parse import parse  # noqa: E402  (write-prd)

VERSIONED = re.compile(r"_(\d+)\.json$")


def load(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def changed_rules(slice_dir):
    p = os.path.join(slice_dir, "chg.md")
    if not os.path.isfile(p):
        return []
    with open(p, encoding="utf-8") as fh:
        text = fh.read()
    out = []
    for d, _ in md.fenced(text, "change"):
        out += md.as_list(d.get("changed")) + md.as_list(d.get("added"))
    return out


def export_of(name, aid):
    """True when a file name is an export of this automation id, <id>_<version>.json: remind_all_7.json is not remind's."""
    m = VERSIONED.search(name)
    return bool(m) and name[:m.start()] == aid


def repo_version(backend, aid):
    folder = os.path.join(backend, "entities", "WORKFLOW_DEFINITION")
    names = [n for n in os.listdir(folder) if export_of(n, aid)] if os.path.isdir(folder) else []
    nums = [int(VERSIONED.search(n).group(1)) for n in names]
    return max(nums) if nums else None


def automation_lines(backend, specs):
    out = []
    for spec in specs:
        aid, _, vers = spec.partition("=")
        have = repo_version(backend, aid) if backend else None
        if not vers:
            out.append(f"not checked automation {aid}: versions not read from the tenant (repo export {have}); pass "
                       f"{aid}=<deployed>,<newest saved>")
            continue
        try:
            deployed, saved = (int(x) for x in vers.split(","))
        except ValueError:
            out.append(f"stop automation {aid}: '{vers}' is not <deployed>,<newest saved>")
            continue
        if saved > deployed:
            out.append(f"stop automation {aid}: version {saved} is saved and not deployed (deployed {deployed}). A "
                       "build on top of it ships that work too; its owner or a person decides first")
        elif not backend:
            out.append(f"ok automation {aid}: deployed {deployed} is the newest saved version (the repo export is not "
                       "checked: no backend folder)")
        elif have is None:
            out.append(f"stop automation {aid}: the repo has no export of it, the tenant deploys {deployed}; pull it "
                       "with dev-loop's sync_items.py --only first")
        elif have != deployed:
            out.append(f"stop automation {aid}: the repo export is version {have}, the tenant deploys {deployed}; "
                       "pull it with dev-loop's sync_items.py --only first")
        else:
            out.append(f"ok automation {aid}: deployed {deployed} is the newest saved version, and the repo holds it")
    return out


def open_pr_lines(specs, backend):
    """gh runs in the backend repo's folder, where the exports live. A gh that cannot run, or fails (not signed
    in: exit 4 with nothing on stdout), says 'not checked', never ok."""
    ids = [s.partition("=")[0] for s in specs]
    if not ids:
        return []
    if not backend or not os.path.isdir(backend):
        return [f"not checked open PR: no backend folder to run gh in ({backend})"]
    try:
        got = subprocess.run(["gh", "pr", "list", "--state", "open", "--json", "number,title,files", "--limit", "100"],
                             capture_output=True, text=True, timeout=60, cwd=backend)
        if got.returncode != 0:
            why = (got.stderr or got.stdout).strip().splitlines()
            return [f"not checked open PR: gh failed (exit {got.returncode}){': ' + why[0] if why else ''}"]
        prs = json.loads(got.stdout)
    except (OSError, subprocess.SubprocessError, ValueError) as e:
        return [f"not checked open PR: gh could not run ({type(e).__name__})"]
    out = []
    for aid in ids:
        held = [p for p in prs if any(export_of(os.path.basename(f.get("path") or ""), aid) for f in p.get("files") or [])]
        out += [f"stop open PR: #{p['number']} '{p['title'][:60]}' also changes {aid}" for p in held]
        if not held:
            out.append(f"ok open PR: none changes {aid}")
    return out


def signin_lines(frontend):
    if not frontend:
        return []
    p = os.path.join(frontend, ".env.local")
    text = open(p, encoding="utf-8").read() if os.path.isfile(p) else ""
    if re.search(r"^TEST_SESSION_COOKIE=\S+", text, re.M):
        return ["ok sign-in: TEST_SESSION_COOKIE is set (its age is not checked)"]
    return [f"stop sign-in: {p} has no TEST_SESSION_COOKIE; the deployed test rows cannot run"]


def question_lines(book, rules):
    if not rules:
        return ["ok questions: chg.md names no rule, so no question can hold it"]
    B = parse(book)
    out = []
    for qid, q in B["questions"].items():
        if q.get("status", "").strip() != "open" or q.get("door", "").strip() != "one-way":
            continue
        named = set(md.as_list(q.get("blocks"))) | set(md.as_list(q.get("rules")))
        hit = sorted(named & set(rules))
        if hit:
            out.append(f"stop questions: {qid} is an open one-way question on {', '.join(hit)}; a person answers it")
    return out or [f"ok questions: no open one-way question on the {len(rules)} rules chg.md changes"]


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("slice_dir")
    ap.add_argument("--book", required=True)
    ap.add_argument("--backend", help="the backend folder; default folders.backend of product-book.json")
    ap.add_argument("--frontend", help="the frontend folder; default folders.frontend of product-book.json")
    ap.add_argument("--automation", action="append", default=[])
    ap.add_argument("--no-gh", action="store_true", help="skip the open pull request check")
    a = ap.parse_args(argv)
    backend, frontend = a.backend, a.frontend
    try:
        import settings
        s = settings.load()
        backend = backend or (str(s.folder("backend")) if s.folder("backend") else None)
        frontend = frontend or (str(s.folder("frontend")) if s.folder("frontend") else None)
    except Exception:
        pass
    lines = automation_lines(backend, a.automation)
    if not a.no_gh:
        lines += open_pr_lines(a.automation, backend)
    lines += signin_lines(frontend)
    if not os.path.isfile(os.path.join(a.slice_dir, "chg.md")):
        lines += ["not checked questions: there is no chg.md yet; run again once the reader wrote it",
                  "not checked risk: there is no chg.md yet"]
    else:
        lines += question_lines(a.book, changed_rules(a.slice_dir))
        dc = load("decide_cases_common_for_start", os.path.join(SKILLS, "decide-cases", "scripts", "common.py"))
        risk = dc.risk_of(a.slice_dir)
        lines.append(f"ok risk: {'carries risk: ' + risk[0] if risk else 'light (no door word, screen or part-way row in chg.md, and no door row in cases.md if it exists yet)'}")
    print("\n".join(lines))
    return 1 if any(ln.startswith("stop ") for ln in lines) else 0


if __name__ == "__main__":
    sys.exit(main())
