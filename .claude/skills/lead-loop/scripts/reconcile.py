#!/usr/bin/env python3
"""Stage 3 of lead-loop: reconcile. Compares three copies of the same fact for every slice —
the book's own slice ids (from the book's `slices.md`, once write-back has added one), the gap
rows in `<book>/data/gaps.json`, and the Atlas tickets of one feature or module — and reports where
they disagree. It never picks a winner and never writes a file (same rule as other reconcile loops).

Atlas is given as a small JSON file an agent fetched (`list_issues`), never read live by
this script, so a run is fully testable offline.

    python3 reconcile.py --book <book> (--feature <feat.x> | --module <name>) --atlas-issues issues.json \
        [--book-slices <book>/generated/slices.md] [--out drift.json]

Use the shape the tickets were filed in: `--feature` for `sync_atlas.py plan-feature`, the one command
that files slice tickets. `--module` is only for old tickets an app filed by module, under a module
parent, before the `plan` command was removed. Both ask filing's own code which slices and tickets
belong to the run, so
a slice filed under another feature is never reported as missing from this one.

issues.json: the tickets as the tracker's list tool returns them (`list_issues` with field
customFields): `{"key": "TB-901", "title": "...", "status": "Done", "customFields": {"Book id":
"slice.x"}}`, read by atlas_common's `ticket_status_key` and `ticket_book_id`. An issue may also carry `"description"`
(the ticket's own text, Tiptap already turned to plain text) -- when it does, `ticket_text_drift`
below checks it; when it does not, that issue is simply skipped, same "unchecked, not a
difference" rule as everything else this script cannot read.

Prints one JSON report to stdout (and to --out, if given):
    {
      "module": "...",
      "feature": "...",
      "missing_in_atlas":   [ticket slice ids that filing would make from the confirmed rows and
                              no Atlas issue matches -- load candidates; a slice whose rows are
                              all dropped is never listed. Given no book (build_report's own
                              book=None), depth is not known, so every edge ticket counts as
                              open, the same as filing without it],
      "not_filed_yet":      [with --book: ticket slice ids with no Atlas issue that filing holds
                              back on purpose, each with why: "later" (edge, its feature still at
                              depth small) or "too big" (split it in the book first)],
      "needs_own_ticket":   [{"row", "slice", "atlas_key"}: an open row that opened on its slice
                              after its ticket reached Done, so that ticket did not fix it. Needs
                              the ticket's `doneAt` and git history of --book's data/gaps.json.
                              With no `doneAt`, or when git
                              cannot show the row's history, it stays status_drift],
      "rows_with_no_slice": [gap row ids with no slice id: they belong to no slice, so they
                              are listed here and never counted as a slice in `rows`],
      "ticket_no_gap_row":  [Atlas issue keys whose book_id names a slice with no real gap
                              work behind it: either zero gap rows at all, or every row a
                              scan-gaps candidate it rejected itself (never confirmed) --
                              both mean "never load this", for different reasons],
      "status_drift":       [{"slice", "atlas_key", "atlas_status", "gaps_status", "rule"}],
      "rows":               [one row per slice this run could see, for the full report;
                              `gaps_status` is "open", "closed", "rejected" or "no-rows" --
                              see `gaps_status_of`'s own docstring for what each one means
                              and the real mix-up that made "rejected" a status of its own],
      "ticket_text_drift":  [one row per Atlas issue (with `--book`) whose own frozen text has
                              fallen behind the book: a row id it cites that the book now only
                              carries as a retired id, naming the live id; or an option it
                              marks as "the book's answer" that no longer matches the book's
                              CURRENT decision for that rule (#795; for a rule decided under the
                              floor decision, the rule's own text in the book) -- reported, never
                              rewritten; a person fixes the ticket text],
      "blocking_check":     [with --check-report] the current blocking count from write-prd's
                              own check.py, read from a file an agent already made by running
                              it (same rule as Atlas above: never read live by this script),
                              with the last commit to touch each failing page named, so a
                              blocking failure has an owner (#799's interim fix -- a CI gate
                              is the real fix, out of scope here by the user's own choice)
    }

A copy this script could not read (no Atlas issue at all, or no book_slices file given) is
marked "unchecked", never silently treated as "agrees" or as a difference -- a read that
failed is not evidence either way.
"""
import argparse
import importlib.util
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.realpath(__file__))


