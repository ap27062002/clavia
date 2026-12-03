"""Checks a product book (STRUCTURE.md) and, when given one, the inventory a code reader made.

Run:  python3 check.py <book-dir> [--inventory <inventory.json>] [--done] [--full]
      python3 check.py <book-dir> --only <ids> [--changed <paths> | --changed-since <git ref>]

Prints one line per check:  <CHECK-ID> <block|report> <count> <first 5 failing ids>
A check that blocks also prints every failing item under its line. --full does that for every check.
Exit code 1 when any blocking check counts more than 0.

Without --inventory the inventory checks (INV1 to INV4, R10 to R12) print "skipped".
Without --done the done checks (D1 to D5) print "skipped". Run with --done before you call a book done.
J1 to J7 check journeys.md and the reads and undoes keys (journeys.py). A book with no journeys.md
gets report R37, not a block, even with --done.

--only <ids> (a comma list, like K24,K08) runs only those checks, plus any check whose shared
data one of them reads (see DEPENDS below). Use this while writing one page.

--changed <paths> (a comma list of pages, relative to the book folder) or --changed-since <git ref>
(every file 'git diff --name-only' lists as changed, in the whole repo) narrows the report to those
pages and the pages that link to or from them: a page a changed page's ids point to, a page that names
an id a changed page defines, and a page whose sources quote a changed file outside the book (so a
change to code alone still checks the pages that quote it). Every check still reads the whole book, because a check like "every id used is defined"
cannot judge one page honestly without it; only the report is narrowed. K36 (does generated/ and
answers/ match a fresh build of the WHOLE book) cannot be judged from one page at all, so a narrow run
skips it by default and says so; ask for it by name with --only K36 to run it anyway (slow).

Neither flag changes the plain `check.py <book-dir>` run: same checks, same pages, same output, same
exit code as always. Narrowing is opt-in.
"""
import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
from collections import defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import data  # noqa: E402
import journeys  # noqa: E402
import levels  # noqa: E402
import md  # noqa: E402
import prose  # noqa: E402
from ids import FIND, FULL, shape, thing_of, action_of, kind_id  # noqa: E402
from parse import (parse, is_removed, removed_lines, live_text, live_actions, live_features, later_when, is_write, ids_in, is_na, unknown_id, strip_code, front_heading_gaps, CORE_VERBS, VERBS, END_COLS,  # noqa: E402
                   ANSWERS, STATUSES, RULE_STATUSES, CASE_KINDS, MULTI_WRITE_ONLY_CASES, OPEN_SCREEN_CASES, READ_ONLY_CASES, EVERY_PAGE_CASES,
                   READ_CAP_CASES, SERVER_CHECK_CASES, OUTSIDE_VALUE_CASES, OUTSIDE_NOT_CASES, ALWAYS_CASES, NUMBER_CASES, COPY_CASES, CONFIRM_CASES,
                   LANDS_CASES, SETTING_CASES, LOST_ANSWER_CASES, DIALOG_CASES,
                   asked_always,
                   SCREEN_CASE_KINDS, PIECES_ONLY_CASES, SPEED_CASES, RECORD_CASES, KEYBOARD_CASES, WHERE_SHOWN_CASES, WHEN_MODE, EARS, SRC, OLD_SRC)

INV_CHECKS = [("INV1", "every action page names a started_from that the inventory has (a page with status removed is skipped)"),
              ("INV2", "every inventory action has an action page or a not-written row"),
              ("INV3", "every inventory json id path has a link row on its holder's thing page"),
              ("INV4", "every inventory thing has a folder or a not-written row"),
              ("INV5", "every start the inventory gives an action is on its page: in started_from, or dropped "
                       "with a reason in not_started_from")]
DONE_CHECKS = [("D1", "every one-way door at a level open for its feature is answered by a person: a decision by a person "
                       "(not an agent, not a delegated pick), "
                       "or a pm: answer row (levels.py: a feature at depth small opens main only)"),
               ("D2", "every decision changes at least one row (a floor decision with 'reference:' is carried by its rules)"),
               ("D3", "every PM answer row names a question of the book, and that question is answered (a slice's one-way door: a book decision answers it)"),
               ("D4", "the book has at least one thing page and one action page, so an empty book is never done"),
               ("D5", "every PM answer reaches a live part of the book: some page or rule that is not removed names its "
                      "question, besides the question's own block")]
# alias names whose files say what should be, not what runs: a PM answer, a design frame, a screen seen in another
# product, a saved help page (SKILL.md, "Where facts come from")
NOT_CODE = {"pm", "fig", "proto", "shot", "web"}
# K112: the most words a feature name may have. "Privacy access and delete requests" is 5.
FEATURE_NAME_WORDS = 5
# alias names that show screens only: a design frame, or a clickable prototype that is not the real app.
# They give screens, controls, started_from and screen text, never a behaviour rule alone (SKILL.md)
SCREEN_ONLY = {"fig", "proto"}
SILENT = re.compile(r"\b(?:is|are|was) silent\b|\b(?:docs?|reference) (?:does|do) not say\b|\bsays nothing\b", re.I)
NUMBER_WORDS = {w: n for n, w in enumerate("zero one two three four five six seven eight nine ten eleven twelve thirteen "
                                           "fourteen fifteen sixteen seventeen eighteen nineteen".split())}
NUMBER_WORDS.update({w: 10 * n for n, w in enumerate("twenty thirty forty fifty sixty seventy eighty ninety".split(), 2)})
NUMBER_SCALES = {"thousand": 1000, "million": 1000000}
# One number in words, by the order English says it: "twenty-five", "two hundred and five", "two thousand and five".
# Only that order joins, so "two-three days" stays 2 numbers, and the words of a range never add up.
_WORD_UNDER_20 = "|".join(w for w, n in NUMBER_WORDS.items() if n < 20)
_WORD_ONE_DIGIT = "|".join(w for w, n in NUMBER_WORDS.items() if 0 < n < 10)
_WORD_TENS = "|".join(w for w, n in NUMBER_WORDS.items() if n >= 20)
_JOIN = r"(?:\s+and\s+|[\s-]+)"
_UNDER_100 = rf"(?:(?:{_WORD_TENS})(?:[\s-]+(?:{_WORD_ONE_DIGIT}))?|{_WORD_UNDER_20})"
_UNDER_1000 = rf"(?:(?:a\s+|{_UNDER_100}[\s-]+)hundred(?:{_JOIN}{_UNDER_100})?|{_UNDER_100})"
_SCALED = rf"(?:(?:a\s+|{_UNDER_1000}[\s-]+)(?:{'|'.join(NUMBER_SCALES)}))"
WRITTEN_NUMBER = re.compile(rf"\b(?:{_SCALED}(?:{_JOIN}{_SCALED})*(?:{_JOIN}{_UNDER_1000})?|{_UNDER_1000})\b", re.I)
NUMBER_SHORT = {**NUMBER_SCALES, "k": 1000, "K": 1000, "M": 1000000}
# The letters that may touch a number as its unit. Any others make a name. Case counts: 5m is minutes, 5M is a million.
# A number with a unit not listed here is not read, so K89 misses it and stops nothing.
TOUCHING_UNIT = "ms|s|secs?|m|mins?|h|hrs?|d|w|wks?|mos?|y|yrs?|am|pm|AM|PM|[kKmMgGtT][bB]|[kKmMgG]?bps|fps|[kKmM]?[hH]z|px|dp|x|p"
WHOLE_NUMBER = re.compile(rf"\b(\d(?:[\d,.]*\d)?)(?:\s*({'|'.join(NUMBER_SHORT)})\b|(?:{TOUCHING_UNIT})?(?!\w|[.,]\d))")
REFUSE = re.compile(r"\brefuse|\bis refused\b|\bcannot\b|\bshall not\b|\bblocks?\b", re.I)
CLICK = re.compile(r"^\s*(?:navigate|click|select|go to|drag|open|make sure|note|tip|do not)\b"
                   r"|\b(?:drop-down|dropdown|appears?|button|menu|tab|dialog)\b", re.I)
INV_REPORTS = [("R10", "book actions the inventory does not have"),
               ("R11", "inventory kinds with no kind row"),
               ("R12", "inventory screen controls with no control row"),
               ("R23", "action pages marked 'ours: no-code-yet' that INV1 skips (the code has no start for them)"),
               ("R42", "not-written rows whose id the inventory no longer has (renamed or gone from the code)"),
               ("R46", "screens the inventory's controls sit on that have no screen row (a screen built under "
                       "a code root the screen step did not read)"),
               ("R40", "read-only items that others call, with no page and no not-written row (what they do with an "
                       "empty input is no rule yet; once one has a page, K77 asks)"),
               ("R48", "control rows the inventory does not have, whose action cell does not say 'no action: gone: "
                       "<what took it out>' and whose where cell does not start 'ours:' (templates/screens.md); "
                       "skipped for a screen the reader did not read"),
               ("R49", "action pages INV1 accepts only through a control row of the book, on a screen the reader did "
                       "not read (inventory gaps.screens_not_read)")]

# A few checks read a list another check fills while it runs (K19 fills `used`, which K20 reads; and so on).
# --only must keep both ends of a pair, or the reader sees an empty list and wrongly says "no fault" (NOT that
# it can't be judged - it silently passes). This is every such pair today.
DEPENDS = {"K20": {"K19"}, "R07": {"F1"}, "R08": {"F3"}, "R14": {"F2"}}


def numbers_in(text):
    """Each number as a whole token, so the 3 of "last 3 days" is not found inside "last 30 days". 1,000 is 1000, and so
    are 1k and 1 thousand. A unit may touch it: 3d is 3, 500ms is 500. A 3rd, 5xx, step 2a or k8s is a name, no number."""
    def whole(m):
        n = re.sub(r"(?<=\d),(?=\d{3}\b)", "", m.group(1))
        if m.group(2) and n.replace(".", "", 1).isdigit():
            return str(round(float(n) * NUMBER_SHORT[m.group(2)]))
        return n
    return [whole(m) for m in WHOLE_NUMBER.finditer(text)]


def number_words_as_digits(text):
    """Each number written in words, as digits: "fifty cards" is 50 cards, "two hundred and five" is 205."""
    def digits(m):
        total = part = 0
        for word in re.findall(r"[a-z]+", m.group(0).lower()):
            if word == "hundred":
                part = (part or 1) * 100
            elif word in NUMBER_SCALES:
                total, part = total + (part or 1) * NUMBER_SCALES[word], 0
            else:
                part += NUMBER_WORDS.get(word, 0)   # "a" and "and" add nothing
        return str(total + part)
    return WRITTEN_NUMBER.sub(digits, text)


def floor_aliases(decision):
    """The aliases a floor decision names: `reference: [mk]`. make-decisions keeps one pick's own quote or
    `silent: <why>` under the same key. That is no alias, and it does not say the book copies a product."""
    return [a for a in md.as_list(decision.get("reference")) if re.fullmatch(r"[a-z]+", a) and a != "silent"]


def expand_only(ids):
    """The check ids --only must actually run: every id asked for, plus (DEPENDS) the id that fills
    the list it reads. Pure set math; call it once and pass the result to run()."""
    closure = set(ids)
    added = True
    while added:
        added = False
        for cid in list(closure):
            for dep in DEPENDS.get(cid, ()):
                if dep not in closure:
                    closure.add(dep)
                    added = True
    return closure


def compute_scope(B, changed):
    """The narrow-run scope: the changed pages, plus every page a changed page's ids point to, plus
    every page that names an id a changed page defines, plus every page whose sources quote a changed
    file outside the book (an absolute path), so a code-only change still checks the pages that quote
    that code. A lookup over the parse a full run already did (defs: id -> the pages that define it;
    refs: id -> the pages that use it), not a second read of the book."""
    defs, files = B["defs"], B["files"]
    defined_on = defaultdict(set)
    for i, rels in defs.items():
        for rel in rels:
            defined_on[rel].add(i)
    scope = set(changed)
    code = {os.path.realpath(p) for p in changed if os.path.isabs(p)}
    if code:
        for rel, text in files.items():
            for m in SRC.finditer(text.replace("\\|", "|")):
                base = B["aliases"].get(m.group(1))
                if base and os.path.realpath(os.path.join(base, m.group(2))) in code:
                    scope.add(rel)
                    break
    for rel in changed:
        if rel not in files:
            continue   # a changed path outside the book (or already gone): nothing more to add for it
        for i in dict.fromkeys(ids_in(files[rel])):
            scope.update(defs.get(i, ()))
        for i in defined_on.get(rel, ()):
            scope.update(B["refs"].get(i, ()))
    return scope


PAGE_PATH = re.compile(r"[\w.-]+(?:/[\w.-]+)*\.md")


def in_scope_item(item, scope, defs, files=()):
    """True when a check's failing item names a page in scope (its text holds the page's path, or an
    id that page's own front matter or table row defines). False when it names a book page that is
    out of scope, even with no id in it (a prose source fault reads "<page>:<line> : quote not in
    ...", and was kept by mistake: a one-page run showed 5 faults from an unrelated page). True when
    the item names no page and no id at all, so a narrow run never hides a fault just because it
    could not place one - see the module docstring: only the report is narrowed, every check still
    reads the whole book."""
    s = str(item)
    if any(rel in s for rel in scope):
        return True
    if any(p in files for p in PAGE_PATH.findall(s)):
        return False
    ids = dict.fromkeys(ids_in(s))
    if not ids:
        return True
    return any(any(rel in scope for rel in defs.get(i, ())) for i in ids)


# ---- K61: a specification against the book's own scope list -------------------------------
# A spec folder is a sibling of the book, named by the same convention the work folder uses:
# book `<book>/` -> `<work>/pm/`. Nothing names it in the book, so a book with no spec folder
# simply has nothing to compare and the check reports no items.
SPEC_SUFFIXES = (".md", ".txt", ".html", ".htm")
SCOPE_STOP = {"the", "and", "or", "a", "an", "of", "for", "in", "on", "to", "its", "own", "other",
              "out", "scope", "page", "pages", "tool", "tools", "products", "product", "this"}


def specs_dir_for(root):
    """`<work>/pm`, the folder incoming specifications go in."""
    return os.path.join(work_dir_for(root), "pm")


def work_dir_for(root):
    """The book's work folder. When `root` is the book named in the app's product-book.json, it is
    its folders.work. Otherwise it is `<book>-work`."""
    root = os.path.abspath(root).rstrip(os.sep)
    try:
        sys.path.insert(0, os.path.join(HERE, "..", "..", "..", "..", "scripts"))
        import settings
        s = settings.load(root)
        if s.path and os.path.realpath(str(s.folder("book"))) == os.path.realpath(root) and s.folder("work"):
            return str(s.folder("work"))
    except Exception:
        pass
    return os.path.join(os.path.dirname(root), os.path.basename(root) + "-work")


GAPS_DATA = "data/gaps.json"


def gap_rows(book):
    """[(where, row)] for every gap row of the book, from data/gaps.json (data.py). `where` is GAPS_DATA.
    [] when the book has no gap rows."""
    try:
        return [(GAPS_DATA, r) for r in data.load(book, "gaps")]
    except data.DataError:
        return []


def read_specs(specs):
    """[(file name, text)] for every specification in the folder, whitespace flattened and CASE
    KEPT, because a one-word scope entry is only matched as the proper noun it is. HTML is
    stripped to its text, because a PM often hands over an exported document rather than
    Markdown."""
    out = []
    if not specs or not os.path.isdir(specs):
        return out
    for name in sorted(os.listdir(specs)):
        if not name.lower().endswith(SPEC_SUFFIXES) or name.upper().startswith("README"):
            continue
        try:
            with open(os.path.join(specs, name), errors="replace") as f:
                text = f.read()
        except OSError:
            continue
        if name.lower().endswith((".html", ".htm")):
            text = re.sub(r"<[^>]*>", " ", text)
        out.append((name, re.sub(r"\s+", " ", text)))
    return out


def scope_rows_out(files):
    """Every entry the book records as OUT of scope, as (where, phrase, whole row text).

    Two places hold them, and both are read because each catches what the other misses:
    overview.md's "What it is not" table names whole areas, and features.md's "in or out"
    column names one feature at a time. An item listed inside an out row's reason cell,
    comma-separated, is an entry of its own - that is how a list of excluded add-ons is written."""
    rows = []
    overview = files.get("part-0-front/overview.md", "")
    in_not = False
    for line in overview.splitlines():
        if line.startswith("#"):
            in_not = bool(re.search(r"what it is not|not doing|out of scope", line, re.I))
            continue
        if not in_not or not line.strip().startswith("|"):
            continue
        cells = md.split_row(line)
        if len(cells) < 2 or set(cells[0]) <= set("-: ") or cells[0].strip().lower() == "not doing":
            continue
        rows.append(("part-0-front/overview.md", cells[0].strip(), line))
        for item in re.split(r"[;,]", re.sub(r"^[^:;]*out of scope:?", "", cells[1], flags=re.I)):
            item = item.strip(" .")
            if item and len(item.split()) <= 6:
                rows.append(("part-0-front/overview.md", item, line))

    for line in files.get("part-0-front/features.md", "").splitlines():
        if not line.strip().startswith("|"):
            continue
        cells = md.split_row(line)
        if len(cells) < 6 or not re.match(r"\s*out\b", cells[4], re.I):
            continue
        name = cells[1].strip()
        if name and not name.startswith("n/a"):
            rows.append(("part-0-front/features.md", name, line))
    return rows


def scope_phrases(phrase):
    """The wordings a spec would use for one scope entry, as (phrase, case sensitive).

    An entry written as alternatives ("chat or comments") is as many entries as it has
    alternatives, because a spec asking for either one is asking for something that row excludes.
    The whole phrase is kept as well as its stripped form, so a two-word entry whose words are
    both common ("AI tools") still has something to match on.

    A ONE-WORD ENTRY IS MATCHED CASE SENSITIVELY and only when the book wrote it capitalised.
    Several excluded products are named by an ordinary English word - Measure, Optimizer - and a
    case-blind match on those turns this check into noise that nobody reads."""
    out = []
    parts = [phrase] + re.split(r"\bor\b", phrase, flags=re.I)
    for part in parts:
        cleaned = re.sub(r"[^A-Za-z0-9 >&]+", " ", part).strip()
        for form in (cleaned, " ".join(w for w in cleaned.split() if w.lower() not in SCOPE_STOP)):
            words = form.split()
            if len(words) >= 2:
                out.append((" ".join(words).lower(), False))
            elif len(words) == 1 and words[0][:1].isupper() and len(words[0]) >= 5:
                out.append((words[0], True))
    seen, uniq = set(), []
    for ph, cs in out:
        if len(ph) >= 4 and (ph, cs) not in seen:
            seen.add((ph, cs))
            uniq.append((ph, cs))
    return uniq



