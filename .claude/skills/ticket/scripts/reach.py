#!/usr/bin/env python3
"""Lists what one ticket's change may reach, and writes that list onto the ticket row.

    python3 reach.py <book> --ticket <id> [--inventory <inventory.json>] [--as-built <dir>]
        [--pattern "<words>"] [--max-callers 10]

The seeds are the ticket's rules, the actions of those rules, and the things those actions write.
Each reach row is {kind, what, why, from}:
  row      a book row the change touches (from book): every row of a seed action, its screen text rows
           (.t.) too; for a rule seed, itself, its action by name, every id its block names and every
           row that names it; for a thing, its rows and the links that point at it.
  file     a code file, as its path from the app repo root (from code): each seed action's own source file, its automation,
           the files that start it, the automations it calls, every automation that writes a store a
           seed or called automation reads, the files a rule's sources cite, and the files that name a
           seed thing's table (only when 20 or fewer do; more are counted) or a seed automation.
  caller   a caller of a changed automation (from code), what is the caller's file, or its id when the
           inventory gives no file.
  pattern  with --pattern, every code file whose text holds the pattern (from code), why is the first
           line that holds it, trimmed to 120 characters. The match is a plain substring, any case;
           a pattern that starts with "re:" is a regular expression. When a hit is an automation, its
           callers are listed as caller rows: the inventory's calls, and every code file naming its id.
           A pattern that holds in more than --max-callers automations lists no callers.
An automation that more than --max-callers others call (a shared gate, like a rights check) is not
followed: it is skipped and counted. A changed automation's callers are always listed.
With --as-built, the as-built book is read the same way for the seeds it holds: its sources quote the
code of today.
Writes the list onto the ticket row in data/tickets.json and prints the counts by kind. Scripts find;
the reader judges.
"""
import argparse
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILLS = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, os.path.join(SKILLS, "write-prd", "book", "scripts"))
sys.path.append(os.path.join(SKILLS, "write-prd", "readers"))
import data  # noqa: E402  (write-prd: the one reader and writer of <book>/data/)
import md  # noqa: E402
from ids import action_of, shape, thing_of  # noqa: E402
from parse import SRC, parse  # noqa: E402
from roots import find_root  # noqa: E402  (write-prd: how a sources root is read)

TEXT_EXT = (".json", ".ts", ".tsx", ".js", ".jsx", ".py", ".groovy", ".sql", ".java", ".kt", ".go", ".rb", ".cs")
MAX_BYTES = 8_000_000
SKIP_DIRS = ("node_modules", "dist", "build", "docs", "records", "plans", "specs", "notes", "fixtures",
             "__tests__", "test", "tests")
VERSIONED = re.compile(r"^(.*)_(\d+)\.([A-Za-z0-9]+)$")
SOURCE_FILE = re.compile(r'([a-z]+):([^\s:"]+)')
WHY_CHARS = 120
# more files than this naming a seed's table are not listed, only counted: on LB-1028 there were 156,
# none of them a file the fix changed, and no reader judges 156 rows
TABLE_FILES_MAX = 20


def unversioned(path):
    """An export path without its save number: flows/notify_3.json -> flows/notify.json."""
    m = VERSIONED.match(path)
    return f"{m.group(1)}.{m.group(3)}" if m else path


def read(path):
    with open(path, errors="ignore") as fh:
        return fh.read()


def highest_version(folder, stem, ext):
    best = None
    for name in os.listdir(folder):
        m = VERSIONED.match(name)
        if m and m.group(1) == stem and m.group(3) == ext:
            best = max(best or 0, int(m.group(2)))
    return best


def code_aliases(inv, inv_dir):
    """alias -> folder, from the inventory's sources."""
    return {s["alias"]: find_root(s["root"], inv_dir) for s in (inv or {}).get("sources", []) if s.get("alias")}


