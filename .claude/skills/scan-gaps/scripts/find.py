#!/usr/bin/env python3
"""Step 1: list candidate gaps.

    python3 scripts/find.py <target-book> --inventory <inventory.json>
                            [--as-built <book>-as-built] [--seed] [--out <dir>]
                            [--only <id prefix>]...

Joins the target book's ids with the code reader's inventory and the as-built book.
Writes, in <out> (default <target-book>-work/gaps/):
  candidates.json    every candidate gap, status "candidate"
  todo/<part>.json   the candidates of one book part, for its confirm agent
  gaps.md            made by join.py from the candidates and any done/<part>.json, with the joined rows:
                     <target-book>/data/gaps.json for the full list's folder, else <out>/gaps.json

A candidate is only a lead. A confirm agent reads the code and confirms or drops it.
With no code (a new app), every action is not built: find.py confirms its own rows in
done/no-code.json, since there is no code for an agent to read.
Python 3 standard library only. Reads files; starts nothing.
"""
import argparse
import datetime
import os
import re
import sys
from collections import Counter

from common import (ID_FIND, NOT_OK_QUESTIONS, NOT_OK_SUFFIX, SAVE_RULE_QUESTIONS, SAVE_RULE_SUFFIX, SEVERITIES, SRC,
                    UNPLACED, action_of, aliases, door_hits, home_feature, is_edge_rule, is_removed, is_slice_id, is_write,
                    kind_id, live_id, load_json, md, own_feature, parse, quote_found, removed_lines, renamed_ids, row,
                    rule_says, save_json, scope_folder, sections, settings, shape, thing_of, work_dir, data, list_book)
import hazards
import join
import seed


# Phrases a screen's own copy uses to claim WHEN its effect happens -- the exact words
# #832's own "the fix" step 1 names. A string naming neither, or naming words from both
# sides, makes no claim this function can judge; that is left to a person, never guessed.
_DEFERRED_WORDS = ("applies after", "takes effect after", "until you", "not until", "after you",
                    "once you")
_IMMEDIATE_WORDS = ("right away", "immediately", "takes effect immediately", "takes effect now",
                     "still the one", "as soon as you")


# The severity of an effect a door test names (LINE.md rule 5): a promised send, a lost
# record or a changed stored shape cannot be taken back; a personal-data effect is privacy.
DOOR_SEVERITY = {"sends to real people": "one-way-door", "deletes data": "one-way-door",
                 "stored data": "one-way-door", "law or privacy": "privacy"}


def _timing_claim(text):
    """'deferred', 'immediate', or None -- which way a piece of text claims an effect
    happens in time. Used to compare a screen's own copy against the rule it cites
    (#832), without relying on a person having already set `match: no`."""
    low = (text or "").lower()
    deferred = any(w in low for w in _DEFERRED_WORDS)
    immediate = any(w in low for w in _IMMEDIATE_WORDS)
    if deferred and not immediate:
        return "deferred"
    if immediate and not deferred:
        return "immediate"
    return None


# Cross-cutting concerns: ones whose SILENCE on one action of a verb is a defect when a
# sibling action of the same verb settles it, whatever the two things are. Two creates on
# different things SHOULD have different rules (an invoice is due in 30 days; a customer
# needs an email), so the pass compares these named concerns, never rule-id tails.
# Each concern has:
#   words  -- words any app uses for it; one mention in the page or a shared rule settles it
#   case   -- the other-cases row (write-prd's CASE_KINDS) that answers it, if one does
#   text_or_send -- it only applies to an action that stores text or sends something
#   writes -- it only applies to an action that stores something (write-prd's is_write) or sends something
SIBLING_CONCERNS = {
    "rollback": {"case": "part-done", "writes": True, "words": (
        "roll back", "rolled back", "rollback", "rolls back", "half-written", "half written",
        "half-finished", "half finished", "half-created", "half created",
        "part way through the write", "leaves nothing behind")},
    "duplicate": {"case": "same-time", "writes": True, "words": (
        "duplicate", "idempot", "sent twice", "pressed twice", "a repeat", "repeated create",
        "unique key", "already exists", "the same call twice")},
    "scope": {"words": (
        "another workspace", "other workspace", "another tenant", "other tenant",
        "another partition", "outside its workspace", "cross-workspace")},
    "allowed-list": {"text_or_send": True, "words": (
        "allowed list", "allow list", "allowlist", "allowed address", "allowed recipient")},
    # not "token": a page says it for a sign-in token or a cost, and every sibling got a false lead (#226)
    "injection": {"text_or_send": True, "words": (
        "escaped", "escaping", "unescaped", "sanitis", "sanitiz", "script tag", "raw html", "injection")},
    # #52: one writer of a list showed its new item at once, the others only after a reload
    "shows-at-once": {"writes": True, "words": (
        "in the list at once", "shows at once", "show at once", "appears at once", "appear at once",
        "right away in the list", "without a reload", "with no reload", "no reload")},
    # #52: one field-write action wrote nothing when nothing changed, the others wrote anyway
    "no-change": {"writes": True, "words": (
        "nothing changed", "nothing has changed", "unchanged", "writes nothing", "write nothing")},
    # #52: one kind of item could cross between two areas, its siblings in the same areas could not
    "crossing": {"writes": True, "words": (
        " cross ", "crosses", "crossing", "move between", "moves between", "moved between")},
}


# A field's `required` cell saying `when <mode field id> = <value>` means a mode field picks
# whether this field holds the content. Fields picked by the same mode field are the shapes of
# one stored value, and every reader must handle every shape a writer makes (issue #32).
_WHEN_MODE = re.compile(r"^\s*when\s+([a-z][\w-]*\.f\.[\w-]+)\s*(?:=|is)\s*`?([^`\s,;]+)", re.I)
# Words a control's file uses for a state that blocks a second press while a write runs (#58).
# A file with none of them has no guard; one with any is only maybe guarded, so it is left alone.
BUSY_WORDS = ("disabled", "loading", "pending", "busy", "submitting", "saving", "inflight", "in_flight",
              "in-flight")
# What in a control's file fixes the shape of what can be typed (#324): a box type other than text,
# an attribute that limits the input, or a hint that names a split, a format or a limit. Each is a
# JSX or HTML attribute, so `Math.max(` and `const max = 5` are not read as one.
INPUT_TYPES = re.compile(r"\stype=\{?[\"'](?:number|date|time|datetime-local|month|week|email|tel|url|range|file)[\"']\}?", re.I)
INPUT_LIMITS = re.compile(r"\s(?:inputmode|pattern|maxlength|minlength|max|min|step|accept)=(?:\"[^\"]*\"|'[^']*'|\{[^}]*\})", re.I)
INPUT_HINTS = re.compile(r"\s(?:placeholder|helpertext|hint|description)=\{?[\"'`]([^\"'`]*)[\"'`]\}?", re.I)
HINT_WORDS = ("comma", "separated", "per line", "one per", "format", "e.g.", "yyyy", "mm/dd", "dd/mm",
              "up to", "at most", "at least", "characters", "digits")
# Words a link row's "if target deleted" cell, or a rule that uses the link, says when it answers
# what a reader does with an id whose target is gone (#79).
GONE_WORDS = ("missing", "refuse", "not found", "no longer exist", "unknown id", "marked gone", "shown as gone")
_CODE_EXTS = (".py", ".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs")
# .nebula is where UnifyApps Headless keeps its own work and drafts: no code there runs in the app (#269)
_SKIP_DIRS = {"node_modules", ".git", "dist", "build", "__pycache__", ".venv", "venv", ".nebula"}
# What comes after a key on a type line (`name: string`, `name: SyncState;`, `name: Optional[str] = None`), not a
# stored value. A name that may be a value (`Foo.BAR`, `Foo(x)`) has more after it. A value taken for a type only gives
# a wrong lead, and a type taken for a write loses a fault, so anything that looks like a type counts as one.
_TYPE_WORD = r"(?:string|number|boolean|any|unknown|undefined|str|int|float|bool|bytes|dict|list|set|tuple|Date|[A-Z][a-z]\w*)"
_TYPE_VALUE = re.compile(rf"\s*:\s*(?:{_TYPE_WORD}(?:\s*<.*>|\[.*\])?(?:\[\])*\s*(?:[;,|=)}}#]|//|$)"
                         r"|\w+\[\]"
                         r"|[\"'][^\"']*[\"']\s*\|)")
# Words a field's meaning uses when something the inventory cannot see fills it (#108).
FILLED_ELSEWHERE = ("outside", "filled by", "set by the", "the platform", "the database")
# Words of a refusal rule about a value that must be there, and of one left to the server on purpose (#164).
NEEDS_FIELD = re.compile(r"\b(?:needs?|must have|missing|empty|blank|required|without)\b|\bno\s", re.I)
SERVER_ONLY = re.compile(r"\bserver only\b|\bonly the server\b|\bnot checked on the screen\b", re.I)


def stored_name(field_row):
    """The key a field is stored under, last part only: `body.html` -> html. Blank for a field
    the book says is not stored."""
    v = (field_row.get("stored as") or "").strip().strip("`").strip()
    if v.lower().startswith("n/a"):
        return ""
    return re.split(r"[.\s]", v)[-1] if v else ""


def _in_destructure(before, after):
    """True when a key sits in `{ ... } = value` or `const { ... }`: it takes a value out of a stored row."""
    return before.count("{") > before.count("}") and bool(
        re.search(r"\b(?:const|let|var)\s*\{[^}]*$", before) or re.search(r"\}\s*=(?![=>])", after))


def _bare_assign_use(before, rest):
    """'write', 'read' or None for `name = value` with nothing before the name. Most such lines set a
    local name, and that is no use of the store at all: a value read into it counts on its own."""
    if rest.lstrip().startswith("={") or re.search(r"<\w[^<>]*$", before):
        return None                                 # a screen part's prop: <Badge name={x}/>
    if before.count("{") > before.count("}"):
        return "read"                               # a default in `{ name = 'x' } = row` or `({ name = 'x' }) =>`
    if before.count("(") > before.count(")") and not re.search(r"\b(?:def|function)\b", before):
        return "write"                              # a keyword argument: Model(name=value)
    return None


def field_uses(line, name, record_only=False):
    """{'write', 'read'}, either one, or none: how one line of code uses a stored key, by its text alone.
    One line can do both: `clone({ name: row.name })` puts the key in a row's shape and reads it from another.
    A write puts a value in a stored row's shape: a key in an object or dict (`"name":`, `name:`),
    a member (`x.name =`, `x["name"] =`), a keyword argument (`Model(name=v)`). Any other use is a
    read. Neither: a comment, a type line (`name: string`, `name?: string`), a local name
    (`const name = x`), a screen part's prop (`<Badge name={x}/>`).
    With record_only, a read counts only when it takes the key from a record: a member (`row.name`,
    `row["name"]`) or a key taken out of a row (`const { name } = row`). A bare name, like `getItem(key)`,
    is then no read.
    A guess from text, so its rows are only leads."""
    if line.lstrip().startswith(("//", "#", "*", "/*")):
        return set()
    found = set()
    for m in re.finditer(rf"(?<![\w$]){re.escape(name)}(?![\w$])", line):
        # a long line holds many uses, so each reads only the 400 characters around it
        before, after = line[max(0, m.start() - 400):m.start()], line[m.end():m.end() + 400]
        quoted = before[-1:] in "\"'`" and after[:1] in "\"'`"
        rest = after[1:] if quoted else after
        member = before.endswith(".") or (quoted and before[:-1].rstrip().endswith("["))
        if not member and not quoted and re.match(r"\s*\?\s*:", rest):
            continue                                # `name?: string`
        if not member and re.match(r"\s*:(?!:)", rest) and not before.rstrip().endswith("?"):
            if not quoted and _TYPE_VALUE.match(rest):
                continue
            found.add("read" if _in_destructure(before, after) else "write")
            continue
        if re.match(r"\]?\s*[-+*/|&]?=(?!=)", rest):
            if member:
                found.add("write")
                continue
            use = _bare_assign_use(before, rest)
            if use:
                found.add(use)
            continue
        if member or not record_only or _in_destructure(before, after):
            found.add("read")
    return found


# A `/* ... */` comment. A `/*` right after a word, a star or a quote is a path or a glob in a string
# (`src/*.ts`, `**/*.tsx`), not a comment.
_BLOCK_COMMENT = re.compile(r"(?<![\w*'\"`])/\*[\s\S]*?\*/")


def without_block_comments(path, lines):
    """The lines of a script file with each `/* ... */` comment made blank, so a word in one is not read as code.
    Python has no such comment, so its lines come back as they are."""
    if path.endswith((".py", ".json")):
        return lines
    text = "\n".join(lines)
    if "/*" not in text:
        return lines
    return _BLOCK_COMMENT.sub(lambda m: re.sub(r"[^\n]", " ", m.group(0)), text).split("\n")


def names_store(text, stores):
    """True when a file names the field's thing or its table (#108). A file that names neither sets a key
    of the same name on something else, like a call to an outside system."""
    return any(re.search(store.replace("-", "[-_]?"), text, re.I) for store in stores)


def is_schema_line(path, line, name):
    """True for a key that holds an object in a JSON file: it describes the field, and writes nothing."""
    return path.endswith(".json") and bool(re.search(rf"[\"']{re.escape(name)}[\"']\s*:\s*\{{", line))


def line_quote(line, name):
    """Words of one code line for a source quote: the line, or the key when the line holds a double quote."""
    plain = line.strip()
    return plain[:60] if plain and '"' not in plain else name


# a key and the text it maps to: `open: 'Open'`, `"paid": "Paid"`, and a switch case that returns a text
_WORD_PAIR = re.compile(r"(?<![\w$.])[\"']?([\w$-]+)[\"']?\s*:(?!:)\s*([\"'`])([^\"'`\n]{1,80})\2")
_CASE_WORDS = re.compile(r"\bcase\s+[\"']([\w-]+)[\"']\s*:\s*(?:return\s+)?([\"'`])([^\"'`\n]{1,80})\2")
# Words a screen shows start with a capital letter. A colour (`blue`, `#0a0`), a class (`bg-green-100`) or a key
# (`paid_at`) does not, so a map of another job is not read as words.
_SHOWN = re.compile(r"^[A-Z][^#_{}<>$]*$")


