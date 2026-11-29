#!/usr/bin/env python3
"""qa_callmap.py: list every backend call the app makes, so an `api` QA case can name a key instead of an id.

    python3 .claude/lb-loops/scripts/qa_callmap.py [--out prd-work/qa/callmap.json] [--check]

Reads, from the repo root:
  app/src/data/callables.ts        the callable automation bindings (data source id, context, stored inputs, parameters)
  app/src/data/bindings.ts         the five storage bindings (FETCH, FETCH_ONE, CREATE, UPDATE, DELETE) and ENTITY names
  app/src/data/callable.ts         the __internals__ block every callable's parameters carry
  app/.env* (VITE_APPLICATION_ID)  the app id the browser sends as x-ua-app (only that key is read)
  .claude/lb-loops/scripts/qa_callmap_hand.json
                                   the hand-checked list of calls: key, op value, parameters and what they mean, answer,
                                   refusal, the wrapper and file that send it (one entry per call and op value)
  backend/entities/WORKFLOW_DEFINITION/*.json   automation names, by automation id
  prd-work/qa/inventory.json + the book pages   which book action serves each call (its page names the automation id)

and writes prd-work/qa/callmap.json:
  {"transport": {...how every call goes over HTTP...}, "entries": {"<area>.<verb>": {...}}, "unmapped": [...], "problems": [...]}

Each entry: kind (automation | data-source | object-read | object-write | platform-automation | http), rw, the binding name,
automation id and name, data source id, object, `send` (method, path, the body with every stored input, and the mode qa_api.mjs
uses to put the case's params in), fixed (values the app always sends for this key), params (name -> type, required, means),
answer, refusal, who_may_code (what the code's comments say), book_action (+ its who_may) when the book names the automation,
wrapper and file.

The static half (ids, envelopes, names, book actions, which files import each binding) is re-read on every run; the hand file
holds what a parser cannot be trusted with (op values, meanings, quirks). `--check` exits 1 when a binding the app imports has
no entry, an entry names a binding that does not exist, or a key is duplicated.
"""
import argparse
import glob
import json
import os
import re
import subprocess
import sys
from collections import defaultdict
from datetime import datetime, timezone

ROOT = os.getcwd()
HAND = os.path.join(os.path.dirname(os.path.abspath(__file__)), "qa_callmap_hand.json")
EXEC_PATH = "/api/workflow/execute/node"
CALLABLES_CONTEXT = {"appName": "callables", "resourceName": "callables_call_automation"}


def read(p):
    with open(os.path.join(ROOT, p), encoding="utf-8") as f:
        return f.read()