def _load_common():
    # lead-loop's own common.py shares its filename with scan-gaps' common.py.
    # Loading it by file path, under a name nothing else uses, keeps `import common` (used by
    # scan-gaps' own join.py, called from close_done.py) resolving to scan-gaps' common.py,
    # never to this one.
    spec = importlib.util.spec_from_file_location("lead_loop_common", os.path.join(HERE, "common.py"))
    mod = importlib.util.module_from_spec(spec)
    sys.modules["lead_loop_common"] = mod
    spec.loader.exec_module(mod)
    return mod


common = _load_common()

SLICE_ROW_RE = re.compile(r"^\|\s*(slice\.[a-z0-9-]+)\s*\|.*\|\s*([a-z-]+)\s*\|\s*$")


def book_slice_statuses(path):
    """{slice_id: status} from prd's `slices.md` table, or {} when the file does not exist
    yet -- real for most apps early on: write-back has not added a slices.md row for most
    slices, so an empty map here means 'unchecked', not 'the book says nothing is wrong'."""
    if not path or not os.path.isfile(path):
        return {}
    out = {}
    with open(path, encoding="utf-8") as fh:
        for line in fh:
            m = SLICE_ROW_RE.match(line.rstrip())
            if m:
                out[m.group(1)] = m.group(2)
    return out


def gaps_status_of(rows):
    """One slice's gap rows -> 'open' (at least one still confirmed), 'closed' (every row
    that was ever real gap work is now fixed-closed), 'rejected' (every row scan-gaps itself
    dropped as never a real gap -- a duplicate or a false candidate; this slice was never
    gap work and must never be loaded into Atlas or reported missing from it), or 'no-rows'
    (the gaps list has no row for this slice at all).

    This is a bug a real run of lead-loop found: 11
    slices came back `missing_in_atlas` whose only rows were scan-gaps candidates
    rejected as duplicates (`same as rule-differs:...`), never confirmed gaps -- there was
    never any real work behind them to load into Atlas. 'closed' and 'rejected' must be two
    different answers, not one, or reconcile tells a lead to load work that does not exist.
    """
    if not rows:
        return "no-rows"
    if any(r.get("status") == "confirmed" for r in rows):
        return "open"
    if any(common.levels.is_fixed_drop(r) for r in rows):
        return "closed"
    return "rejected"


# A rule-shaped (or any dotted `.r.`) id a ticket's text might cite -- the same shape
# pm-loop's `answer.py` names `RULE_ID_RE`. Kept as its own copy here, not an import of that
# file: this is a generic id-shape regex, not a product fact, and dev-loop's own
# `check_plan.py` already keeps its own copy of the same idea for the same reason (a shared
# mechanical pattern, not a fact that could drift out of step with itself).
CITED_ID_RE = re.compile(r"\b([a-z0-9-]+(?:\.[a-z0-9-]+)*\.r\.[a-z0-9-]+)\b")

OLD_IDS_RE = re.compile(r"^old_ids:\s*\[([^\]]*)\]", re.M)
LIVE_ID_RE = re.compile(r"^id:\s*([a-z0-9.\-~]+)\s*$", re.M)


def retired_id_map(book):
    """{old_id: live_id} for every id a book page's own `old_ids:` front matter lists -- the
    live id is that SAME page's own `id:` field (the book itself says what is retired and
    onto which page it landed; see dev-loop's `check_plan.py` for the same source, used there
    only as a flat membership set, never a mapping back to a live id -- this is the mapping
    #795 needs and that script does not build).

    An entry written `<old> -> <live>` names its live id, and that id is used. Otherwise,
    when a page holds several rules, "the live id" named here is the page's own action id,
    not necessarily the one rule that replaced the cited rule -- a person still has to open
    the page and find it. Reporting the page is the mechanically checkable part; which rule
    on it is the exact replacement is a judgement call this function does not make."""
    out = {}
    if not book or not os.path.isdir(book):
        return out
    for root, _dirs, files in os.walk(book):
        for name in files:
            if not name.endswith(".md"):
                continue
            path = os.path.join(root, name)
            with open(path, encoding="utf-8", errors="replace") as fh:
                text = fh.read()
            live_m = LIVE_ID_RE.search(text)
            if not live_m:
                continue
            live_id = live_m.group(1)
            for group in OLD_IDS_RE.findall(text):
                for item in group.split(","):
                    old, _, live = (p.strip().strip("`") for p in item.partition("->"))
                    if old:
                        out[old] = live or live_id
    return out


