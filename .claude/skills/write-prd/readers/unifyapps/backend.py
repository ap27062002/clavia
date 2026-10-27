"""Read the saved UnifyApps entities: object definitions and automations.

Every entity file is named <id>_<version>.json. Only the highest version of
each id is read. Files are pretty printed JSON, so a line number points at
one key.
"""
import json
import os
import re

from tsread import quote_of

STORAGE = "storage_by_unifyapps_"
WRITE_OPS = re.compile(r"^storage_by_unifyapps_(create|update|delete|bulk_|upsert)")
READ_OPS = re.compile(r"^storage_by_unifyapps_(fetch|get|count|aggregate)")


def latest_files(folder):
    """{id: (version, path)} for the highest version of each id."""
    best = {}
    if not os.path.isdir(folder):
        return best
    for name in os.listdir(folder):
        m = re.match(r"^(.+)_(\d+)\.json$", name)
        if not m:
            continue
        v = int(m.group(2))
        if m.group(1) not in best or v > best[m.group(1)][0]:
            best[m.group(1)] = (v, os.path.join(folder, name))
    return best


class JsonFile:
    """One saved entity file: parsed data plus its raw lines for sources."""

    def __init__(self, path, root, alias):
        self.path = path
        self.rel = os.path.relpath(path, root)
        self.alias = alias
        with open(path, encoding="utf-8") as fh:
            self.text = fh.read()
        self.lines = self.text.split("\n")
        self.data = json.loads(self.text)
        self._spans = None

    def find_line(self, needle, start=1, end=None):
        end = len(self.lines) if end is None else end
        for i in range(max(start, 1), end + 1):
            if needle in self.lines[i - 1]:
                return i
        return None

    def source(self, line, needle=None):
        text = self.lines[line - 1]
        if needle and needle in text and '"' not in needle and len(needle) >= 6 and not needle.endswith("\\"):
            q = needle.strip()
        else:
            q = quote_of(text, needle)
        return f'{self.alias}:{self.rel}:{line} "{q}"'

    def node_spans(self):
        """{node id: (first line, last line)} for every node object."""
        if self._spans is not None:
            return self._spans
        spans = {}
        for i, line in enumerate(self.lines):
            m = re.match(r'^(\s*)"id": "([^"]+)",?$', line)
            if not m:
                continue
            ind = len(m.group(1))
            a = i - 1
            while a >= 0 and not (self.lines[a].strip() == "{" and len(self.lines[a]) - 1 < ind):
                a -= 1
            if a < 0:
                continue
            open_ind = len(self.lines[a]) - len(self.lines[a].lstrip())
            b = i + 1
            while b < len(self.lines):
                ln = self.lines[b]
                if ln.strip().startswith("}") and len(ln) - len(ln.lstrip()) == open_ind:
                    break
                b += 1
            spans.setdefault(m.group(2), (a + 1, b + 1))
        self._spans = spans
        return spans

    def node_source(self, node_id, needle):
        span = self.node_spans().get(node_id)
        if span:
            line = self.find_line(needle, span[0], span[1])
            if line:
                return self.source(line, needle.strip('"'))
        line = self.find_line(needle)
        return self.source(line, needle.strip('"')) if line else None


# ---------------------------------------------------------------- objects

def object_props(entity):
    for holder in ((entity.get("schema") or {}).get("schema"), entity.get("schema"),
                   (entity.get("input") or {}).get("schema")):
        if isinstance(holder, dict) and isinstance(holder.get("properties"), dict):
            return holder["properties"]
    return {}


def read_objects(cfg):
    """{table: {file, entity, props}} for every saved object definition."""
    out = {}
    folder = os.path.join(cfg["backend_root"], cfg["backend"]["objects_dir"])
    for table, (_v, path) in sorted(latest_files(folder).items()):
        if cfg["table_prefix"] and not table.startswith(cfg["table_prefix"]):
            continue
        jf = JsonFile(path, cfg["backend_root"], cfg["backend_alias"])
        entity = jf.data.get("entity") or {}
        if entity.get("deleted"):
            continue
        out[table] = {"file": jf, "entity": entity, "props": object_props(entity)}
    return out


