"""Shared reading and writing for design-loop's scripts.

Nothing here judges a design. It only reads the book's action page and the app's
code for precedent, and checks the shape of what the designer wrote. An agent
still decides which state is real and which pattern fits (LINE.md rule 3:
"scripts count, agents judge").
"""
import json
import os
import re

# The 4 states every screen must answer for, the book rules "Nothing is built until
# the book is ready", point 6. A row for each must exist in design-states.md,
# or the review step refuses.
BASE_STATES = ["normal", "empty", "error", "deleted-item"]

STATE_LABEL = {
    "normal": "normal — the happy path",
    "empty": "empty — nothing to show yet",
    "error": "error — the action was refused or failed, with the reason shown",
    "deleted-item": "deleted-item — a thing this screen names has been deleted or archived",
}

RULE_BLOCK_RE = re.compile(r"```rule\n(.*?)\n```", re.S)
SECTION_RE = re.compile(r"^## (\d+)\. (.+)$", re.M)
TABLE_ROW_RE = re.compile(r"^\|(.+)\|\s*$")


def read(path):
    with open(path, encoding="utf-8") as f:
        return f.read()


def write(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        f.write(text)


def front_matter(text):
    m = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    out = {}
    if not m:
        return out
    for line in m.group(1).splitlines():
        if ":" not in line:
            continue
        k, _, v = line.partition(":")
        v = v.strip()
        if v.startswith("[") and v.endswith("]"):
            v = [x.strip() for x in v[1:-1].split(",") if x.strip()]
        out[k.strip()] = v
    return out


def section(text, number, title):
    """Return the body text of '## <number>. <title>', up to the next '## '."""
    pat = re.compile(
        r"^## %s\. %s\n(.*?)(?=^## |\Z)" % (re.escape(str(number)), re.escape(title)),
        re.M | re.S,
    )
    m = pat.search(text)
    return m.group(1) if m else ""


def table_rows(body):
    """Parse a markdown table body into a list of row-cell lists. Skips the
    header and the separator row."""
    rows = []
    lines = [l for l in body.splitlines() if l.strip().startswith("|")]
    for line in lines[2:] if len(lines) > 1 else []:
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        rows.append(cells)
    return rows


def parse_rules(text):
    """Every ```rule block as a dict of its key: value lines."""
    out = []
    for block in RULE_BLOCK_RE.findall(text):
        d = {}
        for line in block.splitlines():
            if ":" not in line:
                continue
            k, _, v = line.partition(":")
            d[k.strip()] = v.strip()
        out.append(d)
    return out


def find_action_file(book_dir, action_id):
    """Search <book_dir> for the page whose front matter id == action_id."""
    for root, _dirs, files in os.walk(book_dir):
        for name in files:
            if not name.endswith(".md"):
                continue
            path = os.path.join(root, name)
            text = read(path)
            fm = front_matter(text)
            if fm.get("id") == action_id and fm.get("kind") == "action":
                return path, text
    return None, None


def load_json(path):
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def dump_json(path, data):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, sort_keys=True)
        f.write("\n")


def md_table(header, rows):
    out = ["| " + " | ".join(header) + " |", "|" + "|".join(["---"] * len(header)) + "|"]
    for row in rows:
        out.append("| " + " | ".join(str(c) for c in row) + " |")
    return "\n".join(out) + "\n"
