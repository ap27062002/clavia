#!/usr/bin/env python3
"""Reader for apps built on UnifyApps with a React frontend.

    python3 <plugin>/skills/write-prd/readers/unifyapps/read.py [<backend-root>] --out <dir> [--config <file>] [--frontend <dir>]
                                      [--previous <inventory.json>]

Reads the saved platform entities under <backend-root> (automations and
object definitions, one JSON file per saved version) and the React source
under the frontend root, and writes <dir>/inventory.json in the shape of
CONTRACT.md. Settings come from a config file (see config.example.json):
--config, else <dir>/config.json, else <backend-root>/write-prd.reader.json.

Python 3 standard library only. Nothing is started; files are only read.
"""
import argparse
import datetime
import json
import os
import re
import sys
from pathlib import Path

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, str(Path(__file__).resolve().parents[4] / "scripts"))
import settings  # noqa: E402

sys.path.insert(0, os.path.dirname(HERE))
import backend  # noqa: E402
import kinds  # noqa: E402
from frontend import Frontend  # noqa: E402
from roots import relative_roots  # noqa: E402
from tsread import close_of, quote_of, slug, string_at  # noqa: E402

# Words that start other id shapes in the book (<plugin>/skills/write-prd/book/scripts/ids.py).
RESERVED_THING = ("q", "dec", "proof", "slice", "chg", "kind", "feat", "screen", "actor", "target", "duty", "cost", "word", "book")
RESERVED_ACTION = ("f", "s", "l", "c", "r", "x", "k", "t", "reach", "history", "keep", "conflict")

DEFAULTS = {
    "backend_alias": "be",
    "frontend_alias": "fe",
    "table_prefix": "",
    "automation_name_prefix": "",
    "skip_automation_names": [],
    "dispatch_inputs": ["action", "op", "operation", "mode"],
    # A job whose last word reads (archive_check) only reads, unless its first
    # word is one of these (set_status).
    "write_first_words": ["set", "update", "change", "save", "mark", "clear", "reset"],
    # Words dropped from an automation's name before its job is added to
    # the action id: "Folder update" + archive -> folder.archive.
    "filler_words": ["crud", "update", "write", "writer", "save", "manage", "edit", "action", "actions"],
    # A job of a many-job automation named with one of these words only reads.
    "read_words": ["list", "read", "get", "status", "results", "preview", "compile", "ids", "check", "count",
                   "search", "fetch", "detail", "details", "lookup", "render", "member_check"],
    "verbs": {
        "create": ["create", "add", "new", "insert", "import", "invite", "mint", "ensure", "record", "save_new"],
        "delete": ["delete", "remove", "purge", "erase", "sweep", "drop", "unlink", "disconnect"],
        "archive": ["archive"],
        "restore": ["restore", "unarchive", "undelete"],
        "copy": ["clone", "copy", "duplicate"],
        "move": ["move", "reorder"],
        "send": ["send", "cast", "drain", "publish", "deliver"],
        "approve": ["approve", "unapprove"],
    },
    "backend": {"automations_dir": "entities/WORKFLOW_DEFINITION", "objects_dir": "entities/ENTITY_TYPE",
                "no_code_pages_dir": "entities/e_interface"},
    "frontend": {},
    "kinds": {"auto_name_pattern": "(Kind|Type|TypeId|Op|Operator|Step|Trigger)$", "auto_min_members": 3, "auto_min_refs": 2},
}


def repo_root(start):
    """The git repo <start> sits in (walks up for .git). A config file checked
    into the repo is read from whichever checkout holds it, so this is that
    checkout's own root: the current worktree, not the main one."""
    d = os.path.abspath(start)
    while True:
        if os.path.exists(os.path.join(d, ".git")):
            return d
        parent = os.path.dirname(d)
        if parent == d:
            return None
        d = parent


def resolve_root(value, base_dir):
    """A config root path. Absolute (or ~) stays as given. Relative resolves
    against the repo that holds base_dir (the config file's folder), so a
    worktree reads its own code: a config checked into the repo cannot hold
    the one true path to a backend or frontend root, because each worktree's
    copy sits at a different absolute path."""
    if not value:
        return None
    value = os.path.expanduser(value)
    if os.path.isabs(value):
        return value
    root = repo_root(base_dir) or os.getcwd()
    return os.path.abspath(os.path.join(root, value))


def default_backend_root():
    """folders.backend from product-book.json, or a plain stop when it is not set."""
    folder = settings.load().folder("backend")
    if not folder or not folder.is_dir():
        sys.exit("error: no backend folder. Pass <backend-root>, or set folders.backend in product-book.json "
                 "(and make sure the folder exists).")
    return str(folder)


def load_config(args):
    cfg = json.loads(json.dumps(DEFAULTS))
    if not args.source_root:
        args.source_root = default_backend_root()
    path = args.config
    if not path:
        for cand in (os.path.join(args.out, "config.json"), os.path.join(args.source_root, "write-prd.reader.json")):
            if os.path.exists(cand):
                path = cand
                break
    if path:
        with open(path) as fh:
            given = json.load(fh)
        for k, v in given.items():
            if k.startswith("_"):
                continue
            if isinstance(v, dict) and isinstance(cfg.get(k), dict):
                cfg[k].update(v)
            else:
                cfg[k] = v
        cfg["_config_file"] = path
    base_dir = os.path.dirname(os.path.abspath(path)) if path else os.getcwd()
    if args.source_root:
        cfg["backend_root"] = os.path.abspath(os.path.expanduser(args.source_root))
    else:
        cfg["backend_root"] = resolve_root(cfg.get("backend_root", "."), base_dir) or os.path.abspath(".")
    # frontend_root is one folder or a list (#224): an app may keep its screens under more than one code root.
    # Each root gets its own alias: the first frontend_alias (fe), then fe2, fe3, in list order.
    given = args.frontend or cfg.get("frontend_root") or []
    given = [given] if isinstance(given, str) else list(given)
    paths = [os.path.abspath(os.path.expanduser(f)) for f in given] if args.frontend else \
        [resolve_root(f, base_dir) for f in given]
    alias = cfg["frontend_alias"]
    cfg["frontend_roots"] = [(os.path.normpath(p), alias if i == 0 else f"{alias}{i + 1}") for i, p in enumerate(paths)]
    return cfg