# ------------------------------------------------------------ automations

class Automation:
    def __init__(self, jf, cfg):
        self.file = jf
        e = jf.data.get("entity") or {}
        self.entity = e
        self.id = str(e.get("id") or jf.data.get("id"))
        self.name = e.get("name") or self.id
        self.version = e.get("version", jf.data.get("version"))
        self.deleted = bool(e.get("deleted"))
        self.nodes = e.get("nodes") or []
        self.description = e.get("description") or ""
        self.starts = [n for n in self.nodes if n.get("type") == "START"]
        self.start_ids = {n.get("id") for n in self.starts}
        self.triggers = sorted({(n.get("context") or {}).get("resourceName") or "" for n in self.starts})
        self.inputs = {}
        self.required = set()
        for n in self.starts:
            setup = (n.get("inputs") or {}).get("setup") or {}
            self.inputs.update(setup.get("properties") or {})
            self.required.update(setup.get("required") or [])
        self.writes = {}  # table -> [(node id, op)]
        self.reads = {}
        self.calls = []  # (node id, automation id, parameters)
        self.dynamic = []  # call nodes whose automation id is a variable
        for n in self.nodes:
            res = (n.get("context") or {}).get("resourceName") or ""
            inp = n.get("inputs") or {}
            obj = inp.get("object_type")
            if isinstance(obj, str) and obj and "{{" not in obj:
                if WRITE_OPS.match(res):
                    self.writes.setdefault(obj, []).append((n.get("id"), res[len(STORAGE):]))
                elif READ_OPS.match(res):
                    self.reads.setdefault(obj, []).append((n.get("id"), res[len(STORAGE):]))
            if n.get("type") == "CALL_WORKFLOW" and isinstance(inp.get("automationId"), str):
                if "{{" in inp["automationId"]:
                    self.dynamic.append(n.get("id"))  # the automation to call comes from data
                else:
                    self.calls.append((n.get("id"), inp["automationId"], inp.get("parameters") or {}))

    def listed_calls(self, known, pattern):
        """Automations a data-driven call can reach: the automation ids written
        in this automation's own file (a list it loops over). [(id, line)]."""
        if not self.dynamic:
            return []
        direct = {c for _n, c, _p in self.calls} | {self.id}
        out = {}
        for i, line in enumerate(self.file.lines, 1):
            for m in re.finditer(pattern, line):
                aid = m.group(0)
                if aid in known and aid not in direct and aid not in out:
                    out[aid] = i
        return sorted(out.items())

    def has_default_job(self, key):
        """The job input may be left out, and the automation says what that
        does: 'left out, this is the status write'."""
        if not key or key in self.required:
            return False
        spec = self.inputs.get(key) or {}
        words = " ".join(str(spec.get(k) or "") for k in ("title", "description", "help"))
        return bool(re.search(r"\b(left out|leave it out|omit|omitted|blank|empty|not sent|absent|by default|defaults? to)\b", words, re.I))

    def name_line(self):
        return self.file.find_line(f'"name": {json.dumps(self.name)}') or self.file.find_line('"name"') or 1

    def source(self):
        line = self.name_line()
        return self.file.source(line, self.name)

    def start_source(self, trigger):
        for n in self.starts:
            if (n.get("context") or {}).get("resourceName") == trigger:
                return self.file.node_source(n.get("id"), f'"{trigger}"')
        return self.source()

    # The values of an input that picks which job a many-job automation does
    # (action = create | rename | delete). [(value, source)].
    def dispatch_values(self, keys):
        found = {}
        key_hit = None
        for key in keys:
            if key in self.inputs:
                key_hit = key
                break
        if not key_hit:
            return None, []
        # The input's own list of allowed values is the surest source.
        for v in (self.inputs.get(key_hit) or {}).get("enum") or []:
            if isinstance(v, str) and v:
                found.setdefault(v, ("input", None, v))
        # The input's own title lists them: "Action (list, pause, resume)".
        spec = self.inputs.get(key_hit) or {}
        for k in ("title", "description"):
            text = spec.get(k)
            if not isinstance(text, str):
                continue
            m = re.search(r"\((%s)\)|\bone of:?\s+(%s)" % (JOB_LIST, JOB_LIST), text)
            if m:
                for v in _split_jobs(m.group(1) or m.group(2)):
                    found.setdefault(v, ("title", None, text))
        # A value bound to the input itself, or to a later node's output of
        # the same name (a check step that hands the action on).
        bound = re.compile(r"^\{\{\s*[\w$]+\.outputs(?:\.\w+)*\.%s\s*\}\}$" % re.escape(key_hit))
        start_bound = re.compile(r"\{\{\s*(?:%s)\.outputs\.%s\s*\}\}" % ("|".join(map(re.escape, self.start_ids)) or "_", re.escape(key_hit)))
        for n in self.nodes:
            inp = n.get("inputs") or {}
            # Code nodes: a parameter bound to the input, then name == 'value'.
            code = inp.get("code")
            params = inp.get("parameters") or {}
            if isinstance(code, str) and isinstance(params, dict):
                names = [k for k, v in params.items() if isinstance(v, str) and bound.match(v.strip())]
                if names:
                    alias = set(names)
                    for m in re.finditer(r"(?:def|let|const|var)\s+(\w+)\s*=([^\n;]*)", code):
                        if any(re.search(r"\b%s\b" % re.escape(a), m.group(2)) for a in names):
                            alias.add(m.group(1))
                    names_re = "|".join(map(re.escape, sorted(alias)))
                    pat = r"\b(?:%s)\s*===?\s*['\"]([A-Za-z][\w-]*)['\"]" % names_re
                    for m in re.finditer(pat, code):
                        found.setdefault(m.group(1), ("code", n.get("id"), m.group(0)))
                    for m in re.finditer(r"\b(?:%s)\s+in\s+\[([^\]]*)\]|\[([^\]]*)\]\.(?:includes|contains)\(\s*(?:%s)\s*\)" % (names_re, names_re), code):
                        for v in re.findall(r"['\"]([A-Za-z][\w-]*)['\"]", m.group(1) or m.group(2) or ""):
                            found.setdefault(v, ("code", n.get("id"), v))
                    # a named list: def KINDS = ['a', 'b'] ... action in KINDS
                    for m in re.finditer(r"\b(?:%s)\s+in\s+([A-Z][A-Z0-9_]+)\b|\b([A-Z][A-Z0-9_]+)\.(?:contains|includes)\(\s*(?:%s)\s*\)" % (names_re, names_re), code):
                        lst = m.group(1) or m.group(2)
                        lm = re.search(r"(?:def|let|const|var)\s+%s\s*=\s*\[([^\]]*)\]" % re.escape(lst), code)
                        if lm:
                            for v in re.findall(r"['\"]([A-Za-z][\w-]*)['\"]", lm.group(1)):
                                found.setdefault(v, ("code", n.get("id"), v))
                    # the refusal that names every job: "must be one of a, b or c"
                    for m in re.finditer(r"(?:one of|[Uu]se)\s*:?\s*(%s)" % JOB_LIST, code):
                        if not re.search(r"\b%s\b" % re.escape(key_hit), code[max(0, m.start() - 80):m.start()]):
                            continue
                        for v in _split_jobs(m.group(1)):
                            if len(v) > 2:
                                found.setdefault(v, ("code", n.get("id"), v))
            # Formulas that test the input: {{ start.outputs.action }}="list"
            for v in _strings(inp):
                if start_bound.search(v):
                    for m in re.finditer(r"%s\s*=\s*\"([A-Za-z][\w-]*)\"" % start_bound.pattern, v):
                        found.setdefault(m.group(1), ("code", n.get("id"), m.group(1)))
            # Condition nodes on the input.
            for flt in _filters(inp):
                prop = str(flt.get("property") or "").strip()
                if bound.match(prop):
                    val = (flt.get("filter") or {}).get("value")
                    vals = val if isinstance(val, list) else [val]
                    for v in vals:
                        if isinstance(v, str) and re.match(r"^[A-Za-z][\w-]*$", v):
                            found.setdefault(v, ("filter", n.get("id"), v))
        m = re.search(r"\b%s\s+(?:is|=|:)\s+(?:one of\s+)?(%s)" % (re.escape(key_hit), JOB_LIST), self.description)
        if m:
            for v in _split_jobs(m.group(1)):
                found.setdefault(v, ("description", None, m.group(1)))
        out = []
        for v, (how, node_id, text) in sorted(found.items()):
            src = None
            if how == "title":
                line = self.file.find_line(f'"{key_hit}": {{')
                if line:
                    line = self.file.find_line(text, line) or line
                src = self.file.source(line, v) if line else None
            elif how == "input":
                line = self.file.find_line(f'"{key_hit}": {{')
                if line:
                    line = self.file.find_line(f'"{v}"', line) or line
                src = self.file.source(line, v) if line else None
            elif how == "description":
                line = self.file.find_line(m.group(1))
                src = self.file.source(line, m.group(1)) if line else None
            elif node_id:
                needle = text if how == "code" else v
                src = self.file.node_source(node_id, needle)
                if src is None or needle not in src:
                    # Code is one escaped JSON string: quote the value itself.
                    src = self.file.node_source(node_id, v)
            out.append((v, src or self.source()))
        return key_hit, out


