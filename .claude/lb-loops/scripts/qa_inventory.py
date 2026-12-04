#!/usr/bin/env python3
"""qa_inventory.py: the app's test surface, read from the book, the code and the prototype.

    python3 .claude/lb-loops/scripts/qa_inventory.py [--repo <root>] [--out prd-work/qa/inventory.json]

Writes one JSON with:
  features  one per feature page (prd/**/feature-*.md and part-0-front/features.md): id, title, part, depth,
            actors, scope rows, steps, the screens its steps name, the actions it owns, its proof rows, the
            prototype and code files its pages quote.
  actions   one per action page: id, feature, who_may, started_from, touches, writes, file.
  screens   one per screen id named anywhere (screens index, feature steps, action started_from): part,
            controls with their words, the proofs' Screen states rows, prototype and code files.
  routes    the React routes of app/src/App.tsx.
  ids       every book id -> the file that defines it (for qa_cases.py check).
Never edited by hand; the cases loop reads it, and qa_cases.py checks cases against it.
"""
import argparse
from collections import defaultdict
import json
import os
import re
import subprocess
import sys
from datetime import datetime, timezone

FM_RE = re.compile(r"^---\n(.*?)\n---\n", re.S)
ID_RE = re.compile(r"\b((?:feat|screen|proof|conv|actor|dec|q|canvas|chat-thread|legal-request|legal-document|obj-[a-z0-9-]+|[a-z][a-z0-9-]*)\.[a-z0-9][a-z0-9.~-]*)\b")
QUOTE_RE = re.compile(r"\b(fe|be|proto|pm):([^\s\"`|)]+)")


def read(p):
    with open(p, encoding="utf-8") as f:
        return f.read()


def front_matter(text):
    m = FM_RE.match(text)
    fm = {}
    if not m:
        return fm
    for line in m.group(1).split("\n"):
        if ":" not in line or line.startswith(" "):
            continue
        k, v = line.split(":", 1)
        v = v.strip()
        if v.startswith("[") and v.endswith("]"):
            v = [x.strip().strip("'\"") for x in v[1:-1].split(",") if x.strip()]
        else:
            v = v.strip("'\"")
        fm[k.strip()] = v
    return fm


def tables(text):
    """Every markdown table as (header cells, rows of cells), in order."""
    out = []
    lines = text.split("\n")
    i = 0
    while i < len(lines):
        if lines[i].startswith("|") and i + 1 < len(lines) and re.match(r"^\|\s*-", lines[i + 1]):
            header = [c.strip() for c in lines[i].strip().strip("|").split("|")]
            rows = []
            i += 2
            while i < len(lines) and lines[i].startswith("|"):
                rows.append([c.strip() for c in split_row(lines[i])])
                i += 1
            out.append((header, rows))
        else:
            i += 1
    return out


def split_row(line):
    cells, cur, q = [], "", False
    s = line.strip()
    if s.startswith("|"):
        s = s[1:]
    if s.endswith("|"):
        s = s[:-1]
    for ch in s:
        if ch == '"':
            q = not q
        if ch == "|" and not q:
            cells.append(cur)
            cur = ""
        else:
            cur += ch
    cells.append(cur)
    return cells


def rows_as_dicts(tbl):
    header, rows = tbl
    return [dict(zip(header, r)) for r in rows if len(r) >= len(header) - 1]


def sections(text):
    """(heading, body) for every ## and ### heading."""
    parts = re.split(r"^(#{2,3} .*)$", text, flags=re.M)
    out = []
    for i in range(1, len(parts), 2):
        out.append((parts[i].lstrip("# ").strip(), parts[i + 1] if i + 1 < len(parts) else ""))
    return out


def screen_of(control_id):
    # screen.playbooks-list-screen.tab-yours -> screen.playbooks-list-screen
    m = re.match(r"^(screen\.[a-z0-9-]+)", control_id)
    return m.group(1) if m else None