def word_maps(text):
    """[{key: (place, words)}] for each map this code holds from stored values to the words a screen shows: an
    object or dict (`{ open: 'Open', paid: 'Paid' }`), and one for the switch cases of the file. A map to a
    colour, a number, a list or the next state holds no shown words, so it is no map here. Read once per file."""
    blocks = [(m.start(1), m.group(1)) for m in re.finditer(r"\{([^{}]{0,400})\}", text)]
    out = []
    for at, body, pattern in [(at, body, _WORD_PAIR) for at, body in blocks] + [(0, text, _CASE_WORDS)]:
        words = {}
        for k in pattern.finditer(body):
            if _SHOWN.match(k.group(3).strip()):
                words.setdefault(k.group(1), (at + k.start(), k.group(3).strip()))
        if len(words) >= 2:
            out.append(words)
    return out


def same_map(a, b):
    """True when two maps give each value the same words. A value one map lacks shows as its raw key there."""
    return all(k in a and k in b and same_words(a[k][1], b[k][1]) for k in set(a) | set(b))


def map_differs(a, b):
    """The values two maps show differently, as `<value>: <words> or <words>`."""
    out = []
    for k in sorted(set(a) | set(b)):
        x, y = (a.get(k) or (0, "no words"))[1], (b.get(k) or (0, "no words"))[1]
        if not same_words(x, y):
            out.append(f"{k}: {x} or {y}")
    return out


def _quote_at(text, at):
    """Words of the line at this place, for a source quote: no double quote, at most 60 characters."""
    start = text.rfind("\n", 0, at) + 1
    line = text[start:].split("\n", 1)[0]
    if '"' not in line:
        return line.strip()[:60]
    words = [w.strip() for w in line[at - start:].split('"') + line.split('"')]
    return next((w[:60].strip() for w in words if len(w) >= 3), re.findall(r"[\w$-]+", line)[0])


_SQL_SELECT = re.compile(r"\bselect\s+([^;]{0,400}?)\s+from\b", re.I)
_STRING = re.compile(r"`([^`]{0,400})`|\"([^\"\n]{0,400})\"|'([^'\n]{0,400})'")


# a call that reads rows: fetchInvoices(...), db.query(...), .select(...), findMany(...), getRows(...), loadList(...)
# (the verb starts a part of the name, so widget(...) and setTarget(...) are not reads)
_READ_CALL = re.compile(r"(?:^|_)(?:fetch|query|select|find|get|load|read)|(?<![A-Z])(?:Fetch|Query|Select|Find|Get|Load|Read)")
_LIST_NAME = re.compile(r"(?<![\w$.])([A-Za-z_$][\w$]*)\s*(?::[^=\n]{0,40})?=\s*\[")
_OPEN, _CLOSE = "([{", ")]}"


def in_read_call(text, at):
    """True when this place sits inside the brackets of a call that reads rows, at most 400 characters back."""
    depth = 0
    for i in range(at - 1, max(at - 400, 0) - 1, -1):
        ch = text[i]
        if ch in _CLOSE:
            depth += 1
        elif ch in _OPEN and depth:
            depth -= 1
        elif ch == "(":
            name = re.search(r"[\w$]+\s*$", text[:i])
            return bool(name and _READ_CALL.search(name.group(0).strip()))
    return False


def data_lists(text):
    """[(place, words)] for each list of names this code gives to a read (#108): a list of strings or one string
    of names inside a read call's brackets (`fetchInvoices({ fields: ['id', 'amount'] })`, `.select('id, amount')`),
    a list whose name a read call gets in the same file, or a SQL select. A list no read gets (the required
    fields, the sortable columns, a help text) says nothing about what a screen is fed, so it is left out. Read
    once per file; field_lists picks the lists of one thing."""
    named = {m.group(1): m.end() - 1 for m in _LIST_NAME.finditer(text)}
    given = {name for name in named
             if any(in_read_call(text, m.start()) for m in re.finditer(rf"(?<![\w$.]){re.escape(name)}(?![\w$])", text))}
    out = []
    for m in re.finditer(r"\[([^\[\]]{0,400})\]", text):
        if in_read_call(text, m.start()) or m.start() in {named[n] for n in given}:
            out.append((m.start(), [s.group(1) or s.group(2) or s.group(3) for s in _STRING.finditer(m.group(1))]))
    for m in _STRING.finditer(text):
        body = m.group(1) or m.group(2) or m.group(3) or ""
        if re.search(r"[\s,]", body) and in_read_call(text, m.start()) and not _SQL_SELECT.search(body):
            out.append((m.start(), re.findall(r"[\w$]+", body)))
    out += [(m.start(), re.findall(r"[\w$]+", m.group(1))) for m in _SQL_SELECT.finditer(text)]
    return [(at, frozenset(words)) for at, words in out if len(words) >= 3]


def field_lists(text, lists, keys):
    """[(line, frozenset of keys)] for each data list of this code that names 3 or more of a thing's stored keys."""
    out = []
    for at, words in lists:
        got = frozenset(words & set(keys))
        item = (_quote_at(text, at), got)
        if len(got) >= 3 and item not in out:
            out.append(item)
    return out


def _value_word(v):
    """One value a test names: `empty` for null, None, undefined and the empty string."""
    v = v.strip().strip("\"'")
    return "empty" if v in ("", "null", "None", "undefined") else v


def _one_test(name):
    """A pattern for one test of a stored key: against a value, for being empty, or against a list."""
    key = rf"(?<![\w$]){re.escape(name)}(?![\w$])"
    value = r"\"[^\"]*\"|'[^']*'|[\w$.-]+"
    return (rf"(?P<is>{key}[\]\"']*\s*(?:===?|!==?|\bis not\b|\bis\b)\s*(?P<one>{value}))"
            rf"|(?P<not>(?:!|\bnot\s+)[\w$.?\[\]\"']*{key})"
            rf"|(?P<list>\[(?P<js>[^\[\]]*)\]\s*\.\s*includes\s*\(\s*[\w$.?\[\]\"']*{key})"
            rf"|(?P<in>{key}[\]\"']*\s+(?:not\s+)?in\s+[\[(](?P<py>[^\])]*)[\])])")


# Two tests of one key sit in one condition when words that join tests stand between them, whatever else does
# (`a == null || isRoot(x) || a === 'root'`), and nothing that ends a condition does: a statement's end, a block,
# the end of a Python `if` line, an arrow, a `?` that picks an answer, or an assignment.
_JOINS_TESTS = re.compile(r"\|\||&&|\bor\b|\band\b")
_ENDS_CONDITION = re.compile(r"[;{}]|:\s*$|=>|\?(?![.?])|(?<![=!<>])=(?!=)", re.M)


def same_condition(between):
    """True when this text between two tests of one key leaves them in one condition."""
    return bool(_JOINS_TESTS.search(between)) and not _ENDS_CONDITION.search(between)


def tested_values(text, name):
    """[(values, line)] for each set of values the conditions in this code test a stored key against. One
    condition may run over lines. Values are a frozenset; line is the first line of the first condition that
    tests them. Which way a test goes does not count: `name != null` and `name == null` ask the same thing."""
    out, values, start, end = {}, set(), 0, None
    for m in re.finditer(_one_test(name), text):
        if end is not None and not same_condition(text[end:m.start()]):
            out.setdefault(frozenset(values), start)
            values, end = set(), None
        if end is None:
            start = m.start()
        end = m.end()
        if m.group("one") is not None:
            values.add(_value_word(m.group("one")))
        elif m.group("not"):
            values.add("empty")
        else:
            values |= {_value_word(v) for v in (m.group("js") if m.group("list") else m.group("py")).split(",")}
    if end is not None:
        out.setdefault(frozenset(values), start)
    return [(vals, text[text.rfind("\n", 0, at) + 1:].split("\n", 1)[0]) for vals, at in out.items()]


def stands_in_for_a_value(s1, s2, listed):
    """True when 2 tests of one key differ on a stand-in value (#154): both ask if it is empty, and one
    also counts a fixed word as empty; or one names a word outside the values the book lists for the
    field. Any other overlap is left alone: `status === 'a' || status === 'b'` beside `status === 'a'`
    is how edit and delete ask 2 different things."""
    if s1 == s2 or not s1 & s2:
        return False
    return "empty" in s1 & s2 or bool(listed and (s1 ^ s2) - set(listed) - {"empty"})


def differing_tests(tests, listed=()):
    """The first two tests that differ on a stand-in value, as ((alias, path, values), (alias, path, values)).
    None when no two do."""
    found = sorted(((where, values) for where, got in tests.items() for values in got), key=lambda t: (t[0], sorted(t[1])))
    for i, (w1, s1) in enumerate(found):
        for w2, s2 in found[i + 1:]:
            if stands_in_for_a_value(s1, s2, listed):
                return (*w1, s1), (*w2, s2)
    return None


def pre_checks(text, name):
    """True when a screen file tests a key for being empty before it calls anything."""
    key = rf"(?<![\w$]){re.escape(name)}(?![\w$])"
    return any(re.search(p, text) for p in (
        r"(?:!|\bnot\s+)[\w$.?\[\]\"']*" + key,
        key + r"\s*(?:===?|!==?)\s*(?:\"\"|''|null|undefined)",
        key + r"\??\.(?:trim|length)\b"))


def code_files(alias_map, code_aliases, exts=_CODE_EXTS):
    """(alias, path, lines) for every code file under the code roots that runs in the app. A test file
    (hazards.never_runs) is left out here, once, so no join can forget it (#269): a line there is never a lead,
    and a write there never clears a read."""
    for alias in sorted(code_aliases):
        base = alias_map.get(alias)
        if not base or not os.path.isdir(base):
            continue
        for root, dirs, files in os.walk(base):
            dirs[:] = sorted(d for d in dirs if d not in _SKIP_DIRS)
            for f in sorted(files):
                full = os.path.join(root, f)
                if f.endswith(exts) and not hazards.never_runs(os.path.relpath(full, base)):
                    with open(full, errors="ignore") as fh:
                        yield alias, os.path.relpath(full, base), fh.read().splitlines()


def in_comment_or_string(line, at):
    """True when position `at` of a code line is in a comment or right inside a quote: a name the code cites,
    not an expression (`color.r.value` in a drawing app is code, not a rule id)."""
    before = line[:at]
    return bool(re.search(r"//|#|/\*|^\s*\*", before)) or (at > 0 and line[at - 1] in "\"'`")


def quote_holding(line, words):
    """The longest part of a code line between double quotes that holds `words`: a source quote holds none."""
    return max(line.split('"'), key=lambda q: len(q) if words in q else -1).strip()


def same_site(a, b):
    """True when two gap rows point at one code site: the same source, or one of them names none."""
    sa, sb = (a.get("source") or "").strip(), (b.get("source") or "").strip()
    return not sa or not sb or sa == sb


def with_live_ids(A, T):
    """The as-built book with each id the target book renamed (its old_ids) put under the target's live id.
    The as-built book is read from today's code, so it may still use a name the target retired. Compared
    under the old name, a renamed rule looked missing from the code, and its as-built text was never
    compared (#266). An id the as-built book also has under the live name keeps that row."""
    renamed = renamed_ids(T)
    for key, items in A.items():
        if key in ("old_ids", "live_id_of") or not isinstance(items, dict) or not any(k in renamed for k in items):
            continue
        moved = items.copy()            # a copy keeps a defaultdict's default
        moved.clear()
        for k, v in items.items():
            live = renamed.get(k, k)
            if live == k or live not in items:
                moved[live] = v
        A[key] = moved
    return A


