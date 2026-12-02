#!/usr/bin/env python3
"""Every field a proof row's check names must be one the app really gives back or stores.

    python3 check_fields.py <book> --inventory <inventory.json> [--backend <dir>] [--ids <proof ids>]

A check names a field in backticks (`reminderId`) or as a `field: value` pair. A run, api or stored
check that names no field is a fault: it would pass with nothing checked. A screen check needs none.
On 2 December 96% of legal-brain's rows and 93% of CP-Marketwise's named no field, so check_pr does not
refuse an old row for it; agree does refuse a new one. Fields of a `run` or
`api` check are looked up in the export of the automation the row runs:
  - the result schema: entity.nodes[type START].inputs.result.properties
  - the output step: entity.nodes[type STOP].inputs.result, the fields that step passes on by name
A field is carried only when both name it. A field an inner step makes (entity.nodes[*].inputs.output)
never reaches the run's output unless the STOP step passes it on and the result schema allows it.
Fields of a `stored` check are looked up on the stored objects the row's action writes:
entity.input.schema.properties of ENTITY_TYPE/<table>_<n>.json.

The automation of a row: an automation id or name its words give, else the inventory action of each
rule it proves (the book action id is the rule id before `.r.`), else the automation file its rules
quote. --backend defaults to the backend root the inventory names. Prints one line per missing field,
exit 1 when any.
"""
import argparse
import glob
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "write-prd", "book", "scripts"))
import data  # noqa: E402
import parse  # noqa: E402
import render  # noqa: E402

AUTOMATIONS_DIR = os.path.join("entities", "WORKFLOW_DEFINITION")
OBJECTS_DIR = os.path.join("entities", "ENTITY_TYPE")
AUTOMATION_ID = re.compile(r"\b[0-9a-f]{24}\b")
QUOTED_FILE = re.compile(r"WORKFLOW_DEFINITION/([0-9a-f]{24})_\d+\.json")
BACKTICK = re.compile(r"`([^`]+)`")
NAME = re.compile(r"[A-Za-z_][\w.]*")
PAIR = re.compile(r"(?<![\w.:/])([A-Za-z_][\w.]*)\s*:(?!//)\s*(?=\S)")
# words before a colon that are never a field: the parts of an expected cell, and links
NOT_FIELDS = {"screen", "stored", "api", "run", "if", "fail", "note", "http", "https", "e.g", "i.e"}


def fields_named(what):
    """The field names a check's words give, in order, once each."""
    out = []
    for inner in BACKTICK.findall(what):
        m = NAME.match(inner.strip())
        if m:
            out.append(m.group(0))
    for name in PAIR.findall(BACKTICK.sub(" ", what)):
        if name.lower() not in NOT_FIELDS:
            out.append(name)
    return list(dict.fromkeys(n.strip(".") for n in out))


def latest(folder, key):
    """The file <key>_<n>.json with the highest n, or None."""
    best = None
    for p in glob.glob(os.path.join(folder, f"{glob.escape(key)}_*.json")):
        m = re.search(r"_(\d+)\.json$", p)
        if m and (best is None or int(m.group(1)) > best[0]):
            best = (int(m.group(1)), p)
    return best[1] if best else None


def read_json(p):
    with open(p, encoding="utf-8") as fh:
        return json.load(fh)


class Export:
    """What one automation export says its run gives back."""

    def __init__(self, path):
        self.path = path
        e = read_json(path).get("entity") or {}
        self.name = e.get("name") or os.path.basename(path)
        nodes = e.get("nodes") or []
        self.schema = None
        for n in nodes:
            if n.get("type") == "START":
                r = (n.get("inputs") or {}).get("result")
                if isinstance(r, dict):
                    self.schema = (self.schema or set()) | set(r.get("properties") or {})
        self.stop = set()
        self.stop_open = False
        for n in nodes:
            if n.get("type") == "STOP":
                r = (n.get("inputs") or {}).get("result")
                if isinstance(r, dict):
                    self.stop |= set(r)
                elif isinstance(r, str) and r.strip():
                    self.stop_open = True
        self.inner = {}
        for n in nodes:
            if n.get("type") in ("START", "STOP"):
                continue
            out = (n.get("inputs") or {}).get("output")
            if isinstance(out, dict):
                for f in out.get("properties") or {}:
                    self.inner.setdefault(f, n.get("id"))

    def carries(self, field):
        if self.schema is None and not self.stop and not self.stop_open:
            return False
        in_schema = self.schema is None or field in self.schema
        in_stop = self.stop_open or field in self.stop
        return in_schema and in_stop

    def where(self, field):
        schema = "none" if self.schema is None else ", ".join(sorted(self.schema)) or "no fields"
        stop = "a whole value" if self.stop_open else ", ".join(sorted(self.stop)) or "nothing"
        text = (f"{os.path.basename(self.path)} result schema ({schema}) and STOP step ({stop})")
        if field in self.inner:
            text += f"; found only in inner step {self.inner[field]}, which the run's output never carries"
        return text