def load_json(p, default=None):
    try:
        with open(os.path.join(ROOT, p), encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return default


# ---------------------------------------------------------------- static parse

def parse_callables():
    """Every `export const NAME = { id, context, automationId, storedInputs, overridable }` in callables.ts."""
    t = read("app/src/data/callables.ts")
    consts = dict(re.findall(r"export const ([A-Z0-9_]+)\s*:\s*string\s*=\s*'([^']*)'", t))
    out = {}
    for m in re.finditer(r"export const ([A-Z0-9_]+) = \{\n(.*?)\n\} as const", t, re.S):
        name, body = m.group(1), m.group(2)
        # the names a const holds stand in for their values
        for c, v in consts.items():
            body = re.sub(rf"(?<![A-Z0-9_]){c}(?![A-Z0-9_])", json.dumps(v), body)
        g = lambda rx: (re.search(rx, body, re.S) or [None, None])[1]
        sid, ctx, aid = g(r'\bid:\s*"([^"]+)"'), g(r"\bcontext:\s*(\{.*?\})\s*,\n"), g(r'\bautomationId:\s*"([^"]+)"')
        stored = g(r"\bstoredInputs:\s*(\{.*\})\s*,\s*\n\s*overridable:")
        over = g(r"\boverridable:\s*(\[.*?\])")
        try:
            out[name] = {"id": sid, "context": json.loads(ctx), "automationId": aid, "storedInputs": json.loads(stored), "overridable": json.loads(over or "[]")}
        except (TypeError, ValueError) as e:
            out[name] = {"error": f"could not parse: {e}"}
    return out


def parse_storage():
    t = read("app/src/data/bindings.ts")
    out = {}
    for name in ("FETCH", "FETCH_ONE", "CREATE", "UPDATE", "DELETE"):
        m = re.search(rf"export const {name} = \{{\n(.*?)\n\}} as const", t, re.S)
        body = m.group(1)
        sid = re.search(r'\bid:\s*"([^"]+)"', body).group(1)
        ctx = json.loads(re.search(r"\bcontext:\s*(\{.*?\})\s*,\n", body).group(1))
        stored = json.loads(re.search(r"\bstoredInputs:\s*(\{.*\})\s*,\s*\n\s*overridable:", body, re.S).group(1))
        out[name] = {"id": sid, "context": ctx, "storedInputs": stored}
    ent = dict(re.findall(r"^\s+(\w+):\s*'([A-Za-z0-9_]+)',", re.search(r"export const ENTITY = \{(.*?)\} as const", t, re.S).group(1), re.M))
    return out, ent


def parse_internals():
    t = read("app/src/data/callable.ts")
    m = re.search(r"\(\{\s*m:\s*'(\w+)',\s*s:\s*PAGE_SLUG,\s*c:\s*'(\w+)',\s*p:\s*'(\w+)'\s*\}\)", t)
    return {"m": m.group(1), "s": "e_global_{app_id}", "c": m.group(2), "p": m.group(3)} if m else None


def app_id():
    for p in ("app/.env.local", "app/.env", "app/.env.development"):
        try:
            for line in read(p).splitlines():
                m = re.match(r"\s*(?:export\s+)?VITE_APPLICATION_ID\s*=\s*['\"]?([A-Za-z0-9_-]+)", line)
                if m:
                    return m.group(1), p
        except FileNotFoundError:
            continue
    return None, None


def importers():
    """binding name -> app files (not tests, not callables.ts) that name it."""
    names = set(re.findall(r"export const ([A-Z0-9_]+) = \{", read("app/src/data/callables.ts")))
    out = defaultdict(set)
    for p in glob.glob(os.path.join(ROOT, "app/src/**/*.ts*"), recursive=True):
        rel = os.path.relpath(p, ROOT)
        if re.search(r"\.(test|spec|stories)\.", rel) or rel.endswith("data/callables.ts") or "__fixtures__" in rel:
            continue
        try:
            t = open(p, encoding="utf-8").read()
        except (UnicodeDecodeError, IsADirectoryError):
            continue
        for n in names:
            if re.search(rf"(?<![A-Z0-9_]){n}(?![A-Z0-9_])", t):
                out[n].add(rel)
    return out


def automation_names():
    best = {}
    for p in glob.glob(os.path.join(ROOT, "backend/entities/WORKFLOW_DEFINITION/*.json")):
        m = re.match(r"([0-9a-f]{24})_(\d+)\.json$", os.path.basename(p))
        if not m:
            continue
        aid, ver = m.group(1), int(m.group(2))
        if aid in best and best[aid][0] >= ver:
            continue
        try:
            e = json.load(open(p, encoding="utf-8")).get("entity", {})
        except ValueError:
            continue
        best[aid] = (ver, e.get("name"))
    return {k: v[1] for k, v in best.items()}


# ---------------------------------------------------------------- book actions

def book_index():
    inv = load_json("prd-work/qa/inventory.json", {}) or {}
    pages = {}
    for a in inv.get("actions", []):
        try:
            pages[a["id"]] = (a, read(a["file"]))
        except (FileNotFoundError, KeyError):
            continue
    return pages


AREA_THING = {"request-note": "activity", "request-activity": "activity", "request-document": "document", "request-comment": "comment",
              "request-email": "email", "deal-team": "deal-team", "playbook-clause": "playbook-clause", "playbook-version": "playbook-version",
              "playbook-comment": "playbook-comment", "repository": "repository", "repository-import": "repository", "settings": "setting"}


def find_action(entry, aid, aname, pages):
    """The book action whose page names this automation (by id or name), scored by how well its id matches the call.

    A page that only mentions the automation is not enough: the winner needs evidence that it is the action itself
    (its id holds the automation's name, the op value or the verb) and a clear lead; otherwise the candidates are listed.
    """
    if not aid and not aname:
        return None, []
    cands = [(i, a, t) for i, (a, t) in pages.items() if (aid and aid in t) or (aname and aname in t)]
    if not cands:
        return None, []
    area, verb = entry["key"].split(".", 1)
    opv = next((str(v) for k, v in (entry.get("fixed") or {}).items() if k in ("op", "action", "mode", "field") and isinstance(v, str)), "")
    slug = re.sub(r"[^a-z0-9]+", "-", (aname or "").lower()).strip("-")
    thing_word = AREA_THING.get(area, area)

    def score(c):
        i, a, t = c
        s = 0
        last = i.split(".")[-1]
        tail = re.sub(r"[^a-z0-9]+", "-", opv.lower()).strip("-")
        if slug and slug in i:
            s += 5
        if opv and (last.endswith("-" + tail) or last == tail):
            s += 5
        v = verb.split(".")[-1]
        if v and (last == v or last.endswith("-" + v) or last.startswith(v + "-")):
            s += 4
        if thing_word and thing_word in (a.get("thing") or i.split(".")[0]):
            s += 2
        if opv and (f"`{opv}`" in t):
            s += 1
        if a.get("file", "").endswith("00-about.md"):
            s -= 3
        return s

    ranked = sorted(cands, key=score, reverse=True)
    ids = [c[0] for c in ranked]
    top = score(ranked[0])
    if top < 6 or (len(ranked) > 1 and score(ranked[1]) == top):
        return None, ids[:6]
    return ranked[0][0], ids[:6]


# ---------------------------------------------------------------- build

SORT_RX = re.compile(r"field:\s*'([\w.]+)'\s*,\s*order:\s*'(ASC|DESC)'")


def parse_sort(text):
    """App sort from the hand notes: "sort properties.n ASC, id ASC" or "{field:'x',order:'DESC'}"."""
    if not text:
        return None
    m = SORT_RX.findall(text)
    if m:
        return [{"field": f, "order": o} for f, o in m]
    m = re.search(r"\bsort:?\s+((?:[\w.]+ (?:ASC|DESC)(?:,\s*)?)+)", text)
    if not m:
        return None
    out = []
    for part in re.split(r",\s*", m.group(1).strip()):
        f, o = part.rsplit(" ", 1)
        if not re.match(r"^(id|properties\.|createdTime|modifiedTime|mTm|cTm|oUId)", f):
            f = "properties." + f
        out.append({"field": f, "order": o})
    return out


def parse_limit(text):
    m = re.search(r"\blimit[: ]+(\d+)", text or "")
    return int(m.group(1)) if m else None


STORAGE_PARAMS = {
    "where": {"type": "object|array", "required": False, "means": "filter: {field: value} (EQUAL; a list value is IN; `id` is the record id, any other name is properties.<name>), or a list of {property, filter:{operator, value}} leaves"},
    "sort": {"type": "array", "required": False, "means": "[{field, order: ASC|DESC}] (default: the app's own sort)"},
    "limit": {"type": "number", "required": False, "means": "rows per page (default: the app's)"},
    "offset": {"type": "number", "required": False, "means": "rows to skip"},
    "search": {"type": "object", "required": False, "means": "{fields:[...], expression} (default {} = none)"},
}


def build(hand, callables, storage, entity, internals, appid, names, imp, pages):
    entries, problems = {}, []
    covered = set()
    for e in hand["entries"]:
        k = e["key"]
        if k in entries:
            problems.append(f"duplicate key {k}")
            continue
        b = e.get("binding")
        kind = e.get("kind")
        row = {"kind": kind, "rw": e.get("rw"), "binding": b, "object": e.get("object"), "fixed": e.get("fixed") or {}, "params": e.get("params") or {},
               "answer": e.get("answer"), "refusal": e.get("refusal"), "who_may_code": e.get("who_may_code"), "wrapper": e.get("wrapper"), "file": e.get("file"), "notes": e.get("notes")}
        aid = None
        if kind == "http":
            h = e["http"]
            row["send"] = {"mode": "raw", "method": h["method"], "path": h["path"], "body": h["body"], "app_headers": h.get("app_headers", True)}
        elif e.get("special"):
            sp = e["special"]
            row["send"] = {"mode": sp["mode"], "method": "POST", "path": EXEC_PATH, "body": sp["body"], **({"internals": False} if sp.get("internals") is False else {})}
            aid = sp["body"].get("inputs", {}).get("automationId")
            if kind == "automation" and e.get("rw") == "read":
                row["kind"] = "data-source"
        elif kind == "platform-automation":
            row["platform_automation"] = b
            row["send"] = {"mode": "platform", "method": "POST", "path": EXEC_PATH, "body": {"context": CALLABLES_CONTEXT, "inputs": {}}}
            row["notes"] = (row.get("notes") or "") + " The automation id is read at run time from the platform_automation record named in `binding` (POST /api/entity/platform_automation/find-by-ids)."
        elif b in callables:
            c = callables[b]
            if "error" in c:
                problems.append(f"{k}: binding {b}: {c['error']}")
                continue
            covered.add(b)
            aid = c["automationId"]
            inputs = {kk: vv for kk, vv in c["storedInputs"].items() if kk != "parameters"}
            row["send"] = {"mode": "parameters", "method": "POST", "path": EXEC_PATH, "body": {"id": c["id"], "context": c["context"], "inputs": inputs, "options": {}}}
            row["datasource_id"] = c["id"]
            row["automation_id"] = aid
            row["overridable"] = c["overridable"]
            extra = [p for p in list(row["params"]) + list(row["fixed"]) if p not in c["overridable"]]
            if extra:
                row["sent_outside_overridable"] = extra
            # a callable that only reads is reached through its data source
            if kind in ("automation", "data-source"):
                row["kind"] = "data-source" if e.get("rw") == "read" else "automation"
        elif b in storage:
            s = storage[b]
            obj = e.get("object")
            if obj and obj not in entity.values() and not re.match(r"^[a-z_]+$", obj):
                problems.append(f"{k}: object {obj} is not in ENTITY")
            mode = {"FETCH": "fetch", "FETCH_ONE": "fetch-one", "CREATE": "create", "UPDATE": "update", "DELETE": "delete"}[b]
            inputs = dict(s["storedInputs"])
            inputs["object_type"] = obj
            text = " ".join([e.get("notes") or ""] + [json.dumps(v) for v in (e.get("params") or {}).values()])
            if mode in ("fetch", "fetch-one"):
                inputs["triggerInputCondition"] = {}
            if mode == "fetch":
                sort_means = str(((e.get("params") or {}).get("sortBy") or {}).get("means") or "")
                inputs["sortBy"] = parse_sort(text) or parse_sort("sort " + sort_means) or []
                inputs["page"] = {"paginateBy": "OFFSET", "limit": parse_limit(text) or 200, "offset": 0}
                inputs["searchField"] = {}
            if mode == "create":
                inputs.pop("rawPayload", None)
            if mode == "update":
                inputs.pop("rawPayload", None)
                inputs.pop("recordId", None)
            if mode == "delete":
                inputs.pop("entityId", None)
            row["send"] = {"mode": mode, "method": "POST", "path": EXEC_PATH, "body": {"id": s["id"], "context": s["context"], "inputs": inputs}}
            row["datasource_id"] = s["id"]
            if mode in ("fetch", "fetch-one"):
                row["params"] = {kk: vv for kk, vv in STORAGE_PARAMS.items() if mode == "fetch" or kk == "where"}
                row["kind"] = "object-read"
            elif mode == "create":
                row["params"] = {"<field>": {"type": "any", "required": False, "means": "each field of the new record (rawPayload); see the object's schema"}, **{kk: vv for kk, vv in row["params"].items() if kk not in ("rawPayload",)}}
                row["kind"] = "object-write"
            elif mode == "update":
                row["params"] = {"recordId": {"type": "string", "required": True, "means": "the record id"}, "<field>": {"type": "any", "required": True, "means": "the WHOLE record's fields: the endpoint replaces properties"}}
                row["kind"] = "object-write"
            else:
                row["params"] = {"entityId": {"type": "string", "required": True, "means": "the record id (a hard delete)"}}
                row["kind"] = "object-write"
        else:
            problems.append(f"{k}: binding {b!r} is neither in callables.ts nor bindings.ts")
            continue
        if aid:
            row["automation_id"] = aid
            row["automation_name"] = names.get(aid)
        if b in imp:
            row["imported_by"] = sorted(imp[b])
        act, cands = find_action({"key": k, "fixed": row["fixed"]}, aid, names.get(aid) if aid else None, pages)
        if e.get("book_action"):
            # a hand-checked action wins over the page search
            if e["book_action"] in pages:
                act, cands = e["book_action"], []
                row["book_action_from"] = "hand"
            else:
                problems.append(f"{k}: hand book_action {e['book_action']} is not an action in the inventory")
        if act:
            a = pages[act][0]
            row["book_action"] = act
            row["book_who_may"] = a.get("who_may")
            row["book_feature"] = a.get("feature")
        elif cands:
            row["book_action_candidates"] = cands
        entries[k] = row
    # bindings the app imports that no entry covers
    unmapped = list(hand.get("unmapped", []))
    covered |= {u.get("binding") for u in unmapped if u.get("binding")}
    for b, c in callables.items():
        if b in covered:
            continue
        files = sorted(imp.get(b, []))
        if b.endswith(("_ID", "_AUTOMATION_ID")):
            continue
        if files:
            problems.append(f"binding {b} is imported by {', '.join(files)} but no callmap entry names it")
            unmapped.append({"key": None, "binding": b, "why": f"imported by {', '.join(files)} but never sent by any screen the code reads (no wrapper call found)", "automation_name": names.get(c.get("automationId"))})
        else:
            unmapped.append({"key": None, "binding": b, "why": "never imported outside callables.ts: the app does not call it", "automation_name": names.get(c.get("automationId"))})
    return entries, unmapped, problems


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--out", default="prd-work/qa/callmap.json")
    ap.add_argument("--check", action="store_true", help="exit 1 on a problem")
    a = ap.parse_args()
    hand = json.load(open(HAND, encoding="utf-8"))
    callables = parse_callables()
    storage, entity = parse_storage()
    internals = parse_internals()
    appid, appid_file = app_id()
    if internals and appid:
        internals["s"] = internals["s"].replace("{app_id}", appid)
    names = automation_names()
    imp = importers()
    pages = book_index()
    entries, unmapped, problems = build(hand, callables, storage, entity, internals, appid, names, imp, pages)
    try:
        commit = subprocess.check_output(["git", "rev-parse", "--short", "HEAD"], text=True).strip()
    except Exception:
        commit = None
    by_area = defaultdict(int)
    for k in entries:
        by_area[k.split(".")[0]] += 1
    out = {
        "made_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"), "commit": commit, "made_by": "qa_callmap.py",
        "transport": {
            "path": EXEC_PATH, "method": "POST",
            "headers": {"content-type": "application/json", "x-ua-app": appid, "x-ua-timezone": "the browser's zone", "x-ua-timestamp": "now, ISO"},
            "app_id_from": appid_file,
            "cookies": "the signed-in session's cookies (qa_browser.mjs `api` sends the call from inside the page, so they ride along; nothing is copied out)",
            "internals": internals,
            "body": "{id: <data source id>, context: {...}, inputs: {...every stored input..., parameters: {__internals__, ...params}}, options: {}} for a callable; {id, context, inputs: {...stored, object_type, ...}} for a storage read or write",
            "answer": "HTTP 200 with {executionInstanceId, id, response: <the automation's output>}. A refused automation STILL answers 200: success:false + message, or ok:false + error/errors[], or a non-empty error. A thrown automation answers 500 with message 'Workflow execution failed' and the reason in rootCauseMessage.",
            "kinds": {"automation": "a callable automation that writes", "data-source": "a callable automation that only reads (a gated read)", "object-read": "the generic storage read (FETCH / FETCH_ONE) on one object: no server-side access check", "object-write": "the generic storage create / update / delete on one object", "platform-automation": "a platform automation found by its platform_automation id", "http": "a plain REST call"},
            "modes": {"parameters": "params go in inputs.parameters next to __internals__", "fetch": "params where/sort/limit/offset/search become triggerInputCondition/sortBy/page/searchField", "fetch-one": "params.where becomes triggerInputCondition", "create": "params become rawPayload", "update": "params.recordId + the rest as rawPayload (whole record)", "delete": "params.entityId", "platform": "automation id resolved by name, params go in inputs.parameters", "inputs": "params merge into inputs", "raw": "params merge into the JSON body; {name} in the path is filled from params"},
        },
        "count": len(entries), "by_area": dict(sorted(by_area.items())), "with_book_action": sum(1 for e in entries.values() if e.get("book_action")),
        "entries": dict(sorted(entries.items())), "unmapped": unmapped, "problems": problems,
    }
    os.makedirs(os.path.dirname(os.path.join(ROOT, a.out)), exist_ok=True)
    with open(os.path.join(ROOT, a.out), "w", encoding="utf-8") as f:
        json.dump(out, f, indent=1, ensure_ascii=False)
        f.write("\n")
    with_book = sum(1 for e in entries.values() if e.get("book_action"))
    print(f"entries={len(entries)} with_book_action={with_book} unmapped={len(unmapped)} problems={len(problems)} -> {a.out}")
    print("by area: " + ", ".join(f"{k} {v}" for k, v in sorted(by_area.items())))
    for p in problems:
        print("  problem:", p)
    if a.check and problems:
        sys.exit(1)


if __name__ == "__main__":
    main()
