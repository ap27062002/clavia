"""List the read limits and page sizes in the code a change touches. Input for the scale finder.

Run:  python3 find_limits.py <book-dir> <slice-dir> [--alias be=/path/to/backend] [--also <file> ...]

It takes every code file cited on the pages of the touched actions and their things
(the source quotes), and every file in the slice's today.md section 3 (the code check-today read), and lists each line that sets a read limit or a page size,
with the table it reads when the file says so. Writes <slice-dir>/limits.md.
A script finds the numbers. The scale finder judges which ones matter.
"""
import argparse
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
from common import SRC, all_touched, md, parse, read_cases, read_change, sections  # noqa: E402

LIMIT = re.compile(r"""(?i)["']?\b(limit|page_?size|pagesize|max_?rows|max_?results|batch_?size|take|top|first)\b["']?\s*[:=]\s*(\d{2,6})""")
TABLE = re.compile(r""""(?:object_type|objectType|entity|table)"\s*:\s*"([\w.-]+)\"""")
PAGING = re.compile(r"(?i)keyset|cursor|next_?page|has_?more|\\bwhile\\b|\\bloop\\b|pageToken")


def cited_files(B, actions, aliases):
    files = {}
    rels = set()
    for a in actions:
        x = B["actions"].get(a)
        if x:
            rels.add(x["rel"])
            t = B["things"].get(x["thing"])
            if t:
                rels.add(t["rel"])
    for rel in rels:
        for m in SRC.finditer(B["files"][rel]):
            alias, path = m.group(1), m.group(2)
            root = aliases.get(alias)
            if root:
                p = os.path.abspath(os.path.join(root, path))
                if os.path.isfile(p):
                    files.setdefault(p, set()).add(rel)
    return files


NEAR = 40   # a limit this many lines from a line an action page cites is on that action's path


def action_lines(B, actions, aliases):
    """{abs file: {action: [cited lines]}}: the code lines each touched action's own page cites, found by
    looking for each quote in its file (a source names no line)."""
    out, text = {}, {}
    for a in actions:
        x = B["actions"].get(a)
        if not x:
            continue
        for m in SRC.finditer(B["files"][x["rel"]]):
            root = aliases.get(m["alias"])
            p = os.path.abspath(os.path.join(root, m["path"])) if root else ""
            if not os.path.isfile(p):
                continue
            if p not in text:
                with open(p, errors="replace") as f:
                    text[p] = f.read().splitlines()
            out.setdefault(p, {}).setdefault(a, []).extend(
                n for n, ln in enumerate(text[p], 1) if m["quote"] in ln)
    return out


def runs_for(path, line, cited):
    """Which touched action runs this limit line (e2e2.34: limits.md had about 660 rows and no way to tell).
    'yes: <action>' when the action's page cites a line within NEAR lines; 'same file: <action>' when it cites
    the file only further away; 'not shown' when no action page cites the file (a thing page, today.md, --also)."""
    by_action = cited.get(os.path.abspath(path), {})
    near = sorted(a for a, ls in by_action.items() if any(abs(line - n) <= NEAR for n in ls))
    if near:
        return "yes: " + ", ".join(near)
    if by_action:
        return "same file: " + ", ".join(sorted(by_action))
    return "not shown"


def today_files(slice_dir, aliases):
    """The code files in today.md section 3 ("Code read"), the files check-today's reader opened,
    including ones it added by hand (a called automation, a store writer)."""
    p = os.path.join(slice_dir, "today.md")
    if not os.path.isfile(p):
        return []
    body = dict(sections(open(p, errors="replace").read())).get("3. Code read", "")
    out = []
    for tb in md.tables(body):
        for r in tb["rows"]:
            m = re.match(r"\s*`?([a-z][\w-]*):([^\s`|]+)", r.get("file", ""))
            if m and aliases.get(m.group(1)):
                f = os.path.join(aliases[m.group(1)], m.group(2))
                if os.path.isfile(f):
                    out.append(os.path.abspath(f))
    return out


