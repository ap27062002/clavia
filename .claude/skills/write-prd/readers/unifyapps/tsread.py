"""Small helpers to read TypeScript and TSX without a parser.

They work on formatted code (one member per line), which is what almost every
repo has. Ported from the screens-to-tickets read-code.mjs helpers.
"""
import re

ID = r"[A-Za-z_$][\w$]*"


def mask(src):
    """The same text, same length, with comments and the text inside strings
    and template literals turned into spaces. Quotes and ${ } code stay, so
    every brace left in the result is a real code brace."""
    out = list(src)
    n = len(src)

    def blank(a, b):
        for k in range(a, min(b, n)):
            if out[k] != "\n":
                out[k] = " "

    stack = []  # open template literals, as the brace depth inside their ${ }
    prev = ""
    i = 0

    def template(k):
        start = k
        while k < n and src[k] != "`":
            if src[k] == "\\":
                k += 2
                continue
            if src[k] == "$" and k + 1 < n and src[k + 1] == "{":
                blank(start, k)
                stack.append(0)
                return k + 2
            k += 1
        blank(start, k)
        return k + 1

    while i < n:
        c = src[i]
        nx = src[i + 1] if i + 1 < n else ""
        if stack and c == "}" and stack[-1] == 0:
            stack.pop()
            i = template(i + 1)
            continue
        if stack and c == "{":
            stack[-1] += 1
        if stack and c == "}":
            stack[-1] -= 1
        if c == "/" and nx == "/":
            e = src.find("\n", i)
            end = n if e < 0 else e
            blank(i, end)
            i = end
            continue
        if c == "/" and nx == "*":
            e = src.find("*/", i + 2)
            end = n if e < 0 else e + 2
            blank(i, end)
            i = end
            continue
        if c in "'\"":
            k = i + 1
            while k < n and src[k] != c and src[k] != "\n":
                k += 2 if src[k] == "\\" else 1
            blank(i + 1, k)
            i = k + 1
            prev = c
            continue
        if c == "`":
            i = template(i + 1)
            prev = "`"
            continue
        # `/>` and `</` close JSX tags; they never start a regex
        if c == "/" and nx != ">" and prev != "<" and (prev == "" or prev in "(,=:[!&|?{};+-*%>~^"):
            k = i + 1
            in_class = False
            while k < n and src[k] != "\n":
                if src[k] == "\\":
                    k += 2
                    continue
                if src[k] == "[":
                    in_class = True
                elif src[k] == "]":
                    in_class = False
                elif src[k] == "/" and not in_class:
                    break
                k += 1
            if k < n and src[k] == "/":
                blank(i + 1, k)
                i = k + 1
                prev = "/"
                continue
        if not c.isspace():
            prev = c
        i += 1
    return "".join(out)


PAIRS = {"{": "}", "(": ")", "[": "]"}
BACK = {"}": "{", ")": "(", "]": "["}


def close_of(masked, open_at):
    """Index of the bracket that closes the one at open_at, or -1."""
    if open_at < 0 or open_at >= len(masked) or masked[open_at] not in PAIRS:
        return -1
    want = [PAIRS[masked[open_at]]]
    for k in range(open_at + 1, len(masked)):
        c = masked[k]
        if c in PAIRS:
            want.append(PAIRS[c])
        elif c in BACK:
            if c == want[-1]:
                want.pop()
                if not want:
                    return k
            else:
                return -1
    return -1


def open_of(masked, close_at):
    """Index of the bracket that opens the one at close_at, or -1."""
    want = [BACK[masked[close_at]]]
    for k in range(close_at - 1, -1, -1):
        c = masked[k]
        if c in BACK:
            want.append(BACK[c])
        elif c in PAIRS:
            if c == want[-1]:
                want.pop()
                if not want:
                    return k
            else:
                return -1
    return -1


def expr_end(masked, start, limit=None):
    """End of the expression that starts at start: the first , ; or closing
    bracket at depth 0, or a new statement on a later line."""
    limit = len(masked) if limit is None else limit
    # An expression may start on the next line: `key: () =>\n  run(...)`.
    while start < limit and masked[start] in " \t\r\n":
        start += 1
    d = 0
    k = start
    while k < limit:
        c = masked[k]
        if c in PAIRS:
            d += 1
        elif c in BACK:
            if d == 0:
                return k
            d -= 1
        elif d == 0 and c in ",;":
            return k
        elif d == 0 and c == "\n":
            rest = masked[k + 1:k + 200].lstrip()
            if rest and not re.match(r"[.?:|&+\-*/,=>)\]}]|as\b|\?\?", rest):
                prev_line = masked[start:k].rstrip()
                if not prev_line.endswith(("=>", "=", "(", ",", "?", ":", "&&", "||", "+")):
                    return k
        k += 1
    return limit