def source_parts(src):
    """(alias, path) of one book source `alias:path "quote"`, or None."""
    m = SRC.fullmatch((src or "").strip()) or re.fullmatch(r'([a-z][\w-]*):(\S+?) "((?:[^"\\]|\\")*)"', (src or "").strip())
    return (m.group(1), m.group(2)) if m else None


def source_file(src):
    m = SOURCE_FILE.match(src or "")
    return (m.group(1), m.group(2)) if m else None


def callers_by_automation(inv):
    """Each automation id -> the automations and screen controls that call it."""
    known = {a["id"] for a in inv.get("automations", [])}
    out = {}
    for a in inv.get("automations", []):
        for c in a.get("calls", []) or []:
            out.setdefault(c.split(":")[0], set()).add(a["id"])
    for s in inv.get("screen_controls", []):
        calls = s.get("calls")
        for c in ([calls] if isinstance(calls, str) else list(calls or [])) + list(s.get("also_calls", [])):
            if c.split(":")[0] in known:
                out.setdefault(c.split(":")[0], set()).add(s["id"])
    return out


def code_files(aliases):
    """(alias, path relative to its root, full path) for every code file, newest version only."""
    for alias, root in sorted(aliases.items()):
        for d, subdirs, names in os.walk(root):
            subdirs[:] = sorted(s for s in subdirs if not s.startswith(".") and s not in SKIP_DIRS)
            for n in sorted(names):
                if not n.endswith(TEXT_EXT) or re.search(r"\.(test|spec)\.", n):
                    continue
                m = VERSIONED.match(n)
                if m and highest_version(d, m.group(1), m.group(3)) != int(m.group(2)):
                    continue
                full = os.path.join(d, n)
                try:
                    if os.path.getsize(full) > MAX_BYTES:
                        continue
                except OSError:
                    continue
                yield alias, os.path.relpath(full, root), full


