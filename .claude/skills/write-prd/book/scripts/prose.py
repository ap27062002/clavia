"""Two checks on the words between the tables.

copies(files): a sentence written as prose on one page that is the same as, or a near copy of,
    a sentence on another page. Rule sentences count as prose. The fix is to keep the sentence on its
    one home and write `see <rule id>` everywhere else.
counts(files, pages): a number in prose ("nine kinds (a, b, c)") that does not match the list it names.

Run: python3 prose.py   (self test)
"""
import re
from collections import defaultdict

MIN_WORDS = 8        # shorter sentences are too plain to call a copy
# A clause cut off at ';' is judged alone only when it has this many plain words. A short status tail
# ('; the email is not built yet') rightly repeats on many pages (#243). A whole sentence needs only MIN_WORDS.
MIN_CLAUSE = 12
NEAR = 0.7           # share of the shorter sentence's 3-word runs found in the longer one
NUMBERS = {w: i for i, w in enumerate("zero one two three four five six seven eight nine ten eleven twelve "
                                      "thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty".split())}
SMALL = set("a an the any then shall will is are be to of it its".split())
NUM = r"(?:\d+|" + "|".join(NUMBERS) + r")"


def _body(text):
    return re.sub(r"\A---\n.*?\n---\n", "", text, flags=re.S)


def prose_lines(text):
    """(line number, line) for prose: not front matter, fences, headings, tables or 'None:' answers."""
    fence = False
    off = text.count("\n", 0, len(text) - len(_body(text)))
    for n, ln in enumerate(_body(text).splitlines(), start=off + 1):
        if ln.startswith("```"):
            fence = not fence
            continue
        s = ln.strip()
        if fence or not s or s.startswith(("#", "|", "None:", "<!--")):
            continue
        yield n, ln


def sentences(line):
    """(text, cut) for each part of the line judged alone: a whole sentence, or a clause cut at ';' (cut True)."""
    line = re.sub(r"\*\*", "", line)
    line = re.sub(r"^\s*(?:[-*]|\d+\.)\s+", "", line)
    out = []
    for s in re.split(r"(?<=[.!?])\s+", line):
        parts = [c for c in re.split(r"(?<=;)\s+", s) if c.strip()]
        out += [(c, len(parts) > 1) for c in parts]
    return out


def words(s):
    s = re.sub(r"`[^`]*`", " ", s)
    s = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", s)
    s = re.sub(r"[a-z0-9-]+(?:\.[a-z0-9-]+)+(?:~[a-z0-9.-]+)?", " ", s.lower())  # ids are pointers, not words
    # small words and endings carry no meaning here; dropping them finds a copy with a few words changed
    return [re.sub(r"(?<=[a-z]{3})(?:es|s|ed|ing|e)$", "", w) for w in re.findall(r"[a-z0-9]+", s) if w not in SMALL]


def plain_count(s):
    """The words of a sentence as a person reads them: small words count; code, ids, paths and link targets do not."""
    s = re.sub(r"`[^`]*`", " ", s)
    s = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", s)
    return len([w for w in s.split() if re.search(r"[A-Za-z0-9]", w) and not re.search(r"\w[./]\w", w)])


def runs(w):
    return {tuple(w[i:i + 3]) for i in range(len(w) - 2)}


def copies(files, skip_pair=None):
    """skip_pair(rel_a, rel_b) True: copies between these 2 pages are allowed (each decision page stands alone)."""
    items = []
    for rel, t in files.items():
        for n, ln in prose_lines(t):
            for s, cut in sentences(ln):
                w = words(s)
                if len(w) >= MIN_WORDS and (not cut or plain_count(s) >= MIN_CLAUSE):
                    items.append((rel, n, s.strip(), runs(w)))
    index = defaultdict(set)
    for i, it in enumerate(items):
        for g in it[3]:
            index[g].add(i)
    found = []
    for i, (rel, n, s, g) in enumerate(items):
        shared = defaultdict(int)
        for x in g:
            for j in index[x]:
                if j > i and items[j][0] != rel and not (skip_pair and skip_pair(rel, items[j][0])):
                    shared[j] += 1
        for j, c in shared.items():
            if c / min(len(g), len(items[j][3])) >= NEAR:
                found.append(f"{rel}:{n} and {items[j][0]}:{items[j][1]}: '{s[:70]}'")
    return sorted(found)


