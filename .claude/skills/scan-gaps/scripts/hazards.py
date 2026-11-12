"""Traps any app can fall in, for find.py's hazard_lines.

The app's settings name its own platform's traps (`platform.hazards`). These are the same idea, kept here
because every app needs them. Each one holds:
  name   -- the last part of the row's id
  says   -- the trap, and the question the confirmer must answer
  marks  -- text that holds this may fall in the trap; it may run over more than one line
  needs  -- the file must also hold this, or the trap cannot be there
  clear  -- a mark with every one of these in its own function, within NEAR_LINES of it, is left alone; a clear
            may hold {src}, the name the mark's `src` part found, so the clear must name what the mark names
  given  -- a mark is a lead only when this, which holds {src}, is in its own function too: the marked value
            must come from what the function was given (its parameters), not from the clock or the window
  exts   -- only files with these endings

A script cannot tell if code really falls in the trap, so each row is only a lead. The confirmer reads the
code, answers the question, and confirms or drops the row. So a mark is wide, and a wrong lead costs one
read. A clear is narrow, because a wrong clear loses the fault with no word: its words must answer the
trap's question, close to the mark and in the same function. A word in the file, or in the next function,
says nothing about the marked line.
A trap with no text a script can read has no entry here. It is a question asked of every action or screen
it can touch, like find.py's outside_values and not_ok_answers.
A stretch in a mark that may run far has a limit of 400 characters. With none, each mark on a long line reads
to the end of the line and back, and one generated file stops the scan.
Python 3 standard library only.
"""
import re

