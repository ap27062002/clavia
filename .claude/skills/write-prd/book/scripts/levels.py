"""The level of a question or a rule, its home feature, and which levels that feature has open.

A question's or a rule's level says how close it is to what a person does first:
- main: the happy path and what the person sees, plus anything law or privacy.
- edge: everything else (who may, limits, links on delete, a run that stops part way, two at once).

A feature's depth in its front matter says which levels are open for its questions:
small opens main only; medium, full or unknown open main and edge. So nothing is hidden in a
book that never set a depth below full.

check.py (K79, D1) and pm-loop's next_questions.py read these three rules from here, never a copy.

The last part holds the two rules a ticket must meet before a developer gets it: it reaches at most
TICKET_RULES_CAP book rules, and no open one-way question blocks them. slices_for.py, sync_atlas.py,
pick.py, check.py (R39) and doctor-prd's make_health.py all read them from here.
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


def rule_of_block(B, bid):
    """The rule id a row stands for: the id itself for a rule, the rule a ripple or part-way row names, else None."""
    if bid in B["rules"]:
        return bid
    row = B.get("ripple", {}).get(bid) or B.get("partway", {}).get(bid) or {}
    rule = (row.get("rule") or "").strip()
    return rule if rule in B["rules"] else None


def own_feature(B, bid):
    """The scope row (feat.<page>.scope.<row>) a rule names in its own `feature:` key, for the rule or a ripple
    or part-way row that names it; "" when it names none. The one reading of the key: feature_of_block here,
    and scan-gaps' home_feature and find.py, all call it."""
    rule = rule_of_block(B, bid)
    return (B["rules"][rule].get("feature") or "").strip() if rule else ""


def feature_of_block(B, bid, pages=None):
    """The feature page id a blocked row belongs to, or None.
    A feat.* id names its page. A rule that names its own `feature:` belongs there: a feature may add a rule
    on an action page homed in another feature, and the rule is that feature's work. A ripple or part-way
    row goes with the rule it names. Any other action part goes through the action's home feature (K78);
    a thing part goes through the first action of that thing that names one."""
    pages = pages if pages is not None else feature_pages(B)
    if bid.startswith("feat."):
        page = ".".join(bid.split(".")[:2])
        return page if page in pages else None
    own = own_feature(B, bid)
    if own and ".".join(own.split(".")[:2]) in pages:
        return ".".join(own.split(".")[:2])
    act = action_of(bid)
    acts = [act] if act else sorted(a for a in B["actions"] if thing_of(a) == thing_of(bid))
    for a in acts:
        home = (B["actions"].get(a) or {}).get("feature", "")
        page = ".".join(home.split(".")[:2]) if home else ""
        if page in pages:
            return page
    return None


def question_features(B, q, pages=None):
    """Every feature page id a question's blocked rows belong to, in the order they are named."""
    pages = pages if pages is not None else feature_pages(B)
    out = []
    for bid in md.as_list(q.get("blocks")):
        page = feature_of_block(B, bid, pages)
        if page and page not in out:
            out.append(page)
    return out


def question_feature(B, q, pages=None):
    """The home feature page id of a question: the first blocked row that names one, else None."""
    return next(iter(question_features(B, q, pages)), None)


def open_levels(B, feature, pages=None):
    """The levels open for a feature page id. No feature, or a depth other than small, opens both."""
    pages = pages if pages is not None else feature_pages(B)
    depth = ((pages.get(feature) or {}).get("depth") or "").strip()
    return ("main",) if depth in MAIN_ONLY_DEPTHS else LEVELS


def is_open(B, q, pages=None):
    """True when the question's level is open for a feature its blocked rows belong to. A question that blocks
    rows of two features is open when either feature has its level open, so a full feature never waits
    behind a small one."""
    pages = pages if pages is not None else feature_pages(B)
    return any(question_level(q) in open_levels(B, f, pages) for f in question_features(B, q, pages) or [None])


def waiting_door(B, q, pages=None):
    """True when the question is a one-way door nobody has answered, at a level open for its feature.
    A rule it blocks cannot be built until a person answers it."""
    return q.get("door") == "one-way" and q.get("status") != "answered" and is_open(B, q, pages)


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


def is_fixed_drop(row):
    """True for a dropped row that was real gap work and is now closed, by close_done.py
    (`fixed: <ticket> (<date>)`) or by write-back (`fixed: <proof id> (<chg id>)`). False for a row
    scan-gaps dropped as never a real gap (`same as <other row>` and the like)."""
    return row.get("status") == "dropped" and (row.get("reason") or "").startswith("fixed:")


def is_real_gap(row):
    """True for a row that is gap work or was: still confirmed, or closed as fixed."""
    return row.get("status") == "confirmed" or is_fixed_drop(row)