class Lines:
    """Line numbers and line text for one file."""

    def __init__(self, src):
        self.src = src
        self.starts = [0]
        for m in re.finditer("\n", src):
            self.starts.append(m.end())

    def line_of(self, offset):
        lo, hi = 0, len(self.starts) - 1
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if self.starts[mid] <= offset:
                lo = mid
            else:
                hi = mid - 1
        return lo + 1

    def text(self, line):
        a = self.starts[line - 1]
        b = self.starts[line] - 1 if line < len(self.starts) else len(self.src)
        return self.src[a:b]


def depths(masked):
    """Brace depth and paren depth at the start of every line."""
    out = []
    d = p = 0
    for line in masked.split("\n"):
        out.append((d, p))
        for c in line:
            if c == "{":
                d += 1
            elif c == "}":
                d -= 1
            elif c in "([":
                p += 1
            elif c in ")]":
                p -= 1
    return out


TOP = re.compile(
    r"^(?:export\s+)?(?:default\s+)?(?:declare\s+)?(?:async\s+)?"
    r"(?:function\s*\*?\s*(" + ID + r")|(?:const|let|var)\s+(" + ID + r")|(?:class|interface|type|enum)\s+(" + ID + r"))"
)


def top_levels(masked):
    """Top-level declarations: [(name, start, end)], each up to the next one."""
    tops = []
    off = 0
    for (d, p), line in zip(depths(masked), masked.split("\n")):
        if d == 0 and p == 0:
            m = TOP.match(line)
            if m:
                tops.append([m.group(1) or m.group(2) or m.group(3), off])
        off += len(line) + 1
    out = []
    for i, (name, start) in enumerate(tops):
        end = tops[i + 1][1] if i + 1 < len(tops) else len(masked)
        out.append((name, start, end))
    return out


def string_at(src, i):
    """The text of the string literal whose quote is at i, ${ } kept."""
    q = src[i]
    k = i + 1
    buf = []
    while k < len(src) and src[k] != q:
        if src[k] == "\\" and k + 1 < len(src):
            buf.append(src[k + 1])
            k += 2
            continue
        if q != "`" and src[k] == "\n":
            break
        buf.append(src[k])
        k += 1
    return "".join(buf)


def kebab(text):
    text = re.sub(r"\$\{[^}]*\}", " ", text or "")
    text = re.sub(r"([a-z0-9])([A-Z])", r"\1-\2", text)
    text = re.sub(r"([A-Z]+)([A-Z][a-z])", r"\1-\2", text)
    text = re.sub(r"[^A-Za-z0-9]+", "-", text).strip("-").lower()
    return re.sub(r"-+", "-", text)


def quote_of(line_text, needle=None, size=70):
    """A short exact quote from one line, with no double quote in it (the
    book's source format closes the quote at the first one). Taken around
    needle when needle is on the line."""
    parts = [p for p in line_text.split('"') if p.strip()]
    if not parts:
        return ""
    pick = None
    if needle:
        pick = next((p for p in parts if needle in p), None)
    if pick is None:
        pick = max(parts, key=lambda p: len(p.strip()))
    t = pick
    if needle and needle in t and len(t) > size:
        at = t.index(needle)
        a = max(0, at - 20)
        t = t[a:max(at + len(needle), a + size)]
    elif len(t) > size:
        t = t.strip()[:size]
    t = t.strip()
    # A quote ending in a lone backslash would read as an escape somewhere.
    while t.endswith("\\"):
        t = t[:-1].rstrip()
    return t


def slug(text, reserved=(), fallback="x"):
    """An id word: lower case, dashes, starts with a letter."""
    s = kebab(text)
    if not s:
        s = fallback
    if not s[0].isalpha():
        s = fallback + "-" + s if fallback else "n" + s
    if s.split("-")[0] in reserved:
        s = fallback + "-" + s
    return s