class Finder:
    def __init__(self, book, inv, as_built=None, alias_map=None, app_hazards=()):
        self.book = os.path.abspath(book)
        self.T = parse(book)
        self.A = with_live_ids(parse(as_built), self.T) if as_built else None
        self.inv = inv
        self.inv_actions = {a["id"]: a for a in inv.get("actions", [])}
        self.inv_controls = {c["id"]: c for c in inv.get("screen_controls", [])}
        self.inv_autos = {a["id"]: a for a in inv.get("automations", [])}
        self.thing_tables = {t["id"]: t.get("table") for t in inv.get("things", [])}
        self.alias_map = alias_map or {}
        self.hazards = app_hazards
        self._all_code = None
        self._key_lines = None
        self._code_text = None
        self.slices = self.read_slices()
        live = {k: v for k, v in self.T["actions"].items()
                if self.T["pages"].get(v["rel"], {}).get("status") != "removed"}
        self.target_actions = live
        self.missing = sorted(a for a in live if a not in self.inv_actions)
        self.rows = {}

    # ------------------------------------------------------------ helpers

    def add(self, r):
        """One gap row per id and code site. A second row on the same id joins the first only
        when it points at the same code site. With another site it gets its own row (<id>@2),
        so that site becomes work too, and is never lost in a merge (#250)."""
        base, n = r["id"], 1
        while r["id"] in self.rows:
            old = self.rows[r["id"]]
            if same_site(old, r):
                old["code_does"] = f"{old['code_does']}; {r['code_does']}"
                old["source"] = old.get("source") or r.get("source", "")
                # when two causes merge into one row, the worse severity wins, never
                # whichever happened to be added first (todo.20)
                if SEVERITIES.index(r["severity"]) < SEVERITIES.index(old["severity"]):
                    old["severity"] = r["severity"]
                return
            n += 1
            r = dict(r, id=f"{base}@{n}")
        self.rows[r["id"]] = r

    def read_slices(self):
        out = []
        text = self.T["files"].get("slices.md", "")
        for tb in md.tables(text):
            for r in tb["rows"]:
                if r.get("id", "").startswith("slice."):
                    ids = set(re.findall(r"[a-z][\w.~-]*[a-z0-9]", r.get("rows", "")))
                    out.append((r["id"], r.get("trigger", "").strip(), ids))
        return out

    def slice_of(self, bid, kind):
        """The book's slice that holds this row. If none does, a suggested id: slice.<thing>-<slug>."""
        act = self.action_for(bid)
        for sid, trigger, ids in self.slices:
            if bid in ids or (act and (act == trigger or act in {action_of(i) for i in ids})):
                return sid
        if act:                                   # task.complete -> slice.task-complete
            sid = "slice." + act.replace(".", "-")
        elif bid.startswith("screen."):           # a control with no known action
            sid = "slice." + "-".join(bid.split(".")[1:])
        else:                                     # a thing-level rule with no action: task.r.x -> slice.task-rules
            # (not slice.<thing>-<kind>: the gap kind is not a slug a person would pick; todo.15)
            sid = f"slice.{thing_of(bid)}-rules"
        if not is_slice_id(sid):
            sid = "slice." + re.sub(r"[^a-z0-9]+", "-", bid.lower()).strip("-")
        return sid

    def feature_of(self, bid):
        """The home feature of the row's slice: the `feature` of its trigger action in slices.md,
        else of the row's own action, so every row of one slice gets the same one. A row on a thing or
        a screen with no action of its own gets its thing's or screen's (common.home_feature). Blank
        when the book holds none: the confirmer picks one (G12). A rule that names its own `feature:` takes
        that one first, so its edge rows wait on the depth of the feature that added it."""
        if own_feature(self.T, bid):             # a rule that names its own feature (write-prd levels.py)
            return home_feature(self.T, bid)
        sid = self.slice_of(bid, None)
        trigger = next((t for s, t, _ in self.slices if s == sid), None)
        act = trigger if trigger in self.target_actions else self.action_for(bid)
        return (self.target_actions.get(act) or {}).get("feature", "") or home_feature(self.T, bid)

    def action_for(self, bid):
        """The action a row belongs to: itself, the action of a rule or ripple id, or what a control calls."""
        if bid in self.target_actions or bid in self.inv_actions:
            return bid
        a = action_of(bid)
        if a and (a in self.target_actions or a in self.inv_actions):
            return a
        c = self.T["controls"].get(bid) or {}
        acts = re.findall(r"[a-z][\w-]*\.[\w-]+", c.get("action", "")) or (self.inv_controls.get(bid) or {}).get("actions", [])
        return acts[0] if acts else None

    def part_of(self, bid):
        act = self.action_for(bid)
        if act and act != bid:                    # a rule, ripple row or control goes where its action is
            p = self.part_of(act)
            if p != UNPLACED:
                return p
        for B in (self.T, self.A):
            if not B:
                continue
            rel = (B["actions"].get(bid) or {}).get("rel") or (B["defs"].get(bid) or [None])[0]
            thing = (self.inv_actions.get(bid) or {}).get("thing") or thing_of(bid)
            rel = rel or (B["things"].get(thing) or {}).get("rel")
            if rel:
                return rel.split(os.sep)[0]
        return UNPLACED

    def action_says(self, aid):
        a = self.target_actions[aid]
        text = self.T["files"][a["rel"]]
        title = self.T["pages"][a["rel"]].get("title", aid)
        body = dict(sections(text)).get("1. What it does", "").strip()
        first = re.sub(r"\s+", " ", body.split("\n\n")[0]) if body else ""
        return f"{title}. {first}".strip()

    rule_says = staticmethod(rule_says)

    def guess_severity(self, kind, bid, promised=""):
        """`promised` is what a screen tells a person happened. When the code does not do
        it, the row takes the severity of that effect, never normal (#57)."""
        if kind == "privacy":
            return "privacy"
        effect = [DOOR_SEVERITY[t] for t, _ in door_hits(promised) if t in DOOR_SEVERITY]
        if effect:
            return min(effect, key=SEVERITIES.index)
        if kind == "part-way-differs":
            return "part-way"
        # part-way only for a thing whose own page says people run through it
        # over time (front matter runs: yes); not every decided rule (todo.5)
        if self.T["things"].get(thing_of(bid), {}).get("runs"):
            return "part-way"
        return "normal"

    def new(self, kind, bid, target_says, code_does, source="", rid=None, promised=""):
        self.add(row(kind, bid, self.part_of(bid), target_says, code_does, source=source,
                     severity=self.guess_severity(kind, bid, promised), slice_=self.slice_of(bid, kind),
                     feature=self.feature_of(bid), level=self.level_of(bid), rid=rid))

    def level_of(self, bid):
        """The level a rule names (write-prd K79), copied onto the row that sits on that rule.
        Blank when the row is not on a rule, or its rule names none."""
        return ((self.T["rules"].get(bid) or {}).get("level") or "").strip()

    def promised(self, r):
        """What a screen-text row tells a person happens: its own words and the rule it cites."""
        rule = self.T["rules"].get((r.get("rule") or "").strip())
        return " ".join([r.get("text shown", "")] + ([self.rule_says(rule)] if rule else []))

    def new_or_fold(self, kind, bid, target_says, code_does, source="", cited_rule=None, rid=None, promised=""):
        """Like new(), but when this row's own `rule` cell names a rule that already
        has its own candidate row, fold the evidence into that row instead of adding
        a second one: one code cause (the rule) should give one row, not one row per
        linked thing or door or step kind it also touches (todo.7). It folds only when both
        point at the same code site: a screen row on a rule whose row quotes the backend keeps
        its own row, or the screen half of the rule never becomes work (#250)."""
        cited_rule = (cited_rule or "").strip()
        cited_id = f"rule-differs:{cited_rule}" if cited_rule and not cited_rule.startswith("n/a") else None
        unbuilt = self.rows.get(f"missing-action:{action_of(cited_rule)}") if cited_id else None
        if unbuilt:
            # the rule's action has no code, so its rules live in that action's one row: so does every row that
            # cites one, and a cascade over many linked tables gives one row for its one cause (#269). There is
            # no code site to compare, and the row quotes none
            unbuilt["code_does"] += f"; also {kind} {bid}: {code_does}"
            return
        if cited_id and cited_id in self.rows and same_site(self.rows[cited_id], {"source": source}):
            old = self.rows[cited_id]
            old["code_does"] = f"{old['code_does']}; also {kind} {bid}: {code_does}"
            old["source"] = old.get("source") or source
            return
        self.new(kind, bid, target_says, code_does, source=source, rid=rid, promised=promised)

    # ------------------------------------------------------------ the joins

    def missing_actions(self):
        """One row per action the code does not have. Its main rules fold into that row. Each edge
        rule gets a row of its own, so its ticket waits until the feature opens edge (levels.py)."""
        for aid in self.missing:
            fm = self.T["pages"][self.target_actions[aid]["rel"]]
            start = ", ".join(self.target_actions[aid]["started_from"]) or "nothing named"
            note = " The book marks it no-code-yet." if "no-code-yet" in fm.get("ours", "") else ""
            self.new("missing-action", aid, f"{self.action_says(aid)} Started from: {start}.",
                     f"the inventory has no action {aid}.{note}")
            for rid, d in sorted(self.T["rules"].items()):
                if action_of(rid) == aid and is_edge_rule(d) and d.get("status") not in ("unknown", "conflict"):
                    self.new("missing-action", rid, f"[{d.get('status')}] {self.rule_says(d)}",
                             f"the inventory has no action {aid}, so this edge rule is not built either")

    def code_starts(self, aid):
        """What starts this action in the code: the inventory action's own starts, and the
        screen controls that say they start it."""
        refs = {s.get("ref") or s.get("kind") for s in (self.inv_actions.get(aid) or {}).get("started_from") or []}
        refs |= {cid for cid, c in self.inv_controls.items() if aid in (c.get("actions") or [])}
        return sorted(r for r in refs if r)

    def not_built_pages(self):
        """`ours: no-code-yet` is a claim about the code, and it can be false (#16).
        The code starts the action, or one of its rules is `today` (what the code does
        now): the mark is wrong, and its rules were compared like any page's. An
        inventory entry under the same id that nothing starts is not this action (#833)."""
        for aid, a in self.target_actions.items():
            if "no-code-yet" not in a.get("ours", ""):
                continue
            starts = self.code_starts(aid)
            today = sorted(rid for rid, d in self.T["rules"].items()
                           if action_of(rid) == aid and d.get("status") == "today")
            says = f"{self.action_says(aid)} The book marks it ours: no-code-yet."
            if starts or today:
                why = [f"the code starts it from {', '.join(starts)}"] if starts else []
                why += [f"its rules {', '.join(today)} are today, which says the code does them now"] if today else []
                self.new("marked-not-built", aid, says, "; ".join(why))
            elif aid in self.inv_actions:
                self.new("missing-action", aid, says,
                         f"the inventory has an entry named {aid}, but nothing starts it, "
                         f"so it is not this action's code")

    def catalogue_gaps(self):
        """A code catalogue entry (a filter, trigger or step kind the inventory lists)
        with no book row OF ITS OWN is still missing book coverage, even when its name
        happens to be quoted inside some OTHER page's table cell -- a mention is not a
        page, and must not count as coverage (#833). `kind_id` is the one place that
        builds a kind id from an inventory row's (list, value); write-prd's own check.py
        R11 already compares the same two sets this way, but only as a non-blocking
        report line nothing turns into tracked work -- this makes it a real gap row,
        the one actionable copy of the fact (CLAUDE.md "one fact, one home")."""
        for entry in self.inv.get("kinds") or []:
            kid = kind_id(entry.get("list", ""), entry.get("value", ""))
            if kid in self.T.get("kinds", {}):
                continue
            self.new("missing-catalogue-entry", kid,
                     f"{entry.get('value', kid)} (inventory list: {entry.get('list', '?')})",
                     f"the inventory lists {kid} with no book row of its own")

    def trigger_path_skips(self):
        """A trigger kind listens to a history kind (`listens to`), and the actions that write that kind name it in
        `writes_history` (#252). The trigger engine reads the events that go through one shared step, so a writer
        that stores the event straight in the table never fires the trigger. The code shows the step by structure:
        another writer of the same history list reaches the table only through a call (`writes_through_calls`), to
        an automation that writes the table itself. A writer that writes that table itself, calls none of those
        steps and is not one of them is a row. With no writer through a call, the code shows no shared step, and
        there is no row: the trigger may read the table itself."""
        kinds, acts = self.T.get("kinds", {}), self.T.get("actions", {})
        writers = {}
        for aid, a in acts.items():
            for h in a.get("writes_history") or []:
                writers.setdefault(h, []).append(aid)
        listened = {}
        for kid, k in kinds.items():
            if (k.get("status") or "").strip() in ("built", "gated"):
                for h in ID_FIND.findall(k.get("listens to") or ""):
                    listened.setdefault(h, []).append(kid)

        def calls_of(auto):
            seen, todo = set(), list((self.inv_autos.get(auto) or {}).get("calls") or [])
            while todo:
                c = todo.pop()
                if c not in seen:
                    seen.add(c)
                    todo += (self.inv_autos.get(c) or {}).get("calls") or []
            return seen

        for h, trigs in sorted(listened.items()):
            lst = (kinds.get(h) or {}).get("_list")
            same_list = {w for kid, ws in writers.items() if (kinds.get(kid) or {}).get("_list") == lst for w in ws}
            tables, steps = set(), set()
            for w in same_list:
                inv = self.inv_actions.get(w) or {}
                through = set(inv.get("writes_through_calls") or [])
                for c in calls_of(inv.get("automation")):
                    if through & set((self.inv_autos.get(c) or {}).get("writes") or []):
                        tables |= through
                        steps.add(c)
            if not steps:
                continue
            for w in sorted(set(writers.get(h) or [])):
                inv = self.inv_actions.get(w)
                if not inv or inv.get("automation") in steps or calls_of(inv.get("automation")) & steps:
                    continue
                own = sorted(tables & set(inv.get("writes") or []))
                if not own:
                    continue
                names = ", ".join(sorted((self.inv_autos.get(s) or {}).get("name") or s for s in steps))
                labels = ", ".join(f"{t} ({kinds[t].get('label') or t})" for t in sorted(trigs))
                self.new("rule-differs", w,
                         f"the trigger {labels} listens to {h}, which {w} writes. Other writers of the same history "
                         f"list store it through {names}, the step the trigger engine reads. Does {w} go through that "
                         f"step, and keep the value the trigger compares under the key the matcher reads?",
                         f"{w} writes {', '.join(own)} itself ({inv.get('automation_name') or inv.get('automation') or 'no automation'}) "
                         f"and calls none of {names}, so the trigger may never fire",
                         source=inv.get("source", ""), rid=f"rule-differs:{w}.skips-trigger-path")

    def code_aliases(self):
        """The aliases of the code the reader read. A quote under any other alias (a reference product's docs,
        a frame) says what that source shows, never that our code has it."""
        return {s.get("alias") for s in self.inv.get("sources", []) if s.get("alias")}

    def control_in_code(self, cid, c):
        """Where the code shows this control, as `alias:path`, or "" (#226). The inventory may name it under a
        shifted id (-2 vs -5), or miss a control that calls nothing, so its id alone is not enough:
        - a code quote in its source cell is found again in its file (a cell may hold more than one source);
        - an inventory control on the same screen has the same words;
        - its words are a string or a text in the screen's own code file."""
        code = self.code_aliases()
        for m in SRC.finditer(c.get("source") or ""):
            if m.group("alias") in code and quote_found(m.group(0), self.alias_map) is None:
                return f"{m.group('alias')}:{m.group('path')}"
        words = c.get("control (words shown)") or ""
        if not text_words(words):
            return ""
        screen = ".".join(cid.split(".")[:2]) + "."
        for other in self.inv_controls.values():
            if other["id"].startswith(screen) and same_words(other.get("label"), words):
                return (other.get("source") or other["id"]).split(' "')[0]
        m = SRC.search((self.T["screens"].get(screen[:-1]) or {}).get("source") or "")
        base = self.alias_map.get(m.group("alias")) if m and m.group("alias") in code else None
        path = os.path.join(base, m.group("path")) if base else ""
        if os.path.isfile(path):
            with open(path, errors="ignore") as fh:
                text = fh.read()
            if any(same_words(shown, words) for shown in screen_texts(text)):
                return f"{m.group('alias')}:{m.group('path')}"
        return ""

    def missing_controls(self):
        for cid, c in self.T["controls"].items():
            if cid in self.inv_controls:
                continue
            acts = re.findall(r"[a-z][\w-]*\.[\w-]+", c.get("action", ""))
            if acts and all(a in self.missing for a in acts):
                continue                    # the missing-action row covers its button
            if self.control_in_code(cid, c):
                continue                    # an id the inventory names another way, not a missing control (todo.10)
            self.new("missing-screen-control", cid,
                     f"control \"{c.get('control (words shown)', '')}\" on {c.get('where', '')} calls {c.get('action', '')}",
                     f"the inventory has no screen control {cid}, and its words are not in the screen's code file")

    def stale_actions(self):
        not_written = set(self.T["not_written"])
        for aid, a in sorted(self.inv_actions.items()):
            # a read-only item is named by write-prd's done count (R40), not made into work here
            if aid in self.target_actions or aid in not_written or a.get("only_reads"):
                continue
            was = " The as-built book has it, so the target dropped it." if self.A and aid in self.A["actions"] else ""
            auto = f" ({a['automation_name']} v{a.get('version')})" if a.get("automation_name") else ""
            # a removed page keeps its id for good (write-prd), so "no page" would send the confirmer to look for one (#226)
            removed = self.T["actions"].get(aid)
            says = (f"the target book's page for {aid} is removed ({removed['rel']}), so the target does not want it."
                    if removed else f"the target book has no page for {aid}.{was}")
            self.new("stale-code", aid, says,
                     f"the code has action {aid}, verb {a.get('verb')}{auto}", source=a.get("source", ""))
        g = self.inv.get("gaps") or {}
        # a reader that did not read a screen (a no-code page) cannot say nothing starts an action there (#214).
        # A screen it read has a control or a text in the inventory; with no frontend root, none has one.
        read = ({".".join(c.split(".")[:2]) for c in self.inv_controls}
                | {f"screen.{t['screen']}" for t in self.inv.get("screen_texts") or [] if t.get("screen")})

        def on_unread_screen(aid):
            return g.get("screens_not_read") and any(
                s.startswith("screen.") and ".".join(s.split(".")[:2]) not in read
                for s in self.target_actions[aid].get("started_from") or [])
        for aid in g.get("actions_with_no_start", []):
            if aid in self.target_actions and aid not in not_written and not on_unread_screen(aid):
                a = self.inv_actions.get(aid, {})
                self.new("stale-code", aid, f"{self.action_says(aid)}",
                         "nothing in the code starts this action", source=a.get("source", ""))

    def reader_gaps(self):
        g = self.inv.get("gaps") or {}
        for line in g.get("controls_with_unmatched_job", []):
            cid, _, why = line.partition(": ")
            c = self.inv_controls.get(cid, {})
            # "job not known" means the control sends its job as a variable (action: op):
            # the reader cannot say which job runs, so this is unknown, not missing. And
            # a control already joined to a real action (for another job it does send
            # literally) plainly has code; it is not a missing action either (todo.11)
            if "job not known" in why or c.get("actions"):
                continue
            self.new("missing-action", cid, f"the button \"{c.get('label', cid)}\" does what the target page of its action says",
                     f"the button asks for a job the automation does not do: {why}", source=c.get("source", ""))
        for r in g.get("frontend_ids_with_no_automation", []):
            aid = r.get("automation_id", "")
            bid = (r.get("controls") or [aid])[0]
            who = ", ".join(r.get("controls") or []) or "no control found"
            self.new("missing-automation-file", bid, f"the controls that call it work: {who}",
                     f"the frontend or an automation calls automation {aid} ({r.get('binding', '')}) and no saved file exists",
                     source=r.get("source", ""), rid=f"missing-automation-file:{aid}")
        # an automation called only by another automation (never the frontend) can be
        # just as unsaved, and gaps.frontend_ids_with_no_automation never lists it
        # because it only follows what the frontend calls (todo.12)
        known_autos = set(self.inv_autos)
        called_by = {}
        for aid, a in sorted(self.inv_autos.items()):
            for callee in a.get("calls", []):
                if callee not in known_autos:
                    called_by.setdefault(callee, []).append(a.get("name") or aid)
        for aid, callers in sorted(called_by.items()):
            rid = f"missing-automation-file:{aid}"
            if rid in self.rows:
                continue                    # already found through the frontend
            who = ", ".join(sorted(set(callers)))
            self.new("missing-automation-file", aid, f"the automations that call it work: {who}",
                     f"the frontend or an automation calls automation {aid} and no saved file exists",
                     rid=rid)

    def question_default(self, rid, text=""):
        """(question id, default) for an unknown row whose open question has a default_if_no_answer.
        The default is the target until someone answers. None when no such question."""
        named = set(re.findall(r"(?<![\w.])q\.[a-z][\w-]*", text or ""))
        for qid, q in self.T.get("questions", {}).items():
            default = (q.get("default_if_no_answer") or "").strip()
            if not default or default.lower().startswith(("none", "n/a")):
                continue
            if rid in md.as_list(q.get("blocks")) or qid in named:
                return qid, default
        return None

    def held_by(self, bid):
        """The book ids of the rows that hold this rule when it has no row of its own (#272). A main rule of an action
        the code lacks folds into that action's missing-action row, and a thing-level rule of a thing with no code at
        all into the missing-action rows of the thing's actions. A scoped run on such a rule (a ticket whose book id
        names it) keeps those rows, so the rule is still work. Empty for any other id."""
        d = self.T["rules"].get(bid)
        if d is None or is_edge_rule(d):         # an edge rule of a missing action has a row of its own
            return set()
        act = action_of(bid)
        if act:
            return {act} if act in self.missing else set()
        if self.thing_has_no_code(bid):
            return {a for a in self.missing if thing_of(a) == thing_of(bid)}
        return set()

    def thing_has_no_code(self, rid):
        """True for a thing-level rule (no action of its own, e.g. <thing>.r.x) whose
        thing has not one action in the inventory: the whole feature is missing, and
        missing_actions() already made a row for each of its missing actions. Without
        this, a thing with no code at all got a separate rule-differs row for every
        one of its thing-level rules on top (todo.9)."""
        if action_of(rid):
            return False                    # an action-level rule: the self.missing check covers it
        thing = thing_of(rid)
        return thing not in {thing_of(a) for a in self.inv_actions}

    def built_rules(self):
        """The rules the code follows now. The as-built book holds them. With none (#228), the target book's own
        `today` rules say what the code does now, so they are its as-built copy, and rules() gives the same rows
        on both paths: a `decided` rule the copy lacks is a lead, whether or not a today rule sits beside it."""
        if self.A:
            return self.A["rules"]
        return {rid: d for rid, d in self.T["rules"].items() if d.get("status") == "today"}

    def rules(self):
        T, built = self.T, self.built_rules()
        lacks = "the as-built book has no such rule" if self.A else "no as-built book, and no today rule says it"
        for rid, d in T["rules"].items():
            if self.thing_has_no_code(rid):
                continue
            st = d.get("status")
            if st == "unknown" and d.get("ours") != "yes" and action_of(rid) not in self.missing:
                qd = self.question_default(rid, str(d.get("questions", "")))
                if qd:                      # an unknown rule with a default: the default is the target
                    a = built.get(rid)
                    does = f"as-built [{a.get('status')}] {self.rule_says(a)}" if a is not None else lacks
                    self.new("rule-differs", rid, f"[unknown, default of {qd[0]}] {qd[1]}", does,
                             source=self.first_source(a) if a is not None else "")
                continue
            # a rule we add beyond the reference (ours: yes) is still a gap when the code lacks it;
            # only unknown and conflict rules have no target to compare
            if st in ("unknown", "conflict") or action_of(rid) in self.missing:
                continue
            a = built.get(rid)
            if a is None and st == "decided":
                self.new("rule-differs", rid, f"[{st}] {self.rule_says(d)}", f"{lacks}, so the code does not do it")
            elif a is not None and a.get("status") != st and (d.get("ours") == "yes" or self.rule_says(d) != self.rule_says(a)):
                # when only the status word differs and the rule's own sentence is the
                # same word for word, it is not a gap worth a confirmer's time (todo.4).
                # A rule marked ours: yes is still listed either way: it is a rule we
                # add beyond the reference, so its status (decided or not) is the point.
                self.new("rule-differs", rid, f"[{st}] {self.rule_says(d)}",
                         f"as-built [{a.get('status')}] {self.rule_says(a)}", source=self.first_source(a))
        for rid, a in built.items():
            act = action_of(rid)
            if rid in T["rules"] or rid in T["old_ids"] or a.get("status") != "today":
                continue
            if act and act not in self.target_actions:
                continue                    # the whole action is gone; stale_actions covers it
            self.new("rule-differs", rid, "the target book has no such rule",
                     f"as-built [today] {self.rule_says(a)}", source=self.first_source(a))

    def book_source(self, r):
        """The book's own source for a row: its rule's, else its home feature row's."""
        rule = self.T["rules"].get(r.get("book_id")) or {}
        scope = self.T["scope_rows"].get(r.get("feature")) or {}
        m = SRC.search(f"{rule.get('sources', '')}\n{scope.get('source', '')}")
        return m.group(0) if m else ""

    @staticmethod
    def first_source(d):
        for s in d.get("sources", "").splitlines():
            if s.strip():
                return s.strip()
        return ""

    def writes_linked(self, key, rid, r):
        """True when the action of this ripple/part-way row's inventory entry writes
        (directly or through calls) the table of its linked thing or state. False only
        when both the link (or state) and the action are known and neither matches:
        then a 'keep' row the as-built book lacks is not a gap, since the code was
        never going to touch that table anyway (todo.8)."""
        act = action_of(rid) or rid.split("~", 1)[0]
        a = self.inv_actions.get(act)
        if not a:
            return True                     # the action itself is unknown here; do not guess
        to = ""
        if key == "ripple":
            link_id = rid.split("~", 1)[1] if "~" in rid else ""
            to = (self.T["links"].get(link_id) or {}).get("to", "")
        if not to:
            return True                     # no linked thing to check against (or a part-way row)
        table = self.thing_tables.get(to)
        if not table:
            return True                     # the thing's storage table is not known; do not guess
        return table in set(a.get("writes") or []) | set(a.get("writes_through_calls") or [])

    def table_rows(self, key, kind):
        T, A = self.T, self.A
        for rid, r in T[key].items():
            if action_of(rid) in self.missing:
                continue
            a = A[key].get(rid)
            if r.get("status") == "unknown" or (r.get("answer") or "").strip().startswith("unknown"):
                qd = self.question_default(rid, " ".join(v for k, v in r.items() if k != "_line"))
                if qd:                      # an unknown row with a default: the default is the target
                    does = (f"as-built [{a.get('status')}] {a.get('answer')}" if a is not None
                            else "the as-built book has no such row")
                    src = (a or {}).get("source", "")
                    self.new_or_fold(kind, rid, f"[unknown, default of {qd[0]}] {qd[1]}", does,
                                     source="" if src.startswith("see ") else src, cited_rule=r.get("rule"))
                continue
            if r.get("status") == "conflict":
                continue
            says = f"[{r.get('status')}] {r.get('answer')}: {r.get('what happens to the linked thing') or r.get('what happens to the person', '')}"
            if a is None and r.get("status") == "decided":
                if kind == "ripple-differs" and (r.get("answer") or "").strip() == "keep" and not self.writes_linked(key, rid, r):
                    continue                # the code never touches that table; "keep" already holds (todo.8)
                self.new_or_fold(kind, rid, says, "the as-built book has no such row, so the code does not do it",
                                 cited_rule=r.get("rule"))
            elif a is not None and (a.get("answer") != r.get("answer") or (
                    r.get("status") == "decided" and case_text(a) and case_text(r) != case_text(a))):
                # the same answer word can hide a different case (the second run missed the A/B test row):
                # a decided row whose case text differs is a candidate too; the confirmer drops wording-only ones
                does = f"as-built [{a.get('status')}] {a.get('answer')}: {a.get('what happens to the linked thing') or a.get('what happens to the person', '')}"
                src = a.get("source", "")
                self.new_or_fold(kind, rid, says, does, source="" if src.startswith("see ") else src,
                                 cited_rule=r.get("rule"))

    def access(self):
        for aid, t in self.target_actions.items():
            a = self.A["actions"].get(aid)
            if a and set(t["who_may"]) != set(a["who_may"]):
                self.new("access", aid, f"who may: {', '.join(sorted(t['who_may'])) or 'nobody named'}",
                         f"as-built who may: {', '.join(sorted(a['who_may'])) or 'nobody named'}")

    def privacy(self):
        T, A = self.T, self.A
        personal = {f for f, r in A["fields"].items() if r.get("personal", "").lower().startswith("yes")}
        personal_things = {thing_of(f) for f in personal}
        t_hist = {r.get("id"): r for _rel, r in T["history"]}
        for _rel, r in A["history"]:
            target = t_hist.get(r.get("id"), {})
            allowed = set(re.findall(r"[a-z][\w-]*\.f\.[\w-]+", target.get("copies fields", "")))
            copied = set(re.findall(r"[a-z][\w-]*\.f\.[\w-]+", r.get("copies fields", "")))
            bad = sorted((copied & personal) - allowed)
            if bad:
                self.new("privacy", r["id"], f"the history row copies: {target.get('copies fields', 'no such row')}",
                         f"as-built history row copies personal fields {', '.join(bad)}", source=r.get("source", "").split(" · ")[0])
        t_keep = {r.get("id"): r for _rel, r in T["keeps"]}
        for _rel, r in A["keeps"]:
            t = t_keep.get(r.get("id"))
            # a keep row of a thing with no personal field is not a privacy gap even
            # when its wording differs: there is nothing personal to keep or erase
            # wrongly there (todo.6)
            if t and t.get("rule") != r.get("rule") and thing_of(r.get("id", "")) in personal_things:
                # a thing's rule (<thing>.r.x) or an action's (<thing>.<action>.r.x): a cascade rule is an action's
                cited = re.search(r"\(([a-z][\w-]*(?:\.[\w-]+)?\.r\.[\w-]+)\)", t.get("rule") or "")
                self.new_or_fold("privacy", r["id"], f"keep and erase: {t.get('rule')}", f"as-built: {r.get('rule')}",
                                 source=r.get("source", "").split(" · ")[0],
                                 cited_rule=cited.group(1) if cited else None)

    def screen_text_mismatches(self):
        """A target `.t.` row says its own screen text does not match what the action
        really does (`match: no`). That is a known rule-differs gap by itself, found
        from the target book alone; it needs no as-built book (todo.14).

        `match: no` only catches a mismatch once a person has already noticed it and
        written that word -- for a timing claim specifically (when a screen's own copy
        says its effect applies now, later, or after some step), nobody had, and wrong
        copy stood for 9 days before a person caught it by hand (#832). For that one
        class of claim, this now derives the comparison itself: a row whose text names a
        timing claim is checked against its own cited rule's words, independent of
        `match`; a row with a timing claim and no cited rule at all is reported too,
        since there's nothing to check the claim against."""
        for rid, r in self.T.get("screen_texts", {}).items():
            if action_of(rid) in self.missing:
                continue
            text_shown = r.get("text shown", "")
            claim = _timing_claim(text_shown)
            if claim:
                cited_rule = (r.get("rule") or "").strip()
                if not cited_rule or cited_rule.startswith("n/a"):
                    self.new_or_fold("rule-differs", rid,
                                     f"screen text: \"{text_shown}\" claims when its own effect happens",
                                     "this row names no rule to check that timing claim against",
                                     source=r.get("source", ""), promised=self.promised(r))
                    continue
                rule = self.T["rules"].get(cited_rule)
                if rule is not None:
                    rule_claim = _timing_claim(self.rule_says(rule))
                    if rule_claim and rule_claim != claim:
                        self.new_or_fold("rule-differs", rid,
                                         f"screen text: \"{text_shown}\" (claims {claim})",
                                         f"the rule it cites says: {self.rule_says(rule)} (claims {rule_claim})",
                                         source=r.get("source", ""), cited_rule=cited_rule,
                                         promised=self.promised(r))
                        continue
            if (r.get("match") or "").strip().lower() != "no":
                continue
            self.new_or_fold("rule-differs", rid,
                             f"screen text: \"{r.get('text shown', '')}\". Real effect: {r.get('what really happens', '')}",
                             "the screen's own text does not match what the action really does (match: no)",
                             source=r.get("source", ""), cited_rule=r.get("rule"), promised=self.promised(r))

    def screen_texts_built(self):
        """A screen builds its own copy of a message (a toast, an error, a tip; the reader lists
        them under inventory `screen_texts`), and the book has a screen text row for the same
        screen whose words are nearly, not exactly, the same (#740). A backend fix lands and the
        screen keeps showing its old words; nothing compared the two until a person opened a
        browser. A row whose words the screen shows exactly, or a text the book has no row for,
        is not a gap here."""
        built = self.inv.get("screen_texts") or []
        if not built:
            return
        by_screen = {}
        for t in built:
            by_screen.setdefault(t.get("screen", ""), []).append(t)
        for rid, r in self.T.get("screen_texts", {}).items():
            if action_of(rid) in self.missing:
                continue
            parts = (r.get("screen control") or "").strip().split(".")
            screen = parts[1] if len(parts) >= 2 and parts[0] == "screen" else ""
            want = text_words(r.get("text shown", ""))
            if not want:
                continue
            close = None
            for t in by_screen.get(screen) or built:
                got = text_words(t.get("text", ""))
                if words_match(want, got):
                    close = None
                    break
                if close is None and words_close(want, got):
                    close = t
            if close:
                self.new_or_fold("rule-differs", rid, f"screen text: \"{r.get('text shown', '')}\"",
                                 f"the screen builds its own words, nearly the same: \"{close.get('text', '')}\" "
                                 f"({close.get('kind', 'text')})", source=close.get("source", ""),
                                 cited_rule=r.get("rule"), promised=self.promised(r))

    def page_text(self, aid):
        """The whole hand-written text of an action's page, lower case. `files` holds it
        with the script-written blocks already stripped, so a generated answer page's copy
        of a sibling's words can never make this page look as though it said them."""
        rel = (self.target_actions.get(aid) or {}).get("rel")
        if not rel:
            return ""
        # a removed rule is kept only for its history, so it says nothing about the action now (#269)
        gone = removed_lines(self.T, rel)
        lines = (self.T["files"].get(rel) or "").split("\n")
        return "\n".join(ln for n, ln in enumerate(lines, 1) if n not in gone).lower()

    def live_rules(self, test):
        """{rule id: rule} for each rule that holds and whose id passes test: not removed, not unknown, not in
        conflict. An open question or a removed rule says nothing about what an action does now."""
        return {rid: d for rid, d in self.T["rules"].items()
                if test(rid) and d.get("status") not in ("unknown", "conflict") and not is_removed(self.T, d)}

    def rules_text(self, rules):
        """The ids, titles and sentences of these rules, lower case. A rule id may name the concern by itself."""
        return " ".join(f"{rid} {self.rule_says(d)}".lower() for rid, d in sorted(rules.items()))

    def answer_text(self, aid, asks=True):
        """The text that may settle a concern for an action, lower case: its own page, and the
        shared rules it follows -- its thing's own rules, and any other page's rule it names. One rule
        says the same wherever it is written, on the page or as a rule of the whole thing. With
        asks=False the page's open questions are left out: a question asks, it settles nothing (#269)."""
        text = self.page_text(aid)
        if not asks:
            text = "\n".join(body for head, body in sections(text) if "open questions" not in head)
        thing = thing_of(aid)
        shared = self.live_rules(lambda rid: (action_of(rid) is None and thing_of(rid) == thing)
                                 or (action_of(rid) != aid and rid in text))
        return " ".join([text, self.rules_text(shared)])

    def sends(self, aid):
        """True when the action's page says it sends something to real people (make-decisions' door words)."""
        return any(test == "sends to real people" for test, _ in door_hits(self.page_text(aid)))

    def stores_text_or_sends(self, aid):
        """True when the action writes a text field, or its page says it sends something."""
        a = self.target_actions[aid]
        types = [(self.T["fields"].get(f) or {}).get("type", "").lower() for f in a.get("writes_fields", [])]
        return any("text" in t or "json" in t for t in types) or self.sends(aid)

    def sibling_concerns(self):
        """A concern settled on one action and never mentioned by its sibling of the same verb.

        The book's rules, ripple rows and part-way rows are written per action, so no other
        pass puts two actions of one verb side by side. One create rolled back a half-finished
        write and its sibling left it behind; each page was fine on its own.

        A sibling is cleared when its page or a shared rule mentions the concern (one line of
        prose saying why it does not apply is enough), when its other-cases table has the row
        that answers the concern, or when the concern cannot apply to it (#74).
        """
        by_verb = {}
        for aid, a in self.target_actions.items():
            verb = (a.get("verb") or "").strip()
            # `domain` is the verb of an action no other verb fits, so two domain actions share nothing by their
            # verb alone: they are siblings only on one thing (#269)
            if verb:
                by_verb.setdefault(verb if verb != "domain" else f"domain action of {thing_of(aid)}", []).append(aid)
        cases = {}
        for rid, r in self.T.get("cases", {}).items():
            cases.setdefault(rid.split(".k.", 1)[0], set()).add((r.get("case") or "").strip())
        for verb, aids in sorted(by_verb.items()):
            if len(aids) < 2:
                continue
            settles = {aid: self.answer_text(aid, asks=False) for aid in aids}
            text = {aid: self.answer_text(aid) for aid in aids}
            for concern, c in sorted(SIBLING_CONCERNS.items()):
                says = sorted(aid for aid in aids if any(w in settles[aid] for w in c["words"]))
                if not says:
                    continue
                silent = [aid for aid in aids if aid not in says
                          and not any(w in text[aid] for w in c["words"])
                          and c.get("case") not in cases.get(aid, set())
                          and not (c.get("writes") and not (is_write(self.target_actions[aid]) or self.sends(aid)))
                          and not (c.get("text_or_send") and not self.stores_text_or_sends(aid))]
                for aid in sorted(silent):
                    named = ", ".join(says[:3]) + (" and others" if len(says) > 3 else "")
                    verbs = "settles" if len(says) == 1 else "settle"
                    target = f"{named} {verbs} {concern} on a {verb}; this page never mentions it"
                    unbuilt = self.rows.get(f"missing-action:{aid}")
                    if unbuilt:
                        # no code to differ yet: the row that asks for the action carries it, so it is built in (#269)
                        unbuilt["code_does"] += f" Also: {target}."
                        continue
                    self.new("sibling-differs", aid, target,
                             f"nothing on {aid}'s page answers {concern}, and no row or line says "
                             f"why it does not apply here -- so either it behaves differently from "
                             f"its sibling and nobody wrote that down, or the rule is missing",
                             rid=f"sibling-differs:{aid}.{concern}")

    def all_code(self):
        """(alias, path, lines) for every code file under the code roots, saved automation files
        (.json) too: a formula layer often lives there. Read once."""
        if self._all_code is None:
            self._all_code = list(code_files(self.alias_map, self.code_aliases(), _CODE_EXTS + (".json",)))
        return self._all_code

    def code_text(self, alias, path):
        """The text of one code file from all_code, joined once."""
        if self._code_text is None:
            self._code_text = {(a, p): "\n".join(lines) for a, p, lines in self.all_code()}
        return self._code_text.get((alias, path), "")

    def hazard_lines(self):
        """Each code file that may fall in a known trap. The app's settings name its platform's
        traps (`platform.hazards`, #59), so a fact once written only in notes is checked on every
        run; hazards.py holds the traps any app can fall in. Each row is unplaced, like a seeded
        finding; a confirmer places it."""
        for h in self.hazards:
            says, code = (h.get("says") or "").strip(), (h.get("code") or "").strip()
            if not code or '"' in code:
                sys.exit(f"platform.hazards: {says!r} needs a 'code' text with no double quote in it")
            for alias, path, lines in self.all_code():
                if any(code in line for line in lines):
                    self.add(row("rule-differs", "", UNPLACED, f"known hazard (platform.hazards): {says}",
                                 f"this file uses {code}, the code the hazard names",
                                 source=f'{alias}:{path} "{code}"', hint="platform.hazards",
                                 rid=f"seed:hazard-{seed.slug(says)}@{alias}:{path}"))
        # a flag made from a mock or dev flag in one file gates a screen in another (#247)
        gates = hazards.gate_names((path, lines) for _, path, lines in self.all_code())
        for h in hazards.BUILT_IN:
            for alias, path, lines in self.all_code():
                mark = hazards.first_mark(h, path, lines, gates)
                if mark:
                    self.add(row("rule-differs", "", UNPLACED, f"known hazard: {h['says']}",
                                 f"this file holds {mark}, the words that mark this hazard",
                                 source=f'{alias}:{path} "{mark}"', hint=f"hazards.py {h['name']}",
                                 rid=f"seed:hazard-{h['name']}@{alias}:{path}"))

    def outside_values(self):
        """One row per built action that sends something out: where each value it sends comes from
        (#178). A status label that differs per install looks like any other word in the code, and it
        may sit in a helper, a constant or an argument, so a script cannot find it. Like not_ok_answers,
        this row is a question; the confirmer follows the send and answers it."""
        for aid in sorted(self.target_actions):
            answer = (self.T["cases"].get(f"{aid}.k.outside") or {}).get("rule, example or reason", "").strip()
            code = self.inv_actions.get(aid)
            if not code or not answer or answer.lower().startswith("n/a"):
                continue
            said = (self.T["cases"].get(f"{aid}.k.outside-value") or {}).get("rule, example or reason", "").strip()
            self.new("rule-differs", aid,
                     f"this action sends something out of the app ({answer}), and a status label or picklist choice "
                     f"can differ per install of that system. Is each value it sends the same on every install? Each "
                     f"one is read from that system, comes from a setting, or is named in the book as fixed for all "
                     f"installs. The book's outside-value case says: {said or 'nothing yet'}",
                     "not read yet: a fixed value may sit in a helper, a constant or an argument, so find.py cannot see it",
                     source=code.get("source", ""), rid=f"rule-differs:{aid}.outside-values")

    def settings_read_when_run(self):
        """One row per built action that edits a kind list, when its `read-when-run` case names the rules that read
        its saved settings (#293). The save took a step setting that no runner read, so the step saved and did
        nothing. The book names the runner, but no stored key for a setting, so a script cannot compare what the
        save keeps with what the runner reads. Like outside_values, this row is a question for the confirmer. An
        answer that is n/a or an open question has no runner to read."""
        for aid, a in sorted(self.target_actions.items()):
            if not a.get("edits_kinds") or aid not in self.inv_actions:
                continue
            said = (self.T["cases"].get(f"{aid}.k.read-when-run") or {}).get("rule, example or reason", "").strip()
            runners = [r for r in dict.fromkeys(m.group(0) for m in ID_FIND.finditer(said))
                       if r in self.T["rules"] and self.T["rules"][r].get("status") not in ("unknown", "conflict", "removed")
                       and action_of(r) in self.inv_actions]
            if said.lower().startswith("n/a") or not runners:
                continue
            where = "; ".join(f"{action_of(r)} at {self.inv_actions[action_of(r)].get('source') or 'no source'}"
                              for r in runners)
            self.new("rule-differs", aid,
                     f"this action saves settings on the steps of {', '.join(a['edits_kinds'])}, and the book says "
                     f"{', '.join(runners)} read them when the step runs. Does that runner read each setting the "
                     f"save keeps, under the same stored key? A setting the save keeps and no runner reads does "
                     f"nothing, so it needs a reader or a rule that says so",
                     f"not read yet: the book names no stored key for a setting, so find.py cannot compare the "
                     f"save's keys with the runner's reads. The runner: {where}",
                     source=self.inv_actions[aid].get("source", ""), rid=f"rule-differs:{aid}.read-when-run")

    def set_only_at_create(self):
        """A field a screen shows that only a create writes, while an update of its thing writes other fields
        (#325). A settings panel showed a field that the form stored only when the record was made, and no later
        action could change it. The book's `writes_fields` says who writes each field, and a screen file that
        reads the field's stored key shows it. A rule of the thing, or of an action other than the create, that
        uses the field says what happens to it after create (it is fixed, or another action sets it), so the row
        is left out. A thing with no update action is left alone: whether it may be edited at all is its own
        question, not one of a field."""
        writers, updates = {}, {}
        for aid, a in sorted(self.target_actions.items()):
            for fid in a.get("writes_fields") or []:
                writers.setdefault(fid, []).append(aid)
            if a.get("verb") == "update":
                updates.setdefault(a.get("thing") or thing_of(aid), []).append(aid)
        spoken = {u for rid, d in self.T["rules"].items() if d.get("status") != "removed"
                  and self.target_actions.get(action_of(rid), {}).get("verb") != "create"
                  for u in md.as_list(d.get("uses"))}
        for fid, f in sorted(self.T.get("fields", {}).items()):
            name, ups = stored_name(f), updates.get(thing_of(fid), [])
            made = writers.get(fid, [])
            # a field the platform sets (its meaning says so, the same words reads_no_writer skips) has no
            # action of the app's own to change it
            if not name or not ups or not made or fid in spoken \
                    or any(w in (f.get("meaning") or "").lower() for w in FILLED_ELSEWHERE) \
                    or any(self.target_actions[w].get("verb") != "create" for w in made):
                continue
            # the screen reads the key off a record, in a file that names the thing or its table: `event.key`
            # in a file about something else is another object's key of the same name
            stores = [x for x in (thing_of(fid), self.thing_tables.get(thing_of(fid))) if x]
            shown = next(((a, p, line) for a, p, line in self.stored_key_lines().get(name, [])
                          if hazards.is_screen_file(p) and "read" in field_uses(line, name, record_only=True)
                          and names_store(self.code_text(a, p), stores)), None)
            if not shown:
                continue
            alias, path, line = shown
            self.new("rule-differs", fid,
                     f"{fid} is shown on a screen, and {', '.join(ups)} change other fields of {thing_of(fid)}. Which "
                     f"action changes {fid} after the record is made? The update writes it too, or a rule says it is "
                     f"fixed after create",
                     f"{alias}:{path} shows it, and in the book only {', '.join(made)} writes it (writes_fields)",
                     source=f'{alias}:{path} "{line_quote(line, name)}"', rid=f"rule-differs:{fid}.set-only-at-create")

    def worked_out_apart(self):
        """A screen text that shows a worked-out value (a slot in its words), whose rule reads fields the screen's
        file never reads (#323). A screen worked out a reminder's time zone from the record's own zone, while the
        rule took it from a setting, so the screen showed one time and the reminder went at another. The rule's
        `uses` names its inputs; the screen's file is its control's source. When the file reads none of them, the
        screen is sent the value (fine) or works it out from other inputs (a gap): the confirmer reads which."""
        for rid, r in sorted(self.T.get("screen_texts", {}).items()):
            rule = self.T["rules"].get((r.get("rule") or "").strip())
            if action_of(rid) in self.missing or "*" not in text_words(r.get("text shown", "")) or not rule \
                    or rule.get("status") in ("unknown", "conflict", "removed"):
                continue
            names = sorted({stored_name(self.T["fields"][u]) for u in md.as_list(rule.get("uses"))
                            if u in self.T["fields"]} - {""})
            cid = (r.get("screen control") or "").strip()
            where, text = self.control_file(self.T["controls"].get(cid) or self.inv_controls.get(cid) or {})
            if not names or text is None or any("read" in field_uses(line, n) for line in text.splitlines() for n in names):
                continue
            self.new_or_fold("rule-differs", rid,
                             f"screen text: \"{r.get('text shown', '')}\" shows the value {rule['id']} works out, from "
                             f"{', '.join(names)}. Does the screen show that same value, worked out from the same "
                             f"inputs, or is it sent the value the rule works out?",
                             f"{where} reads none of {', '.join(names)}, so it is sent the value or works it out "
                             f"from other inputs", source=(self.T["controls"].get(cid) or {}).get("source", ""),
                             cited_rule=rule["id"], rid=f"rule-differs:{rid}.worked-out-apart")

    def stored_key_lines(self):
        """{stored key: [(alias, path, line)]} for every field's stored key, read once."""
        if self._key_lines is None:
            names = {stored_name(f) for f in self.T.get("fields", {}).values()} - {""}
            self._key_lines = {}
            for alias, path, lines in self.all_code():
                for line in without_block_comments(path, lines):
                    for word in names.intersection(re.findall(r"[\w$]+", line)):
                        self._key_lines.setdefault(word, []).append((alias, path, line))
        return self._key_lines

    def reads_no_writer(self):
        """A field some code reads and no code writes (#108). A writer stopped writing a stored copy,
        and the reader shows an old or empty value with no error. A field the book says is filled
        from elsewhere is not a gap: the inventory cannot see that writer. A write clears the read only
        when it may reach this field's store, because a wrong clear loses the fault with no word."""
        seen = set()
        text_of = {(a, p): "\n".join(lines) for a, p, lines in self.all_code()}
        for fid, f in sorted(self.T.get("fields", {}).items()):
            name = stored_name(f)
            if not name or name in seen or any(w in (f.get("meaning") or "").lower() for w in FILLED_ELSEWHERE):
                continue
            # a line that writes the key and reads it too counts as a write here, as it always did
            uses = [(a, p, line, ("write" if "write" in use else "read" if use else None))
                    for a, p, line in self.stored_key_lines().get(name, []) for use in [field_uses(line, name)]]
            reads = [u for u in uses if u[3] == "read"]
            writes = [u for u in uses if u[3] == "write"]
            stores = [s for s in (thing_of(fid), self.thing_tables.get(thing_of(fid))) if s]
            # a big file sets a key on many lines, so each file is searched for the store once
            named = {w for w in {u[:2] for u in writes} if names_store(text_of[w], stores)}
            if reads and not any((a, p) in named and not is_schema_line(p, line, name) for a, p, line, _ in writes):
                seen.add(name)
                alias, path, line, _ = reads[0]
                also = f" {writes[0][0]}:{writes[0][1]} sets a key of that name, on something else." if writes else ""
                self.new("reader-misses-shape", fid,
                         f"{fid} is a stored field, and something keeps it up to date. Each fact a screen shows "
                         f"is read from the store a writer keeps.",
                         f"{alias}:{path} reads {name}, and no code writes it, so it shows an old or empty value.{also}",
                         source=f'{alias}:{path} "{line_quote(line, name)}"', rid=f"reader-misses-shape:{fid}.no-writer")

    def decided_differently(self):
        """Two tests of one stored key that differ on a stand-in value (#154): `parent_id == null` here,
        and `parent_id == null || parent_id === "root"` there. Each works the same fact out its own way,
        and they disagree on the value only one of them names. stands_in_for_a_value says which tests count."""
        seen = set()
        text_of = {(a, p): "\n".join(lines) for a, p, lines in self.all_code() if not p.endswith(".json")}
        for fid, f in sorted(self.T.get("fields", {}).items()):
            name = stored_name(f)
            if not name or name in seen:
                continue
            tests = {}
            for where in sorted({(a, p) for a, p, _ in self.stored_key_lines().get(name, [])} & set(text_of)):
                for values, line in tested_values(text_of[where], name):
                    tests.setdefault(where, {}).setdefault(values, line.strip())
            pair = differing_tests(tests, (self.T["choices"].get(fid) or {}).get("values", ()))
            if pair:
                seen.add(name)
                (a1, p1, s1), (a2, p2, s2) = pair
                self.new("rule-differs", fid,
                         f"{fid} is worked out one way: one rule or condition names the test, and every reader uses it.",
                         f"{a1}:{p1} tests {name} against {', '.join(sorted(s1))}, and {a2}:{p2} tests it against "
                         f"{', '.join(sorted(s2))}, so the two disagree on a value only one of them names",
                         source=f'{a1}:{p1} "{line_quote(tests[(a1, p1)][s1], name)}"',
                         rid=f"rule-differs:{fid}.decided-differently")

    def field_values(self, fid):
        """The stored values the book lists for a field: its `choice:` cell, and its thing's states stored as
        `<key> = <value>`."""
        name = stored_name(self.T["fields"].get(fid) or {})
        out = set((self.T["choices"].get(fid) or {}).get("values", ()))
        for sid, s in self.T.get("states", {}).items():
            m = re.match(rf"^\s*`?{re.escape(name)}\s*=\s*`?([\w-]+)", s.get("stored as") or "") if name else None
            if m and thing_of(sid) == thing_of(fid):
                out.add(m.group(1))
        return out

    def mapped_twice(self):
        """Two code files that each map a field's stored values to the words a person reads, and the words differ
        (#154). A read-only view built its own label map beside the editor's, so its words drifted from the
        editor's. A backend or a saved automation that makes the same words for an email or an export is read
        too (#283): a name made in the backend and again on the screen drifted the same way. Only maps of one job
        are compared: words a person reads. A colour, a count or the next state is another job, and a file that
        imports the map holds none."""
        values_of = {fid: self.field_values(fid) for fid in sorted(self.T.get("fields", {}))}
        values_of = {fid: v for fid, v in values_of.items() if len(v) >= 2}
        files = {}                             # field id -> {(alias, path): (text, [map])}
        for alias, path, lines in self.all_code() if values_of else []:
            text = "\n".join(lines)
            if path.endswith(".json"):          # a saved automation keeps its code in a JSON string
                text = text.replace('\\"', '"')
            found = word_maps(text)
            for fid, values in values_of.items():
                mine = [{k: v for k, v in m.items() if k in values} for m in found]
                mine = [m for m in mine if len(m) >= 2]
                if mine:
                    files.setdefault(fid, {})[(alias, path)] = (text, mine)
        for fid, where in sorted(files.items()):
            pairs = [(w1, w2) for i, w1 in enumerate(sorted(where)) for w2 in sorted(where)[i + 1:]
                     if not any(same_map(m1, m2) for m1 in where[w1][1] for m2 in where[w2][1])]
            if not pairs:
                continue
            ((a1, p1), (a2, p2)) = pairs[0]
            (text, (m1, *_)), (_t, (m2, *_)) = where[(a1, p1)], where[(a2, p2)]
            more = f" Other files that differ: {len(pairs) - 1}." if len(pairs) > 1 else ""
            self.new("rule-differs", fid,
                     f"{fid}'s stored values have one map to the words a screen shows, and every screen that shows "
                     f"them uses it, a read-only view too.",
                     f"{a1}:{p1} and {a2}:{p2} each map {fid}'s values to words, and the words differ: "
                     f"{'; '.join(map_differs(m1, m2))}.{more}",
                     source=f'{a1}:{p1} "{_quote_at(text, min(at for at, _w in m1.values()))}"',
                     rid=f"rule-differs:{fid}.mapped-twice")

    def near_copy_reads(self):
        """Two reads of one thing's rows name almost the same fields, and one lacks a field the other names
        (#108). A list's items gained a field and screens were told to act on it, but one read that fed them
        was a joined copy of the list that never carried the new field. Only the fields given to a read count
        (data_lists): a list that no fetch, query or select gets is not what a screen is fed."""
        text_of = {(a, p): "\n".join(lines) for a, p, lines in self.all_code()
                   if not p.endswith(".json")}
        lists_of = {where: data_lists(text) for where, text in text_of.items()}
        reads = {name for name, uses in self.stored_key_lines().items()
                 if any(field_uses(line, name) == {"read"} for _a, _p, line in uses)}
        for thing in sorted(self.T["things"]):
            keys = {stored_name(f): fid for fid, f in sorted(self.T["fields"].items()) if thing_of(fid) == thing}
            keys.pop("", None)
            if len(keys) < 4:
                continue
            stores = [s for s in (thing, self.thing_tables.get(thing)) if s]
            lists = []                         # (alias, path, line, frozenset of keys)
            for (alias, path), text in sorted(text_of.items()):
                if lists_of[(alias, path)] and names_store(text, stores):
                    lists += [(alias, path, line, got) for line, got in field_lists(text, lists_of[(alias, path)], keys)]
            seen = set()
            for a1, p1, _l1, full in lists:
                for a2, p2, line, part in lists:
                    left = full - part
                    if not part < full or len(left) > 2 or len(part) < 3:
                        continue
                    for name in sorted(left & reads):
                        rid = f"reader-misses-shape:{keys[name]}.near-copy@{a2}:{p2}"
                        if rid in seen:
                            continue
                        seen.add(rid)
                        self.new("reader-misses-shape", keys[name],
                                 f"every read of {thing} rows that feeds a screen carries {keys[name]}, so a screen "
                                 f"that acts on it sees it whichever read fed it",
                                 f"{a2}:{p2} reads {thing} with {', '.join(sorted(part))} but not {name}, and "
                                 f"{a1}:{p1} reads the same fields with {name}. A screen fed by the first sees no {name}",
                                 source=f'{a2}:{p2} "{line}"', rid=rid)

    def uneven_pre_checks(self):
        """A screen that checks some of an action's same-shaped refusal rules before the call, and
        leaves the others to the server (#164). The person learns about those only after a save.
        A rule that says it is left to the server on purpose is not counted."""
        for aid, a in sorted(self.target_actions.items()):
            group = {}
            for rid, d in self.T["rules"].items():
                if action_of(rid) != aid or d.get("ears") != "unwanted" or d.get("status") in ("unknown", "conflict", "removed"):
                    continue
                says = self.rule_says(d)
                fields = [u for u in md.as_list(d.get("uses")) if u in self.T["fields"]]
                if len(fields) == 1 and stored_name(self.T["fields"][fields[0]]) and NEEDS_FIELD.search(says) \
                        and not SERVER_ONLY.search(says):
                    group[rid] = stored_name(self.T["fields"][fields[0]])
            if len(group) < 2:
                continue
            for cid in a.get("started_from") or []:
                c = self.inv_controls.get(cid) or {}
                m = SRC.fullmatch((c.get("source") or "").strip())
                base = self.alias_map.get(m.group(1)) if m else None
                path = os.path.join(base, m.group(2)) if base else ""
                if not os.path.isfile(path):
                    continue
                with open(path, errors="ignore") as fh:
                    text = fh.read()
                checked = sorted(r for r, name in group.items() if pre_checks(text, name))
                left = sorted(set(group) - set(checked))
                if checked and left:
                    self.new("rule-differs", aid,
                             f"the screen checks each of these before the call, or a rule says why not: {', '.join(sorted(group))}",
                             f"{m.group(1)}:{m.group(2)} checks {', '.join(checked)} before the call, and leaves "
                             f"{', '.join(left)} to the server, so the person learns of those only after a save",
                             source=c["source"], rid=f"rule-differs:{aid}.uneven-pre-check")
                    break

    def ids_gone(self):
        """An id kept inside a stored value (the inventory's json_id_paths) whose link row says
        `keep` when the target is deleted, with no word on what a reader does with that id (#79).
        A reader that matches the id as text then answers ok with zero matches, not a refusal."""
        for p in self.inv.get("json_id_paths") or []:
            if p.get("own_handle"):
                continue
            holder, path = p.get("holder", ""), p.get("path", "")
            parts = [k for k in re.split(r"[.\[\]]+", path) if k]
            key = parts[-1] if parts else path
            targets = [t for t in (p.get("points_to") or "").split("|") if t and t != "unknown"]
            for lid, link in sorted(self.T["links"].items()):
                if thing_of(lid) != holder or link.get("to") not in targets or key not in link.get("stored at", ""):
                    continue
                cell = (link.get("if target deleted") or "").strip()
                if cell.split(":")[0].strip().lower() != "keep":
                    continue
                uses = " ".join(self.rule_says(d) for d in self.T["rules"].values() if lid in str(d.get("uses", "")))
                if any(w in f"{cell} {uses}".lower() for w in GONE_WORDS):
                    continue
                to = link.get("to")
                self.new("rule-differs", lid,
                         f"{holder} keeps {to} ids inside {path}, and keeps them when the {to} is deleted. "
                         f"A reader refuses an id that no longer resolves, or marks it missing; never an empty success.",
                         f"no row says what a reader of {path} does with the id of a deleted {to}. "
                         f"A reader that matches ids as text answers ok with zero matches",
                         source=p.get("source", ""), rid=f"rule-differs:{lid}.target-gone")

    def second_press(self):
        """A control that starts a write, in a file with no busy guard, so two presses send two
        writes (#58). Every other pass compares book text with book text; this one reads the
        control's own file. Skipped when every action it starts says input-while-busy is n/a."""
        for cid, c in sorted(self.inv_controls.items()):
            acts = self.control_actions(cid, c)
            if not self.control_writes(acts):
                continue
            busy_case = [self.T["cases"].get(f"{a}.k.input-while-busy", {}).get("rule, example or reason", "")
                         for a in acts]
            if all(v.strip().startswith("n/a") for v in busy_case):
                continue
            where, text = self.control_file(c)
            if text is None:
                continue
            if any(w in text.lower() for w in BUSY_WORDS):
                continue
            self.new("rule-differs", cid,
                     f"a second press of \"{c.get('label', cid)}\" while its write runs is blocked, held or "
                     f"refused (input-while-busy of {', '.join(acts)})",
                     f"{where} has no busy state ({', '.join(BUSY_WORDS[:4])}, ...), "
                     f"so two presses send two writes",
                     source=c["source"], rid=f"rule-differs:{cid}.second-press")

    def control_actions(self, cid, c):
        """The built actions a screen control starts: the ones that name it in started_from, and its own list."""
        acts = {a["id"] for a in self.inv_actions.values()
                if any(st.get("ref") == cid for st in a.get("started_from") or [])} | set(c.get("actions") or [])
        return sorted(a for a in acts if a in self.inv_actions)

    def control_writes(self, acts):
        return any(self.inv_actions[a].get("writes") or self.inv_actions[a].get("writes_through_calls") for a in acts)

    def control_file(self, c):
        """(alias:path, text) of the code file a control's source names, or ("", None) when it cannot be read."""
        m = SRC.fullmatch((c.get("source") or "").strip())
        base = self.alias_map.get(m.group(1)) if m else None
        path = os.path.join(base, m.group(2)) if base else ""
        if not os.path.isfile(path):
            return "", None
        with open(path, errors="ignore") as fh:
            return f"{m.group(1)}:{m.group(2)}", fh.read()

    def not_ok_answers(self):
        """One row per screen that calls something: what it shows when an answer is not a plain
        success (#91). Every other pass reads the good answer only, so a refusal shown as an empty
        list, a failed count shown as 0, or old values kept live after a scope change were never
        listed. A script cannot see a screen, so this row is a list of questions; the confirmer
        answers each one (check.py G11)."""
        screens = {}
        for cid, c in sorted(self.inv_controls.items()):
            if not c.get("calls") and not c.get("actions"):
                continue
            sid = ".".join(cid.split(".")[:2])
            screens.setdefault(sid if sid in self.T["defs"] else cid, []).append(cid)
        asks = " ".join(f"{q} {why}." for q, why in NOT_OK_QUESTIONS.items())
        for sid, cids in sorted(screens.items()):
            first = cids[0]
            calls = sorted({self.inv_controls[c].get("calls") or "" for c in cids} - {""})
            kind = "rule-differs"
            self.add(row(kind, sid, self.part_of(first),
                         f"for every call this screen makes ({', '.join(calls) or ', '.join(cids)}), "
                         f"the screen tells the truth when the answer is not a plain success. {asks}",
                         "not read yet: find.py cannot see what a screen shows",
                         source=self.inv_controls[first].get("source", ""),
                         severity=self.guess_severity(kind, first, ""), slice_=self.slice_of(first, kind),
                         feature=self.feature_of(first),
                         rid=f"{kind}:{sid}{NOT_OK_SUFFIX}"))

    def controls_against_save(self):
        """One row per screen control whose save refuses a field the control sets, or whose own code fixes
        the shape of what can be typed (#324). The control and the save rule are written apart, so a picker
        offers what the save refuses, a box refuses what the save takes, or a hint promises what the save
        does not do. A script cannot see what a control offers, so the row holds the questions; the
        confirmer answers each (check.py G11). A control with neither gets no row."""
        refusals = {}
        for rid, d in sorted(self.T["rules"].items()):
            aid = action_of(rid)
            if d.get("ears") != "unwanted" or d.get("status") in ("unknown", "conflict", "removed") \
                    or aid not in self.inv_actions or aid not in self.target_actions:
                continue
            # A refusal names the field the control sets and often the record kind it is refused for
            # (a priority refused on archived boards), so any number of fields counts, as long as one is
            # a field the save writes. An action that lists no written fields counts every field.
            sets = set(self.target_actions[aid].get("writes_fields") or self.T["fields"])
            fields = [u for u in md.as_list(d.get("uses")) if u in self.T["fields"]]
            if sets & set(fields):
                refusals.setdefault(aid, []).append((rid, ", ".join(fields)))
        asks = " ".join(f"{q} {why}." for q, why in SAVE_RULE_QUESTIONS.items())
        for cid, c in sorted(self.inv_controls.items()):
            acts = self.control_actions(cid, c)
            pairs = [p for a in acts for p in refusals.get(a, [])]
            writes = self.control_writes(acts)
            shapes = self.input_shapes(c) if writes else []
            links = self.links_to_states(acts) if writes else []
            if not pairs and not shapes and not links:
                continue
            kind = "rule-differs"
            said = []
            if pairs:
                said.append("the save refuses " + "; ".join(f"{f} ({r})" for r, f in pairs))
            if shapes:
                said.append(f"the control's code fixes what can be typed: {'; '.join(shapes)}")
            if links:
                said.append("the save stores " + "; ".join(links))
            self.add(row(kind, cid, self.part_of(cid),
                         f"\"{c.get('label', cid)}\" offers, accepts and promises only what its save "
                         f"({', '.join(acts)}) takes, and takes all it takes: {'. '.join(said)}. {asks}",
                         "not read yet: find.py cannot see what a control offers or accepts",
                         source=c.get("source", ""), severity=self.guess_severity(kind, cid, ""),
                         slice_=self.slice_of(cid, kind), feature=self.feature_of(cid),
                         rid=f"{kind}:{cid}{SAVE_RULE_SUFFIX}"))

    def links_to_states(self, acts):
        """Each link these actions write that points at a thing with 2 or more states, as `<link> to a <thing>, which
        may be <state>, <state>` (#321). A picker for such a link may offer one state of the target while the link
        may hold any: the link row's end cells say what it holds when its target changes state."""
        out = []
        for fid in sorted({f for a in acts for f in self.target_actions.get(a, {}).get("writes_fields") or []}):
            lid = ((self.T["fields"].get(fid) or {}).get("holds ids of") or "").strip()
            to = (self.T["links"].get(lid) or {}).get("to", "").strip()
            states = [s.get("state", sid) for sid, s in sorted(self.T.get("states", {}).items()) if thing_of(sid) == to]
            if len(states) >= 2:
                out.append(f"{lid} to a {to}, which may be {', '.join(states)}")
        return out

    def input_shapes(self, c):
        """What in a control's file fixes the shape of what can be typed, in the file's own words (#324):
        a box type, a limit, or a hint that names a split, a format or a limit. A plain hint is not one."""
        where, text = self.control_file(c)
        if text is None:
            return []
        found = [m.group(0).strip() for m in INPUT_TYPES.finditer(text)]
        found += [m.group(0).strip() for m in INPUT_LIMITS.finditer(text)]
        found += [m.group(0).strip() for m in INPUT_HINTS.finditer(text)
                  if any(w in m.group(1).lower() for w in HINT_WORDS)]
        return [f"{where}: {', '.join(dict.fromkeys(found))}"] if found else []

    def screen_places(self):
        """Two rows per screen (#182, #107): where it and its controls sit, and how each record it
        names opens. The book said what each action does and that a name is right. Nothing compared
        where the code puts things, so loose buttons passed a book with one menu, and a name with no
        link passed too. A script cannot see a screen, so each row holds the book's words for the
        confirmer. The `where` cells are the one home for a place, so their row is always listed,
        less any cell that waits on an open question. A how-records-open case that says n/a, or names
        an open question or an open rule, has no target."""
        for sid, s in sorted(self.T["screens"].items()):
            controls = {c: v for c, v in sorted(self.T["controls"].items()) if c.startswith(sid + ".")}
            acts = [a for v in controls.values() for a in re.findall(r"[a-z][\w-]*\.[\w-]+", v.get("action", ""))]
            if acts and all(a in self.missing for a in acts):
                continue                    # not built: the missing-action rows cover the screen
            first = next(iter(controls), sid)
            places = [("This screen", s)] + [(v.get("control (words shown)", c), v) for c, v in controls.items()]
            sits = "; ".join(f"{name}: {v.get('where', '')}" for name, v in places
                             if v.get("where") and not self.waits_on_question(v["where"]))
            if sits:
                self.screen_row(sid, s, first, f"Where each thing sits, as a person sees it: {sits}.", "where-actions-sit")
            said = (self.T["screen_cases"].get(f"{sid}.k.how-records-open") or {}).get("rule, example or reason", "").strip()
            rule = self.T["rules"].get(said)
            if said.lower().startswith("n/a") or self.waits_on_question(said) \
                    or (rule and rule.get("status") in ("unknown", "conflict")):
                continue
            says = (self.rule_says(rule) if rule else f"see {said}." if said else
                    "Each record this screen names opens: a link and the screen it goes to, or the page says why it cannot.")
            self.screen_row(sid, s, said if rule else first, says, "how-records-open")

    def waits_on_question(self, cell):
        """A cell has no target yet while a question it names is open. Once answered it is listed again,
        so a cell nobody carried the answer into is not hidden for good (write-prd K90 blocks it too)."""
        return any(self.T["questions"].get(q, {}).get("status") != "answered"
                   for q in re.findall(r"\bq\.[\w-]+", cell))

    def screen_row(self, sid, s, first, says, case):
        kind = "rule-differs"
        self.add(row(kind, sid, self.part_of(first), says,
                     "not read yet: find.py cannot see where a screen puts things",
                     source=s.get("source", ""), severity=self.guess_severity(kind, first, ""),
                     slice_=self.slice_of(first, kind), feature=self.feature_of(first),
                     rid=f"{kind}:{sid}.{case}"))

    def stored_shapes(self):
        """A reader that handles one shape of a stored value, when a writer makes another.

        A stored value can come in more than one shape: a mode field picks which field holds
        the content. A writer that fills field B when the mode is b, and a reader that reads
        only field A, give an empty screen with no error anywhere. No other pass here ever
        put the writers and the readers of one value side by side.

        The book says the shapes: a field whose `required` cell is `when <mode field> = <value>`.
        For each mode field, every code file is read for those fields' stored keys. A file that
        reads some of them but not one that some writer fills is a candidate. A confirmer drops
        it when one fill step makes the value whole before any reader runs.
        """
        groups = {}
        for fid, f in sorted(self.T.get("fields", {}).items()):
            m = _WHEN_MODE.match(f.get("required") or "")
            name = stored_name(f)
            if m and name:
                groups.setdefault(m.group(1), []).append((fid, name, m.group(2)))
        groups = {k: v for k, v in groups.items() if len(v) >= 2}
        if not groups:
            return
        files = list(code_files(self.alias_map, self.code_aliases()))
        for mode_fid, shapes in sorted(groups.items()):
            reads, writes = {}, {}             # file -> {field id: first line number}
            for alias, path, lines in files:
                for n, line in enumerate(lines, 1):
                    for fid, name, _value in shapes:
                        use = field_uses(line, name)
                        if use:
                            (writes if "write" in use else reads).setdefault((alias, path), {}).setdefault(fid, (n, line))
            written = {fid: where for where, got in sorted(writes.items()) for fid in got}
            for where, got in sorted(reads.items()):
                missed = sorted(fid for fid in written if fid not in got)
                if not missed:
                    continue
                alias, path = where
                fid, (_n, line) = sorted(got.items())[0]
                name = next(nm for f, nm, _v in shapes if f == fid)
                quote = line_quote(line, name)
                for miss in missed:
                    value = next(v for f, _nm, v in shapes if f == miss)
                    w_alias, w_path = written[miss]
                    self.new("reader-misses-shape", miss,
                             f"{mode_fid} picks which field holds the content; when it is {value}, "
                             f"the content is in {miss}. Every reader handles every shape.",
                             f"{alias}:{path} reads {fid} but never {miss}, which "
                             f"{w_alias}:{w_path} fills -- so a value in that shape reads as empty here",
                             source=f'{alias}:{path} "{quote}"',
                             rid=f"reader-misses-shape:{miss}@{alias}:{path}")

    def action_in_file(self, alias, path):
        """The book action whose code is in this file, from the inventory's sources, or None."""
        for kind, items in (("action", self.inv_actions.values()), ("control", self.inv_controls.values())):
            for a in sorted(items, key=lambda a: a["id"]):
                m = SRC.fullmatch((a.get("source") or "").strip())
                if m and (m.group(1), m.group(2)) == (alias, path):
                    act = a["id"] if kind == "action" else self.action_for(a["id"])
                    if act in self.target_actions:
                        return act
        return None

    def cited_ids(self):
        """A rule id the code cites, in a comment or a string, that the target book does not have (#317), or has
        renamed (#266). The code then claims a rule nobody can read, and a reader who follows the id finds
        nothing. Only a rule id of a thing the book has counts, so a dotted name of some other code is no lead.
        A rule the as-built book holds is left to rules(), which compares it."""
        T, seen = self.T, set()
        for alias, path, lines in self.all_code():
            for line in lines:
                for m in ID_FIND.finditer(line):
                    cid = m.group(0)
                    if cid in seen or shape(cid) != "rule" or thing_of(cid) not in T["things"] or cid in T["defs"] \
                            or (self.A and cid in self.A["rules"]) or not in_comment_or_string(line, m.start()):
                        continue
                    seen.add(cid)
                    live = live_id(T, cid)
                    if live != cid:
                        bid, says = live, f"the code cites {cid}, an old id: the book renamed it {live}. A cited id is the live one"
                    else:
                        bid = action_of(cid) if action_of(cid) in self.target_actions else thing_of(cid)
                        says = f"every rule the code cites is a rule of the book; the book has no {cid}"
                    self.new("rule-differs", bid, says,
                             f"{alias}:{path} names {cid}. Either the book lacks the rule the code follows, or the code "
                             f"names a rule that is gone", source=f'{alias}:{path} "{quote_holding(line, cid)}"',
                             rid=f"rule-differs:{cid}.cited@{alias}:{path}")

    def shared_gates(self):
        """Two or more book actions the code runs through one endpoint (one automation, or one source line), whose
        book `who_may` differ (#319). A gate written once for the endpoint asks one action's right for all of them:
        an empty create was refused for lacking the import right. One row per action of such an endpoint."""
        groups = {}
        for aid, a in sorted(self.inv_actions.items()):
            key = a.get("automation") or (a.get("source") or "").strip()
            if key and aid in self.target_actions:
                groups.setdefault(key, []).append(aid)
        for key, aids in sorted(groups.items()):
            rights = {aid: sorted(self.target_actions[aid].get("who_may") or []) for aid in aids}
            if len({tuple(r) for r in rights.values()}) < 2:
                continue
            each = "; ".join(f"{a}: {', '.join(r) or 'nobody named'}" for a, r in sorted(rights.items()))
            where = self.inv_actions[aids[0]].get("automation_name") or key
            for aid in aids:
                self.new("access", aid,
                         f"one endpoint ({where}) runs {len(aids)} actions whose rights differ ({each}). Its gate asks "
                         f"the right of the action being done, never one right for every action it runs",
                         "not read yet: find.py cannot see which right the gate asks for which action",
                         source=self.inv_actions[aid].get("source", ""), rid=f"access:{aid}.gate-per-action")

    def run(self, no_code=False):
        """With no code, every action is missing, so its whole page is the work. The other joins
        compare against code or the as-built book; S2 (decide-cases) reads each slice's cases."""
        self.missing_actions()
        if no_code:
            return sorted(self.rows.values(), key=lambda r: (r["part"], r["kind"], r["id"]))
        self.not_built_pages()
        self.missing_controls()
        self.stale_actions()
        self.reader_gaps()
        self.catalogue_gaps()
        self.trigger_path_skips()
        self.screen_text_mismatches()
        self.screen_texts_built()
        self.sibling_concerns()
        self.stored_shapes()
        self.second_press()
        self.not_ok_answers()
        self.controls_against_save()
        self.screen_places()
        self.ids_gone()
        self.hazard_lines()
        self.outside_values()
        self.settings_read_when_run()
        self.set_only_at_create()
        self.worked_out_apart()
        self.reads_no_writer()
        self.decided_differently()
        self.uneven_pre_checks()
        self.mapped_twice()
        self.near_copy_reads()
        self.cited_ids()
        self.shared_gates()
        self.rules()
        if self.A:
            self.table_rows("ripple", "ripple-differs")
            self.table_rows("partway", "part-way-differs")
            self.access()
            self.privacy()
        return sorted(self.rows.values(), key=lambda r: (r["part"], r["kind"], r["id"]))

    def pointer_ids(self):
        """Question and decision ids whose own row already has a candidate (in
        self.rows, after run()): a seed bullet naming only the question or the
        decision, not the rule or row itself, is still a duplicate (todo.16)."""
        covered = {r["book_id"] for r in self.rows.values() if r.get("book_id")}
        out = set()
        for qid, q in self.T.get("questions", {}).items():
            if any(b in covered for b in md.as_list(q.get("blocks"))):
                out.add(qid)
        for rid, d in self.T.get("rules", {}).items():
            dec = (d.get("decision") or "").strip()
            if rid in covered and dec and dec.lower() != "none":
                out.add(dec)
        return out