def rule_own_text(book, rule_id):
    """The sentence a rule's own block carries in the book (its **If** ... **shall** ... line,
    bold marks removed, one line), or None when the page has no such text. This is the answer
    a rule decided under the floor decision stands on: the floor decision's `chosen` is one
    general sentence shared by every such rule, so it says nothing about this rule."""
    heading = f"#### {rule_id} "
    for root, _dirs, files in os.walk(book):
        for name in files:
            if not name.endswith(".md"):
                continue
            with open(os.path.join(root, name), encoding="utf-8", errors="replace") as fh:
                lines = fh.read().splitlines()
            for i, line in enumerate(lines):
                if not line.startswith(heading):
                    continue
                body = []
                for follow in lines[i + 1:]:
                    if follow.startswith(("```", "#")):
                        break
                    body.append(follow)
                text = " ".join(" ".join(body).replace("**", "").split())
                return text or None
    return None


def is_floor_decision(decision_id):
    floor = common.fix_group_common._settings.load().get("reference.floor_decision")
    return bool(floor and decision_id and (decision_id == floor or decision_id.endswith("." + floor)))


def _book_answer_option(options):
    """The option a ticket marks as the book's own answer -- `pm_question.py`'s own
    `is_book_answer` flag (the book rules "one fact, one home": never a second way to detect it
    here)."""
    return next((o for o in options if o["is_book_answer"]), None)


def ticket_text_drift_of(text, book):
    """For one ticket's own text: which cited ids are now retired (with the live id), and
    whether its "book's answer" option still matches the book's CURRENT decision (#795)."""
    if not book:
        return None
    cited = sorted(set(CITED_ID_RE.findall(text)))
    if not cited:
        return None
    retired_map = retired_id_map(book)
    retired_cited = [{"cited": cid, "live_id": retired_map[cid]} for cid in cited if cid in retired_map]

    contradicts = []
    for question in common.pm_question.find_pm_questions(text):
        book_option = _book_answer_option(question["options"])
        if not book_option:
            continue
        # a question about one id is checked against that id's decision only
        for cid in ([question["about"]] if question["about"] in cited else cited):
            if cid in retired_map:
                continue  # already reported above; a dead id's decision is not live evidence
            meta = common.fix_group_sync_atlas.book_rule_meta(book, cid)
            dmeta = common.fix_group_sync_atlas.decision_meta(book, meta["decision"]) if meta and meta["decision"] else None
            if not (dmeta and dmeta.get("chosen")):
                continue
            option_text = " ".join(book_option["text"].replace("**", "").split())
            book_now = dmeta["chosen"]
            # Under the floor decision, `chosen` is the same general sentence for every rule.
            # The rule's own text is what its ticket should quote.
            if is_floor_decision(meta["decision"]):
                own = rule_own_text(book, cid)
                if not own or own in option_text or book_now in option_text:
                    continue
                book_now = own
            elif book_now in book_option["text"]:
                continue
            contradicts.append({
                "rule_id": cid, "ticket_says": book_option["text"], "book_now_says": book_now,
            })

    if not retired_cited and not contradicts:
        return None
    return {"retired_ids_cited": retired_cited, "contradicts_live_decision": contradicts}


def blocking_report(check_report_path, book=None):
    """The current blocking count from write-prd's own `check.py`, read from a JSON file an
    agent already made by running it separately -- this script never imports or runs
    `check.py` itself (that module lives in a different skill's folder, and reconcile.py's own
    rule is "never read live", the same rule it already follows for Atlas; see module
    docstring). Expects `{"blocking_count": N, "items": [{"path": "...", ...}, ...]}`.

    Each item's `path` (relative to `book`) gets the last commit that touched that exact file
    named against it, with plain `git log` -- a failure has an owner, not just a number
    (#799's interim fix; the real fix is a CI gate that runs the check on every PR, out of
    scope for this change by the user's own choice)."""
    if not check_report_path or not os.path.isfile(check_report_path):
        return {"checked": False, "blocking_count": 0, "items": []}
    data = common.read_json(check_report_path)
    items = []
    for item in data.get("items", []):
        owner = None
        path = item.get("path")
        full_path = os.path.join(book, path) if book and path else None
        if full_path and os.path.isfile(full_path):
            try:
                res = subprocess.run(
                    ["git", "log", "-1", "--format=%h %an %as", "--", full_path],
                    cwd=book, capture_output=True, text=True, timeout=10,
                )
                owner = res.stdout.strip() or None
            except (OSError, subprocess.SubprocessError):
                owner = None
        items.append({**item, "last_touched_by": owner})
    return {"checked": True, "blocking_count": data.get("blocking_count", len(items)), "items": items}


