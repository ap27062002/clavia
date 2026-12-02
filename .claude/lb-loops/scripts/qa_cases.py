#!/usr/bin/env python3
"""qa_cases.py: keep the QA case store honest, and cut it into runs.

    check   [--cases prd-work/qa/cases] [--feature feat.x]      schema, ids, oracle quotes; exit 1 on an error
    index   [--cases ...]                                        INDEX.md and coverage.md next to the cases
    pick    --out <run dir> [--part p] [--feature f,...] [--category ui|flow|access|api] [--lane api|browser] [--state s] [--ids a,b]
            [--failed-in <run dir>] [--actor a,b] [--automatable] [--shards N] [--max-per-feature N]   plan.json + shards
    diff    --since <commit>                                     which features a change since <commit> touches
    stamp   --feature f --commit c --model m [--cases N]         record a generation in state.json
    stale   [--cases ...] [--write]                              cases whose oracle quote is gone -> status stale
    stats   [--cases ...]                                        counts by part, feature, category, status

Reads prd-work/qa/inventory.json (make it first with qa_inventory.py). Every command runs from the repo root.
"""
import argparse
import glob
import json
import os
import re
import subprocess
import sys
from collections import Counter, defaultdict
from datetime import datetime, timezone

CATEGORIES = {"ui", "flow", "access", "api"}
STATES = {
    "ui": {"normal", "empty", "loading", "error", "deleted-item", "long-content", "narrow", "transition", "keyboard", "words"},
    "flow": {"happy", "not-allowed", "not-found", "bad-input", "empty-input", "too-many", "same-time", "half-way", "linked-gone", "history", "after"},
    "access": {"who-may", "ripple", "part-way", "reload", "deep-link", "back", "second-tab", "slow-network", "offline", "large-input"},
    # no browser: qa_api.mjs calls the backend the app calls (prd-work/qa/callmap.json) and reads the answer
    "api": {"who-may", "not-allowed", "not-found", "bad-input", "empty-input", "too-many", "same-time", "half-way", "linked-gone", "ripple", "history", "happy", "after"},
}
API_EXPECT_OPS = {"ok", "status", "equals", "contains", "matches", "length", "absent"}
ACTOR_RE = re.compile(r"^actor\.[a-z0-9-]+$")
VAR_RE = re.compile(r"\$\{([A-Za-z0-9_.-]+)\}")
SEVERITIES = ["Law", "One-way door", "Privacy", "Part-way", "Normal"]
ORACLE_KINDS = {"book", "proto", "conv", "design", "code", "judgement"}
EXPECTED_PREFIX = re.compile(r"^(screen|stored|api|console|fail if):")
ID_RE = re.compile(r"^qa\.(ui|flow|access|api)\.[a-z0-9-]+\.[a-z0-9-]+$")

ROOT = os.getcwd()


