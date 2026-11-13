"""Read a React + TypeScript frontend: which screen control ends in which
automation call.

How it works, without a parser:
1. Every string in the code that is a known automation id marks a call.
2. From each control's handler, names are followed to where they are
   declared: a local function, a local value made by a hook, a top-level
   function, an import, a member of a returned object, a prop given by the
   parent. Whatever automation ids are reached are the control's calls.
3. A literal like `action: 'rename'` met on the way says which job of a
   many-job automation the call asks for.
4. A record the frontend writes itself, through a storage binding of the
   platform (resourceName storage_by_unifyapps_create_record, ...), marks a
   write like an automation id does: a call that hands a table to a function
   that reaches such a binding, useCreateRecord(ENTITY.comment). When that
   function hands back an object, only a use of a part that writes is a
   write: tasks.create(...), never tasks.refetch().
"""
import json
import os
import re

from tsread import ID, Lines, close_of, expr_end, mask, open_of, quote_of, slug, string_at, top_levels

EXTS = (".tsx", ".ts", ".jsx", ".js")
SKIP_NAMES = set("""
if for while switch catch return function const let var new typeof void await async this super else do try
true false null undefined in of instanceof delete yield case default break continue throw class extends import export
from as type interface enum keyof readonly static
console window document Math JSON Object Array String Number Boolean Promise Date Error Map Set RegExp Symbol
setTimeout clearTimeout setInterval clearInterval requestAnimationFrame encodeURIComponent decodeURIComponent
parseInt parseFloat isNaN structuredClone fetch
useState useEffect useRef useMemo useCallback useContext useReducer useLayoutEffect useId useTransition
e ev event err error prev
""".split())
NOT_CONTROL_EVENTS = re.compile(
    r"^on(Mouse|Key|Focus|Blur|Scroll|Pointer|DragStart|DragOver|DragEnter|DragLeave|DragEnd|Load|Error|"
    r"Close|OpenChange|Cancel|Dismiss|Input|Resize|Wheel|Touch|Animation|Transition|Copy|Paste|Composition|"
    r"ContextMenu|Hover|Escape|Back|Navigate|Open|Success|Settled|Mutate|Ready|Mount|Unmount|Render)"
)
DOM_EVENTS = {"onClick", "onSelect", "onSubmit", "onChange", "onDoubleClick", "onCheckedChange", "onValueChange", "onDrop"}
LABEL_ATTRS = ["aria-label", "label", "confirmLabel", "submitLabel", "actionLabel", "primaryLabel", "text", "name"]
# Hint text shown on hover or when the control is blocked. Used only when the
# control shows no words of its own: "Resume the sync first" is not the button.
HINT_ATTRS = ["title", "tooltip"]
LABEL_KEYS = ("label", "title", "text", "name")
# Work a control can do in the browser alone, with no automation call: the
# word for it, and the code that shows it.
BROWSER_WORK = [
    ("download", re.compile(r"(?<![\w$])URL\s*\.\s*createObjectURL\s*\(|\.\s*download\s*=(?!=)|(?<![\w$.])saveAs\s*\(")),
    ("copy", re.compile(r"(?<![\w$.])navigator\s*\.\s*clipboard\b")),
    ("print", re.compile(r"(?<![\w$.])window\s*\.\s*print\s*\(")),
]
# Events of a click on a button, a link or a menu item.
CLICK_EVENTS = ("onClick", "onSelect")
# calls and attributes whose first string is words a person reads on the screen (texts())
TEXT_CALLS = re.compile(r"(?<![\w$.])(toast(?:\.\w+)?|set\w*(?:Error|Message)|new Error|alert)\s*\(")
TEXT_ATTRS = re.compile(r"\b(?:title|tooltip|placeholder|helperText)=\{?\s*")
# A name that is not read off another value (a.name): no letter or dot just before it.
# The three dots of a spread are not a member read: { ...BINDING.storedInputs } uses BINDING.
OWN_NAME = r"(?<![\w$])(?:(?<=\.\.\.)|(?<!\.))"
DECL_HEAD = re.compile(r"(?:const|let|var)\s+(?:[\w$]+|\{[^{}]*\}|\[[^\[\]]*\])\s*(?::[^=;]*)?=\s*(?:await\s+)?$")


class FileInfo:
    def __init__(self, path, rel, src, alias):
        self.path = path
        self.rel = rel
        self.alias = alias  # the alias of the code root the file is under: a source is `<alias>:<rel> "<quote>"`
        self.src = src
        self.masked = mask(src)
        self.lines = Lines(src)
        self.tops = top_levels(self.masked)
        self.imports = {}  # local name -> (path or None, imported name)
        self.reexports = []  # (path, {exported: imported} or None for *)

    def top_at(self, offset):
        for t in self.tops:
            if t[1] <= offset < t[2]:
                return t
        return None

    def top_named(self, name):
        for t in self.tops:
            if t[0] == name:
                return t
        return None

    def source(self, offset, needle=None):
        line = self.lines.line_of(offset)
        return line, quote_of(self.lines.text(line), needle)


