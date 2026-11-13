"""Small markdown reader shared by every script.

It knows four things only: front matter, headings, pipe tables, fenced blocks.
"""
import os
import re


def walk(root, skip=("templates",)):
    for d, subdirs, names in os.walk(root):
        subdirs[:] = sorted(s for s in subdirs if s not in skip and not s.startswith("."))
        for n in sorted(names):
            if n.endswith(".md"):
                yield os.path.join(d, n)


def front_matter(text):
    """Flat YAML-ish front matter. Lists as [a, b]. Indented lines are joined to the key above."""
    m = re.match(r"---\n(.*?)\n---\n", text, re.S)
    out = {}
    if not m:
        return out
    key = None
    for line in m.group(1).splitlines():
        if re.match(r"^[A-Za-z_][\w-]*:", line):
            k, v = line.split(":", 1)
            key = k.strip()
            v = v.split(" #")[0].strip()
            out[key] = v
        elif key and line.startswith("  "):
            out[key] = (out[key] + "\n" + line.strip()).strip()
    return out


def as_list(v):
    v = (v or "").strip()
    if v.startswith("[") and v.endswith("]"):
        return [x.strip().strip('"\'') for x in v[1:-1].split(",") if x.strip()]
    return [v] if v and v != "none" else []


def option_readings(v):
    """Every way an options cell can be read, split_options' reading first. A list splits on ' | ' or on ';',
    and only where the separator sits outside brackets: '(recommended; ours)' and '[todo; done]' never split,
    and never pick the separator. When both sit outside brackets, the cell reads both ways, and a script cannot
    tell which the writer meant: 'show the a | b filter; hide the filter' is a ';' list, and 'refuse | delete it;
    clear the links' is a ' | ' list. So a check asks whether any reading holds: the pick is one whole option, or
    an option is marked (recommended). The one reader of an options cell: every check and script imports it,
    so no two read one cell two ways."""
    v = (v or "").strip()
    if v.startswith("[") and v.endswith("]"):
        v = v[1:-1]

    def split(sep):
        out, depth, buf = [], 0, ""
        for ch in v:
            if ch in "([":
                depth += 1
            elif ch in ")]" and depth:
                depth -= 1
            if ch == sep and depth == 0:
                out.append(buf.strip())
                buf = ""
            else:
                buf += ch
        out.append(buf.strip())
        return [o for o in out if o]

    depth, top = 0, ""
    for ch in v:    # the text outside brackets picks the separator, as it alone splits
        if ch in "([":
            depth += 1
        elif ch in ")]" and depth:
            depth -= 1
            continue
        top += ch if depth == 0 else ""
    seps = (["|"] if " | " in top else []) + ([";"] if ";" in top else [])
    return [split(s) for s in seps] or [split(";")]


def split_options(v):
    """The options of a question or a decision: ' | ' when the list uses it outside brackets, else ';'. A check
    that asks whether a pick is one of the options reads option_readings, as a cell may read two ways."""
    return option_readings(v)[0]


def split_row(line):
    # honour \| as an escaped pipe inside a cell
    line = line.strip()
    if line.startswith("|"):
        line = line[1:]
    if line.endswith("|") and not line.endswith("\\|"):
        line = line[:-1]
    cells = re.split(r"(?<!\\)\|", line)
    return [c.strip().replace("\\|", "|") for c in cells]


def join_row(cells):
    """The one way back from split_row: a table line, with a pipe inside a cell written as \\|."""
    return "| " + " | ".join(c.replace("|", "\\|") for c in cells) + " |"


def tables(text):
    """Yield dicts: {heading, header, rows[list of dict], bad[list of (line, raw)], line}.
    heading = the chain of #..#### headings above the table."""
    lines = text.splitlines()
    cur = {}
    in_fence = False
    i = 0
    while i < len(lines):
        ln = lines[i]
        if ln.startswith("```"):
            in_fence = not in_fence
        if not in_fence:
            hm = re.match(r"^(#{1,4}) (.*)", ln)
            if hm:
                lvl = len(hm.group(1))
                cur = {k: v for k, v in cur.items() if k < lvl}
                cur[lvl] = hm.group(2).strip()
        if not in_fence and ln.startswith("|") and i + 1 < len(lines) and re.match(r"^\|\s*:?-{2,}", lines[i + 1]):
            header = [h.strip().lower() for h in split_row(ln)]
            start = i
            i += 2
            rows, bad = [], []
            while i < len(lines) and lines[i].startswith("|"):
                cells = split_row(lines[i])
                if len(cells) != len(header):
                    bad.append((i + 1, lines[i]))
                    cells = (cells + [""] * len(header))[: len(header)]
                rows.append(dict(zip(header, cells), _line=i + 1))
                i += 1
            yield {"heading": dict(cur), "header": header, "rows": rows, "bad": bad, "line": start + 1}
            continue
        i += 1


def fenced(text, kind):
    """Yield (dict, offset) for ```kind blocks with key: value lines and '- ' list items. A value is the whole
    line: ' #' starts no comment here, as a value may name a PR or an issue ('as built in #455')."""
    for m in re.finditer(r"```" + re.escape(kind) + r"\n(.*?)```", text, re.S):
        d, key = {}, None
        for line in m.group(1).splitlines():
            km = re.match(r"^([a-z_]+):\s?(.*)$", line)
            if km:
                key = km.group(1)
                d[key] = km.group(2).strip()
            elif key and line.strip().startswith("- "):
                d[key] = (d[key] + "\n" + line.strip()[2:]).strip()
        yield d, m.start()