def load_json(p, default=None):
    try:
        with open(p, encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return default


def inventory():
    inv = load_json(os.path.join(ROOT, "prd-work/qa/inventory.json"))
    if not inv:
        sys.exit("no prd-work/qa/inventory.json: run qa_inventory.py first")
    inv["_features"] = {f["id"]: f for f in inv["features"]}
    inv["_screens"] = {s["id"]: s for s in inv["screens"]}
    inv["_actions"] = {a["id"]: a for a in inv["actions"]}
    return inv


def case_files(cases_dir, feature=None):
    out = []
    for p in sorted(glob.glob(os.path.join(cases_dir, "part-*", "*.json"))):
        d = load_json(p)
        if not d or (feature and d.get("feature") != feature):
            continue
        out.append((os.path.relpath(p, ROOT), d))
    return out


def all_cases(cases_dir, feature=None):
    for rel, d in case_files(cases_dir, feature):
        for c in d.get("cases", []):
            yield rel, d, c


_file_cache = {}


def file_text(rel):
    if rel not in _file_cache:
        p = os.path.join(ROOT, rel)
        try:
            with open(p, encoding="utf-8") as f:
                _file_cache[rel] = f.read()
        except (FileNotFoundError, IsADirectoryError):
            _file_cache[rel] = None
    return _file_cache[rel]


def norm(s):
    return re.sub(r"\s+", " ", s.replace("’", "'").replace("‘", "'").replace("“", '"').replace("”", '"')).strip().lower()


def quote_in(rel, quote):
    t = file_text(rel)
    if t is None:
        return None
    return norm(quote) in norm(t)


def oracle_file(o, inv):
    kind, ref = o.get("kind"), o.get("ref", "")
    if kind == "judgement":
        return None
    if kind == "proto":
        return ref if ref.startswith("prototype/") else "prototype/" + ref
    if kind == "code":
        if ref.startswith(("app/", "backend/")):
            return ref
        return ("app/src/" + ref) if not ref.startswith("entities/") else ("backend/" + ref)
    if kind == "design":
        return ref if ref.startswith("design/") else "design/" + ref
    # book, conv: an id
    f = inv["ids"].get(ref)
    if f:
        return f
    base = re.split(r"\.(r|t|k|l|f|x|scope|step|work)\.", ref)[0].split("~")[0]
    return inv["ids"].get(base)


def oracle_files_all(o, inv):
    ref = o.get("ref", "")
    out = list(inv.get("ids_all", {}).get(ref, []))
    base = re.split(r"\.(r|t|k|l|f|x|scope|step|work)\.", ref)[0].split("~")[0]
    out += [x for x in inv.get("ids_all", {}).get(base, []) if x not in out]
    return out


_callmap = None


def callmap():
    global _callmap
    if _callmap is None:
        _callmap = load_json(os.path.join(ROOT, "prd-work/qa/callmap.json"), {}) or {}
    return _callmap.get("entries", {})


def check_api_steps(c, err):
    """An api case's steps: every step names its actor, one callmap key and known expect ops; names are saved before use."""
    steps = c.get("api_steps")
    if not isinstance(steps, list) or not steps:
        err("an api case needs api_steps: a list of at least one step")
        return
    keys = callmap()
    if not keys:
        err("no prd-work/qa/callmap.json (run qa_callmap.py) so api_steps cannot be checked")
    saved = {"run", "now"}

    def one(s, where, need_expect):
        if not isinstance(s, dict):
            err(f"{where}: a step is an object")
            return
        if "parallel" in s:
            if not isinstance(s["parallel"], list) or len(s["parallel"]) < 2:
                err(f"{where}: parallel holds a list of at least two steps")
                return
            for i, x in enumerate(s["parallel"]):
                one(x, f"{where}.parallel[{i}]", need_expect)
            return
        if not ACTOR_RE.match(str(s.get("as", ""))):
            err(f"{where}: 'as' must be an actor id (actor.<name>)")
        k = [x for x in ("call", "read") if s.get(x)]
        if len(k) != 1:
            err(f"{where}: a step has exactly one of call or read")
        elif keys and s[k[0]] not in keys:
            err(f"{where}: key {s[k[0]]!r} is not in prd-work/qa/callmap.json")
        elif keys:
            rw = keys[s[k[0]]].get("rw")
            if k[0] == "read" and rw == "write":
                err(f"{where}: {s['read']!r} is a write; use call")
        for v in VAR_RE.findall(json.dumps(s.get("params", {})) + json.dumps(s.get("expect", {}))):
            if v not in saved:
                err(f"{where}: ${{{v}}} is used before any step saves it")
        exp = s.get("expect")
        if need_expect and not isinstance(exp, dict):
            err(f"{where}: expect is required (an object of ok/status/equals/contains/matches/length/absent)")
        if isinstance(exp, dict):
            bad = set(exp) - API_EXPECT_OPS
            if bad:
                err(f"{where}: unknown expect op(s) {sorted(bad)}")
            for op in ("equals", "contains", "matches", "length"):
                if op in exp and not isinstance(exp[op], dict):
                    err(f"{where}: expect.{op} maps a JSON path to a value")
            for op, v in exp.items():
                if op in ("equals", "contains", "matches", "length"):
                    for p in (v or {}):
                        if not str(p).startswith("$"):
                            err(f"{where}: path {p!r} must start with $")
        for name, p in (s.get("save") or {}).items():
            if not str(p).startswith("$"):
                err(f"{where}: save {name} path must start with $")
            saved.add(name)

    for i, s in enumerate(steps):
        one(s, f"api_steps[{i}]", True)
    cl = c.get("cleanup", [])
    if not isinstance(cl, list):
        err("cleanup must be a list of steps")
    else:
        for i, s in enumerate(cl):
            one(s, f"cleanup[{i}]", False)


def check_case(c, rel, inv, seen_ids, errors):
    def err(msg):
        errors.append(f"{rel}: {c.get('id', '?')}: {msg}")

    cid = c.get("id", "")
    if not ID_RE.match(cid):
        err("id must be qa.<ui|flow|access>.<feature-short>.<slug>")
    if cid in seen_ids:
        err("duplicate id")
    seen_ids.add(cid)
    cat = c.get("category")
    if cat not in CATEGORIES:
        err(f"category {cat!r}")
    elif cid.split(".")[1] != cat:
        err("id's second part must be the category")
    if c.get("state") not in STATES.get(cat, set()):
        err(f"state {c.get('state')!r} is not one of the {cat} grid")
    for k in ("title", "description", "actor", "feature", "part"):
        if not c.get(k):
            err(f"{k} missing")
    if c.get("feature") and c["feature"] not in inv["_features"]:
        err(f"feature {c['feature']} is not in the inventory")
    if c.get("screen") and c["screen"] not in inv["_screens"]:
        err(f"screen {c['screen']} is not in the inventory")
    if c.get("action") and c["action"] not in inv["_actions"]:
        err(f"action {c['action']} is not in the inventory")
    if cat == "ui" and not c.get("screen"):
        err("a ui case names its screen")
    if cat == "access" and not (c.get("action") or c.get("screen")):
        err("an access case names its action or its screen")
    if cat == "api":
        check_api_steps(c, err)
        if "steps" in c and not isinstance(c["steps"], list):
            err("steps: a list (optional for an api case; the report reads api_steps when it is absent)")
    elif not isinstance(c.get("steps"), list) or len(c.get("steps", [])) < 1:
        err("steps: a list of at least one step")
    exp = c.get("expected")
    if not isinstance(exp, list) or len(exp) < 2:
        err("expected: a list with at least one check and a 'fail if:' part")
    else:
        for e in exp:
            if not EXPECTED_PREFIX.match(e):
                err(f"expected part must start with screen:/stored:/api:/console:/fail if: -> {e[:60]!r}")
        if not exp[-1].startswith("fail if:"):
            err("the last expected part must start with 'fail if:'")
        if cat == "api":
            if any(e.startswith("screen:") for e in exp):
                err("an api case reads no screen: move the screen: part to a browser case")
            if not any(e.startswith(("api:", "stored:")) for e in exp):
                err("an api case's expected needs an api: or stored: part")
        elif not any(e.startswith(("screen:", "stored:")) for e in exp):
            err("expected needs a screen: or stored: part")
    oracles = c.get("oracle") or []
    if not oracles:
        err("oracle: at least one")
    strong = False
    # a stale (or retired) case's quote is known to be gone (qa_cases.py stale --write); pick leaves it out and the cases loop
    # rewrites it, so its quotes are not checked again here
    stale = c.get("status") in ("stale", "retired")
    for o in ([] if stale else oracles):
        if o.get("kind") not in ORACLE_KINDS:
            err(f"oracle kind {o.get('kind')!r}")
            continue
        if o["kind"] == "judgement":
            continue
        f = oracle_file(o, inv)
        if not f:
            err(f"oracle ref {o.get('ref')!r} names no file or book id")
            continue
        q = o.get("quote", "")
        if not q:
            err(f"oracle {o.get('ref')} has no quote")
            continue
        found = quote_in(f, q)
        if not found and o["kind"] in ("book", "conv"):
            # the id may stand on more than one page (its home, a change note); any page that holds the words counts
            for alt in oracle_files_all(o, inv):
                if alt != f and quote_in(alt, q):
                    found = True
                    break
        if found is None:
            err(f"oracle file {f} not found")
        elif not found:
            err(f"oracle quote not in {f}: {q[:70]!r}")
        elif o["kind"] in ("book", "conv", "proto"):
            strong = True
    review = c.get("review")
    if review not in ("bug", "pm"):
        err("review must be bug or pm")
    elif review == "bug" and not strong and not stale:
        err("review bug needs a book, conv or proto oracle whose quote is found")
    if c.get("severity") not in SEVERITIES:
        err(f"severity {c.get('severity')!r}")
    if c.get("status", "active") not in ("active", "stale", "retired"):
        err("status active|stale|retired")
    for p in c.get("covers_proof", []) or []:
        if p not in inv["ids"]:
            err(f"covers_proof {p} is not a proof id")
    for s in c.get("steps", []):
        if re.search(r"password", s, re.I) and "login" not in s.lower():
            err("a step never types a password; use the driver's login command")


def cmd_check(a):
    inv = inventory()
    errors, seen, n = [], set(), 0
    for rel, d, c in all_cases(a.cases, a.feature):
        n += 1
        check_case(c, rel, inv, seen, errors)
    for rel, d in case_files(a.cases, a.feature):
        if d.get("feature") not in inv["_features"]:
            errors.append(f"{rel}: file feature {d.get('feature')!r} is not in the inventory")
        for c in d.get("cases", []):
            if c.get("feature") != d.get("feature"):
                errors.append(f"{rel}: {c.get('id')}: case feature differs from the file's")
    for e in errors:
        print(e)
    stale = sum(1 for _, _, c in all_cases(a.cases, a.feature) if c.get("status") == "stale")
    api = sum(1 for _, _, c in all_cases(a.cases, a.feature) if c.get("category") == "api")
    print(f"cases={n} api={api} stale={stale} errors={len(errors)}")
    sys.exit(1 if errors else 0)


def cmd_index(a):
    inv = inventory()
    by_feat = defaultdict(list)
    for rel, d, c in all_cases(a.cases):
        by_feat[c["feature"]].append(c)
    lines = ["# QA cases", "", f"Made by `qa_cases.py index` on {datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M')} UTC. Do not edit by hand.", ""]
    total = 0
    for f in inv["features"]:
        cs = by_feat.get(f["id"], [])
        if not cs:
            continue
        total += len(cs)
        cnt = Counter(c["category"] for c in cs)
        lines += [f"## {f['title']} (`{f['id']}`, {f['part']})", "", f"{len(cs)} cases: ui {cnt['ui']}, flow {cnt['flow']}, access {cnt['access']}, api {cnt['api']}.", "",
                  "| id | category | state | title | actor | review | severity | status |", "|---|---|---|---|---|---|---|---|"]
        for c in sorted(cs, key=lambda c: (c["category"], c["state"], c["id"])):
            lines.append(f"| {c['id']} | {c['category']} | {c['state']} | {c['title']} | {c['actor']} | {c['review']} | {c['severity']} | {c.get('status', 'active')} |")
        lines.append("")
    lines.insert(3, f"{total} cases over {len(by_feat)} features.")
    with open(os.path.join(a.cases, "INDEX.md"), "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines) + "\n")

    cov = ["# QA coverage", "", "Made by `qa_cases.py index`. Do not edit by hand.", "", "## Features × categories", "",
           "| feature | part | ui | flow | access | api | proofs (agreed) | steps | actions |", "|---|---|---|---|---|---|---|---|---|"]
    for f in inv["features"]:
        cs = by_feat.get(f["id"], [])
        cnt = Counter(c["category"] for c in cs)
        agreed = sum(1 for p in f["proofs"] if p.get("status") == "agreed")
        cov.append(f"| {f['id']} | {f['part']} | {cnt['ui']} | {cnt['flow']} | {cnt['access']} | {cnt['api']} | {agreed}/{len(f['proofs'])} | {len(f['steps'])} | {len(f['actions'])} |")
    cov += ["", "## Screens × ui states", "", "✓ a case · n/a the case file says why · — nothing yet", ""]
    ui_states = ["normal", "empty", "loading", "error", "deleted-item", "long-content", "narrow", "transition", "keyboard", "words"]
    cov.append("| screen | part | " + " | ".join(ui_states) + " |")
    cov.append("|---|---|" + "---|" * len(ui_states))
    by_screen = defaultdict(lambda: defaultdict(list))
    na = defaultdict(dict)
    for rel, d, c in all_cases(a.cases):
        if c["category"] == "ui" and c.get("screen"):
            by_screen[c["screen"]][c["state"]].append(c["id"])
    for rel, d in case_files(a.cases):
        for row in d.get("not_applicable", []) or []:
            if row.get("screen"):
                na[row["screen"]][row.get("state")] = row.get("reason")
    for s in inv["screens"]:
        cells = []
        for st in ui_states:
            if by_screen[s["id"]].get(st):
                cells.append("✓")
            elif na[s["id"]].get(st):
                cells.append("n/a")
            else:
                cells.append("—")
        cov.append(f"| {s['id']} | {s['part'] or ''} | " + " | ".join(cells) + " |")
    zero = [f["id"] for f in inv["features"] if not by_feat.get(f["id"])]
    cov += ["", "## Features with no case", "", ("none" if not zero else "\n".join(f"- {z}" for z in zero)), ""]
    with open(os.path.join(a.cases, "coverage.md"), "w", encoding="utf-8") as fh:
        fh.write("\n".join(cov) + "\n")
    print(f"INDEX.md and coverage.md written: {total} cases, {len(by_feat)} features with cases, {len(zero)} without")


def cmd_pick(a):
    inv = inventory()
    feats = set(a.feature.split(",")) if a.feature else None
    ids = set(a.ids.split(",")) if a.ids else None
    failed = None
    if a.failed_in:
        res = load_json(os.path.join(a.failed_in, "results.json"), {})
        failed = {r["id"] for r in res.get("results", []) if r.get("status") in ("fail", "blocked", "not-run")}
    picked = []
    for rel, d, c in all_cases(a.cases):
        if c.get("status", "active") != "active":
            continue
        if a.part and c["part"] != a.part:
            continue
        if feats and c["feature"] not in feats:
            continue
        if a.category and c["category"] != a.category:
            continue
        if a.lane == "api" and c["category"] != "api":
            continue
        if a.lane == "browser" and c["category"] == "api":
            continue
        if a.state and c["state"] != a.state:
            continue
        if ids and c["id"] not in ids:
            continue
        if failed is not None and c["id"] not in failed:
            continue
        if a.actor and c.get("actor") not in a.actor.split(","):
            continue
        if a.automatable and c.get("automatable") is False:
            continue
        picked.append(c)
    # run order inside a shard: api first (seconds, no browser), then flow happy (it makes the data), then flow, access, ui
    order = {"api": 0, "flow": 1, "access": 2, "ui": 3}
    picked.sort(key=lambda c: (c["feature"], order[c["category"]] if c["category"] == "api" else (0.5 if (c["category"] == "flow" and c["state"] == "happy") else order[c["category"]]), c["id"]))
    if a.max_per_feature:
        # a smoke run: the first N of each feature in run order, but at least one of each category when it has one
        per = defaultdict(list)
        for c in picked:
            per[c["feature"]].append(c)
        out = []
        for cs in per.values():
            keep = []
            for cat in ("api", "flow", "access", "ui"):
                first = next((c for c in cs if c["category"] == cat), None)
                if first:
                    keep.append(first)
            for c in cs:
                if len(keep) >= a.max_per_feature:
                    break
                if c not in keep:
                    keep.append(c)
            out.extend(keep[: a.max_per_feature])
        picked = out
    os.makedirs(a.out, exist_ok=True)
    by_feat = defaultdict(list)
    for c in picked:
        by_feat[c["feature"]].append(c)
    # shards: whole features, balanced by case count, biggest first
    n = max(1, a.shards)
    shards = [[] for _ in range(n)]
    for feat, cs in sorted(by_feat.items(), key=lambda kv: -len(kv[1])):
        shards.sort(key=len)
        shards[0].extend(cs)
    shards = [s for s in shards if s]
    plan = {
        "made_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"), "commit": inv.get("commit"),
        "filters": {"part": a.part, "feature": a.feature, "category": a.category, "lane": a.lane, "state": a.state, "ids": a.ids, "failed_in": a.failed_in, "actor": a.actor, "automatable": a.automatable, "max_per_feature": a.max_per_feature},
        "count": len(picked), "by_feature": {k: len(v) for k, v in by_feat.items()}, "by_category": dict(Counter(c["category"] for c in picked)),
        "shards": [{"n": i + 1, "file": f"shard-{i + 1}.json", "cases": len(s), "api_cases": sum(1 for c in s if c["category"] == "api"), "features": sorted({c['feature'] for c in s}), "actors": sorted({c['actor'] for c in s})} for i, s in enumerate(shards)],
    }
    with open(os.path.join(a.out, "plan.json"), "w", encoding="utf-8") as fh:
        json.dump(plan, fh, indent=1)
    for i, s in enumerate(shards):
        with open(os.path.join(a.out, f"shard-{i + 1}.json"), "w", encoding="utf-8") as fh:
            json.dump({"shard": i + 1, "cases": s}, fh, indent=1, ensure_ascii=False)
    os.makedirs(os.path.join(a.out, "results"), exist_ok=True)
    os.makedirs(os.path.join(a.out, "evidence"), exist_ok=True)
    print(f"picked={len(picked)} features={len(by_feat)} shards={len(shards)} OUT={a.out}")
    for s in plan["shards"]:
        print(f"  shard {s['n']}: {s['cases']} cases, {', '.join(s['features'])}; actors {', '.join(s['actors'])}")


def cmd_diff(a):
    inv = inventory()
    changed = subprocess.check_output(["git", "diff", "--name-only", f"{a.since}..HEAD", "--", "app/src", "prd", "prototype/src", "prototype/slack-v2", "prototype/teams-v1", "design"], text=True).split()
    hit = defaultdict(set)
    part_dirs = defaultdict(set)
    for f in inv["features"]:
        part_dirs[f["part"]].add(f["id"])
    folder_part = {"chat": "part-1-chat", "assistant": "part-1-chat", "artifact": "part-1-chat", "history": "part-1-chat", "home": "part-1-chat",
                   "playbooks": "part-2-playbooks", "templates": "part-3-templates", "intake": "part-4-requests", "requests": "part-4-requests",
                   "repository": "part-6-vault", "review": "part-7-contracts", "projects": "part-8-projects", "settings": "part-9-settings"}
    for ch in changed:
        if ch.startswith("prd/"):
            m = re.match(r"prd/(part-\d-[a-z-]+)/", ch) or re.match(r"prd/screens/(part-\d-[a-z-]+)", ch)
            if m:
                for fid in part_dirs.get(m.group(1), ()):
                    f = inv["_features"][fid]
                    if ch == f["file"] or any(ch == inv["_actions"][x]["file"] for x in f["actions"] if x in inv["_actions"]) or "screens/" in ch:
                        hit[fid].add(ch)
            elif ch in ("prd/data/proofs.json", "prd/data/states.json", "prd/journeys.md") or ch.startswith("prd/conventions/"):
                for fid in inv["_features"]:
                    hit[fid].add(ch)
        elif ch.startswith("app/src/"):
            rel = ch[len("app/src/"):]
            any_hit = False
            for f in inv["features"]:
                if rel in f["fe_files"]:
                    hit[f["id"]].add(ch)
                    any_hit = True
            for s in inv["screens"]:
                if rel in s["fe_files"]:
                    for fid in s["features"]:
                        hit[fid].add(ch)
                        any_hit = True
            if not any_hit:
                m = re.match(r"clavia/([a-z]+)/", rel)
                part = folder_part.get(m.group(1)) if m else None
                if rel.startswith("clavia/shared/") or rel in ("App.tsx", "clavia/Shell.tsx") or rel.startswith("components/"):
                    for fid in inv["_features"]:
                        hit[fid].add(ch + " (shared)")
                elif part:
                    for fid in part_dirs.get(part, ()):
                        hit[fid].add(ch + " (part folder)")
        elif ch.startswith("prototype/") or ch.startswith("design/"):
            rel = ch[len("prototype/"):] if ch.startswith("prototype/") else ch
            for s in inv["screens"]:
                if rel in s["proto_files"] or ch.startswith("design/"):
                    for fid in s["features"]:
                        hit[fid].add(ch)
    out = {"since": a.since, "changed_files": len(changed), "features": {k: sorted(v) for k, v in sorted(hit.items())}}
    print(json.dumps(out, indent=1))


def cmd_stamp(a):
    p = os.path.join(ROOT, "prd-work/qa/state.json")
    st = load_json(p, {"features": {}})
    st["features"][a.feature] = {"commit": a.commit, "at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"), "model": a.model, "cases": a.cases_n}
    st["last_generation"] = {"commit": a.commit, "at": st["features"][a.feature]["at"]}
    with open(p, "w", encoding="utf-8") as fh:
        json.dump(st, fh, indent=1, sort_keys=True)
    print(f"stamped {a.feature} @ {a.commit}")