class Frontend:
    def __init__(self, cfg, automation_ids, tables=()):
        self.cfg = cfg
        fe = cfg["frontend"]
        # Every code root, each with its own alias (#224): [(root, alias)]. A file a config key names
        # (view_facts, a kinds list) is found under any of them by file().
        self.roots = cfg["frontend_roots"]
        self.exclude = re.compile(fe.get("exclude") or r"\.(test|spec|stories)\.|/__tests__/|\.d\.ts$")
        self.id_re = re.compile(r"['\"`](%s)['\"`]" % fe.get("automation_id_pattern", "[0-9a-f]{24}"))
        self.known = set(automation_ids)
        self.writers = None  # ids of automations that write; set by the reader
        self.dispatch_keys = cfg.get("dispatch_inputs", ["action", "op", "operation", "mode"])
        self.pages_dirs = [os.path.normpath(os.path.join(r, fe["pages_dir"])) for r, _ in self.roots] if fe.get("pages_dir") else []
        self.max_registry = fe.get("max_ids_in_one_call", 3)
        self.max_prop_usages = fe.get("max_prop_usages", 2)
        self.max_calls = fe.get("max_calls_per_function", 6)
        # files whose automation ids are not calls (a cache refresh list, ...)
        self.not_calls = re.compile(fe["not_calls"]) if fe.get("not_calls") else None
        self.max_prop_hops = fe.get("max_prop_hops", 1)
        # Calls that run on mount: effect hooks, and query hooks by name.
        self.effect_calls = set(fe.get("effect_calls", ["useEffect", "useLayoutEffect"]))
        self.load_calls = re.compile(fe.get("load_calls", r"^use\w*Query$")) if fe.get("load_calls", r"^use\w*Query$") else None
        self.dropped = set()
        # members that run a query or a write again when handed on (query.refetch)
        self.rerun_members = set(fe.get("rerun_members", ["refetch", "mutate", "mutateAsync"]))
        self.transparent = set(fe.get("wrapper_calls", ["useCallback", "useMemo", "useEffectEvent", "useEvent", "memo", "forwardRef"]))
        # import aliases (@/x) per code root: each root reads its own tsconfig, so '@/' under one
        # root never names a file under another
        self.aliases = {root: self._aliases(root, fe.get("aliases")) for root, _ in self.roots}
        self.files = {}
        self._load()
        # Objects written to a named type, `const remote: ReportRemote = {`.
        # A call through a value of that type (remote!.createReport()) is
        # followed into each of them.
        self.typed = {}
        for fi in self.files.values():
            for m in re.finditer(r"(?:const|let|var)\s+[\w$]+\s*:\s*([A-Z][\w$]*)\s*=\s*\{", fi.masked):
                self.typed.setdefault(m.group(1), []).append((fi, m.end() - 1))
        self.memo = {}
        self.usage_cache = {}
        self.blocks = {}
        self.stack = set()
        self.cut = False
        self.short_memo = {}  # partial answers, kept while one control is read
        self.unknown_ids = {}
        self.pending_facts = None  # literals a call hands to the function it enters
        # Values known inside a stretch of code: (path, start, end, {name: value}).
        # A literal handed to a function holds in all of it, closures too.
        self.scopes = []
        # Values a view can rely on that the code picks from row data the reader
        # cannot follow (config frontend.view_facts): the dynamic list view never
        # shows a static list, because its parent sends static rows elsewhere.
        self.fixed_scopes = []
        for vf in fe.get("view_facts") or []:
            vfi = self.file(vf["file"])
            top = vfi.top_named(vf["component"]) if vfi else None
            if top and vf.get("facts"):
                self.fixed_scopes.append((vfi.path, top[1], top[2], dict(vf["facts"])))
        # Records the frontend writes itself: {key: write}, and per file the calls that do it
        self.record_writes, self.record_sites = self._read_record_writes(set(tables))

    def file(self, rel):
        """The file at rel under the first code root that holds one, or None."""
        for root, _ in self.roots:
            fi = self.files.get(os.path.normpath(os.path.join(root, rel or "")))
            if fi:
                return fi
        return None

    def known_for(self, fi, a, b):
        """The values known in all of [a, b): those of every scope around it."""
        out = {}
        for path, s, e, facts in self.fixed_scopes + self.scopes:
            if path == fi.path and s <= a and b <= e:
                out.update(facts)
        return out

    # ------------------------------------------------------------ loading

    def _aliases(self, root, given):
        if given:
            return {k: os.path.normpath(os.path.join(root, v)) for k, v in given.items()}
        out = {}
        for d in (os.path.dirname(root), root):
            for name in ("tsconfig.json", "tsconfig.app.json", "jsconfig.json"):
                p = os.path.join(d, name)
                if not os.path.exists(p):
                    continue
                try:
                    text = re.sub(r"(?m)^\s*//.*$", "", open(p).read())
                    text = re.sub(r",(\s*[}\]])", r"\1", text)
                    co = json.loads(text).get("compilerOptions") or {}
                except Exception:
                    continue
                base = os.path.join(d, co.get("baseUrl") or ".")
                for pat, targets in (co.get("paths") or {}).items():
                    if pat.endswith("/*") and targets and targets[0].endswith("/*"):
                        out[pat[:-1]] = os.path.normpath(os.path.join(base, targets[0][:-1]))
        return out

    def _load(self):
        for root, alias in self.roots:
            for d, subdirs, names in os.walk(root):
                subdirs[:] = sorted(s for s in subdirs if s not in ("node_modules", ".git", "dist", "build"))
                for n in sorted(names):
                    if not n.endswith(EXTS):
                        continue
                    p = os.path.join(d, n)
                    rel = os.path.relpath(p, root)
                    if p in self.files or self.exclude.search("/" + rel):
                        continue   # a root inside an earlier root: the file keeps the earlier alias
                    with open(p, encoding="utf-8", errors="ignore") as fh:
                        self.files[p] = FileInfo(p, rel, fh.read(), alias)
        for fi in self.files.values():
            self._read_imports(fi)

    def _resolve_spec(self, spec, from_path):
        base = None
        if spec.startswith("."):
            base = os.path.normpath(os.path.join(os.path.dirname(from_path), spec))
        else:
            root = max((r for r, _ in self.roots if from_path.startswith(r + os.sep)), key=len, default=self.roots[0][0])
            for prefix, target in self.aliases[root].items():
                if spec.startswith(prefix):
                    base = os.path.normpath(os.path.join(target, spec[len(prefix):]))
                    break
        if base is None:
            return None
        for cand in [base + e for e in ("",) + EXTS] + [os.path.join(base, "index" + e) for e in EXTS]:
            if cand in self.files:
                return cand
        return None

    def _read_imports(self, fi):
        src = fi.src
        for m in re.finditer(r"\bimport\s+(?:type\s+)?([^'\";]*?)\s*from\s*['\"]([^'\"]+)['\"]", src):
            target = self._resolve_spec(m.group(2), fi.path)
            clause = m.group(1).strip()
            named = re.search(r"\{([^}]*)\}", clause)
            if named:
                for part in named.group(1).split(","):
                    part = re.sub(r"^\s*type\s+", "", part.strip())
                    if not part:
                        continue
                    mm = re.match(r"(%s)(?:\s+as\s+(%s))?$" % (ID, ID), part)
                    if mm:
                        fi.imports[mm.group(2) or mm.group(1)] = (target, mm.group(1))
            rest = re.sub(r"\{[^}]*\}", "", clause).strip().strip(",").strip()
            ns = re.search(r"\*\s+as\s+(%s)" % ID, rest)
            if ns:
                fi.imports[ns.group(1)] = (target, "*")
            dm = re.match(r"(%s)\b" % ID, rest)
            if dm and not rest.startswith("*"):
                fi.imports[dm.group(1)] = (target, "default")
        for m in re.finditer(r"\bexport\s+(?:type\s+)?(\*|\{[^}]*\})\s*from\s*['\"]([^'\"]+)['\"]", src):
            target = self._resolve_spec(m.group(2), fi.path)
            if not target:
                continue
            if m.group(1) == "*":
                fi.reexports.append((target, None))
            else:
                names = {}
                for part in m.group(1)[1:-1].split(","):
                    mm = re.match(r"\s*(?:type\s+)?(%s)(?:\s+as\s+(%s))?\s*$" % (ID, ID), part)
                    if mm:
                        names[mm.group(2) or mm.group(1)] = mm.group(1)
                fi.reexports.append((target, names))

    def find_symbol(self, path, name, depth=0):
        """(FileInfo, top) where name is declared at top level, following re-exports."""
        fi = self.files.get(path)
        if not fi or depth > 5:
            return None
        if name == "default":
            m = re.search(r"\bexport\s+default\s+(?:async\s+)?(?:function\s*\*?\s*|class\s+)?(%s)" % ID, fi.masked)
            if not m:
                return None
            name = m.group(1)
        t = fi.top_named(name)
        if t:
            return fi, t
        for target, names in fi.reexports:
            if names is None:
                got = self.find_symbol(target, name, depth + 1)
                if got:
                    return got
            elif name in names:
                return self.find_symbol(target, names[name], depth + 1)
        return None

    # ------------------------------------------------------ record writes

    def resolve(self, fi, name):
        """(FileInfo, top) where a name used in fi is declared at top level, or None."""
        t = fi.top_named(name)
        if t:
            return fi, t
        imp = fi.imports.get(name)
        if imp and imp[0] and imp[1] != "*":
            return self.find_symbol(imp[0], imp[1])
        return None

    def table_of(self, fi, a, b, tables):
        """The table an argument names: 'tb_comment', a constant holding it, or ENTITY.comment."""
        text = fi.masked[a:b].strip()
        lit = re.fullmatch(r"(['\"`])[^'\"`]*\1", text)
        if lit:
            value = fi.src[a:b].strip()[1:-1]
            return value if value in tables else None
        m = re.fullmatch(r"(%s)(?:\s*\.\s*(%s))?" % (ID, ID), text)
        if not m:
            return None
        got = self.resolve(fi, m.group(1))
        if not got:
            return None
        tfi, (_n, ta, tb) = got
        body = tfi.src[ta:tb]
        if m.group(2):
            v = re.search(r"(?<![\w$])['\"]?%s['\"]?\s*:\s*['\"]([^'\"]+)['\"]" % re.escape(m.group(2)), body)
        else:
            v = re.match(r"\s*(?:export\s+)?const\s+[\w$]+\s*(?::[^=]+)?=\s*['\"]([^'\"]+)['\"]", body)
        return v.group(1) if v and v.group(1) in tables else None

    def _read_record_writes(self, tables):
        """Records the frontend writes with no automation. A storage binding is a top-level
        value whose resourceName is a storage write (storage_by_unifyapps_create_record).
        A write function reaches one, itself or through another write function. A record
        write is a call of a write function handed a table: useCreateRecord(ENTITY.comment).
        When the function hands back an object (useRecords: { rows, refetch, create }), the
        write is a use of a part that writes (tasks.create), not the call (write_parts).
        Returns ({key: write}, {path: [(start, end, key)]}); the key is a hit like an
        automation id, `record:<op>:<table>:<file>:<function around the call>`."""
        ops = {}  # (path, top name) -> set of storage ops it reaches
        for fi in self.files.values():
            for name, a, b in fi.tops:
                for m in re.finditer(r"resourceName['\"]?\s*:\s*['\"]storage_by_unifyapps_(\w+)['\"]", fi.src[a:b]):
                    if re.match(r"(create|update|delete|bulk_|upsert)", m.group(1)):
                        ops.setdefault((fi.path, name), set()).add(m.group(1))
        if not ops:
            return {}, {}
        for _round in range(6):
            grew = False
            for fi in self.files.values():
                for name, a, b in fi.tops:
                    mine = ops.setdefault((fi.path, name), set())
                    before = len(mine)
                    for m in re.finditer(OWN_NAME + r"(%s)(?![\w$])" % ID, fi.masked[a:b]):
                        if m.group(1) == name:
                            continue
                        got = self.resolve(fi, m.group(1))
                        if got and (got[0].path, got[1][0]) != (fi.path, name):
                            mine |= ops.get((got[0].path, got[1][0]), set())
                    grew = grew or len(mine) > before
            if not grew:
                break
        writes, sites, parts = {}, {}, {}
        for fi in sorted(self.files.values(), key=lambda f: f.rel):
            for m in re.finditer(OWN_NAME + r"(%s)\s*(?:<[^()]*?>)?\s*\(" % ID, fi.masked):
                got = self.resolve(fi, m.group(1))
                reach = ops.get((got[0].path, got[1][0])) if got else None
                if not reach:
                    continue
                open_p = m.end() - 1
                close = close_of(fi.masked, open_p)
                if close < 0:
                    continue
                table = None
                for x, y in self.split_args(open_p + 1, close, fi.masked):
                    table = self.table_of(fi, x, y, tables)
                    if table:
                        break
                if not table:
                    continue  # the table is handed in from further out: that call is the write
                fn = (got[0].path, got[1][0])
                if fn not in parts:
                    parts[fn] = self.write_parts(got[0], got[1], ops)
                if parts[fn] is None:
                    found = [(m.start(), close + 1, reach)]
                else:
                    # the call hands back an object: only a use of a part that writes is a write
                    found = self.write_part_uses(fi, m.start(), close, parts[fn])
                top = fi.top_at(m.start())
                where = top[0] if top else ""
                for s0, e0, site_ops in found:
                    line = fi.lines.line_of(s0)
                    quote = quote_of(fi.lines.text(line), fi.src[s0:min(e0, s0 + 60)].split("\n")[0])
                    for op in sorted(site_ops):
                        key = f"record:{op}:{table}:{fi.rel}:{where}"
                        if key not in writes:
                            writes[key] = {"op": op, "table": table, "function": where, "file": fi.rel,
                                           "source": f'{fi.alias}:{fi.rel} "{quote}"'}
                        sites.setdefault(fi.path, []).append((s0, e0, key))
        return writes, sites

    def write_parts(self, fi, top, ops):
        """{part: storage ops} when a write function hands back an object, as
        useRecords does with return { rows, refetch, create }: only the parts that reach a
        storage write. None when what it hands back is the write itself (useCreateRecord)."""
        name, a, b = top
        mk = fi.masked
        ob = None
        for m in re.finditer(r"\breturn\s*\(?\s*\{|=>\s*\(\s*\{", mk[a:b]):
            pos = a + m.end() - 1
            depth = mk[a:pos].count("{") - mk[a:pos].count("}")
            if depth == (0 if m.group(0).startswith("=>") else 1):
                ob = pos  # the function's own return, not one of an inner function
        if ob is None:
            return None
        close = close_of(mk, ob)
        if close < 0:
            return None
        out = {}
        for x, y in self.split_args(ob + 1, close, mk):
            text = mk[x:y]
            m = re.match(r"\s*(%s)\s*(:|\(|$)" % ID, text)
            if not m:
                continue  # a spread: its parts are not known here
            if m.group(2):
                s0, e0 = x + m.end(), y  # create: (p) => ..., or create(p) { ... }
            else:
                local = self.local_decl(fi, top, m.group(1), x + m.start(1))
                if local:
                    s0, e0 = local[2], local[3]
                else:
                    s0, e0 = x + m.start(1), x + m.end(1)  # a top-level name
            reach = set()
            for r in re.finditer(r"resourceName['\"]?\s*:\s*['\"]storage_by_unifyapps_(\w+)['\"]", fi.src[s0:e0]):
                reach |= ops.get((fi.path, name), set()) & {r.group(1)}
            for n in re.finditer(OWN_NAME + r"(%s)(?![\w$])" % ID, mk[s0:e0]):
                got = self.resolve(fi, n.group(1))
                if got and (got[0].path, got[1][0]) != (fi.path, name):
                    reach |= ops.get((got[0].path, got[1][0]), set())
            if reach:
                out[m.group(1)] = reach
        return out or None

    def write_part_uses(self, fi, start, close, parts):
        """[(start, end, ops)]: each use of a part that writes, of the object the call at
        [start, close] hands back. tasks.create(...) after const tasks = useRecords(...),
        create(...) after const { create } = useRecords(...), or useRecords(...).create(...).
        Uses are looked for in the function around the call."""
        mk = fi.masked
        top = fi.top_at(start)
        if not top:
            return []
        m = re.match(r"\s*[!?]?\.\s*(%s)" % ID, mk[close + 1:close + 80])
        if m:
            return [(start, close + 1 + m.end(), parts[m.group(1)])] if m.group(1) in parts else []
        head = re.search(r"(?:const|let|var)\s+(?:(%s)|\{([^{}]*)\})\s*(?::[^=;]*)?=\s*(?:await\s+)?$" % (ID,),
                         mk[max(top[1], start - 300):start])
        if not head:
            return []  # handed on or returned: not followed (a limit in the README)
        out = []
        if head.group(1):
            for u in re.finditer(OWN_NAME + r"%s\s*[!?]?\.\s*(%s)(?![\w$])" % (re.escape(head.group(1)), ID),
                                 mk[close:top[2]]):
                if u.group(1) in parts:
                    out.append((close + u.start(), close + u.end(), parts[u.group(1)]))
            return out
        for part in head.group(2).split(","):
            p = re.match(r"\s*(%s)\s*(?::\s*(%s))?\s*$" % (ID, ID), part)
            if not p or p.group(1) not in parts:
                continue
            for u in re.finditer(OWN_NAME + r"%s(?![\w$])" % re.escape(p.group(2) or p.group(1)), mk[close:top[2]]):
                out.append((close + u.start(), close + u.end(), parts[p.group(1)]))
        return out

    # ---------------------------------------------------------- following

    def ids_in(self, fi, a, b):
        out = set()
        if self.not_calls and self.not_calls.search(fi.rel):
            return out
        for s0, e0, key in self.record_sites.get(fi.path, ()):
            if a <= s0 and e0 <= b:
                out.add(key)
        for m in self.id_re.finditer(fi.src, a, b):
            if fi.masked[m.start()] not in "'\"`":
                continue  # inside a comment, not code
            aid = m.group(1)
            if aid in self.known:
                out.add(aid)
            else:
                # an id with no saved automation still marks a call, so the
                # request helper it is handed to is not followed
                self.note_unknown(fi, m.start(), aid)
                out.add("unknown:" + aid)
        return out

    def note_unknown(self, fi, offset, aid):
        """An automation id the frontend holds but the backend has no file for."""
        if aid in self.unknown_ids:
            return
        line = fi.lines.line_of(offset)
        top = fi.top_at(offset)
        name = top[0] if top else ""
        if top:
            keys = re.findall(r"^\s*([A-Za-z_$][\w$]*)\s*:\s*[\[{(]?\s*$|^\s*([A-Za-z_$][\w$]*)\s*:\s*\{",
                              fi.masked[top[1]:offset], re.M)
            if keys:
                k = keys[-1][0] or keys[-1][1]
                if k != name:
                    name = f"{name}.{k}"
        self.unknown_ids[aid] = {
            "automation_id": aid, "binding": name,
            "source": f'{fi.alias}:{fi.rel} "{quote_of(fi.lines.text(line), aid)}"',
        }

    def find_unknown_ids(self):
        """Ids on a line that names an automation, in files not reached by any control."""
        for fi in sorted(self.files.values(), key=lambda f: f.rel):
            if self.not_calls and self.not_calls.search(fi.rel):
                continue
            for m in self.id_re.finditer(fi.src):
                if m.group(1) in self.known or fi.masked[m.start()] not in "'\"`":
                    continue
                line = fi.lines.text(fi.lines.line_of(m.start()))
                if re.search(r"automation", line, re.I):
                    self.note_unknown(fi, m.start(), m.group(1))

    def dispatch_in(self, fi, a, b, dead=()):
        """The job a piece of code asks for. `action: 'rename'` is sure.
        A job-like string handed to a call, call('create_type', ...), is a
        guess (written with a leading ~): it counts only if the automation
        really has that job. Code in `dead` never runs and names no job."""
        keys = "|".join(map(re.escape, self.dispatch_keys))
        text = fi.src[a:b]
        masked = fi.masked[a:b]
        for s0, e0 in dead:
            s0, e0 = max(s0, a) - a, min(e0, b) - a
            if s0 < e0:
                text = text[:s0] + " " * (e0 - s0) + text[e0:]
                masked = masked[:s0] + " " * (e0 - s0) + masked[e0:]
        # (a literal followed by | is a type, action: 'a' | 'b', not a value)
        vals = {m.group(1) for m in re.finditer(r"(?<![\w$])(?:%s)\s*\??:\s*['\"]([A-Za-z][\w-]*)['\"](?!\s*\|)" % keys, text)}
        # A flag picks one of two sure jobs: action: isNew ? 'create' : 'update',
        # or const action = isNew ? 'create' : 'update' sent as { action }.
        pick = r"[^,;{}()?:\n]+\?\s*['\"]([A-Za-z][\w-]*)['\"]\s*:\s*['\"]([A-Za-z][\w-]*)['\"]"
        for m in re.finditer(r"(?<![\w$])(?:%s)\s*\??:\s*%s" % (keys, pick), text):
            vals |= {m.group(1), m.group(2)}
        for m in re.finditer(r"(?:const|let)\s+(%s)\s*(?::[^=]+)?=\s*%s" % (keys, pick), text):
            if re.search(r"[{,]\s*%s\s*[,}]" % m.group(1), masked):
                vals |= {m.group(2), m.group(3)}
        if 1 <= len(vals) <= 3:
            return "|".join(sorted(vals))
        if vals:
            return None
        weak = {m.group(1) for m in re.finditer(r"[\w$]\s*\(\s*['\"]([a-z][a-z0-9]*(?:_[a-z0-9]+)*)['\"]\s*[,)]", text)
                if not re.search(r"\d{3}", m.group(1))}  # not an id like e_6ac39a8f...
        if 1 <= len(weak) <= 3:
            return "~" + "|".join(sorted(weak))
        # the job is sent, but from a variable: { action } or { action: kind }
        if re.search(r"(?<![\w$.])(?:%s)\s*(?:[,}]|:\s*[A-Za-z_$])" % keys, masked):
            return "?"
        return None

    def builder_job(self, fi, a, b, ctx):
        """The sure job named by a payload helper handed in as an argument:
        write.run(listWrite({ isNew, ... })) where listWrite returns
        { action: args.isNew ? "create" : "update", ... }. The helper holds no
        automation id; it only builds what the call sends."""
        for pa, pb in self.split_args(a, b, fi.masked):
            m = re.match(r"\s*(?:await\s+)?(%s)\s*(?:<[^()]*?>)?\s*\(" % ID, fi.masked[pa:pb])
            if not m or m.group(1) in SKIP_NAMES:
                continue
            name, at = m.group(1), pa + m.start(1)
            local = self.local_decl(fi, ctx, name, at) if ctx and ctx[1] <= at < ctx[2] else None
            if local and not local[4]:
                bfi, s, e = fi, local[2], local[3]
            else:
                got = (fi, fi.top_named(name)) if fi.top_named(name) else None
                if not got and name in fi.imports and fi.imports[name][0]:
                    got = self.find_symbol(fi.imports[name][0], fi.imports[name][1])
                if not got or self.is_component(got[0], got[1]):
                    continue
                bfi, s, e = got[0], got[1][1], got[1][2]
            if self.ids_in(bfi, s, e):
                continue
            job = self.dispatch_in(bfi, s, e)
            if job and not job.startswith(("~", "?")):
                return job
        return None

    def is_component(self, fi, top):
        name, a, b = top
        return name[:1].isupper() and fi.path.endswith(("x",)) and re.search(r"return\s*\(?\s*<|=>\s*\(?\s*<", fi.masked[a:b]) is not None

    def follow_range(self, fi, a, b, ctx, depth=0):
        """Every (automation id, job) reached from the code in [a, b)."""
        # Literals the caller handed in, f(id, { kind: "move" }): only the
        # function entered right now reads them (see call_facts).
        facts, self.pending_facts = self.pending_facts, None
        facts = self.facts_for(fi, a, b, facts) if facts else None
        # Values known here: handed in now, or known around this code
        known = self.known_for(fi, a, b)
        if facts:
            known.update(dict(facts))
        if known:
            known.update(self.test_facts(fi, a, b, known))
        # The prop hops already used are part of the key: the same code
        # reached one hop deeper may follow fewer props.
        key = (fi.path, a, b, self.hops(), tuple(sorted(known.items(), key=lambda kv: kv[0])) or None)
        if key in self.memo:
            return self.memo[key]
        if key in self.short_memo:
            self.cut = True
            return self.short_memo[key]
        if key in self.stack or depth > 14:
            self.cut = True  # a partial answer: kept only for this control
            return set()
        cut_before, self.cut = self.cut, False
        self.stack.add(key)
        scope = (fi.path, a, b, dict(facts)) if facts else None
        if scope:
            self.scopes.append(scope)  # closures declared in here see them too
        hits = set()
        ids = self.ids_in(fi, a, b)
        if len(ids) <= self.max_registry:
            hits |= {(i, None) for i in ids}
        text = fi.masked[a:b]
        skip_until = -1  # the arguments of a call already followed as a whole
        dead = self.dead_ranges(fi, ctx, a, b)
        if known:
            dead += self.fact_dead_ranges(fi, a, b, known)
        dead += self.kept_sets(fi, a, b)
        for m in re.finditer(OWN_NAME + r"(%s)((?:\s*[!?]?\.\s*%s)*)" % (ID, ID), text):
            name = m.group(1)
            if name in SKIP_NAMES:
                continue
            at = a + m.start()
            if at < skip_until or any(s0 <= at < e0 for s0, e0 in dead):
                continue
            end = a + m.end()
            before = fi.masked[max(0, at - 2):at]
            if before.endswith("<") or before.endswith("</"):
                continue
            after = fi.masked[end:end + 3]
            if re.match(r"\s*:(?!:)", after):
                prev = fi.masked[:at].rstrip()[-1:]
                if prev in "{,":
                    continue
            if re.match(r"\s*=(?![=>])", after) or re.search(r"(?:const|let|var|function)\s+$", fi.masked[max(0, at - 12):at]):
                continue
            # `const x = useThing(...)`: a hook is followed only when x is
            # used, so a value read for display (const scope = useScope())
            # is not a call.
            if name.startswith("use") and DECL_HEAD.search(fi.masked[max(a, at - 300):at]):
                continue
            members = [x for x in re.split(r"\s*[!?]?\.\s*", m.group(2).strip()) if x]
            if not members and re.match(r"\s*\[", fi.masked[end:end + 3]):
                # WRITERS[action]: a map from a job word to a binding. Each
                # entry is tagged with its key; a sure job word met further
                # out keeps only its own entry.
                mapped = self.follow_map(fi, name, at, ctx, depth + 1)
                if mapped:
                    hits |= mapped
                    continue
            open_p = call_paren(fi.masked, end)
            called = open_p >= 0
            # A value that is only compared (TREE.automationId !== '') or
            # tested with typeof is read, never run.
            if not called and (re.match(r"\s*[!=]==?", fi.masked[end:end + 4])
                               or re.search(r"(?:[!=]==?|\btypeof)\s*$", fi.masked[max(a, at - 12):at])):
                continue
            close = -1
            if called:
                close = close_of(fi.masked, open_p)
                # a map of functions handed to a function that, for the values
                # handed in with it, calls only some of them: runners[kind]
                narrowed = self.map_args_used(fi, name, members, open_p, close, ctx, known) if close > 0 else None
                if narrowed:
                    arg_hits = self.follow_args_narrowed(fi, open_p + 1, close, ctx, depth + 1, narrowed)
                else:
                    arg_hits = self.follow_args(fi, open_p + 1, close, ctx, depth + 1, dead) if close > 0 else set()
                if arg_hits:
                    skip_until = close
                    if self.hands_code(fi, open_p + 1, close, ctx, depth + 1):
                        # the call is handed the binding: the callee is plumbing,
                        # but a job it names, run({ action: "create" }), is the job
                        hits |= self.with_callee_job(fi, name, members, at, arg_hits)
                        # A hook handed callbacks (useResolver({ refetch })) still does
                        # its own work; only an id handed over makes it plumbing.
                        if not (name.startswith("use") and not members and not self.ids_in(fi, open_p + 1, close)):
                            continue
                    hits |= arg_hits
                    # only data was handed in (detail.person.version): the callee still runs
            # A name handed to a call as a whole argument, act(sf.syncNow),
            # is a function passed on: follow it as if it were called.
            passed = re.search(r"[(,]\s*$", fi.masked[max(a, at - 40):at]) and re.match(r"\s*[,)]", fi.masked[end:end + 40])
            # Also a member set in a map of functions, const runners = { dynamic: write.run }
            if not passed and members and re.search(r"[{,]\s*[\w$]+\s*:\s*$", fi.masked[max(a, at - 60):at]) \
                    and re.match(r"\s*[,}]", fi.masked[end:end + 40]):
                ob = self.open_brace(fi, at)
                passed = ob > 0 and re.search(r"(?:const|let|var)\s+[\w$]+\s*(?::[^=]+)?=\s*$", fi.masked[max(0, ob - 80):ob])
            # Or a name handed over inside an object argument: f({ id, runners }),
            # f({ run: write.run })
            keyed = re.search(r"[{,]\s*([\w$]+)\s*:\s*$", fi.masked[max(a, at - 60):at]) if members else None
            if not passed and (not members or (keyed and self.looks_like_function_key(keyed.group(1), members[-1]))) \
                    and (keyed or re.search(r"[{,]\s*$", fi.masked[max(a, at - 40):at])) \
                    and re.match(r"\s*[,}]", fi.masked[end:end + 40]):
                ob = self.open_brace(fi, at)
                passed = ob > 0 and re.search(r"[(,]\s*$", fi.masked[max(0, ob - 40):ob]) is not None
            if called and close > 0:
                self.pending_facts = self.call_facts(fi, open_p + 1, close, known)
            got = self.follow_name(fi, name, members, at, ctx, depth + 1, True if called else ("passed" if passed else False))
            self.pending_facts = None
            if called and got and close > 0:
                # the job is named by a helper that builds what is sent
                job = self.builder_job(fi, open_p + 1, close, ctx)
                if job:
                    got = {(i, job if (not d or d == "?" or d.startswith("~")) else d) for i, d in got}
            hits |= got
        single = self.dispatch_in(fi, a, b, dead)
        if single:
            # an inner sure job stays; an inner guess gives way to a sure one here
            def fill(d):
                if d and d.startswith("#"):
                    return d  # a map entry: sorted out below
                if not d or (d == "?" and single != "?"):
                    return single
                if d.startswith("~") and not single.startswith(("~", "?")):
                    return single
                return d
            hits = {(i, fill(d)) for i, d in hits}
            sure = None if single.startswith(("~", "?")) else set(single.split("|"))
            # A job word handed on by position, onAct("pause", run), also
            # names a map entry when the map has an entry of that name.
            want = sure or (set(single[1:].split("|")) if single.startswith("~") else None)
            if want and any(d and d.startswith("#") for _i, d in hits):
                keep = {(i, d) for i, d in hits if not (d and d.startswith("#")) or map_key(d) in want}
                if any(d and d.startswith("#") for _i, d in keep):
                    hits = {(i, untag(d)) for i, d in keep}
        # only automations that write count: reads on the way are not plumbing
        if depth > 0 and len({i for i, _d in hits if self.writers is None or i in self.writers}) > self.max_calls:
            # Code that reaches this many automations is shared plumbing (a
            # request helper, a cache list), not the work of one control.
            self.dropped.add((fi.rel, fi.lines.line_of(a)))
            hits = set()
        if scope:
            self.scopes.remove(scope)
        self.stack.discard(key)
        if not self.cut:
            self.memo[key] = hits
        else:
            self.short_memo[key] = hits
        self.cut = self.cut or cut_before
        return hits

    def is_value_of_call(self, fi, a, b):
        """True when [a, b) is `f(...)` for a non-wrapper f: a value made by a call."""
        rhs = fi.masked[a:b].strip()
        if re.match(r"async\s*(?:\(|[\w$]+\s*=>|function\b)", rhs):
            return False  # an async function, not a call of `async`
        m = re.match(r"(?:await\s+)?(%s)(?:\s*\.\s*%s)*\s*(?:<[^()]*?>)?\s*\(" % (ID, ID), rhs)
        return bool(m) and m.group(1) not in self.transparent

    VERBS = re.compile(r"^(run|save|create|update|delete|remove|add|submit|execute|send|apply|commit|write|refresh|reload|"
                       r"archive|unarchive|clone|duplicate|rename|move|approve|unapprove|sync\w*|mutate\w*|refetch|"
                       r"(on|handle)[A-Z]\w*)$")

    def looks_like_function_key(self, key, member):
        """{ run: write.run } hands a function on; { version: row.version } is data."""
        return key == member or bool(self.VERBS.match(key)) or bool(self.VERBS.match(member))

    def hands_code(self, fi, a, b, ctx, depth):
        """True when an argument in [a, b) that reaches an automation hands
        over code: an automation id, a function, a bare name, or one member
        (sf.syncNow). False when each such argument only reads data off a
        value (detail.person?.version): then the callee is followed too."""
        k, d, start, parts = a, 0, a, []
        mk = fi.masked
        while k <= b:
            c = mk[k] if k < b else ","
            if c in "{[(":
                d += 1
            elif c in "}])":
                d -= 1
            elif c == "," and d == 0:
                parts.append((start, k))
                start = k + 1
            k += 1
        for pa, pb in parts:
            text = mk[pa:pb].strip()
            if not text:
                continue
            if self.ids_in(fi, pa, pb):
                return True
            chain = re.fullmatch(r"(%s)((?:\s*[!?]?\.\s*%s)*)" % (ID, ID), text)
            if chain:
                members = [x for x in re.split(r"\s*[!?]?\.\s*", chain.group(2).strip()) if x]
                data = len(members) >= 2 or "?." in chain.group(2) or (members and self.is_data_param(fi, None, text))
                if not members and not self.binding_is_code(fi, ctx, chain.group(1), pa + mk[pa:pb].index(chain.group(1))):
                    data = True  # plan = useMemo(...): a value handed in
                if data:
                    continue
            if not self.follow_range(fi, pa, pb, ctx, depth):
                continue
            if chain or "=>" in text or re.search(r"\bfunction\b", text):
                return True
            if text.startswith("{"):
                # an object hands code only through a shorthand binding: { id, runners }
                for sm in re.finditer(r"[{,]\s*([A-Za-z_$][\w$]*)\s*(?=[,}])", mk[pa:pb]):
                    s0 = pa + sm.start(1)
                    if self.binding_is_code(fi, ctx, sm.group(1), s0) and \
                            self.follow_name(fi, sm.group(1), [], s0, ctx, depth, "passed"):
                        return True
                # ... or a function read off a value: { run: write.run }
                for sm in re.finditer(r"[{,]\s*([\w$]+)\s*:\s*([A-Za-z_$][\w$]*\s*\.\s*[A-Za-z_$][\w$]*)\s*(?=[,}])", mk[pa:pb]):
                    s0 = pa + sm.start(2)
                    base, _dot, mem = sm.group(2).partition(".")
                    if self.looks_like_function_key(sm.group(1), mem.strip()) and \
                            self.follow_name(fi, base.strip(), [mem.strip()], s0, ctx, depth, "passed"):
                        return True
        return False

    def follow_prop_type(self, fi, top, prop, rest, depth):
        """A member read off a prop typed as what a hook returns
        (s: PageSession, type PageSession = ReturnType<typeof usePageSession>):
        follow that member in the hook. Used when the parents are too many."""
        head = fi.masked[top[1]:min(top[2], top[1] + 4000)]
        m = re.search(r"(?<![\w$.])%s\??\s*:\s*([A-Z][\w$]*)\b" % re.escape(prop), head)
        if not m:
            return set()
        tname = m.group(1)
        got = (fi, fi.top_named(tname)) if fi.top_named(tname) else None
        if not got and tname in fi.imports and fi.imports[tname][0]:
            got = self.find_symbol(fi.imports[tname][0], fi.imports[tname][1])
        if not got:
            return set()
        tfi, ttop = got
        rm = re.search(r"ReturnType\s*<\s*typeof\s+(%s)\s*>" % ID, tfi.masked[ttop[1]:ttop[2]])
        if not rm:
            return set()
        return self.follow_name(tfi, rm.group(1), list(rest), ttop[1] + rm.start(1), None, depth + 1, True)

    def is_function_prop(self, fi, top, prop):
        """A prop that holds a function: named onX / handleX, or typed with =>."""
        if re.match(r"^(on|handle)[A-Z]", prop):
            return True
        head = fi.masked[top[1]:min(top[2], top[1] + 4000)]
        m = re.search(r"(?<![\w$.])%s\??\s*:\s*([^;\n,]+)" % re.escape(prop), head)
        return bool(m and "=>" in m.group(1))

    def dead_ranges(self, fi, ctx, a, b):
        """Code in [a, b) that never runs because it tests a constant:
        const kind = "static"; if (kind === "static") A; else B  -> B is dead."""
        mk = fi.masked
        out = []
        if not ctx or "if" not in mk[a:b]:
            return out
        for m in re.finditer(r"\bif\s*\(\s*([\w$]+)\s*(===|!==)\s*(['\"])", mk[a:b]):
            at = a + m.start()
            lit = string_at(fi.src, a + m.start(3))
            op = a + m.group(0).index("(") + m.start()
            cp = close_of(mk, op)
            if cp < 0 or not re.fullmatch(r"\(\s*[\w$]+\s*[!=]==\s*(['\"])[^'\"]*\1\s*\)", mk[op:cp + 1].replace(" ", " ")):
                continue
            local = self.local_decl(fi, ctx, m.group(1), at)
            if not local or local[4]:
                continue
            vm = re.match(r"\s*(['\"])", fi.masked[local[2]:local[3]])
            if not vm or not re.fullmatch(r"\s*(['\"])[^'\"]*\1\s*(?:as\s+[^;]+)?;?\s*", mk[local[2]:local[3]]):
                continue
            value = string_at(fi.src, local[2] + vm.start(1))
            truth = (value == lit) == (m.group(2) == "===")
            body_s = cp + 1
            while body_s < b and mk[body_s] in " \t\n":
                body_s += 1
            body_e = close_of(mk, body_s) + 1 if mk[body_s:body_s + 1] == "{" else expr_end(mk, body_s, b) + 1
            if body_e <= 0:
                continue
            if not truth:
                out.append((body_s, body_e))
                continue
            em = re.match(r"\s*else\b\s*", mk[body_e:body_e + 40])
            if em:
                es = body_e + em.end()
                ee = close_of(mk, es) + 1 if mk[es:es + 1] == "{" else expr_end(mk, es, b) + 1
                if ee > 0:
                    out.append((es, ee))
        return out

    # ------------------------------------------- literals handed to a call

    def call_facts(self, fi, a, b, known=None):
        """Literals a call hands in, by argument: f(id, "move") gives
        (1, None, "move"); f(id, { kind: "move" }) gives (1, "kind", "move").
        A name or a test whose value is known counts too: f(kind) with kind
        known, f({ kind: row.type === "Static" ? "static" : "dynamic" })
        with row.type known."""
        out = []
        known = known or {}
        for i, (pa, pb) in enumerate(self.split_args(a, b, fi.masked)):
            text = fi.masked[pa:pb]
            lead = len(text) - len(text.lstrip())
            if text.lstrip().startswith("{"):
                ob = pa + lead
                end = close_of(fi.masked, ob)
                if end < 0:
                    continue
                for fa, fb in self.split_args(ob + 1, end, fi.masked):
                    km = re.match(r"\s*([A-Za-z_$][\w$]*)\s*(:(?!:))?", fi.masked[fa:fb])
                    if not km or km.group(1) in ("...",):
                        continue
                    if km.group(2):
                        value = self.value_of(fi, fa + km.end(), fb, known)
                    elif re.fullmatch(r"\s*[A-Za-z_$][\w$]*\s*", fi.masked[fa:fb]):
                        value = known.get(km.group(1))  # { kind } with kind known
                        value = value if isinstance(value, str) else None
                    else:
                        value = None
                    if value is not None:
                        out.append((i, km.group(1), value))
                continue
            value = self.value_of(fi, pa, pb, known)
            if value is not None:
                out.append((i, None, value))
        return tuple(out) or None

    TEST = r"([\w$]+(?:\s*\??\.\s*[\w$]+)?)\s*(===|!==|==|!=)\s*(['\"])"

    def value_of(self, fi, a, b, known):
        """The string [a, b) always is, or None: a literal, a known name, or
        a test on a known name that picks one of two literals."""
        mk = fi.masked
        text = mk[a:b]
        lead = len(text) - len(text.lstrip())
        if re.fullmatch(r"\s*(['\"])\s*\1\s*(?:as\s+[^,;]+)?", text):
            return string_at(fi.src, a + lead)
        nm = re.fullmatch(r"\s*([\w$]+(?:\s*\??\.\s*[\w$]+)?)\s*", text)
        if nm:
            v = known.get(re.sub(r"[\s?]", "", nm.group(1)))
            return v if isinstance(v, str) else None
        tm = re.fullmatch(r"\s*" + self.TEST + r"\s*\3\s*\?\s*(['\"])\s*\4\s*:\s*(['\"])\s*\5\s*", text)
        if tm:
            v = known.get(re.sub(r"[\s?]", "", tm.group(1)))
            if not isinstance(v, str):
                return None
            same = v == string_at(fi.src, a + tm.start(3))
            truth = same == (tm.group(2) in ("===", "=="))
            return string_at(fi.src, a + (tm.start(4) if truth else tm.start(5)))
        return None

    def test_facts(self, fi, a, b, known):
        """Yes-or-no values a local name holds because it tests a known one:
        const isStatic = list.type === "Static", with list.type known."""
        out = {}
        mk = fi.masked
        for m in re.finditer(r"(?:const|let)\s+([\w$]+)\s*=\s*" + self.TEST, mk[a:b]):
            expr = re.sub(r"[\s?]", "", m.group(2))
            v = known.get(expr)
            q = a + m.start(4)
            qe = mk.find(mk[q], q + 1)
            if not isinstance(v, str) or qe < 0 or not re.match(r"\s*[;\n]", mk[qe + 1:qe + 3]):
                continue
            out[m.group(1)] = (v == string_at(fi.src, q)) == (m.group(3) in ("===", "=="))
        return out

    def callee_of(self, fi, name):
        """(file, top) of the plain function `name` names here, or None."""
        got = None
        if fi.top_named(name):
            got = (fi, fi.top_named(name))
        elif name in fi.imports and fi.imports[name][0]:
            got = self.find_symbol(fi.imports[name][0], fi.imports[name][1])
        if not got or self.is_component(got[0], got[1]) or self.params_at(got[0], got[1][1], got[1][2]) is None:
            return None
        return got

    def members_used(self, cfi, top, param, facts, depth=0):
        """The members of parameter `param` that function `top` calls, for the
        values `facts` it is handed: runners.static only, when kind is "static".
        A parameter handed on whole to another function counts what that one
        calls. None when it is used some other way."""
        _n, ca, cb = top
        mk = cfi.masked
        dead = self.fact_dead_ranges(cfi, ca, cb, facts) if facts else []
        po = mk.find("(", ca)
        body = close_of(mk, po) + 1 if po >= 0 else ca
        used = set()
        for m in re.finditer(OWN_NAME + r"%s(?![\w$])(\s*[!?]?\.\s*([\w$]+))?" % re.escape(param), mk[body:cb]):
            pos = body + m.start()
            if any(s <= pos < e for s, e in dead):
                continue
            if m.group(2):
                used.add(m.group(2))
                continue
            # handed on: g(a, runners) or g({ runners })
            end = body + m.end()
            if depth > 3 or not re.search(r"[(,{]\s*$", mk[max(ca, pos - 40):pos]) or not re.match(r"\s*[,)}]", mk[end:end + 20]):
                return None
            k, d = pos - 1, 0
            while k > body and not (mk[k] == "(" and d == 0):
                d += mk[k] in ")]}"
                d -= mk[k] in "([{" and d > 0
                k -= 1
            cm = re.search(r"(%s)\s*$" % ID, mk[max(ca, k - 60):k])
            got = self.callee_of(cfi, cm.group(1)) if cm else None
            cp = close_of(mk, k)
            if not got or cp < 0:
                return None
            gfi, gtop = got
            gparams = self.params_at(gfi, gtop[1], gtop[2])
            args = self.split_args(k + 1, cp, mk)
            idx = next((i for i, (pa, pb) in enumerate(args) if pa <= pos < pb), None)
            if idx is None or idx >= len(gparams):
                return None
            inner = gparams[idx] if isinstance(gparams[idx], str) else (param if param in gparams[idx] else None)
            if not inner:
                return None
            gfacts = dict(self.facts_for(gfi, gtop[1], gtop[2], self.call_facts(cfi, k + 1, cp, facts) or ()) or ())
            more = self.members_used(gfi, gtop, inner, gfacts, depth + 1)
            if more is None:
                return None
            used |= more
        return used

    def map_args_used(self, fi, name, members, open_p, close, ctx, known):
        """For f(a, kind, runners) or f({ kind, runners }) where f calls
        runners.static(..) or runners.dynamic(..) by kind: {argument index:
        [(object start, object end, members still called, field range or None)]}
        when the values handed in leave some members of a local map unused."""
        if members or not ctx:
            return None
        got = self.callee_of(fi, name)
        if not got:
            return None
        cfi, ctop = got
        params = self.params_at(cfi, ctop[1], ctop[2])
        facts = self.call_facts(fi, open_p + 1, close, known)
        mapped = dict(self.facts_for(cfi, ctop[1], ctop[2], facts) or ()) if (params and facts) else {}
        if not mapped:
            return None
        out = {}
        for i, (pa, pb) in enumerate(self.split_args(open_p + 1, close, fi.masked)):
            if i >= len(params):
                break
            text = fi.masked[pa:pb]
            # (param name, local name handed in, field range) for each candidate
            cands = []
            nm = re.fullmatch(r"\s*(%s)\s*" % ID, text)
            if nm and isinstance(params[i], str):
                cands.append((params[i], nm.group(1), pa + nm.start(1), None))
            elif text.lstrip().startswith("{") and isinstance(params[i], set):
                ob = pa + len(text) - len(text.lstrip())
                oe = close_of(fi.masked, ob)
                for fa, fb in self.split_args(ob + 1, oe, fi.masked) if oe > 0 else []:
                    fm = re.fullmatch(r"\s*(%s)\s*(?::\s*(%s)\s*)?" % (ID, ID), fi.masked[fa:fb])
                    if fm and fm.group(1) in params[i]:
                        local_name = fm.group(2) or fm.group(1)
                        cands.append((fm.group(1), local_name, fa + fi.masked[fa:fb].index(local_name, fm.end(1) if fm.group(2) else 0), (fa, fb)))
            for param, local_name, at, field in cands:
                local = self.local_decl(fi, ctx, local_name, at)
                if not local or local[4]:
                    continue
                rhs = fi.masked[local[2]:local[3]]
                ob = local[2] + len(rhs) - len(rhs.lstrip())
                end = close_of(fi.masked, ob) if fi.masked[ob:ob + 1] == "{" else -1
                if end < 0:
                    continue
                used = self.members_used(cfi, ctop, param, mapped)
                if used and used < self.own_keys(fi, ob, end):
                    out.setdefault(i, []).append((ob, end, used, field))
        return out or None

    def follow_map_members(self, fi, ob, end, used, ctx, depth):
        hits = set()
        for u in sorted(used):
            km = re.search(r"[{,]\s*%s\s*:\s*" % re.escape(u), fi.masked[ob:end])
            if not km:
                mem = self.find_member(fi, ob, end + 1, u, ctx)
                hits |= mem(depth) if mem else set()
                continue
            va = ob + km.end()
            vb = expr_end(fi.masked, va, end)
            chain = re.fullmatch(r"\s*(%s)((?:\s*[!?]?\.\s*%s)*)\s*" % (ID, ID), fi.masked[va:vb])
            if chain:
                # { static: staticWrite.run }: the callee calls it
                more = [x for x in re.split(r"\s*[!?]?\.\s*", chain.group(2).strip()) if x]
                hits |= self.follow_name(fi, chain.group(1), more, va + chain.start(1), ctx, depth, True)
            else:
                hits |= self.follow_range(fi, va, vb, ctx, depth)
        return hits

    def follow_args_narrowed(self, fi, a, b, ctx, depth, narrowed):
        """follow_args, with each narrowed map followed only into the members used."""
        hits = set()
        for i, (pa, pb) in enumerate(self.split_args(a, b, fi.masked)):
            entries = narrowed.get(i)
            if not entries:
                hits |= self.follow_range(fi, pa, pb, ctx, depth)
                continue
            fields = {e[3] for e in entries}
            if None in fields:
                ob, end, used, _f = entries[0]
                hits |= self.follow_map_members(fi, ob, end, used, ctx, depth)
                continue
            # an object argument: its other fields as usual, the map by members
            text = fi.masked[pa:pb]
            aob = pa + len(text) - len(text.lstrip())
            for fa, fb in self.split_args(aob + 1, close_of(fi.masked, aob), fi.masked):
                hit = next((e for e in entries if e[3] == (fa, fb)), None)
                if hit:
                    hits |= self.follow_map_members(fi, hit[0], hit[1], hit[2], ctx, depth)
                else:
                    hits |= self.follow_range(fi, fa, fb, ctx, depth)
        return hits

    def params_at(self, fi, a, b):
        """The parameters of the function whose code starts at a: a name, or
        a set of names for a destructured one. None when a starts no function."""
        mk = fi.masked
        head = re.match(r"\s*(?:export\s+)?(?:default\s+)?(?:(?:const|let|var)\s+[\w$]+\s*(?::[^=]+?)?=\s*)?"
                        r"(?:async\s+)?(?:function\s*\*?\s*[\w$]*\s*)?(?:<[^()]*?>)?\(", mk[a:min(b, a + 400)])
        if head:
            op = a + head.end() - 1
            cp = close_of(mk, op)
            if cp < 0 or not re.match(r"\s*(?::[^={};]+)?\s*(?:=>|\{)", mk[cp + 1:cp + 200]):
                return None
        else:
            # a function declared in a body is entered at its brace: function f(x) {
            back = mk[max(0, a - 200):a]
            tail = re.search(r"\)\s*(?::[^{};=()]+)?\s*$", back)
            if not tail or not mk[a:a + 1] == "{":
                return None
            cp = a - len(back) + tail.start()
            op = open_of(mk, cp)
            if op < 0:
                return None
        names = []
        for pa, pb in self.split_args(op + 1, cp, mk):
            text = mk[pa:pb].strip()
            if text.startswith("{"):
                inner = text[1:close_of(text, 0)] if close_of(text, 0) > 0 else ""
                names.append({x.group(1) for x in re.finditer(r"(?:^|,)\s*(?:\.\.\.)?([A-Za-z_$][\w$]*)", inner)})
            else:
                nm = re.match(r"(?:\.\.\.)?([A-Za-z_$][\w$]*)", text)
                names.append(nm.group(1) if nm else None)
        return names

    def facts_for(self, fi, a, b, facts):
        """The literals handed in, as the names the function reads them by:
        (("op.kind", "move"),) for f(nodeId, op) called with { kind: "move" }."""
        params = self.params_at(fi, a, b)
        if not params:
            return None
        out = set()
        for i, field, lit in facts:
            p = params[i] if i < len(params) else None
            if isinstance(p, str):
                out.add((p if field is None else f"{p}.{field}", lit))
            elif isinstance(p, set) and field in p:
                out.add((field, lit))
        return tuple(sorted(out)) or None

    def fact_dead_ranges(self, fi, a, b, facts):
        """Code in [a, b) that never runs for the literals handed in:
        with op.kind = "move", `if (op.kind === "archive") ...` and the first
        branch of `op.kind === "unarchive" ? A : B` are dead."""
        mk = fi.masked
        out = []
        # yes-or-no names: isStatic ? A : B, if (isStatic) A else B
        flags = {k: v for k, v in facts.items() if isinstance(v, bool)}
        if flags:
            for m in re.finditer(r"(?<![\w$.!])(!?)\s*([\w$]+)(?![\w$])", mk[a:b]):
                if m.group(2) not in flags:
                    continue
                truth = flags[m.group(2)] != bool(m.group(1))
                at, end = a + m.start(), a + m.end()
                before = mk[max(a, at - 40):at]
                if re.search(r"\bif\s*\(\s*$", before) and re.match(r"\s*\)", mk[end:end + 20]):
                    cp = end + re.match(r"\s*\)", mk[end:end + 20]).end() - 1
                    out += self._if_dead(mk, cp, b, truth)
                    continue
                qm = re.match(r"\s*\?(?![.?])", mk[end:end + 20])
                if qm and re.search(r"(?:[=(,:?]|\breturn|\bawait|=>)\s*$", before):
                    out += self._ternary_dead(mk, end + qm.end(), b, truth)
        for m in re.finditer(r"(?<![\w$.])([\w$]+(?:\s*\??\.\s*[\w$]+)?)\s*(===|!==|==|!=)\s*(['\"])", mk[a:b]):
            expr = re.sub(r"[\s?]", "", m.group(1))
            if not isinstance(facts.get(expr), str):
                continue
            q = a + m.start(3)
            qe = mk.find(mk[q], q + 1)
            if qe < 0:
                continue
            truth = (facts[expr] == string_at(fi.src, q)) == (m.group(2) in ("===", "=="))
            before = mk[max(a, a + m.start() - 40):a + m.start()]
            iff = re.search(r"\bif\s*\(\s*$", before)
            if iff and re.match(r"\s*\)", mk[qe + 1:qe + 40]):
                cp = qe + 1 + re.match(r"\s*\)", mk[qe + 1:qe + 40]).end() - 1
                body_s = cp + 1
                while body_s < b and mk[body_s] in " \t\n":
                    body_s += 1
                body_e = close_of(mk, body_s) + 1 if mk[body_s:body_s + 1] == "{" else expr_end(mk, body_s, b) + 1
                if body_e <= 0:
                    continue
                if not truth:
                    out.append((body_s, body_e))
                    continue
                em = re.match(r"\s*else\b\s*", mk[body_e:body_e + 40])
                if em:
                    es = body_e + em.end()
                    ee = close_of(mk, es) + 1 if mk[es:es + 1] == "{" else expr_end(mk, es, b) + 1
                    if ee > 0:
                        out.append((es, ee))
                continue
            qm = re.match(r"\s*\?(?![.?])", mk[qe + 1:qe + 20])
            if not qm or not re.search(r"(?:[=(,:?]|\breturn|=>)\s*$", before):
                continue
            cs = qe + 1 + qm.end()
            # the : that ends the first branch, past any ternary inside it
            d, nest, k, colon = 0, 0, cs, -1
            while k < b:
                c = mk[k]
                if c in "{[(":
                    d += 1
                elif c in "}])":
                    if d == 0:
                        break
                    d -= 1
                elif d == 0 and c == "?" and mk[k + 1:k + 2] not in (".", "?") and mk[k - 1:k] != "?":
                    nest += 1
                elif d == 0 and c == ":":
                    if nest == 0:
                        colon = k
                        break
                    nest -= 1
                elif d == 0 and c in ",;":
                    break
                k += 1
            if colon < 0:
                continue
            alt_e = expr_end(mk, colon + 1, b)
            out.append((colon + 1, alt_e) if truth else (cs, colon))
        return out

    @staticmethod
    def _if_dead(mk, cp, b, truth):
        """The branch of `if (...) A else B` that never runs; cp is the `)`."""
        body_s = cp + 1
        while body_s < b and mk[body_s] in " \t\n":
            body_s += 1
        body_e = close_of(mk, body_s) + 1 if mk[body_s:body_s + 1] == "{" else expr_end(mk, body_s, b) + 1
        if body_e <= 0:
            return []
        if not truth:
            return [(body_s, body_e)]
        em = re.match(r"\s*else\b\s*", mk[body_e:body_e + 40])
        if em:
            es = body_e + em.end()
            ee = close_of(mk, es) + 1 if mk[es:es + 1] == "{" else expr_end(mk, es, b) + 1
            if ee > 0:
                return [(es, ee)]
        return []

    @staticmethod
    def _ternary_dead(mk, cs, b, truth):
        """The branch of `test ? A : B` that never runs; cs is just past the `?`."""
        d, nest, k, colon = 0, 0, cs, -1
        while k < b:
            c = mk[k]
            if c in "{[(":
                d += 1
            elif c in "}])":
                if d == 0:
                    break
                d -= 1
            elif d == 0 and c == "?" and mk[k + 1:k + 2] not in (".", "?") and mk[k - 1:k] != "?":
                nest += 1
            elif d == 0 and c == ":":
                if nest == 0:
                    colon = k
                    break
                nest -= 1
            elif d == 0 and c in ",;":
                break
            k += 1
        if colon < 0:
            return []
        return [(colon + 1, expr_end(mk, colon + 1, b))] if truth else [(cs, colon)]

    def follow_args(self, fi, a, b, ctx, depth, skip):
        """What the arguments of a call reach. A set of functions handed over
        to be kept, connect(remote) with remote = { create: ..., clone: ... },
        runs none of them by itself: it is left out, and added to `skip`."""
        mk = fi.masked
        sets = []
        if ctx and ctx[1] <= a < ctx[2] and "{" not in mk[a:b] and "=>" not in mk[a:b]:
            for pa, pb in self.split_args(a, b, mk):
                nm = re.fullmatch(r"\s*(%s)\s*" % ID, mk[pa:pb])
                if nm and self.is_function_set(fi, ctx, nm.group(1), pa + nm.start(1)):
                    sets.append((pa, pb))
        if not sets:
            return self.follow_range(fi, a, b, ctx, depth)
        skip.extend(sets)
        hits = set()
        for pa, pb in self.split_args(a, b, mk):
            if (pa, pb) not in sets:
                hits |= self.follow_range(fi, pa, pb, ctx, depth)
        return hits

    def kept_sets(self, fi, a, b):
        """Sets of functions made in [a, b) only to be handed over:
        const remote = { create: ..., clone: ... }; connect(remote). Their
        code runs later, when someone calls a member, not here."""
        mk = fi.masked
        out = []
        if "=>" not in mk[a:b]:
            return out
        for m in re.finditer(r"(?:const|let)\s+([\w$]+)\s*(?::[^=\n]+)?=\s*\{", mk[a:b]):
            ob = a + m.end() - 1
            end = close_of(mk, ob)
            if end < 0 or end > b or not self.is_function_set(fi, (None, a, b), m.group(1), end + 1):
                continue
            uses = [u for u in re.finditer(OWN_NAME + r"%s(?![\w$])" % re.escape(m.group(1)), mk[end:b])]
            if uses and all(re.search(r"[(,]\s*$", mk[max(0, end + u.start() - 40):end + u.start()])
                            and re.match(r"\s*[,)]", mk[end + u.end():end + u.end() + 40]) for u in uses):
                out.append((ob, end + 1))
        return out

    def is_function_set(self, fi, ctx, name, at):
        """A local object of two or more functions: { create: async () => ..., clone: ... }."""
        local = self.local_decl(fi, ctx, name, at)
        if not local or local[4]:
            return False
        rhs = fi.masked[local[2]:local[3]]
        ob = local[2] + len(rhs) - len(rhs.lstrip())
        if fi.masked[ob:ob + 1] != "{":
            return False
        end = close_of(fi.masked, ob)
        if end < 0:
            return False
        fns = re.findall(r"(?<![\w$.])[\w$]+\s*:\s*(?:async\s+)?(?:\([^()]*\)|[\w$]+)\s*(?::[^=,{}]+)?=>|"
                         r"(?<![\w$.])(?:async\s+)?[\w$]+\s*\([^()]*\)\s*(?::[^{};]+)?\{", fi.masked[ob + 1:end])
        return len(fns) >= 2

    def with_callee_job(self, fi, name, members, at, hits):
        """Hits handed to a helper, with the job the helper's own code names
        (newTaskTemplate(..., { run }) calls run({ action: "create" }))."""
        got = None
        if not members and fi.top_named(name):
            got = (fi, fi.top_named(name))
        elif not members and name in fi.imports and fi.imports[name][0]:
            got = self.find_symbol(fi.imports[name][0], fi.imports[name][1])
        if not got or self.is_component(got[0], got[1]):
            return hits
        job = self.dispatch_in(got[0], got[1][1], got[1][2])
        if not job or job.startswith(("~", "?")):
            return hits
        want = set(job.split("|"))
        if any(d and d.startswith("#") for _i, d in hits):
            keep = {(i, d) for i, d in hits if not (d and d.startswith("#")) or map_key(d) in want}
            if any(d and d.startswith("#") for _i, d in keep):
                hits = {(i, untag(d)) for i, d in keep}
        return {(i, job if (d is None or d == "?" or d.startswith("~")) else d) for i, d in hits}

    def binding_is_code(self, fi, ctx, name, at):
        """True when a local name may hold a function (or an object of them):
        an arrow, a function, useCallback(...), a hook's value, an object or a
        name. False for data: a literal, a remembered value, a ternary, what a
        plain (not hook) call returned, knownSubmit = usesKnownButton(doc)."""
        local = self.local_decl(fi, ctx, name, at) if ctx and ctx[1] <= at < ctx[2] else None
        if not local or local[4]:
            return True
        if self.ids_in(fi, local[2], local[3]):
            return True
        rhs = fi.masked[local[2]:local[3]].strip().rstrip(";").strip()
        if re.match(r"(?:async\b|function\b|\([^()]*\)\s*(?::[^=]+)?=>|[\w$]+\s*=>)", rhs):
            return True
        if re.match(r"(?:useMemo|useState|useRef)\s*(?:<[^()]*?>)?\s*\(", rhs):
            return False  # a remembered value, not a function (that is useCallback)
        if re.match(r"(?:await\s+)?use[A-Z][\w$]*\s*(?:<[^()]*?>)?\s*\(", rhs) or rhs.startswith("{"):
            return True
        if re.fullmatch(r"%s(?:\s*[!?]?\.\s*%s)*" % (ID, ID), rhs):
            return True  # another name: const save = actions.save
        return False

    def is_data_value(self, fi, a, b):
        """A value made by a method call on data (rows.find(...), list.map(...)),
        or a plain literal: not a function, holding no automation id."""
        rhs = fi.masked[a:b].strip()
        if self.ids_in(fi, a, b):
            return False
        if re.match(r"(?:await\s+)?%s(?:\s*[!?]?\.\s*%s)*\s*[!?]?\.\s*(?:find|filter|map|reduce|slice|some|every|flatMap|sort|concat|at|get|includes|trim|join|split)\s*\(" % (ID, ID), rhs):
            return True
        return bool(re.match(r"(?:-?\d|['\"`\[]|true\b|false\b|null\b|new\s+(?:Set|Map|Date)\b)", rhs))

    def is_answer_value(self, fi, a, b):
        """A value that is not code: fields read off other values
        (res.dynamic_list_id ?? res.static_list_id), or what awaited calls
        answered (isStatic ? await a.run(..) : await b.run(..))."""
        rhs = fi.masked[a:b].strip().rstrip(";").strip()
        if not rhs or "=>" in rhs or re.search(r"\bfunction\b", rhs) or rhs.startswith(("{", "[")):
            return False
        member = r"%s(?:\s*[!?]?\.\s*%s)+" % (ID, ID)
        if re.fullmatch(r"%s(?:\s*(?:\?\?|\|\||&&)\s*%s)+" % (member, member), rhs):
            return True
        return bool(re.search(r"\bawait\b", rhs)) and not self.ids_in(fi, a, b) and not re.match(r"(?:await\s+)?use[A-Z]", rhs)

    def follow_name(self, fi, name, members, at, ctx, depth, called=True, entry_facts=None):
        # A plain name that is not called is followed only into code or
        # constant data, never into a value some other call made.
        # query.refetch handed on is a call of the query: it runs again
        if not called and members and members[-1] in self.rerun_members:
            called = "passed"
        # 1. declared inside the enclosing top-level function
        if ctx and ctx[1] <= at < ctx[2]:
            local = self.local_decl(fi, ctx, name, at)
            if local:
                if not called and not local[4] and self.is_value_of_call(fi, local[2], local[3]) and not self.ids_in(fi, local[2], local[3]):
                    return set()
                if not called and local[4]:
                    return set()
                if called == "passed" and not members and not local[4] and self.is_data_value(fi, local[2], local[3]):
                    return set()  # data handed to a call (picked, rows), not a function
                if called is not True and not local[4] and self.is_answer_value(fi, local[2], local[3]):
                    return set()  # an id read off a write's answer, not the write again
                return self.follow_decl(fi, local, members, ctx, depth)
            prop = self.prop_of(fi, ctx, name, members)
            if prop and called == "passed" and not members and not self.is_function_prop(fi, ctx, prop):
                prop = None  # a value prop (projectId) handed to a call is data
            if prop and called:
                rest = members if prop == name else members[1:]
                got = self.follow_prop(fi, ctx, prop, depth, rest)
                if not got and rest:
                    got = self.follow_prop_type(fi, ctx, prop, rest, depth)
                return got
            if called is True and not members and not ctx[0][:1].isupper():
                index = self.param_index(fi, ctx, name)
                if index is not None:
                    return self.follow_param(fi, ctx, index, depth)
        # 2. top level in this file
        t = fi.top_named(name)
        if t:
            if not called and self._top_is_call_value(fi, t):
                return set()
            return self.follow_top(fi, t, members, depth, called, entry_facts)
        # 3. imported
        if name in fi.imports:
            target, imported = fi.imports[name]
            if not target:
                return set()
            if imported == "*":
                if not members:
                    return set()
                got = self.find_symbol(target, members[0])
                members = members[1:]
            else:
                got = self.find_symbol(target, imported)
            if got:
                if not called and self._top_is_call_value(got[0], got[1]):
                    return set()
                return self.follow_top(got[0], got[1], members, depth, called, entry_facts)
        return set()

    def _top_is_call_value(self, fi, top):
        """A top-level value made by a call, that holds no automation id itself."""
        if re.fullmatch(r"[A-Z][A-Z0-9_]*", top[0]):
            return False  # a CONSTANT is set up once, from data, even when a call makes it
        m = re.match(r"(?:export\s+)?(?:const|let|var)\s+[\w$]+\s*(?::[^=\n]+)?=", fi.masked[top[1]:top[2]])
        return bool(m) and self.is_value_of_call(fi, top[1] + m.end(), top[2]) and not self.ids_in(fi, top[1], top[2])

    def follow_top(self, fi, top, members, depth, called=True, entry_facts=None):
        name, a, b = top
        if members and entry_facts:
            # const lifecycle = useLifecycle({ kind: "static" }); lifecycle.archive:
            # the literals hold in the whole function the member comes from
            mapped = self.facts_for(fi, a, b, entry_facts)
            if mapped:
                scope = (fi.path, a, b, dict(mapped))
                self.scopes.append(scope)
                try:
                    return self.follow_top(fi, top, members, depth, called)
                finally:
                    self.scopes.remove(scope)
        if members:
            mem = self.find_member(fi, a, b, members[0], top, members[1:])
            if mem:
                return mem(depth)
            if not called:
                # BINDING.id on a binding made by a call: the binding itself
                ids = self.ids_in(fi, a, b)
                return {(i, None) for i in ids} if len(ids) <= self.max_registry else set()
            typed = self.follow_typed(fi.masked[a:b], members, depth)
            if typed is not None:
                return typed
            return self.follow_return(fi, top, members, depth)
        if self.is_component(fi, top):
            return set()
        body = fi.masked[a:b]
        if re.match(r"\s*(export\s+)?(declare\s+)?(type|interface)\b", body):
            return set()
        return self.follow_range(fi, a, b, top, depth)

    def follow_map(self, fi, name, at, ctx, depth):
        """Hits of each entry of a map { create: A, delete: B }, tagged
        #key (or #key@job when the entry asks for a job itself). The map is a
        constant, or the object a hook returns: actions[verb](id) with
        const actions = useQueueActions()."""
        got = None
        t = fi.top_named(name)
        if t:
            got = (fi, t)
        elif name in fi.imports and fi.imports[name][0]:
            got = self.find_symbol(fi.imports[name][0], fi.imports[name][1])
        if got:
            mfi, top = got
            m = re.search(r"=\s*\{", mfi.masked[top[1]:top[2]])
            if not m:
                return set()
            ob = top[1] + m.end() - 1
        else:
            local = self.local_decl(fi, ctx, name, at) if ctx and ctx[1] <= at < ctx[2] else None
            if not local or local[4]:
                return set()
            call = re.match(r"\s*(?:await\s+)?(%s)\s*(?:<[^()]*?>)?\s*\(" % ID, fi.masked[local[2]:local[3]])
            if not call:
                return set()
            callee = call.group(1)
            got = (fi, fi.top_named(callee)) if fi.top_named(callee) else None
            if not got and callee in fi.imports and fi.imports[callee][0]:
                got = self.find_symbol(fi.imports[callee][0], fi.imports[callee][1])
            if not got:
                return set()
            mfi, top = got
            rets = list(re.finditer(r"\breturn\s*\{|=>\s*\(\s*\{", mfi.masked[top[1]:top[2]]))
            if not rets:
                return set()
            ob = top[1] + rets[-1].end() - 1
        end = close_of(mfi.masked, ob)
        if end < 0:
            return set()
        hits = set()
        for key in sorted(self.own_keys(mfi, ob, end)):
            mem = self.find_member(mfi, ob, end, key, top)
            if mem:
                for i, d in mem(depth):
                    job = d if d and not d.startswith("#") else None
                    hits.add((i, "#" + key + ("@" + job if job else "")))
        return hits

    def follow_typed(self, decl_text, members, depth):
        """`let remote: ReportRemote | null`: follow the member in every object
        written to that type. None when the declaration names no such type."""
        m = re.match(r"\s*(?:export\s+)?(?:const|let|var)\s+[\w$]+\s*:\s*([A-Z][\w$]*)", decl_text)
        if not m or m.group(1) not in self.typed:
            return None
        hits = set()
        for ofi, brace in self.typed[m.group(1)]:
            end = close_of(ofi.masked, brace)
            if end < 0:
                continue
            mem = self.find_member(ofi, brace, end, members[0], ofi.top_at(brace), members[1:])
            if mem:
                hits |= mem(depth + 1)
        return hits

    def follow_return(self, fi, top, members, depth):
        """A member the function does not name itself: it comes from what the
        function returns (return useMutation(...), or { ...mutation })."""
        name, a, b = top
        rets = list(re.finditer(r"\breturn\s+", fi.masked[a:b]))
        if not rets:
            arrow = re.search(r"=>\s*(?![\s{])", fi.masked[a:b])
            if not arrow:
                return set()
            start = a + arrow.end()
        else:
            start = a + rets[-1].end()
        end = expr_end(fi.masked, start, b)
        if fi.masked[start:end].lstrip().startswith("{"):
            hits = set()
            for sm in re.finditer(r"\.\.\.\s*(%s)" % ID, fi.masked[start:end]):
                hits |= self.follow_name(fi, sm.group(1), members, start + sm.start(1), top, depth + 1, True)
            return hits
        return self.follow_range(fi, start, end, top, depth)

    def find_member(self, fi, a, b, member, ctx, rest=()):
        """A callable for the code of member `member` inside [a, b), or None.
        `rest` are the members read off it after: ab.write.discard()."""
        text = fi.masked[a:b]
        best = None
        for m in reversed(list(re.finditer(r"(?<![\w$.?])%s\s*(:(?!:)|\()" % re.escape(member), text))):
            before = text[:m.start()].rstrip()
            if m.group(1) == "(":
                # a method `name(...) {`, not a call `name(...)`
                if not (before == "" or before.endswith(("{", ",", ";", "async")) or text[:m.start()].endswith("\n")):
                    continue
                close = close_of(fi.masked, a + m.end() - 1)
                brace = fi.masked.find("{", close) if close > 0 else -1
                if close < 0 or brace < 0 or fi.masked[close + 1:brace].strip(" :\n\tA-Za-z<>[]|"):
                    continue
            elif before.endswith("?"):
                continue  # a ternary, cond ? name : other
            else:
                ob = self.open_brace(fi, a + m.start())
                if ob >= 0 and re.search(r"(?:const|let|var)\s*$", fi.masked[max(0, ob - 12):ob]):
                    continue  # a destructuring pattern, const { run: create } = ...
            best = m
            break
        if best:
            start = a + best.end()
            if best.group(1) == "(":
                close = close_of(fi.masked, start - 1)
                brace = fi.masked.find("{", close)
                end = close_of(fi.masked, brace)
                return lambda d: self.follow_range(fi, brace, end + 1 if end > 0 else b, ctx, d)
            end = expr_end(fi.masked, start, b)
            if rest:
                return lambda d: self.follow_decl(fi, ("value", start, start, end, None), list(rest), ctx, d)
            return lambda d: self.follow_range(fi, start, end, ctx, d)
        short = re.search(r"[{,]\s*%s\s*[,}]" % re.escape(member), text)
        if short:
            at = a + short.start()
            local = self.local_decl(fi, ctx, member, at)
            if local:
                return lambda d: self.follow_decl(fi, local, list(rest), ctx, d)
        return None

    def local_decl(self, fi, ctx, name, at):
        """The nearest declaration of name inside ctx, as (kind, start, end, member)."""
        a, b = ctx[1], ctx[2]
        text = fi.masked[a:b]
        found = []
        n = re.escape(name)
        for m in re.finditer(r"(?:const|let|var)\s+%s\s*(?::[^=\n]+)?=(?!=)" % n, text):
            s = a + m.end()
            found.append(("value", a + m.start(), s, expr_end(fi.masked, s, b), None))
        for m in re.finditer(r"\bfunction\s*\*?\s*%s\s*\(" % n, text):
            open_p = a + m.end() - 1
            close = close_of(fi.masked, open_p)
            brace = fi.masked.find("{", close)
            end = close_of(fi.masked, brace) if brace >= 0 else -1
            if end > 0:
                found.append(("value", a + m.start(), brace, end + 1, None))
        for m in re.finditer(r"(?:const|let|var)\s+\{([^{}]*)\}\s*(?::[^=\n]+)?=(?!=)", text):
            for part in m.group(1).split(","):
                mm = re.match(r"\s*(?:\.\.\.)?(%s)\s*(?::\s*(%s))?" % (ID, ID), part)
                if mm and (mm.group(2) or mm.group(1)) == name:
                    s = a + m.end()
                    found.append(("value", a + m.start(), s, expr_end(fi.masked, s, b), mm.group(1)))
        # only declarations whose block holds the use are seen from it
        found = [f for f in found if self.in_block_of(fi, f[1], at)]
        if not found:
            return None
        before = [f for f in found if f[1] <= at]
        pick = max(before, key=lambda f: f[1]) if before else min(found, key=lambda f: f[1])
        if pick[1] <= at < pick[2] and pick[2] - pick[1] < 200:
            return None  # the name is being declared here
        return pick

    def open_brace(self, fi, pos):
        """Where the innermost { } block around pos opens, or -1."""
        d = 0
        for k in range(pos - 1, -1, -1):
            c = fi.masked[k]
            if c == "}":
                d += 1
            elif c == "{":
                if d == 0:
                    return k
                d -= 1
        return -1

    def in_block_of(self, fi, pos, at):
        """True when `at` lies inside the innermost { } block around `pos`."""
        key = (fi.path, pos)
        block = self.blocks.get(key)
        if block is None:
            d = 0
            k = pos - 1
            mk = fi.masked
            while k >= 0:
                c = mk[k]
                if c == "}":
                    d += 1
                elif c == "{":
                    if d == 0:
                        break
                    d -= 1
                k -= 1
            end = close_of(mk, k) if k >= 0 else len(mk)
            block = (k, end if end > 0 else len(mk))
            self.blocks[key] = block
        return block[0] <= at <= block[1]

    def follow_decl(self, fi, decl, members, ctx, depth):
        _k, _s, a, b, member = decl
        if member:
            members = [member] + members
        rhs = fi.masked[a:b].strip()
        rhs_at = a + (len(fi.masked[a:b]) - len(fi.masked[a:b].lstrip()))
        wrap = re.match(r"(%s)\s*(?:<[^()]*?>)?\s*\(" % ID, rhs)
        if wrap and wrap.group(1) in self.transparent:
            open_p = rhs_at + wrap.end() - 1
            close = close_of(fi.masked, open_p)
            return self.follow_range(fi, open_p + 1, close if close > 0 else b, ctx, depth)
        call = re.match(r"(?:await\s+)?(%s(?:\s*\.\s*%s)*)\s*(?:<[^()]*?>)?\s*\(" % (ID, ID), rhs)
        if members and call:
            open_p = rhs_at + call.end() - 1
            close = close_of(fi.masked, open_p)
            hits = set()
            if close > 0:
                hits |= self.follow_range(fi, open_p + 1, close, ctx, depth)
            parts = [x for x in re.split(r"\s*\.\s*", call.group(1).replace("await ", "").strip()) if x]
            hook = len(parts) == 1 and parts[0].startswith("use") and not (close > 0 and self.ids_in(fi, open_p + 1, close))
            if hits and not hook:
                return hits  # handed the binding: the callee is plumbing
            # a hook handed callbacks (useActions({ onChanged })) is followed too,
            # with the literals it is handed (useLifecycle({ kind: "static" }))
            facts = self.call_facts(fi, open_p + 1, close, self.known_for(fi, open_p, close)) if close > 0 and len(parts) == 1 else None
            hits |= self.follow_name(fi, parts[0], parts[1:] + members, rhs_at, ctx, depth, entry_facts=facts)
            return hits
        plain = re.fullmatch(r"(%s)((?:\s*[!?]?\.\s*%s)*)\s*;?" % (ID, ID), rhs)
        if members and plain:
            # const { run } = mutation  is  mutation.run
            more = [x for x in re.split(r"\s*[!?]?\.\s*", plain.group(2).strip()) if x]
            return self.follow_name(fi, plain.group(1), more + members, rhs_at, ctx, depth + 1, True)
        if members and rhs.startswith("{"):
            mem = self.find_member(fi, rhs_at, b, members[0], ctx, members[1:])
            if mem:
                return mem(depth)
        if members:
            typed = self.follow_typed(fi.masked[decl[1]:a], members, depth)
            if typed:
                return typed
        return self.follow_range(fi, a, b, ctx, depth)

    # --------------------------------------------------------- props

    def params_of(self, fi, top):
        """Destructured or plain parameter names of a top-level function."""
        name, a, b = top
        m = re.search(r"\(", fi.masked[a:b])
        if not m:
            return set(), None
        open_p = a + m.start()
        close = close_of(fi.masked, open_p)
        if close < 0:
            return set(), None
        inner = fi.masked[open_p + 1:close].strip()
        if inner.startswith("{"):
            body_end = close_of(inner, 0)
            body = inner[1:body_end if body_end > 0 else None]
            names = set()
            depth = 0
            cur = ""
            for ch in body + ",":
                if ch in "{[(":
                    depth += 1
                elif ch in "}])":
                    depth -= 1
                if ch == "," and depth == 0:
                    mm = re.match(r"\s*(?:\.\.\.)?(%s)" % ID, cur)
                    if mm:
                        names.add(mm.group(1))
                    cur = ""
                else:
                    cur += ch
            return names, None
        mm = re.match(r"(%s)" % ID, inner)
        return set(), (mm.group(1) if mm else None)

    def param_index(self, fi, top, name):
        """Position of a plain parameter of a top-level function, or None."""
        m = re.search(r"\(", fi.masked[top[1]:top[2]])
        if not m:
            return None
        open_p = top[1] + m.start()
        close = close_of(fi.masked, open_p)
        if close < 0:
            return None
        parts, d, cur = [], 0, ""
        for ch in fi.masked[open_p + 1:close].replace("=>", "  ") + ",":
            if ch in "{[(<":
                d += 1
            elif ch in "}])>":
                d -= 1
            if ch == "," and d == 0:
                parts.append(cur.strip())
                cur = ""
            else:
                cur += ch
        for i, part in enumerate(parts):
            mm = re.match(r"(%s)" % ID, part)
            if mm and mm.group(1) == name:
                return i
        return None

    def follow_param(self, fi, ctx, index, depth):
        """A function handed to a helper as an argument: follow what each caller
        hands in at that place. Counts as one hop up, like a prop."""
        key = ("prop", fi.path, ctx[0], index, self.hops())
        if key in self.memo:
            return self.memo[key]
        if key in self.stack or depth > 14 or self.hops() >= self.max_prop_hops:
            self.cut = True
            return set()
        calls = []
        pat = re.compile(r"(?<![\w$.])%s\s*\(" % re.escape(ctx[0]))
        for ufi in self.files.values():
            if ufi.path != fi.path:
                imp = ufi.imports.get(ctx[0])
                if not imp or not imp[0]:
                    continue
                got = self.find_symbol(imp[0], imp[1])
                if not got or got[0].path != fi.path:
                    continue
            for m in pat.finditer(ufi.masked):
                if ufi.top_at(m.start()) and ufi.top_at(m.start())[0] == ctx[0]:
                    continue
                calls.append((ufi, m.end() - 1))
        if not calls or len(calls) > self.max_prop_usages:
            return set()
        cut_before, self.cut = self.cut, False
        self.stack.add(key)
        hits = set()
        for ufi, open_p in calls:
            close = close_of(ufi.masked, open_p)
            if close < 0:
                continue
            k, d, start, i = open_p + 1, 0, open_p + 1, 0
            while k <= close:
                c = ufi.masked[k]
                if c in "{[(":
                    d += 1
                elif c in "}])" and k < close:
                    d -= 1
                if (c == "," and d == 0) or k == close:
                    if i == index:
                        hits |= self.follow_handler(ufi, start, k, ufi.top_at(open_p), depth + 1)
                        break
                    i += 1
                    start = k + 1
                k += 1
        self.stack.discard(key)
        if not self.cut:
            self.memo[key] = hits
        else:
            self.short_memo[key] = hits
        self.cut = self.cut or cut_before
        return hits

    def prop_of(self, fi, ctx, name, members):
        if not ctx[0][:1].isupper():
            return None
        names, whole = self.params_of(fi, ctx)
        if name in names:
            return name
        if whole and name == whole and members:
            return members[0]
        return None

    def usages(self, comp_name, comp_path):
        key = (comp_name, comp_path)
        if key in self.usage_cache:
            return self.usage_cache[key]
        out = []
        pat = re.compile(r"<%s(?![\w$.])" % re.escape(comp_name))
        for fi in self.files.values():
            if fi.path != comp_path:
                imp = fi.imports.get(comp_name)
                if not imp or not imp[0]:
                    continue
                got = self.find_symbol(imp[0], imp[1])
                if not got or got[0].path != comp_path:
                    continue
            for m in pat.finditer(fi.masked):
                out.append((fi, m.start()))
        self.usage_cache[key] = out
        return out

    def hops(self):
        return sum(1 for k in self.stack if k[0] == "prop")

    def follow_prop(self, fi, ctx, prop, depth, rest=()):
        """What the parent hands in as prop `prop`. `rest` are members read
        off the prop (s.template.html): only that member is followed."""
        rest = list(rest)
        key = ("prop", fi.path, ctx[0], prop, self.hops(), tuple(rest))
        if key in self.memo:
            return self.memo[key]
        if key in self.short_memo:
            self.cut = True
            return self.short_memo[key]
        if key in self.stack or depth > 14:
            self.cut = True
            return set()
        if self.hops() >= self.max_prop_hops:
            return set()
        uses = self.usages(ctx[0], fi.path)
        if not uses or len(uses) > self.max_prop_usages:
            return set()
        cut_before, self.cut = self.cut, False
        self.stack.add(key)
        hits = set()
        for ufi, at in uses:
            tag = jsx_open_tag(ufi, at)
            if not tag:
                continue
            for attr, va, vb in tag["attrs"]:
                if attr == prop and va is not None:
                    chain = re.fullmatch(r"\s*(%s)((?:\s*[!?]?\.\s*%s)*)\s*" % (ID, ID), ufi.masked[va:vb])
                    if rest and chain:
                        more = [x for x in re.split(r"\s*[!?]?\.\s*", chain.group(2).strip()) if x]
                        hits |= self.follow_name(ufi, chain.group(1), more + rest, va + chain.start(1), ufi.top_at(at), depth + 1, True)
                    elif not rest or not chain:
                        hits |= self.follow_handler(ufi, va, vb, ufi.top_at(at), depth + 1)
        self.stack.discard(key)
        if not self.cut:
            self.memo[key] = hits
        else:
            self.short_memo[key] = hits
        self.cut = self.cut or cut_before
        return hits

    # -------------------------------------------------------- controls

    def screen_of(self, fi, offset):
        pages = next((d for d in self.pages_dirs if fi.path.startswith(d + os.sep)), None)
        if pages:
            stem = os.path.relpath(fi.path, pages)
            stem = re.sub(r"\.(tsx|ts|jsx|js)$", "", stem)
            return slug(stem.replace("$", ""), fallback="page")
        top = fi.top_at(offset)
        if top and top[0][:1].isupper():
            return slug(top[0], fallback="screen")
        return slug(re.sub(r"\.\w+$", "", os.path.basename(fi.rel)), fallback="screen")

    # ------------------------------------------------- screen texts

    def texts(self):
        """The words a screen says on its own: a toast, an error it sets, a hover tip, or a
        sentence it builds from fields (a template string). Each row names its screen, its kind,
        the text with every `${expr}` written as `<name>`, the names it is built from, and its
        source line. scan-gaps compares these with the book's screen text rows (#740): a screen
        that keeps its own copy of a message can go on showing old words after the code behind
        it is fixed."""
        rows, seen = [], set()
        for fi in sorted(self.files.values(), key=lambda f: f.rel):
            if not fi.path.endswith(("x",)):
                continue
            mk, src = fi.masked, fi.src
            for m in TEXT_CALLS.finditer(mk):
                head = m.group(1)
                kind = "error" if re.search(r"[eE]rror", head) else "toast" if head.startswith("toast") else "message"
                self._text_row(fi, m.end(), kind, rows, seen)
            for m in TEXT_ATTRS.finditer(mk):
                self._text_row(fi, m.end(), "tooltip", rows, seen)
            for m in re.finditer(r"`", mk):
                before = mk[max(0, m.start() - 12):m.start()]
                if "className" in before or re.search(r"[=(]\s*$", before) is None:
                    continue   # a class list, or a template that is not handed to anything
                self._text_row(fi, m.start(), "built", rows, seen, min_words=3, need_slot=True)
        return sorted(rows, key=lambda r: (r["screen"], r["source"], r["text"]))

    def _text_row(self, fi, k, kind, rows, seen, min_words=1, need_slot=False):
        """One screen_texts row from the string literal at or after offset k, if it reads as words."""
        mk, src = fi.masked, fi.src
        while k < len(mk) and mk[k] in " \t\r\n":
            k += 1
        if k >= len(mk) or src[k] not in "\"'`" or (fi.rel, k) in seen:
            return
        j = mk.find(src[k], k + 1)
        if j < 0:
            return
        seen.add((fi.rel, k))
        lit = src[k + 1:j]
        slots = re.findall(r"\$\{([^}]*)\}", lit)
        if need_slot and not slots:
            return
        def slot_name(expr):
            return (re.findall(ID, expr) or ["x"])[-1]
        built_from = [slot_name(e) for e in slots]
        text = re.sub(r"\s+", " ", re.sub(r"\$\{([^}]*)\}", lambda e: f"<{slot_name(e.group(1))}>", lit)).strip()
        words = [p.strip() for p in re.split(r"<[^>]*>", text) if re.search(r"[A-Za-z]{2,}", p)]
        if sum(len(re.findall(r"[A-Za-z]{2,}", w)) for w in words) < min_words or looks_like_classes(text):
            return
        line, quote = fi.source(k, words[0][:30] if words else None)
        rows.append({"screen": self.screen_of(fi, k), "kind": kind, "text": text, "built_from": built_from,
                     "source": f'{fi.alias}:{fi.rel} "{quote}"'})

    def controls(self):
        """Every screen control that ends in at least one automation call or record write."""
        found = []
        for fi in sorted(self.files.values(), key=lambda f: f.rel):
            if not fi.path.endswith(("x",)):
                continue
            found += self._jsx_controls(fi)
            found += self._menu_controls(fi)
            found += self._action_map_controls(fi)
            found += self._builder_item_controls(fi)
        found += self.load_controls()
        out = []
        for c in self.at_mounts(found):
            if c["hits"]:
                out.append(c)
            elif self.is_browser_only(c):
                out.append(c)
        return out

    def at_mounts(self, found):
        """A control drawn in one of our own components, whose handler only passes on a prop
        (onClick={() => onRemove(task.id)}), shows on every screen that mounts the component
        and hands that prop in. So each control the component draws gets one row per mount:
        the mount's screen and handler, the first words a person sees on the way down (the
        mount's own, like title="Add to List", else the component's), and `drawn_in`, the line
        those words are on. The component's own row is dropped: a component is not a screen.
        A mount inside another component that passes the prop on again is followed up the same way."""
        forwarders = {}
        for c in found:
            if c.get("forwards"):
                forwarders.setdefault((c["file"].path, c["component"], c["forwards"]), []).append(c)
        mounted = {c["mount_of"] for c in found if c.get("mount_of") in forwarders}

        def chains(c, seen=()):
            """Every way down from c to a control that draws: [c, child, grandchild, ...]."""
            kids = [k for k in forwarders.get(c.get("mount_of"), []) if id(k) not in seen]
            if not kids:
                return [[c]]
            return [[c] + rest for k in kids for rest in chains(k, seen + (id(c),))]
        out = []
        for c in found:
            if c.get("forwards") and (c["file"].path, c["component"], c["forwards"]) in mounted:
                continue
            if c.get("mount_of") not in forwarders:
                out.append(c)
                continue
            for chain in chains(c):
                row = dict(c)
                words = next((x for x in chain if x.get("label_seen")), None)
                if words is not None and words is not c:
                    row["label"] = words["label"]
                    row["label_seen"] = True
                    row.pop("id_words", None)
                    if words.get("id_words"):
                        row["id_words"] = words["id_words"]
                row["drawn_in"] = (words if words is not None and words is not c else chain[-1])["source"]
                out.append(row)
        return out

    # ------------------------------------------------- browser only

    def is_browser_only(self, c):
        """A click with words a person sees, whose handler calls no
        automation but does work in the browser (makes a file to download,
        copies to the clipboard, prints). Sets c["browser"] to the work words."""
        if c["event"] not in CLICK_EVENTS or not c.get("label_seen") or c.get("callback_of") or not c.get("handler"):
            return False
        fi, (a, b), top = c["file"], c["handler"], c.get("ctx")
        work = self.browser_work(fi, a, b, top, 0, set())
        if work:
            c["browser"] = sorted(work)
        return bool(work)

    def browser_work(self, fi, a, b, ctx, depth, seen):
        """The browser work words reached from the code in [a, b). Follows
        names called there (or a handler that is only a name) to a local
        function, a top-level function or an import, 4 steps deep at most."""
        key = (fi.path, a, b)
        if key in seen or depth > 4:
            return set()
        seen.add(key)
        text = fi.masked[a:b]
        work = {word for word, pat in BROWSER_WORK if pat.search(text)}
        if work:
            return work
        bare = re.fullmatch(r"\s*(%s)\s*" % ID, text)
        names = [(bare.group(1), a + text.index(bare.group(1)))] if bare else \
            [(m.group(1), a + m.start(1)) for m in re.finditer(r"(?<![\w$.])(%s)\s*\(" % ID, text)]
        for name, at in names:
            if name in SKIP_NAMES or name.startswith("set") and name[3:4].isupper():
                continue
            for gfi, ga, gb, gtop in self.code_of(fi, name, at, ctx):
                work |= self.browser_work(gfi, ga, gb, gtop, depth + 1, seen)
            if work:
                return work
        return work

    def code_of(self, fi, name, at, ctx):
        """Where a called name's code is: [(file, start, end, its top)]."""
        if ctx and ctx[1] <= at < ctx[2]:
            local = self.local_decl(fi, ctx, name, at)
            if local:
                return [(fi, local[2], local[3], ctx)]
        t = fi.top_named(name)
        if t:
            return [] if self.is_component(fi, t) else [(fi, t[1], t[2], t)]
        imp = fi.imports.get(name)
        if imp and imp[0] and imp[1] != "*":
            got = self.find_symbol(imp[0], imp[1])
            if got and not self.is_component(got[0], got[1]):
                return [(got[0], got[1][1], got[1][2], got[1])]
        return []

    # ------------------------------------------------------ on load

    def load_sites(self, fi, top):
        """Code that runs when a component or hook mounts: effect callbacks,
        and query hooks that call an automation by themselves."""
        name, a, b = top
        out = []
        for m in re.finditer(r"(?<![\w$.])(%s)\s*(?:<[^()]*?>)?\s*\(" % ID, fi.masked[a:b]):
            callee = m.group(1)
            open_p = a + m.end() - 1
            close = close_of(fi.masked, open_p)
            if close < 0:
                continue
            if callee in self.effect_calls:
                out.append((a + m.start(), open_p + 1, close))
            elif self.load_calls and self.load_calls.search(callee):
                out.append((a + m.start(), a + m.start(), close + 1))
        return out

    def load_controls(self):
        """A start with no click: an effect or a query on mount that reaches
        an automation. A hook's start is shown where a screen uses the hook."""
        found = []
        hook_hits = {}  # (path, hook name) -> hits
        hook_kind = {}  # (path, hook name) -> "Autosave", ... when every start of the hook is one
        for fi in sorted(self.files.values(), key=lambda f: f.rel):
            for top in fi.tops:
                if top[0].startswith("use") or self.is_component(fi, top):
                    hits = set()
                    kinds = set()
                    for at, ra, rb in self.load_sites(fi, top):
                        self.short_memo, self.cut = {}, False
                        site = self.follow_range(fi, ra, rb, top, 1)
                        hits |= site
                        if not site:
                            continue
                        kind = self.auto_kind(fi, ra, rb, top, site)
                        kinds.add(kind)
                        if self.is_component(fi, top):
                            found.append(self._row(fi, at, kind or "On load", "auto" if kind else "load", site))
                    if hits and top[0].startswith("use"):
                        hook_hits[(fi.path, top[0])] = hits
                        if len(kinds) == 1 and None not in kinds:
                            hook_kind[(fi.path, top[0])] = kinds.pop()
        # hooks, then hooks that use hooks, up to two levels, to the screen
        for _level in range(2):
            more = {}
            for (path, hook), hits in sorted(hook_hits.items()):
                for ufi in sorted(self.files.values(), key=lambda f: f.rel):
                    if ufi.path != path:
                        imp = ufi.imports.get(hook)
                        if not imp or imp[0] is None:
                            continue
                        got = self.find_symbol(imp[0], imp[1])
                        if not got or got[0].path != path:
                            continue
                    for m in re.finditer(r"(?<![\w$.])%s\s*\(" % re.escape(hook), ufi.masked):
                        top = ufi.top_at(m.start())
                        if not top or top[0] == hook:
                            continue
                        kind = hook_kind.get((path, hook))
                        if self.is_component(ufi, top):
                            label = (kind or "On load") + ": " + re.sub(r"([a-z])([A-Z])", r"\1 \2", hook[3:]).lower()
                            found.append(self._row(ufi, m.start(), label, "auto" if kind else "load", hits))
                        elif top[0].startswith("use"):
                            more.setdefault((ufi.path, top[0]), set()).update(hits)
                            if kind and hook_kind.get((ufi.path, top[0]), kind) == kind:
                                hook_kind[(ufi.path, top[0])] = kind
            hook_hits = {k: v for k, v in more.items() if k not in hook_hits}
        return found

    def auto_kind(self, fi, a, b, top, site):
        """What runs an effect's writes when no person clicks: "Autosave" (a
        setTimeout), "Timer" (a setInterval) or "Keyboard save" / "Keyboard
        shortcut" (a key listener). None when the effect runs them on load."""
        mk = fi.masked
        want = {i for i, _d in site}
        found = []
        for m in re.finditer(r"(?<![\w$.])(setTimeout|setInterval)\s*\(|\baddEventListener\s*\(\s*(['\"])", mk[a:b]):
            open_p = a + m.start() + m.group(0).index("(")
            close = close_of(mk, open_p)
            if close < 0:
                continue
            args = self.split_args(open_p + 1, close, mk)
            if m.group(1):
                handler, kind = args[0] if args else None, "Autosave" if m.group(1) == "setTimeout" else "Timer"
            else:
                if not re.match(r"key(down|up|press)$", string_at(fi.src, a + m.start(2))) or len(args) < 2:
                    continue
                handler = args[1]
                saves = re.search(r"\.key(?:\s*\.\s*toLowerCase\s*\(\s*\))?\s*===?\s*['\"][sS]['\"]", fi.src[a:b])
                kind = "Keyboard save" if saves else "Keyboard shortcut"
            if not handler:
                continue
            got = {i for i, _d in self.follow_handler(fi, handler[0], handler[1], top, 1)}
            if got & want:
                found.append((kind, got))
        if found and want <= set().union(*(g for _k, g in found)):
            return found[0][0]
        return None

    def _handler_forwards(self, fi, top, a, b):
        """The prop name a handler only passes on, like onClick={onRemove}."""
        if not top or not top[0][:1].isupper():
            return None
        names, whole = self.params_of(fi, top)
        text = fi.masked[a:b].strip()
        m = re.match(r"^(?:\([^)]*\)\s*=>\s*)?(?:void\s+)?(?:props\.)?(%s)\s*(?:\(.*\))?\s*;?$" % ID, text, re.S)
        if m and (m.group(1) in names or (whole and text.find("props.") >= 0)):
            if self.usages(top[0], fi.path):
                return m.group(1)
        return None

    def follow_handler(self, fi, a, b, top, depth=0):
        """A handler that is only a name (onClick={save}) is a call of that name."""
        if depth == 0:
            self.short_memo = {}
            self.cut = False
        text = fi.masked[a:b].strip()
        m = re.fullmatch(r"(%s)((?:\s*\.\s*%s)*)" % (ID, ID), text)
        if m:
            at = a + fi.masked[a:b].index(m.group(1))
            members = [x for x in re.split(r"\s*\.\s*", m.group(2).strip()) if x]
            return self.follow_name(fi, m.group(1), members, at, top, depth + 1, True)
        return self.follow_range(fi, a, b, top, depth)

    def _jsx_controls(self, fi):
        out = []
        for m in re.finditer(r"(?<![\w$.-])(on[A-Z]\w*)\s*=\s*\{", fi.masked):
            event = m.group(1)
            if NOT_CONTROL_EVENTS.match(event):
                continue
            tag = jsx_open_tag(fi, m.start(), from_attr=True)
            if not tag:
                continue
            va = m.end()
            vb = close_of(fi.masked, m.end() - 1)
            if vb < 0:
                continue
            top = fi.top_at(m.start())
            hits = self.follow_handler(fi, va, vb, top)
            own = tag["name"][:1].isupper() and self._is_own_component(fi, tag["name"])
            if own and event not in DOM_EVENTS and not tag["self_closing"]:
                # A callback of our own component that wraps other controls:
                # the words inside belong to those controls, not to this one.
                label = attr_label(fi, tag, LABEL_ATTRS) or re.sub(r"([a-z])([A-Z])", r"\1 \2", event[2:])
            else:
                label = tag_label(fi, tag, event, (va, vb))
            row = self._row(fi, m.start(), label, event, hits)
            row["forwards"] = self._handler_forwards(fi, top, va, vb)
            row["component"] = top[0] if top else None
            row["handler"], row["ctx"] = (va, vb), top
            row["label_seen"] = bool(seen_label(fi, tag, event))
            if own and event not in DOM_EVENTS:
                row["callback_of"] = (tag["name"], event)
            got = self.resolve(fi, tag["name"]) if own else None
            if got:
                row["mount_of"] = (got[0].path, got[1][0], event)
            out.append(row)
        return out

    def _is_own_component(self, fi, name):
        if fi.top_named(name):
            return True
        imp = fi.imports.get(name)
        return bool(imp and imp[0])

    def _menu_controls(self, fi):
        out = []
        for m in re.finditer(r"(?<![\w$.])(on[A-Z]\w*)\s*:(?!:)", fi.masked):
            event = m.group(1)
            if NOT_CONTROL_EVENTS.match(event):
                continue
            # the object literal around the key
            k = m.start() - 1
            depth = 0
            while k >= 0:
                c = fi.masked[k]
                if c in ")]}":
                    depth += 1
                elif c in "([{":
                    if depth == 0:
                        break
                    depth -= 1
                k -= 1
            if k < 0 or fi.masked[k] != "{":
                continue
            obj_end = close_of(fi.masked, k)
            if obj_end < 0:
                continue
            label = None
            label_seen = False
            for lk in LABEL_KEYS:
                lm = re.search(r"(?<![\w$.])%s\s*:\s*" % lk, fi.masked[k:obj_end])
                if lm:
                    s = k + lm.end()
                    e = expr_end(fi.masked, s, obj_end)
                    texts = [string_at(fi.src, j) for j in range(s, e) if fi.src[j] in "'\"`" and fi.masked[j] in "'\"`" and (j == s or fi.masked[j - 1] != "\\")]
                    texts = [t for t in texts[::2] if t.strip()] if texts else []
                    if texts:
                        label = " / ".join(dict.fromkeys(re.sub(r"\$\{[^}]*\}", "", t).strip() for t in texts))
                        label_seen = True
                        break
            va = m.end()
            vb = expr_end(fi.masked, va, obj_end)
            if not label:
                # a plain handler object { onFolderRename: ... }, or a label
                # made at run time: name it after the key, else the call
                key_words = re.sub(r"([a-z])([A-Z])", r"\1 \2", re.sub(r"^on", "", event))
                generic = key_words in ("Select", "Click", "Change", "Action")
                label = (handler_word(fi, (va, vb)) if generic else None) or key_words
            top = fi.top_at(m.start())
            hits = self.follow_handler(fi, va, vb, top)
            row = self._row(fi, m.start(), label, event, hits)
            row["forwards"] = self._handler_forwards(fi, top, va, vb)
            row["component"] = top[0] if top else None
            row["handler"], row["ctx"] = (va, vb), top
            row["label_seen"] = label_seen
            out.append(row)
        return out

    # ------------------------------------------------- menu item helpers

    def split_args(self, a, b, mk):
        """[(start, end)] of each top-level argument in [a, b)."""
        parts, d, start = [], 0, a
        for k in range(a, b + 1):
            c = mk[k] if k < b else ","
            if c in "{[(":
                d += 1
            elif c in "}])":
                d -= 1
            elif c == "," and d == 0:
                if mk[start:k].strip():
                    parts.append((start, k))
                start = k + 1
        return parts

    def _builder_item_controls(self, fi):
        """Menu items made by a small helper, it(icon, "Rename", handlers.rename):
        the helper takes a label and a handler. Each call with a written label
        is a control. A handler read off a parameter object is followed to
        where the function is called, and a handler that branches on the
        row's kind keeps only the branch of the switch case the item sits in."""
        out = []
        mk = fi.masked
        helpers = {}
        for m in re.finditer(r"(?:const|let)\s+([\w$]+)\s*=\s*\(", mk):
            open_p = m.end() - 1
            close = close_of(mk, open_p)
            if close < 0 or not re.match(r"\s*(?::[^=;{]*)?=>", mk[close + 1:close + 200]):
                continue
            names = []
            for pa, pb in self.split_args(open_p + 1, close, mk):
                nm = re.match(r"\s*(?:\.\.\.)?([\w$]+)", mk[pa:pb])
                names.append(nm.group(1) if nm else "")
            li = next((i for i, n in enumerate(names) if n in LABEL_KEYS), None)
            hi = next((i for i, n in enumerate(names) if re.match(r"^(on[A-Z]\w*|handler|action|run)$", n)), None)
            if li is not None and hi is not None:
                helpers[m.group(1)] = (li, hi, m.start())
        if not helpers:
            return out
        call_re = re.compile(r"(?<![\w$.])(%s)\s*\(" % "|".join(map(re.escape, helpers)))
        for m in call_re.finditer(mk):
            li, hi, decl_at = helpers[m.group(1)]
            if m.start() == decl_at or re.search(r"(?:const|let)\s+$", mk[max(0, m.start() - 10):m.start()]):
                continue
            open_p = m.end() - 1
            close = close_of(mk, open_p)
            if close < 0:
                continue
            args = self.split_args(open_p + 1, close, mk)
            if len(args) <= max(li, hi):
                continue
            la = args[li][0] + len(mk[args[li][0]:args[li][1]]) - len(mk[args[li][0]:args[li][1]].lstrip())
            if fi.src[la:la + 1] not in "'\"`":
                continue
            label = string_at(fi.src, la).strip()
            if not re.search(r"[A-Za-z]", label):
                continue
            top = fi.top_at(m.start())
            if not top:
                continue
            cases, all_cases = self.switch_cases(fi, top, m.start())
            ha, hb = args[hi]
            hits = self.follow_item_handler(fi, ha, hb, top, cases, all_cases)
            row = self._row(fi, m.start(), label, "onClick", hits)
            row["handler"], row["ctx"], row["label_seen"] = (ha, hb), top, True
            if cases:
                row["id_words"] = f"{label} {sorted(cases)[0]}"  # Move in the "project" menu: move-project
            out.append(row)
        return out

    def switch_cases(self, fi, top, at):
        """The case labels an offset sits under (None for default or no
        switch), and every case label of the function."""
        mk = fi.masked
        body = mk[top[1]:at]
        marks = list(re.finditer(r"\bcase\s+(['\"])|\bdefault\s*:", body))
        all_cases = set()
        for cm in re.finditer(r"\bcase\s+(['\"])", mk[top[1]:top[2]]):
            all_cases.add(string_at(fi.src, top[1] + cm.start(1)))
        if not marks:
            return None, all_cases
        last = marks[-1]
        if last.group(0).startswith("default"):
            return set(), all_cases
        cases = []
        k = len(marks) - 1
        while k >= 0 and not marks[k].group(0).startswith("default"):
            cm = marks[k]
            cases.append(string_at(fi.src, top[1] + cm.start(1)))
            if k == 0:
                break
            between = mk[top[1] + marks[k - 1].end():top[1] + cm.start()]
            if not re.fullmatch(r"\s*(?:['\"][^'\"]*['\"]\s*:)?\s*", between.replace(" ", " ")):
                break
            k -= 1
        return set(cases), all_cases

    def follow_item_handler(self, fi, a, b, top, cases, all_cases):
        """Follow a menu item's handler; see _builder_item_controls."""
        self.short_memo, self.cut = {}, False
        text = fi.masked[a:b].strip()
        chain = re.fullmatch(r"(%s)\s*[!?]?\.\s*(%s)" % (ID, ID), text)
        if not chain:
            return self.follow_handler(fi, a, b, top)
        obj, key = chain.group(1), chain.group(2)
        names, _whole = self.params_of(fi, top)
        if obj not in names:
            return self.follow_handler(fi, a, b, top)
        # where the function is called: fn({ ..., handlers: { delete: handleDelete } })
        hits = set()
        pat = re.compile(r"(?<![\w$.])%s\s*\(\s*\{" % re.escape(top[0]))
        for ufi in self.files.values():
            if ufi.path != fi.path:
                imp = ufi.imports.get(top[0])
                if not imp or not imp[0]:
                    continue
            for um in pat.finditer(ufi.masked):
                ob = um.end() - 1
                end = close_of(ufi.masked, ob)
                if end < 0:
                    continue
                inner = re.search(r"(?<![\w$.])%s\s*:\s*\{" % re.escape(obj), ufi.masked[ob:end])
                if not inner:
                    continue
                iob = ob + inner.end() - 1
                iend = close_of(ufi.masked, iob)
                vm = re.search(r"(?<![\w$.])%s\s*:\s*" % re.escape(key), ufi.masked[iob:iend])
                if not vm:
                    continue
                va = iob + vm.end()
                vb = expr_end(ufi.masked, va, iend)
                utop = ufi.top_at(um.start())
                hits |= self.follow_branch(ufi, va, vb, utop, cases, all_cases)
        return hits

    def follow_branch(self, fi, a, b, top, cases, all_cases):
        """Follow a handler. When it is a local function that tests the row's
        kind against a string (if (node.kind === "x")), keep the branches of
        the item's own cases; for a default item drop the branches of the
        other cases."""
        name = fi.masked[a:b].strip()
        local = self.local_decl(fi, top, name, a) if re.fullmatch(ID, name) and top else None
        if not local or cases is None:
            return self.follow_handler(fi, a, b, top)
        da, db = local[2], local[3]
        blocks = []
        for m in re.finditer(r"\bif\s*\(", fi.masked[da:db]):
            op = da + m.end() - 1
            cp = close_of(fi.masked, op)
            if cp < 0:
                continue
            lits = {string_at(fi.src, q.start() + op + 1) for q in re.finditer(r"['\"]", fi.masked[op + 1:cp])}
            lits = {l for l in lits if l}
            br = re.match(r"\s*\{", fi.masked[cp + 1:cp + 40])
            if not br or not lits & all_cases:
                continue
            bo = cp + 1 + br.end() - 1
            bc = close_of(fi.masked, bo)
            if bc > 0:
                blocks.append((da + m.start(), bc + 1, lits))
        if not blocks:
            return self.follow_handler(fi, a, b, top)
        mine = [blk for blk in blocks if blk[2] & cases] if cases else []
        if mine:
            hits = set()
            for s0, e0, _l in mine:
                hits |= self.follow_range(fi, s0, e0, top, 1)
            return hits
        # default, or a case no branch names: the handler minus the branches
        # of the other cases
        hits, k = set(), da
        for s0, e0, _l in sorted(blocks):
            if s0 < k:
                continue
            if s0 > k:
                hits |= self.follow_range(fi, k, s0, top, 1)
            k = e0
        if k < db:
            hits |= self.follow_range(fi, k, db, top, 1)
        return hits

    def _action_map_controls(self, fi):
        """A map of named actions handed to a menu: rowMenu({ archive: () =>
        ..., delete: () => ... }). Each key is a control, named by the key."""
        out = []
        arrows = re.finditer(r"(?<![\w$.])([a-z][\w$]*)\s*:\s*(?:async\s+)?(?:\([^()]*\)|[\w$]+)\s*=>", fi.masked)
        # A key whose value is a handler named elsewhere: { duplicate: onDuplicate, archive: lifecycle.archive }
        names = re.finditer(r"(?<![\w$.])([a-z][\w$]*)\s*:\s*(%s(?:\s*\??\.\s*%s)*)\s*(?=[,}])" % (ID, ID), fi.masked)
        dispatch = set(self.dispatch_keys)
        for m in sorted(list(arrows) + list(names), key=lambda m: m.start()):
            key = m.group(1)
            if key in LABEL_KEYS or re.match(r"on[A-Z]", key):
                continue
            plain = "=>" not in m.group(0)
            if plain and (key in dispatch or m.group(2) in SKIP_NAMES):
                continue
            top = fi.top_at(m.start())
            if not top or not self.is_component(fi, top):
                continue
            ob = self.open_brace(fi, m.start())
            if ob < 0 or not re.search(r"[(,]\s*\{?\s*$|=\s*\{\s*$", fi.masked[max(0, ob - 40):ob + 1]):
                continue
            before = fi.masked[max(0, ob - 40):ob]
            if not re.search(r"[(,]\s*$|=\{\s*$", before):
                continue  # the object must be handed to a call or a JSX attribute
            obj_end = close_of(fi.masked, ob)
            keys = self.own_keys(fi, ob, obj_end) if obj_end > 0 else set()
            if obj_end < 0 or set(LABEL_KEYS) & keys:
                continue  # a menu item with its own label is read elsewhere
            if plain:
                # Only in a map of handlers: no job key, two keys at least,
                # and the value is not data read off a row (s.id).
                if len(keys) < 2 or keys & dispatch or self.is_data_param(fi, top, m.group(2)):
                    continue
                # ... handed straight to a menu on screen: items={toMenuItems(x, { ... })}
                if not re.search(r"[\w-]+=\{\s*[\w$.]+\s*\((?:[^{}()]|\([^()]*\))*$", fi.masked[max(0, ob - 300):ob]):
                    continue
                va, vb = m.start(2), m.end(2)
            else:
                va = fi.masked.index("=>", m.end() - 2) + 2
                vb = expr_end(fi.masked, va, obj_end)
            hits = self.follow_handler(fi, va, vb, top)
            label = re.sub(r"([a-z])([A-Z])", r"\1 \2", key).replace("_", " ").capitalize()
            event = "action"
            hook = re.search(r"(?<![\w$.])(use[A-Z][\w$]*)\s*\(\s*$", fi.masked[max(0, ob - 60):ob])
            if hook:
                # options handed to a hook (useAutosave({ save })): the hook
                # runs it on its own, not a person's click
                words = re.sub(r"([a-z])([A-Z])", r"\1 \2", hook.group(1)[3:]).lower()
                label = f"{words.capitalize()}: {label.lower()}"
                event = "auto"
            out.append(self._row(fi, m.start(), label, event, hits))
        return out

    @staticmethod
    def is_data_param(fi, top, value):
        """A value that reads like row data, not a handler: s.id, row.name, ids."""
        last = re.split(r"\s*\??\.\s*", value.strip())[-1]
        return bool(re.search(r"(^id$|Ids?$|_ids?$|^ids$|[Nn]ame$|[Ll]abel$|[Tt]itle$|[Cc]ount$|^type$|^kind$|^status$)", last))

    def own_keys(self, fi, ob, end):
        """The keys an object literal sets itself, not those of objects inside it."""
        keys, d, k = set(), 0, ob + 1
        mk = fi.masked
        while k < end:
            c = mk[k]
            if c in "{[(":
                d += 1
            elif c in "}])":
                d -= 1
            elif d == 0:
                km = re.match(r"([A-Za-z_$][\w$]*)\s*:(?!:)", mk[k:k + 80])
                if km and not re.match(r"[\w$.]", mk[k - 1]):
                    keys.add(km.group(1))
                    k += km.end()
                    continue
            k += 1
        return keys

    def _row(self, fi, offset, label, event, hits):
        line = fi.lines.line_of(offset)
        text = fi.lines.text(line)
        needle = label if label and label in text else None
        if needle is None:
            needle = event if event in text else None
        return {
            "file": fi, "offset": offset, "line": line, "label": label or "", "event": event,
            "screen": self.screen_of(fi, offset),
            "hits": {(i, untag(d)) for i, d in hits},
            "source": f'{fi.alias}:{fi.rel} "{quote_of(text, needle)}"',
        }


