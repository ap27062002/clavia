"""Closed lists: string unions, enums and keyed registries in the frontend,
and pick lists and one-of shapes in the saved object definitions."""
import os
import re

from tsread import kebab, quote_of, slug


def _union_members(fi, name):
    """[(value, offset)] when `export type name =` is only string literals."""
    m = re.search(r"\bexport\s+type\s+%s\s*=" % re.escape(name), fi.masked)
    if not m:
        return None
    start = m.end()
    rest = fi.masked[start:]
    stop = re.search(r"\n(?!\s*(\|))\S", rest)
    end = start + (stop.start() if stop else len(rest))
    body_m = fi.masked[start:end]
    if re.sub(r"['\"`]\s*['\"`]|[|\s;]", "", body_m):
        return None  # something other than literals and pipes
    out = []
    k = start
    while k < end:
        c = fi.masked[k]
        if c in "'\"":
            close = fi.masked.find(c, k + 1)
            if close < 0 or close > end:
                break
            out.append((fi.src[k + 1:close], k))
            k = close + 1
            continue
        k += 1
    return out


def _enum_members(fi, name):
    m = re.search(r"\bexport\s+(?:const\s+)?enum\s+%s\s*\{" % re.escape(name), fi.masked)
    if not m:
        return None
    from tsread import close_of
    open_b = m.end() - 1
    close = close_of(fi.masked, open_b)
    out = []
    for mm in re.finditer(r"([A-Za-z_$][\w$]*)\s*(?:=\s*(['\"]))?", fi.masked[open_b + 1:close]):
        at = open_b + 1 + mm.start()
        if fi.masked[at - 1:at] not in ("{", ",", "\n", " ", "\t"):
            continue
        prev = fi.masked[open_b + 1:at].rstrip()
        if prev and not prev.endswith(","):
            continue
        value = mm.group(1)
        if mm.group(2):
            q = open_b + 1 + mm.end() - 1
            value = fi.src[q + 1:fi.masked.find(mm.group(2), q + 1)]
        out.append((value, at))
    return out


def _record_members(fi, name):
    """[(key, offset)] for the top-level keys of `export const name = {`."""
    m = re.search(r"\bexport\s+const\s+%s\b[^=\n]*=\s*\{" % re.escape(name), fi.masked)
    if not m:
        return None
    from tsread import close_of
    open_b = m.end() - 1
    close = close_of(fi.masked, open_b)
    out = []
    depth = 0
    k = open_b + 1
    src_lines = fi.src[open_b + 1:close].split("\n")
    for li, line in enumerate(fi.masked[open_b + 1:close].split("\n")):
        if depth == 0:
            # the masked line blanks string keys; read the key from the source line
            km = None if line.strip().startswith(("/", "*")) or not line.strip() else re.match(r"\s*(['\"]?)([\w.$:-]+)\1\s*:\s*(-?\d+)?\s*,?\s*$|\s*(['\"]?)([\w.$-]+)\4\s*:", src_lines[li])
            if km:
                g = 2 if km.group(2) else 5
                at = k + km.start(g)
                key = fi.src[at:at + len(km.group(g))]
                # a code table, "trigger:fills_out_form": 2: keep the number
                out.append((key, at, int(km.group(3))) if km.group(3) else (key, at))
        for c in line:
            if c in "{[(":
                depth += 1
            elif c in "}])":
                depth -= 1
        k += len(line) + 1
    return out