def cmd_stale(a):
    inv = inventory()
    n = 0
    for rel, d in case_files(a.cases):
        changed = False
        for c in d.get("cases", []):
            gone = []
            for o in c.get("oracle", []):
                if o.get("kind") == "judgement":
                    continue
                f = oracle_file(o, inv)
                ok = bool(f) and quote_in(f, o.get("quote", "")) is True
                if not ok and o.get("kind") in ("book", "conv"):
                    ok = any(quote_in(x, o.get("quote", "")) is True for x in oracle_files_all(o, inv))
                if not ok:
                    gone.append(o)
            if not gone and c.get("status") == "stale":
                c["status"] = "active"; c.pop("stale_reason", None); changed = True
            # any quote gone makes the case stale: check refuses it otherwise, and half an oracle is not an oracle
            if gone:
                n += 1
                print(f"{c['id']}: oracle gone: {[o.get('ref') for o in gone]}")
                if a.write and c.get("status", "active") == "active":
                    c["status"] = "stale"
                    c["stale_reason"] = f"oracle quote gone: {[o.get('ref') for o in gone]}"
                    changed = True
        if changed:
            # keep the file's own indent, so a status change is a one-line diff
            t = file_text(rel) or ""
            m = re.match(r"\{\n( +)", t)
            ind = len(m.group(1)) if m else 1
            with open(os.path.join(ROOT, rel), "w", encoding="utf-8") as fh:
                json.dump(d, fh, indent=ind, ensure_ascii=False)
                if t.endswith("\n"):
                    fh.write("\n")
    print(f"stale={n}{' (written)' if a.write else ''}")