def map_key(d):
    """The entry name of a map tag #key or #key@job."""
    return d[1:].split("@", 1)[0]


def untag(d):
    """A job with any map tag taken off: #key@job -> job, #key -> None."""
    if d and d.startswith("#"):
        return d.split("@", 1)[1] if "@" in d else None
    return d


def call_paren(mk, k):
    """Offset of the ( when a call starts at k: name(, name?.(, name<T<U>>(. Else -1."""
    n = len(mk)
    while k < n and mk[k] in " \t\n":
        k += 1
    if mk.startswith("?.", k):
        k += 2
    if k < n and mk[k] == "<":
        d = 0
        stop = min(n, k + 400)
        while k < stop:
            c = mk[k]
            if c == "<":
                d += 1
            elif c == ">" and mk[k - 1] != "=":
                d -= 1
                if d == 0:
                    k += 1
                    break
            k += 1
        else:
            return -1
        while k < n and mk[k] in " \t\n":
            k += 1
    return k if k < n and mk[k] == "(" else -1


def jsx_open_tag(fi, at, from_attr=False):
    """The JSX opening tag that holds offset at (an attribute), or that starts at at."""
    mk = fi.masked
    if from_attr:
        k = at - 1
        while k >= 0:
            c = mk[k]
            if c == "}":
                k = open_of(mk, k)
                if k < 0:
                    return None
            elif c == "<" and k + 1 < len(mk) and (mk[k + 1].isalpha()):
                break
            elif c in ">;{(" or (c == ")" and False):
                return None
            k -= 1
        if k < 0:
            return None
        start = k
    else:
        start = at
    nm = re.match(r"<([A-Za-z][\w.]*)", mk[start:start + 80])
    if not nm:
        return None
    k = start + nm.end()
    attrs = []
    while k < len(mk):
        c = mk[k]
        if c == "{":
            e = close_of(mk, k)
            if e < 0:
                return None
            k = e + 1
            continue
        if c == ">":
            break
        am = re.match(r"([A-Za-z_$][\w$-]*)\s*=\s*", mk[k:k + 200])
        if am and (k == 0 or not re.match(r"[\w$-]", mk[k - 1])):
            vs = k + am.end()
            if mk[vs] == "{":
                ve = close_of(mk, vs)
                attrs.append((am.group(1), vs + 1, ve))
                k = ve + 1
                continue
            if mk[vs] in "'\"":
                attrs.append((am.group(1), None, string_at(fi.src, vs)))
                k = mk.find(mk[vs], vs + 1) + 1
                continue
        k += 1
    self_closing = mk[k - 1] == "/" if k < len(mk) else True
    return {"name": nm.group(1), "start": start, "end": k, "attrs": attrs, "self_closing": self_closing}