def run(root, inventory=None, build_check=True, done=False, only=None, changed_pages=None,
        specs=None):
    """Run every check. Returns {check id: {name, blocking, items}} in print order.
    done=True also runs the done checks (D1 to D5), which block only at the end of a run.
    only: a set of check ids to actually run (already closed over DEPENDS; see expand_only), or None
    for every check, as today.
    changed_pages: an iterable of page paths relative to root that changed, or None for a full,
    unnarrowed report, as today. Every check still runs against the whole book; only the item list
    each check returns is narrowed, to the changed pages and the pages that link to or from them
    (compute_scope). A page path that does not match a check's own item text (most do: see
    in_scope_item) is kept rather than dropped, so narrowing can only shrink a report, never make it
    say a fault is not there."""
    B = parse(root)
    scope = compute_scope(B, set(changed_pages)) if changed_pages is not None else None
    out = {}

    def add(cid, name, fn, blocking=True):
        if cid in out:   # two PRs that land the same day can pick the same next free id
            raise ValueError(f"check id {cid} is used twice: give one of them the next free id")
        if only is not None and cid not in only:
            out[cid] = {"name": name, "blocking": blocking, "items": [], "skipped": True,
                        "skip_reason": "not requested (--only)"}
            return
        try:
            items = list(fn())
        except Exception as e:   # a crash is a failure of that check, never a silent pass
            items = [f"check-crashed: {type(e).__name__}: {e}"]
        if scope is not None:
            items = [i for i in items if in_scope_item(i, scope, B["defs"], B["files"])]
        out[cid] = {"name": name, "blocking": blocking, "items": items}

    defs, refs, things, actions = B["defs"], B["refs"], B["things"], B["actions"]
    fields, links, rules, examples = B["fields"], B["links"], B["rules"], B["examples"]
    questions, ripple, partway, cases = B["questions"], B["ripple"], B["partway"], B["cases"]
    kinds, controls, actors, reach = B["kinds"], B["controls"], B["actors"], B["reach"]
    history, keeps, verb_rows = B["history"], B["keeps"], B["verb_rows"]
    partway_states, decisions, notes = B["partway_states"], B["decisions"], B["notes"]
    live = live_actions(B)
    # questions a PM answer row may answer: the book's, and a slice's one-way door that a book decision
    # answers (pm-loop writes one person's decision per slice question, quoting its row; make-decisions reuses it)
    pm_row_questions = set(questions) | {q for d in decisions.values() for q in md.as_list(d.get("answers"))}
    # a decision another decision replaces (`replaces: [<id>]`) is history: its rows moved to the newer one (#215)
    replaced = {o for x in decisions.values() for o in md.as_list(x.get("replaces"))}

    # ---- ids and shape
    add("K01", "every id matches the grammar", lambda: [k for k in defs if not FULL.match(k)])
    add("K02", "every id is defined once", lambda: [f"{k}: {v}" for k, v in defs.items() if len(v) > 1])

    def k03():
        missing = sorted(f"{k} (in {sorted(v)[0]})" for k, v in refs.items()
                         if unknown_id(B, k) and not slice_id_ok(k, v))
        # a link may point at a thing the book leaves out on purpose: its not-written row stands in for its page,
        # as INV2 and INV4 accept (#212)
        missing += [f"{t_} (in {rel})" for rel, t_ in B["bare_refs"]
                    if t_ not in things and not is_na(t_) and t_ != "unknown" and t_ not in B["not_written"]]
        # a link whose target the code does not show says "to: unknown" and names the question that asks it
        for lid, r in links.items():
            if r.get("to", "").strip() == "unknown" and \
                    not [q for q in ids_in(" ".join(v for k, v in r.items() if not k.startswith("_"))) if q in questions]:
                missing.append(f"{lid} says to unknown and names no question (in {r['_file']})")
        missing += [f"unknown (in {rel})" for rel, t_ in B["bare_refs"] if t_ == "unknown"
                    and not any(r["_file"] == rel and r.get("to", "").strip() == "unknown" for r in links.values())]
        return missing
    add("K03", "every id used is defined", k03)

    inv_refs = set()                       # every start the inventory names: controls, automations, action starts
    for c in (inventory or {}).get("screen_controls", []):
        inv_refs.add(c.get("id"))
    for au in (inventory or {}).get("automations", []):
        inv_refs |= {au.get("id"), au.get("name")}
    for ia in (inventory or {}).get("actions", []):
        inv_refs |= {s.get("ref") for s in ia.get("started_from", [])}
    add("K44", "every started_from that looks like a book id (screen., timer., <thing>.<action>) is defined "
               "in the book, or the inventory gives it",
        lambda: [f"{a} started_from {s} is defined nowhere" for a, x in sorted(actions.items())
                 for s in x["started_from"] if "." in s and shape(s) and s not in defs and s not in inv_refs])
    def k74():
        bad = [f"{o} -> {live} in old_ids on {sorted(B['old_ids'][o])[0]}: {live} is defined on no page"
               for o, live in sorted(B["live_id_of"].items()) if live not in defs]
        try:
            rows = [(GAPS_DATA, r) for r in data.load(root, "gaps")]
        except data.DataError as e:
            # a broken file is a fault, not an empty list: K74 would pass on no rows at all
            return bad + [f"{GAPS_DATA} cannot be read, so no gap row was checked: {e}"]
        for where, r in rows:
            o = r.get("book_id")
            if o in B["old_ids"] and o not in defs:
                page = sorted(B["old_ids"][o])[0]
                live = B["live_id_of"].get(o)
                use = f"use {live}" if live else f"name its live id there as '{o} -> <live id>'"
                bad.append(f"gaps/{where}: {r.get('id')} cites {o}, an old id on {page}; {use}")
        return bad
    add("K74", "an old_ids entry '<old> -> <live>' names a live id, and no gap row in the work folder "
               "cites an old id", k74)

    add("K45", "no id in an old_ids list is still defined",
        lambda: [f"{o} is in old_ids on {sorted(rels)[0]}, and is still defined on {sorted(defs[o])[0]}"
                 for o, rels in sorted(B["old_ids"].items()) if o in defs])

    def k65():
        # A change note's own fenced ```change``` block names the ids it adds, changes or
        # removes (parse.py's CHANGE_KEYS). Until now nothing compared that list with the book
        # itself -- `load_changes` reads a note "for their shape only; the ids they add do not
        # exist yet" (parse.py's own words). A note can therefore sit half-applied forever with
        # every check reporting 0 blocking, because none of them read this folder (#864).
        #
        # A note that has not been started at all is NOT a defect -- most of a book's change
        # notes sit in this state for a while before anyone applies them, same as a slice sits
        # in to-do before anyone builds it. The defect this check exists for is specifically
        # HALF applied: some of a note's own rows landed and others did not, which nothing used
        # to report at all. So: every `changed` id must always exist (you cannot change a row
        # that is not there); `added`/`removed` are judged together as one note -- if ANY of
        # them shows progress (an added row landed, or a removed row left), then ALL of them
        # must show that same progress, or the note is reported as half-applied.
        bad = []
        for rel, t in sorted(B["changes"].items()):
            blocks = list(md.fenced(t, "change"))
            if not blocks:
                continue  # no change block at all is K05/shape_bad's finding, not this one
            d = blocks[0][0]
            for i in md.as_list(d.get("changed")):
                if i not in defs:
                    bad.append(f"{rel}: '{i}' is in changed, but is not in the book at all -- "
                               "changed can only name a row that already exists")

            # `later: [ids]`: rows a note applies in a planned later part. While the note is open they may wait;
            # once it is done they are judged like every other row (#215)
            later = set(md.as_list(d.get("later"))) if rel.split(os.sep)[:2] == ["changes", "open"] else set()
            added = [i for i in md.as_list(d.get("added")) if i not in later]
            removed = [i for i in md.as_list(d.get("removed")) if i not in later]
            added_present = [i for i in added if i in defs]
            added_missing = [i for i in added if i not in defs]
            removed_gone = [i for i in removed if i not in defs]
            removed_still = [i for i in removed if i in defs]
            started = bool(added_present) or bool(removed_gone)
            complete = not added_missing and not removed_still
            if started and not complete:
                for i in added_missing:
                    bad.append(f"{rel}: '{i}' is in added, and {len(added_present)} of this "
                               "note's other added/removed rows already moved, but this one "
                               "has not -- half-applied")
                for i in removed_still:
                    bad.append(f"{rel}: '{i}' is in removed, and {len(removed_gone) + len(added_present)} "
                               f"of this note's other rows already moved, but this one is "
                               f"still defined on {sorted(defs[i])[0]} -- half-applied")
        return bad
    add("K65", "a change note's changed rows exist, and its added/removed rows have either all "
               "moved or none have -- never some of each (a half-applied note)", k65)
    add("K05", "every page has front matter, its template's headings in order, and exact table headers",
        lambda: B["shape_bad"])

    def k06():
        bad = B["blank"] + [f"unknown with no q: {x}" for x in B["unknown_noq"]]
        for i, r in B["not_written"].items():
            if not re.match(r"^not-written: \S", r["reason"].strip()):
                bad.append(f"{i} not-written row: reason must start 'not-written: <reason>'")
        return bad
    add("K06", "no blank cell; every n/a has a reason; every unknown names a question", k06)

    # ---- sources
    cache = {}
    book_dir = os.path.realpath(root) + os.sep

    def newest_saved_version(full):
        """<dir>/<id>_<m>.json with the highest m, when full is <dir>/<id>_<n>.json and is gone; else None."""
        m = re.fullmatch(r"(.+)_(\d+)(\.json)", os.path.basename(full))
        d = os.path.dirname(full)
        if not m or not os.path.isdir(d):
            return None
        got = [(int(x.group(1)), n) for n in os.listdir(d)
               for x in [re.fullmatch(re.escape(m.group(1)) + r"_(\d+)" + re.escape(m.group(3)), n)] if x]
        return os.path.join(d, max(got)[1]) if got else None

    def check_src(where, s):
        m = SRC.fullmatch(s.strip())
        if not m:
            return f"{where}: not a source '{s}'"
        alias, path, quote = m["alias"], m["path"], m["quote"]
        base = B["aliases"].get(alias)
        if not base:
            return f"{where}: no alias {alias}"
        if alias == "pm" and path == "answers.md":   # the PM answers are rows of data/answers.json now
            if any(quote in str(v) for r in B["answers"].values() for v in r.values()):
                return None
            return f"{where}: quote not in {alias}:{path} (data/answers.json): {quote}"
        full = os.path.join(base, path)
        if os.path.realpath(full).startswith(book_dir):
            return f"{where}: {alias}:{path} is a page of this book; a source is code or docs, never the book itself"
        if not os.path.isfile(full):
            newer = newest_saved_version(full)
            if newer:
                # a re-export raised the file's version number: the quote moved, the code may not have (#218)
                return (f"{where}: {alias}:{path} moved to {alias}:{os.path.relpath(newer, base)}, its newest saved "
                        f"version: run dev-loop/scripts/repoint_quotes.py --fix")
            return f"{where}: no file {alias}:{path}"
        if full not in cache:
            with open(full, errors="ignore") as f:
                cache[full] = f.read().splitlines()
        if any(quote in ln for ln in cache[full]):
            return None
        return f"{where}: quote not in {alias}:{path}: {quote}"

    def k08():
        bad = [f"{k} has status today and no source" for k, d in rules.items()
               if d.get("status") == "today" and not d.get("sources", "").strip()]
        for k, r in list(ripple.items()) + list(partway.items()):
            if r.get("status") == "today" and is_na(r.get("source", "n/a: x")):
                bad.append(f"{k} has status today and no source")
            if r.get("status") not in STATUSES:
                bad.append(f"{k} status '{r.get('status')}' is not in {sorted(STATUSES)}")
        for k, d in rules.items():
            if d.get("status") not in RULE_STATUSES:
                bad.append(f"{k} status '{d.get('status')}' is not in {sorted(RULE_STATUSES)}")
            if d.get("status") == "decided" and d.get("decision") not in decisions:
                bad.append(f"{k} is decided and names no decision that exists")
        # a removed rule stays for its history; a live row may not point at it
        gone = {k for k, d in rules.items() if d.get("status") == "removed"}
        for k, r in list(ripple.items()) + list(partway.items()):
            if r.get("rule", "").strip() in gone and k.split("~")[0] in live:
                bad.append(f"{k} names {r['rule'].strip()}, which is removed")
        return bad
    add("K08", "every today row has a source; statuses are from the list; no live row names a removed rule", k08)

    def k24():
        bad = []
        # a removed page or rule keeps the quotes of code that may be gone: it is history, not a claim about today
        for rel, rid, s in B["block_sources"]:
            if is_removed(B, rules.get(rid, {"_file": rel})):
                continue
            e = check_src(f"{rel} {rid}", s)
            if e:
                bad.append(e)
        for rel, line, rid, v in B["src_cells"]:
            v = v.strip()
            if line in removed_lines(B, rel):
                continue
            if is_na(v) or re.fullmatch(r"(see )?[a-z][\w.~-]*", v) and FULL.match(v.replace("see ", "")):
                continue
            for part in [p for p in v.split(" · ") if p.strip()]:
                e = check_src(f"{rel}:{line} {rid}", part)
                if e:
                    bad.append(e)
        # a source quoted anywhere else (prose, a meaning cell, a decision's reason, a quote from the reference docs)
        # is checked the same way: its file exists, and its quote is on one of its lines
        done = {(rel, s.strip()) for rel, _, s in B["block_sources"]}
        done |= {(rel, p.strip()) for rel, _, _, v in B["src_cells"] for p in v.split(" · ")}
        for rel in B["files"]:
            for n, ln in enumerate(live_text(B, rel).replace("\\|", "|").splitlines(), 1):
                for m in SRC.finditer(ln):
                    if (rel, m.group(0)) not in done and B["aliases"].get(m.group(1)):
                        done.add((rel, m.group(0)))
                        e = check_src(f"{rel}:{n}", m.group(0))
                        if e:
                            bad.append(e)
                for m in OLD_SRC.finditer(ln):
                    bad.append(f"{rel}:{n}: {m.group(0)}... still has a line number; run "
                               f"write-prd/book/scripts/upgrade_book.py <book> <work> to drop it")
        return bad
    add("K24", "every source names a file that exists, and its quote is found in it; a source never cites the book itself",
        k24)

    # #203: K24 asks only "are the quoted words still in the file?". A refresh that moves a quote to a newer
    # export keeps the words, while the sentence above them may have gone false. repoint_quotes.py --fix writes
    # <work>/source-changes.json: each file it moved quotes into, the file it replaced, and how many lines changed.
    # A row clears when an agent has read its sentence against the new file and added it to the file's read list.
    def r50():
        p = os.path.join(work_dir_for(root), "source-changes.json")
        if not os.path.exists(p):
            return []
        with open(p) as f:
            got = json.load(f)
        changes = got.get("changes", {}) if isinstance(got, dict) else {}
        read = {(r.get("row"), r.get("source")) for r in got.get("read", []) if isinstance(r, dict)}
        rows = [(rel, rid or rel, s) for rel, rid, s in B["block_sources"] if not is_removed(B, rules.get(rid, {"_file": rel}))]
        rows += [(rel, rid or f"{rel}:{line}", part) for rel, line, rid, v in B["src_cells"]
                 if line not in removed_lines(B, rel) for part in v.split(" · ")]
        found = {}
        for rel, rid, s in rows:
            m = SRC.search(s)
            key = f"{m.group(1)}:{m.group(2)}" if m else ""
            if key in changes and (rid, key) not in read:
                found[(rid, key)] = rel
        size = lambda k: changes[k[1]].get("lines_changed")   # noqa: E731
        order = sorted(found, key=lambda k: (-(size(k) if isinstance(size(k), int) else -1), k))
        return [f"{rid} ({found[(rid, key)]}) quotes {key}, which replaced {changes[key].get('was', '?')} "
                f"({size((rid, key)) if size((rid, key)) is not None else 'unknown'} lines changed): read its sentence "
                f"against the new file, then add {{\"row\": \"{rid}\", \"source\": \"{key}\"}} to read in {p}"
                for rid, key in order]
    add("R50", "rows that quote a source a refresh moved to a newer file, not read since, biggest change first",
        r50, blocking=False)

    # ---- things, fields, links
    def k07():
        bad = []
        for fid, r in fields.items():
            if r["type"] not in ("text", "number", "bool", "date", "choice", "id", "json", "list"):
                bad.append(f"{fid} type '{r['type']}'")
            hl = [i for i in ids_in(r["holds ids of"]) if shape(i) in ("link", "question")]
            if r["type"] == "id" and not [i for i in hl if shape(i) == "link"]:
                bad.append(f"{fid} is id and names no link")
            if r["type"] == "json" and not hl and not re.match(r"^n/a: keys are \S", r["holds ids of"]):
                bad.append(f"{fid} is json: name its links, a question, or 'n/a: keys are <every key, none an id>'")
            if r["type"] not in ("id", "json") and not is_na(r["holds ids of"]):
                bad.append(f"{fid} is {r['type']}; holds ids of must be 'n/a: <reason>'")
            if r["personal"] not in ("yes", "no"):
                bad.append(f"{fid} personal must be yes or no")
        return bad
    add("K07", "every field has a type and a personal flag; id and json fields name their link", k07)

    def k73():
        bad, picked = [], defaultdict(set)
        for fid, r in sorted(fields.items()):
            m = WHEN_MODE.match(r["required"])
            if not m:
                continue
            mode, value = m.group(1), m.group(2)
            picked[mode].add(value)
            if mode in B["choices"] and value not in B["choices"][mode]["values"]:
                bad.append(f"{fid} required names {mode} = {value}, which {mode} does not list")
        for mode, got in sorted(picked.items()):
            if mode not in fields:
                continue
            m_ = B["choices"].get(mode)
            if not m_:
                bad.append(f"{mode} picks another field's shape: list its values in its type cell, as 'choice: a, b, c'")
                continue
            asked = any(mode in md.as_list(q.get("blocks")) and q.get("status") == "open" for q in questions.values())
            bad += [f"{mode} = {v}: no field says its shape (write 'when {mode} = {v}' on the field that holds it, "
                    f"mark the value '{v} (none)', or ask a question)"
                    for v in m_["values"] if v not in got and v not in m_["picks_none"] and not asked]
        return bad
    add("K73", "a choice field that picks another field's shape lists its values, and every value says "
               "which field holds the content, or that none does (none), or has an open question", k73)

    # A rule that sets a choice field to a fixed value ("a new task starts at status Waiting") must name a
    # value the field lists. Nothing compared the two, so a default outside the list was refused on every write.
    # Only a field whose type cell lists its values ('choice: a, b, c') can be checked.
    SET_VERB = re.compile(r"\b(?:starts?|started|set|sets|put|puts|change[sd]?|move[sd]?|marks?|marked)\b")
    AFTER_NAME = re.compile(r"\s+(?:of\s+(?:the\s+|a\s+)?[\w-]+\s+)?(?:(is|to|as|becomes|=)\s+)?(.*)", re.S)
    NOT_A_VALUE = {"a", "an", "the", "its", "their", "this", "that", "it", "not", "no", "still", "and", "or", "so",
                   "when", "if", "from", "by", "for", "with", "in", "on", "of", "one", "any", "each", "every",
                   "what", "which", "shown", "set", "kept", "unchanged", "changed", "empty", "blank", "read",
                   "written", "saved", "cleared", "left", "same", "new", "old", "field", "value", "list"}

    def fixed_values(text, name, values):
        """Each word the text sets the field called `name` to, that is not one of `values`."""
        t = re.sub(r"[*`'\"]", "", text.lower())
        out = []
        for m in re.finditer(r"(?<![\w-])" + re.escape(name.lower()) + r"(?![\w-])", t):
            a = AFTER_NAME.match(t, m.end())
            if not a:
                continue
            clause = re.split(r"[,;.]", t[:m.start()])[-1]
            if not a.group(1) and not SET_VERB.search(clause):
                continue
            rest = a.group(2)
            if any(re.match(re.escape(v.lower()) + r"(?![\w-])", rest) for v in values):
                continue
            w = re.match(r"[\w-]+", rest)
            if w and w.group(0) not in NOT_A_VALUE:
                out.append(w.group(0))
        return out

    def k93():
        bad = []

        def ask(where, text, fids):
            for fid in fids:
                vals = B["choices"].get(fid, {}).get("values")
                if not vals or fid not in fields:
                    continue
                for w in fixed_values(text, fields[fid].get("name", ""), vals):
                    bad.append(f"{where} sets {fid} to '{w}', and {fid} allows only {', '.join(vals)}")
        for rid, d in sorted(rules.items()):
            if d.get("status") != "removed":
                ask(rid, rule_sentence(d), md.as_list(d.get("uses")))
        for xid, e in sorted(examples.items()):
            fids = sorted({f for r in md.as_list(e.get("rules")) for f in md.as_list(rules.get(r, {}).get("uses"))})
            ask(xid, str(e.get("then", "")), fids)
        return bad
    add("K93", "every fixed value a rule or example sets a choice field to is one of the values its type cell "
               "lists ('choice: a, b, c')", k93)

    def cell_ok(v):
        """An answer cell: n/a: reason, or <answer> <rule or question id>.
        An old id (in an old_ids list) is accepted too; R15 lists it so it gets renamed."""
        v = v.strip()
        if is_na(v):
            return "na"
        m = re.fullmatch(r"([a-z-]+) \(?([a-z][\w.~-]*)\)?", v)
        if not m or m.group(1) not in ANSWERS:
            return None
        a, i = m.group(1), m.group(2)
        if i in B["old_ids"] and i not in defs:
            return "ok"
        if a == "unknown":
            return "ok" if i in questions else None
        return "ok" if i in rules else None

    def k08b():
        bad = []
        for lid, r in links.items():
            if r["enforced by"] not in ("foreign key", "write check", "nightly sweep", "nothing"):
                bad.append(f"{lid} enforced by '{r['enforced by']}'")
            dep = r["depends on"].strip()
            if dep != "id only" and shape(dep) != "field":
                bad.append(f"{lid} depends on '{dep}' (must be 'id only' or a field id)")
            for col in ("if target deleted", "if target archived", "if target merged", "if holder copied"):
                if cell_ok(r[col]) is None:
                    bad.append(f"{lid} [{col}] '{r[col]}' is not '<answer> <rule or question>' or 'n/a: reason'")
        return bad
    add("K08b", "every link has enforced by, depends on, and 4 end-of-life answers from the list", k08b)

    def k09():
        bad = []
        for tid, info in things.items():
            if info["status"] == "planned":
                continue
            if not [1 for rel, r in history if thing_of(r["id"]) == tid]:
                bad.append(f"{tid} has no history row")
            if not [1 for rel, r in keeps if thing_of(r["id"]) == tid]:
                bad.append(f"{tid} has no keep and erase row")
        return bad
    add("K09", "every thing has a history rule and a keep and erase rule", k09)

    def k12():
        bad = []
        for tid, info in things.items():
            if info["status"] == "planned":
                continue
            rows = verb_rows.get(tid, {})
            for v in CORE_VERBS:
                if v not in rows:
                    bad.append(f"{tid} has no row for verb {v}")
            named = set()
            for v, rs in rows.items():
                acts = []
                for r in rs:
                    a = r["action"].strip()
                    if is_na(a):
                        continue
                    acts.append(a)
                    if a not in actions:
                        bad.append(f"{tid} verb {v} names {a}, which has no file")
                    else:
                        named.add(a)
                        want = v if v in VERBS else "domain"
                        # on its own thing an action's row is its verb; another thing's row says what it does
                        # to that thing (a create of a task that updates its project), so any verb holds (#212)
                        if actions[a]["thing"] == tid and actions[a]["verb"] != want:
                            bad.append(f"{tid} verb row {v} names {a}, whose verb is {actions[a]['verb']}")
                if len(rs) > 1:
                    # 2 or more actions with one verb: each must be started from its own places
                    if len(acts) < len(rs):
                        bad.append(f"{tid} verb {v} has an n/a row and another row")
                    if len(set(acts)) < len(acts):
                        bad.append(f"{tid} verb {v} names one action twice")
                    known = [a for a in dict.fromkeys(acts) if a in live]
                    for i, a in enumerate(known):
                        sa = set(actions[a]["started_from"])
                        if not sa:
                            bad.append(f"{tid} verb {v} names {len(acts)} actions; {a} has no started_from to tell it apart")
                        for b in known[i + 1:]:
                            both = sa & set(actions[b]["started_from"])
                            if both:
                                bad.append(f"{tid} verb {v}: {a} and {b} share started_from {sorted(both)}")
            for a, x in live.items():
                if x["thing"] == tid and a not in named:
                    bad.append(f"{a} has a file but no row in {tid}'s actions table")
        for a, x in actions.items():
            if x["verb"] not in VERBS:
                bad.append(f"{a} verb '{x['verb']}'")
            if x["thing"] not in things:
                bad.append(f"{a} thing '{x['thing']}' has no page")
            if os.path.basename(os.path.dirname(x["rel"])) != x["thing"]:
                bad.append(f"{a} file is not in its thing's folder")
        return bad
    add("K12", "every thing answers the 8 core verbs; every verb row and action file match; "
        "2 or more actions with one verb share no started_from", k12)

    starters = starters_of(B, inventory)
    add("K13", "every action is started by a screen control, a kind, an actor, or another action "
               "(a page with status removed is skipped)",
        lambda: [a for a in live if not starters.get(a)])

    def k14():
        bad = []
        for cid, r in controls.items():
            v = r["action"].strip()
            if re.match(r"^no action: \S", v):
                continue
            parts = re.split(r", | or ", v)
            if not all(shape(p) == "action" for p in parts):
                bad.append(f"{cid} action '{v}'")
            elif len(set(parts)) < len(parts):
                bad.append(f"{cid} names one action twice: '{v}'")
        return bad
    # K95 (#220): a feature step pairs a screen control with an action. When the action's start moves, the step
    # stayed as it was and nothing read it. The pair holds when the action's started_from names the control, or
    # the control's row names the action. Its own id, so an app's copy lists what it newly finds as a warning.
    def k95():
        bad = []
        for rel, fm in sorted(B["pages"].items()):
            if fm.get("kind") != "feature" or fm.get("status") == "removed":
                continue
            for tb in md.tables(B["files"][rel]):
                if tb["header"] != ["id", "step", "screen control", "action"]:
                    continue
                for r in tb["rows"]:
                    c = r.get("screen control", "").strip()
                    if is_na(c) or c not in controls:
                        continue
                    for a in [i for i in ids_in(r.get("action", "")) if i in actions]:
                        if c not in actions[a]["started_from"] and a not in ids_in(controls[c].get("action", "")):
                            bad.append(f"{rel}: {r.get('id')} pairs {c} with {a}, but {a}'s started_from does not name "
                                       f"{c} and {c} calls {controls[c].get('action', '').strip() or 'nothing'}")
        return bad
    add("K95", "every feature step pairs a screen control with an action that control starts", k95)

    add("K14", "every screen control names one action, or 2 or more ('a or b', 'a, b'), or 'no action: reason'", k14)

    # ---- ripple
    def k15():
        bad = []
        for a, x in live.items():
            need = {l for l in x["touches"] if shape(l) == "link"}
            have = {r["link"] for k, r in ripple.items() if k.split("~")[0] == a}
            bad += [f"{a} x {l}" for l in sorted(need - have)]
            bad += [f"{a}~{l} is a ripple row for a link not in touches" for l in sorted(have - need)]
        for k, r in ripple.items():
            if k != f"{k.split('~')[0]}~{r['link']}":
                bad.append(f"{k} id does not match its link column {r['link']}")
            if r["_file"] != actions.get(k.split("~")[0], {}).get("rel"):
                bad.append(f"{k} is not in its action's file")
        return bad
    add("K15", "every link in touches has one ripple row in the action file, and no other ripple rows", k15)

    def k15b():
        bad = []
        for a, x in live.items():
            col = END_COLS.get(x["verb"])
            if col:
                for lid, r in links.items():
                    if r["to"] == x["thing"] and cell_ok(r[col]) != "ok":
                        bad.append(f"{a} x {lid}: [{col}] is '{r[col]}'")
            if x["verb"] == "copy":
                for lid, r in links.items():
                    if thing_of(lid) == x["thing"] and cell_ok(r["if holder copied"]) != "ok":
                        bad.append(f"{a} x {lid}: [if holder copied] is '{r['if holder copied']}'")
        return bad
    add("K15b", "every end-of-life action has an answer on every link into its thing; copy on every link out", k15b)

    def answer_ok(k, r):
        a, rule = r["answer"].strip(), r["rule"].strip()
        if is_na(a):
            return None if is_na(rule) else f"{k} answer n/a but rule '{rule}'"
        if a not in ANSWERS:
            return f"{k} answer '{a}' is not in the list"
        if a == "unknown":
            return None if rule in questions else f"{k} unknown with no question"
        if rule in rules:
            return None
        if a == "keep" and is_na(rule):
            return None
        return f"{k} answer {a} needs a rule; rule cell is '{rule}'"

    add("K17", "every ripple answer is from the list and points at a rule or question",
        lambda: [e for k, r in ripple.items() if (e := answer_ok(k, r))])

    # ---- people part way through
    used = []

    def k18():
        bad = []
        for a, x in live.items():
            if x["verb"] == "read":
                continue
            need = set()
            for rid, r in reach.items():
                if thing_of(rid) == x["thing"]:
                    need |= {i for i in ids_in(r["part-way states"]) if shape(i) == "state"}
            have = {k.split("~")[1] for k in partway if k.split("~")[0] == a}
            bad += [f"{a}~{s} (reach row on {x['thing']})" for s in sorted(need - have)]
        return bad
    add("K18", "every action on a thing with reach rows has a row per part-way state", k18)

    def k19():
        bad = []
        for k, r in partway.items():
            a, s = k.split("~")
            if r["state or kind"] != s:
                bad.append(f"{k} id does not match its state column")
            if s not in partway_states and s not in kinds:
                bad.append(f"{k} names {s}, which is not a part-way state or a kind")
            if r["_file"] != actions.get(a, {}).get("rel"):
                bad.append(f"{k} is not in its action's file")
            e = answer_ok(k, r)
            if e:
                bad.append(e)
            elif r["rule"].strip() in rules:
                used.append((k, s, r["rule"].strip()))
        return bad
    add("K19", "every part-way cell is from the list and points at a rule, a question, or n/a with a reason", k19)

    def k20():
        bad = []
        for k, s, rid in used:
            exs = [examples.get(e, {}) for e in md.as_list(rules[rid].get("examples"))]
            if not any(s in md.as_list(e.get("states")) for e in exs):
                bad.append(f"{k}: {rid} has no example with people in {s}")
        return bad
    add("K20", "every rule used for a part-way state has an example with people in that state", k20)

    # ---- rules and examples
    def k21():
        bad = []
        for rid, d in rules.items():
            want = EARS.get(d.get("ears"))
            before = d["_text"][: d["_off"]].rstrip().splitlines()
            sentence = rule_sentence(d)
            if is_removed(B, d):
                pass   # a removed rule keeps the words it had; only its heading is asked, so it can be found
            elif not want:
                bad.append(f"{rid} ears '{d.get('ears')}'")
            elif not any(sentence.startswith(f"**{w}") for w in want):
                bad.append(f"{rid} sentence does not start with {want}: '{sentence[:50]}'")
            elif "the system shall" not in sentence.lower().replace("*", ""):
                bad.append(f"{rid} sentence has no 'the system shall'")
            if not any(ln.startswith(f"#### {rid} · ") and len(ln) > len(f"#### {rid} · ") for ln in before[-4:]):
                bad.append(f"{rid} has no '#### <id> · <title>' heading above it")
        return bad
    add("K21", "every rule has a heading and a sentence that starts with its EARS word", k21)

    def k22():
        bad = []
        for rid, d in rules.items():
            exs = md.as_list(d.get("examples"))
            if not exs and not is_removed(B, d):   # a removed rule needs no example made up for its history
                bad.append(f"{rid} has no example")
            for e in exs:
                if e not in examples or rid not in md.as_list(examples[e].get("rules")):
                    bad.append(f"{rid} <-> {e}")
            if shape(rid) == "rule" and action_of(rid) and d["_file"] != actions.get(action_of(rid), {}).get("rel"):
                bad.append(f"{rid} is not in its action's file")
        for eid, e in examples.items():
            for r in md.as_list(e.get("rules")):
                if r not in rules or eid not in md.as_list(rules[r].get("examples")):
                    bad.append(f"{eid} -> {r} not listed back")
            if not md.as_list(e.get("rules")):
                bad.append(f"{eid} names no rule")
            for k in ("given", "when", "then"):
                if not e.get(k, "").strip():
                    bad.append(f"{eid} has no {k}")
        return bad
    add("K22", "every rule has an example, and each example lists the rule back", k22)

    def k23():
        bad = []
        for rid, d in rules.items():
            if d.get("status") in ("unknown", "conflict"):
                qs = md.as_list(d.get("questions"))
                if not qs or any(q not in questions for q in qs):
                    bad.append(f"{rid} ({d.get('status')}) questions {qs}")
        for qid, q in questions.items():
            if not [b for b in md.as_list(q.get("blocks")) if b in defs]:
                bad.append(f"{qid} blocks nothing that exists")
        return bad
    add("K23", "every unknown names a question, and every question blocks a row", k23)

    # ---- other cases
    def stored_things_written(a, x):
        """The thing an action is defined on, plus every OTHER thing its own writes_fields
        names -- the set of stored things one run of the action can leave in different states
        from each other when it stops partway. An action naming only its own thing has nothing
        a half-finished run could split: it either wrote, or it did not (#866).

        `touches` is deliberately not read here, even though the issue that asked for this
        mentions it: a touches id is always named `<the acting thing>.l.<link name>`
        (`thing_of` on it returns the acting thing itself, never the link's target -- see
        ids.py), so it cannot name a second stored thing without first resolving through the
        links table to a `to:` column, and that target is only genuinely WRITTEN when the
        ripple answer is cascade/clear/copy, not every touches entry. writes_fields has no such
        ambiguity -- a field id directly names the thing it is stored on -- so it is the one
        mechanically safe signal here."""
        out = {thing_of(a)}
        for f in x["writes_fields"]:
            if shape(f) == "field":
                out.add(thing_of(f))
        return out

    def own_thing_writers():
        """thing -> the actions whose writes_fields name a field of that thing."""
        out = {}
        for a, x in live.items():
            for f in x["writes_fields"]:
                if shape(f) == "field":
                    out.setdefault(thing_of(f), set()).add(a)
        return out

    def open_screen_cases_needed(a, x, writers):
        """Which of the two open-screen cases this action must answer (#33). Both read only the
        page's own facts, so an action that never starts from a screen is never asked.
        changed-while-open: started from a screen, not a create (a create has no record on the
        screen yet), and another action also writes a field of this action's own thing -- so the
        record on screen has a second writer. input-while-busy: started from a screen, and the
        action's own `outside` case names a rule, example or question (not n/a) -- a call that
        leaves the app takes time, and the person can act again before it ends."""
        if not any(s.startswith("screen.") for s in x["started_from"]):
            return []
        need = []
        own = thing_of(a)
        if x["verb"] != "create" and any(thing_of(f) == own for f in x["writes_fields"]
                                         if shape(f) == "field") \
                and writers.get(own, set()) - {a}:
            need.append("changed-while-open")
        out_row = cases.get(f"{a}.k.outside")
        if out_row and not is_na(out_row["rule, example or reason"].strip()):
            need.append("input-while-busy")
        return need

    # #99: a read started from a list that loads in pieces, or that has a filter, must say which of
    # the screen's search, filters and sort it follows, or how much it reads (the page in hand, or
    # the whole result and its row limit). Otherwise an export of one page breaks no rule.
    NARROWING = re.compile(r"\b(filter|search|sort)", re.I)
    EXTENT = re.compile(r"\b(whole result|every (matching )?row|all (matching )?rows|page in hand|"
                        r"(this|one|first|current) page|up to \d+|row limit|rows? cap)", re.I)

    def list_screen_of(control):
        """The screen a control sits on, when that screen is a list that loads in pieces or has a
        filter (its loads-in-pieces or filter-cleared case is answered, not n/a). Else None."""
        sid = max((s for s in B["screens"] if control.startswith(s + ".")), key=len, default=None)
        for c in ("loads-in-pieces", "filter-cleared"):
            r = B["screen_cases"].get(f"{sid}.k.{c}")
            if sid and r and not is_na(r["rule, example or reason"].strip()):
                return sid
        return None

    def scope_answer_text(v):
        """The words a scope case's answer says: its rule's sentence, its example, or its n/a reason.
        None for a question (still open, and K23 tracks it)."""
        if v in questions:
            return None
        if v in rules:
            return rule_sentence(rules[v])
        if v in examples:
            return " ".join(examples[v].get(k, "") for k in ("given", "when", "then"))
        return v

    def k26():
        bad = []
        writers = own_thing_writers()
        for a, x in live.items():
            needed = list(ALWAYS_CASES)
            if len(stored_things_written(a, x)) > 1:
                needed += sorted(MULTI_WRITE_ONLY_CASES)
            if x["verb"] == "read":
                needed += sorted(READ_ONLY_CASES)
            needed += open_screen_cases_needed(a, x, writers)
            for c in needed:
                if f"{a}.k.{c}" not in cases:
                    bad.append(f"{a}.k.{c} missing")
            scope_row = cases.get(f"{a}.k.scope")
            lists = [c for c in x["started_from"] if list_screen_of(c)]
            if x["verb"] == "read" and scope_row and lists:
                said = scope_answer_text(scope_row["rule, example or reason"].strip())
                if said is not None and not (NARROWING.search(said) or EXTENT.search(said)):
                    bad.append(f"{a}.k.scope: the read starts from {lists[0]} on a list that loads in pieces "
                               f"or has a filter, and its answer names neither which search, filters and sort "
                               f"it follows nor how much it reads (the page in hand, or the whole result up to N rows)")
            # a call that leaves the app (a sent email, a push) can go twice or be stopped half way
            # by a second call at once, so its same-time case needs a real answer
            out_row, same_row = cases.get(f"{a}.k.outside"), cases.get(f"{a}.k.same-time")
            if out_row and same_row and not is_na(out_row["rule, example or reason"].strip()) \
                    and is_na(same_row["rule, example or reason"].strip()):
                bad.append(f"{a}.k.same-time says n/a, and its outside case is answered: name a rule or a question")
        for k, r in cases.items():
            v = r["rule, example or reason"].strip()
            if r["case"] != k.split(".k.")[1]:
                bad.append(f"{k} case column '{r['case']}'")
            if not (is_na(v) or v in rules or v in examples or v in questions):
                bad.append(f"{k} '{v}' is not a rule, example, question or n/a: reason")
        return bad
    add("K26", "every action answers the other cases (same-time, copy, outside, who-may, time, "
               "part-done and call-fails when its writes reach more than one stored thing, scope when "
               "it is a read (from a paged or filtered list: also which filters it follows or how much it reads), changed-while-open when a screen action's record has another writer, "
               "input-while-busy when a screen action calls outside the app); same-time is not n/a "
               "when the outside case is answered", k26)

    # #94: no live action page had a row for empty input or for a linked item that is gone, so a
    # whole part never answered them. Its own id (not K26), so the copy step lists it as a new check that
    # warns, where a rise in K26 would block the copy.
    add("K77", "every live action answers empty-input and deleted-link (a rule, example, question or n/a: reason)",
        lambda: [f"{a}.k.{c} missing" for a in sorted(live_actions(B)) for c in sorted(EVERY_PAGE_CASES)
                 if f"{a}.k.{c}" not in cases])

    def k82():
        bad = []
        for a, x in sorted(live.items()):
            needed = []
            if x["verb"] == "read" or x["reads"]:
                needed += sorted(READ_CAP_CASES)
            who = cases.get(f"{a}.k.who-may")
            if who and not is_na(who["rule, example or reason"].strip()):
                needed += sorted(SERVER_CHECK_CASES)
            bad += [f"{a}.k.{c} missing" for c in needed if f"{a}.k.{c}" not in cases]
        return bad
    add("K82", "a live read, or an action whose 'reads' names a thing, answers read-cap (its read stops at N rows: "
               "what the person sees past N); a live action whose who-may is answered answers server-check (who-may "
               "is checked on the server, not only in the browser)", k82)

    def k91():
        bad = []
        for a in sorted(live):
            out_row = cases.get(f"{a}.k.outside")
            if out_row and not is_na(out_row["rule, example or reason"].strip()):
                bad += [f"{a}.k.{c} missing" for c in sorted(OUTSIDE_VALUE_CASES) if f"{a}.k.{c}" not in cases]
        return bad
    add("K91", "a live action whose outside case is answered answers outside-value: where each value it sends out "
               "comes from (read from that system, a setting, or fixed on every install)", k91)

    def k105():
        # #248: an output handed to someone outside was tested only for what it does, so an internal host and a
        # code comment reached the reader. The rule the row names is where write-proofs P27 asks a reader's row.
        bad = []
        for a in sorted(live):
            out_row = cases.get(f"{a}.k.outside")
            if out_row and not is_na(out_row["rule, example or reason"].strip()):
                bad += [f"{a}.k.{c} missing" for c in sorted(OUTSIDE_NOT_CASES) if f"{a}.k.{c}" not in cases]
        return bad
    add("K105", "a live action whose outside case is answered answers outside-must-not-hold: the rule that says what "
                "each output it hands outside never holds (an internal host, a comment, a fallback branch, a test "
                "value), and its size or shape", k105)

    # #222: a field decides who may see a record when a who-may rule names it in `uses:`. An edit that rewrites
    # the record with no rule for that field can drop the people it reached (add had one, edit had none).
    def k109():
        bad = []
        gate = defaultdict(list)          # field -> the who-may rules that name it
        for rid, d in sorted(rules.items()):
            if not is_removed(B, d) and "who-may" in md.as_list(d.get("cases")):
                for f in md.as_list(d.get("uses")):
                    if f in fields:
                        gate[f].append(rid)
        for f, whos in sorted(gate.items()):
            t_ = thing_of(f)
            for a, x in sorted(live.items()):
                if f not in x["writes_fields"] and not (x["thing"] == t_ and x["verb"] in ("create", "update", "copy", "merge")):
                    continue
                if not any(action_of(rid) == a and not is_removed(B, d) and f in md.as_list(d.get("uses"))
                           for rid, d in rules.items()):
                    bad.append(f"{a} writes {t_}, and no rule of {a} names {f} in uses: {whos[0]} says {f} decides "
                               f"who may see it; say if {a} adds, replaces or leaves it")
        return bad
    add("K109", "every action that writes a record has a rule naming each field a who-may rule names in uses "
                "(add, replace or leave alone)", k109)

    # #247: a rule waits on a state (`states:`), and the state's `enters by` cell names nothing that runs, so the
    # gate never opens. A refusal that tells the person to do something names that action in its `uses:`.
    def k110():
        bad = []
        live_ids = set(live) | set(controls)
        for rid, d in sorted(rules.items()):
            if is_removed(B, d):
                continue
            for s in md.as_list(d.get("states")):
                row = B["states"].get(s) or B["partway_states"].get(s)
                if row is None:
                    continue
                cell = row.get("enters by", row.get("how a person enters", ""))
                if not set(ids_in(cell)) & live_ids:
                    bad.append(f"{rid} waits on {s}, and its enters by cell names no live action or screen control: "
                               f"'{cell.strip()[:60]}'")
            for a in md.as_list(d.get("uses")):
                if a in actions and a not in live:
                    bad.append(f"{rid} uses {a}, which is removed, so nothing offers it")
        return bad
    add("K110", "every state a live rule waits on is entered by a live action or screen control, and every action "
                "a rule uses is live", k110)

    def k96():
        # #265: three more kinds CASES.md asks, each decided from facts of the page alone
        bad = []
        for a, x in sorted(live.items()):
            needed = []
            if any(fields.get(f, {}).get("type", "").strip() == "number" for f in x["writes_fields"]):
                needed += sorted(NUMBER_CASES)
            if x["verb"] == "copy":
                needed += sorted(COPY_CASES)
            if x["verb"] in END_COLS and any(s0.startswith("screen.") for s0 in x["started_from"]):
                needed += sorted(CONFIRM_CASES)
            bad += [f"{a}.k.{c} missing" for c in needed if f"{a}.k.{c}" not in cases]
        return bad
    add("K96", "a live action answers numeric-range when it writes a number field, copied-ids when its verb is copy, "
               "and confirm-first when it deletes, archives or merges from a screen control (CASES.md)", k96)

    def k98():
        # #297: a title shown alone ("Reach", "Health") tells a reader nothing; its row says what the card holds.
        # A short true row ("deletes at once") is fine: the one sign a check can read is the words shown again
        bad = []
        for k, r in sorted(B["screen_texts"].items()):
            if is_removed(B, r):
                continue
            shown = re.sub(r"[^\w ]", "", r.get("text shown", "")).strip().lower()
            means = re.sub(r"[^\w ]", "", r.get("what really happens", "")).strip().lower()
            if means and means == shown:
                bad.append(f"{k}: 'what really happens' is '{r['what really happens'].strip()}'; say in a plain "
                           f"sentence what the person gets, not the words shown again")
        return bad
    add("K98", "no screen text row's 'what really happens' only says the words shown again (for a title, say what "
               "its card holds)", k98)

    def k100():
        # #314, #293: two more kinds CASES.md asks, each decided from facts of the page alone
        bad = []
        for a, x in sorted(live.items()):
            needed = []
            if x["verb"] == "create" and any(thing_of(k) == x["thing"] and not is_removed(B, r) for k, r in links.items()):
                needed += sorted(LANDS_CASES)
            if x["edits_kinds"]:
                needed += sorted(SETTING_CASES)
            bad += [f"{a}.k.{c} missing" for c in needed if f"{a}.k.{c}" not in cases]
        return bad
    add("K100", "a live action answers lands-where when it creates a record of a thing that stores a link, and "
                "read-when-run when it edits a kind list (CASES.md)", k100)

    def k106():
        # #318: a create checked once, at once, after a 504, said "nothing was made" while the write still ran, and
        # the retry made a copy. Asked from facts of the page alone: the verb and a screen start.
        return [f"{a}.k.{c} missing" for a, x in sorted(live.items())
                if x["verb"] == "create" and any(s0.startswith("screen.") for s0 in x["started_from"])
                for c in sorted(LOST_ANSWER_CASES) if f"{a}.k.{c}" not in cases]
    add("K106", "a live create started from a screen control answers lost-answer: what the screen says when the "
                "answer is lost while the write may still land, and how long it looks again (CASES.md)", k106)

    def k108():
        # #154: a stored id that can name one of 2 things (a parent that is a folder or the root) had a rule per
        # side and no rule for which side, so each reader decided it with its own test. The book already marks
        # this: 2 link rows of one thing that share one stored path. One rule that uses every one of them says how
        # a reader tells which, so the readers can be compared with one rule. The whole cell before " when " is the
        # path: `thread_key`, the part before the `:` and `thread_key`, the part after the `:` are 2 paths, since
        # one stored value holds both ids at once and there is nothing to tell apart.
        groups = {}
        for lid, r in links.items():
            if is_removed(B, r):
                continue
            path = r.get("stored at", "").strip().split(" when ")[0].strip()
            if path and not is_na(path):
                groups.setdefault((thing_of(lid), path), []).append(lid)
        bad = []
        for (tid, path), lids in sorted(groups.items()):
            if len({links[i].get("to", "").strip() for i in lids}) < 2:
                continue
            if not any(set(lids) <= set(md.as_list(d.get("uses"))) for d in rules.values()
                       if d.get("status", "").strip() != "removed"):
                bad.append(f"{tid}: {', '.join(sorted(lids))} are one stored id ({path}) that names one of "
                           f"{len(lids)} things, and no live rule uses all of them to say how a reader tells which "
                           f"(an empty, old or stand-in value too)")
        return bad
    add("K108", "a stored id that can name one of 2 or more things (link rows of one thing that share one stored "
                "path) has one live rule whose uses names every one of those links: how a reader tells which", k108)

    def k78():
        homes, bad = live_features(B), []
        for a, x in sorted(live.items()):
            f = x["feature"]
            if not f:
                bad.append(f"{a}: no 'feature:' in its front matter (in {x['rel']})")
            elif len(md.as_list(f)) > 1:
                bad.append(f"{a}: feature '{f}' names {len(md.as_list(f))}; an action has one home feature (in {x['rel']})")
            elif f not in homes:
                when = later_when(B["scope_rows"].get(f, {}))
                why = f" (it is built later: {when})" if when else ""
                bad.append(f"{a}: feature '{f}' is not a row marked in, in section 2 of a live feature page{why} "
                           f"(in {x['rel']})")
        for rid, d in sorted(rules.items()):
            f = (d.get("feature") or "").strip()
            if f and d.get("status", "").strip() != "removed" and f not in homes:
                bad.append(f"{rid}: feature '{f}' is not one row marked in, in section 2 of a live feature page "
                           f"(in {d['_file']})")
        return bad
    add("K78", "every live action names its one home feature: 'feature: feat.<page>.scope.<row>', a row "
               "marked in, in the In and out table of a live feature page; a rule that names its own feature "
               "names such a row too", k78)

    # #285: a thing nobody builds now is an out row whose reason starts `later: <when>`. The mark is read from the
    # cell's start, never from its other words, so the reason names when, and an in row never says later.
    def k111():
        bad = []
        for k, r in sorted(B["scope_rows"].items()):
            when = later_when(r)
            if when is None:
                continue
            if r["in or out"].strip() != "out":
                bad.append(f"{k} is marked {r['in or out'].strip() or 'nothing'} and its reason says later: "
                           f"a thing built later is out now (in {r['_file']})")
            elif not when:
                bad.append(f"{k} says 'later:' and not when: name the phase, the feature row or the date "
                           f"(in {r['_file']})")
        return bad
    add("K111", "a scope row whose reason starts 'later:' is marked out, and names when it is built", k111)

    # A feature is an area of the app a person would name ("Playbooks", "Level editor"), not a sentence, a
    # job or one ticket. Its name is a few words, with no punctuation, date, ticket key or book id.
    def k112():
        bad = []
        for rel, fm in sorted(B["pages"].items()):
            if fm.get("id") != "book.features":
                continue
            for tb in md.tables(B["files"][rel]):
                if "name" not in tb["header"] or "in or out" not in tb["header"]:
                    continue
                for r in tb["rows"]:
                    name, fid = r["name"].strip(), r.get("feature", "").strip()
                    if not r["in or out"].strip().startswith("in"):
                        continue
                    why = []
                    if len(name.split()) > FEATURE_NAME_WORDS:
                        why.append(f"{len(name.split())} words, at most {FEATURE_NAME_WORDS}")
                    if re.search(r"[,.;:!?]", name):
                        why.append("punctuation")
                    if re.search(r"\b\d{4}-\d{2}-\d{2}\b|\b[A-Z]{2,}-\d+\b|\b(?:feat|dec|chg|q)\.[\w-]", name):
                        why.append("a date, a ticket key or a book id")
                    if why:
                        bad.append(f"{fid} is named '{name}' ({', '.join(why)}): name the area a person would "
                                   f"say, such as 'Playbooks'; a job or a request is a scope row of it (in {rel})")
        return bad
    add("K112", "each feature that is in is named as an area of the app, in a few words", k112)
    add("R53", "scope rows built later: each out row whose reason starts 'later:', with when",
        lambda: [f"{k}: later: {later_when(r)}" for k, r in sorted(B["scope_rows"].items())
                 if later_when(r) and B["pages"].get(r["_file"], {}).get("status") != "removed"], blocking=False)

    def r41():
        pages, bad = levels.feature_pages(B), []
        for tb in md.tables(B["files"].get("slices.md", "")):
            if not {"id", "trigger", "rows"} <= set(tb["header"]):
                continue
            for r in tb["rows"]:
                home = levels.feature_of_block(B, r["trigger"].strip(), pages)
                for rid in sorted({levels.rule_of_block(B, i) for i in ids_in(r["rows"])} - {None}):
                    f = levels.feature_of_block(B, rid, pages)
                    if home and f and f != home and not levels.own_feature(B, rid) \
                            and set(levels.open_levels(B, home, pages)) - set(levels.open_levels(B, f, pages)):
                        bad.append(f"{rid}: slice {r['id'].strip()} of {home} holds it, on a page homed in {f}, "
                                   f"which opens fewer levels; if {home} added it, write 'feature: {home}.scope.<row>' "
                                   f"in its rule block (in {rules[rid]['_file']})")
        return bad
    # report, not block: a slice may also reach a rule of another feature that it did not add
    add("R47", "rules a slice of a deeper feature holds, on a page homed in a shallower feature, with no "
               "'feature:' key: if the slice's feature added the rule, its edge questions and proof rows wait "
               "on the wrong depth", r41, blocking=False)

    def k79():
        bad = [(qid, q) for qid, q in questions.items()
               if q.get("status", "").strip() == "open" and q.get("level", "").strip() not in levels.LEVELS]
        bad += [(rid, d) for rid, d in rules.items() if d.get("level", "").strip() not in ("",) + levels.LEVELS]
        return sorted(f"{i}: level '{b.get('level', '').strip()}', not one of {', '.join(levels.LEVELS)} (in {b['_file']})"
                      for i, b in bad)
    add("K79", "every open question names its level: 'level: main' (the happy path, what the person sees, law or "
               "privacy) or 'level: edge' (everything else); a rule may name one too, and a rule with none is main", k79)

    def k27():
        bad = []
        for at in [aid for aid, r in actors.items() if r.get("type") == "attacker"]:
            if not any(at in e.get("given", "") + e.get("when", "") for e in examples.values() if e.get("case") == "who-may"):
                bad.append(f"{at} is in no who-may example")
        return bad
    add("K27", "every attacker appears in at least one who-may example", k27)

    def k28():
        bad = []
        for qid, q in questions.items():
            for k in ("ask", "options", "default_if_no_answer", "door", "who", "blocks", "status"):
                if not q.get(k, "").strip():
                    bad.append(f"{qid} has no {k}")
            if q.get("door") not in ("one-way", "two-way"):
                bad.append(f"{qid} door '{q.get('door')}'")
            if q.get("default_if_no_answer") == "wait" and q.get("door") != "one-way":
                bad.append(f"{qid} 'wait' is only for a one-way door")
            if len(md.split_options(q.get("options", ""))) < 2:
                bad.append(f"{qid} has fewer than 2 options (split options with ';', or with ' | ' when one holds a ';')")
        return bad
    add("K28", "every question has ask, 2+ options, a default, a door, who, and the rows it blocks", k28)

    # ---- kinds
    def k29():
        bad = []
        for kid, r in kinds.items():
            v = r["calls actions"].strip()
            acts = [i for i in ids_in(v) if shape(i) == "action"]
            if not acts and not is_na(v):
                bad.append(f"{kid} calls '{v}'")
            if any(a not in actions for a in acts):
                bad.append(f"{kid} calls an action with no file: {[a for a in acts if a not in actions]}")
            if r["outside effect"] not in ("yes", "no"):
                bad.append(f"{kid} outside effect must be yes or no")
            if r["status"] not in ("built", "unsupported", "gated", "removed", "planned"):
                bad.append(f"{kid} status '{r['status']}'")
        return bad
    add("K29", "every kind calls actions that exist, or says n/a with a reason", k29)

    # ---- who confirms a fact: code, a reference, or the PM team (SKILL.md, "Where facts come from")
    def rule_srcs(d):
        return [s.strip() for s in d.get("sources", "").splitlines() if s.strip()]

    def alias_of(s):
        m = SRC.search(s)
        return m.group(1) if m else ""

    def k46():
        bad = []
        for rid, d in sorted(rules.items()):
            if is_removed(B, d):    # kept only for its history: no rule of today must quote the floor (#211)
                continue
            dec = decisions.get(d.get("decision", "").strip())
            want = floor_aliases(dec) if dec else []
            if want and not [s for s in rule_srcs(d) if alias_of(s) in want]:
                bad.append(f"{rid} names {d['decision']}, whose rules must quote {want}; it quotes none")
        return bad
    add("K46", "every rule under a decision with 'reference: <aliases>' quotes one of those aliases "
               "(no quote, no decided)", k46)

    pm_lines = []                         # (where, source) for every pm: source in a hand page

    def k47():
        bad = []
        seen = set()
        for rel, t_ in B["files"].items():
            for n, ln in enumerate(t_.replace("\\|", "|").splitlines(), 1):
                for m in SRC.finditer(ln):
                    if m.group(1) == "pm" and (rel, m.group(0)) not in seen:
                        seen.add((rel, m.group(0)))
                        pm_lines.append((f"{rel}:{n}", m))
        base = B["aliases"].get("pm")
        for where, m in pm_lines:
            if not base:
                bad.append(f"{where}: a pm: source, and the README alias table has no pm row")
                continue
            e = answer_quote_bad(B["answers"], m["quote"], pm_row_questions) if m["path"] == "answers.md" else \
                pm_line_bad(os.path.join(base, m["path"]), m["quote"], pm_row_questions)
            if e:
                bad.append(f"{where}: pm:{m['path']} {e}")
        return bad
    add("K47", "every pm: source is a PM answer row (question, who, date, answer) whose question exists, "
               "or a line of a request file with who: and date:", k47)

    def k48():
        bad = []
        for rid, d in sorted(rules.items()):
            ss = rule_srcs(d)
            if d.get("status") == "today" and ss and all(alias_of(s) in NOT_CODE for s in ss):
                bad.append(f"{rid} is today, and every source is {sorted({alias_of(s) for s in ss})}, not code")
        for k, r in sorted(list(ripple.items()) + list(partway.items())):
            ss = [p for p in r.get("source", "").split(" · ") if SRC.search(p)]
            if r.get("status") == "today" and ss and all(alias_of(s) in NOT_CODE for s in ss):
                bad.append(f"{k} is today, and every source is {sorted({alias_of(s) for s in ss})}, not code")
        return bad
    add("K48", "a today row has a code source (pm, fig, proto, shot and web say what should be, not what runs)", k48)

    def k67():
        return [f"{rid} is decided, and every source is {sorted({alias_of(s) for s in rule_srcs(d)})}, which shows "
                f"screens only: a behaviour rule needs a pm: answer or another source"
                for rid, d in sorted(rules.items())
                if d.get("status") == "decided" and rule_srcs(d)
                and all(alias_of(s) in SCREEN_ONLY for s in rule_srcs(d))]
    add("K67", "a decided rule does not rest on screens alone (fig and proto show screens, not behaviour)", k67)

    def k49():
        return sorted(f"{q} is an open one-way door with no recommended option" for q, d in questions.items()
                      if d.get("door") == "one-way" and d.get("status") == "open" and not recommended_of(d))
    add("K49", "every open one-way door marks one option recommended ('recommended:' or '(recommended)')", k49)

    def answered(q):
        return questions.get(q, {}).get("status") == "answered"

    def k50():
        bad = []
        for rid, d in sorted(rules.items()):
            qs = md.as_list(d.get("questions"))
            if d.get("status") in ("unknown", "conflict") and qs and all(answered(q) for q in qs):
                bad.append(f"{rid} is {d['status']}, and every question it waits on is answered: {qs}")
        for k, r in sorted(list(ripple.items()) + list(partway.items())):
            q = r.get("rule", "").strip()
            if r.get("answer", "").strip() == "unknown" and answered(q):
                bad.append(f"{k} is unknown, and {q} is answered")
        return bad
    add("K50", "no rule or row still waits on a question that is answered (carry the answer in)", k50)

    def open_one_way(ids):
        return [q for q in ids if questions.get(q, {}).get("door") == "one-way"
                and questions.get(q, {}).get("status") == "open"]

    def k51():
        bad = []
        for rid, d in sorted(rules.items()):
            qs = open_one_way(md.as_list(d.get("questions")))
            if d.get("status") == "decided" and qs:
                bad.append(f"{rid} is decided while its one-way door {qs[0]} is open")
        for k, r in sorted(list(ripple.items()) + list(partway.items())):
            qs = open_one_way(ids_in(" ".join(v for c, v in r.items() if not c.startswith("_") and c != "source")))
            if r.get("status") == "decided" and qs:
                bad.append(f"{k} is decided while its one-way door {qs[0]} is open")
        return bad
    add("K51", "no rule or row is decided while a one-way door it names is still open", k51)

    def k52():
        bad = []
        for did, x in sorted(decisions.items()):
            text = " ".join(str(v) for k, v in x.items() if not k.startswith("_") and k != "searched")
            if SILENT.search(text) and len(md.as_list(x.get("searched"))) < 2:
                bad.append(f"{did} says the reference is silent, and its searched list has fewer than 2 terms or pages")
        return bad
    add("K52", "a decision that says the reference is silent lists what was searched ('searched: [<2 or more>]')", k52)

    def k53():
        bad = []
        for k, r in sorted(ripple.items()):
            a, lid = k.split("~")
            col = END_COLS.get(actions.get(a, {}).get("verb"))
            link = links.get(lid)
            if not col or not link or link.get("to") != actions[a]["thing"] or is_na(link[col]):
                continue
            said, row = link[col].split()[0], r.get("answer", "").strip()
            if row and not is_na(row) and said != row:
                bad.append(f"{k} says {row}; the link row {lid} [{col}] says {said}")
        return bad
    add("K53", "a ripple row of a delete, archive or merge gives the same answer as the link row's end-of-life cell", k53)


    # ---- the 4 fixes
    listens = defaultdict(list)
    for kid, r in kinds.items():
        for h in ids_in(r.get("listens to", "")):
            listens[h].append(kid)
    joins = []

    def f1():
        bad = []
        for a, x in live.items():
            for h in x["writes_history"]:
                if h not in kinds:
                    bad.append(f"{a} writes {h}, which is not a kind")
                for trig in listens.get(h, []):
                    joins.append((trig, h, a))
                    if f"{a}.k.fires-again" not in cases:
                        bad.append(f"{a} writes {h}, which {trig} listens to; it needs a '{a}.k.fires-again' case row")
        return bad
    add("F1", "every action whose history row a trigger listens to says if the trigger can fire again", f1)

    def open_conflicts(rel, hid):
        """(conflict id, question id) pairs on page rel that name history row hid and an open question.
        A conflict row or a rule with status conflict counts. It names the history row in its own cells,
        or its question lists the history row under blocks."""
        found = []
        rows = [(cid, ids_in(" ".join(v for k, v in r.items() if not k.startswith("_"))))
                for cid, r in B["conflicts"].items() if r["_file"] == rel]
        rows += [(rid, ids_in(" ".join(str(v) for k, v in d.items() if not k.startswith("_") and k != "sources")))
                 for rid, d in rules.items() if d["_file"] == rel and d.get("status") == "conflict"]
        for cid, named in rows:
            for q in named:
                d = questions.get(q)
                if shape(q) != "question" or not d or d.get("status") != "open":
                    continue
                if hid in named or hid in md.as_list(d.get("blocks")):
                    found.append((cid, q))
        return found

    personal_kept = []   # history rows that copy a personal field, kept visible by a conflict row (R14)
    personal_by_decision = []  # ... kept by a decision a person made, instead of a conflict (R31)

    def personal_in(text):
        return [f for f in dict.fromkeys(ids_in(text)) if fields.get(f, {}).get("personal") == "yes"]

    def decided_personal(hid):
        """The decision id that lets history row `hid` carry a personal field, or "".

        A personal value in history is a defect by default (F2), but it is not always one: a
        person may decide that a history row must carry it -- to stay at the reference product's
        floor, or because the field is business data the row would be useless without. That is
        only true when BOTH halves hold, so neither an agent's own choice nor a stray mention
        can open the door:
          - a decision page lists this row in its `changes:`, and its `decided_by` is a person,
            never an agent (the same test R20 uses for a rule decided by an agent alone); and
          - the row names that decision back, so a reader sees why the values are there.
        Every row kept this way is listed by report R31, so a decided exception stays visible
        instead of disappearing into a passing check."""
        row = (next((r for _rel, r in history + keeps if r.get("id") == hid), None)
                or ripple.get(hid) or rules.get(hid) or {})
        named = [i for i in ids_in(" ".join(v for k, v in row.items() if not k.startswith("_")))
                  if i in decisions]
        for d in named:
            by = decisions[d].get("decided_by", "").strip().lower()
            if re.match(r"agent\b", by):
                continue
            if hid in ids_in(decisions[d].get("changes", "")):
                return d
        return ""

    def f2():
        """A personal value reaches a history or audit row by 4 roads: the copies fields cell, the record
        written text, a record that is the thing's own row ("itself": every personal field its writers write),
        and the text of a ripple row that writes a history, audit, log or activity row."""
        bad = []
        found_rows = []                       # (page, row id, personal field ids)
        for rel, r in history:
            personal = []
            for f in ids_in(r["copies fields"]):
                if shape(f) != "field":         # a decision or rule id beside the fields is not a copied field
                    continue
                if f not in fields:
                    bad.append(f"{r['id']} copies {f}, which is not a field")
                elif fields[f]["personal"] == "yes":
                    personal.append(f)
            personal += personal_in(r["record written"])
            if re.search(r"\bitself\b", r["record written"]):
                for a in [a for a in ids_in(r["action"]) if a in actions]:
                    personal += [f for f in actions[a]["writes_fields"]
                                 if thing_of(f) == thing_of(r["id"]) and fields.get(f, {}).get("personal") == "yes"]
            found_rows.append((rel, r["id"], list(dict.fromkeys(personal))))
        for k, r in ripple.items():
            text = r.get("what happens to the linked thing", "")
            if re.search(r"\b(audit|history|log|activity)\b", text.lower()):
                found_rows.append((r["_file"], k, personal_in(text)))
        for rel, rid, personal in found_rows:
            if not personal:
                continue
            found = open_conflicts(rel, rid)
            if found:
                personal_kept.append(f"{rid} copies {', '.join(personal)}; open: "
                                     + ", ".join(f"{q} ({cid})" for cid, q in found))
                continue
            allowed = decided_personal(rid)
            if allowed:
                personal_by_decision.append(
                    f"{rid} copies {', '.join(personal)}; allowed by {allowed} "
                    f"(decided_by {decisions[allowed].get('decided_by', '')[:40]})")
                continue
            bad += [f"{rid} copies {f}, which is marked personal, and no conflict row on its page "
                    f"names it with an open question, and no decision a person made allows it"
                    for f in personal]
        return bad
    add("F2", "no history rule or history ripple row copies a field marked personal (in copies fields, in its text, "
              "or by writing a record that is the thing itself), unless a conflict row on its page names it "
              "and an open question", f2)

    def f3():
        bad = []
        for lid, r in links.items():
            dep = r["depends on"].strip()
            if shape(dep) != "field":
                continue
            writers = [a for a, x in live.items() if dep in x["writes_fields"]]
            if not writers:
                notes.append(f"F3 note: {lid} depends on {dep}, and no action file writes it yet")
            for a in writers:
                if lid not in actions[a]["touches"] or f"{a}~{lid}" not in ripple:
                    bad.append(f"{a} writes {dep}; {lid} depends on it; needs {lid} in touches and a ripple row")
        for a, x in actions.items():
            for f in x["writes_fields"]:
                if f not in fields:
                    bad.append(f"{a} writes {f}, which is not a field")
        return bad
    add("F3", "every update of a field a link depends on has a ripple row for that link", f3)

    def f4():
        bad = []
        for a, x in live.items():
            for kl in x["edits_kinds"]:
                ks = [k for k, r in kinds.items() if r["_list"] == kl]
                if not ks:
                    bad.append(f"{a} edits {kl}, which has no kinds")
                for k in ks:
                    if kinds[k]["outside effect"] == "yes" and kinds[k]["status"] not in ("unsupported", "removed") \
                            and f"{a}~{k}" not in partway:
                        bad.append(f"{a}~{k} missing (step kind with an outside effect)")
        return bad
    add("F4", "every edit of a list of kinds people walk through has a part-way row per kind with an outside effect", f4)

    # ---- the 4 kinds of miss that review round 3 found again and again 
    # kind 1: a link row and the target's delete, archive or merge page disagree
    def end_actions(t, verb):
        """The live actions on thing t's verb row for an end-of-life verb."""
        acts = [r["action"].strip() for r in verb_rows.get(t, {}).get(verb, []) if not is_na(r["action"])]
        return [a for a in acts if a in live]

    def k54():
        bad = []
        for lid, r in sorted(links.items()):
            for verb, col in END_COLS.items():
                if is_na(r[col]):
                    continue
                bad += [f"{a}~{lid} is missing: the link row [{col}] says '{r[col]}', and {a} has no ripple row for it"
                        for a in end_actions(r["to"].strip(), verb) if f"{a}~{lid}" not in ripple]
        return bad
    add("K54", "every delete, archive or merge action of a thing has a ripple row for each link into it "
               "whose end-of-life cell is not n/a", k54)

    def k55():
        bad = []
        for lid, r in sorted(links.items()):
            t = r["to"].strip()
            for verb, col in END_COLS.items():
                if not is_na(r[col]):
                    continue
                acts = end_actions(t, verb)
                if acts:
                    bad.append(f"{lid} [{col}] says '{r[col][:50]}', and {t} has {verb} action {acts[0]}")
                elif verb == "archive":
                    for sid, s in sorted(B["states"].items()):
                        if thing_of(sid) == t and re.search(r"\.s\.archived?$", sid):
                            setters = [a for a in ids_in(s.get("enters by", ""))
                                       if a in actions and actions[a]["verb"] != "delete"]
                            if setters:
                                bad.append(f"{lid} [{col}] says '{r[col][:50]}', and {sid} is entered by {setters[0]}")
        return bad
    add("K55", "an end-of-life cell that says n/a is false when the target has that verb's action, "
               "or (archive) a state <thing>.s.archived that an action other than a delete enters", k55)

    # a state table and a lock rule's example give two answers for one move between states.
    # A lock rule has `locked` in its cases; its examples say `case: locked`.
    REFUSED = re.compile(r"\b(?:refus\w*|reject\w*|blocked|not allowed|denied|locked|cannot)\b", re.I)

    def is_lock_example(e):
        """An example of a lock rule that refuses: its case is locked, or one of its rules lists locked
        in its cases, and its 'then' says the call is refused."""
        lock = e.get("case", "").strip() == "locked" or any(
            "locked" in md.as_list(rules.get(r, {}).get("cases")) for r in md.as_list(e.get("rules")))
        return lock and bool(REFUSED.search(e.get("then", "")))

    def example_actions(eid, e):
        """The actions an example is about: the action page it sits on (its id or a rule id starts
        with '<action>.'), and any action id its 'when' line names."""
        heads = [eid] + md.as_list(e.get("rules"))
        acts = {a for a in actions for h in heads if h.startswith(a + ".")}
        acts |= {a for a in ids_in(e.get("when", "")) if a in actions}
        return acts

    def enters_from(s0, a):
        """The state another state's 'enters by' cell says action a enters it from s0: the part of the
        cell that names a also names s0, by its id or by its label after 'from', 'on', 'in' or 'while'
        ('from approved', 'on an approved email'). Parts are split at ';', and at ',' before an id."""
        label = B["states"][s0].get("state", "").strip().lower()
        near = re.compile(r"\b(?:from|on|in|while) (?:an? |the )?" + re.escape(label) + r"\b") if label else None
        for sid, s in sorted(B["states"].items()):
            if sid == s0 or thing_of(sid) != thing_of(s0):
                continue
            for part in re.split(r";|,\s*(?=[a-z][\w-]*\.[a-z])", s.get("enters by", "")):
                if a in ids_in(part) and (s0 in ids_in(part) or (near and near.search(part.lower()))):
                    return sid
        return None

    def k69():
        bad = []
        for eid, e in sorted(examples.items()):
            if not is_lock_example(e):
                continue
            for s0 in md.as_list(e.get("states")):
                if s0 not in B["states"]:
                    continue
                for a in sorted(example_actions(eid, e)):
                    sid = enters_from(s0, a)
                    if sid:
                        bad.append(f"{eid} refuses {a} in {s0}, and {sid} [enters by] says {a} enters it from {s0}")
        return bad
    add("K69", "no lock rule's example (case locked) refuses an action in a state while another state's "
               "'enters by' cell says that action enters it from that state", k69)

    def k70():
        bad, seen = [], {}
        for sid, s in sorted(B["states"].items()):
            label = re.sub(r"\s+", " ", s.get("state", "")).strip().lower()
            if not label:
                continue
            key = (thing_of(sid), label)
            if key in seen:
                bad.append(f"{seen[key]} and {sid} share the label '{s['state'].strip()}' (one label, two states)")
            else:
                seen[key] = sid
        return bad
    add("K70", "no two states of one thing share one label in the state table", k70)

    def k71():
        bad = []
        for eid, e in sorted(examples.items()):
            if e.get("case", "").strip() != "locked":
                continue
            if not [s0 for s0 in md.as_list(e.get("states")) if s0 in B["states"]]:
                bad.append(f"{eid} is a lock example and lists no state it refuses in")
            if not example_actions(eid, e):
                bad.append(f"{eid} is a lock example and names no action by id")
        return bad
    add("K71", "every lock example (case locked) lists the state it refuses in and names the action it "
               "refuses by id, so K69 can compare it with the state table", k71)

    def k72():
        bad = []
        sc = B["screen_cases"]
        for sid in sorted(B["screens"]):
            needed = asked_always("K72", "screen")
            pieces = sc.get(f"{sid}.k.loads-in-pieces")
            if pieces and not is_na(pieces["rule, example or reason"].strip()):
                needed += [c for c in SCREEN_CASE_KINDS if c in PIECES_ONLY_CASES]
            bad += [f"{sid}.k.{c} missing" for c in needed if f"{sid}.k.{c}" not in sc]
        for k, r in sorted(sc.items()):
            v = r["rule, example or reason"].strip()
            sid, case = k.split(".k.")
            if r["case"] != case or not re.fullmatch(r"[a-z][a-z0-9-]*", case):
                bad.append(f"{k} case column '{r['case']}'")
            if sid not in B["screens"]:
                bad.append(f"{k} names a screen the screens table does not have")
            if case in SPEED_CASES:
                continue   # K83 judges a speed row: it names targets
            if not (is_na(v) or v in rules or v in examples or v in questions):
                bad.append(f"{k} '{v}' is not a rule, example, question or n/a: reason")
        return bad

    def k83():
        bad = []
        sc = B["screen_cases"]
        named = {t for ts in B["feature_targets"].values() for t in ts}
        for sid in sorted(B["screens"]):
            row = sc.get(f"{sid}.k.speed")
            if not row:
                bad.append(f"{sid}.k.speed missing")
                continue
            v = row["rule, example or reason"].strip()
            if is_na(v):
                continue
            for t in [x.strip().strip("`") for x in re.split(r"[;,]", v) if x.strip()]:
                if t in questions:
                    continue
                if t not in B["targets"]:
                    bad.append(f"{sid}.k.speed '{t}' is not a target of the Targets table, a question or n/a: reason")
                elif t not in named:
                    bad.append(f"{sid}.k.speed names {t}, and no feature page names it under '5. Targets', so the "
                               f"proofs step never asks it a row")
        return bad
    add("K83", "every screen has a speed row: the targets one load must meet (target ids, each named by a feature "
               "page's '5. Targets'), a question, or n/a: reason", k83)
    add("K92", "every screen has a keyboard row: the rule that says the keyboard way to use its menus, popovers, grids "
               "and lists (open, move, pick, close, where focus goes back), an example, a question, or n/a: reason",
        lambda: [f"{sid}.k.{c} missing" for sid in sorted(B["screens"]) for c in sorted(KEYBOARD_CASES)
                 if f"{sid}.k.{c}" not in B["screen_cases"]])

    def k104():
        # #234: a rule said two kinds show in one column, with no link to its screen, so no proof opened the screen
        # and the build showed two sections. The rule a screen's where-items-show row names is seen on that screen,
        # so write-proofs P27 asks it a row that opens the screen.
        return [f"{sid}.k.{c} missing" for sid in sorted(B["screens"]) for c in sorted(WHERE_SHOWN_CASES)
                if f"{sid}.k.{c}" not in B["screen_cases"]]
    add("K104", "every screen has a where-items-show row: the rule that says where each kind of item it shows sits "
                "(section, column, order), an example, a question, or n/a: reason", k104)
    # #265: what a dialog shows while its call runs and after it closes was never asked. Asked of every screen,
    # like keyboard: a screen with no dialog says n/a in a few words.
    add("K107", "every screen has a dialogs row: what each dialog or form it opens shows while its call runs, when it "
                "closes, what it shows on a refusal and what the screen behind shows after; or n/a: reason",
        lambda: [f"{sid}.k.{c} missing" for sid in sorted(B["screens"]) for c in sorted(DIALOG_CASES)
                 if f"{sid}.k.{c}" not in B["screen_cases"]])

    def k87():
        return [f"{sid}.k.{c} missing" for sid in sorted(B["screens"]) for c in sorted(RECORD_CASES)
                if f"{sid}.k.{c}" not in B["screen_cases"]]
    add("K87", "every screen says how each record it names opens (how-records-open): a rule, an example, a question, "
               "or n/a: reason", k87)

    # An engineer asks these numbers before picking a design. A request like "edit emails" says none of them,
    # so without a home here the design is chosen before anyone asks.
    FEATURE_NUMBERS = {"load": ("how many people use it at once, and how many times a day it runs", ("target",)),
                       "cost": ("what one call may cost", ("target", "cost"))}

    def k86():
        bad = []
        out = {r["feature"].strip() for rel, fm in B["pages"].items() if fm.get("id") == "book.features"
               for tb in md.tables(B["files"][rel]) if "in or out" in tb["header"]
               for r in tb["rows"] if r["in or out"].strip().startswith("out")}
        for fid, p in sorted(levels.feature_pages(B).items()):
            if p.get("status") == "removed" or fid in out:
                continue
            for key, (asks, shapes) in FEATURE_NUMBERS.items():
                v = (p.get(key) or "").strip()
                if not v:
                    bad.append(f"{fid} has no '{key}:' in its front matter: {asks}. Name the targets, "
                               f"a main question that asks it, or n/a: <reason>")
                    continue
                if is_na(v):
                    continue
                for x in [i.strip().strip("`") for i in v.strip("[]").split(",") if i.strip()]:
                    if shape(x) == "question":
                        if x not in questions:
                            bad.append(f"{fid} {key}: {x} is not a question of the book")
                        elif levels.question_level(questions[x]) != "main":
                            bad.append(f"{fid} {key}: {x} is level edge, so a feature at depth small never asks it")
                    elif shape(x) not in shapes:
                        bad.append(f"{fid} {key}: '{x}' is not a {' or '.join(shapes)} id, a question or n/a: reason")
                    elif shape(x) == "cost" and x not in B["defs"]:
                        bad.append(f"{fid} {key}: {x} is not a row of the Cost table")
                    elif shape(x) == "target" and x not in B["targets"]:
                        bad.append(f"{fid} {key}: {x} is not a row of the Targets table")
                    elif shape(x) == "target" and x not in B["feature_targets"].get(fid, []):
                        bad.append(f"{fid} {key}: {x} is not under its own '5. Targets', so the proofs step "
                                   f"never asks it a row")
        return bad
    add("K86", "every feature that is in says its load (people at once, runs a day) and its cost (one call) in its "
               "front matter: targets under its '5. Targets' (cost may name a Cost row), a main question, or "
               "n/a: reason", k86)
    def k85():
        # A decision that says `replaces: [<old decision id>]` ends the old one. A live page that still
        # cites the old id may still say the old value: carrying a decision fixes the rows it lists,
        # and front matter, prose and conflict rows on the same pages were left behind.
        replaced = {}
        for d, x in sorted(decisions.items()):
            for old in md.as_list(x.get("replaces")):
                replaced.setdefault(old.strip(), d)
        if not replaced:
            return []
        bad = []
        for rel, text in sorted(B["files"].items()):
            fm = B["pages"].get(rel, {})
            if (fm.get("kind") == "decision" or fm.get("status") == "removed" or rel in ("00-contents.md", "CHANGES.md")
                    or rel.split("/")[0] in ("answers", "generated", "changes", "decisions")):
                continue   # decision pages and change notes keep history; built pages follow their sources
            for old, new_ in sorted(replaced.items()):
                if re.search(r"(?<![\w.-])" + re.escape(old) + r"(?![\w-])", text):
                    bad.append(f"{rel} cites {old}, which {new_} replaced: carry {new_} into the whole page")
        return bad
    add("K85", "live pages that still cite a decision another decision replaced (replaces:)", k85)
    # `ours: no-code-yet` means the product cannot do this yet; `status: today` means the code does it now
    def k75():
        bad = []
        for a, x in sorted(actions.items()):
            if x.get("ours") != "no-code-yet":
                continue
            today = sorted(k for rows in (rules, ripple, partway) for k, r in rows.items()
                           if r.get("_file") == x["rel"] and r.get("status", "").strip() == "today")
            if today:
                bad.append(f"{a} is ours: no-code-yet, and {len(today)} of its rows say status today ({today[0]}): "
                           f"the page says the product cannot do this, and its rows say the code does")
        return bad
    add("K75", "a page marked ours: no-code-yet has no rule, ripple or part-way row with status today", k75)

    READ_BACK = re.compile(r"(?m)^\s*(?:-\s*)?read back:\s*\S")

    def k76():
        bad = []
        for rid, d in sorted(rules.items()):
            x = live.get(action_of(rid) or "")
            if not x or not is_write(x) or d.get("status") == "removed" \
                    or d.get("ears") == "unwanted" or REFUSE.search(rule_sentence(d)) \
                    or {"who-may", "locked"} & set(md.as_list(d.get("cases"))):
                continue
            if not any(READ_BACK.search(examples.get(e, {}).get("then", "")) for e in md.as_list(d.get("examples"))):
                bad.append(f"{rid} is a rule of a write, and no example of it has a 'read back:' line from the next "
                           f"place that shows the result")
        return bad
    add("K76", "every rule of a write (not a refusal: an If rule, a who-may or a locked rule) has an example with a 'then' line 'read back: <the next place "
               "that shows the result, after the person leaves the page or reopens the record>'", k76)

    # A rule that acts only on a change, or only once, must say what remembers the earlier value and for how
    # long. Without it, memory kept in one short-lived screen part passes the rule, and "only when it
    # changes" becomes "every time the page reloads".
    ONLY_ON_CHANGE = re.compile(r"\bonly (?:once|the first time|on (?:a |the )?change|(?:when|if)\b[^.;]*?\bchange[sd]?\b)"
                                r"|\bfirst time only\b", re.I)
    LIFETIME = re.compile(r"\buntil\b|\bforever\b|\bnever forgotten\b", re.I)

    def k78():
        bad = []
        for rid, d in sorted(rules.items()):
            if d.get("status") == "removed" or not ONLY_ON_CHANGE.search(rule_sentence(d)):
                continue
            if not LIFETIME.search(str(d.get("remembers", ""))):
                bad.append(f"{rid} acts only on a change or only once, and its rule block has no 'remembers: <what "
                           f"holds the earlier value>, until <when it is forgotten>'")
        return bad
    add("K80", "a rule worded 'only when X changes', 'only once' or 'only the first time' names what remembers the "
               "earlier value and how long it lasts ('remembers: ..., until ...')", k78)

    # A target is a number a test can fail. "Every object is a draft" is a rule, not a target: no proof row can
    # measure it against a number, so it never gets one.
    NUMBER_AND_UNIT = re.compile(r"(?<![\w.-])\d[\d,.]*\s*%?\s*[A-Za-z]")

    def k81():
        bad = []
        for tid, r in sorted(B["targets"].items()):
            cell = r.get("number and unit", "").strip()
            if re.match(r"unknown\b", cell) and re.search(r"(?<![\w.])q\.[a-z]", cell + r.get("source", "")):
                continue
            if not NUMBER_AND_UNIT.search(re.sub(r"(?<![\w.])[a-z][\w-]*\.[\w.-]+", " ", cell)):
                bad.append(f"{tid}: 'number and unit' is '{cell[:60]}', with no number followed by its unit "
                           f"('within 5 minutes', 'at most 100 rows'); write it as a rule, or give it a number")
        return bad
    add("K81", "every target has a number and a unit in its 'number and unit' cell ('within 5 minutes', "
               "'at most 25 rows per read'), or says unknown and names the question that asks it", k81)

    add("K72", "every screen says what it works out for itself (figures, before-first-answer, "
               "loads-in-pieces; direct-link, filter-cleared, partly-loaded and piece-fails when it loads in pieces)", k72)

    sweep_actions = [a for a, x in sorted(live.items()) if x["verb"] not in END_COLS and re.search(r"sweep|erase|purge|clean|retention|clear-old", a)]
    links_into = defaultdict(list)
    for lid, r in links.items():
        links_into[r["to"].strip()].append(lid)

    # kind 2: a renamed or rewritten rule keeps old text around it
    floors = {a for d in decisions.values() for a in floor_aliases(d)}
    ref_aliases = NOT_CODE | floors

    def code_quoted(rid):
        return any(alias_of(s) and alias_of(s) not in ref_aliases for s in rule_srcs(rules[rid]))

    def numbers_no_quote_holds(d, aliases=None):
        """The numbers a rule says that no quote holds. With aliases, only those aliases' quotes count."""
        held = {n for m in (SRC.search(s) for s in rule_srcs(d)) if m and (aliases is None or m.group(1) in aliases)
                for n in numbers_in(number_words_as_digits(m["quote"]))}
        sentence = re.sub(r"[\w.-]*\d[\w.-]*\.[a-z][\w.-]*", " ", rule_sentence(d))   # an id with a digit is no number
        return [n for n in numbers_in(sentence) if n not in held]

    # In a target book a rule is one of 3 things (SKILL.md, Way 4): the reference says it, only our app has it
    # (`ours: yes`), or nobody knows yet (`unknown`, with a question). Words cannot tell a claim about the product
    # from our own data check, so K89 reads none. The writer says which it is. A rule with only code behind it and
    # no such mark has not been sorted: that is how a backend refusal became "type B has no filter".
    # A frame shows screens, not behaviour (K67), so a rule cannot rest on one here, while a screen or control can.
    # A screen or control row makes the same kind of claim in its where cell, and answers in that cell or its source.
    # Field, link and state rows are not read: they say what our store holds, which docs do not say, and what they
    # do goes through rules. This check was K88. Its own id keeps the stricter parts a warning (README).
    def k89():
        if not floors - {"pm"} - SCREEN_ONLY:
            return []                 # no reference product: the code and the PM team are the only truth
        rule_aliases = ref_aliases - SCREEN_ONLY
        bad = []
        for rid, d in sorted(rules.items()):
            if d.get("status") in ("unknown", "conflict", "removed") or d.get("ours") == "yes":
                continue
            if not any(alias_of(s) in rule_aliases for s in rule_srcs(d)):
                bad.append(f"{rid} has no quote from outside the code that can give a behaviour (a frame cannot); quote "
                           f"the reference, say ours: yes if only our app has it, or make it unknown with a question")
                continue
            bad += [f"{rid} says {n}, and no quote from outside the code holds it; quote where it comes from, "
                    f"say ours: yes if the number is only ours, or make it unknown with a question"
                    for n in numbers_no_quote_holds(d, rule_aliases) if n != "0"][:1]
        for rid, r in sorted({**B["screens"], **controls}.items()):
            where = r.get("where", "").strip()
            if where.startswith("ours: ") or any(questions.get(i, {}).get("status") == "open" for i in ids_in(where)):
                continue
            if not any(m.group(1) in ref_aliases for m in SRC.finditer(r.get("source", ""))):
                bad.append(f"{rid} says it sits at '{where}', with no quote from outside the code; quote what the "
                           f"reference shows, start the where cell with 'ours: ' if only our app has it, or name an "
                           f"open question there")
        return bad
    add("K89", "in a book with a reference product, each live rule quotes something other than code or a frame, and each "
               "screen and control quotes something other than code, or says ours, or waits on an open question; "
               "a rule's numbers are in those quotes", k89)

    # A where cell with only a question in it says no place of its own. Once that question is answered the cell still says
    # none, so nothing can compare it with the code. A cell with other words says its place, and a script cannot judge them:
    # reviewer pass 11b reads them. A cell that names the decision too has carried it (K57). A case row may point at an
    # answered question: the question block holds the answer, and the answers page shows it.
    def k90():
        bad = []
        for rid, r in sorted({**B["screens"], **controls}.items()):
            where = r.get("where", "")
            named = ids_in(where)
            qs = [i for i in named if i in questions]
            says_more = re.search(r"[a-z]", re.sub(r"^\s*ours:", "", FIND.sub(" ", where)), re.I)
            if qs and all(answered(q) for q in qs) and not any(i in decisions for i in named) and not says_more:
                bad.append(f"{rid} says it sits at {', '.join(qs)}, which is answered; write the place in the where cell")
        return bad
    add("K90", "no where cell still waits on a question that is answered (carry the answer in)", k90)

    def k56():
        bad = []
        for k, r in sorted(list(ripple.items()) + list(partway.items())):
            rid = r.get("rule", "").strip()
            if r.get("status") == "today" and rules.get(rid, {}).get("status") == "decided" and not code_quoted(rid):
                bad.append(f"{k} is today, and names {rid}, which is decided and quotes no code (the row may tell old code)")
        return bad
    add("K56", "a today ripple or part-way row names a decided rule only when that rule quotes code "
               "(else the row tells old code under a new rule)", k56)

    def r29():
        bad = []
        for k, r in sorted(B["screen_texts"].items()):
            rid = r.get("rule", "").strip()
            if r.get("match", "").strip() == "yes" and rules.get(rid, {}).get("status") == "decided" \
                    and not code_quoted(rid):
                bad.append(f"{k} says match yes, and names {rid}, which is decided and quotes no code "
                           "(the screen cannot match what the code does not do yet)")
        return bad
    # report, not block: a screen row compares the screen with the rule, and many decided rules quote only the
    # reference while the code already does what they say (95 rows in one real book)
    add("R29", "screen rows that say match yes and name a decided rule that quotes no code", r29, blocking=False)

    # kind 3: a decision reaches some rows, not all
    answered_by = defaultdict(list)       # question -> the decisions that answer it
    for did, x in decisions.items():
        for q in md.as_list(x.get("answers")):
            answered_by[q].append(did)

    def in_changes(rid, decs):
        return any(rid in md.as_list(decisions[d].get("changes")) for d in decs)

    def k57():
        bad = []
        rows = {}
        for store in (fields, links, ripple, partway, cases, kinds, controls, reach, B["states"], partway_states,
                      B["conds"]):
            rows.update(store)
        rows.update({r["id"]: r for _, r in history + keeps})
        for rid, r in sorted(rows.items()):
            named = ids_in(" ".join(v for k, v in r.items() if not k.startswith("_") and k != "source"))
            for q in dict.fromkeys(named):
                decs = answered_by.get(q)
                if decs and not any(d in named for d in decs) and not in_changes(rid, decs):
                    bad.append(f"{rid} names {q}, which {decs[0]} answers; the row names neither that decision "
                               "nor is in its changes")
        for rid, d in sorted(rules.items()):
            for q in md.as_list(d.get("questions")):
                decs = answered_by.get(q)
                if decs and d.get("decision", "").strip() not in decs and not in_changes(rid, decs):
                    bad.append(f"{rid} waits on {q}, which {decs[0]} answers; the rule names {d.get('decision')} "
                               "and is not in that decision's changes")
        return bad
    add("K57", "a row or rule that names an answered question names the decision that answers it, "
               "or is in that decision's changes (a conflict row keeps its question and is skipped)", k57)

    def k68():
        # A decision reversed a rule and named only the rule in changes. Two rows on the same page
        # (a keep row, a state row) still said the old thing for 2 days with 0 blocking (#919).
        # A case row only points at its rule, so it is not read here.
        bad = []
        rows = {}
        for store in (links, ripple, partway, kinds, reach, B["states"], partway_states, B["conds"],
                      B["conflicts"], B["screen_texts"]):
            rows.update(store)
        rows.update({r["id"]: r for _, r in history + keeps})
        for did, x in sorted(decisions.items()):
            changed = md.as_list(x.get("changes"))
            changed_rules = [c for c in changed if shape(c) == "rule"]
            if not changed_rules:
                continue
            for rid, r in sorted(rows.items()):
                if rid in changed:
                    continue
                named = set(ids_in(" ".join(v for k, v in r.items() if not k.startswith("_") and k != "source")))
                if did in named:
                    continue
                for c in changed_rules:
                    if c in named:
                        bad.append(f"{rid} names {c}, which {did} changes; the row is not in that decision's "
                                   "changes and does not name it (it may still say the old rule)")
        return bad
    add("K68", "every row that names a rule a decision changes is in that decision's changes, or names "
               "the decision (else the row may still say what the rule said before)", k68)

    OPEN_Q = [r"(q\.[\w-]+)\)? (?:is|stays|is still|remains) (?:open|unanswered|not answered|not settled)",
              r"\bopen (?:question )?(q\.[\w-]+)", r"\b(?:once|until|when) (q\.[\w-]+) is (?:settled|answered|decided)",
              r"(q\.[\w-]+)\)? asks whether", r"\bwaits? (?:on|for) (q\.[\w-]+)"]

    def k58():
        bad = []
        for rel, t_ in sorted(B["files"].items()):
            if rel.startswith("decisions/"):
                continue
            for pat in OPEN_Q:
                for m in re.finditer(pat, t_):
                    q = m.group(1).rstrip(".")
                    if questions.get(q, {}).get("status") == "answered":
                        bad.append(f"{rel} calls {q} open, and it is answered: '{m.group(0)}'")
        return bad
    add("K58", "no text calls an answered question open ('q.x is open', 'until q.x is answered', 'waits on q.x')", k58)

    def k59():
        bad = []
        for rel, r in history:
            rw = r.get("record written", "")
            if is_na(rw) or re.match(r"\s*none\b", rw, re.I) or re.search(r"\bno (?:activity|audit)\b", rw, re.I) \
                    or not re.search(r"\b(?:activity|activities|audit)\b", rw, re.I) \
                    or [h for h in ids_in(rw) if shape(h) == "history" and h != r["id"]]:
                continue    # no such row, or the row is another history row's (named by its id)
            for a in [a for a in ids_in(r["action"]) if a in actions]:
                if not actions[a]["writes_history"]:
                    bad.append(f"{a} is in {r['id']}, which writes an activity or audit row, and its writes_history is empty")
        return bad
    add("K59", "an action in a history row that writes an activity or audit row lists the kind in writes_history", k59)

    add("K60", "no rule says 'decision: none' while a decision's changes names it",
        lambda: [f"{c} says decision: none, and {did} changes it" for did, x in sorted(decisions.items())
                 for c in md.as_list(x.get("changes")) if c in rules
                 and rules[c].get("decision", "").strip() in ("", "none")])

    def k66():
        """A SPECIFICATION ASKS FOR SOMETHING THE SCOPE LIST RECORDS AS OUT.

        A book says what the product does not do. A product team writes specifications. Nothing
        compared the two, so a specification could arrive for an excluded area and be built from
        while the book went on saying the area was out - which is what happened to the in-product
        assistant: "AI tools" sat in the out list while two specifications for one were written.

        The fix is not to forbid either. It is to make the collision visible and make someone
        decide: an out row a specification asks for must name the decision that settled it.
        A row naming a decision is a row a person has already looked at, so it passes."""
        bad = []
        where_specs = specs if specs is not None else specs_dir_for(root)
        for name, text in read_specs(where_specs):
            for where, phrase, row in scope_rows_out(B["files"]):
                if re.search(r"dec\.\d{4}-\d{2}-\d{2}\.[a-z0-9-]+", row):
                    continue    # a person has decided this one; the row carries the decision
                for ph, case_sensitive in scope_phrases(phrase):
                    hay = text if case_sensitive else text.lower()
                    if re.search(r"\b" + re.escape(ph) + r"\b", hay):
                        bad.append(f"pm/{name} asks for '{ph}', and {where} records "
                                   f"'{phrase}' as out of scope with no decision on the row")
                        break
        return sorted(set(bad))
    add("K66", "no specification in the work folder's pm/ asks for something the scope list "
               "records as out, unless that scope row names the decision that settled it", k66)

    # kind 4: personal values reach history and audit rows, or stay with no way to erase them
    PERSONAL_WORDS = re.compile(
        r"\b(?:person's|user's|admin's|people's|full|first|last|typed|sender's|owner's|caller's|visitor's|recipient's) "
        r"names?\b|\bemail address(?:es)?\b|\bIP address(?:es)?\b|\bclient IP\b|\buser agents?\b|\bas the screen sent\b"
        r"|\btyped (?:names?|emails?|values?|text)\b", re.I)
    KEPT_OUT = re.compile(r"\b(?:never|not|no|without|mask(?:ed|s)?|drops?|dropped|leaves? out|left out|clear(?:ed|s)?|"
                          r"hash(?:ed)?|blank(?:ed|s)?|taken out|instead of|rather than|go(?:es)? with|erased?|removed|"
                          r"deleted)\b", re.I)

    def sentences(t_):
        return [s for s in re.split(r"(?<=[.;])\s+", strip_code(t_)) if s.strip()]

    def k61():
        bad = []
        places = [(rel, r["id"], " ".join(v for k, v in r.items() if not k.startswith("_") and k not in ("id", "source")))
                  for rel, r in history + keeps]
        for a, x in actions.items():
            if any(".audit" in h or "audit-" in h for h in x["writes_history"]):
                places += [(d["_file"], rid, rule_sentence(d)) for rid, d in rules.items()
                           if d["_file"] == x["rel"] and d.get("status") != "removed"]
        for rel, rid, text in sorted(places):
            for s in sentences(text):
                if PERSONAL_WORDS.search(s) and not KEPT_OUT.search(s) and \
                        (shape(rid) != "rule" or re.search(r"\b(?:audit|log|history|activity)\b", s, re.I)):
                    if not open_conflicts(rel, rid):
                        # Same third road as F2: a person may decide that a row must keep the
                        # value, to stay at the reference product's floor or because the row is
                        # useless without it. The decision must name the row in `changes:`, its
                        # `decided_by` must be a person, and the row must name the decision back.
                        allowed = decided_personal(rid)
                        if allowed:
                            personal_by_decision.append(
                                f"{rid} keeps '{PERSONAL_WORDS.search(s).group(0)}' in plain words; "
                                f"allowed by {allowed} "
                                f"(decided_by {decisions[allowed].get('decided_by', '')[:40]})")
                        else:
                            bad.append(f"{rid} keeps '{PERSONAL_WORDS.search(s).group(0)}': {s[:100]}")
                    break
        return bad
    add("K61", "no history row, keep row or audit-writing rule keeps a personal value in plain words (a person's "
               "name, an email address, an IP address, a user agent, a typed value) unless it says it is masked, "
               "dropped or erased, or a conflict row on its page names it and an open question", k61)

    def holds_targets(r):
        """What a field's 'holds ids of' points at: the things its links go to, or n/a."""
        ids = [i for i in ids_in(r["holds ids of"]) if shape(i) == "link"]
        return ", ".join(sorted(links[i]["to"].strip() for i in ids if i in links)) or "n/a"

    def conflict_names(fid, key):
        for c in B["conflicts"].values():
            text = " ".join(v for k, v in c.items() if not k.startswith("_"))
            if fid in ids_in(text) or f"`{key}`" in text:
                return True
        return False

    def k62():
        # One stored name was declared as a list, as json and as an id on 3 pages, and the check
        # passed (#902). A stored shape is hard to change after creation, so this blocks.
        by_key = defaultdict(list)
        for fid, r in sorted(fields.items()):
            key = re.sub(r"[`\s]", "", r["stored as"]).split(".")[-1].split("[")[0]
            by_key[key].append(fid)
        # The same column name on 2 things that no link joins is 2 values, not one stored twice (#218): compare
        # the fields of each group of things that links join, never 2 unrelated tables that share a name.
        joined = defaultdict(set)
        for lid, r in links.items():
            a, b = thing_of(lid), r.get("to", "").strip()
            joined[a].add(b)
            joined[b].add(a)

        def groups(fs):
            left, out_ = {thing_of(f) for f in fs}, []
            while left:
                seen, todo = set(), [left.pop()]
                while todo:
                    x = todo.pop()
                    seen.add(x)
                    todo += [y for y in joined[x] & left if y not in seen]
                    left -= joined[x]
                out_.append([f for f in fs if thing_of(f) in seen])
            return out_

        bad = []
        for key, fs in sorted((k, g) for k, all_fs in by_key.items() for g in groups(all_fs)):
            if len({thing_of(f) for f in fs}) < 2 or any(conflict_names(f, key) for f in fs):
                continue
            if any(fields[f]["type"] == "json" for f in fs):
                bad.append(f"`{key}` is json on {', '.join(sorted(thing_of(f) for f in fs))}: the same JSON shape "
                           "stored on 2 things is a thing of its own (STRUCTURE.md, How things are split)")
                continue
            marks = {(fields[f]["type"], fields[f]["personal"], holds_targets(fields[f])) for f in fs}
            if len(marks) > 1:
                bad.append(f"`{key}`: " + "; ".join(f"{f} is {fields[f]['type']}, personal {fields[f]['personal']}, "
                                                    f"holds ids of {holds_targets(fields[f])}" for f in fs)
                           + " (or add a conflict row that names the field)")
        return bad
    add("K62", "a stored name on 2 or more things has the same type, personal mark and 'holds ids of' on each, "
               "or a conflict row names it; a json shape on 2 things is split into a thing", k62)

    personal_of = defaultdict(list)
    for fid, r in fields.items():
        if r["personal"] == "yes":
            personal_of[thing_of(fid)].append(fid)
    NOTHING_ERASES = re.compile(r"\bnothing erases\b|\bnever erased\b|\bno erase\b", re.I)
    ERASE_NAMED = re.compile(r"(?<!nothing )\berase|\b(?:person|user) (?:is )?deleted\b|\b(?:person|user)\.delete\b|"
                             r"\bgoes? with (?:the|its|their) (?:person|user)\b|\btaken out\b|\bblanked\b", re.I)
    people_deletes = [a for a, x in actions.items() if x["thing"] in ("person", "user") and x["verb"] == "delete"]

    def plain_words(text):
        """The words of a cell without its ids, so 'duty.erase-on-request' does not read as 'erase'.
        A person or user delete id stays: it names an erase."""
        return FIND.sub(lambda m: m.group(0) if re.match(r"(?:person|user)\.delete\b", m.group(0)) else " ",
                        strip_code(text))

    def keep_text(t_):
        return plain_words(" ".join(" ".join((r.get("rule", ""), r.get("duty", ""))) for _, r in keeps
                                    if thing_of(r["id"]) == t_))

    def k63():
        bad = []
        for t_, fs in sorted(personal_of.items()):
            text = keep_text(t_)
            if NOTHING_ERASES.search(text) and not ERASE_NAMED.search(text):
                bad.append(f"{t_} keep row says nothing erases its rows, and {sorted(fs)[0]} is personal")
        return bad
    add("K63", "a keep row of a thing with a personal field never says 'nothing erases them' without naming an erase", k63)

    # #217: K63 passes a keep row that names any erase. When the only erase it names deletes the whole record, a
    # person who asks to be erased can be honoured only by deleting shared work. The test is on the data: which
    # actions the row names, and whether any of them writes a personal field of the thing.
    def r44():
        out_ = []
        for rel, r in sorted(keeps, key=lambda x: x[1]["id"]):
            t_ = thing_of(r["id"])
            mine = set(personal_of.get(t_, []))
            named = [a for a in ids_in(" ".join((r.get("rule", ""), r.get("duty", "")))) if a in actions]
            if not mine or not named:
                continue
            if all(actions[a]["thing"] == t_ and actions[a]["verb"] == "delete" for a in named) \
                    and not any(mine & set(actions[a]["writes_fields"]) for a in named):
                out_.append(f"{r['id']}: the only erase it names is {', '.join(named)}, which deletes the whole "
                            f"{t_}; nothing erases {sorted(mine)[0]} alone")
        return out_
    add("R44", "keep rows whose only erase deletes the whole record, so a person's own data cannot be erased alone",
        r44, blocking=False)

    # #223: a rule reads a field (`uses:`) that no action writes, so a default fills it and nobody sees it.
    # `uses:` cannot tell routing from other reads, so this is a report.
    def r51():
        writes = {f for x in live.values() for f in x["writes_fields"]}
        out_ = {}
        for rid, d in sorted(rules.items()):
            if not is_removed(B, d):
                for f in md.as_list(d.get("uses")):
                    if f in fields and f not in writes:
                        out_.setdefault(f, rid)
        return [f"{rid} uses {f}, and no live action's writes_fields names it: who fills it?" for f, rid in sorted(out_.items())]
    add("R51", "fields a rule uses that no live action writes", r51, blocking=False)

    # #217: on a book whose floor is the PM team, code shows what runs, not that a person wants the feature.
    # A decided rule may quote only code: its decision page holds the person's answer. A scope row has no such page.
    def r52():
        if "pm" not in {a for k, d in decisions.items() if k not in replaced for a in floor_aliases(d)}:
            return []
        out_ = []
        for k, r in sorted(B["scope_rows"].items()):
            if r["in or out"].strip() != "in" or B["pages"].get(r["_file"], {}).get("status") == "removed":
                continue
            al = [m.group(1) for m in SRC.finditer(r.get("source", ""))]
            if al and not set(al) & NOT_CODE:
                out_.append(f"{k} is in, and every source is code ({', '.join(sorted(set(al)))}): quote the PM "
                            f"answer or request that puts it in")
        return out_
    add("R52", "on a book whose floor is the PM team, scope rows marked in with only code behind them",
        r52, blocking=False)

    STAY = re.compile(r"\bno time limit\b|\bkept forever\b|\bnever deleted\b|\bstays? forever\b|\bnothing erases\b|"
                      r"\bkept with no (?:limit|end)\b", re.I)

    def k64():
        bad = []
        for rel, r in sorted(keeps, key=lambda x: x[1]["id"]):
            t_ = thing_of(r["id"])
            text = plain_words(" ".join((r.get("rule", ""), r.get("duty", ""))))
            if not STAY.search(text) or re.search(r"person (?:is )?delet|person\.delete|with (?:the|its|their) person|(?<!nothing )\berase",
                                                  text, re.I):
                continue
            gone = [lid for lid in links if thing_of(lid) == t_ and links[lid]["to"].strip() == "person"
                    for a in people_deletes if ripple.get(f"{a}~{lid}", {}).get("answer", "").strip() == "cascade"]
            if gone:
                bad.append(f"{r['id']} says the rows stay, and person delete cascades {gone[0]}")
        return bad
    add("K64", "a keep row that says rows stay forever agrees with person delete (no cascade on its person link)", k64)

    # ---- features
    def k32():
        bad = []
        for rel, fm in B["pages"].items():
            if fm.get("kind") in ("feature", "kinds", "screens", "front"):
                for tb in md.tables(B["files"][rel]):
                    for r in tb["rows"]:
                        rid = r.get("id", "") if tb["header"][0] == "id" else ""
                        if shape(rid) in ("ripple", "partway", "rule", "example"):
                            bad.append(f"{rel}: defines {rid}")
            if fm.get("kind") == "feature" and fm.get("depth") not in ("small", "medium", "full", "unknown"):
                bad.append(f"{rel}: depth '{fm.get('depth')}'")
        return bad
    add("K32", "every feature has a depth; feature, kinds, screens and front pages hold no rule, ripple or part-way row "
               "(a conventions page holds rules that hold on every screen)", k32)

    # ---- prose: one home per sentence, and counts that match their lists
    add("K42", "no sentence (a rule or any other) is written, or nearly copied, as prose on two pages",
        lambda: prose.copies({rel: live_text(B, rel) for rel in B["files"]}, skip_pair=lambda a, b: a.startswith("decisions/") and b.startswith("decisions/")))
    add("K43", "every count in prose matches the list it names", lambda: prose.counts(B["files"], B["pages"]))

    if build_check:
        add("K36", "generated/, answers/, 00-contents.md and the blocks in hand pages equal a fresh build (no hand edits)",
            lambda: fresh_build_diff(root))

    # ---- inventory
    if inventory is None:
        for cid, name in INV_CHECKS:
            out[cid] = {"name": name, "blocking": True, "items": [], "skipped": True}
    else:
        inv_checks(add, B, inventory)

    # ---- report only
    def r01():
        """Today and decided rules of live pages that no proof row proves yet. A row proves a rule by its id in
        `proves`, or by a ripple or part-way row there that names it. The rule block has no proofs key to read:
        data/proofs.json is the one test store (#286). write-proofs' P20 blocks the rule's feature on it."""
        proved = set()
        for r in B["proofs"].values():
            for i in ids_in(" ".join(r["proves"])):
                proved.add(i)
                row = ripple.get(i) or partway.get(i)
                if row:
                    proved.add(row["rule"].strip())
        return [k for k, d in sorted(rules.items())
                if d.get("status") in ("today", "decided") and not is_removed(B, d) and k not in proved]
    add("R01", "today and decided rules that no proof row proves yet (write-proofs P20 blocks the feature "
               "on each one)", r01, blocking=False)

    def r03():
        texts = defaultdict(list)
        for k, r in list(ripple.items()) + list(partway.items()):
            col = r.get("what happens to the linked thing") or r.get("what happens to the person") or ""
            if len(col) > 25 and not col.startswith("see "):
                texts[col].append(k)
        return [f"{v[0]} and {len(v) - 1} more: {t_[:60]}" for t_, v in texts.items() if len(v) > 1]
    add("R03", "duplicate text across rows", r03, blocking=False)

    def r04():
        long_rules = []
        for rid, d in rules.items():
            before = d["_text"][: d["_off"]].rstrip().splitlines()
            sentence = before[-1] if before else ""
            if len(re.sub(r"\*", "", sentence).split()) > 40:
                long_rules.append(rid)
        return long_rules
    add("R04", "rules over 40 words", r04, blocking=False)
    add("R05", "rules by status",
        lambda: [f"{s}={sum(1 for d in rules.values() if d.get('status') == s)}" for s in sorted(RULE_STATUSES)],
        blocking=False)
    add("R06", "open one-way questions",
        lambda: [q for q, d in questions.items() if d.get("door") == "one-way" and d.get("status") == "open"], blocking=False)
    add("R07", "trigger joins found (F1): trigger <- history row <- action",
        lambda: [f"{t_}<-{h}<-{a}" for t_, h, a in joins], blocking=False)
    add("R08", "notes", lambda: notes, blocking=False)
    add("R09", "front pages whose template headings are missing or out of order", lambda: front_heading_gaps(B), blocking=False)
    add("R13", "action pages with no started_from in front matter",
        lambda: sorted(a for a, x in actions.items() if not x["started_from"]), blocking=False)
    add("R14", "history rows that copy a personal field, kept by a conflict row with an open question (F2)",
        lambda: personal_kept, blocking=False)
    add("R31", "history rows that copy a personal field because a person decided they must (F2). "
               "Not a defect, but never silent: read this list whenever the keep-and-erase rules change",
        lambda: personal_by_decision, blocking=False)
    add("R15", "old ids still used (accepted; use the new id)",
        lambda: sorted(f"{k} (in {sorted(v)[0]})" + (f"; use {B['live_id_of'][k]}" if k in B["live_id_of"] else "")
                       for k, v in refs.items() if k not in defs and k in B["old_ids"]),
        blocking=False)
    # #215: code the app has and nothing calls is not a scope choice. Its not-written reason says so in one shape,
    # `not-written: no caller: <why>`, and this list shows each one every run: code to wire up or to take out.
    # #220: a change note moved to done that names no row changed nothing in the book. When its part had no pages
    # yet, the feature it was about may have no row at all.
    add("R43", "done change notes that name no added, changed or removed row",
        lambda: sorted(rel for rel, t_ in B["changes"].items() if rel.split(os.sep)[:2] == ["changes", "done"]
                       for d, _ in list(md.fenced(t_, "change"))[:1]
                       if not any(md.as_list(d.get(k)) for k in ("added", "changed", "removed"))), blocking=False)
    # #225: an answer seen outside the one save path (a ticket comment, a message) waits on its question as
    # `seen: <where> "<words>"`. Until pm-loop saves it, the rule stays unknown, so this list says what to save.
    add("R45", "open questions holding an answer seen outside pm-loop (`seen:`), not saved yet",
        lambda: sorted(f"{q} ({d['_file']}): seen {d['seen'].strip()}" for q, d in questions.items()
                       if d.get("seen", "").strip() and d.get("status") != "answered"), blocking=False)
    add("R41", "not-written rows for code that nothing calls (`not-written: no caller: <why>`)",
        lambda: sorted(f"{i} ({r['_file']}): {r['reason'].strip()}" for i, r in B["not_written"].items()
                       if re.match(r"^not-written:\s*no caller:", r["reason"].strip())), blocking=False)
    add("R16", "decisions with an empty changes list (a choice no row carries; a decision another one replaces is skipped)",
        lambda: sorted(d for d, x in decisions.items()
                       if not md.as_list(x.get("changes")) and not md.as_list(x.get("reference")) and d not in replaced),
        blocking=False)

    def r17():
        rows = {}
        for store in (fields, links, ripple, partway, cases, kinds, controls, actors, reach, B["conflicts"],
                      B["states"], partway_states, B["conds"]):
            rows.update(store)
        rows.update({r["id"]: r for _, r in history + keeps})
        out_ = []
        for d, x in sorted(decisions.items()):
            for c in md.as_list(x.get("changes")):
                if c in rules:
                    named = [rules[c].get("decision", "").strip()]
                elif c in rows:
                    named = ids_in(" ".join(v for k, v in rows[c].items() if not k.startswith("_") and k != "source"))
                else:
                    continue
                others = [i for i in named if shape(i) == "decision" and i != d
                          and d not in md.as_list(decisions.get(i, {}).get("replaces"))]   # a newer one took it over
                if others and d not in named:
                    out_.append(f"{d} changes {c}, whose row names {others[0]}, not {d}")
        return out_
    add("R17", "decision changes rows that still name another decision (the row may say the old thing)", r17,
        blocking=False)
    add("R18", "decisions whose chosen is not one whole option of its options list (a cut or merged choice)",
        lambda: sorted(f"{d} chosen '{x.get('chosen', '').strip()[:60]}'" for d, x in decisions.items()
                       if not chosen_is_option(x.get("chosen", ""), x.get("options", ""))), blocking=False)
    add("R19", "delegated decisions whose decided_by does not say which step picked the option "
               "('; step: recommended | reference | bug fix | safest for people's data | owner rule: <rule>')",
        lambda: sorted(f"{d} decided_by '{x.get('decided_by', '')[:60]}'" for d, x in decisions.items()
                       if not delegated_step_ok(x.get("decided_by", ""))), blocking=False)
    add("K84", "no decision on a one-way door is an agent's pick: a decided_by that says 'delegat...' or starts "
               "with 'agent' may settle a two-way door only (SKILL.md, Who decides)",
        lambda: sorted(f"{d} settles a one-way door, and decided_by '{x.get('decided_by', '')[:60]}' is an agent's pick: "
                       f"leave the question open for a person" for d, x in decisions.items()
                       if x.get("door", "").strip() == "one-way" and not decided_by_person(x.get("decided_by", ""))))

    def r38():
        out_, by_day = [], {}
        for d, x in sorted(decisions.items()):
            for rid in md.as_list(x.get("changes")):
                by_day.setdefault((x.get("date", "").strip(), rid), []).append(d)
        for (day, rid), ds in sorted(by_day.items()):
            if day and len(ds) > 1:
                out_.append(f"{rid} is changed by {len(ds)} decisions on {day}: {', '.join(ds)} -- check they agree")
        return out_
    add("R38", "rows that two or more decisions of one day change (they may undo each other unseen)", r38,
        blocking=False)

    def r20():
        out_ = []
        for rid, d in sorted(rules.items()):
            s = d.get("status")
            dec = decisions.get(d.get("decision", "").strip(), {})
            if s in ("unknown", "conflict"):
                out_.append(f"{rid} {s}, waits on {md.as_list(d.get('questions'))}")
            elif s == "decided" and re.match(r"agent\b", dec.get("decided_by", "").strip().lower()):
                out_.append(f"{rid} decided by an agent alone ({d['decision']}); no person or PM has seen it")
        return out_
    add("R20", "rules not yet confirmed: unknown, conflict, or decided by an agent alone", r20, blocking=False)

    def r21():
        out_ = []
        for rid, d in sorted(rules.items()):
            quotes = [m["quote"] for s in rule_srcs(d) for m in [SRC.search(s)] if m]
            if quotes and REFUSE.search(rule_sentence(d)) and all(CLICK.search(q) for q in quotes):
                out_.append(f"{rid} refuses, and every quote is a click step or a screen tip: {quotes[0][:50]}")
        return out_
    add("R21", "refusal rules whose every quote is a click step or a screen tip (a step is not a refusal)", r21,
        blocking=False)

    def r22():
        out_ = []
        for rid, d in sorted(rules.items()):
            if d.get("status") != "decided" or not any(SRC.search(s) for s in rule_srcs(d)):
                continue
            nums = numbers_no_quote_holds(d)
            if nums:
                out_.append(f"{rid} says {nums[0]}, and none of its quotes does")
        return out_
    add("R22", "decided rules with a number that none of their quotes holds (the quote may only decorate)", r22,
        blocking=False)

    def r24():
        out_ = []
        for k, r in sorted(ripple.items()):
            a, lid = k.split("~")
            col = END_COLS.get(actions.get(a, {}).get("verb"))
            link = links.get(lid)
            if not col or not link or link.get("to") != actions[a]["thing"] or is_na(link[col]):
                continue
            parts = link[col].split()
            said = parts[1].strip("()") if len(parts) > 1 else ""
            if parts[0] == r.get("answer", "").strip() and parts[0] != "unknown" and r.get("rule", "").strip() != said:
                out_.append(f"{k} names {r.get('rule', '').strip()[:60]}; the link row {lid} [{col}] names {said}")
        return out_
    add("R24", "ripple rows of a delete, archive or merge that give the link row's answer under another rule "
               "(one of the two rules may say the old thing)", r24, blocking=False)

    def r25():
        out_ = []
        for a in sweep_actions:
            gone = {actions[a]["thing"]} | {thing_of(r["link"]) for k, r in ripple.items()
                                            if k.split("~")[0] == a and r.get("answer", "").strip() == "cascade"}
            out_ += [f"{a} deletes {t_} rows, and has no ripple row for {lid}"
                     for t_ in sorted(gone) for lid in sorted(links_into.get(t_, [])) if f"{a}~{lid}" not in ripple]
        return out_
    add("R25", "sweep, erase and clean-up actions with no ripple row for a link into a thing they delete "
               "(like a delete page)", r25, blocking=False)

    OLD_BUG = re.compile(r"(?:^|-)(no|not|untouched|left|drops?|cap|limit|unchecked|unguarded|silent)(?:-|$)")

    def r26():
        out_ = []
        for rid, d in sorted(rules.items()):
            if d.get("status") != "decided":
                continue
            title = next((ln.split(" · ", 1)[1] for ln in reversed(d["_text"][: d["_off"]].splitlines()[-6:])
                          if ln.startswith(f"#### {rid} · ")), "")
            text = rule_sentence(d)
            m = OLD_BUG.search(rid.rsplit(".", 1)[-1])
            if m:
                w = m.group(1)
                stem = r"\b(?:no|not|never|none|nothing)\b" if w in ("no", "not") else r"\b" + re.escape(w.rstrip("s")[:5])
                if not re.search(stem, f"{title} {text}", re.I):
                    out_.append(f"{rid}: the id says '{w}', and the title and sentence do not: {title[:60]}")
            said = numbers_in(number_words_as_digits(text))
            nums = [n for n in numbers_in(title) if n not in said]
            if nums:
                out_.append(f"{rid}: the title says {nums[0]}, and the sentence does not: {title[:60]}")
        return out_
    add("R26", "decided rules whose id has an old-bug word (no-, not-, untouched, left, drops, cap, limit, unchecked, "
               "unguarded, silent) the rule does not say, or whose title has a number the sentence does not",
        r26, blocking=False)

    def r27():
        out_ = []
        lowered = {}   # strip_code(page).lower() is the same for every decision and option that reads it

        def text_of(rel):
            if rel not in lowered:
                lowered[rel] = strip_code(B["files"][rel]).lower()
            return lowered[rel]

        for did, x in sorted(decisions.items()):
            chosen = re.sub(r"\s*\([^()]*\)\s*$", "", x.get("chosen", "").strip()).lower()
            changed = {thing_of(c) for c in md.as_list(x.get("changes")) if shape(c)}
            pages = [rel for rel in B["files"] if rel.split("/")[-2:-1] and rel.split("/")[-2] in changed]
            if scope is not None:   # this check reads every page of every thing a decision changes, book-wide;
                pages = [rel for rel in pages if rel in scope]   # a narrow run only needs the ones in scope
            for o in md.split_options(x.get("options", "")):
                o = re.sub(r"\s*\([^()]*\)\s*$", "", o).strip().lower()
                if len(o.split()) < 4 or o in chosen:
                    continue
                out_ += [f"{did}: the option not chosen '{o[:60]}' is on {rel}" for rel in sorted(pages)
                         if o in text_of(rel)]
        return out_
    add("R27", "words of an option a decision did not choose, still on a page of a thing it changes", r27,
        blocking=False)

    def r28():
        out_ = []
        erase_pages = [x["rel"] for a, x in actions.items() if a in people_deletes or "erase" in a]
        for t_, fs in sorted(personal_of.items()):
            if t_ in ("person", "user") or things.get(t_, {}).get("status") in (None, "planned"):
                continue
            text = keep_text(t_)
            by_link = [lid for lid in links if thing_of(lid) == t_ and links[lid]["to"].strip() in ("person", "user")
                       for a in people_deletes if ripple.get(f"{a}~{lid}", {}).get("answer", "").strip() in ("cascade", "clear")]
            timed = re.search(r"\b\d+\s*(?:days?|weeks?|months?|years?|hours?)\b|\b(?:a|one|two|three|seven|thirty|ninety) "
                              r"(?:days?|weeks?|months?|years?|hours?)\b", text, re.I)
            named = any(f in B["files"][rel] for rel in erase_pages for f in fs)
            if not (by_link or timed or ERASE_NAMED.search(text) or named):
                out_.append(f"{t_} has personal {sorted(fs)[0]}, and no erase path: no person or user delete cascades "
                            "or clears its link, its keep row names no time limit and no erase, and no erase page names it")
        return out_
    add("R28", "things with a personal field and no erase path", r28, blocking=False)

    # A ripple row says what happens to stored data: a row copied, a field cleared, rows cascaded away, a
    # write blocked. Such a row marked `decided` on an action the app has already built is a claim about the
    # store that nobody has read off the store: the reference says it should happen, and no quote says it does.
    # That is how a row can sit as settled for months while the code does the opposite. The row is honest when
    # it, or its rule, quotes code; or the page says the code is not written yet (`ours: no-code-yet`); or the
    # row is `unknown` with a question. Keep it off the blocking list: a book being written is full of these
    # by design, and the list is the queue of stores still to read.
    STORE_ANSWERS = ("copy", "clear", "cascade", "block")

    def r30():
        out_ = []
        for k, r in sorted(ripple.items()):
            if r.get("status") != "decided" or r.get("answer", "").strip() not in STORE_ANSWERS:
                continue
            aid = k.split("~")[0]
            if actions.get(aid, {}).get("ours") == "no-code-yet":
                continue
            own = [p for p in r.get("source", "").split(" · ") if SRC.search(p)]
            if any(alias_of(p) and alias_of(p) not in ref_aliases for p in own):
                continue
            rid = r.get("rule", "").strip()
            if rid in rules and code_quoted(rid):
                continue
            out_.append(f"{k} is decided and {r.get('answer', '').strip()}s stored data, and neither the row nor "
                        f"{rid or 'its rule'} quotes code: nobody has read the store for it")
        return out_
    add("R30", "a ripple row that writes or clears stored data is decided with no code quote on the row or its "
               "rule (the book says the store changes; nothing read the store)", r30, blocking=False)

    # A source may name a real file and a real line, and its words may still sit on that line forever while
    # the behaviour under them changes: a data file's `description`, `title` or `notes` is PROSE ABOUT the
    # code, written by hand and updated by nobody. K24 cannot see it, because K24 asks only whether the words
    # are still there. Report, not blocking: a book written against exports is full of these, and the list is
    # the queue of quotes to move onto a line that runs.
    PROSE_KEY = re.compile(r"""^\s*["']?(description|subTitle|sub_title|title|deploymentNotes|notes|summary)["']?\s*:""")
    DATA_EXT = (".json", ".yaml", ".yml")

    def r32():
        out_, seen = [], set()
        for rel, t_ in sorted(B["files"].items()):
            for n, ln in enumerate(t_.replace("\\|", "|").splitlines(), 1):
                for m in SRC.finditer(ln):
                    alias, path, quote = m["alias"], m["path"], m["quote"]
                    base = B["aliases"].get(alias)
                    if not base or not path.lower().endswith(DATA_EXT):
                        continue
                    full = os.path.join(base, path)
                    if not os.path.isfile(full):
                        continue
                    if full not in cache:
                        with open(full, errors="ignore") as f:
                            cache[full] = f.read().splitlines()
                    keys = [PROSE_KEY.match(ln) for ln in cache[full] if quote in ln]
                    if not keys or not all(keys):
                        continue
                    key = (rel, alias, path, quote)
                    if key in seen:
                        continue
                    seen.add(key)
                    out_.append(f"{rel}:{n} cites {alias}:{path} \"{quote}\", the '{keys[0].group(1)}' field: "
                                f"prose about the code, not a line that runs")
        return out_
    add("R32", "a source quotes a prose field of a data file (description, title, notes) instead of a line that "
               "executes: the words can stay true on the line while the behaviour under them changes",
        r32, blocking=False)

    # A quote can be word-perfect on a line of a definition THE PLATFORM IS NOT RUNNING. An export
    # that carries its own version beside the version that is deployed says so in two numbers, and
    # nothing reads them: K24 opens the file and matches the words, which is exactly as true of a
    # saved draft as of the live thing. A rule marked `today` on such a line claims the code does
    # this now, and the code that is running may do something else. Report, not blocking: a saved
    # change ahead of a deploy is ordinary mid-work, and the list is who to ask before trusting a row.
    # The deployed definition is deploymentState.workflowVersion. deployedVersion counts deployments: it is no
    # version of the definition, and reading it as one reported drafts that were not ahead (#218).
    def version_gap(full):
        """(own, deployed) when the export declares both and its own is the higher; else None."""
        if full not in cache:
            try:
                with open(full, errors="ignore") as f:
                    data = json.load(f)
            except ValueError:
                data = None
            cache[full] = data if isinstance(data, dict) else {}
        own = dep = None
        for d in (cache[full], cache[full].get("entity") if isinstance(cache[full].get("entity"), dict) else {}):
            v = d.get("definitionVersion", d.get("version"))
            if own is None and isinstance(v, int):
                own = v
            st = d.get("deploymentState")
            if dep is None and isinstance(st, dict) and isinstance(st.get("workflowVersion"), int):
                dep = st["workflowVersion"]
        if own is None or dep is None or own <= dep:
            return None
        return own, dep

    def r34():
        out_, seen = [], {}
        for rel, t_ in sorted(B["files"].items()):
            for n, ln in enumerate(t_.replace("\\|", "|").splitlines(), 1):
                for m in SRC.finditer(ln):
                    alias, path = m.group(1), m.group(2)
                    base = B["aliases"].get(alias)
                    if not base or not path.lower().endswith(".json"):
                        continue
                    full = os.path.join(base, path)
                    if not os.path.isfile(full):
                        continue
                    gap = version_gap(full)
                    if not gap:
                        continue
                    seen.setdefault((alias, path, gap), set()).add(rel)
        for (alias, path, gap), rels in sorted(seen.items()):
            out_.append(f"{alias}:{path} declares version {gap[0]} and deployed version {gap[1]}: "
                        f"{len(rels)} page(s) quote a definition the platform may not be running "
                        f"({', '.join(sorted(rels)[:3])}{', ...' if len(rels) > 3 else ''})")
        return out_
    add("R34", "a source quotes a definition saved ahead of the one deployed: the words are on the line, "
               "and the running code may be the older version", r34, blocking=False)

    def r39():
        cap = levels.TICKET_RULES_CAP
        return [f"{a} has {n} main rules, and one ticket may reach {cap}: split it into one action per trigger"
                for a, n in levels.too_big_actions(B).items()]
    add("R39", "actions with more main rules than one ticket may reach (levels.TICKET_RULES_CAP): "
               "split each into one action per trigger", r39, blocking=False)

    # ---- journeys: journeys.md and the reads and undoes keys (the words live in journeys.py).
    # With no journeys.md, J1 to J4 find nothing and R37 says so, so an old book does not fail.
    for cid, name in journeys.J_CHECKS + journeys.J_REPORTS:
        add(cid, name, lambda f=journeys.CHECKS[cid]: f(B, inventory), blocking=cid.startswith("J"))

    # ---- done: only with --done. During writing, open one-way doors are normal; at the end they block.
    def d1():
        bad = []
        pages = levels.feature_pages(B)
        for q, d in sorted(questions.items()):
            if d.get("door") != "one-way" or not levels.is_open(B, d, pages):
                continue
            ans = d.get("answer", "")
            decs = [i for i in ids_in(ans) if i in decisions]
            by_person = [i for i in decs if decided_by_person(decisions[i].get("decided_by", ""))]
            if d.get("status") != "answered":
                bad.append(f"{q} is a one-way door with no answer")
            elif not by_person and not re.search(r'\bpm:\S+ "', ans):
                bad.append(f"{q} is answered, but the answer names no decision by a person and quotes no pm: row")
        return bad

    def d2():
        return sorted(f"{d} changes no row" for d, x in decisions.items()
                      if not md.as_list(x.get("changes")) and not md.as_list(x.get("reference")) and d not in replaced)

    def d3():
        bad = []
        for aid, row in sorted(B["answers"].items()):
            q = row["question"]
            if q not in pm_row_questions:
                bad.append(f"{q} has a PM answer ({aid}), and no question in the book")
            elif q not in questions:
                continue    # a slice's one-way door, and a book decision answers it
            elif not answered(q):
                bad.append(f"{q} has a PM answer ({aid}), and is still open in the book")
        return bad
    def d5():
        bad = []
        for aid, row in sorted(B["answers"].items()):
            q = row["question"]
            if q not in questions:
                continue   # D3 names it
            own = questions[q]
            own_first = own["_text"].count("\n", 0, own["_off"]) + 1
            own_last = own_first + own["_text"][own["_off"]:].split("```", 2)[1].count("\n") + 1
            live, gone = [], []
            for rel in sorted(B["files"]):
                raw = B["files"][rel].split("\n")
                lines = live_text(B, rel).split("\n")
                for n, (ln, was) in enumerate(zip(lines, raw), 1):
                    if rel == own["_file"] and own_first <= n <= own_last:
                        continue
                    if q in ids_in(ln):
                        live.append(rel)
                    elif q in ids_in(was):
                        gone.append(rel)
            if gone and not live:
                bad.append(f"{q} has a PM answer ({aid}), and only removed text "
                           f"names it ({sorted(set(gone))[0]}): carry the answer into a live rule")
        return bad

    def d4():
        bad = []
        if not things:
            bad.append("the book has no thing pages: write <part>/<thing>/00-about.md before calling it done")
        if not actions:
            bad.append("the book has no action pages: write one page per action before calling it done")
        return bad
    for cid, name, fn in (("D1", DONE_CHECKS[0][1], d1), ("D2", DONE_CHECKS[1][1], d2), ("D3", DONE_CHECKS[2][1], d3),
                          ("D4", DONE_CHECKS[3][1], d4), ("D5", DONE_CHECKS[4][1], d5)):
        if done:
            add(cid, name, fn)
        else:
            out[cid] = {"name": name, "blocking": True, "items": [], "skipped": True, "skip_reason": "no --done given"}

    if inventory is None:
        for cid, name in INV_REPORTS:
            out[cid] = {"name": name, "blocking": False, "items": [], "skipped": True}
    else:
        inv_reports(add, B, inventory)
    return out