def scan(path):
    try:
        lines = open(path, errors="replace").read().splitlines()
    except OSError:
        return []
    out = []
    for i, ln in enumerate(lines):
        m = LIMIT.search(ln)
        if not m:
            continue
        n = int(m.group(2))
        if n < 50:          # a limit of 1 or 10 is a lookup, not a read that can miss rows
            continue
        lo, hi = max(0, i - 20), min(len(lines), i + 20)
        near = " ".join(lines[lo:hi])
        tm = TABLE.search(near)
        out.append({"line": i + 1, "number": n, "reads": tm.group(1) if tm else "unknown",
                    "paging": "yes" if PAGING.search(near) else "no", "quote": ln.strip()[:80]})
    return out


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("book")
    ap.add_argument("slice_dir")
    ap.add_argument("--alias", action="append", default=[], help="name=path, overrides the book's alias table")
    ap.add_argument("--also", action="append", default=[], help="another code file to scan")
    a = ap.parse_args(argv)
    B = parse(a.book)
    aliases = dict(B["aliases"])
    for kv in a.alias:
        k, v = kv.split("=", 1)
        aliases[k] = os.path.expanduser(v)
    chg = read_change(os.path.join(a.slice_dir, "chg.md"))
    cp = os.path.join(a.slice_dir, "cases.md")
    touched = all_touched(B, chg, read_cases(cp) if os.path.exists(cp) else None)
    files = cited_files(B, touched, aliases)
    for p in today_files(a.slice_dir, aliases):     # files the check-today reader read (today.md section 3)
        files.setdefault(p, set()).add("today.md")
    for p in a.also:
        files.setdefault(os.path.abspath(p), set()).add("--also")
    cited = action_lines(B, touched, aliases)
    rows = []
    for p in sorted(files):
        for r in scan(p):
            r["runs"] = runs_for(p, r["line"], cited)
            rows.append((p, r))
    order = {"yes": 0, "same file": 1, "not shown": 2}
    rows.sort(key=lambda pr: order[pr[1]["runs"].split(":")[0]])     # rows on a touched action's path first
    counts = {k: sum(1 for _, r in rows if r["runs"].split(":")[0] == k) for k in order}
    rev = {os.path.abspath(v): k for k, v in aliases.items()}
    slice_id = "slice." + os.path.basename(os.path.abspath(a.slice_dir)).replace("slice.", "", 1)
    out = ["---", f"slice: {slice_id}", "kind: limits", "---", "", "# Read limits in the code this change touches", "",
           f"Made by find_limits.py from {len(files)} code files cited on the pages of: {', '.join(touched)}, and read in today.md section 3.",
           "A row is a candidate only. The scale finder judges if the number can decide something wrong.",
           f"Touched action runs it: yes {counts['yes']}, same file {counts['same file']}, not shown {counts['not shown']}. "
           f"'yes' means a touched action's page cites a line within {NEAR} lines; read those rows first. "
           "A 'not shown' row matters only when you can trace a call from a touched action to it.", "",
           "| file | line | number | reads | loop words near it | touched action runs it | quote |",
           "|---|---|---|---|---|---|---|"]
    for p, r in rows:
        short = p
        for root, alias in sorted(rev.items(), key=lambda kv: -len(kv[0])):
            if p.startswith(root.rstrip("/") + "/"):
                short = f"{alias}:{os.path.relpath(p, root)}"
                break
        q = r["quote"].replace("|", "\\|")
        out.append(f"| {short} | {r['line']} | {r['number']} | {r['reads']} | {r['paging']} | {r['runs']} | `{q}` |")
    if not rows:
        out.append("| none | n/a | n/a | n/a | n/a | n/a | no limit found in the cited files |")
    with open(os.path.join(a.slice_dir, "limits.md"), "w") as fh:
        fh.write("\n".join(out) + "\n")
    print(f"code files: {len(files)}  limit lines: {len(rows)}  wrote {os.path.join(a.slice_dir, 'limits.md')}")


if __name__ == "__main__":
    main()
