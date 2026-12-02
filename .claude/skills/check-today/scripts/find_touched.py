#!/usr/bin/env python3
"""Lists every book row and code file a slice may touch, so the reader starts from a full list.

    python3 scripts/find_touched.py <book> --inventory <inventory.json> --out <slice-dir>
        [--seed id,id,...] [--gaps --slice <slice-id>] [--as-built <dir>] [--max-callers 10]

Seeds are book ids: the actions the request changes and the things they write.
For code it lists each seed action's own source file (for a record the frontend writes, the only code
that does it), its automation's file and the files that start it. It also follows the inventory one hop:
the automations a seed automation calls, and every automation that writes a store the seed or called automations read.
With --gaps, the book id of every confirmed gap row of the --slice in <book>/data/gaps.json is a seed too.
A rule seed (or another row of an action page) lists itself, its action and thing by name, every book id its
rule block names (uses, states, examples and the rest) and the rows that name it, not its action's whole graph.
Its code is the files its sources cite, its action's code, and the files that name its thing's table.
Every row of a seed action is listed, its screen text rows (.t.) too. The holder table of every link that
points at a seed thing is searched like the thing's own table. An automation that more than --max-callers
others call (a shared gate, like a rights check) is skipped and counted: in the second run such gates added
about 200 files nobody needed.
Writes <slice-dir>/touched.json and prints the counts. Scripts find; the reader judges.
"""
import argparse
import os
import re
import sys
from datetime import datetime, timezone

from common import (VERSIONED, action_of, code_aliases, highest_version, load_json, md, parse, read, save_json,
                    shape, source_parts, split_sources, thing_of)
import data  # noqa: E402  (write-prd: the one reader of <book>/data/)
import levels  # noqa: E402  (write-prd: the rows one ticket's slice id holds)

TEXT_EXT = (".json", ".ts", ".tsx", ".js", ".jsx", ".py", ".groovy", ".sql", ".java", ".kt", ".go", ".rb", ".cs")
MAX_BYTES = 8_000_000
SKIP_DIRS = "node_modules,dist,build,docs,records,plans,specs,notes,fixtures,__tests__,test,tests"


def seeds_from_gaps(book, slice_id):
    return [r["book_id"] for r in levels.slice_rows(data.load(book, "gaps"), slice_id, ("confirmed",)) if r.get("book_id")]