def slices_in_scope(rows, module, feature):
    """The slice ids a run covers, chosen the way filing chooses them for that shape. Pass every row,
    whatever its status: dev-loop's `placing_rows` picks the rows that place a slice."""
    if feature:
        return common.slices_on_feature(rows, feature)
    if module:
        return common.slices_on_module(rows, module)
    return {r["slice"] for r in rows if r.get("slice")}


def tickets_to_file(rows, module, feature, book):
    """Filing's own answer for this run: slices_for's result for the confirmed rows in scope."""
    mine = slices_in_scope(rows, module, feature)
    grouped = common.levels.ticket_slices([r for r in rows if r.get("slice") in mine], ("confirmed",))
    return common.slices_for.to_result(module or feature, grouped, book)


def holds_edge_rows_from_older_filing(rows, ticket_id, filed):
    """True when an open plain ticket may hold the slice's edge rows: its main rows are closed, its edge
    rows are open, and no edge ticket is on file. Filing used to put them there, so the plain ticket
    reads as a main ticket with a closed row only once an edge ticket exists. Until then, not drift."""
    edge_id = ticket_id + common.levels.EDGE_TICKET
    return edge_id not in filed and bool(common.slice_rows(rows, edge_id, ("confirmed",)))


def build_report(module, gaps_all_rows, atlas_issues, book_slices, book=None, feature=None, history_book=None):
    """`book` gives depth and ticket_text_drift; `history_book` is the book whose data/gaps.json git history
    says when a row opened (needs_own_ticket). The command line passes its --book as both."""
    gaps_by_slice = common.rows_by_slice(gaps_all_rows)
    filing = tickets_to_file(gaps_all_rows, module, feature, book)
    to_file = [s["slice"] for s in filing["slices"]]

    atlas_by_slice = {}
    for issue in atlas_issues:
        bid = common.ticket_book_id(issue)
        sid = common.slice_of_book_id(bid)
        if sid:
            atlas_by_slice.setdefault(sid, []).append(issue)

    # 'closed' work is done (no sync will make a ticket for it), 'rejected' (every row a
    # scan-gaps candidate it dropped itself, never confirmed) and 'no-rows' are not work at all.
    # reconcile keeps them apart (see gaps_status_of's own docstring for the real run this fixes).
    real_work_slices = {sid for sid, rs in gaps_by_slice.items() if gaps_status_of(rs) in ("open", "closed")}
    rejected_slices = {sid for sid, rs in gaps_by_slice.items() if gaps_status_of(rs) == "rejected"}

    # rejected_slices are kept in the universe (so a person can see "this was considered and
    # rejected, not forgotten"), but never counted in missing_in_atlas, ticket_no_gap_row or
    # status_drift below -- see gaps_status_of's own docstring for the real bug this fixes.
    all_slice_ids = real_work_slices | rejected_slices | set(atlas_by_slice) | set(book_slices) | set(to_file)
    if module or feature:
        # A slice's module comes from its gap rows' own book_id (the dotted thing name,
        # e.g. "form-fill.x" -> module "form-fill"), never from a string match on the slice
        # id itself: "slice.form-fill-x" and "slice.form-rename" both start with
        # "slice.form-", but form-fill is its own module. A ticket with zero gap rows (the
        # ticket_no_gap_row case) has nothing to place it by -- it is kept only when the atlas
        # issue list itself was already scoped to this run (the normal case: the caller fetched
        # the tickets under the feature or the module's parent), so it still shows up as a
        # finding rather than silently vanishing.
        mine = slices_in_scope(gaps_all_rows, module, feature)
        edge = common.levels.EDGE_TICKET
        all_slice_ids = {s for s in all_slice_ids
                         if s in mine or s.removesuffix(edge) in mine or not common.slice_rows(gaps_all_rows, s)}

    rows = []
    missing_in_atlas = sorted(t for t in to_file if t not in atlas_by_slice)
    ticket_no_gap_row = []
    status_drift = []
    needs_own_ticket = []
    history = common.RowHistory(history_book) if history_book else None

    for sid in sorted(all_slice_ids):
        gap_rows = common.slice_rows(gaps_all_rows, sid, filed=atlas_by_slice)
        g_status = gaps_status_of(gap_rows)
        issues = atlas_by_slice.get(sid, [])
        book_status = book_slices.get(sid, "unchecked")

        if not issues:
            atlas_status = "unchecked"
            atlas_key = None
        else:
            # one slice should map to exactly one live issue; sync_atlas.py's own sync is what
            # keeps that true -- reconcile only reports when it is not, never merges them.
            issue = issues[0]
            atlas_key = issue.get("key")
            atlas_status = common.ticket_status_key(issue)
            if g_status in ("no-rows", "rejected"):
                ticket_no_gap_row.append(atlas_key)

        rule = None
        if issues and g_status in ("open", "closed"):
            done_at = common.done_time(issues[0]) if atlas_status == "done" and history_book else None
            open_rows = [r for r in gap_rows if r.get("status") == "confirmed"]
            newer = [r for r in open_rows if done_at and history.against_done(r, done_at)[0] == common.NEWER]
            needs_own_ticket.extend({"row": r["id"], "slice": sid, "atlas_key": atlas_key} for r in newer)
            if atlas_status == "done" and g_status == "open" and open_rows != newer:
                rule = "atlas says Done, the gap row is still open"
                status_drift.append({
                    "slice": sid, "atlas_key": atlas_key, "atlas_status": atlas_status,
                    "gaps_status": g_status, "rule": rule,
                })
            elif (atlas_status != "done" and g_status == "closed"
                  and not holds_edge_rows_from_older_filing(gaps_all_rows, sid, atlas_by_slice)):
                rule = "the gap row is closed, Atlas has not reached Done"
                status_drift.append({
                    "slice": sid, "atlas_key": atlas_key, "atlas_status": atlas_status,
                    "gaps_status": g_status, "rule": rule,
                })

        rows.append({
            "slice": sid, "book_status": book_status, "gaps_status": g_status,
            "atlas_key": atlas_key, "atlas_status": atlas_status if issues else "unchecked",
            "drift": rule,
        })

    ticket_text_drift = []
    if book:
        for issue in atlas_issues:
            text = issue.get("description")
            if not text or not isinstance(text, str):  # a long text comes back as {length, sha256, head}: unchecked
                continue
            drift = ticket_text_drift_of(text, book)
            if drift:
                ticket_text_drift.append({"atlas_key": issue.get("key"), **drift})

    rows_with_no_slice = sorted(r["id"] for r in gaps_all_rows if not r.get("slice")
                                and (not module or common.module_of(r.get("book_id", "")) == module)
                                and (not feature or common.fix_group_common.feature_page(r.get("feature")) == feature))
    return {
        "module": module,
        "feature": feature,
        "rows_with_no_slice": rows_with_no_slice,
        "missing_in_atlas": missing_in_atlas,
        "not_filed_yet": [{"slice": t, "why": "later"} for t in filing["later"] if t not in atlas_by_slice]
                         + [{"slice": t["slice"], "why": "too big"} for t in filing["too_big"] if t["slice"] not in atlas_by_slice],
        "needs_own_ticket": needs_own_ticket,
        "ticket_no_gap_row": ticket_no_gap_row,
        "status_drift": status_drift,
        "rows": rows,
        "ticket_text_drift": ticket_text_drift,
    }


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    shape = ap.add_mutually_exclusive_group()
    shape.add_argument("--module", help="old tickets filed by module, before `sync_atlas.py plan` was removed")
    shape.add_argument("--feature", help="tickets filed by `sync_atlas.py plan-feature`")
    ap.add_argument("--atlas-issues", required=True)
    ap.add_argument("--book-slices")
    ap.add_argument("--book", required=True,
                    help="the book folder (`folders.book`): its data/gaps.json holds the gap rows, and it enables "
                         "ticket_text_drift (#795): an issue's description is checked for cited ids now only in "
                         "old_ids, and for a 'book's answer' option that no longer matches the live decision")
    ap.add_argument("--check-report", help="a JSON file an agent made by running write-prd's "
                     "check.py separately -- enables blocking_check in the report (#799's "
                     "interim fix), naming the last commit to touch each failing page")
    ap.add_argument("--out")
    args = ap.parse_args()

    gaps_all = common.all_gaps_rows(args.book)
    atlas_issues = common.read_json(args.atlas_issues)
    book_slices = book_slice_statuses(args.book_slices)

    report = build_report(args.module, gaps_all, atlas_issues, book_slices, book=args.book, feature=args.feature,
                          history_book=args.book)
    if args.check_report:
        report["blocking_check"] = blocking_report(args.check_report, book=args.book)
    text = json.dumps(report, indent=2)
    print(text)
    if args.out:
        with open(args.out, "w", encoding="utf-8") as fh:
            fh.write(text + "\n")


if __name__ == "__main__":
    main()
