"""The book's proofs page, <book>/proofs.md: the one test store (LINE.md). The one home for reading its rows
and for changing cells of a row. Every skill imports these two functions; none reads the page itself.

The columns are PROOFS_COLS (parse.py). A `\\|` inside a cell is a pipe (md.split_row and md.join_row).
"""
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, HERE)
import md  # noqa: E402
from parse import PROOFS_COLS  # noqa: E402


PAGE = "proofs.md"
TEMPLATE = os.path.join(os.path.dirname(HERE), "templates", PAGE)


def make_empty_page(book):
    """Make <book>/proofs.md from the template when the book has none: no comment, no example row. build.py calls
    it, so a new book and an old book with no page both get one, and the contents page lists it (K36). True when
    it made the page."""
    page = os.path.join(book, PAGE)
    if os.path.isfile(page):
        return False
    with open(TEMPLATE, encoding="utf-8") as fh:
        t = fh.read()
    t = re.sub(r"<!-- TEMPLATE.*?-->\n", "", t, flags=re.S)
    t = re.sub(r"<!-- EXAMPLE ROWS.*?-->\n(?:\|.*\n)+", "", t)
    t = re.sub(r"(\| screen \| state \| rows \|\n\|---\|---\|---\|\n)(?:\|.*\n)+", r"\1", t)
    with open(page, "w", encoding="utf-8") as fh:
        fh.write(t)
    return True


def read_rows(path):
    """{proof id: row} from the page's table in the columns of PROOFS_COLS. {} with no page."""
    if not os.path.isfile(path):
        return {}
    out = {}
    with open(path, encoding="utf-8") as fh:
        text = fh.read()
    for tb in md.tables(text):
        if tb["header"] == PROOFS_COLS:
            for r in tb["rows"]:
                if r["id"].strip():
                    out[r["id"].strip()] = r
    return out


def set_cells(path, cells_by_pid):
    """Rewrite cells of the named rows: {proof id: {column: value}}. Returns how many rows changed."""
    with open(path, encoding="utf-8") as fh:
        lines = fh.read().split("\n")
    n = 0
    for i, ln in enumerate(lines):
        if not ln.startswith("|"):
            continue
        cells = md.split_row(ln)
        if len(cells) != len(PROOFS_COLS) or cells[0] not in cells_by_pid:
            continue
        new = list(cells)
        for col, value in cells_by_pid[cells[0]].items():
            new[PROOFS_COLS.index(col)] = value
        if new != cells:
            lines[i] = md.join_row(new)
            n += 1
    with open(path, "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines))
    return n