def text_words(text):
    """The words of a screen text, lower case; a `<name>`, `${expr}` or `{slot}` is one `*` that
    matches any word."""
    text = re.sub(r"<[^>]*>|\$\{[^}]*\}|\{[^}]*\}", " * ", text or "")
    return re.findall(r"[a-z0-9']+|\*", text.lower())


def same_words(a, b):
    """True when two texts shown to a person have the same words, whatever the case or the spaces. Every clear
    and compare of shown words uses it, so "Print list" and "Print List" never get two answers."""
    return text_words(a) == text_words(b)


def screen_texts(text):
    """Each string, and each text between two tags, in a code file: what a screen may show."""
    return [m.group(1) for m in re.finditer(r"(?=[\"'`>]([^\"'`<>\n]{1,200})[\"'`<])", text)]


def words_match(want, got):
    return len(want) == len(got) and all(a == b or "*" in (a, b) for a, b in zip(want, got))


def words_close(want, got):
    """Nearly the same words: the same length give or take 2, and at least half the words shared."""
    a, b = {w for w in want if w != "*"}, {w for w in got if w != "*"}
    if not a or not b or abs(len(want) - len(got)) > 2:
        return False
    return len(a & b) / len(a | b) >= 0.5


def case_text(r):
    """The case words of a ripple or part-way row, lower case, with no punctuation, for comparing two books."""
    v = r.get("what happens to the linked thing") or r.get("what happens to the person") or ""
    return " ".join(re.findall(r"[a-z0-9]+", v.lower()))