def part_of(rel):
    m = re.match(r"prd/(part-\d-[a-z-]+)/", rel)
    if m:
        return m.group(1)
    m = re.match(r"prd/screens/(part-\d-[a-z-]+)\.md", rel)
    return m.group(1) if m else None


def feature_of_action(fm_feature):
    if not fm_feature:
        return None
    return fm_feature.split(".scope.")[0]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--repo", default=".")
    ap.add_argument("--out", default="prd-work/qa/inventory.json")
    a = ap.parse_args()
    root = os.path.abspath(a.repo)
    prd = os.path.join(root, "prd")

    files = []
    for d, _, fs in os.walk(prd):
        for f in fs:
            if f.endswith(".md"):
                files.append(os.path.relpath(os.path.join(d, f), root))
    # home pages first (part-*, conventions, screens, proofs), then journeys, then answers/changes/generated last,
    # so an id maps to the page that defines it, not to a change note or an answers page that cites it
    def rank(rel):
        if rel.startswith(("prd/part-", "prd/conventions/", "prd/screens/")) or rel == "prd/journeys.md":
            return 0
        if rel.startswith("prd/decisions/"):
            return 1
        return 2
    files.sort(key=lambda r: (rank(r), r))

    ids = {}
    ids_all = {}
    features, actions, screens = {}, {}, {}
    pages = {}
    for rel in files:
        text = read(os.path.join(root, rel))
        fm = front_matter(text)
        pages[rel] = (text, fm)
        if fm.get("id"):
            ids.setdefault(fm["id"], rel)
            ids_all.setdefault(fm["id"], []).append(rel)
        for header, rows in tables(text):
            if header and header[0] in ("id", "control"):
                for r in rows:
                    if r and r[0] and re.match(r"^[a-z0-9][a-z0-9.~-]+$", r[0]):
                        ids.setdefault(r[0], rel)
                        if rel not in ids_all.setdefault(r[0], []):
                            ids_all[r[0]].append(rel)
        for m in re.finditer(r"^\s*id: ([a-z0-9][a-z0-9.~-]+)\s*$", text, re.M):
            ids.setdefault(m.group(1), rel)
            if rel not in ids_all.setdefault(m.group(1), []):
                ids_all[m.group(1)].append(rel)
        for m in re.finditer(r"^#{3,4} ([a-z0-9][a-z0-9.~-]+) ·", text, re.M):
            ids.setdefault(m.group(1), rel)
            if rel not in ids_all.setdefault(m.group(1), []):
                ids_all[m.group(1)].append(rel)

    # features
    for rel, (text, fm) in pages.items():
        if fm.get("kind") != "feature":
            continue
        feat = {
            "id": fm["id"], "title": fm.get("title"), "part": fm.get("part") or part_of(rel), "depth": fm.get("depth"),
            "status": fm.get("status"), "actors": fm.get("actors") or [], "file": rel,
            "scope": [], "steps": [], "screens": set(), "actions": set(), "proofs": [], "proto_files": set(), "fe_files": set(),
        }
        for tbl in tables(text):
            for r in rows_as_dicts(tbl):
                rid = r.get("id", "")
                if ".scope." in rid:
                    feat["scope"].append({"id": rid, "in_or_out": r.get("in or out"), "what": r.get("what"), "source": r.get("source")})
                if ".step." in rid:
                    ctl = r.get("screen control", "")
                    act = r.get("action", "")
                    feat["steps"].append({"id": rid, "step": r.get("step"), "control": ctl, "action": act})
                    sc = screen_of(ctl)
                    if sc:
                        feat["screens"].add(sc)
                    if act and not act.startswith("n/a"):
                        feat["actions"].add(act.split()[0])
        for kind, path in QUOTE_RE.findall(text):
            (feat["proto_files"] if kind == "proto" else feat["fe_files"] if kind == "fe" else set()).add(path.split(":")[0])
        features[feat["id"]] = feat

    # actions
    for rel, (text, fm) in pages.items():
        if fm.get("kind") != "action":
            continue
        aid = fm["id"]
        feat_id = feature_of_action(fm.get("feature"))
        rules = re.findall(r"^#### (" + re.escape(aid) + r"\.r\.[a-z0-9-]+) · (.*)$", text, re.M)
        other = []
        ripple = []
        for header, rows in tables(text):
            if "case" in header and "id" in header:
                for r in rows_as_dicts((header, rows)):
                    other.append({"id": r.get("id"), "case": r.get("case"), "answer": r.get("rule, example or reason")})
            if "link" in header and "answer" in header:
                for r in rows_as_dicts((header, rows)):
                    ripple.append({"id": r.get("id"), "link": r.get("link"), "answer": r.get("answer"), "what": r.get("what happens to the linked thing")})
        act = {
            "id": aid, "title": fm.get("title"), "thing": fm.get("thing"), "verb": fm.get("verb"), "file": rel, "part": part_of(rel),
            "feature": feat_id, "feature_row": fm.get("feature"), "who_may": fm.get("who_may") or [], "started_from": fm.get("started_from") or [],
            "touches": fm.get("touches") or [], "writes_fields": fm.get("writes_fields") or [], "writes_history": fm.get("writes_history") or [],
            "status": fm.get("status"), "rules": [{"id": r[0], "title": r[1]} for r in rules], "other_cases": other, "ripple": ripple,
            "fe_files": sorted({p.split(":")[0] for k, p in QUOTE_RE.findall(text) if k == "fe"}),
        }
        actions[aid] = act
        if feat_id in features:
            features[feat_id]["actions"].add(aid)
            for c in act["started_from"]:
                sc = screen_of(c)
                if sc:
                    features[feat_id]["screens"].add(sc)
            features[feat_id]["fe_files"].update(act["fe_files"])

    # screens: from the screens index pages
    for rel, (text, fm) in pages.items():
        if fm.get("kind") != "screens":
            continue
        part = part_of(rel)
        for heading, body in sections(text):
            proto = {p.split(":")[0] for k, p in QUOTE_RE.findall(body) if k == "proto"}
            fe = {p.split(":")[0] for k, p in QUOTE_RE.findall(body) if k == "fe"}
            for header, rows in tables(body):
                if not header or header[0] not in ("control", "id"):
                    continue
                for r in rows_as_dicts((header, rows)):
                    cid = r.get("control") or r.get("id") or ""
                    sc = screen_of(cid)
                    if not sc:
                        continue
                    s = screens.setdefault(sc, {"id": sc, "part": part, "headings": set(), "controls": {}, "states": {}, "proto_files": set(), "fe_files": set(), "features": set()})
                    s["headings"].add(heading)
                    words = r.get("words shown") or r.get("what you see") or r.get("words") or ""
                    s["controls"].setdefault(cid, {"id": cid, "words": words, "answer": r.get("answer page") or r.get("action") or ""})
                    s["proto_files"].update(proto)
                    s["fe_files"].update(fe)
    # screens named only by features or actions
    for f in features.values():
        for sc in f["screens"]:
            s = screens.setdefault(sc, {"id": sc, "part": f["part"], "headings": set(), "controls": {}, "states": {}, "proto_files": set(), "fe_files": set(), "features": set()})
            s["features"].add(f["id"])
    # proofs' screen states + proofs per feature: the book's data (prd/data/states.json, proofs.json, since #1214)
    def data_rows(name):
        try:
            return json.load(open(os.path.join(prd, "data", name), encoding="utf-8")).get("rows", [])
        except Exception:
            return []
    for r in data_rows("states.json"):
        sc = r.get("screen")
        if not sc:
            continue
        s = screens.setdefault(sc, {"id": sc, "part": None, "headings": set(), "controls": {}, "states": {}, "proto_files": set(), "fe_files": set(), "features": set()})
        rows_ = r.get("rows")
        s["states"][r.get("state")] = ", ".join(rows_) if isinstance(rows_, list) else (rows_ or "")
    for r in data_rows("proofs.json"):
        pid = r.get("id")
        proves = r.get("proves") or []
        if isinstance(proves, str):
            proves = re.findall(r"[a-z0-9][a-z0-9.~-]+", proves)
        seen = set()
        for pv in proves:
            act_id = pv.split(".r.")[0].split("~")[0].split(".k.")[0]
            feat_id = actions.get(act_id, {}).get("feature") or (r.get("feature") if r.get("feature") in features else None)
            if feat_id in features and feat_id not in seen:
                features[feat_id]["proofs"].append({"id": pid, "status": r.get("status"), "last_run": r.get("last_run", "not run")})
                seen.add(feat_id)

    # screens no feature names: one synthetic feature per part, so the ui and access grids still cover them
    orphans = defaultdict(list)
    for s in screens.values():
        if not s["features"]:
            orphans[s["part"] or "part-0-front"].append(s["id"])
    for part, ids_ in sorted(orphans.items()):
        fid = f"feat.{part}-screens"
        features[fid] = {
            "id": fid, "title": f"Screens no feature names: {part}", "part": part, "depth": "screens-only", "status": "synthetic",
            "actors": ["actor.lawyer", "actor.legal-admin", "actor.requester"], "file": f"prd/screens/{part}.md", "synthetic": True,
            "scope": [], "steps": [], "screens": set(ids_), "actions": set(), "proofs": [], "proto_files": set(), "fe_files": set(),
        }
        for sid in ids_:
            screens[sid]["features"].add(fid)
            features[fid]["proto_files"].update(screens[sid]["proto_files"])
            features[fid]["fe_files"].update(screens[sid]["fe_files"])

    # routes
    routes = []
    app_tsx = os.path.join(root, "app/src/App.tsx")
    if os.path.exists(app_tsx):
        for m in re.finditer(r"path=\{?[\"'`]([^\"'`]+)[\"'`]\}?\s+element=\{<(\w+)", read(app_tsx)):
            routes.append({"path": m.group(1), "element": m.group(2)})
        for m in re.finditer(r"path=\{?[\"'`]([^\"'`]+)[\"'`]\}?\s*\n\s*element=\{<(\w+)", read(app_tsx)):
            routes.append({"path": m.group(1), "element": m.group(2)})

    def fin(d):
        return {k: (sorted(v) if isinstance(v, set) else v) for k, v in d.items()}

    for s in screens.values():
        s["controls"] = sorted(s["controls"].values(), key=lambda c: c["id"])
    try:
        commit = subprocess.check_output(["git", "-C", root, "rev-parse", "--short", "HEAD"], text=True).strip()
    except Exception:
        commit = None
    out = {
        "made_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"), "commit": commit,
        "features": [fin(f) for f in sorted(features.values(), key=lambda f: (f["part"] or "", f["id"]))],
        "actions": [fin(x) for x in sorted(actions.values(), key=lambda x: x["id"])],
        "screens": [fin(s) for s in sorted(screens.values(), key=lambda s: (s["part"] or "", s["id"]))],
        "routes": routes, "ids": ids, "ids_all": ids_all,
    }
    os.makedirs(os.path.dirname(os.path.join(root, a.out)) or ".", exist_ok=True)
    with open(os.path.join(root, a.out), "w", encoding="utf-8") as f:
        json.dump(out, f, indent=1, ensure_ascii=False)
    print(f"features={len(features)} actions={len(actions)} screens={len(screens)} routes={len(routes)} ids={len(ids)} -> {a.out}")
    no_cases = [f["id"] for f in features.values() if not f["steps"]]
    if no_cases:
        print("features with no steps table:", ", ".join(no_cases), file=sys.stderr)


if __name__ == "__main__":
    main()
