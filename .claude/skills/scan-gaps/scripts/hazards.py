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
  given_above -- the same, read in the lines above the mark: a mark that opens a function of its own (an effect)
            asks what the screen part around it was given
  direct_call -- the mark is an effect, and only a call in its own body counts: a call inside a function the
            effect makes or hands on (a listener, a timer, a .then) does not run when the effect runs
  needs_in_code -- the needs text counts only outside a string, and its case counts
  line_clear -- a mark whose own line holds this is left alone: the answer to the trap's question sits in the
            same statement as the mark, not just somewhere in its function
  reads_to_end -- a mark inside a loop that reads until the store says there is no more is left alone
            (reads_to_the_end), and so is a read that serves one page and hands the next cursor on (hands_page_on).
            A paging word is not enough: it must end the loop, and nothing else may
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
# A build tool's own mark of a dev build (#247). No real build turns a dev-only branch on, and a production-only one
# never runs where the checks run. These are the tools' own names, not words: Vite's import.meta.env.DEV, PROD and
# MODE, Node's NODE_ENV, React Native's __DEV__, Flutter's kDebugMode, Android's BuildConfig.DEBUG.
_DEV_BUILD = (r"(?-i:import\.meta\.env\.(?:DEV|PROD|MODE)\b|\bprocess\.env\.NODE_ENV\b|(?<![\w$])__DEV__\b"
              r"|\bkDebugMode\b|\bBuildConfig\.DEBUG\b)")


def _gate_marks(gate):
    """A branch on a gate: `if (gate)`, `x && gate`, `gate ? a : b`, `gate && <X/>`, `gate === 'development' && ...`."""
    return (rf"(?:\bif\b|\belif\b|&&|\|\||\?)[^;{{\n]{{0,400}}(?:{gate})"
            rf"|(?:{gate})(?:\(\))?(?:\s*[!=]==?\s*['\"][\w-]+['\"])?\s*(?:&&|\|\||\?|\)\s*\{{)")


_ROW_CLICK = r"[^<]{0,400}?onClick"
# The keys that answer "do the arrows move?". Every text box has a key handler and a focus call; a menu has these.
_ARROW_KEYS = r"Arrow(?:Up|Down)"
_HISTORY_NAME = r"\b\w*(?:history|audit|timeline|change_?log)\w*\b"
# The head of a loop, with what it loops over: a loop that writes history may name its item anything.
_LOOP_HEAD = r"\bfor\s+[\w,\s()]{1,80}?\s+in\s+[^:\n]{0,400}:|\bfor\s*\([^)\n]{0,400}\)|\.(?:forEach|map)\("
# The first word of a call that reads: getUser, fetch_rows, db.select, listMessages.
_READ_NAME = r"(?:fetch|get|load|read|query|list|find|select)"