# a, b or c | a | b | c | a / b / c
JOB_LIST = r"[a-z][a-z_]*(?:\s*(?:,|\||/)\s*[a-z][a-z_]*)+(?:,?\s+or\s+[a-z][a-z_]*)?|[a-z][a-z_]*\s+or\s+[a-z][a-z_]*"


def _split_jobs(text):
    return [v for v in re.split(r"\s*(?:,|\||/|\bor\b)\s*", text) if v and v != "or"]


def _strings(inputs):
    stack = [inputs]
    while stack:
        cur = stack.pop()
        if isinstance(cur, dict):
            stack.extend(v for k, v in cur.items() if k != "code")
        elif isinstance(cur, list):
            stack.extend(cur)
        elif isinstance(cur, str) and "{{" in cur:
            yield cur


def _filters(inputs):
    stack = [inputs]
    while stack:
        cur = stack.pop()
        if isinstance(cur, dict):
            if "property" in cur and "filter" in cur:
                yield cur
            stack.extend(v for k, v in cur.items() if k != "code")
        elif isinstance(cur, list):
            stack.extend(cur)


def read_automations(cfg):
    folder = os.path.join(cfg["backend_root"], cfg["backend"]["automations_dir"])
    skip = [re.compile(p) for p in cfg.get("skip_automation_names", [])]
    out = {}
    for aid, (_v, path) in sorted(latest_files(folder).items()):
        jf = JsonFile(path, cfg["backend_root"], cfg["backend_alias"])
        a = Automation(jf, cfg)
        if a.deleted or any(p.search(a.name) for p in skip):
            continue
        out[a.id] = a
    return out


def all_writes(automations, aid, seen=None):
    """Tables an automation writes, itself or through the ones it calls."""
    seen = set() if seen is None else seen
    if aid in seen or aid not in automations:
        return set()
    seen.add(aid)
    a = automations[aid]
    out = set(a.writes)
    for _n, callee, _p in a.calls:
        out |= all_writes(automations, callee, seen)
    return out