class Reader:
    def __init__(self, cfg, previous=None):
        self.cfg = cfg
        self.previous = previous  # screen_controls of an earlier inventory, or None
        self.kept_apart = []
        self.id_pattern = (cfg.get("frontend") or {}).get("automation_id_pattern", "[0-9a-f]{24}")
        self.prefix = cfg["table_prefix"]
        self.name_prefix = re.compile(cfg["automation_name_prefix"]) if cfg["automation_name_prefix"] else None

    # ------------------------------------------------------------ ids

    def thing_of(self, table):
        bare = table[len(self.prefix):] if self.prefix and table.startswith(self.prefix) else table
        tid = slug(bare, fallback="t")
        if tid.split("-")[0] in RESERVED_THING:
            tid = slug(table, fallback="t")
        return tid

    def short_name(self, name):
        name = self.name_prefix.sub("", name).strip() if self.name_prefix else name.strip()
        return re.sub(r"\b(\w)/(\w)\b", r"\1\2", name)  # A/B -> AB

    def verb_of(self, words, ops):
        for verb, keys in self.cfg["verbs"].items():
            if any(w in keys for w in words):
                return verb
        if ops and all(o.startswith(("create", "bulk_create")) for o in ops):
            return "create"  # it only adds rows: Form submit adds a form fill
        if ops and all(o.startswith(("delete",)) for o in ops):
            return "delete"
        return "update"

    # ----------------------------------------------------------- read

    def run(self):
        cfg = self.cfg
        self.objects = backend.read_objects(cfg)
        self.autos = backend.read_automations(cfg)
        self.things = self.read_things()
        self.controls = []
        self.unknown_ids = {}
        self.fe = None
        found = []
        if cfg["frontend_roots"]:
            self.fe = Frontend(cfg, self.autos.keys(), self.objects.keys())
            self.fe.writers = {i for i in self.autos if backend.all_writes(self.autos, i)} | set(self.fe.record_writes)
            found = self.fe.controls()
        self.default_used = self.callers_without_job(found)
        self.called = self.called_automations(found)
        self.no_thing = []
        self.actions, self.action_of = self.read_actions()
        if self.fe:
            self.controls = self.read_controls(found)
            self.unknown_ids = self.fe.unknown_ids
        self.link_automation_starts()
        return self.inventory()

    def read_things(self):
        rows = {}
        for table, info in self.objects.items():
            jf = info["file"]
            line = jf.find_line(f'"id": "{table}"') or 1
            rows[table] = {"id": self.thing_of(table), "table": table, "source": jf.source(line, table)}
        # things kept as JSON inside another table's field (config: json_things)
        for tid, where in sorted((self.cfg.get("json_things") or {}).items()):
            table, _, field = where.partition(".")
            if table in self.objects:
                jf = self.objects[table]["file"]
                line = jf.find_line(f'"{field}": {{') or 1
                rows["json:" + where] = {"id": tid, "table": table, "stored_as": f"json:{where}", "source": jf.source(line, field)}
        # tables that automations use but that have no saved definition
        for aid in sorted(self.autos):
            a = self.autos[aid]
            for table, uses in sorted(list(a.writes.items()) + list(a.reads.items())):
                if table in rows or (self.prefix and not table.startswith(self.prefix)):
                    continue
                src = a.file.node_source(uses[0][0], f'"{table}"')
                rows[table] = {"id": self.thing_of(table), "table": table, "defined": False, "source": src}
        return rows

    def primary_table(self, a, writes):
        """The table an automation is about: named in its name, else the one it writes most."""
        words = re.split(r"[^a-z0-9]+", self.short_name(a.name).lower())
        best = None
        for table in sorted(writes):
            bare = table[len(self.prefix):] if self.prefix and table.startswith(self.prefix) else table
            tw = bare.split("_")
            for i in range(len(words) - len(tw) + 1):
                window = words[i:i + len(tw)]
                if window[:-1] == tw[:-1] and window[-1] in (tw[-1], tw[-1] + "s", tw[-1] + "es"):
                    if best is None or len(tw) > best[1]:
                        best = (table, len(tw), i)
        if best:
            return best[0], best
        direct = {t: len(u) for t, u in a.writes.items()}
        if not direct:
            return None, None
        # The table it writes most. A tie goes to the table whose words the
        # name uses most: "Order delete" deletes one flow and one
        # task_template row, and is about the campaign.
        top = max(direct.values())
        tied = [t for t in direct if direct[t] == top]

        def named(t):
            bare = t[len(self.prefix):] if self.prefix and t.startswith(self.prefix) else t
            return sum(1 for w in bare.split("_") if w in words or w + "s" in words)
        return sorted(tied, key=lambda t: (-named(t), t))[0], None

    def read_actions(self):
        cfg = self.cfg
        rows = []
        action_of = {}  # (automation id, job or None) -> action row
        self.jobs = {}  # automation id -> every job it does, reads too
        for aid in sorted(self.autos, key=lambda i: (self.autos[i].name, i)):
            a = self.autos[aid]
            trans = backend.all_writes(self.autos, aid)
            if not trans:
                row = self.read_only_row(a) if aid in self.called else None
                if row:
                    rows.append(row)
                    action_of[(aid, None)] = row
                continue
            if a.writes:
                table, match = self.primary_table(a, a.writes)
            else:
                table, match = self.primary_table(a, trans)
                if not match:
                    continue  # writes only through others and names none of it
            if table is None:
                continue
            rest = self.name_words(a, match)
            filler = set(cfg["filler_words"])
            key, jobs = a.dispatch_values(cfg["dispatch_inputs"])
            default = len(jobs) >= 2 and key not in a.required and (aid in self.default_used or a.has_default_job(key))
            if len(jobs) >= 2:
                self.jobs[aid] = {j for j, _s in jobs} | ({""} if default else set())
            ops = [op for uses in a.writes.values() for _n, op in uses]
            base_src = a.source()
            if table not in self.things:
                continue  # a table outside the app (another prefix)
            thing = self.things[table]["id"]
            if len(jobs) >= 2:
                for job, src in jobs:
                    jw = re.split(r"[_\-\s]+", job.lower())
                    if self.job_only_reads(jw):
                        continue
                    keep = [w for w in rest if w not in filler]
                    rows.append(self._action(thing, keep + jw, jw, ops, a, job, key, src or base_src, trans, table))
                    action_of[(aid, job)] = rows[-1]
                if default:
                    # The input is optional: a call that leaves it out does
                    # the automation's default job, which is a job of its own.
                    keep = [w for w in rest if w not in filler]
                    line = a.file.find_line(f'"{key}": {{')
                    src = a.file.source(line, key) if line else base_src
                    rows.append(self._action(thing, keep + ["default"], rest, ops, a, "", key, src, trans, table))
                    rows[-1]["job_default"] = True
                    action_of[(aid, "")] = rows[-1]
            else:
                job = jobs[0][0] if jobs else None
                rows.append(self._action(thing, rest, rest, ops, a, None, key if job else None, base_src, trans, table))
                action_of[(aid, None)] = rows[-1]
        # records the frontend writes itself, with no automation
        for key, w in sorted((self.fe.record_writes if self.fe else {}).items()):
            row = self.record_row(w)
            if row:
                rows.append(row)
                action_of[(key, None)] = row
        # one id per action: a clash gets the automation's other words, then a number
        seen = {}
        for r in rows:
            seen.setdefault(r["id"], []).append(r)
        for rid, group in seen.items():
            if len(group) < 2:
                continue
            # a read-only row never takes an id from a writer, and a record the frontend writes never
            # takes one from an automation, so a new hook or file never moves an id that was there
            for n, r in enumerate(sorted(group, key=lambda r: (bool(r.get("only_reads")), "record_write" in r,
                                                               r["automation_name"] or "",
                                                               r["automation"] or "", r["source"])), 1):
                if n > 1:
                    r["id"] = f"{rid}-{n}"
        return rows, action_of

    def record_row(self, w):
        """One action for a record the frontend writes itself (no automation). Its words come
        from the function the write is in, without the table's words: useAddComment on
        tb_comment is comment.add. A write written straight into a component takes the op's verb
        and the component's name: useCreateRecord in CommentBox is comment.create-in-comment-box.
        So a second component that writes the same record never takes this one's id."""
        table = w["table"]
        if table not in self.things:
            return None
        fn = w["function"]
        bare = table[len(self.prefix):] if self.prefix and table.startswith(self.prefix) else table
        table_words = set(bare.lower().split("_"))
        fn_words = [x.lower() for x in re.findall(r"[A-Z]?[a-z0-9]+", re.sub(r"^use(?=[A-Z])", "", fn))]
        if fn[:1].isupper():
            verb = self.verb_of([], [w["op"]])
            word = slug("-".join([verb, "in"] + fn_words), fallback=verb)
        else:
            words = [x for x in fn_words if x not in table_words and x.rstrip("s") not in table_words and x != "record"]
            verb = self.verb_of(words, [w["op"]])
            word = slug("-".join(words), fallback=verb) if words else verb
        if word.split("-")[0] in RESERVED_ACTION:
            word = f"{verb}-{word}"
        return {
            "id": f"{self.things[table]['id']}.{word}", "thing": self.things[table]["id"], "verb": verb,
            "automation": None, "automation_name": None, "version": None, "job": None, "job_input": None,
            "writes": [table], "writes_through_calls": [], "record_write": w["op"], "record_write_in": fn,
            "started_from": [], "source": w["source"],
        }

    def call_word(self, aid):
        """What a control calls, in words: an automation id, or `record <op> <table>`."""
        w = self.fe.record_writes.get(aid) if self.fe else None
        return f"record {w['op']} {w['table']}" if w else aid.split(":", 1)[-1]

    def name_words(self, a, match):
        """The words of an automation's name, without the table the name holds."""
        rest = [w for w in re.split(r"[^a-z0-9]+", self.short_name(a.name).lower()) if w]
        if match:
            del rest[match[2]:match[2] + match[1]]
        return [w for w in rest if w != "crud"]

    def read_only_row(self, a):
        """One row for an automation that writes nothing, itself or through calls, and that someone
        calls. It covers every job the automation has. Its page holds what the automation does with
        an empty input. A table it only reads holds the row; with no table, gaps names it."""
        table, match = self.primary_table(a, a.reads)
        if table not in self.things:
            self.no_thing.append({"automation": a.id, "name": a.name})
            return None
        words = self.name_words(a, match) or ["read"]
        row = self._action(self.things[table]["id"], words, words, [], a, None, None, a.source(), set(), table, verb="read")
        row["only_reads"] = True
        return row

    def job_only_reads(self, words):
        """archive_check, project_status and list read; set_status writes."""
        reads = set(self.cfg["read_words"])
        if all(w in reads for w in words):
            return True
        return words[-1] in reads and words[0] not in self.cfg["write_first_words"]

    def _action(self, thing, slug_words, verb_words, ops, a, job, key, src, trans, table=None, verb=None):
        own = [op for _n, op in a.writes.get(table, [])] if table else ops
        verb = verb or self.verb_of(verb_words, own or ops)
        word = slug("-".join(slug_words), fallback=verb) if slug_words else verb
        if word.split("-")[0] in RESERVED_ACTION:
            word = f"{verb}-{word}"
        row = {
            "id": f"{thing}.{word}", "thing": thing, "verb": verb,
            "automation": a.id, "automation_name": a.name, "version": a.version,
            "job": job, "job_input": key if job else None,
            "writes": sorted(a.writes), "writes_through_calls": sorted(set(trans) - set(a.writes)),
            "started_from": [], "source": src,
        }
        return row

    # ------------------------------------------------------- controls

    def callers_without_job(self, found):
        """Automations some caller starts without sending the job input at all.
        Only these get a default job: an input left out of `required` is not
        proof that leaving it out does anything."""
        keys = self.cfg["dispatch_inputs"]
        used = set()
        # Only automations are counted here: a frontend call whose job the
        # reader could not follow looks the same as one that sends none.
        for a in self.autos.values():
            for _n, callee, params in a.calls:
                if not any(k in (params or {}) for k in keys):
                    used.add(callee)
        return used

    def called_automations(self, found):
        """Automations another automation calls, or a control a person uses calls. Not counted: a
        screen that calls one as it opens (a load that only reads starts nothing), and a control
        that also writes (its reads are on the way to the write)."""
        called = set()
        for a in self.autos.values():
            called |= {c for _n, c, _p in a.calls if c != a.id}
            called |= {c for c, _l in a.listed_calls(self.autos, self.id_pattern)}
        for c in found:
            hits = {aid for aid, _job in c["hits"]}
            if c["event"] not in ("load", "auto") and not any(h in self.fe.record_writes or backend.all_writes(self.autos, h) for h in hits):
                called |= hits
        return called

    def read_controls(self, found):
        rows = []
        for c in sorted(found, key=lambda c: (c["screen"], c["file"].rel, c["line"], c["event"])):
            if not c["hits"]:
                # works only in the browser (a CSV made from rows already
                # read): a control, but it starts no action
                if c.get("browser"):
                    label_slug = slug(c.get("id_words") or c["label"], fallback="control")
                    rows.append(({
                        "id": f"screen.{c['screen']}.{label_slug}", "label": c["label"], "screen": c["screen"],
                        "event": c["event"], "calls": "none: browser only", "browser_only": True,
                        "browser_work": c["browser"], "actions": [], "source": c["source"],
                    }, []))
                continue
            picked = set()
            for aid, job in c["hits"]:
                j = self.pick_job(aid, job, c["label"])
                for one in (j.split("|") if j is not None else [None]):
                    picked.add((aid, one))
            hits = sorted(picked, key=lambda h: (h[0], h[1] or ""))
            records = self.fe.record_writes
            saved = [h for h in hits if h[0] in self.autos or h[0] in records]
            acts, unmatched = [], []
            for aid, job in hits:
                if aid in records:
                    if (aid, None) in self.action_of:
                        acts.append(self.action_of[(aid, None)])
                    continue
                if aid not in self.autos:
                    continue  # listed under frontend_ids_with_no_automation, with this control
                jobs = self.jobs.get(aid)
                if not jobs:
                    act = self.action_of.get((aid, None))
                    if act:
                        acts.append(act)
                    continue
                if job is None:
                    unmatched.append(f"{self.autos[aid].name}: job not known")
                elif job not in jobs:
                    unmatched.append(f"{self.autos[aid].name}: job {job} is not one the automation does")
                elif (aid, job) in self.action_of:
                    acts.append(self.action_of[(aid, job)])
                # else: a job that only reads, so no action
            writing = [h for h in saved if h[0] in records or self.autos[h[0]].writes or backend.all_writes(self.autos, h[0])]
            if not saved:
                main = (hits[0][0].split(":", 1)[-1], hits[0][1])
                name = "(no saved automation)"
            else:
                main = (writing or saved)[0]
                name = records[main[0]]["function"] if main[0] in records else self.autos[main[0]].name
            if writing or c["event"] in ("load", "auto"):
                acts = [x for x in acts if not x.get("only_reads")]
            if c["event"] in ("load", "auto"):
                if not acts:
                    continue  # a load that only reads starts nothing
                unmatched = []  # the reads of a page are not a job question
            label_slug = slug(c.get("id_words") or c["label"], fallback="control")
            row = {
                "id": f"screen.{c['screen']}.{label_slug}", "label": c["label"], "screen": c["screen"], "event": c["event"],
                "calls": self.call_word(main[0]), "calls_name": name, "job": main[1],
                "also_calls": [f"{self.call_word(h[0])}{':' + h[1] if h[1] else ''}" for h in hits
                               if h != main and self.call_word(h[0]) != self.call_word(main[0])],
                "actions": sorted({a["id"] for a in acts}),
                "source": c["source"],
            }
            if unmatched:
                row["not_matched"] = sorted(set(unmatched))
            if c.get("drawn_in"):
                row["drawn_in"] = c["drawn_in"]
            rows.append((row, acts))
        self.give_control_ids(rows)
        for row, acts in rows:
            for act in acts:
                if not any(s["ref"] == row["id"] for s in act["started_from"]):
                    act["started_from"].append({"kind": "screen", "ref": row["id"], "source": row["source"]})
        return [row for row, _acts in rows]

    def give_control_ids(self, rows):
        """Number controls that share words: save, save-2, save-3, in file
        order. With a previous inventory, an id it gave one control is never
        given to another one (the next free number is used instead), and a
        control whose id changed lists its earlier ids in `old_ids`."""
        before = self.match_previous([r for r, _a in rows]) if self.previous is not None else {}
        old_ids = {c["id"]: c for c in self.previous or []}
        # an id a control had even earlier (its old_ids) is still its own
        for c in self.previous or []:
            for o in c.get("old_ids", []):
                old_ids.setdefault(o, c)
        used, given = {}, set()
        self.kept_apart = []
        # A control that had an id before keeps it, when its words are the
        # same: a new control earlier in the file does not push it to -2.
        keep = {}
        for row, _acts in rows:
            mine = before.get(id(row))
            if mine is not None and re.fullmatch(re.escape(row["id"]) + r"(-\d+)?", mine["id"]):
                keep[id(row)] = mine["id"]
        kept = set(keep.values())
        for row, _acts in rows:
            base = row["id"]
            mine = before.get(id(row))
            if id(row) in keep:
                cid = keep[id(row)]
                given.add(cid)
                row["id"] = cid
                if mine.get("old_ids"):
                    row["old_ids"] = list(mine["old_ids"])
                continue
            n = used.get(base, 0) + 1
            cid = base if n == 1 else f"{base}-{n}"
            first = cid
            while cid in given or cid in kept or (cid in old_ids and old_ids[cid] is not mine):
                n += 1
                cid = f"{base}-{n}"
            used[base] = n
            given.add(cid)
            row["id"] = cid
            if cid != first and first in old_ids:
                was = old_ids.get(first)
                self.kept_apart.append(f"{cid}: {first} named another control in the previous inventory ({was['source']})")
            if mine is not None and mine["id"] != cid:
                row["old_ids"] = [mine["id"]] + [i for i in mine.get("old_ids", []) if i not in (mine["id"], cid)]
            elif mine is not None and mine.get("old_ids"):
                row["old_ids"] = list(mine["old_ids"])

    def match_previous(self, rows):
        """{id(row): the previous inventory's row for the same control}. Same
        source (file and quoted words) and event first (the same label wins a tie);
        then same file, event and label, then same file, event and what it calls, each
        when the previous inventory has one such control left."""
        def where(c):
            return c["source"]

        def file_of(c):
            return c["source"].split(' "', 1)[0]

        def event(c):
            # a start with no click may be read as on load, then as autosave
            return "load" if c["event"] in ("load", "auto") else c["event"]
        def does(c):
            return file_of(c), event(c), c.get("calls"), c.get("job"), tuple(sorted(c.get("actions", [])))
        by_place, by_label, by_call, by_line = {}, {}, {}, {}
        for c in self.previous:
            by_place.setdefault((where(c), event(c)), []).append(c)
            by_line.setdefault(where(c), []).append(c)
            by_label.setdefault((file_of(c), event(c), c["label"]), []).append(c)
            by_call.setdefault(does(c), []).append(c)
        out, taken = {}, set()
        for r in rows:
            cands = [c for c in by_place.get((where(r), event(r)), []) if id(c) not in taken]
            if not cands and r.get("drawn_in"):
                # a control a shared component draws had one row there before: the first
                # screen that mounts it keeps that id
                cands = [c for c in by_line.get(r["drawn_in"], []) if id(c) not in taken]
            pick = next((c for c in cands if c["label"] == r["label"]), cands[0] if cands else None)
            if pick:
                out[id(r)] = pick
                taken.add(id(pick))
        for key, index in ((lambda c: (file_of(c), event(c), c["label"]), by_label), (does, by_call)):
            for r in rows:
                if id(r) in out:
                    continue
                cands = [c for c in index.get(key(r), []) if id(c) not in taken]
                if len(cands) == 1:
                    out[id(r)] = cands[0]
                    taken.add(id(cands[0]))
        return out

    def pick_job(self, aid, job, label):
        """The one job a control asks a many-job automation for, or None.
        Several candidates (a ternary) are narrowed by the control's label."""
        jobs = self.jobs.get(aid)
        guess = bool(job) and job.startswith("~")
        if guess:
            job = job[1:]
        if not jobs:
            return job if job and "|" not in job and not guess and job != "?" else None
        if job is None and "" in jobs:
            return ""  # the job input is never sent: the default job
        if job == "?":
            job = None  # sent from a variable: only the label can tell
        cands = job.split("|") if job else []
        known = [j for j in cands if j in jobs]
        if len(cands) == 1 and not known and not guess:
            return cands[0]  # asked for a job the automation does not do
        if len(known) == 1:
            return known[0]
        words = set(re.split(r"[^a-z0-9]+", (label or "").lower()))
        pool = known or sorted(j for j in jobs if j and (aid, j) in self.action_of)
        by_label = [j for j in pool if all(w in words for w in re.split(r"[_\-]+", j.lower()))]
        if len(by_label) > 1:
            by_label = [j for j in by_label if "_" not in j] or by_label
        if len(by_label) == 1:
            return by_label[0]
        # The code picks one of a few sure jobs at run time (isNew ? 'create'
        # : 'update'): the control can start each of them.
        if len(known) > 1 and not guess:
            return "|".join(known)
        return None

    def link_automation_starts(self):
        keys = self.cfg["dispatch_inputs"]
        for aid in sorted(self.autos):
            a = self.autos[aid]
            for trig in a.triggers:
                kind = "timer" if trig.startswith("schedule") else "api" if trig.endswith("from_api") else None
                if not kind:
                    continue
                for (i, _j), act in self.action_of.items():
                    if i == aid:
                        act["started_from"].append({"kind": kind, "ref": aid, "source": a.start_source(trig)})
            for node_id, callee, params in a.calls:
                job, from_variable = None, False
                for k in keys:
                    v = params.get(k) if isinstance(params, dict) else None
                    if isinstance(v, str) and v:
                        if "{{" in v:
                            from_variable = True
                        else:
                            job = v
                        break
                src = a.file.node_source(node_id, f'"automationId": "{callee}"')
                sub = a.file.node_spans().get(node_id)
                if sub:
                    line = a.file.find_line('"subTitle"', sub[0], sub[1])
                    if line:
                        text = a.file.lines[line - 1]
                        val = text.split(": ", 1)[1].strip().rstrip(",").strip('"') if ": " in text else ""
                        if val and '"' not in val:
                            src = a.file.source(line, val)
                self._start_from_automation(a, callee, job, from_variable, src)
            # a call whose automation comes from a list the automation holds
            for callee, line in a.listed_calls(self.autos, self.id_pattern):
                self._start_from_automation(a, callee, None, True, a.file.source(line, callee), listed=True)

    def _start_from_automation(self, a, callee, job, from_variable, src, listed=False):
        if callee in self.jobs:
            if job:
                acts = [self.action_of[(callee, job)]] if (callee, job) in self.action_of else []
            elif from_variable:
                # the job is a value the caller works out: any job can start
                acts = [r for (i, j), r in sorted(self.action_of.items(), key=lambda x: (x[0][0], x[0][1] or "")) if i == callee and j]
            elif (callee, "") in self.action_of:
                acts = [self.action_of[(callee, "")]]  # no job sent: the default job
            else:
                acts = []
        else:
            acts = [self.action_of[(callee, None)]] if (callee, None) in self.action_of else []
        for act in acts:
            if any(s["kind"] == "automation" and s["ref"] == a.id for s in act["started_from"]):
                continue
            entry = {"kind": "automation", "ref": a.id, "name": a.name, "source": src}
            if listed:
                entry["how"] = "from a list of automation ids"
            elif from_variable and callee in self.jobs:
                entry["how"] = "job passed in a variable"
            act["started_from"].append(entry)

    # ------------------------------------------------------ json ids

    def points_to(self, name):
        n = re.sub(r"(_ids?|Ids?)$", "", name)
        n = re.sub(r"([a-z])([A-Z])", r"\1_\2", n).lower()
        if not n or n == name.lower():
            return None
        words = n.split("_")
        # crmProjectId: an id kept in another system (config outside_id_words),
        # not a row here, though "campaign" alone would name one
        if words[0] in set(self.cfg.get("outside_id_words") or []):
            return "outside"
        # engine_workspace_ids -> workspace: drop leading words until a table fits
        for i in range(len(words)):
            tail = "_".join(words[i:])
            if self.prefix + tail in self.things:
                return self.things[self.prefix + tail]["id"]
            ends = [t for t in self.things if t.endswith("_" + tail)]
            if len(ends) == 1:
                return self.things[ends[0]]["id"]
            if len(ends) > 1:
                return self.by_foreign_key(words) or "unknown"
        return self.by_foreign_key(words) or "unknown"

    def by_foreign_key(self, words):
        """The one table that fields of this name point at, where a field
        declares it: newOwnerId -> owner_id -> sales_person, webhook_id -> webhook_endpoint."""
        if not hasattr(self, "_fk_names"):
            fk = {}

            def walk(node):
                if isinstance(node, dict):
                    for k, v in node.items():
                        if isinstance(v, dict) and isinstance(v.get("foreignKey"), dict):
                            ref = str(v["foreignKey"].get("reference") or "")
                            if ref.startswith("ENTITY_ID:") and ref[10:] in self.things:
                                fk.setdefault(k, set()).add(ref[10:])
                        walk(v)
                elif isinstance(node, list):
                    for x in node:
                        walk(x)
            for info in self.objects.values():
                walk(info["props"])
            self._fk_names = fk
        for i in range(len(words)):
            tables = self._fk_names.get("_".join(words[i:]) + "_id")
            if tables:
                return self.things[next(iter(tables))]["id"] if len(tables) == 1 else None
        return None

    def id_maps_in_code(self):
        """Maps in automation and frontend code that say which table an id
        names: list_id: ['static_list', 'dynamic_list']. {id name: (tables, source)}."""
        bare = {t[len(self.prefix):] if self.prefix and t.startswith(self.prefix) else t: t for t in self.things}
        out = {}

        def scan(lines, alias, rel):
            for i, line in enumerate(lines, 1):
                for m in re.finditer(r"([A-Za-z]\w*_ids?)['\"]?\s*:\s*(\[[^\]\n]{0,200}\]|'[\w]+'|\"[\w]+\")", line):
                    names = re.findall(r"['\"]([\w]+)['\"]", m.group(2))
                    tables = [bare.get(n) or (n if n in self.things else None) for n in names]
                    if names and all(tables) and m.group(1) not in out:
                        quote = m.group(0) if '"' not in m.group(0) else m.group(1)
                        out[m.group(1)] = (sorted(set(tables)), f'{alias}:{rel} "{quote}"')

        for aid in sorted(self.autos):
            a = self.autos[aid]
            scan(a.file.lines, a.file.alias, a.file.rel)
        if self.fe:
            for fi in sorted(self.fe.files.values(), key=lambda f: f.rel):
                scan(fi.src.split("\n"), fi.alias, fi.rel)
        return out

    def resolve_unknown(self, rows):
        """Find the target of an id the name alone does not settle."""
        maps = self.id_maps_in_code()
        handles = {}  # id name -> (holder, path): an id an array item carries as its own handle
        for r in rows:
            parts = r["path"].split(".")
            last = parts[-1].strip("[]<>")
            stem = re.sub(r"_ids?$", "", last)
            parent = parts[-2] if len(parts) > 1 else ""
            if parent.rstrip("[]") in (stem + "s", stem) and parent.endswith("[]"):
                handles.setdefault(last, (r["holder"], r["path"]))
        fields = {t: set(info["props"]) for t, info in self.objects.items()}
        for r in rows:
            if r["points_to"] != "unknown":
                r.pop("_by_kind", None)
                continue
            name = r["path"].split(".")[-1].strip("[]<>")
            single = re.sub(r"_ids$", "_id", name)
            stem = re.sub(r"_ids?$", "", name)
            last = stem.split("_")[-1]
            # the field's own words name one of the tables the id could be:
            # "the static list holding this variant's sample" -> static_list
            help_words = (r.get("_help") or "").lower().replace("_", " ")
            named = sorted(t for t in self.things if not t.startswith("json:") and t.endswith("_" + last)
                           and (t[len(self.prefix):] if self.prefix and t.startswith(self.prefix) else t).replace("_", " ") in help_words)
            if len(named) == 1:
                r["points_to"] = self.things[named[0]]["id"]
                r["target_from"] = "the field's help text"
                continue
            words = single.split("_")
            hit = next((t for t in ("_".join(words[i:]) for i in range(len(words) - 1)) if t in maps), None)
            if hit:  # more_list_ids -> list_id
                tables, src = maps[hit]
                r["points_to"] = "|".join(sorted(self.things[t]["id"] for t in tables))
                r["target_source"] = src
                continue
            # the record kinds a sibling field names, when each is a thing
            by_kind = r.pop("_by_kind", None)
            if by_kind:
                bare = {(t[len(self.prefix):] if self.prefix and t.startswith(self.prefix) else t): t for t in self.things}
                targets = [bare.get(v) for v in by_kind[0]]
                if all(targets):
                    r["points_to"] = "|".join(sorted(self.things[t]["id"] for t in targets))
                    if by_kind[1]:
                        r["target_source"] = by_kind[1]
                    continue
            # a table named for the id that keeps a field of that name: type_id -> activity_type.type_id
            last = stem.split("_")[-1]
            owners = sorted(t for t in self.things if t.endswith("_" + last) and t in fields and single in fields[t])
            if not owners:
                owners = sorted(t for t in self.things if t.endswith("_" + last) and t in fields and (last + "_id") in fields[t])
            if len(owners) == 1:
                t = owners[0]
                jf = self.objects[t]["file"]
                line = jf.find_line(f'"{single}": {{') or jf.find_line(f'"{last}_id": {{')
                r["points_to"] = self.things[t]["id"]
                if line:
                    r["target_source"] = jf.source(line, single if single in fields[t] else last + "_id")
                continue
            # a thing kept as JSON, named by the id: item_id -> board-item
            # ... only when the automations writing the holder use the table
            # that keeps it (report setup[].item_id is a fixed row key, not a board item)
            holder_t = next((t for t, row in self.things.items() if row["id"] == r["holder"] and not t.startswith("json:")), None)
            used = set()
            for a in self.autos.values():
                if holder_t in a.writes:
                    used |= set(a.writes) | set(a.reads)
            json_ids = sorted(t["id"] for k, t in self.things.items() if k.startswith("json:") and t["id"].split("-")[-1] == last
                              and (k[5:].partition(".")[0] in used or k[5:].partition(".")[0] == holder_t))
            if len(json_ids) == 1:
                r["points_to"] = json_ids[0]
                continue
            # the field's own words name one of the tables the id could be:
            # "member" + help text about "project members" -> project_member
            help_words = (r.get("_help") or "").lower().replace("_", " ")
            named = sorted(t for t in self.things if not t.startswith("json:") and t.endswith("_" + last)
                           and (t[len(self.prefix):] if self.prefix and t.startswith(self.prefix) else t).replace("_", " ") in help_words)
            if len(named) == 1:
                r["points_to"] = self.things[named[0]]["id"]
                r["target_from"] = "the field's help text"
                continue
            # the one such table the automations that write this holder also touch
            holder_table = next((t for t, row in self.things.items() if row["id"] == r["holder"] and not t.startswith("json:")), None)
            near = set()
            for a in self.autos.values():
                if holder_table in a.writes:
                    near |= set(a.writes) | set(a.reads)
            close = sorted(t for t in near if t in self.things and t.endswith("_" + last) and t != holder_table)
            if len(close) == 1:
                r["points_to"] = self.things[close[0]]["id"]
                r["target_from"] = "the only such table the automations writing this field use"
                continue
            # the one such table the automations that write this very field,
            # or the automations that call them, use: field_provenance.run_id
            # is written by H1, which Walk loop calls, and Walk loop writes flow_run
            writers = [a for a in self.autos.values() if holder_table in a.writes and f'"{r["field"]}"' in a.file.text
                       or (holder_table in a.writes and re.search(r"\b%s\b" % re.escape(r["field"]), a.file.text))]
            if writers:
                ids = {a.id for a in writers}
                near = set()
                for a in writers:
                    near |= set(a.writes) | set(a.reads)
                for a in self.autos.values():
                    if any(c in ids for _n, c, _p in a.calls):
                        near |= set(a.writes) | set(a.reads)
                close = sorted(t for t in near if t in self.things and t.endswith("_" + last) and t != holder_table)
                if len(close) == 1:
                    r["points_to"] = self.things[close[0]]["id"]
                    r["target_from"] = "the only such table the automations writing this field, or their callers, use"
                    continue
            # an id of an item in a list one thing keeps: step_id -> flow.steps[]
            lists = sorted(t for t, info in self.objects.items() if t != holder_table
                           and isinstance(info["props"].get(last + "s"), dict) and info["props"][last + "s"].get("type") == "array")
            if len(lists) == 1 and not any(t.endswith("_" + last) for t in self.things):
                r["points_to"] = self.things[lists[0]]["id"]
                r["points_into"] = f"{last}s[]"
                r["target_from"] = f"the only thing that keeps a list named {last}s"
                continue
            # an id that is the handle of items kept in another thing's JSON
            h = handles.get(single)
            if h and h[1] != r["path"]:
                r["points_to"] = h[0]
                r["points_into"] = h[1]
            elif h:
                r["points_to"] = r["holder"]
                r["points_into"] = h[1]
                r["own_handle"] = True
        return rows

    def json_id_paths(self):
        self.moved_outside = []  # ids a save moves out of free JSON into a field of their own
        found = self._json_id_paths()
        known = {(r["holder"], r["path"]) for r in found}
        found += [r for r in self._json_ids_from_code() if (r["holder"], r["path"]) not in known]
        rows = self.resolve_unknown(found)
        known = {(r["holder"], r["path"]) for r in rows}
        rows += [r for r in self._json_ids_by_kind(rows) if (r["holder"], r["path"]) not in known]
        # ids kept in another system are not links between things here
        self.outside_ids = sorted(set(f'{r["holder"]} {r["path"]}: {r["source"]}' for r in rows if r["points_to"] == "outside")
                                  | set(self.moved_outside))
        rows = [r for r in rows if r["points_to"] != "outside"]
        moves = {}
        for k, t in self.things.items():
            if k.startswith("json:"):
                table, _, field = k[5:].partition(".")
                moves[(self.things[table]["id"], field)] = t["id"]
        for r in rows:
            r.pop("_help", None)
            r.pop("_by_kind", None)
            if "|" in r["points_to"]:
                r["points_to_list"] = r["points_to"].split("|")  # the same targets, as a list
            # an id inside a JSON thing belongs to that thing: board content[].asset_id -> board-item asset_id
            tid = moves.get((r["holder"], r["field"]))
            if tid and r["path"].startswith(r["field"] + "[]."):
                r["holder"] = tid
                r["path"] = r["path"][len(r["field"]) + 3:]
        return rows

    def _json_ids_from_code(self):
        """Ids kept in free JSON: a field that is an object, or a list of objects, with no keys declared.
        The schema cannot say which keys hold ids, so read the code of the automations that use the table.
        A map from an item kind to its id keys says it: callWebhook: ['webhookId'] in Flow save, which
        reads s['config'][k] of each of the steps, is the row  flow  steps[].config.webhookId  (kinds callWebhook)."""
        free = {}
        for table, info in self.objects.items():
            for field, sc in info["props"].items():
                if not isinstance(sc, dict) or sc.get("type") not in ("object", "array"):
                    continue
                inner = sc.get("items") if sc.get("type") == "array" else sc
                if isinstance(inner, dict) and inner.get("type") in ("object", None) and not inner.get("properties"):
                    free.setdefault(table, []).append(field)
        entry = re.compile(r"(\w+)\s*:\s*\[([^\]\n]*)\]")
        idkey = re.compile(r"[a-z]Ids?$|_ids?$")
        found = {}  # (holder, path) -> row
        for aid in sorted(self.autos):
            a = self.autos[aid]
            tables = sorted(t for t in free if t in a.writes or t in a.reads)
            if not tables:
                continue
            for node in a.nodes:
                inp = node.get("inputs") or {}
                text = inp.get("code")
                if not isinstance(text, str):
                    continue
                params = inp.get("parameters") or {}
                # where the ids sit inside one item: def scfg = (s['config'] ...) ... scfg[k]
                sub = ""
                for var, key in re.findall(r"def (\w+)\s*=\s*\(?\s*\w+\[['\"](\w+)['\"]\]", text):
                    if re.search(r"\b%s\[\s*[a-z]\w*\s*\]" % re.escape(var), text):
                        sub = key + "."
                        break
                for t in tables:
                    holder = self.things[t]["id"]
                    for field in free[t]:
                        if field not in params:
                            continue
                        is_list = self.objects[t]["props"][field].get("type") == "array"
                        for m in entry.finditer(text):
                            for n in re.findall(r"['\"](\w+)['\"]", m.group(2)):
                                if not idkey.search(n):
                                    continue
                                path = f"{field}{'[]' if is_list else ''}.{sub}{n}"
                                row = found.get((holder, path))
                                if row is None:
                                    line = a.file.find_line(m.group(0)) or 1
                                    row = found[(holder, path)] = {
                                        "holder": holder, "field": field, "path": path,
                                        "points_to": self.points_to(n) or "unknown", "kinds": [],
                                        "from_code": True, "source": a.file.source(line, m.group(0))}
                                if m.group(1) not in row["kinds"]:
                                    row["kinds"].append(m.group(1))
        for r in found.values():
            r["kinds"].sort()
            if r["points_to"] == "unknown":
                # webhookId -> the one table that starts with webhook_: mw_webhook_endpoint
                tail = re.sub(r"([a-z])([A-Z])", r"\1_\2", re.sub(r"(_ids?|Ids?)$", "", r["path"].split(".")[-1])).lower()
                starts = [t for t in self.things if not t.startswith("json:") and t.startswith(self.prefix + tail + "_")]
                if len(starts) == 1:
                    r["points_to"] = self.things[starts[0]]["id"]
                    r["target_from"] = "the only table whose name starts with the id's words"
        return [found[k] for k in sorted(found)]

    def _json_ids_by_kind(self, rows):
        """Ids whose target depends on the kind of the item that holds them
        (config json_kind_maps). Two shapes of code say which:
        - a map from an item kind to the id key it varies, read from an
          exported object: CHOICE_SPEC = { addToList: { key: "staticListId" } }
          says a choice's value in an Add to List step is a static list id;
        - calls that pair a key with a named list: spec("K-42", ..., lookup("webhook"))
          says the values of rule constraint K-42 are webhook ids.
        One row per path, with the target of each kind in by_kind."""
        if not self.fe:
            return []
        idkey = re.compile(r"[a-z]Ids?$|_ids?$")
        out = []
        for spec in self.cfg.get("json_kind_maps") or []:
            fi = self.fe.file(spec.get("file", ""))
            if not fi:
                continue
            mk = fi.masked
            src_at = None
            targets = {}  # kind -> target
            if spec.get("export"):
                table = spec.get("table")
                if table not in self.things:
                    continue
                holder = self.things[table]["id"]
                top = fi.top_named(spec["export"])
                m = re.search(r"=\s*\{", mk[top[1]:top[2]]) if top else None
                if not m:
                    continue
                ob = top[1] + m.end() - 1
                end = close_of(mk, ob)
                src_at = top[1]
                for ea, eb in self.fe.split_args(ob + 1, end, mk):
                    em = re.match(r"\s*([\w$]+)\s*:\s*\{", mk[ea:eb])
                    if not em:
                        continue
                    io = ea + em.end() - 1
                    ie = close_of(mk, io)
                    for fa, fb in self.fe.split_args(io + 1, ie, mk):
                        fm = re.match(r"\s*%s\s*:\s*(['\"])" % re.escape(spec.get("id_key", "key")), mk[fa:fb])
                        if fm:
                            key = string_at(fi.src, fa + fm.start(1))
                            if idkey.search(key):
                                # the target the key itself has in this holder: steps[].config.staticListId
                                same = [r["points_to"] for r in rows if r["holder"] == holder
                                        and re.split(r"[.\[\]]+", r["path"].strip("."))[-1] == key and r["points_to"] != "unknown"]
                                targets[em.group(1)] = same[0] if same else (self.points_to(key) or "unknown")
                            break
                bases = [(holder, spec["path"])]
            elif spec.get("call"):
                consts = {}  # K.email -> "K-18": string members of the file's own objects
                for cm in re.finditer(r"(?:const|let)\s+([\w$]+)\s*(?::[^=\n]+)?=\s*\{", mk):
                    ce = close_of(mk, cm.end() - 1)
                    for fa, fb in self.fe.split_args(cm.end(), ce, mk) if ce > 0 else []:
                        fm = re.fullmatch(r"\s*([\w$]+)\s*:\s*(['\"])\s*\2\s*", mk[fa:fb])
                        if fm:
                            consts[f"{cm.group(1)}.{fm.group(1)}"] = string_at(fi.src, fa + fm.start(2))
                names = {}  # key -> named lists
                key_at = {}  # key -> where its first call is
                for cm in re.finditer(r"(?<![\w$.])%s\s*\(" % re.escape(spec["call"]), mk):
                    ce = close_of(mk, cm.end() - 1)
                    args = self.fe.split_args(cm.end(), ce, mk) if ce > 0 else []
                    if not args:
                        continue
                    first = mk[args[0][0]:args[0][1]]
                    if re.fullmatch(r"\s*(['\"])\s*\1\s*", first):
                        key = string_at(fi.src, args[0][0] + len(first) - len(first.lstrip()))
                    else:
                        key = consts.get(re.sub(r"\s", "", first))
                    lm = re.search(r"(?<![\w$.])%s\s*\(\s*(['\"])" % re.escape(spec.get("target_call", "lookup")), mk[cm.end():ce])
                    if not key or not lm:
                        continue
                    names.setdefault(key, set()).add(string_at(fi.src, cm.end() + lm.start(1)))
                    key_at.setdefault(key, cm.start())
                    if src_at is None:
                        src_at = cm.start()
                # a named list is a thing when its name is one: static_list, webhook, owner
                bases = []
                inside = spec.get("inside")
                tables, field_source, moved = {}, {}, {}
                for table, info in sorted(self.objects.items()):
                    for field, schema in sorted(info["props"].items()):
                        found = []
                        kinds._walk_schema(schema, field, found)
                        for path, prop, sub, _parent in found:
                            if prop == inside and isinstance(sub, dict) and sub.get("type") == "object" and not sub.get("properties"):
                                bases.append((self.things[table]["id"], f"{path}.{prop}.{spec.get('path', '{key}')}"))
                                tables[(self.things[table]["id"], path)] = table
                # Fields that hold the same items as free JSON, which no schema
                # shows (config also_in): a report's dynamic_list keeps the rule
                # editor's own groups. The code that says so is the field's source.
                for extra in spec.get("also_in") or []:
                    table, field = extra.get("table"), extra.get("field")
                    sc = (self.objects.get(table) or {}).get("props", {}).get(field)
                    where = self.fe_quote(extra.get("file"), extra.get("quote"))
                    if not isinstance(sc, dict) or sc.get("type") != "object" or sc.get("properties") or not where:
                        continue  # the field is gone, has keys now, or the code no longer says it
                    for path in extra.get("paths") or [field]:
                        holder = self.things[table]["id"]
                        bases.append((holder, f"{path}.{inside}.{spec.get('path', '{key}')}"))
                        tables[(holder, path)] = table
                        field_source[(holder, path)] = where
                # A named list whose values the save moves out of this free
                # object into a field of its own, for some tables (config
                # moved_out): Member of CRM Project saves crm_project_id.
                for mo in spec.get("moved_out") or []:
                    where = self.fe_quote(mo.get("file"), mo.get("quote"))
                    if where and mo.get("list"):
                        moved[mo["list"]] = (set(mo.get("tables") or []), mo.get("field") or "", where)
                by_key = {}
                for key, ns in names.items():
                    for n in sorted(ns):
                        to = self.points_to(n + "_id") or "unknown"
                        if to != "unknown":
                            by_key.setdefault(key, {})[n] = to
            else:
                continue
            if src_at is None:
                continue
            def source_at(offset):
                line = fi.lines.line_of(offset)
                return f'{fi.alias}:{fi.rel} "{quote_of(fi.lines.text(line))}"'
            for holder, path in sorted(set(bases)):
                groups = [(path, targets, src_at)] if spec.get("export") else \
                    [(path.replace("{key}", k), by_key[k], key_at[k]) for k in sorted(by_key)]
                for p, by_kind, at in groups:
                    source = source_at(at)
                    known = sorted({t for t in by_kind.values() if t not in ("unknown", "outside")})
                    left_out = []
                    if not spec.get("export"):
                        base = p.rsplit("." + inside + ".", 1)[0]
                        table = tables.get((holder, base))
                        for name in sorted(by_kind):
                            if name in moved and table in moved[name][0]:
                                left_out.append({"kind": name, "to": moved[name][1], "source": moved[name][2]})
                                if by_kind[name] == "outside":
                                    self.moved_outside.append(f"{holder} {base}.{moved[name][1]}: {moved[name][2]}")
                        if left_out:
                            gone = {x["kind"] for x in left_out}
                            by_kind = {k: v for k, v in by_kind.items() if k not in gone}
                            known = sorted({t for t in by_kind.values() if t not in ("unknown", "outside")})
                    if not by_kind:
                        continue
                    if not known:
                        to = "outside" if all(t == "outside" for t in by_kind.values()) else "unknown"
                    else:
                        to = "|".join(known)
                    row = {"holder": holder, "field": re.split(r"[.\[]", p)[0], "path": p, "points_to": to,
                           "kinds": sorted(by_kind), "by_kind": dict(sorted(by_kind.items())),
                           "from_code": True, "source": source}
                    if not spec.get("export") and (holder, base) in field_source:
                        row["field_source"] = field_source[(holder, base)]
                    if left_out:
                        row["moved_out"] = left_out
                    out.append(row)
        return out

    def fe_quote(self, rel, quote):
        """The source of the first frontend line that holds quote, or None."""
        fi = self.fe.file(rel) if self.fe else None
        if not fi or not quote:
            return None
        at = fi.src.find(quote)
        if at < 0:
            return None
        line = fi.lines.line_of(at)
        return f'{fi.alias}:{fi.rel} "{quote_of(fi.lines.text(line), quote)}"'

    def _json_id_paths(self):
        rows = []
        idname = re.compile(r"(^|_)ids?$|[a-z]Ids?$")
        for table, info in sorted(self.objects.items()):
            jf = info["file"]
            holder = self.things[table]["id"]
            for field, schema in sorted(info["props"].items()):
                if not isinstance(schema, dict) or schema.get("type") not in ("object", "array"):
                    continue
                fline = jf.find_line(f'"{field}": {{') or 1
                seen = set()
                # an array of ids
                if schema.get("type") == "array" and idname.search(field):
                    to = self.points_to(field)
                    rows.append({"holder": holder, "field": field, "path": f"{field}[]", "points_to": to or "unknown",
                                 "source": jf.source(fline, field)})
                    seen.add(f"{field}[]")
                found = []
                kinds._walk_schema(schema, field, found)
                for path, prop, sub, parent in found:
                    if prop == "id" or not idname.search(prop):
                        continue
                    full = f"{path}.{prop}" + ("[]" if isinstance(sub, dict) and sub.get("type") == "array" else "")
                    if full in seen:
                        continue
                    seen.add(full)
                    ref = (sub.get("foreignKey") or {}).get("reference", "") if isinstance(sub, dict) else ""
                    to = self.things[ref.split(":", 1)[1]]["id"] if ref.startswith("ENTITY_ID:") and ref.split(":", 1)[1] in self.things else self.points_to(prop)
                    line = jf.find_line(f'"{prop}": {{', fline) or jf.find_line(f'"{prop}"', fline) or fline
                    row = {"holder": holder, "field": field, "path": full, "points_to": to or "unknown",
                           "source": jf.source(line, prop),
                           "_help": " ".join(str(x.get(k) or "") for x in (schema, sub if isinstance(sub, dict) else {}) for k in ("help", "description", "title"))}
                    # a sibling that says what kind of record the id names: type: "email" | "project"
                    for sib, sschema in ((parent or {}).get("properties") or {}).items():
                        if re.search(r"(^|_)(type|kind)$", sib) and isinstance(sschema, dict):
                            vals = [v for v in (sschema.get("enum") or []) if isinstance(v, str)]
                            if vals:
                                vline = jf.find_line(f'"{vals[0]}"', fline)
                                row["_by_kind"] = (vals, jf.source(vline, vals[0]) if vline else None)
                    rows.append(row)
                # ids named in the field's help text: keys of a map, or members of a list
                help_text = " ".join(str(schema.get(k) or "") for k in ("help", "description"))
                if f"{field}[]" in seen:
                    help_text = ""  # an array of ids: its help names the same ids again
                for m in re.finditer(r"(\"?<?)(\w+_id)(>?\"?)", help_text):
                    prop = m.group(2)
                    keyed = m.group(1).endswith("<") or m.group(3).startswith(">")
                    full = f"{field}.<{prop}>" if keyed else (f"{field}[].{prop}" if schema.get("type") == "array" else f"{field}.{prop}")
                    if full in seen or any(full.split(".")[-1] == s.split(".")[-1] and s.startswith(field) for s in seen):
                        continue
                    seen.add(full)
                    line = jf.find_line(prop, fline) or fline
                    rows.append({"holder": holder, "field": field, "path": full, "points_to": self.points_to(prop) or "unknown",
                                 "from_help": True, "source": jf.source(line, prop), "_help": help_text})
        return rows

    # ------------------------------------------------------- output

    def inventory(self):
        cfg = self.cfg
        autos = []
        for aid in sorted(self.autos, key=lambda i: (self.autos[i].name, i)):
            a = self.autos[aid]
            autos.append({
                "id": aid, "name": a.name, "version": a.version,
                "trigger": [t for t in a.triggers if t],
                "writes": sorted(a.writes), "reads": sorted(a.reads),
                "calls": sorted({c for _n, c, _p in a.calls} | {c for c, _l in a.listed_calls(self.autos, self.id_pattern)}),
                "source": a.source(),
            })
        actions = sorted(self.actions, key=lambda r: r["id"])
        for act in actions:
            act["started_from"].sort(key=lambda s: (s["kind"], s["ref"]))
        kind_rows = []
        if self.fe:
            kind_rows += kinds.frontend_kinds(self.fe, cfg)
        kind_rows += kinds.backend_kinds(self.objects, self.thing_of, cfg)
        kind_rows += kinds.code_list_kinds(kind_rows, self.autos, cfg)
        sources = [{"root": cfg["backend_root"], "kind": "backend", "alias": cfg["backend_alias"]}]
        sources += [{"root": root, "kind": "frontend", "alias": alias} for root, alias in cfg["frontend_roots"]]
        return {
            "stack": "unifyapps",
            "made_at": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
            "sources": sources,
            "things": sorted(self.things.values(), key=lambda r: r["id"]),
            "actions": actions,
            "screen_controls": sorted(self.controls, key=lambda r: r["id"]),
            "screen_texts": self.fe.texts() if self.fe else [],
            "automations": autos,
            "kinds": kind_rows,
            "json_id_paths": self.json_id_paths(),
            "gaps": self.gaps(actions),
        }

    def missing_rows(self):
        """Each automation id the frontend calls that has no saved file, where
        the frontend holds it, and the controls that call it."""
        if self.fe:
            self.fe.find_unknown_ids()
        rows = []
        for aid, row in sorted(self.unknown_ids.items()):
            row = dict(row)
            row["controls"] = sorted(c["id"] for c in self.controls
                                     if c["calls"] == aid or any(x.split(":")[0] == aid for x in c.get("also_calls", [])))
            rows.append(row)
        return rows

    def screens_not_read(self):
        """The screens this reader did not read: no frontend root, or a no-code app's saved pages.
        A start a person makes on them is missing from the inventory, so an action with no start
        here may still be started on a screen (#214)."""
        cfg = self.cfg
        rows = [] if cfg["frontend_roots"] else ["no frontend root: the code's screens are not read"]
        folder = os.path.join(cfg["backend_root"], cfg["backend"]["no_code_pages_dir"])
        for _id, (_v, path) in sorted(backend.latest_files(folder).items()):
            rel = os.path.relpath(path, cfg["backend_root"]).replace(os.sep, "/")
            rows.append(f"{cfg['backend_alias']}:{rel}: a no-code app's pages are not read")
        return rows

    def gaps(self, actions):
        """What the reader saw but could not place. Not facts about the app."""
        out = {
            "actions_with_no_start": sorted(a["id"] for a in actions if not a["started_from"]),
            "frontend_ids_with_no_automation": self.missing_rows(),
            "controls_with_unmatched_job": sorted(
                f"{c['id']}: {'; '.join(c['not_matched'])}" for c in self.controls if c.get("not_matched")),
        }
        out["browser_only_controls"] = sorted(c["id"] for c in self.controls if c.get("browser_only"))
        out["screens_not_read"] = self.screens_not_read()
        if self.previous is not None:
            out["control_ids_kept_apart"] = sorted(self.kept_apart)
        if self.no_thing:
            out["called_reads_with_no_thing"] = self.no_thing
        if getattr(self, "outside_ids", None):
            out["json_ids_outside"] = self.outside_ids
        return out


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("source_root", nargs="?", help="backend root: the folder that holds the saved entities (default: folders.backend in product-book.json)")
    ap.add_argument("--out", required=True, help="folder to write inventory.json into")
    ap.add_argument("--config", help="config file (see config.example.json)")
    ap.add_argument("--frontend", action="append", help="frontend source root; give it once per root. Overrides "
                    "frontend_root in the config")
    ap.add_argument("--previous", help="an earlier inventory.json: its control ids are never given to another "
                                       "control, and a control whose id changed lists its old ids")
    args = ap.parse_args()
    cfg = load_config(args)
    previous = None
    if args.previous:
        with open(args.previous) as fh:
            previous = json.load(fh).get("screen_controls", [])
    inv = Reader(cfg, previous).run()
    os.makedirs(args.out, exist_ok=True)
    path = os.path.join(args.out, "inventory.json")
    relative_roots(inv, args.out)
    with open(path, "w") as fh:
        json.dump(inv, fh, indent=1, ensure_ascii=False)
        fh.write("\n")
    counts = ", ".join(f"{k} {len(inv[k])}" for k in ("things", "actions", "screen_controls", "automations", "kinds", "json_id_paths"))
    print(f"wrote {path}")
    print(counts)
    g = inv["gaps"]
    print(f"gaps: {len(g['actions_with_no_start'])} actions with no start, "
          f"{len(g['controls_with_unmatched_job'])} controls asking for a job the automation does not do, "
          f"{len(g['frontend_ids_with_no_automation'])} frontend ids with no saved automation, "
          f"{len(g['screens_not_read'])} screen roots not read")


if __name__ == "__main__":
    main()