def children_text(fi, tag):
    """The words a person sees inside an element, and the strings in its
    {code} children as a second choice."""
    mk, src = fi.masked, fi.src
    k = tag["end"] + 1
    stop = min(len(mk), k + 2500)
    nest = 0
    text, strings = [], []
    while k < stop:
        c = mk[k]
        if c == "{":
            j = close_of(mk, k)
            if j < 0:
                break
            for lm in re.finditer(r"[\"'`]([^\"'`\n]*)[\"'`]", src[k:j]):
                before = src[k:k + lm.start()].rstrip()
                if before.endswith(("=", "(", "[", "<", "className")):
                    continue  # an attribute value or a call argument
                strings.append(lm.group(1))
            k = j + 1
            continue
        if c == "<":
            if mk[k + 1:k + 2] == "/":
                if nest == 0:
                    break
                nest -= 1
                e = mk.find(">", k)
                k = e + 1 if e > 0 else stop
                continue
            inner = jsx_open_tag(fi, k)
            if inner:
                if not inner["self_closing"]:
                    nest += 1
                k = inner["end"] + 1
                continue
        text.append(src[k])
        k += 1
    return re.sub(r"\s+", " ", "".join(text)).strip(), strings


def looks_like_classes(text):
    words = text.split()
    styled = [w for w in words if re.fullmatch(r"[a-z0-9:\[\]/.%!-]+", w) and ("-" in w or ":" in w)]
    return bool(words) and len(styled) >= max(1, len(words) / 2)