def rule_sentence(d):
    """The rule's sentence: the last line with text above its rule block."""
    before = d["_text"][: d["_off"]].rstrip().splitlines()
    return next((ln for ln in reversed(before) if ln.strip()), "")


def recommended_of(q):
    """The option a question recommends: its 'recommended:' key, or the option that ends with '(recommended)'."""
    if q.get("recommended", "").strip():
        return q["recommended"].strip()
    return next((o for r in md.option_readings(q.get("options", "")) for o in r
                 if o.rstrip().endswith("(recommended)")), "")


def answer_quote_bad(answers, quote, questions):
    """Why a pm:answers.md source is not a PM answer, or None. A PM answer is a row of data/answers.json whose
    question is in the book, that names who gave it and a yyyy-mm-dd date, and whose answer holds the quote."""
    rows = [r for _, r in sorted(answers.items()) if quote in r["answer"]]
    if not rows:
        return "quote is in no answer of data/answers.json"
    why = [answer_bad(r, questions) for r in rows]
    return None if None in why else why[0]


def answer_bad(r, questions):
    if r["question"] not in questions:
        return f"answers {r['question']}, which is no question of the book"
    if not r["by"].strip() or r["by"].startswith("<"):
        return f"{r['id']} names no one in by"
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", r["date"]):
        return f"{r['id']} date '{r['date']}' is not yyyy-mm-dd"
    return None


