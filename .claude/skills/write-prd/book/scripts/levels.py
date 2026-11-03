"""The level of a question or a rule, its home feature, and which levels that feature has open.

A question's or a rule's level says how close it is to what a person does first:
- main: the happy path and what the person sees, plus anything law or privacy.
- edge: everything else (who may, limits, links on delete, a run that stops part way, two at once).

A feature's depth in its front matter says which levels are open for its questions:
small opens main only; medium, full or unknown open main and edge. So nothing is hidden in a
book that never set a depth below full.

check.py (K79, D1) and pm-loop's next_questions.py read these three rules from here, never a copy.
"""
import glob
import os

import md
from ids import action_of, thing_of

LEVELS = ("main", "edge")
MAIN_ONLY_DEPTHS = ("small",)


def question_level(q):
    """main or edge. A question with no level (a book from before levels) counts as main, so it is asked."""
    v = (q.get("level") or "").strip()
    return v if v in LEVELS else "main"


def feature_pages(B):
    """Feature page id (feat.<page>) -> its page dict, for live feature pages."""
    return {p.get("id"): p for p in B["pages"].values() if p.get("kind") == "feature" and p.get("id")}


def feature_of_block(B, bid, pages=None):
    """The feature page id a blocked row belongs to, or None.
    A feat.* id names its page; an action part goes through the action's home feature (K78);
    a thing part goes through the first action of that thing that names one."""
    pages = pages if pages is not None else feature_pages(B)
    if bid.startswith("feat."):
        page = ".".join(bid.split(".")[:2])
        return page if page in pages else None
    act = action_of(bid)
    acts = [act] if act else sorted(a for a in B["actions"] if thing_of(a) == thing_of(bid))
    for a in acts:
        home = (B["actions"].get(a) or {}).get("feature", "")
        page = ".".join(home.split(".")[:2]) if home else ""
        if page in pages:
            return page
    return None


def question_feature(B, q, pages=None):
    """The home feature page id of a question: the first blocked row that names one, else None."""
    pages = pages if pages is not None else feature_pages(B)
    for bid in md.as_list(q.get("blocks")):
        page = feature_of_block(B, bid, pages)
        if page:
            return page
    return None


def open_levels(B, feature, pages=None):
    """The levels open for a feature page id. No feature, or a depth other than small, opens both."""
    pages = pages if pages is not None else feature_pages(B)
    depth = ((pages.get(feature) or {}).get("depth") or "").strip()
    return ("main",) if depth in MAIN_ONLY_DEPTHS else LEVELS


def is_open(B, q, pages=None):
    """True when the question's level is open for its home feature."""
    pages = pages if pages is not None else feature_pages(B)
    return question_level(q) in open_levels(B, question_feature(B, q, pages), pages)


# ---- gap rows and tickets (scan-gaps' gaps.json): a slice's main rows build while its edge rows wait

EDGE_GAP_KINDS = ("ripple-differs", "part-way-differs")
MAIN_SEVERITIES = ("law", "privacy")
EDGE_TICKET = "-edge"   # a plain slice id, so every id reader and folder name takes it


def gap_level(row):
    """main or edge for one gap row: law or privacy is main; else its own `level` when it has one
    (scan-gaps copies it from the row's rule); else a ripple, part-way or case row is edge; else main.
    The `part-way` severity alone says nothing: scan-gaps gives it to any rule of a thing people run
    through over time."""
    if row.get("severity") in MAIN_SEVERITIES:
        return "main"
    v = (row.get("level") or "").strip()
    if v in LEVELS:
        return v
    bid = row.get("book_id", "")
    if row.get("kind") in EDGE_GAP_KINDS or ".k." in bid or "~" in bid:
        return "edge"
    return "main"


def ticket_slices(rows):
    """{ticket slice id: rows}. A slice with rows of both levels becomes two tickets: the slice id for
    its main rows, and '<slice id>-edge' for its edge rows. A slice with one level keeps its id."""
    by_slice = {}
    for r in rows:
        by_slice.setdefault(r.get("slice"), []).append(r)
    out = {}
    for sid, mine in by_slice.items():
        main = [r for r in mine if gap_level(r) == "main"]
        edge = [r for r in mine if gap_level(r) == "edge"]
        if main and edge:
            out[sid], out[sid + EDGE_TICKET] = main, edge
        else:
            out[sid] = mine
    return out


def slice_rows(rows, slice_id):
    """The gap rows one ticket's slice id holds (see ticket_slices)."""
    if any(r.get("slice") == slice_id for r in rows):
        return ticket_slices([r for r in rows if r.get("slice") == slice_id]).get(slice_id, [])
    base = slice_id[: -len(EDGE_TICKET)] if slice_id.endswith(EDGE_TICKET) else slice_id
    return ticket_slices([r for r in rows if r.get("slice") == base]).get(slice_id, [])


def ticket_level(slice_id, rows):
    """The level a ticket holds: edge when every row it holds is edge."""
    return "edge" if rows and all(gap_level(r) == "edge" for r in rows) else "main"


def feature_depths(book):
    """Feature page id -> its depth, read from each feature page's front matter only (no whole-book
    parse, so the ticket scripts stay fast)."""
    out = {}
    for path in glob.glob(os.path.join(book, "**", "feature-*.md"), recursive=True):
        with open(path) as f:
            fm = md.front_matter(f.read())
        if fm.get("kind") == "feature" and fm.get("id") and fm.get("status") != "removed":
            out[fm["id"]] = (fm.get("depth") or "").strip()
    return out


def edge_open(row, depths):
    """True when the feature a gap row names (its `feature`, a scope row id) has edge open.
    A row with no feature, or a feature the book does not have, counts as open."""
    page = ".".join((row.get("feature") or "").split(".")[:2])
    return depths.get(page, "") not in MAIN_ONLY_DEPTHS


def features_ready_for_edge(depths, gap_rows, open_main_by_feature):
    """Feature page ids at depth small whose main part is done: at least one main gap row was fixed,
    none is still confirmed, and no main question is open. /next-step then asks to open edge."""
    rows_of = {}
    for r in gap_rows:
        page = ".".join((r.get("feature") or "").split(".")[:2])
        if page and gap_level(r) == "main":
            rows_of.setdefault(page, []).append(r)
    ready = []
    for page, depth in sorted(depths.items()):
        mine = rows_of.get(page, [])
        if (depth in MAIN_ONLY_DEPTHS and any(r.get("status") == "fixed" for r in mine)
                and not any(r.get("status") == "confirmed" for r in mine) and not open_main_by_feature.get(page)):
            ready.append(page)
    return ready