def handler_word(fi, handler):
    """The name of the first function a handler calls: () => void add(r) -> Add."""
    if not handler:
        return None
    text = fi.masked[handler[0]:handler[1]]
    for m in re.finditer(r"(?<![\w$.])([a-zA-Z_$][\w$]*)(?:\s*\??\.\s*([a-zA-Z_$][\w$]*))?\s*\(", text):
        name = m.group(2) or m.group(1)
        if name in ("void", "await", "async", "if", "return", "preventDefault", "stopPropagation"):
            continue
        if m.group(1) in ("e", "ev", "event") and m.group(2) in ("preventDefault", "stopPropagation"):
            continue
        return re.sub(r"([a-z])([A-Z])", r"\1 \2", name).capitalize()
    m = re.fullmatch(r"\s*([a-zA-Z_$][\w$]*)\s*", text)
    if m:
        return re.sub(r"([a-z])([A-Z])", r"\1 \2", re.sub(r"^on(?=[A-Z])", "", m.group(1))).capitalize()
    return None


def attr_label(fi, tag, wants):
    for want in wants:
        for name, va, vb in tag["attrs"]:
            if name != want:
                continue
            if va is None:
                if str(vb).strip() and not looks_like_classes(str(vb)):
                    return str(vb).strip()
            else:
                # a compared value is a test, not a label: mode === "add" ? "Add to List" : ...
                code = re.sub(r"[!=]==?\s*([\"'`])[^\"'`]*\1|([\"'`])[^\"'`]*\2\s*[!=]==?", " ", fi.src[va:vb])
                texts = re.findall(r"[\"'`]([^\"'`]*)[\"'`]", code)
                texts = [re.sub(r"\$\{[^}]*\}", "", t).strip() for t in texts]
                texts = [t for t in texts if re.search(r"[A-Za-z]", t) and not looks_like_classes(t)]
                if texts:
                    return " / ".join(dict.fromkeys(texts))
    return None