class Lookup:
    """The inventory and backend of one app, read once."""

    def __init__(self, B, inventory, backend=None):
        self.B = B
        inv = read_json(inventory)
        if backend is None:
            roots = [s.get("root") for s in inv.get("sources") or [] if s.get("kind") == "backend"]
            backend = os.path.join(os.path.dirname(os.path.abspath(inventory)), roots[0]) if roots else ""
        self.backend = backend
        self.actions = {a["id"]: a for a in inv.get("actions") or []}
        self.autos = {a["id"]: a for a in inv.get("automations") or []}
        self.tables = {t["id"]: t.get("table") for t in inv.get("things") or []}
        self.exports = {}
        self.objects = {}

    def export(self, aid):
        if aid not in self.exports:
            p = latest(os.path.join(self.backend, AUTOMATIONS_DIR), aid)
            self.exports[aid] = Export(p) if p else None
        return self.exports[aid]

    def object_fields(self, table):
        if table not in self.objects:
            p = latest(os.path.join(self.backend, OBJECTS_DIR), table)
            e = read_json(p).get("entity") or {} if p else {}
            props = None
            for holder in (((e.get("schema") or {}).get("schema")), e.get("schema"), (e.get("input") or {}).get("schema")):
                if isinstance(holder, dict) and isinstance(holder.get("properties"), dict):
                    props = set(holder["properties"])
                    break
            self.objects[table] = props
        return self.objects[table]

    def book_actions(self, row):
        """The book action ids of the rules a row proves, and the ones its action words name."""
        out = set()
        for rid in render.common.rules_of_row(self.B, render.book_row(row)):
            head = rid.split(".r.")[0]
            if head in self.B["actions"]:
                out.add(head)
        out |= {a for a in self.B["actions"] if re.search(rf"(?<![\w.]){re.escape(a)}(?![\w-])", row.get("action") or "")}
        return out

    def automations(self, row):
        """The automation ids a row runs, by the first way that finds any."""
        words = " ".join([row.get("action") or ""] + [c["what"] for c in row["checks"]])
        named = {i for i in AUTOMATION_ID.findall(words) if i in self.autos}
        named |= {i for i, a in self.autos.items() if a.get("name") and a["name"].lower() in words.lower()}
        if named:
            return named
        by_action = {self.actions[a]["automation"] for a in self.book_actions(row)
                     if a in self.actions and self.actions[a].get("automation")}
        if by_action:
            return by_action
        quoted = set()
        for rid in render.common.rules_of_row(self.B, render.book_row(row)):
            quoted |= set(QUOTED_FILE.findall(self.B["rules"].get(rid, {}).get("sources") or ""))
        return quoted

    def stored_tables(self, row):
        tables = set()
        for a in self.book_actions(row):
            act = self.actions.get(a) or {}
            if self.tables.get(act.get("thing")):
                tables.add(self.tables[act["thing"]])
            tables |= set(act.get("writes") or [])
        for aid in self.automations(row):
            tables |= set((self.autos.get(aid) or {}).get("writes") or [])
        return tables


NO_FIELD = "check names no field"


def row_faults(look, row, need_fields=True):
    out = []
    for c in row["checks"]:
        names = fields_named(c["what"])
        if not names:
            if need_fields and c["where"] in ("run", "api", "stored"):
                out.append(f"{row['id']}: {c['where']} {NO_FIELD}, so nothing can be checked; name it in "
                           "backticks, with its table for a stored check (`task.state`) and the automation "
                           "id in the words for a run check")
            continue
        if c["where"] in ("run", "api"):
            exports = [(aid, look.export(aid)) for aid in sorted(look.automations(row))]
            found = [x for _aid, x in exports if x]
            for f in names:
                first = f.split(".")[0]
                if first == "result" and "." in f:
                    first = f.split(".")[1]
                if not exports:
                    out.append(f"{row['id']}: {c['where']} field {f}: no automation found for this row "
                               f"(no automation id or name in its words, no inventory action for its rules, "
                               f"no automation file its rules quote)")
                elif not found:
                    out.append(f"{row['id']}: {c['where']} field {f}: no export file for automation "
                               f"{', '.join(a for a, _x in exports)} under {os.path.join(look.backend, AUTOMATIONS_DIR)}")
                elif not any(x.carries(first) for x in found):
                    out.append(f"{row['id']}: {c['where']} field {f} is not carried by the run of "
                               + "; ".join(f"{x.name}: looked in {x.where(first)}" for x in found))
        elif c["where"] == "stored":
            tables = look.stored_tables(row)
            for f in names:
                parts = f.split(".")
                here = tables
                if len(parts) > 1 and (parts[0] in look.tables.values() or parts[0] in look.tables):
                    here = {look.tables.get(parts[0], parts[0])}
                    parts = parts[1:]
                known = {t: look.object_fields(t) for t in sorted(here)}
                if not any(fs is not None and parts[0] in fs for fs in known.values()):
                    where = ", ".join(f"{t} ({'no export' if fs is None else len(fs)} fields)"
                                      for t, fs in known.items()) or "no stored object for the row's action; name the table, like `task.state`"
                    out.append(f"{row['id']}: stored field {f} is on none of: {where}")
    return out


def faults(book, inventory, backend=None, ids=None, B=None, need_fields=True):
    """One line per field a proof row names that the app does not give back or store. With need_fields,
    also one line per run, api or stored check that names no field."""
    B = B or parse.parse(book)
    rows = data.load(book, "proofs")
    if ids:
        have = {r["id"] for r in rows}
        unknown = [i for i in ids if i not in have]
        if unknown:
            return [f"{i}: no such proof row" for i in unknown]
        rows = [r for r in rows if r["id"] in ids]
    if not inventory or not os.path.isfile(inventory):
        return [f"no inventory at {inventory}: pass --inventory <inventory.json>"]
    look = Lookup(B, inventory, backend)
    out = []
    for r in rows:
        out += row_faults(look, r, need_fields)
    return out


def split_ids(values):
    return [i for v in values or [] for i in re.split(r"[\s,]+", v) if i]


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("book")
    ap.add_argument("--inventory", required=True)
    ap.add_argument("--backend")
    ap.add_argument("--ids", nargs="*")
    a = ap.parse_args(argv)
    try:
        bad = faults(a.book, a.inventory, a.backend, split_ids(a.ids))
    except data.DataError as e:
        print(f"refused: {e}", file=sys.stderr)
        return 1
    for line in bad:
        print(line)
    if not bad:
        print("every field the proof rows name is carried or stored")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