def ticket_slices(rows, statuses=None):
    """{ticket slice id: rows}. A slice whose real rows hold both levels becomes two tickets: the slice
    id for its main rows, and '<slice id>-edge' for its edge rows. Any other slice keeps its id.
    Pass every row of a slice, whatever its status, so a row closing never moves another row to a
    different ticket. `statuses` then keeps only those rows, and leaves out a ticket with none."""
    by_slice = {}
    for r in rows:
        by_slice.setdefault(r.get("slice"), []).append(r)
    out = {}
    for sid, mine in by_slice.items():
        if {gap_level(r) for r in mine if is_real_gap(r)} == set(LEVELS):
            out[sid] = [r for r in mine if gap_level(r) == "main"]
            out[sid + EDGE_TICKET] = [r for r in mine if gap_level(r) == "edge"]
        else:
            out[sid] = mine
    if statuses is None:
        return out
    kept = {t: [r for r in mine if r.get("status") in statuses] for t, mine in out.items()}
    return {t: mine for t, mine in kept.items() if mine}


def slice_rows(rows, slice_id, statuses=None, filed=()):
    """The gap rows one ticket's slice id holds (see ticket_slices, and pass every row, as there).
    '<slice id>-edge' always holds that slice's edge rows, so a ticket already filed keeps them.
    `filed` is the slice ids of the tickets the caller read. Once it names a slice's edge ticket, the
    plain ticket holds main rows only, so no row is on both. A script that reads no tickets leaves it
    out, and gets filing's answer for a slice with no edge ticket."""
    if not any(r.get("slice") == slice_id for r in rows) and slice_id.endswith(EDGE_TICKET):
        base = slice_id[: -len(EDGE_TICKET)]
        held = [r for r in rows if r.get("slice") == base and gap_level(r) == "edge"]
    elif slice_id + EDGE_TICKET in filed:
        held = [r for r in rows if r.get("slice") == slice_id and gap_level(r) == "main"]
    else:
        held = ticket_slices([r for r in rows if r.get("slice") == slice_id]).get(slice_id, [])
    return [r for r in held if statuses is None or r.get("status") in statuses]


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


def features_main_decided(depths, open_main_by_feature):
    """Feature page ids whose main flow is decided: no main question is open. The book of such a
    feature is ready for its proof rows (write-proofs feature mode), before any code."""
    return [page for page in sorted(depths) if not open_main_by_feature.get(page)]


def features_ready_for_edge(depths, open_main_by_feature):
    """Feature page ids at depth small whose main flow is decided (features_main_decided). Edge opens
    once the main questions are answered, not once the main gaps are fixed (agreed 2026-11-03), so edge
    proof rows can be written before any code. /next-step then asks to open edge."""
    return [page for page in features_main_decided(depths, open_main_by_feature) if depths[page] in MAIN_ONLY_DEPTHS]


# ---- what one ticket reaches: its book rules, and the questions that hold them

# First guess: the p95 of the first real app's tickets. Change it from what one Headless plan finishes.
TICKET_RULES_CAP = 10


def is_edge_rule(rule):
    """True when the rule names level edge. A rule with no level counts as main."""
    return (rule.get("level") or "").strip() == "edge"


def action_main_rules(B, aid):
    """The main rules of one action, sorted. scan-gaps folds these into the action's missing-action row;
    each edge rule gets a row of its own."""
    return sorted(rid for rid, d in B["rules"].items() if action_of(rid) == aid and not is_edge_rule(d))


def too_big_actions(B):
    """{action id: main rules} for each live action with more main rules than one ticket may reach.
    check.py R39 lists them; doctor-prd puts them in health.json, and /next-step's split step splits
    each into one action per trigger."""
    counts = {a: len(action_main_rules(B, a)) for a, x in B["actions"].items() if x.get("status") != "removed"}
    return {a: n for a, n in sorted(counts.items()) if n > TICKET_RULES_CAP}


def slice_rules(B, rows):
    """The sorted book ids a ticket's gap rows reach. A missing-action row on an action reaches that
    action's main rules; with no such rules, or any other row, it reaches its own book id."""
    reached = set()
    for r in rows:
        bid = r.get("book_id", "")
        folded = action_main_rules(B, bid) if r.get("kind") == "missing-action" and bid in B["actions"] else []
        reached.update(folded or ([bid] if bid else []))
    return sorted(reached)


def _same_or_inside(a, b):
    """True when a and b are the same id, or one is a part of the other (task.remind holds task.remind.r.x)."""
    return a == b or a.startswith(b + ".") or b.startswith(a + ".")


def slice_waits_on(B, rows):
    """The sorted ids of the waiting questions (waiting_door) that block a rule the ticket reaches."""
    reached = slice_rules(B, rows)
    pages = feature_pages(B)
    return sorted(qid for qid, q in B["questions"].items()
                  if waiting_door(B, q, pages)
                  and any(_same_or_inside(r, b) for b in md.as_list(q.get("blocks")) for r in reached))