def tag_label(fi, tag, event, handler=None):
    got = seen_label(fi, tag, event)
    if got:
        return got
    word = handler_word(fi, handler)
    if word:
        return word
    word = re.sub(r"^on", "", event)
    return re.sub(r"([a-z])([A-Z])", r"\1 \2", word)


def seen_label(fi, tag, event):
    """The control's name from words a person sees on it (its text, its
    label, its hover text), or None. Never a guess from the handler."""
    got = attr_label(fi, tag, LABEL_ATTRS)
    if got:
        return got
    if not tag["self_closing"]:
        text, strings = children_text(fi, tag)
        if re.search(r"[A-Za-z]", text) and not looks_like_classes(text):
            return text[:60].strip()
        lits = []
        for lit in strings:
            lit = re.sub(r"\s+", " ", re.sub(r"\$\{[^}]*\}", "", lit)).strip()
            if re.search(r"[A-Za-z]", lit) and not looks_like_classes(lit):
                lits.append(lit[:60])
        # {busy ? "Saving…" : "Save"}: the busy text is not the control's name
        idle = [t for t in lits if not t.endswith(("…", "..."))]
        lits = idle or lits
        if lits:
            # {stopped ? "Resume" : "Pause"}: the control shows one or the other
            return " / ".join(list(dict.fromkeys(lits))[:3])
        if event == "onSubmit":
            # a form: the text of its submit button
            m = re.search(r"type=[\"']submit[\"']", fi.masked[tag["end"]:tag["end"] + 4000])
            if m:
                at = fi.masked.rfind("<", tag["end"], tag["end"] + m.start())
                inner = jsx_open_tag(fi, at) if at >= 0 else None
                if inner and not inner["self_closing"]:
                    sub, subs = children_text(fi, inner)
                    if re.search(r"[A-Za-z]", sub):
                        return sub[:60]
    return attr_label(fi, tag, HINT_ATTRS)