def pm_line_bad(path, quote, questions):
    """Why a pm: source in a file other than answers.md is not a PM answer, or None. A table row
    '| q.<id> | who | yyyy-mm-dd | answer |' whose question is in the book and whose answer cell holds the quote,
    or any line of a file (the request) whose front matter names who: and date:."""
    if not os.path.isfile(path):
        return "names no file"
    with open(path, errors="ignore") as f:
        text = f.read()
    lines = [ln for ln in text.splitlines() if quote in ln.replace("\\|", "|")]
    rows = [ln for ln in lines if ln.strip().startswith("|")]
    why = [answer_row_bad(ln, quote, questions) for ln in rows]
    if None in why:
        return None
    # A source names no line, so the quote may also sit in a summary table of a request file.
    # Then the plain line counts, as any line of a request file does.
    if rows and len(rows) == len(lines):
        return why[0]
    fm = md.front_matter(text) or {}
    if not fm.get("who") or not fm.get("date"):
        return "is not an answer row, and its file's front matter has no who: and date:"
    return None


def answer_row_bad(ln, quote, questions):
    """Why one table row of a PM answer file is not '| question | who | date | answer |' holding the quote."""
    cells = md.split_row(ln)
    if len(cells) != 4:
        return "is a table row, but not '| question | who | date | answer |'"
    q, who, date, ans = cells
    if q not in questions:
        return f"answers {q}, which is no question of the book"
    if not who or who.startswith("<"):
        return "names no one in the who cell"
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", date):
        return f"date '{date}' is not yyyy-mm-dd"
    if quote not in ans:
        return "quote is not in the answer cell"
    return None