def _close(text, i):
    """Index of the ')' that closes the '(' at text[i]."""
    depth = 0
    for j in range(i, len(text)):
        depth += {"(": 1, ")": -1}.get(text[j], 0)
        if depth == 0:
            return j
    return len(text)


CLAUSE = r"(?:which|who|whose|where)\s+\w"


def _split(items, cut_clauses=True):
    """The items of a list. With cut_clauses, a ', which ...' clause (or who, whose, where) tells about the
    item before it and is no item of its own (#216); the items after it are kept."""
    parts, depth, cur = [], 0, ""
    sep = ";" if ";" in re.sub(r"\([^()]*\)", "", items) else ","
    for ch in items:
        depth += {"(": 1, ")": -1}.get(ch, 0)
        if ch == sep and depth == 0:
            parts.append(cur)
            cur = ""
        else:
            cur += ch
    parts.append(cur)
    if cut_clauses:
        parts = [re.split(r",\s+" + CLAUSE, p)[0] for p in parts if not re.match(r"\s*" + CLAUSE, p)]
    parts = [re.sub(r"^\s*(?:and|or)\s+", "", p).strip() for p in parts if p.strip()]
    if len(parts) == 1:
        parts = [p for p in re.split(r"\s+(?:and|or)\s+", parts[0]) if p.strip()]
    return parts


def _value(n):
    return int(n) if n.isdigit() else NUMBERS[n.lower()]


def counts(files, pages):
    bad = []
    noun = r"((?:(?!" + NUM + r"\b)[A-Za-z][\w-]*\s+){0,3}?(?!" + NUM + r"\b)[A-Za-z][\w-]*)"
    pat = re.compile(r"(?<![\w.:-])(" + NUM + r")\s+" + noun + r"\s*(\(|:\s)", re.I)
    for rel, t in files.items():
        fm = pages.get(rel, {})
        held = [x.strip() for x in fm.get("held_by", "").strip("[]").split(",") if x.strip()]
        kind_rows = len(re.findall(r"^\| kind\.", t, re.M))
        for n, ln in prose_lines(t):
            plain = re.sub(r'"[^"]*"|`[^`]*`', "''", ln)
            for m in pat.finditer(plain):
                if m.group(3) == "(":
                    inside = plain[m.end(): _close(plain, m.end() - 1)]
                else:
                    inside = re.split(r"(?<=[^.])\.(?:\s|$)", plain[m.end():])[0]
                items = _split(inside)
                want = _value(m.group(1))
                if len(items) < 2 or want < 2:   # 'one' is mostly 'a'; a single item is an aside
                    continue
                # a count that matched when a clause was read as an item passed before #216; it still passes,
                # so no old book gets a new block
                if want != len(items) and want != len(_split(inside, cut_clauses=False)):
                    bad.append(f"{rel}:{n} says {m.group(1)} {m.group(2)} and lists {len(items)}: {items}")
            # a thing page's 'N things' is the things that hold it (front matter held_by)
            if held:
                for m in re.finditer(r"\b(" + NUM + r") things\b", plain, re.I):
                    if _value(m.group(1)) != len(held):
                        bad.append(f"{rel}:{n} says {m.group(1)} things; held_by lists {len(held)}")
            # a kinds page's bare 'N kinds' is the rows of its table
            if fm.get("kind") == "kinds":
                for m in re.finditer(r"\b(?:the|all|these) (" + NUM + r") kinds\b(?!\s*\()", plain, re.I):
                    if _value(m.group(1)) != kind_rows:
                        bad.append(f"{rel}:{n} says {m.group(1)} kinds; the table has {kind_rows}")
    # a glossary row that says 'held by N things' about a thing with held_by
    held_of = {fm.get("id"): [x for x in fm.get("held_by", "").strip("[]").split(",") if x.strip()]
               for fm in pages.values() if fm.get("kind") == "thing"}
    for rel, t in files.items():
        for ln in t.splitlines():
            if not ln.startswith("| word."):
                continue
            cells = [c.strip() for c in ln.strip("|").split("|")]
            for m in re.finditer(r"\b(" + NUM + r") things\b", ln, re.I):
                for c in cells:
                    if held_of.get(c) and _value(m.group(1)) != len(held_of[c]):
                        bad.append(f"{rel}: {cells[0]} says {m.group(1)} things; {c} is held by {len(held_of[c])}")
    return bad