def frontend_kinds(F, cfg):
    kc = cfg.get("kinds") or {}
    rows = []
    used_names = {}

    def add_list(list_name, fi, members, how):
        if list_name in ("kind", "type", "op", "operator", "step", "trigger", "mode", "status", "type-id"):
            stem = kebab(re.sub(r"\.\w+$", "", os.path.basename(fi.rel)))
            list_name = stem if stem.endswith(list_name) else f"{stem}-{list_name}"
        base = slug(list_name, reserved=(), fallback="list")
        name = base
        if name in used_names and used_names[name] != (fi.rel, how):
            name = slug(base + "-" + re.sub(r"\.\w+$", "", os.path.basename(fi.rel)), fallback="list")
        used_names[name] = (fi.rel, how)
        seen = set()
        for member in members:
            value, at = member[0], member[1]
            vid = slug(value, fallback="v")
            n = 2
            while vid in seen:
                vid = f"{slug(value, fallback='v')}-{n}"
                n += 1
            seen.add(vid)
            line = fi.lines.line_of(at)
            row = {
                "list": name, "value": value, "id": f"kind.{name}.{vid}",
                "from": f"{how}",
                "source": f'{F.alias}:{fi.rel} "{quote_of(fi.lines.text(line), value)}"',
            }
            if len(member) > 2:
                row["code"] = member[2]
            rows.append(row)

    picked = set()
    for item in kc.get("lists", []):
        path = os.path.normpath(os.path.join(F.root, item["file"]))
        fi = F.files.get(path)
        if not fi:
            continue
        for kind, reader in (("union", _union_members), ("enum", _enum_members), ("record", _record_members)):
            members = reader(fi, item["export"])
            if members:
                add_list(item.get("list") or kebab(item["export"]), fi, members, f"{kind} {item['export']}")
                picked.add((path, item["export"]))
                break

    pattern = kc.get("auto_name_pattern")
    if pattern:
        name_re = re.compile(pattern)
        min_members = kc.get("auto_min_members", 3)
        min_refs = kc.get("auto_min_refs", 2)
        skip_files = re.compile(kc["auto_skip_files"]) if kc.get("auto_skip_files") else None
        cands = []
        for fi in sorted(F.files.values(), key=lambda f: f.rel):
            if skip_files and skip_files.search(fi.rel):
                continue
            for m in re.finditer(r"\bexport\s+(?:type|(?:const\s+)?enum)\s+(\w+)", fi.masked):
                name = m.group(1)
                if (fi.path, name) in picked or not name_re.search(name):
                    continue
                members = _union_members(fi, name) or _enum_members(fi, name)
                if members and len(members) >= min_members:
                    cands.append((fi, name, members))
        texts = {f.path: f.masked for f in F.files.values()}
        for fi, name, members in cands:
            word = re.compile(r"\b%s\b" % re.escape(name))
            refs = sum(1 for p, t in texts.items() if p != fi.path and word.search(t))
            if refs >= min_refs:
                add_list(kebab(name), fi, members, f"union {name}")
    return rows


def _walk_schema(node, path, out, depth=0):
    """Yield (path, prop name, prop schema) for every nested property."""
    if depth > 10 or not isinstance(node, dict):
        return
    for alt in ("oneOf", "anyOf", "allOf"):
        for sub in node.get(alt) or []:
            _walk_schema(sub, path, out, depth + 1)
    props = node.get("properties")
    if isinstance(props, dict):
        for k, v in props.items():
            out.append((path, k, v, node))
            if isinstance(v, dict):
                if v.get("type") == "array" or "items" in v:
                    _walk_schema(v.get("items") or {}, f"{path}.{k}[]", out, depth + 1)
                _walk_schema(v, f"{path}.{k}", out, depth + 1)
    elif node.get("type") == "array" and isinstance(node.get("items"), dict) and depth == 0:
        _walk_schema(node["items"], path + "[]", out, depth + 1)