def chosen_is_option(chosen, options):
    """chosen is one whole option, with or without the option's last note in brackets ('(recommended)'), in any
    reading of the options cell (md.option_readings)."""
    def bare(o):
        return re.sub(r"\s*\([^()]*\)\s*$", "", o.strip()).strip()
    c = chosen.strip()
    return any(c == o or bare(c) == bare(o) for r in md.option_readings(options) for o in r)


def _reference_step():
    """The reference's name in lower case (setting reference.name), as a step a delegated decision may name."""
    try:
        sys.path.insert(0, os.path.join(HERE, "..", "..", "..", "..", "scripts"))
        import settings
        name = settings.load().get("reference.name")
        return str(name).lower() if name else None
    except Exception:
        return None


STEPS = tuple(x for x in ("recommended", "reference", _reference_step(), "bug fix",
                          "safest for people's data", "owner rule: ") if x)


def decided_by_person(decided_by):
    """A person decided: decided_by does not start with 'agent' and records no delegation. A pick an agent made
    for a person ('<owner> (delegated ...); step: recommended') is not a person's decision on a one-way door."""
    v = decided_by.strip().lower()
    return bool(v) and not re.match(r"agent\b", v) and "delegat" not in v


def delegated_step_ok(decided_by):
    """A decision an agent made for a person ('delegated') says which step picked the option:
    '<who> (delegated <where, when>); step: <recommended | reference | bug fix | safest for people's data |
    owner rule: <the rule>>'."""
    v = decided_by.lower()
    if "delegat" not in v:
        return True
    m = re.search(r";\s*step: (.+)$", v)
    return bool(m) and any(m.group(1).startswith(s) for s in STEPS) and m.group(1).strip() != "owner rule:"