_SCREEN_EXTS = (".tsx", ".jsx", ".ts", ".js")
_WRITER_EXTS = (".py", ".ts", ".js", ".mjs", ".cjs", ".json")
_ALL_EXTS = (".py", ".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".json")

# The same 20 lines a confirmer reads around a quote.
NEAR_LINES = 20

# A name with the word mock, demo or fixture as a whole part: mockEnabled, shouldMock, isMocked, USE_MOCK,
# demo_mode. Case counts here, so demographic and mockup are not it. The rest of a mark ignores case.
_MOCK_NAME = (r"(?-i:(?:(?<![A-Za-z])(?:mock|demo|fixture)|(?:Mock|Demo|Fixture)|(?<![A-Za-z])(?:MOCK|DEMO|FIXTURE))"
              r"(?:ed|ing|s|ED|ING|S)?(?![a-z]))[\w$]*")
_ROW_CLICK = r"[^<]{0,400}?onClick"
# The keys that answer "do the arrows move?". Every text box has a key handler and a focus call; a menu has these.
_ARROW_KEYS = r"Arrow(?:Up|Down)"
_HISTORY_NAME = r"\b\w*(?:history|audit|timeline|change_?log)\w*\b"
# The head of a loop, with what it loops over: a loop that writes history may name its item anything.
_LOOP_HEAD = r"\bfor\s+[\w,\s()]{1,80}?\s+in\s+[^:\n]{0,400}:|\bfor\s*\([^)\n]{0,400}\)|\.(?:forEach|map)\("

BUILT_IN = [
    {"name": "mock-gate", "exts": _ALL_EXTS,
     "says": "a branch that runs only in a mock, demo or fixture mode can hide a control from the live app, while "
             "every check runs in that mode and sees it. Does a ticket name the removal of this branch? Is the "
             "backend it stands in for built? Then the live app must show the control, so confirm the row",
     "marks": rf"(?:\bif\b|\belif\b|&&|\|\||\?)[^;{{\n]{{0,400}}{_MOCK_NAME}|{_MOCK_NAME}(?:\(\))?\s*(?:&&|\|\||\?|\)\s*\{{)"},
    {"name": "capped-read", "exts": _ALL_EXTS,
     "says": "a read with a fixed row limit and no paging loses every row past the limit. Is this read used as "
             "all of something? It must page until the store says there is no more, or the book must hold the "
             "whole set below the limit",
     "marks": r"\b(?:(?:row_?|fetch_?|query_?|read_?)?limit|page_?size|per_?page|max_?results|max_?rows|take|first)"
              r"\b\W{0,6}(?:\d{3,}|(?-i:[A-Z][A-Z0-9_]{2,}))|\$top\b\W{0,6}\d{3,}|\bselect\s+top\s+\d{3,}",
     "clear": [r"next_?page|next_?cursor|end_?cursor|next_?token|has_?more|has_?next|load_?more|fetch_?next"
               r"|\b(?:offset|page)\s*\+=|\b(?:offset|page)\s*=\s*(?:offset|page)\s*\+|\bpage\+\+"]},
    {"name": "floating-menu-keys", "exts": _SCREEN_EXTS,
     "says": "a menu or popover drawn on its own layer can be left out of the page's key order. Where does focus "
             "go when it opens? Do the arrow keys move? Where does focus go on Tab and on Escape?",
     "marks": r"createPortal|<Portal\b|role=\W?menu\b|role=\W?listbox\b|<Popover\b|useFloating|usePopper"
              r"|document\.body\.append\w*\(\s*[\w.]*(?:menu|popover|popup|dropdown|listbox)",
     "clear": [r"keydown", r"\.focus\(", _ARROW_KEYS, r"Escape"]},
    {"name": "grid-pick-keys", "exts": _SCREEN_EXTS,
     "says": "a grid whose rows are picked by mouse leaves out people who use the keyboard. What is the keyboard "
             "way to pick one row, and to pick a range?",
     "marks": rf"onRowClick|onRowSelect|onSelectRow|rowSelection|role=\W?grid\b|<tr\b{_ROW_CLICK}"
              rf"|role=\W?row\b{_ROW_CLICK}|<\w*Row\b{_ROW_CLICK}",
     "clear": [r"keydown", _ARROW_KEYS]},
    {"name": "history-every-key", "exts": _WRITER_EXTS,
     "says": "a history writer that loops over every key it wrote also logs internal copies, and shows the stored "
             "key to people. Does it log only the fields the thing page names? Is each derived column it sets "
             "marked not logged on that page? Does a row show the field's name, not its stored key?",
     "marks": r"Object\.(?:keys|entries)\(|\.(?:items|keys)\(\)|\bfor\s+(?:\w+\s*,\s*\w+|key|field|column)\s+in\b"
              r"|\bfor\s*\(\s*(?:const|let|var)\s+(?:\w+\s+in\b|\[\s*\w+\s*,\s*\w+\s*\]\s+of\b)"
              rf"|(?:{_LOOP_HEAD})(?:[^\n]{{0,400}}\n){{0,5}}?[^\n]{{0,400}}?{_HISTORY_NAME}|{_HISTORY_NAME}[^\n]{{0,400}}?\bfor\s+\w+\s+in\b",
     "needs": _HISTORY_NAME},
    # #267: a dialog stayed drawn while another record opened, and its mode kept the first record's value
    {"name": "seeded-once", "exts": _SCREEN_EXTS,
     "says": "a value a screen part works out once, from what it was given when it was first drawn (a draft, a "
             "mode, a mark), keeps that value when the part is given another record. Is it worked out again when "
             "what it came from changes? An effect that names its source, or a key that draws the part again for "
             "each record, answers yes",
     "marks": r"\buseState\s*(?:<[^>()\n]{0,80}>)?\(\s*(?:\(\)\s*=>\s*)?(?:[\w$.]+\(\s*)?"
              r"(?!(?:null|true|false|undefined|new)\b|(?-i:[A-Z][A-Z0-9_]+\b))(?P<src>[A-Za-z_$][\w$]*)",
     "given": r"(?:\bfunction\b[^(\n]*|=\s*(?:async\s*)?)\([^)]{0,400}?\b{src}\b",
     "clear": [r"useEffect\([\s\S]{0,400}?\[[^\]\n]{0,200}\b{src}\b"]},
]

# A line that starts a function, in Python or in a script. A shape not listed here only means a clear reads
# the full NEAR_LINES. A line taken for a start by mistake gives a wrong lead, and that costs one read.
_FUNCTION_START = re.compile(r"^\s*(?:export\s+)?(?:default\s+)?(?:async\s+)?(?:def|function)\b"
                             r"|^\s*(?:export\s+)?(?:const|let|var)\s+[\w$]+[^=]*=\s*(?:async\s*)?(?:\([^)]*\)|[\w$]+)[^=]*=>"
                             r"|^\s*(?:(?:public|private|static|async)\s+)*(?!(?:if|for|while|switch|catch|return)\b)[\w$]+\s*\([^)]*\)[^{;]*\{\s*$")

# Code that never runs in the app (#269): only the shapes test tools themselves look for. Folders: tests/, test/,
# __tests__/, __mocks__/, __fixtures__/. Files: x.test.ts, x.spec.ts, x.stories.tsx, and test_x.py, x_test.py,
# x_test.go. A name guess is not here: fixtures/ is a feature of a sports app, stub.ts or mock-interview.tsx may be
# real screens, and .server/ holds code that runs. Skipping real code loses its faults with no word.
_NEVER_RUNS = re.compile(r"(?:^|[\\/])(?:tests?|__tests__|__mocks__|__fixtures__)[\\/]"
                         r"|(?:^|[\\/])test_[^\\/]*\.py$|_test\.(?:py|go)$|\.(?:test|spec|stories)\.\w+$")


def never_runs(path):
    """True for a test file. Every join reads only the other files (find.code_files), so a line in a test is never
    a lead, and a write there never clears a read."""
    return bool(_NEVER_RUNS.search(path))


def is_screen_file(path):
    """True for a code file that can draw a screen, and runs in the app."""
    return path.endswith(_SCREEN_EXTS) and not never_runs(path)


def _found(pattern, text):
    return re.search(pattern, text, re.I)


def _indent(line):
    return len(line) - len(line.lstrip())


def _own_function(lines, at):
    """The lines around line number `at` that are in its own function, at most NEAR_LINES each way.
    A function inside this one, like a key handler in a screen part, counts as part of it."""
    start, end, level = max(0, at - NEAR_LINES), min(len(lines), at + NEAR_LINES + 1), _indent(lines[at])
    for n in range(at, start - 1, -1):
        if _FUNCTION_START.match(lines[n]) and (n == at or _indent(lines[n]) < level):
            start, level = n, _indent(lines[n])
            break
    for n in range(at + 1, end):
        if _FUNCTION_START.match(lines[n]) and _indent(lines[n]) <= level:
            end = n
            break
    return lines[start:end]


def _cleared(hazard, lines, at, mark):
    """True when the hazard has a clear and all of it is in the function of line number `at`, or when the
    hazard has a given and that function was not given what the mark names."""
    near = "\n".join(_own_function(lines, at))
    src = re.escape(mark.groupdict().get("src") or "")
    if hazard.get("given") and not _found(hazard["given"].replace("{src}", src), near):
        return True
    return bool(hazard.get("clear")) and all(_found(c.replace("{src}", src), near) for c in hazard["clear"])


def first_mark(hazard, path, lines):
    """The words of the first mark in this file that no clear covers, or None when the file is left alone.
    A mark may run over lines, and a quote sits on one line and holds no double quote, so the words are
    the longest part of the mark's first line."""
    if not path.endswith(hazard["exts"]):           # find.code_files gives only code that runs in the app
        return None
    text = "\n".join(lines)
    if hazard.get("needs") and not _found(hazard["needs"], text):
        return None
    at, counted, cleared = 0, 0, set()      # a long line can hold many marks: count on from the last, and clear it once
    for m in re.finditer(hazard["marks"], text, re.I):
        at += text.count("\n", counted, m.start())
        counted = m.start()
        if at in cleared:
            continue
        if not _cleared(hazard, lines, at, m):
            return max(m.group(0).split("\n")[0].split('"'), key=len).strip("\\ ")
        cleared.add(at)
    return None