def old_versions(inv, alias_map):
    """One warning per inventory row that names a lower version of its file than one on disk
    (#76). The inventory keeps the version a file had when the code reader ran; a newer file
    saved since then means the gaps are judged against old code."""
    out = []
    for key, items in sorted(inv.items()):
        for r in items if isinstance(items, list) else []:
            m = SRC.fullmatch(str(r.get("source") or "").strip()) if isinstance(r, dict) else None
            if not m or r.get("version") in (None, "") or not alias_map.get(m.group(1)):
                continue
            folder, name = os.path.split(os.path.join(alias_map[m.group(1)], m.group(2)))
            v = str(r["version"])
            if not v.isdigit():
                continue
            parts = re.match(rf"^(.*)(?<!\d){re.escape(v)}(?!\d)(.*)$", name)
            if not parts or not os.path.isdir(folder):
                continue
            same = re.compile(rf"^{re.escape(parts.group(1))}(\d+){re.escape(parts.group(2))}$")
            newer = max(((int(g.group(1)), f) for f in os.listdir(folder) for g in [same.match(f)] if g),
                        default=(0, ""))
            if newer[0] > int(v):
                out.append(f"{key} {r.get('id')} names {name} (version {v}), but {newer[1]} is on disk: "
                           f"run the code reader again before you trust these gaps")
    return out