def slice_id_ok(i, files):
    """A decision page may name ids that live in the slice's work folder, not in the book (skills/LINE.md, S3):
    the slice id, hard parts (hp.<slug>), questions from cases.md (q.<slug>), other rows (<action>.k.<case>)
    and history rows (<action>~<history id>). Accepted only when every page that names the id is a decision page."""
    if not files or not all(f.startswith("decisions/") for f in files):
        return False
    if i.startswith(("slice.", "hp.", "q.")):
        return True
    return shape(i) in ("case", "partway") or bool(re.match(r"^[^~]+~[^~]*\.history\.", i))


def fresh_build_diff(root):
    import build
    tmp = tempfile.mkdtemp()
    diff = []
    try:
        try:
            build.build(root, tmp)
        except Exception as e:
            return [f"build-failed: {type(e).__name__}: {e}"]
        for dirpath, _, names in os.walk(tmp):
            for n in names:
                p = os.path.join(dirpath, n)
                rel = os.path.relpath(p, tmp)
                q = os.path.join(root, rel)
                with open(p) as f:
                    want = f.read()
                got = None
                if os.path.exists(q):
                    with open(q) as f:
                        got = f.read()
                if got != want:
                    diff.append(f"{rel} differs from a fresh build")
        from render import PAGES as RENDERED   # render.py's own pages; render.py --check compares them
        for sub in ("generated", "answers"):
            gen = os.path.join(root, sub)
            if os.path.isdir(gen):
                for n in sorted(os.listdir(gen)):
                    if not os.path.exists(os.path.join(tmp, sub, n)) and not (sub == "generated" and n in RENDERED):
                        diff.append(f"{sub}/{n} is not built by the script")
    finally:
        shutil.rmtree(tmp)
    return sorted(diff)