class Reach:
    def __init__(self, inv, aliases, max_callers=10, repo=None):
        self.inv, self.aliases, self.max_callers = inv, aliases, max_callers
        self.repo = repo   # the app repo root; a file row's what is the path from here, the one a PR diff names
        self.rows = {}           # (kind, what) -> {kind, what, why[], from}
        self.skipped_gates = {}  # automation id -> caller count
        self.many_callers = {}   # changed automation id -> caller count, when over max_callers
        self.table_files = {}    # table -> count of files that name it, when over TABLE_FILES_MAX
        self.wide_pattern = 0    # automations the pattern hit, when over max_callers: their callers are not listed

    def put(self, kind, what, why, where):
        r = self.rows.setdefault((kind, what), {"kind": kind, "what": what, "why": [], "from": where})
        if why not in r["why"]:
            r["why"].append(why)

    def add(self, i, why):
        if i:
            self.put("row", i, why, "book")

    def add_code(self, alias, path, why, kind="file"):
        """A versioned file is listed at the newest version on disk, the one a change edits."""
        full = os.path.join(self.aliases.get(alias, ""), path)
        m = VERSIONED.match(os.path.basename(path))
        if m and os.path.isdir(os.path.dirname(full)):
            top = highest_version(os.path.dirname(full), m.group(1), m.group(3))
            if top and top > int(m.group(2)):
                path = os.path.join(os.path.dirname(path), f"{m.group(1)}_{top}.{m.group(3)}")
        full = os.path.join(self.aliases.get(alias, ""), path)
        what = os.path.relpath(full, self.repo) if self.repo and self.aliases.get(alias) else f"{alias}:{path}"
        self.put(kind, what, why, "code")

    # ---- book --------------------------------------------------------------------------
    def seed(self, B, i, tag=""):
        self.add(i, tag + "seed")
        if i in B["actions"]:
            self.seed_action(B, i, tag)
        elif action_of(i) in B["actions"]:
            self.seed_row(B, i, action_of(i), tag)
        t = thing_of(i)
        if t in B["things"]:
            if shape(i) == "thing" or i in B["actions"]:
                self.seed_thing(B, t, tag)
            else:
                self.add(t, f"{tag}thing of {i}")

    def seed_row(self, B, i, a, tag):
        """A rule or another row of an action page: itself, its action by name, every id its block names, the
        files its sources cite, and every row that names it. Not the whole action (#268)."""
        self.add(a, f"{tag}action of {i}")
        d = B["rules"].get(i) or B["examples"].get(i) or {}
        for key, val in d.items():
            if key in ("id", "sources") or key.startswith("_") or not isinstance(val, str):
                continue
            for x in md.as_list(val):
                if x != i and (shape(x) not in (None, "thing") or x in B["things"]):
                    self.add(x, f"{tag}named by {i}")
        for cell in md.as_list(d.get("sources")):
            for src in re.split(r"\s+·\s+", cell or ""):
                got = source_parts(src)
                if got:
                    self.add_code(got[0], got[1], f"{tag}source of {i}")
        for group, col in (("ripple", "rule"), ("partway", "rule"), ("cases", "rule, example or reason"),
                           ("screen_cases", "rule, example or reason"), ("screen_texts", "rule")):
            for rid, r in B[group].items():
                if re.search(rf"(?<![\w.-]){re.escape(i)}(?![\w-]|\.\w)", r.get(col) or ""):
                    self.add(rid, f"{tag}names {i}")

    def seed_action(self, B, a, tag):
        self.add(a, f"{tag}seed action")
        for group in ("rules", "ripple", "partway", "cases"):
            for rid in B[group]:
                if rid.startswith(a + ".") or rid.startswith(a + "~"):
                    self.add(rid, f"{tag}row of {a}")
        for rid in B["defs"]:
            if rid.startswith(a + ".t.") or rid.startswith(a + ".k."):
                self.add(rid, f"{tag}row of {a}")
        for rid, k in B["kinds"].items():
            if a in k.get("calls actions", ""):
                self.add(rid, f"{tag}kind calls {a}")
        for rid, c in B["controls"].items():
            if a in c.get("action", ""):
                self.add(rid, f"{tag}control calls {a}")
        for _rel, h in B["history"]:
            if a in h.get("action", ""):
                self.add(h["id"], f"{tag}history row written by {a}")

    def seed_thing(self, B, t, tag):
        self.add(t, f"{tag}thing of a seed")
        for group in ("links", "states", "partway_states", "reach", "conds"):
            for rid in B[group]:
                if rid.startswith(t + "."):
                    self.add(rid, f"{tag}row of {t}")
        for _rel, h in B["history"]:
            if h.get("id", "").startswith(t + "."):
                self.add(h["id"], f"{tag}history rule of {t}")
        for _rel, k in B["keeps"]:
            if k.get("id", "").startswith(t + "."):
                self.add(k["id"], f"{tag}keep rule of {t}")
        into = [lid for lid, l in B["links"].items() if l.get("to", "").strip() == t]
        for lid in into:
            self.add(lid, f"{tag}points at {t}")
            for rid in B["ripple"]:
                if rid.endswith("~" + lid):
                    self.add(rid, f"{tag}ripple on a link to {t}")
                    self.add(rid.split("~")[0], f"{tag}changes a link to {t}")
        for rid, r in B["reach"].items():
            if any(lid in r.get("through link", "") for lid in into) or rid.startswith(t + "."):
                self.add(rid, f"{tag}people part way through reach {t}")
                for s in re.findall(r"[a-z][\w-]*\.s\.[\w-]+", r.get("part-way states", "")):
                    self.add(s, f"{tag}part-way state that reaches {t}")

    # ---- inventory and code --------------------------------------------------------------
    def from_inventory(self, B, seed_actions, seed_things):
        inv = self.inv
        tables = {th["id"]: th.get("table", "") for th in inv.get("things", [])}
        autos = {a["id"]: a for a in inv.get("automations", [])}
        callers = callers_by_automation(inv)
        controls = {c["id"]: c for c in inv.get("screen_controls", [])}
        changed = set()
        for a in inv.get("actions", []):
            if a["id"] not in seed_actions:
                continue
            got = source_file(a.get("source", ""))
            if got:
                self.add_code(*got, f"holds {a['id']}")
            aid = a.get("automation")
            if aid and aid in autos:
                changed.add(aid)
                self.add_auto(autos[aid], f"runs {a['id']}")
            for s in a.get("started_from", []):
                got = source_file(s.get("source", ""))
                if got:
                    self.add_code(*got, f"starts {a['id']}")

        # every caller of a changed automation: a fix there can break any of them
        for aid in sorted(changed):
            name = autos[aid].get("name", aid)
            mine = sorted(callers.get(aid, ()))
            if len(mine) > self.max_callers:
                self.many_callers[aid] = len(mine)
            for cid in mine:
                c = autos.get(cid) or controls.get(cid) or {}
                got = source_file(c.get("source", ""))
                why = f"{c.get('name') or c.get('label') or cid} calls {name}"
                if got:
                    self.add_code(got[0], got[1], why, kind="caller")
                else:
                    self.put("caller", cid, why, "code")

        # one hop: the automations a changed one calls, and every writer of a store they read
        def gate(aid):
            n = len(callers.get(aid, ()))
            if n > self.max_callers:
                self.skipped_gates[aid] = n
                return True
            return False

        called = set()
        for aid in sorted(changed):
            for cid in autos[aid].get("calls", []) or []:
                cid = cid.split(":")[0]
                if cid in autos and cid not in changed and not gate(cid):
                    called.add(cid)
                    self.add_auto(autos[cid], f"called by {autos[aid].get('name', aid)}")
        reads = set()
        for aid in changed | called:
            reads |= set(autos[aid].get("reads", []) or [])
        for wid, w in sorted(autos.items()):
            if wid in changed or wid in called:
                continue
            hit = sorted(reads & set(w.get("writes", []) or []))
            if hit and not gate(wid):
                self.add_auto(w, f"writes {', '.join(hit)}, which a changed or called automation reads")

        # the holder of each link that points at a seed thing keeps its id: search its table too
        holders = {lid.split(".l.")[0] for lid, l in B["links"].items()
                   if l.get("to", "").strip() in seed_things and ".l." in lid}
        words = set()
        for t in sorted(set(seed_things) | holders):
            tb = tables.get(t, "")
            if tb.startswith("json:"):
                tb = tb[5:].split(".")[0]
            if tb:
                words.add(tb)
        for tb in sorted(words):
            self.grep({tb}, "names table", most=TABLE_FILES_MAX, too_many=self.table_files)
        self.grep(changed | called, "names automation")

    def add_auto(self, auto, why):
        got = source_file(auto.get("source", ""))
        if got:
            self.add_code(*got, f"{why} (inventory version {auto.get('version')})")

    def grep(self, words, why, most=None, too_many=None):
        """A file row for each code file naming one of the words. Over `most` files: none are listed,
        and the count goes in too_many under the words."""
        if not words:
            return
        pat = re.compile(r"(?<![\w])(" + "|".join(re.escape(w) for w in sorted(words)) + r")(?![\w])")
        found = []
        for alias, rel, full in code_files(self.aliases):
            hits = sorted(set(pat.findall(read(full))))
            if hits:
                found.append((alias, rel, f"{why} {', '.join(hits)}"))
        if most is not None and len(found) > most:
            too_many[", ".join(sorted(words))] = len(found)
            return
        for alias, rel, w in found:
            self.add_code(alias, rel, w)

    def hunt(self, pattern):
        """Every code file that holds the wrong code shape, with the first line that holds it. A file
        that is an automation is a place the fix may change, so its callers are listed too."""
        if pattern.startswith("re:"):
            rx = re.compile(pattern[3:], re.I)
        else:
            rx = re.compile(re.escape(pattern), re.I)
        by_file = {}
        for a in self.inv.get("automations", []):
            got = source_file(a.get("source", ""))
            if got:
                by_file[(got[0], unversioned(got[1]))] = a
        hit = []
        for alias, rel, full in code_files(self.aliases):
            for line in read(full).splitlines():
                if rx.search(line):
                    self.add_code(alias, rel, line.strip()[:WHY_CHARS], kind="pattern")
                    auto = by_file.get((alias, unversioned(rel)))
                    if auto:
                        hit.append(auto)
                    break
        if len(hit) > self.max_callers:
            self.wide_pattern = len(hit)
            return
        self.list_callers(hit)

    def list_callers(self, autos):
        """Every caller of each automation: the inventory's calls, and every code file that names its id."""
        if not autos:
            return
        callers = callers_by_automation(self.inv)
        known = {a["id"]: a for a in self.inv.get("automations", [])}
        controls = {c["id"]: c for c in self.inv.get("screen_controls", [])}
        for auto in autos:
            name = auto.get("name", auto["id"])
            own = source_file(auto.get("source", ""))
            for cid in sorted(callers.get(auto["id"], ())):
                c = known.get(cid) or controls.get(cid) or {}
                got = source_file(c.get("source", ""))
                why = f"{c.get('name') or c.get('label') or cid} calls {name}"
                if got:
                    self.add_code(got[0], got[1], why, kind="caller")
                else:
                    self.put("caller", cid, why, "code")
            pat = re.compile(rf"(?<![\w]){re.escape(auto['id'])}(?![\w])")
            for alias, rel, full in code_files(self.aliases):
                if own and (alias, unversioned(rel)) == (own[0], unversioned(own[1])):
                    continue
                if pat.search(read(full)):
                    self.add_code(alias, rel, f"names automation {name}", kind="caller")

    def reach_rows(self):
        out = [dict(r, why="; ".join(r["why"])) for r in self.rows.values()]
        return sorted(out, key=lambda r: (("row", "file", "caller", "pattern").index(r["kind"]), r["what"]))