def cmd_stats(a):
    by = defaultdict(Counter)
    total = 0
    for rel, d, c in all_cases(a.cases):
        total += 1
        by["part"][c["part"]] += 1
        by["feature"][c["feature"]] += 1
        by["category"][c["category"]] += 1
        by["lane"]["api" if c["category"] == "api" else "browser"] += 1
        by["status"][c.get("status", "active")] += 1
        by["review"][c["review"]] += 1
        by["severity"][c["severity"]] += 1
    print(f"total={total}")
    for k, cnt in by.items():
        print(f"{k}: " + ", ".join(f"{x} {n}" for x, n in sorted(cnt.items())))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    for name in ("check", "index", "stale", "stats"):
        s = sub.add_parser(name)
        s.add_argument("--cases", default="prd-work/qa/cases")
        s.add_argument("--feature")
        if name == "stale":
            s.add_argument("--write", action="store_true")
    s = sub.add_parser("pick")
    s.add_argument("--cases", default="prd-work/qa/cases")
    s.add_argument("--out", required=True)
    s.add_argument("--part")
    s.add_argument("--feature")
    s.add_argument("--category", choices=sorted(CATEGORIES))
    s.add_argument("--lane", choices=["api", "browser"], help="api: only api cases (qa_api.mjs runs them); browser: every other category")
    s.add_argument("--state")
    s.add_argument("--ids")
    s.add_argument("--failed-in")
    s.add_argument("--actor", help="only cases of these actors, comma separated (the users the run has)")
    s.add_argument("--automatable", action="store_true", help="leave out cases a person must drive")
    s.add_argument("--shards", type=int, default=4)
    s.add_argument("--max-per-feature", type=int)
    s = sub.add_parser("diff")
    s.add_argument("--since", required=True)
    s = sub.add_parser("stamp")
    s.add_argument("--feature", required=True)
    s.add_argument("--commit", required=True)
    s.add_argument("--model", required=True)
    s.add_argument("--cases", dest="cases_n", type=int, default=0)
    a = ap.parse_args()
    {"check": cmd_check, "index": cmd_index, "pick": cmd_pick, "diff": cmd_diff, "stamp": cmd_stamp, "stale": cmd_stale, "stats": cmd_stats}[a.cmd](a)


if __name__ == "__main__":
    main()