def starters_of(B, inventory):
    """What starts each action: a screen control, a kind, an actor (timer, program, agent, outside), or another
    action. K13 and INV1 both read this one answer, so no start passes one of them and fails the other (#212)."""
    actions = B["actions"]
    starters = defaultdict(list)
    for cid, r in B["controls"].items():
        if is_na(r.get("action", "")) or r.get("action", "").startswith("no action: "):
            continue
        for a in [i for i in ids_in(r.get("action", "")) if shape(i) == "action"]:
            starters[a].append(cid)
    for kid, r in B["kinds"].items():
        for a in ids_in(r.get("calls actions", "")):
            starters[a].append(kid)
    for aid, r in B["actors"].items():
        for a in ids_in(r.get("starts actions", "")):
            starters[a].append(aid)
    for a, x in actions.items():          # "started_by: [<action id>]": another action starts this one
        for b in x["started_by"]:
            if b in actions and b != a:
                starters[a].append(b)
    by_automation = {}                     # automation id -> the book action it is (from the inventory)
    for ia in (inventory or {}).get("actions", []):
        if ia.get("automation") and ia["id"] in actions:
            by_automation.setdefault(ia["automation"], ia["id"])
    for a, x in actions.items():          # a started_from that is another action's automation
        for ref in x["started_from"]:
            b = by_automation.get(ref)
            if b and b != a:
                starters[a].append(b)
    return starters