NO_CODE_FILE = "no-code.json"


def read_inventory(path):
    """The inventory, or {} for a new app. A missing inventory means no code only when there is no
    backend folder for the code reader to read; otherwise the reader has not run yet."""
    if os.path.isfile(path):
        return load_json(path)
    backend = settings.load().folder("backend")
    if backend and backend.is_dir():
        sys.exit(f"No inventory at {path}, and folders.backend ({backend}) exists. Run the code reader first; "
                 "with no code yet it writes an inventory that holds nothing.")
    return {}


def reads_no_code(inv):
    """True for a new app: the inventory holds no action, automation or screen control read from
    code. A frames reader's inventory is drawn, not code."""
    from_code = any(s.get("kind") != "frames" for s in inv.get("sources") or [])
    return not from_code or not any(inv.get(k) for k in ("actions", "automations", "screen_controls"))


def write_no_code(out, rows, finder, scoped=False):
    """With no code, every not-built row is true and there is nothing for a confirm agent to read.
    Writes the rows confirmed to done/no-code.json and returns their ids. With no code to quote,
    `source` is the book's own source for the row. A row another done file holds, or one a later
    step closed, is kept as it is, so a second run changes nothing. A scoped run (--only) keeps the
    rows outside its scope; a full run drops a confirmed row the book no longer asks for."""
    done_dir = os.path.join(out, "done")
    path = os.path.join(done_dir, NO_CODE_FILE)
    old = load_json(path) if os.path.isfile(path) else []
    others = set()
    for f in sorted(os.listdir(done_dir)) if os.path.isdir(done_dir) else []:
        if f.endswith(".json") and f != NO_CODE_FILE:
            got = load_json(os.path.join(done_dir, f))
            others |= {r.get("id") for r in (got.get("rows", []) if isinstance(got, dict) else got)}
    now = {r["id"] for r in rows}
    kept = [r for r in old if r["id"] not in others
            and (r.get("status") != "confirmed" or (scoped and r["id"] not in now))]
    skip = others | {r["id"] for r in kept}
    new = [dict(r, status="confirmed", found_by="find.py: no code", source=finder.book_source(r),
                code_does="no code yet, so none of this is built") for r in rows if r["id"] not in skip]
    out_rows = sorted(kept + new, key=lambda r: r["id"])
    save_json(path, out_rows)
    return {r["id"] for r in out_rows}