BUILT_IN = [
    # #247: a panel waited on SHOW_CONTROLS_WITHOUT_BACKEND, made in another file from MOCK_CALLABLES, which only a
    # dev build with a local setting turned on. No real build set it, and the branch's own name had no mock word
    {"name": "mock-gate", "exts": _ALL_EXTS,
     "says": "a branch that runs only in a mock, demo, fixture or dev build can hide a control from the live app, "
             "while every check runs in that mode and sees it. A real build never turns on a dev-only flag. Does a "
             "ticket name the removal of this branch? Is the backend it stands in for built? Then the live app must "
             "show the control, so confirm the row. A tool that only the people who build the app use (a debug "
             "panel) is no gap",
     "marks": _gate_marks(_MOCK_NAME),
     # in a file that can draw a screen, a dev build's own mark is a gate too, and so is a name made from a gate
     # that the file makes or imports (gate_names)
     "gate": True},
    {"name": "capped-read", "exts": _ALL_EXTS,
     # #316: a read that stops after a fixed number of pages or rows, a has-more that feeds a refusal, and a
     # saved name looked up in the pages loaded so far all lost rows, and a paging word beside them cleared them
     "says": "a read with a fixed row limit that does not read on until the store says there is no more loses "
             "every row past what it read. Is it used as all of something (a search, a check that nothing "
             "matches, a name for a saved id, a list of every child)? Then it reads every page, with no cap on "
             "pages or rows; a has-more that leads to a refusal is not a read; a saved id's name is read by its "
             "id, not found in the options loaded so far. Or the book must hold the whole set below the limit",
     "marks": r"\b(?:(?:row_?|fetch_?|query_?|read_?)?limit|page_?size|per_?page|max_?results|max_?rows|take|first)"
              r"\b\W{0,6}(?:\d{3,}|(?-i:[A-Z][A-Z0-9_]{2,}))|\$top\b\W{0,6}\d{3,}|\bselect\s+top\s+\d{3,}",
     "reads_to_end": True},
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
    # #321: a value picker said "loading" for ever when the answer was an empty list
    {"name": "loading-from-empty", "exts": _SCREEN_EXTS,
     "says": "a screen that reads 'still loading' from an empty list shows loading for ever when the answer is "
             "empty, and shows 'nothing here' while a read still runs. Does loading come from the request's own "
             "flag (pending, isLoading, a status), and does an empty answer show its own words?",
     "marks": r"\b(?:is_?|show_?)?(?:loading|spinner|skeleton)\b\s*(?::[^=\n]{0,40})?=\s*[^;\n]{0,80}?"
              r"(?:\.length\s*(?:===?\s*0|<\s*1)\b|!\s*[\w$.?]+\.length\b)"
              r"|(?:\.length\s*===?\s*0|!\s*[\w$.?]+\.length)\s*(?:\?|&&)\s*\(?\s*<\s*\w*(?:Spinner|Loading|Loader|Skeleton)",
     # the request's own flag joined to the empty test by "and" (`isFetching && data.length === 0`): loading
     # then ends when the request ends, empty or not. Joined by "or", an empty answer still loads for ever
     "line_clear": r"[\w$.]*(?:loading|fetching|pending)\w*\s*&&|&&\s*[\w$.]*(?:loading|fetching|pending)\b"
                   r"|\bstatus\s*===?\s*['\"]\w+['\"]\s*&&"},
    # #326: a search box's effect called the parent's inline callback and listed it in its deps, so each key the
    # parent drew again ran the effect again, and fast typing lost characters ('juliet' saved as 'juiet')
    {"name": "effect-calls-prop", "exts": _SCREEN_EXTS,
     "says": "an effect that calls a function the screen part was given, and lists that function in what it "
             "watches, runs again each time the parent draws: a parent that passes an inline function passes a new "
             "one each time. When the call sets the parent's state, the parent draws, the effect runs again, and a "
             "text box drops what was typed. Is the function the same one on every draw (a ref, or useCallback in "
             "every parent)? Or does the effect run only when its own value changes?",
     # an effect whose body calls a name its own list of what it watches names too
     "marks": r"\buseEffect\(\s*(?:async\s*)?\(\s*\)\s*=>(?:(?!useEffect)[\s\S]){0,400}?(?<![\w$.])(?:props\.)?"
              r"(?P<src>[A-Za-z_$][\w$]*)\s*(?:\?\.)?\((?:(?!useEffect)[\s\S]){0,400}?,\s*\[[^\]]{0,200}?"
              r"(?<![\w$])(?:props\.)?(?P=src)\b",
     "direct_call": True,
     # a box a person types in: without one, a draw too many costs no typed character. A querySelector string
     # that names [contenteditable] is not a box the file draws
     "needs": r"<(?:input|textarea)\b|contentEditable|<\w*(?:TextField|TextInput|TextArea|Textarea|Input)\b",
     "needs_in_code": True,
     # the function was given to the part: it is one of its parameters, or read from its props
     "given_above": r"(?:\bfunction\b[^(\n]*|=\s*(?:async\s*)?)\([^)]{0,400}?\b(?:{src}|props)\b"},
    # #267: a screen waited for one read to answer before it asked the next, while the next did not need the answer
    {"name": "reads-in-a-row", "exts": _ALL_EXTS,
     "says": "two reads, one after the other, where the second does not use what the first gave, wait for both "
             "answers one at a time. Does the second read need the first one's answer? If not, ask both at once "
             "(Promise.all, asyncio.gather), or the book's speed case says why the wait is fine",
     # `a = await getX(...)`, then on the next line `b = await getY(...)` whose call does not name `a`
     "marks": r"(?<![\w$.])(?P<src>[A-Za-z_$][\w$]*)\s*(?::[^=\n]{0,60})?=\s*await\s+(?:[\w$]+\.)*" + _READ_NAME +
              r"\w*\s*\([^\n]{0,400}\n\s*(?:(?:const|let|var)\s+)?[\w$]+\s*(?::[^=\n]{0,60})?=\s*await\s+(?:[\w$]+\.)*"
              + _READ_NAME + r"\w*\s*\((?![^\n]{0,400}?(?<![\w$])(?P=src)\b)"}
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


# The store's own word that there is more, or no more: a has-more flag, a next cursor or token, a last page.
_STORE_SAYS = re.compile(r"has_?more|has_?next|next_?(?:cursor|page|token|link)|end_?cursor|\bcursor\b|is_?last"
                         r"|continuation|is_?truncated", re.I)
# A page that came back empty or short: `!batch`, `not page`, `rows.length < 500`, `len(batch) < PAGE_SIZE`.
_EMPTY_PAGE = re.compile(r"\.length\s*(?:===?\s*0|<)|!\s*[\w$.?\[\]'\"]+\.length\b|\blen\([^)]*\)\s*(?:==\s*0|<)"
                         r"|^\W*(?:if\W*)?(?:not\s+|!\s*)[\w$.?\[\]'\"]+\W*$", re.I)
# A test on a count: `pages < 5`, `++pages === 5`, `rows.length >= MAX_NODES`, `len(out) > 10000`. An arrow (`=>`)
# is not a compare.
_COUNT = re.compile(r"\+\+|--|(?<![=\-])[<>](?!>)|[=!]==?\s*(?:\d|(?-i:[A-Z][A-Z0-9_]{2,}))")
_LOOP = re.compile(r"^\s*(?:\}\s*)?(?:(?P<w>while)\b|(?P<f>(?:async\s+)?for)\b|(?P<d>do)\b)")
_FOREVER = re.compile(r"\bwhile\s*\(?\s*(?:true|1)\s*\)?\s*(?::|\{|$)|\bfor\s*\(\s*;\s*;\s*\)", re.I)
_EXIT = re.compile(r"\b(?:break|return)\b")
# The item of a loop over what a call gives: `for page in pages(...)`, `for await (const page of paginate(...))`.
_FOR_ITEM = re.compile(r"\bfor\s+(?:await\s*)?\(?\s*(?:const\s+|let\s+|var\s+)?([A-Za-z_$][\w$]*)\s+(?:in|of)\b")


def _parts(test, word):
    """The parts of a test joined by `&&`/`and` (word "and") or `||`/`or` (word "or")."""
    sign = "&&" if word == "and" else r"\|\|"
    return [p for p in re.split(rf"{sign}|\b{word}\b", test) if p.strip()]


def _says_more(part):
    return bool(_STORE_SAYS.search(part))


def _exit_guard(lines, head, n):
    """What stops the loop of line `head` at its exit on line n: the test text of the `if` that guards it, "" when
    nothing does, or None when the exit does not stop this loop on a normal turn (it ends a function inside the
    loop, or it is in a `catch` or `except`, so it stops on an error)."""
    line = lines[n]
    before = line[:_EXIT.search(line).start()]
    if re.search(r"\bif\b", before):
        return before
    level = _indent(line)
    for k in range(n - 1, head - 1, -1):
        up = lines[k]
        if not up.strip() or _indent(up) >= level:
            continue
        level = _indent(up)
        if k == head:
            return ""
        if re.search(r"\b(?:catch|except|finally)\b", up) or _FUNCTION_START.match(up) or "=>" in up:
            return None
        if re.match(r"^\s*(?:\}\s*)?else\b(?!\s+if)", up):
            continue                                  # an else: its own if, at the same level, is read next
        if re.search(r"\b(?:if|elif)\b", up):
            return up
    return ""


def _stops_on_count(test):
    """True when a part of an exit's test is a count and not the store's no-more (`++pages === 5`)."""
    return any(_COUNT.search(p) and not (_says_more(p) or _EMPTY_PAGE.search(p)) for p in _parts(test, "or"))


def reads_to_the_end(lines, at):
    """True when line `at` reads in a loop that goes on until the store says there is no more (#316). The loop runs
    for ever (`while (true)`), or while the store says there is more and nothing else (`while (res.has_more)`, not
    `while (res.has_more && page < 5)`), or over the pages a pager yields (the read is on the loop's own line and
    each turn adds the whole page). No exit stops it on a count (a row cap, a page count). An exit on something found
    (`if (hit) return hit`) and an exit on an error (in a catch) are fine. A paging word beside a read proves nothing:
    a 5-page loop and a has-more that leads to a refusal both hold one."""
    head = None
    level = _indent(lines[at])
    if _LOOP.match(lines[at]):
        head = at
    for n in range(at - 1, max(-1, at - 4 * NEAR_LINES), -1):
        if head is not None:
            break
        if not lines[n].strip() or _indent(lines[n]) >= level:
            continue
        if _FUNCTION_START.match(lines[n]):
            return False
        if _LOOP.match(lines[n]):
            head = n
        level = _indent(lines[n])
    if head is None:
        return False
    end = head + 1
    while end < len(lines) and not (lines[end].strip() and _indent(lines[end]) <= _indent(lines[head])):
        end += 1
    loop = _LOOP.match(lines[head])
    if loop.group("f") and not _FOREVER.search(lines[head]):
        # a loop over items (`for tag in tag_ids`) reads one capped page per item: only a loop over a pager's pages,
        # each added whole to the rows, reads to the end
        item = _FOR_ITEM.search(lines[head])
        body = "\n".join(lines[head + 1:end])
        if head != at or not item or not re.search(
                rf"(?:\.\.\.|\bextend\(\s*|\bconcat\(\s*|\+=\s*|\byield\s+from\s+){re.escape(item.group(1))}\b", body):
            return False
        forever = False
    else:
        cond = (lines[end] if loop.group("d") and end < len(lines) else lines[head]).split("//")[0]
        forever = bool(_FOREVER.search(cond))
        if not forever:
            test = re.sub(r"^\W*(?:\}\s*)?(?:while|do)\b|[{:]\s*$", "", cond)
            if not all(_says_more(p) for p in _parts(test, "and")):
                return False                          # runs while something else holds too: a count, a flag
    guards = [g for n in range(head + 1, end) if _EXIT.search(lines[n]) for g in [_exit_guard(lines, head, n)]
              if g is not None]
    if any(not g or _stops_on_count(g) for g in guards):
        return False                                  # an exit with no test, or on a count
    # a loop with no test of its own must stop on the store's own no-more
    return not forever or any(_says_more(p) or _EMPTY_PAGE.search(p) for g in guards for p in _parts(g, "or"))


def hands_page_on(lines, at):
    """True when the read on line `at` serves one page on purpose and hands the store's next cursor to whoever
    asked: its own function returns the read's own next cursor (`return {rows: res.rows, next_cursor:
    res.next_cursor}`), or it is the page read of a pager that asks for the next page itself (`useInfiniteQuery`'s
    `pageParam` and `getNextPageParam`). The caller pages; this read loses nothing."""
    own = "\n".join(_own_function(lines, at))
    if "pageParam" in lines[at] and "getNextPageParam" in own:
        return True
    got = re.match(r"^\s*(?:(?:const|let|var)\s+)?([A-Za-z_$][\w$]*)\s*(?::[^=\n]{0,40})?=(?!=)", lines[at])
    if not got:
        return False
    after = "\n".join(lines[at + 1:at + 1 + NEAR_LINES])
    after = after[:len(after) if not _FUNCTION_START.search(after) else _FUNCTION_START.search(after).start()]
    return bool(re.search(rf"\breturn\b[^;]{{0,300}}?\b{re.escape(got.group(1))}\s*(?:\.|\[\s*['\"])\s*"
                          rf"(?:next_?(?:cursor|page|token)|end_?cursor|has_?more)", after, re.I))


_STRING = re.compile(r"'(?:[^'\\\n]|\\.)*'|\"(?:[^\"\\\n]|\\.)*\"|`(?:[^`\\]|\\.)*`")
_CALL = re.compile(r"(?<![\w$.])(?:props\.)?([A-Za-z_$][\w$]*)\s*(?:\?\.)?\(")
_NOT_CALLS = {"if", "for", "while", "switch", "catch", "return", "function", "typeof"}


def _blank_strings(text):
    """The text with each string's inside turned to spaces, so a word in a string is not read as code."""
    return _STRING.sub(lambda m: m.group(0)[0] + " " * (len(m.group(0)) - 2) + m.group(0)[-1], text)


def _direct_calls(body):
    """The names the code in `body` calls at its own level: not inside a function it makes there, such as
    `() => onClose()`, `function out(e) { onClose() }` or `.then(r => onDone(r))`."""
    body = _blank_strings(body)
    stack, inside, fn_next, n = [], [], False, 0     # stack: "f" a function's braces, "e" an arrow with no braces
    while n < len(body):
        c = body[n]
        if body.startswith("=>", n):
            rest = body[n + 2:].lstrip()
            if rest.startswith("{"):
                fn_next = True
            else:
                stack.append("e")
            inside.extend([any(stack)] * 2)
            n += 2
            continue
        if re.match(r"function\b", body[n:n + 9]) and (n == 0 or not re.match(r"[\w$]", body[n - 1])):
            fn_next = True
        if c in "([{":
            stack.append("f" if c == "{" and fn_next else c)
            fn_next = fn_next and c != "{"
        elif c in ")]}":
            while stack and stack[-1] == "e":
                stack.pop()
            if stack:
                stack.pop()
        elif c in ",;":
            while stack and stack[-1] == "e":
                stack.pop()
        inside.append(any(k in ("f", "e") for k in stack))
        n += 1
    return [m.group(1) for m in _CALL.finditer(body)
            if m.group(1) not in _NOT_CALLS and not inside[m.start(1)]]


def _effect_srcs(mark):
    """For an effect mark: the names its body calls at its own level that its list of what it watches names."""
    text = mark.group(0)
    deps = list(re.finditer(r",\s*\[([^\]]*)$", text))
    head = text.find("=>")
    if not deps or head < 0:
        return []
    rest = re.match(r"[^\]]{0,200}", mark.string[mark.end():]).group(0)    # the mark stops at the name it found
    watched = {w.strip().replace("props.", "") for w in (deps[-1].group(1) + rest).split(",")}
    return [name for name in _direct_calls(text[head + 2:deps[-1].start()]) if name in watched]


def _cleared(hazard, lines, at, mark):
    """True when the hazard has a clear and all of it is in the function of line number `at`, or when the
    hazard has a given (or a given_above) and that function was not given what the mark names, or when the hazard asks for a
    loop that reads to the end and the mark sits in one (or serves one page and hands the cursor on), or when the
    mark's own line holds the hazard's line_clear."""
    if hazard.get("reads_to_end"):
        return reads_to_the_end(lines, at) or hands_page_on(lines, at)
    if hazard.get("line_clear") and _found(hazard["line_clear"], lines[at]):
        return True
    near = "\n".join(_own_function(lines, at))
    src = re.escape(mark.groupdict().get("src") or "")
    if hazard.get("given") and not _found(hazard["given"].replace("{src}", src), near):
        return True
    above = "\n".join(lines[max(0, at - 4 * NEAR_LINES):at + 1])
    if hazard.get("direct_call"):
        srcs = _effect_srcs(mark)
        return not any(_found(hazard["given_above"].replace("{src}", re.escape(name)), above) for name in srcs)
    if hazard.get("given_above") and not _found(hazard["given_above"].replace("{src}", src), above):
        return True
    return bool(hazard.get("clear")) and all(_found(c.replace("{src}", src), near) for c in hazard["clear"])


# `const SHOW_X = MOCK_CALLABLES`, `export const isDev = import.meta.env.DEV && FLAG === '1'`: a name made from flags
# alone. A value picked by a flag (`MOCK ? useMock : useLive`) or worked out by a call is not a flag, so it is no gate.
_MADE_FROM = re.compile(r"(?<![\w$.])(?:export\s+)?(?:const|let|var)\s+([A-Za-z_$][\w$]*)[ \t]*(?::[ \t]*[\w$| \t]{1,40})?"
                        r"=(?!=)[ \t]*([\w$.!&|()='\" \t-]{1,400}?)[ \t]*;?[ \t]*(?://[^\n]*)?$(?!\n\s*[?:&|.])", re.M)


def _in_scope(name, path, text, gates):
    """True when this is the file that made the gate name, or the file imports it by that name
    (`import { NAME } from`). Another file's own `const show` is another value."""
    return gates.get(name) == path or bool(re.search(
        rf"\bimport\s+(?:type\s+)?(?:[\w$]+\s*,\s*)?\{{[^}}]{{0,2000}}?(?<![\w$.]){re.escape(name)}(?![\w$])[^}}]{{0,2000}}\}}\s*from\b",
        text))


def _names_rx(names):
    """Any one of these names, whole, with its case."""
    return "(?-i:(?<![\\w$.])(?:" + "|".join(re.escape(n) for n in sorted(names, key=len, reverse=True)) + ")(?![\\w$]))"


def gate_names(files):
    """{name: the file that makes it}, for every name made from gates alone: a mock, demo or fixture name, a dev build's
    own mark, or a name made that way already that the file makes or imports. Read over every file, so a flag made in
    one file and imported in another is a gate there too (#247). `files` gives (path, lines)."""
    texts = [(path, "\n".join(lines)) for path, lines in files if path.endswith(_SCREEN_EXTS)]
    names = {}
    for _ in range(5):                                  # a chain of 5 names is far more than code holds
        known = list(names)
        new = {}
        for path, text in texts:
            for m in _MADE_FROM.finditer(text):
                name, made = m.group(1), m.group(2)
                if name in names or name in new:
                    continue
                # a mock word alone may name mock data (`const rows = MOCK_ROWS`), so it starts a flag only in a test
                # (`&&`, `||`, `!`, `===`); a dev build's own mark, or a flag already found, is a flag by itself
                test = re.search(r"&&|\|\||!|===?", made)
                if re.search(_DEV_BUILD, made) or (test and re.search(_MOCK_NAME, made)) or any(
                        n in made and re.search(_names_rx([n]), made) and _in_scope(n, path, text, names) for n in known):
                    new[name] = path
        if not new:
            break
        names.update(new)
    return names


def _marks(hazard, path, text, gates):
    """The marks of a hazard in this file. A gate hazard in a file that can draw a screen also reads a dev build's
    own mark, and the names made from a gate (gate_names) that this file makes or imports."""
    if not (hazard.get("gate") and path.endswith(_SCREEN_EXTS)):
        return hazard["marks"]
    gates = gates or {}
    mine = [n for n in gates if n in text and _in_scope(n, path, text, gates)]
    dev = re.search(_DEV_BUILD, text)
    if not mine and not dev:
        return hazard["marks"]                      # the same marks, and no slower, in a file with no other gate
    return _gate_marks(_MOCK_NAME + ("|" + _DEV_BUILD if dev else "") + ("|" + _names_rx(mine) if mine else ""))


def first_mark(hazard, path, lines, gates=None):
    """The words of the first mark in this file that no clear covers, or None when the file is left alone.
    A mark may run over lines, and a quote sits on one line and holds no double quote, so the words are
    the longest part of the mark's first line."""
    if not path.endswith(hazard["exts"]):           # find.code_files gives only code that runs in the app
        return None
    text = "\n".join(lines)
    needs_text = _blank_strings(text) if hazard.get("needs_in_code") else text
    if hazard.get("needs") and not re.search(hazard["needs"], needs_text, 0 if hazard.get("needs_in_code") else re.I):
        return None
    at, counted, cleared = 0, 0, set()      # a long line can hold many marks: count on from the last, and clear it once
    for m in re.finditer(_marks(hazard, path, text, gates), text, re.I):
        at += text.count("\n", counted, m.start())
        counted = m.start()
        if at in cleared:
            continue
        if not _cleared(hazard, lines, at, m):
            return max(m.group(0).split("\n")[0].split('"'), key=len).strip("\\ ")
        cleared.add(at)
    return None