def no_code_yet_actions(B, inv):
    """Action pages marked 'ours: no-code-yet' that the code cannot start: the inventory lacks the action,
    or its inventory row lists no start (the automation exists, and nothing calls it yet)."""
    rows = {a["id"]: a for a in inv.get("actions", []) if not a.get("only_reads")}
    return {a for a, x in B["actions"].items() if x.get("ours") == "no-code-yet"
            and (a not in rows or not rows[a].get("started_from"))}


def screens_not_read(inv):
    """True when the reader says it did not read some screens (no frontend root, or a no-code app's pages).
    Then an action with no screen start in the inventory may still start on such a screen, and the book's
    own control rows are the only list of them (#214)."""
    return bool((inv.get("gaps") or {}).get("screens_not_read"))


def unread_controls(B, inv):
    """The book's control rows on a screen the reader did not read. A code app may also hold a no-code page,
    so the flag alone does not say which screens: a screen the reader read has a control or a text in the
    inventory, and a book row on it must still match the code. With no frontend root, no screen has one."""
    if not screens_not_read(inv):
        return set()
    read = ({".".join(c.get("id", "").split(".")[:2]) for c in inv.get("screen_controls", [])}
            | {f"screen.{t['screen']}" for t in inv.get("screen_texts", []) if t.get("screen")})
    return {c for c in B["controls"] if ".".join(c.split(".")[:2]) not in read}


def started_only_by_book_controls(B, inv):
    """Action pages whose started_from names no start the inventory knows, only control rows of the book.
    INV1 accepts them when the reader did not read the screens, and R49 lists them."""
    if not screens_not_read(inv):
        return []
    rows = {a["id"]: a for a in inv.get("actions", []) if not a.get("only_reads")}
    known = ({c["id"] for c in inv.get("screen_controls", [])} | {a.get("id") for a in inv.get("automations", [])}
             | {a.get("name") for a in inv.get("automations", [])})
    out, marked, book_controls = [], no_code_yet_actions(B, inv), unread_controls(B, inv)
    for a, x in sorted(live_actions(B).items()):
        if a in marked:
            continue    # the code does not have it yet: R23 lists it
        named = set(x["started_from"])
        given = {s.get("ref") for s in rows[a].get("started_from", [])} if a in rows else known
        if named and not named & given and named & book_controls:
            out.append(a)
    return out


def inv_checks(add, B, inv):
    """The checks that compare the book with what a code reader found in the code."""
    actions, things, links, nw = B["actions"], B["things"], B["links"], B["not_written"]
    # A read-only row is R40's to name, so it adds nothing to these blocking checks (#207).
    inv_actions = {a["id"]: a for a in inv.get("actions", []) if not a.get("only_reads")}
    skipped = no_code_yet_actions(B, inv)
    starts = starters_of(B, inv)

    def no_code_yet(a, x):
        return a in skipped
    control_ids = {c["id"] for c in inv.get("screen_controls", [])}
    auto_refs = {a.get("id") for a in inv.get("automations", [])} | {a.get("name") for a in inv.get("automations", [])}
    auto_refs.discard(None)
    # the reader did not read these screens, so a start on them is a control row of the book (R49 lists it)
    book_controls = unread_controls(B, inv)

    def inv1():
        bad = []
        for a, x in sorted(live_actions(B).items()):
            if no_code_yet(a, x):
                continue    # the code does not have this action, so nothing in the code can start it (R23 lists it)
            if not x["started_from"] and [s for s in starts.get(a, []) if s in actions or s in B["actors"]]:
                continue    # an actor or another action starts it, as K13 accepts: no screen or code ref to match
            dropped = dict(x.get("not_started_from", []))
            if a in inv_actions:
                given = {s.get("ref") for s in inv_actions[a].get("started_from", [])}
                for ref, why in sorted(dropped.items()):
                    if ref not in given:
                        bad.append(f"{a} not_started_from {ref} is not in its inventory row")
                    if not why:
                        bad.append(f"{a} not_started_from {ref} gives no reason")
                    if ref in x["started_from"]:
                        bad.append(f"{a} names {ref} in both started_from and not_started_from")
                known = given - set(dropped)
                if given and not known and x["started_from"]:
                    continue  # every inventory start is wrong, each with a reason: the page's own starts stand (K13 checks them)
                known |= book_controls
            else:
                known = control_ids | auto_refs | book_controls
                bad += [f"{a} not_started_from {ref}: the action is not in the inventory" for ref in dropped]
            if not x["started_from"]:
                bad.append(f"{a} names no started_from")
            elif not set(x["started_from"]) & known:
                where = "its inventory row" if a in inv_actions else "the inventory (the action is not in it)"
                bad.append(f"{a} started_from {x['started_from']} is not in {where}")
        return bad
    add("INV1", INV_CHECKS[0][1], inv1)

    # #278: INV1 needs one inventory start on the page. A writer who stops at the first start, or who takes a
    # screen named after one thing as that thing's only, drops the other places that start the action.
    def inv5():
        bad = []
        for a, x in sorted(live_actions(B).items()):
            if a not in inv_actions or no_code_yet(a, x):
                continue
            if not x["started_from"] and [s for s in starts.get(a, []) if s in actions or s in B["actors"]]:
                continue    # an actor or another action starts it, as INV1 and K13 accept
            on_page = set(x["started_from"]) | set(dict(x.get("not_started_from", [])))
            for ref in sorted({s.get("ref") for s in inv_actions[a].get("started_from", [])} - on_page - {None}):
                bad.append(f"{a}: the inventory starts it from {ref}, and its page names it in neither started_from "
                           f"nor not_started_from (in {x['rel']})")
        return bad
    add("INV5", INV_CHECKS[4][1], inv5)

    add("INV2", INV_CHECKS[1][1],
        lambda: sorted(f"{a} has no action page and no not-written row" for a in inv_actions
                       if a not in actions and a not in nw))

    def inv3():
        bad = []
        for row in inv.get("json_id_paths", []):
            if row.get("own_handle"):       # the id is the holder's own key for a part of itself, not a link
                continue
            holder, path, to = row.get("holder"), row.get("path", ""), row.get("points_to") or "unknown"
            key = re.split(r"[.\[\]]+", path.strip("."))
            key = [k for k in key if k][-1] if any(key) else path
            if holder not in things:
                if holder not in nw:
                    bad.append(f"{holder} holds {path} -> {to}, and has no thing page")
                continue
            mine = [(lid, r) for lid, r in links.items() if thing_of(lid) == holder]
            if to == "unknown":
                # the reader could not tell the target: any link row that stores the key answers it,
                # whether the book found the target or says "unknown" with a question
                if not any(key in r.get("stored at", "") for _, r in mine):
                    bad.append(f"{holder}.l.? {path} -> unknown: no link row on {holder} whose stored at names '{key}'")
                continue
            for t_ in [t_ for t_ in to.split("|") if t_]:   # "a|b": one link row per target
                rows = [(lid, r) for lid, r in mine if r.get("to") == t_]
                if not rows:
                    says = [lid for lid, r in mine if r.get("to") == "unknown" and key in r.get("stored at", "")]
                    hint = f" ({says[0]} says unknown; the inventory says {t_})" if says else ""
                    bad.append(f"{holder}.l.? {path} -> {t_}: no link row on {holder} with to = {t_}{hint}")
                elif not any(key in r.get("stored at", "") for _, r in rows):
                    bad.append(f"{rows[0][0]} stored at does not name '{key}' from {path}")
        return bad
    add("INV3", INV_CHECKS[2][1], inv3)

    add("INV4", INV_CHECKS[3][1],
        lambda: sorted(f"{t['id']} has no folder and no not-written row" for t in inv.get("things", [])
                       if t["id"] not in things and t["id"] not in nw))



def inv_reports(add, B, inv):
    """Report-only comparisons with the inventory."""
    inv_actions = {a["id"] for a in inv.get("actions", [])}
    control_ids = {c["id"] for c in inv.get("screen_controls", [])}
    add("R10", INV_REPORTS[0][1], lambda: sorted(a for a in B["actions"] if a not in inv_actions), blocking=False)
    add("R11", INV_REPORTS[1][1],
        lambda: sorted({kind_id(k["list"], k["value"]) for k in inv.get("kinds", [])} - set(B["kinds"])), blocking=False)
    add("R12", INV_REPORTS[2][1], lambda: sorted(c for c in control_ids if c not in B["controls"]), blocking=False)
    add("R23", INV_REPORTS[3][1], lambda: sorted(no_code_yet_actions(B, inv)), blocking=False)
    in_inv = inv_actions | {x.get("id") for x in inv.get("things", [])}
    # #224: the screen step listed screens from the prototype and one code root. Every control the reader found
    # sits on a screen, so a screen with controls and no screen row was built where the step did not look.
    inv_screens = {".".join(c["id"].split(".")[:2]) for c in inv.get("screen_controls", [])
                   if shape(c.get("id", "")) == "control"}
    add("R46", INV_REPORTS[5][1], lambda: sorted(s for s in inv_screens if s not in B["screens"]), blocking=False)
    # #215: a control the code took out keeps its row and id, marked gone, so no reader takes it for a live one.
    # A row on a screen the reader did not read (a no-code page) is not looked for in the code.
    unread = unread_controls(B, inv)
    add("R48", INV_REPORTS[7][1],
        lambda: sorted(c for c, r in B["controls"].items() if c not in control_ids and c not in unread
                       and not r.get("action", "").strip().startswith("no action: gone:")
                       and not r.get("where", "").strip().startswith("ours:")), blocking=False)
    add("R42", INV_REPORTS[4][1],
        lambda: sorted(f"{i} ({r['_file']})" for i, r in B["not_written"].items() if i not in in_inv), blocking=False)

    def r40():
        nw = B["not_written"]
        bad = sorted(a["id"] for a in inv.get("actions", []) if a.get("only_reads") and a.get("started_from")
                     and a["id"] not in B["actions"] and a["id"] not in nw)
        no_thing = (inv.get("gaps") or {}).get("called_reads_with_no_thing", [])
        return bad + sorted(f"{r['automation']} ({r['name']}): it reads no table of this app, so no thing holds its row"
                            for r in no_thing if r["automation"] not in nw)
    add("R40", INV_REPORTS[6][1], r40, blocking=False)
    add("R49", INV_REPORTS[8][1], lambda: started_only_by_book_controls(B, inv), blocking=False)


def first_id(item):
    tok = str(item).split()[0] if str(item).split() else str(item)
    return tok.rstrip(":,")


KNOWN_FILE = "known-faults.json"
KNOWN_ABOUT = ("Checks that only warn in this book, each with its count when it started to warn. "
               "scripts/copy_to_app.py lists a check here when a skills update brings a check this book fails. "
               "A listed check blocks when its count goes above the number, and for good once a full check.py "
               "run sees it at 0: that run takes it off this list.")


def read_known(root):
    """`<book>/known-faults.json`: {check id: count}. A listed check warns and does not block while its count
    is at or below the listed count. A list of items is the shape before 2026-11: upgrade_book.py turns it into
    counts."""
    path = os.path.join(root, KNOWN_FILE)
    if not os.path.isfile(path):
        return {}
    with open(path) as f:
        data = json.load(f)
    known = {k: v for k, v in data.items() if not k.startswith("_")}
    old = [k for k, v in known.items() if not isinstance(v, int)]
    if old:
        raise ValueError(f"{', '.join(old)} list items, not a count: run book/scripts/upgrade_book.py <book>")
    return known


def apply_known(res, known):
    """A listed check at or below its count moves its items to `warned`, so they do not block."""
    for cid, limit in known.items():
        r = res.get(cid)
        if not r or r.get("skipped"):
            continue
        r["listed"] = limit
        if len(r["items"]) <= limit:
            r["warned"], r["items"] = r["items"], []


def save_known(root, known):
    data = {"_about": KNOWN_ABOUT}
    data.update({k: known[k] for k in sorted(known)})
    with open(os.path.join(root, KNOWN_FILE), "w") as f:
        json.dump(data, f, indent=1, ensure_ascii=False)
        f.write("\n")


def drop_fixed_known(root, res, known):
    """In a full run, a listed check that fails nothing leaves the list, so it blocks from now on. So does a
    listed id this check.py no longer runs (K88 became K89)."""
    fixed = [c for c in known if c not in res or (not res[c].get("skipped")
             and not res[c]["items"] and not res[c].get("warned"))]
    if fixed:
        save_known(root, {c: n for c, n in known.items() if c not in fixed})
    return fixed


def write_known(root, res, cids):
    """Lists each check in `cids` with its count now, so it warns. A listed check may only go down.
    Returns the refused ones."""
    known = read_known(root)
    refused = []
    for cid in cids:
        r = res.get(cid)
        if not r or r.get("skipped"):
            refused.append(f"{cid}: did not run")
            continue
        count = len(r["items"]) + len(r.get("warned", []))
        if count > known.get(cid, count):
            refused.append(f"{cid}: {count} is above its listed {known[cid]}")
        elif count:
            known[cid] = count
    if not refused:
        save_known(root, known)
    return refused


def show(res, full=False, stream=sys.stdout):
    for cid, r in res.items():
        kind = "block" if r["blocking"] else "report"
        if r.get("skipped"):
            print(f"{cid} {kind} 0 skipped: {r.get('skip_reason', 'no --inventory given')}", file=stream)
            continue
        if "warned" in r:
            kind, items = "warn", r["warned"]
        else:
            items = r["items"]
        ids = " ".join(first_id(i) for i in items[:5])
        # above its listed count, a check blocks on the extra items only: the listed ones stay old faults
        count = len(items) - r.get("listed", 0) if kind == "block" else len(items)
        print(f"{cid} {kind} {count} {ids}".rstrip(), file=stream)
        # a check that blocks prints every item, so a CI log shows each one to fix, not the first 5 (#219)
        if full or (kind == "block" and count):
            for it in items:
                print(f"    {it}", file=stream)
        if "listed" in r:
            print(f"{cid} listed in {KNOWN_FILE} at {r['listed']}: it warns until it reaches 0, "
                  f"and blocks on any item above {r['listed']} (it fails {len(items)} now)", file=stream)


def git_changed_since(ref, root):
    """Every file git says changed since ref, in the whole repo: a page of the book as a path relative
    to root (the book folder), any other file as an absolute path (compute_scope adds the pages that
    quote it)."""
    def git(*args):
        try:
            res = subprocess.run(["git", *args], cwd=root, capture_output=True, text=True)
        except FileNotFoundError:
            print("git is not installed; use --changed instead", file=sys.stderr)
            sys.exit(2)
        if res.returncode != 0:
            print(f"git {' '.join(args)} failed: {res.stderr.strip()}", file=sys.stderr)
            sys.exit(2)
        return res.stdout
    top = git("rev-parse", "--show-toplevel").strip()
    book = os.path.realpath(root)
    out = []
    for ln in git("diff", "--name-only", ref).splitlines():
        if ln.strip():
            full = os.path.realpath(os.path.join(top, ln.strip()))
            rel = os.path.relpath(full, book)
            out.append(full if rel.startswith("..") else rel.replace(os.sep, "/"))
    return out


def normalize_changed_path(root, p):
    """A --changed path as the person typed it: absolute, or relative to the current folder if a file
    there exists, else already relative to the book folder. A page of the book comes back relative to
    the book folder; any other file comes back absolute, even when it was deleted."""
    p = p.strip().replace(os.sep, "/")
    if os.path.isabs(p) or os.path.exists(p):
        ap = os.path.realpath(p)
        rel = os.path.relpath(ap, os.path.realpath(root)).replace(os.sep, "/")
        return ap if rel.startswith("..") else rel
    return p.lstrip("/")


def main(argv=None):
    ap = argparse.ArgumentParser(description="Check a product book.")
    ap.add_argument("book", help="the book folder")
    ap.add_argument("--inventory", help="inventory.json made by a code reader")
    ap.add_argument("--specs", help="folder of incoming product specifications to compare with the "
                                    "scope list (K61). Default: <book>-work/pm")
    ap.add_argument("--full", action="store_true", help="print every failing item under its line")
    ap.add_argument("--done", action="store_true",
                    help="also run the done checks D1 to D5: run it before you call the book done")
    ap.add_argument("--only", help="comma list of check ids to run (for example K24,K08); every other "
                                   "check is skipped (see check.py's module docstring)")
    ap.add_argument("--changed", help="comma list of pages that changed, relative to the book folder; "
                                       "narrows the report to those pages and the pages that link to or from them")
    ap.add_argument("--changed-since", metavar="REF",
                    help="use 'git diff --name-only' against this git ref to find the changed files "
                         "(pages, and code the pages quote), instead of listing them with --changed")
    ap.add_argument("--write-known", metavar="IDS",
                    help="comma list of check ids: list each in <book>/known-faults.json with its count now, "
                         "so it warns and does not block. A full run only. A listed count may only go down. "
                         "scripts/copy_to_app.py runs it for checks a skills update brings")
    a = ap.parse_args(argv)
    if not os.path.isdir(a.book):
        print(f"no such folder: {a.book}", file=sys.stderr)
        return 2
    inv = None
    if a.inventory:
        try:
            with open(a.inventory) as f:
                inv = json.load(f)
        except (OSError, ValueError) as e:
            print(f"cannot read the inventory {a.inventory}: {e}", file=sys.stderr)
            return 2
    root = os.path.abspath(a.book)

    only = expand_only({c.strip() for c in a.only.split(",") if c.strip()}) if a.only else None

    changed_pages = None
    if a.changed or a.changed_since:
        raw = [p for p in (a.changed or "").split(",") if p.strip()]
        if a.changed_since:
            raw += git_changed_since(a.changed_since, root)
        changed_pages = {normalize_changed_path(root, p) for p in raw}
        if not changed_pages:
            print("no changed pages given or found; nothing to narrow to", file=sys.stderr)

    # K36 rebuilds and diffs the WHOLE generated book; it cannot be judged from one page (see the module
    # docstring), so a narrow run skips it unless it is asked for by name. A plain run is unaffected.
    build_check = True
    if changed_pages is not None:
        build_check = only is not None and "K36" in only
        if not build_check:
            print("note: K36 (generated/, answers/ and 00-contents.md match a fresh build of the whole "
                  "book) is skipped in a narrow run; it cannot be judged from one page. Run the full "
                  "'check.py <book-dir>' before merge, or add --only K36 to run it here too (slow).",
                  file=sys.stderr)

    res = run(root, inv, build_check=build_check, done=a.done, only=only, changed_pages=changed_pages,
              specs=a.specs)
    try:
        known = read_known(root)
    except (OSError, ValueError) as e:
        print(f"cannot read {KNOWN_FILE}: {e}", file=sys.stderr)
        return 2
    full_run = changed_pages is None and only is None
    if a.write_known:
        if not full_run:
            print("--write-known needs a full run: no --changed, --changed-since or --only", file=sys.stderr)
            return 2
        refused = write_known(root, res, [c.strip() for c in a.write_known.split(",") if c.strip()])
        if refused:
            print(f"{KNOWN_FILE} not written; a listed count may only go down. Refused:", file=sys.stderr)
            for x in refused:
                print(f"    {x}", file=sys.stderr)
            return 1
        known = read_known(root)
        print(f"wrote {KNOWN_FILE}", file=sys.stderr)
    apply_known(res, known)
    if full_run:
        for cid in drop_fixed_known(root, res, known):
            print(f"{cid} reached 0: taken off {KNOWN_FILE}, so it blocks from now on" if cid in res
                  else f"{cid} is no longer a check: taken off {KNOWN_FILE}", file=sys.stderr)
    show(res, a.full)
    return 1 if any(r["blocking"] and r["items"] for r in res.values()) else 0


if __name__ == "__main__":
    sys.exit(main())