def in_scope(r, prefixes, held=()):
    """A row is in scope when its book id, id or slice starts with a prefix, or its book id is one that holds a
    prefix's rule (`held`, Finder.held_by). A seeded row has no book id yet: it is kept when its text names a prefix."""
    if r.get("book_id") and r["book_id"] in held:
        return True
    for p in prefixes:
        if any((r.get(k) or "").startswith(p) for k in ("book_id", "slice")) or r["id"].split(":", 1)[-1].startswith(p):
            return True
        if not r.get("book_id") and any(p in (r.get(k) or "") for k in ("target_says", "code_does", "hint")):
            return True
    return False


def scope_clash(out, prefixes, own):
    """Why this scoped run may not write into `out`, or None. A gaps folder holds one run: the full list, or
    one scope. A scoped run in the full list's folder would shrink data/gaps.json to its scope, and later steps
    read it. A second scope in a folder whose confirmers already wrote done/ files would write over them,
    since a done file is named after its part only. `own` is the folder this scope gets by default."""
    path = os.path.join(out, "candidates.json")
    if not prefixes or not os.path.isfile(path):
        return None
    had = sorted(load_json(path).get("only") or [])
    done = os.path.join(out, "done")
    done_files = [f for f in (os.listdir(done) if os.path.isdir(done) else []) if f.endswith(".json")]
    if had == sorted(set(prefixes)) or (had and not done_files):
        return None
    holds = f"the scope {', '.join(had)}, with rows in done/" if had else "the full gap list"
    return f"{out} holds {holds}. Leave out --out: this scope then writes to its own folder, {own}"


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("book")
    ap.add_argument("--inventory", required=True)
    ap.add_argument("--as-built")
    ap.add_argument("--seed", action="store_true",
                    help="each open finding in <book>/data/findings.json becomes a candidate row")
    ap.add_argument("--out")
    ap.add_argument("--only", action="append", default=[],
                    help="keep only rows whose book id, id or slice starts with this (repeat for more); "
                         "use it for a scoped run, never edit candidates.json by hand")
    args = ap.parse_args()
    book = os.path.abspath(args.book)
    as_built = os.path.abspath(args.as_built) if args.as_built else None
    if as_built and not os.path.isdir(as_built):
        sys.exit(f"no as-built book at {as_built}")
    main_gaps = os.path.join(work_dir(book), "gaps")
    own = os.path.join(main_gaps, scope_folder(args.only)) if args.only else main_gaps
    out = os.path.abspath(args.out) if args.out else own
    clash = scope_clash(out, args.only, own)
    if clash:
        sys.exit(clash)
    if out == main_gaps and not list_book(out):
        sys.exit(f"refused: {out} is the full list's folder, but its book cannot be read back from it, so the rows "
                 f"would not reach {data.path(book, 'gaps')}. Check folders.book and folders.work in product-book.json")
    inv = read_inventory(args.inventory)
    no_code = reads_no_code(inv)
    inv_dir = os.path.dirname(os.path.abspath(args.inventory))
    alias_map = aliases(inv, [book, as_built], inv_dir)

    finder = Finder(book, {} if no_code else inv, as_built, alias_map, settings.load().get("platform.hazards") or [])
    rows = finder.run(no_code)
    known_ids = {r["book_id"] for r in rows if r.get("book_id")} | finder.pointer_ids()
    renamed = renamed_ids(finder.T)
    # a finding that names a renamed id is about the row its live id names, so it is not seeded twice (#266)
    known_ids |= {o for o, live in renamed.items() if live in known_ids}
    try:
        seeded = seed.rows(book, known_ids) if args.seed else []
    except data.DataError as e:
        sys.exit(f"refused: the findings cannot be seeded: {e}")
    rows += seeded
    dropped_seeded = 0
    empty_scopes = []
    if args.only:
        held = {b for p in args.only for b in finder.held_by(p)}
        keep = [r for r in rows if in_scope(r, args.only, held)]
        # a scope that keeps no row says so: its ticket would wait with nothing to build, and nobody would know why
        empty_scopes = [p for p in args.only if not any(in_scope(r, [p], finder.held_by(p)) for r in keep)]
        kept_ids = {id(r) for r in keep}
        dropped_seeded = sum(1 for r in seeded if id(r) not in kept_ids)
        rows = keep
    head = {"made_at": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
            "book": book, "as_built": as_built, "inventory": os.path.abspath(args.inventory) if inv else None,
            "seed": data.path(book, "findings") if args.seed else None, "only": sorted(set(args.only))}
    # The same lines are printed as warnings below. A script reads this list, never the warning text.
    old = old_versions(inv, alias_map)
    # renamed: {old id: live id}, so join.py moves a done row written on an old id onto its live row (#266)
    save_json(os.path.join(out, "candidates.json"), dict(head, old_inventory=old, renamed=renamed, rows=rows))

    todo = os.path.join(out, "todo")
    os.makedirs(todo, exist_ok=True)
    for f in os.listdir(todo):
        if f.endswith(".json"):
            os.remove(os.path.join(todo, f))
    done = write_no_code(out, [r for r in rows if r["id"] in finder.rows], finder, bool(args.only)) if no_code else set()
    by_part = {}
    for r in rows:
        if r["id"] not in done:
            by_part.setdefault(r["part"], []).append(r)
    for part, rs in by_part.items():
        save_json(os.path.join(todo, f"{part}.json"), rs)

    problems = join.join(out)
    print(f"candidates: {len(rows)}" + (f"  (only {', '.join(args.only)})" if args.only else "") + (
        "" if as_built else "  (no --as-built: the target book's today rules stand in for its rules; "
                            "ripple, part-way, access and privacy joins skipped)"))
    for k, n in sorted(Counter(r["kind"] for r in rows).items()):
        print(f"  kind {k}: {n}")
    for p, rs in sorted(by_part.items()):
        print(f"  part {p}: {len(rs)}  -> todo/{p}.json")
    if no_code:
        print(f"no code yet: every action is not built. {len(done)} rows confirmed in done/{NO_CODE_FILE}, "
              "no confirm agent needed")
    joined = list_book(out)
    print(f"wrote {out}/candidates.json, gaps.md and " + (data.path(joined, "gaps") if joined else "gaps.json"))
    if args.only and args.seed:
        # a scoped run drops every seeded finding that names no prefix; say how many (the second run dropped
        # 692 with no word)
        print(f"--only dropped {dropped_seeded} of {len(seeded)} seeded findings rows (they name no --only prefix)")
    for p in empty_scopes:
        print(f"--only {p}: no row. No join finds a difference there: the code does what the book says, or the id "
              f"names nothing in the book")
    for w in old:
        print("warning:", w)
    for p in problems:
        print("problem:", p)
    sys.exit(1 if problems else 0)


if __name__ == "__main__":
    main()