def seeds_of(B, rules):
    """The ticket's rules, the actions they belong to, and the things those actions write."""
    actions = {r if r in B["actions"] else action_of(r) for r in rules} & set(B["actions"])
    things = {thing_of(r) for r in rules if shape(r) == "thing"}
    for a in actions:
        things.add(B["actions"][a].get("thing"))
        things |= {thing_of(f) for f in B["actions"][a].get("writes_fields") or []}
    return actions, {t for t in things if t in B["things"]}


def slice_rules(slice_dir):
    """The rule ids a slice's chg.md adds or changes (its ```change block)."""
    p = os.path.join(slice_dir, "chg.md")
    if not os.path.isfile(p):
        sys.exit(f"no chg.md in {slice_dir}: S1 writes it first")
    with open(p, encoding="utf-8") as fh:
        text = fh.read()
    out = []
    for d, _ in md.fenced(text, "change"):
        for key in ("added", "changed"):
            out += [i for i in md.as_list(d.get(key)) if i not in out]
    return out


def find(book, rules, inv=None, inv_dir=".", as_built=None, pattern=None, max_callers=10, automations=()):
    """The Reach of a list of rules. inv is the inventory as read, or None. automations: ids the change edits,
    whose callers are listed even when no book action links to them."""
    inv = inv or {}
    repo = os.path.dirname(os.path.abspath(book))
    f = Reach(inv, code_aliases(inv, inv_dir), max_callers, repo=repo)
    B = parse(book)
    for r in rules:
        f.seed(B, r)
    if as_built:
        A = parse(as_built)
        for r in rules:
            if r in A["defs"] or r in A["actions"] or r in A["things"]:
                f.seed(A, r, "as-built: ")
    actions, things = seeds_of(B, rules)
    if inv:
        f.from_inventory(B, actions, things)
    if automations:
        known = {x["id"]: x for x in (inv or {}).get("automations", [])}
        named = [known[aid] for aid in automations if aid in known]
        for auto in named:
            f.add_auto(auto, "the change edits it")
        f.list_callers(named)
    if pattern:
        f.hunt(pattern)
    return f


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("book")
    who = ap.add_mutually_exclusive_group(required=True)
    who.add_argument("--ticket", help="the ticket row's id in data/tickets.json; the reach is written onto it")
    who.add_argument("--slice", help="a slice folder (S1): the rules come from its chg.md, and the reach is "
                                     "written to <slice>/reach.json for S2's sibling question (decide-cases C15)")
    ap.add_argument("--automation", action="append", default=[],
                    help="an automation the change edits, by id; its callers are listed even when no book action "
                         "links to it. May be given more than once")
    ap.add_argument("--inventory", help="the code reader's inventory.json; without it, book rows only")
    ap.add_argument("--as-built", help="the as-built book, read for the seeds it holds")
    ap.add_argument("--pattern", help='the wrong code shape, plain words, or "re:<regular expression>"')
    ap.add_argument("--max-callers", type=int, default=10,
                    help="skip an automation that more than this many others call (a shared gate)")
    a = ap.parse_args(argv)

    if a.slice:
        rules = slice_rules(a.slice)
        if not rules and not a.automation:
            sys.exit(f"{a.slice}/chg.md adds or changes no rule id, and no --automation is given: nothing to start from")
        row = None
    else:
        try:
            tickets = data.load(a.book, "tickets")
        except data.DataError as e:
            sys.exit(f"refused: {e}")
        row = next((t for t in tickets if t["id"] == a.ticket), None)
        if row is None:
            sys.exit(f"no ticket {a.ticket} in data/tickets.json. Make it first: tickets.py make")
        if not row["rules"]:
            sys.exit(f"{a.ticket} names no rules, so there is nothing to start from")
        rules = row["rules"]
    inv, inv_dir = None, "."
    if a.inventory:
        if not os.path.isfile(a.inventory):
            sys.exit(f"no inventory at {a.inventory}. Run the code reader first, or leave --inventory out")
        with open(a.inventory, encoding="utf-8") as fh:
            inv = json.load(fh)
        inv_dir = os.path.dirname(os.path.abspath(a.inventory))
    if a.pattern is not None and not a.pattern.strip():
        sys.exit("--pattern is empty: name the wrong code shape in a few words")
    if a.pattern and not inv:
        sys.exit("--pattern searches the code roots the inventory names: give --inventory too")

    if a.automation and not inv:
        sys.exit("--automation finds callers through the inventory: give --inventory too")
    f = find(a.book, rules, inv, inv_dir, a.as_built, a.pattern, a.max_callers, automations=a.automation)
    reach = f.reach_rows()
    if row is not None:
        data.set_row(a.book, "tickets", dict(row, reach=reach))
    else:
        with open(os.path.join(a.slice, "reach.json"), "w", encoding="utf-8") as fh:
            json.dump({"slice": os.path.basename(os.path.abspath(a.slice)), "rules": rules, "reach": reach}, fh,
                      indent=1, ensure_ascii=False)
            fh.write("\n")
    counts = {k: sum(r["kind"] == k for r in reach) for k in data.REACH_KINDS}
    print("  ".join(f"{k} {n}" for k, n in counts.items()))
    if f.wide_pattern:
        print(f"the pattern holds in {f.wide_pattern} automations, more than {a.max_callers}: their callers "
              "are not listed; a narrower pattern lists them")
    for tb, n in sorted(f.table_files.items()):
        print(f"{n} code files name table {tb}: not listed; a --pattern names the ones that matter")
    for aid, n in sorted(f.many_callers.items()):
        print(f"changes {aid}, which {n} others call: every caller is listed, judge each one")
    if f.skipped_gates:
        print(f"skipped {len(f.skipped_gates)} shared automations called by more than {a.max_callers} others: "
              + ", ".join(f"{g} ({n})" for g, n in sorted(f.skipped_gates.items())))
    print(f"wrote the reach of {a.ticket} to data/tickets.json" if row is not None
          else f"wrote {os.path.join(a.slice, 'reach.json')}: S2 answers each caller and pattern row (C15)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