class Finder:
    def __init__(self, B, inv, aliases, skip_dirs=(), max_callers=10):
        self.B, self.inv, self.aliases, self.skip_dirs = B, inv, aliases, set(skip_dirs)
        self.max_callers = max_callers
        self.skipped_gates = []
        self.rows = {}           # id -> {id, kind, page, why[]}
        self.code = {}           # alias:path -> {file, why[], version, highest}
        self.json_paths = []

    def page_of(self, i):
        pages = self.B["defs"].get(i) or ([self.B["things"][i]["rel"]] if i in self.B["things"] else [])
        return pages[0] if pages else "not in book"

    def add(self, i, why):
        if not i:
            return
        r = self.rows.setdefault(i, {"id": i, "kind": shape(i) or "unknown", "page": self.page_of(i), "why": []})
        if why not in r["why"]:
            r["why"].append(why)

    def add_code(self, alias, path, why):
        key = f"{alias}:{path}"
        full = os.path.join(self.aliases.get(alias, ""), path)
        m = VERSIONED.match(os.path.basename(path))
        version = top = None
        if m and os.path.isdir(os.path.dirname(full)):
            version = int(m.group(2))
            top = highest_version(os.path.dirname(full), m.group(1), m.group(3))
        c = self.code.setdefault(key, {"file": key, "why": [], "version": version, "highest": top})
        if why not in c["why"]:
            c["why"].append(why)

    # ---- book --------------------------------------------------------------------------
    def seed(self, i):
        B = self.B
        self.add(i, "seed")
        if i in B["actions"]:
            self.seed_action(i)
        elif action_of(i) in B["actions"]:
            # a rule or another row of an action page opens only its own touches, not the whole action (#268)
            self.seed_row(i, action_of(i))
        # a thing or an action opens the whole thing; a field, state, link or rule seed adds itself and names its thing
        t = thing_of(i)
        if t in B["things"]:
            if shape(i) == "thing" or i in B["actions"]:
                self.seed_thing(t)
            else:
                self.add(t, f"thing of {i}")

    def seed_row(self, i, a):
        """A seed inside an action page (a rule, an example, a case row): itself, its action by name, every book id
        its block names (uses, states, examples, questions, proofs and any other id field), the code files its
        sources cite, and every row that names it. A change to one rule's text once had to list the whole action's
        links, states and history, none of them changed (#268). A seed that read only uses and examples dropped
        the state its rule names and the flow file it cites (#337)."""
        B = self.B
        self.add(a, f"action of {i}")
        d = B["rules"].get(i) or B["examples"].get(i) or {}
        for key, val in d.items():
            if key in ("id", "sources") or key.startswith("_") or not isinstance(val, str):
                continue
            for x in md.as_list(val):
                if x != i and (shape(x) not in (None, "thing") or x in B["things"]):
                    self.add(x, f"named by {i}")
        for cell in md.as_list(d.get("sources")):
            for src in split_sources(cell):
                got = source_parts(src)
                if got:
                    self.add_code(got[0], got[1], f"source of {i}")
        for group, col in (("ripple", "rule"), ("partway", "rule"), ("cases", "rule, example or reason"),
                           ("screen_cases", "rule, example or reason"), ("screen_texts", "rule")):
            for rid, r in B[group].items():
                if re.search(rf"(?<![\w.-]){re.escape(i)}(?![\w-]|\.\w)", r.get(col) or ""):
                    self.add(rid, f"names {i}")

    def seed_action(self, a):
        B = self.B
        self.add(a, "seed action")
        for group in ("rules", "ripple", "partway", "cases"):
            for rid in B[group]:
                if rid.startswith(a + ".") or rid.startswith(a + "~"):
                    self.add(rid, f"row of {a}")
        # every other row the action page defines, its screen text rows (.t.) too (the second run missed them)
        for rid in B["defs"]:
            if rid.startswith(a + ".t.") or rid.startswith(a + ".k."):
                self.add(rid, f"row of {a}")
        for rid, k in B["kinds"].items():
            if a in k.get("calls actions", ""):
                self.add(rid, f"kind calls {a}")
        for rid, c in B["controls"].items():
            if a in c.get("action", ""):
                self.add(rid, f"control calls {a}")
        for rel, h in B["history"]:
            if a in h.get("action", ""):
                self.add(h["id"], f"history row written by {a}")

    def seed_thing(self, t):
        B = self.B
        self.add(t, "thing of a seed")
        for group in ("links", "states", "partway_states", "reach", "conds"):
            for rid in B[group]:
                if rid.startswith(t + "."):
                    self.add(rid, f"row of {t}")
        for rel, h in B["history"]:
            if h.get("id", "").startswith(t + "."):
                self.add(h["id"], f"history rule of {t}")
        for rel, k in B["keeps"]:
            if k.get("id", "").startswith(t + "."):
                self.add(k["id"], f"keep rule of {t}")
        # links that point at this thing, and the actions that change them
        into = [lid for lid, l in B["links"].items() if l.get("to", "").strip() == t]
        for lid in into:
            self.add(lid, f"points at {t}")
            for rid, r in B["ripple"].items():
                if rid.endswith("~" + lid):
                    self.add(rid, f"ripple on a link to {t}")
                    self.add(rid.split("~")[0], f"changes a link to {t}")
        # people part way through who reach this thing
        for rid, r in B["reach"].items():
            if any(lid in r.get("through link", "") for lid in into) or rid.startswith(t + "."):
                self.add(rid, f"people part way through reach {t}")
                for s in re.findall(r"[a-z][\w-]*\.s\.[\w-]+", r.get("part-way states", "")):
                    self.add(s, f"part-way state that reaches {t}")

    # ---- inventory and code --------------------------------------------------------------
    def from_inventory(self, seed_actions, seed_things):
        inv = self.inv
        tables = {th["id"]: th.get("table", "") for th in inv.get("things", [])}
        autos = {a["id"]: a for a in inv.get("automations", [])}
        auto_ids = set()
        for a in inv.get("actions", []):
            if a["id"] in seed_actions:
                # the action's own line: for a record the frontend writes, the only code that does it
                m = re.match(r'([a-z]+):([^\s:"]+)', a.get("source", ""))
                if m:
                    self.add_code(m.group(1), m.group(2), f"holds {a['id']}")
                aid = a.get("automation")
                if aid and aid in autos:
                    auto_ids.add(aid)
                    src = autos[aid].get("source", "")
                    m = re.match(r'([a-z]+):([^\s:"]+)', src)
                    if m:
                        self.add_code(m.group(1), m.group(2), f"runs {a['id']} (inventory version {a.get('version')})")
                for s in a.get("started_from", []):
                    m = re.match(r'([a-z]+):([^\s:"]+)', s.get("source", ""))
                    if m:
                        self.add_code(m.group(1), m.group(2), f"starts {a['id']}")
        # one hop: the automations the seed automations call, and the writers of every store
        # the seed or called automations read (a stale or wrong store breaks the seed's answer)
        callers = {}
        for aid, a in autos.items():
            for cid in a.get("calls", []) or []:
                callers.setdefault(cid, set()).add(aid)

        def gate(aid):
            if len(callers.get(aid, ())) > self.max_callers:
                if aid not in self.skipped_gates:
                    self.skipped_gates.append(aid)
                return True
            return False

        called = set()
        for aid in sorted(auto_ids):
            for cid in autos[aid].get("calls", []) or []:
                if cid in autos and cid not in auto_ids and not gate(cid):
                    called.add(cid)
                    self.add_auto(autos[cid], f"called by {autos[aid].get('name', aid)}")
        reads = set()
        for aid in auto_ids | called:
            reads |= set(autos[aid].get("reads", []) or [])
        for wid, w in sorted(autos.items()):
            if wid in auto_ids or wid in called or gate(wid):
                continue
            hit = sorted(reads & set(w.get("writes", []) or []))
            if hit:
                self.add_auto(w, f"writes {', '.join(hit)}, which a seed or called automation reads")
        auto_ids |= called
        for j in inv.get("json_id_paths", []):
            if j.get("points_to") in seed_things or j.get("holder") in seed_things:
                self.json_paths.append({"holder": j["holder"], "path": j["path"], "points_to": j.get("points_to"),
                                        "source": j.get("source", "")})
        words = set()
        # the holder of each link that points at a seed thing keeps its id: search its table too
        holders = {lid.split(".l.")[0] for lid, l in self.B["links"].items()
                   if l.get("to", "").strip() in seed_things and ".l." in lid}
        for t in sorted(set(seed_things) | holders):
            tb = tables.get(t, "")
            if tb.startswith("json:"):
                tb = tb[5:].split(".")[0]
            if tb:
                words.add(tb)
        self.grep(words, "names table")
        self.grep(auto_ids, "names automation")

    def add_auto(self, auto, why):
        m = re.match(r'([a-z]+):([^\s:"]+)', auto.get("source", ""))
        if m:
            self.add_code(m.group(1), m.group(2), f"{why} (inventory version {auto.get('version')})")

    def grep(self, words, why):
        if not words:
            return
        pat = re.compile(r"(?<![\w])(" + "|".join(re.escape(w) for w in sorted(words)) + r")(?![\w])")
        for alias, root in self.aliases.items():
            for d, subdirs, names in os.walk(root):
                subdirs[:] = [s for s in subdirs if not s.startswith(".") and s not in self.skip_dirs]
                for n in names:
                    if not n.endswith(TEXT_EXT) or re.search(r"\.(test|spec)\.", n):
                        continue
                    full = os.path.join(d, n)
                    m = VERSIONED.match(n)
                    if m and highest_version(d, m.group(1), m.group(3)) != int(m.group(2)):
                        continue        # an older version never counts
                    try:
                        if os.path.getsize(full) > MAX_BYTES:
                            continue
                        hits = sorted(set(pat.findall(read(full))))
                    except OSError:
                        continue
                    if hits:
                        self.add_code(alias, os.path.relpath(full, root), f"{why} {', '.join(hits)}")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("book")
    ap.add_argument("--inventory", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--seed", default="")
    ap.add_argument("--gaps", action="store_true", help="seed from the book's confirmed gap rows of --slice")
    ap.add_argument("--slice", default="")
    ap.add_argument("--max-callers", type=int, default=10,
                    help="skip an automation that more than this many others call (a shared gate)")
    ap.add_argument("--skip-dirs", default=SKIP_DIRS,
                    help="comma list of folder names that hold notes or tests, not code")
    args = ap.parse_args()

    if not os.path.isfile(args.inventory):
        sys.exit(f"No inventory at {args.inventory}. If the app has no code yet, there is nothing to compare: "
                 "every book row of this slice is a gap. Otherwise run the code reader first.")
    B = parse(args.book)
    inv = load_json(args.inventory)
    aliases = code_aliases(inv, os.path.dirname(os.path.abspath(args.inventory)))
    seeds = [s.strip() for s in args.seed.split(",") if s.strip()]
    if args.gaps:
        seeds += seeds_from_gaps(args.book, args.slice)
    if not seeds:
        sys.exit("no seeds: give --seed, or --gaps with --slice")
    missing = [s for s in seeds if not shape(s)]
    if missing:
        sys.exit(f"not book ids: {missing}")

    f = Finder(B, inv, aliases, args.skip_dirs.split(","), args.max_callers)
    for s in seeds:
        f.seed(s)
    seed_actions = {s if s in B["actions"] else action_of(s) for s in seeds} & set(B["actions"])
    # a rule seed greps its action's thing's table too: the code that changes a rule is often a file no automation
    # of the inventory names, like a newer version of a flow (#337)
    seed_things = {s for s in seeds if shape(s) == "thing"} | {B["actions"][a].get("thing") for a in seed_actions}
    seed_things.discard(None)
    f.from_inventory(seed_actions, seed_things)

    out = {"slice": args.slice, "book": args.book, "inventory": args.inventory,
           "made_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"), "seeds": seeds,
           "rows": sorted(f.rows.values(), key=lambda r: r["id"]),
           "code": sorted(f.code.values(), key=lambda c: c["file"]),
           "json_paths": f.json_paths}
    path = os.path.join(args.out, "touched.json")
    save_json(path, out)
    stale = [c["file"] for c in out["code"] if c["version"] and c["highest"] and c["version"] < c["highest"]]
    print(f"seeds {len(seeds)}  book rows {len(out['rows'])}  code files {len(out['code'])}  "
          f"json paths {len(out['json_paths'])}  not in book {sum(r['page'] == 'not in book' for r in out['rows'])}")
    if f.skipped_gates:
        print(f"skipped {len(f.skipped_gates)} shared automations called by more than {args.max_callers} others: "
              f"{', '.join(sorted(f.skipped_gates))}")
    if stale:
        print(f"older than the highest version on disk (re-run the code reader): {stale}")
    print(f"wrote {path}")


if __name__ == "__main__":
    main()