def backend_kinds(objects, thing_of, cfg):
    """Pick lists on every single-select field (an enum, or a one-of of consts), and the `const`
    values that tell the shapes of a one-of apart. A field is a pick list by its schema, not by its
    name: a `status` or `priority` list is as closed as a `type` one (#214). The config may still
    narrow it with kinds.backend_field_pattern."""
    kc = cfg.get("kinds") or {}
    field_re = re.compile(kc.get("backend_field_pattern", ""))
    rows = []
    seen_lists = {}
    for table, info in sorted(objects.items()):
        jf = info["file"]
        thing = thing_of(table)
        for field, schema in sorted(info["props"].items()):
            if not isinstance(schema, dict):
                continue
            field_line = jf.find_line(f'"{field}": {{') or 1
            values = []
            if field_re.search(field):
                for o in schema.get("oneOf") or []:
                    if isinstance(o, dict) and "const" in o and isinstance(o["const"], str):
                        values.append(o["const"])
                for e in schema.get("enum") or []:
                    if isinstance(e, str):
                        values.append(e)
            lst = slug(f"{thing}-{field}", fallback="list")
            seen = set()
            for v in values:
                line = jf.find_line(f'"{v}"', field_line) or field_line
                vid = slug(v, fallback="v")
                if vid in seen:
                    continue
                seen.add(vid)
                rows.append({"list": lst, "value": v, "id": f"kind.{lst}.{vid}", "from": f"pick list {table}.{field}",
                             "source": jf.source(line, v)})
            # one-of shapes told apart by a const property
            found = []
            _walk_schema(schema, field, found)
            groups = {}
            for path, prop, sub, parent in found:
                if isinstance(sub, dict) and isinstance(sub.get("const"), str) and prop not in ("dialect_version",):
                    groups.setdefault((path, prop), []).append(sub["const"])
            for (path, prop), vals in sorted(groups.items()):
                if len(set(vals)) < 2:
                    continue
                lst2 = slug(f"{thing}-{field}-{prop}", fallback="list")
                seen = seen_lists.setdefault(lst2, set())  # the same list met at two depths
                for v in vals:
                    vid = slug(v, fallback="v")
                    if vid in seen:
                        continue
                    seen.add(vid)
                    line = jf.find_line(f'"const": "{v}"', field_line) or field_line
                    rows.append({"list": lst2, "value": v, "id": f"kind.{lst2}.{vid}",
                                 "from": f"one-of {table}.{path}.{prop}", "source": jf.source(line, v)})
    return rows


# ------------------------------------------------- lists in backend code

CODE_LIST = re.compile(r"(?:\bdef|\bconst|\blet|\bvar|\bfinal)\s+(?:[\w<>, ]+\s+)?([A-Za-z_]\w*)\s*=\s*\[([^\]]{0,6000})\]")


def _code_lists(text):
    """[(name, [(value, code or None)])] for list and map literals of strings
    in code: def KINDS = ['email', 'wait'] or def TYPE_OF = ['a': 1, 'b': 2]."""
    out = []
    for m in CODE_LIST.finditer(text):
        body = m.group(2).replace("\\n", " ")
        pairs = re.findall(r"['\"]([^'\"\\]{1,80})['\"]\s*:\s*(-?\d+)", body)
        if pairs and len(pairs) >= 3:
            out.append((m.group(1), [(k, int(v)) for k, v in pairs]))
            continue
        items = re.findall(r"['\"]([^'\"\\]{1,80})['\"]", body)
        rest = re.sub(r"['\"][^'\"\\]{1,80}['\"]|[\s,]", "", body)
        if len(items) >= 3 and not rest:
            out.append((m.group(1), [(v, None) for v in items]))
    return out


def code_list_kinds(rows, automations, cfg):
    """Values that a list in automation code adds to a closed list the reader
    already has: the backend's KINDS = [...] holds a flow step kind the
    frontend union lacks. A code list joins a known list when most of the
    known list's values are in it."""
    kc = cfg.get("kinds") or {}
    share = kc.get("code_list_share", 0.8)
    lists = {}
    for r in rows:
        # only lists read from frontend code; a saved pick list is closed by its schema
        if not r.get("from", "").startswith(("pick list", "one-of")):
            lists.setdefault(r["list"], {})[r["value"]] = r
    added = []
    for aid in sorted(automations):
        a = automations[aid]
        for n in a.nodes:
            code = (n.get("inputs") or {}).get("code")
            if not isinstance(code, str) or "[" not in code:
                continue
            for name, members in _code_lists(code):
                vals = {v for v, _c in members}
                for lst, have in sorted(lists.items()):
                    if len(have) < kc.get("code_list_min_values", 8):
                        continue
                    common = vals & set(have)
                    extra = vals - set(have)
                    if len(common) < max(3, share * len(have)) or len(extra) > max(1, len(have) // 10):
                        continue  # not the same list: too few shared, or too many new values
                    for v, c in members:
                        if c is not None and v in have and "code" not in have[v]:
                            have[v]["code"] = c
                        if v in have:
                            continue
                        line = a.file.find_line(f"'{v}'") or a.file.find_line(f'\\"{v}\\"') or a.file.find_line(v)
                        vid = slug(v, fallback="v")
                        row = {"list": lst, "value": v, "id": f"kind.{lst}.{vid}",
                               "from": f"code list {name} in {a.name}",
                               "source": a.file.source(line, v) if line else a.source()}
                        if c is not None:
                            row["code"] = c
                        have[v] = row
                        added.append(row)
    return added