if __name__ == "__main__":
    f = {"a.md": "---\nid: a\nkind: front\n---\n\nNine kinds (A, B, the C kinds, D) write one row.\n"
                 "It has two kinds (E and F).\nOne of three ways: x; y (p, q); or z.\n"
                 "The palette has 57 filters (9 hidden).\n**When** a list is deleted, **the system shall** refuse the delete and name the project.\n",
         "b.md": "---\nid: b\nkind: front\n---\n\nWhen a list is deleted, the system shall refuse the delete and name the project that uses it.\n"
                 "When a list is deleted, the system shall refuse it.\n",
         "c.md": "---\nid: c\nkind: front\n---\n\nWhen lists are deleted, the system refuses the deletes and names the project.\n",
         # a status tail of 10 words after a semicolon, on 2 pages: too short to call a copy
         "d.md": "---\nid: d\nkind: front\n---\n\nLabels show beside each task title on the board; reminder "
                 "email not built yet, waits on mail provider setup.\n",
         "e.md": "---\nid: e\nkind: front\n---\n\nProjects are listed in the side panel for each team; reminder "
                 "email not built yet, waits on mail provider setup.\n"}
    pg = {k: {"kind": "front"} for k in f}
    c = counts(f, pg)
    d = copies(f)
    print(c, d, sep="\n")
    # 'three kinds: a, b and c, which ...' lists three; the which clause is no fourth item
    assert not counts({"w.md": "Tasks have three kinds: bugs, chores, and stories, which come from the import.\n"},
                      {"w.md": {"kind": "front"}}), "a ', which' clause is counted as an item"
    # a clause in the middle: the items after it still count
    assert not counts({"w.md": "Tasks have three kinds: bug; chore, which is the default; story.\n"},
                      {"w.md": {"kind": "front"}}), "the items after a ', which' clause are lost"
    assert counts({"w.md": "Tasks have four kinds: bug; chore, which is the default; story.\n"},
                  {"w.md": {"kind": "front"}}), "a wrong count around a ', which' clause passes"
    # a whole sentence copied onto 2 pages is a copy, however few plain words it has: one word added
    # or taken away does not change the answer (#243)
    for rule in ("**When** members archive projects, **the system shall** cancel waiting reminder emails.",
                 "**When** members archive projects, **the system shall** cancel all waiting reminder emails."):
        two = {r: f"---\nid: {r[0]}\nkind: front\n---\n\n{rule}\n" for r in ("g.md", "h.md")}
        assert copies(two), f"a whole sentence on 2 pages is no copy: {rule}"
    assert len(c) == 1 and "Nine" in c[0], c
    # b.md:6 is a copy; c.md:6 is a near copy with words changed; b.md:7 is too short to judge
    assert len(d) == 3 and "a.md:10 and b.md:6" in d[0] and "a.md:10 and c.md:6" in d[1] and "b.md:6 and c.md:6" in d[2], d
    print("ok")
