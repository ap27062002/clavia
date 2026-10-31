#!/usr/bin/env python3
"""The one script that moves facts between the book and Atlas (agreed design: PMs and
devs work from the book).

It never calls Atlas itself — it has no network access and no session cookie. Instead it is a
pure function from Atlas reads (given to it as small JSON files an agent fetched) to the exact
MCP tool calls an agent must then make, and in the other direction, from an Atlas comment to a
book decision file. This keeps "one script, one direction of truth per field" true even though
the script cannot hold the Atlas session itself: no agent is allowed to improvise a call this
script did not print.

Book -> Atlas (`plan`):
    python3 sync_atlas.py plan --work <work> --module task-list \
        --project-id <atlas project id> --existing existing.json --live-fields live-fields.json
  Reads the module's slices (slices_for.py's shape) and prints the create_issues /
  update_issues calls needed, in batches (10 creates or 50 updates per call), by name: one parent issue, one sub-issue per slice (Product category for a
  slice that needs a PM, UI/BE/UI+BE otherwise, guessed from `side` hints in cases.md if given,
  else left for the caller to set once tasks.md exists), and one sub-issue per open one-way
  question the slices raise. A slice needing a PM always gets one explicit PM question per door
  gap row in its own description, each with lettered options and the book's answer marked first (`pm_question_for`,
  read back by `skills/pm-loop/scripts/pm_question.py`) -- never a gap list with no question for
  the PM to answer. `--existing` is the project's tickets as the tracker's list tool returns
  them (`list_issues` with fields description, customFields and project). A ticket is matched
  by its Book id field, so a second run updates instead of duplicating (idempotent).
  `--live-fields` is the team's custom-fields read (every page). `plan` refuses, and prints no
  call, while a field or option name in product-book.json is not live there
  (`common.settings_not_live`): those names were copied once from a board people keep changing.

Atlas -> book (`decision`):
    python3 sync_atlas.py decision --book <book> --slice <slice-id> --question q.<id> \
        --pm "<pm name>" --answer-file answer.md [--date 2026-10-19]
  Turns a PM's answer comment into `<book>/decisions/dec.<date>.<slug>.md` (shape: see
  skills/make-decisions/templates/) with `decided_by: <pm name>`, and prints the row to append
  to `<work>/decisions-taken.md`.

Idempotent: `plan` never creates a ticket for a book_id already in `--existing`. An update
names only the fields that differ from the ticket as read, and an unchanged ticket gets no
update at all. `decision` refuses to overwrite a decision file that already exists unless
--force is given.

Every sub-issue `plan` prints -- create or update -- is a team-ready ticket on its own, never a
thin stub someone has to rewrite by hand before a Dev/Designer/PM can start from it (the cost
of an older loader: about 110 content tickets rewritten by hand
because an older loader made sub-issues with no project, an id-first title and a gap-list-only
body, every one of them in Dev Todo even when the fix changes a screen). `check_slice_shape`
below is the one place that rule is enforced, so a future change to this file cannot bring that
shape back without a planted test noticing.

`plan --update` also moves an existing ticket's status, but only while its own status is still
one `plan` sets on its own (Dev Todo, Design Todo or Awaiting Customer). A ticket a person moved
on is never moved back.
"""
import argparse
import json
import os
import re
import sys
import textwrap

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, HERE)
import common  # noqa: E402


class ShapeError(Exception):
    """A call this script was about to print does not match the team-ready shape. Raised, not
    silently fixed, so the caller sees exactly which rule would have been broken."""


REQUIRED_BODY_SECTIONS = [
    "What is wrong today",
    "What it should do",
    "How to check it",
    "Screen",
    "Who starts",
    "Book",
]


def read_json(p):
    with open(p, encoding="utf-8") as fh:
        return json.load(fh)


def check_slice_shape(*, book_id, title, body, has_project, status, needs_pm, is_screen_change):
    """Refuses (raises `ShapeError`) a slice sub-issue call that would repeat an old miss that
    had to be fixed by hand: no project, an id-first title, a body
    with nothing but a gap list, or a screen-changing slice left in Dev Todo. Called on every
    create and update `plan_calls` builds for a slice -- there is no second
    code path that can print a slice call this check did not see."""
    errors = []
    if not has_project:
        errors.append("no projectId set on this sub-issue (Atlas sub-issues do not take the "
                       "parent's project on their own)")
    if title.lstrip().startswith("["):
        errors.append(f"title {title!r} puts the book id first; plain words must come first, "
                       f"the id last: \"... [{book_id}]\"")
    if f"[{book_id}]" not in title:
        errors.append(f"title {title!r} does not carry its book id as [{book_id}]")
    missing = [h for h in REQUIRED_BODY_SECTIONS if h not in body]
    if missing:
        errors.append(f"body is missing {missing} -- a gap list alone is not a ticket a "
                       "Dev/Designer/PM can start from")
    # `status=None` means this call does not set or claim a status at all (an existing ticket
    # a person already moved past Dev Todo/Design Todo/Awaiting Customer, left untouched on
    # purpose) -- the status rules below only apply to a call that is actually setting one.
    if status is not None:
        if needs_pm and status != "awaiting-pm":
            errors.append(f"needs a PM answer but status is {status!r}, not awaiting-pm")
        if not needs_pm and is_screen_change and status == "dev-todo":
            errors.append("changes a screen but was sent to Dev Todo instead of Design Todo")
    if errors:
        raise ShapeError(f"{book_id}: " + "; ".join(errors))


def parent_description(module, slices):
    needs_pm = [s for s in slices if s["needs_pm"]]
    ready = [s for s in slices if not s["needs_pm"]]
    gap_count = sum(len(s["gaps"]) for s in slices)
    lines = [
        f"**{len(slices)} slices, {gap_count} confirmed gaps.** "
        f"{len(ready)} ready for dev, {len(needs_pm)} need a PM yes first.",
        "",
        "**Slices waiting on the PM:**" if needs_pm else "**No slice is waiting on the PM.**",
    ]
    for s in needs_pm:
        lines.append(f"- [{s['slice']}] — {s['severity']}, {len(s['gaps'])} gap(s)")
    lines.append("")
    lines.append("**Slices ready for dev:**" if ready else "**No slice is ready for dev yet.**")
    for s in ready:
        lines.append(f"- [{s['slice']}] — {len(s['gaps'])} gap(s)")
    lines.append("")
    lines.append(f"Source: `{common.work_folder_name()}/gaps/gaps.json`, module `{module}`. "
                  "Built by `skills/fix-group/scripts/sync_atlas.py plan`.")
    return "\n".join(lines)


def book_rule_meta(book, rule_id):
    """The `decision:` id and `sources:` (reference quotes) a book rule block names for
    rule_id, read from the book's own files. `gaps.json` does not carry either -- it is a diff
    against the book, not a copy of the book's own fields -- so a gap row's `target_says` can
    drift once the book's decision changes (#841's second incident: the gap row still said
    "confirm the refusal" after the book had decided the opposite). `{decision: None, sources:
    []}` when the rule carries neither."""
    needle = f"id: {rule_id}\n"
    for root, _dirs, files in os.walk(book):
        for name in files:
            if not name.endswith(".md"):
                continue
            path = os.path.join(root, name)
            with open(path, encoding="utf-8", errors="replace") as fh:
                text = fh.read()
            idx = text.find(needle)
            if idx == -1:
                continue
            end = text.find("\n```", idx)
            block = text[idx:end] if end != -1 else text[idx:idx + 2000]
            decision = re.search(r"^decision:\s*(\S+)", block, re.M)
            aliases = common._settings.load().get("reference.aliases") or ["pm"]
            alias_re = "|".join(re.escape(a) for a in aliases)
            sources = re.findall(r'^\s*-\s*((?:' + alias_re + r'):\S+(?:\s+"[^"]*")?)', block, re.M)
            return {
                "decision": decision.group(1) if decision and decision.group(1) != "none" else None,
                "sources": sources,
            }
    return {"decision": None, "sources": []}


def decision_meta(book, decision_id):
    """decided_by and chosen for a book decision id, read straight from
    `<book>/decisions/<id>.md` -- the one page that fact lives on (the book rules "one fact, one
    home"); a gap row's own paraphrase is never treated as more current than this. None when
    decision_id is falsy or the file does not exist."""
    if not decision_id:
        return None
    path = os.path.join(book, "decisions", f"{decision_id}.md")
    if not os.path.isfile(path):
        return None
    with open(path, encoding="utf-8", errors="replace") as fh:
        text = fh.read()
    decided_by = re.search(r"^decided_by:\s*(.+)$", text, re.M)
    chosen = re.search(r"^chosen:\s*(.+)$", text, re.M)
    return {
        "decided_by": decided_by.group(1).strip() if decided_by else None,
        "chosen": chosen.group(1).strip() if chosen else None,
    }


def pm_question_for(s, gaps_by_id, book=None):
    """The PM questions for a slice that needs a PM answer: one per door gap row, never one
    question over several rows (#920). Two rows can share a screen or a mechanism and still
    need different answers -- whose data it is, who must decide, what keeping it costs -- so
    one answer over both would write two decisions with one borrowed reason.

    [] when the slice needs no PM answer. Otherwise [{book_id, question, options}], in gap
    order. Each question's text starts with its own row's book id in backticks, which
    `pm_question.py` reads back as the question's `about`. Option A is always that row's book
    answer, first, marked "(book's answer)" so `pm_question.py`'s reader can find it without
    guessing; option B is always "keep today's behaviour" for that row.

    `book`, when given, is read for two facts a gap row alone cannot settle (#841, #845):
    - the live decision's own `chosen` text replaces the gap row's `target_says` paraphrase,
      so a decision made after the gap row was written is what the PM sees, not a stale copy
      (#841's "confirm the refusal" incident -- the book had already decided the opposite).
    - the decision's own `decided_by` says whether a named person settled it or an automated
      step picked it under a delegation; a delegated or unreviewed pick is labelled as such,
      never shown with the same "(book's answer)" wording as one a person actually decided
      (#845). The rule's own `sources:` quote, when it has one, is added too, so the PM can
      check the book's paraphrase against the reference themselves rather than take it on
      faith (#841's "tighter and safer" incident -- the reference in fact allowed the wider
      behaviour, and nothing told the PM that).

    With no `book`, option A is the gap row's own paraphrase, unlabeled."""
    if not s["needs_pm"]:
        return []
    rows = [gaps_by_id[g] for g in s["gaps"] if g in gaps_by_id]
    questions = []
    for row in rows:
        if row.get("severity") not in common.DOOR_SEVERITIES:
            continue
        book_answer = row["target_says"]
        decided = book_answer.startswith("[decided]")
        if decided:
            book_answer = book_answer[len("[decided]"):].strip()

        provenance = ""
        if book and decided:
            meta = book_rule_meta(book, row["book_id"])
            dmeta = decision_meta(book, meta["decision"])
            if dmeta:
                if dmeta["chosen"]:
                    book_answer = dmeta["chosen"]
                decided_by = (dmeta["decided_by"] or "").strip()
                if decided_by.lower() in ("", "agent", "none"):
                    provenance = (" -- recommended by an automated step, not yet reviewed by a "
                                   "named person")
                else:
                    provenance = f" -- decided by {decided_by}"
            if meta["sources"]:
                provenance += f"; book cites {meta['sources'][0]}"

        questions.append({
            "book_id": row["book_id"],
            "question": (f"`{row['book_id']}`: this gap touches a one-way door ({row['severity']}). "
                         f"The book says: {book_answer}"),
            "options": [
                {"letter": "A", "text": f"Build it as the book decided: {book_answer} (book's answer{provenance})"},
                {"letter": "B", "text": f"Keep today's behaviour: {row['code_does']}"},
            ],
        })
    return questions


def slice_description(module, s, gaps_by_id, book=None):
    """The team-ready ticket body, built only from
    `gaps_by_id` -- never a guess. A fact the gap rows do not carry (how to click through the
    check in the app, which screen it is on) says "unknown" plainly, rather than inventing a
    plausible-looking step nobody can trust."""
    rows = [gaps_by_id[g] for g in s["gaps"] if g in gaps_by_id]
    needs_pm = s["needs_pm"]
    is_screen_change = common.touches_screen(rows)
    who = common.who_starts_for(needs_pm, is_screen_change)

    lines = ["**What is wrong today**"]
    for r in rows:
        lines.append(f"- `{r['book_id']}`: {r['code_does']}")
    lines.append("")

    lines.append("**What it should do**")
    for r in rows:
        says = r["target_says"]
        if says.startswith("[decided]"):
            says = says[len("[decided]"):].strip()
        lines.append(f"- `{r['book_id']}`: {says}")
    lines.append("")

    for pmq in pm_question_for(s, gaps_by_id, book=book):
        lines.append("**PM question**")
        lines.append(pmq["question"])
        for opt in pmq["options"]:
            lines.append(f"{opt['letter']}. {opt['text']}")
        lines.append("")

    lines.append("**How to check it**")
    lines.append(
        f"unknown -- sync_atlas.py builds this body from `{common.work_folder_name()}/gaps/gaps.json` only, which "
        "holds no click-through steps; add them from the book's own examples/answers pages "
        "before a Dev/Designer picks this up, or leave this line as the open question it is."
    )
    if is_screen_change:
        lines.append(
            f"Before the build, dev-loop's test writer turns these into rows in "
            f"`{common.work_folder_name()}/slices/{s['slice']}/screen-rows.md`: a start address, an input and the "
            "exact text the screen must show, with one row per branch of a message built from per-item outcomes."
        )
    lines.append("")

    lines.append("**Screen**")
    screens = sorted({r["book_id"] for r in rows if _id_shape_or_none(r["book_id"]) in common.SCREEN_ID_SHAPES})
    if screens:
        lines.append(", ".join(f"`{sid}`" for sid in screens))
    else:
        lines.append("no screen (backend only)" if not is_screen_change else "unknown")
    lines.append("")

    lines.append("**Who starts**")
    lines.append(who)
    lines.append("")

    lines.append("**Book**")
    paths = sorted({common.book_path_for_row(r) for r in rows})
    lines.append(f"`{s['slice']}` · " + ", ".join(f"`{p}`" for p in paths))

    return "\n".join(lines)


def _id_shape_or_none(book_id):
    if common._id_shape is None or not book_id:
        return None
    try:
        return common._id_shape(book_id)
    except Exception:
        return None


def dev_category_for(s):
    if s["needs_pm"]:
        return common.ATLAS_DEV_CATEGORY_OPTION["Product"]
    side = s.get("side")  # filled once tasks.md exists; "frontend", "backend" or "both"
    if side == "frontend":
        return common.ATLAS_DEV_CATEGORY_OPTION["UI"]
    if side == "backend":
        return common.ATLAS_DEV_CATEGORY_OPTION["BE"]
    return common.ATLAS_DEV_CATEGORY_OPTION["UI+BE"]


CREATES_PER_CALL = 10  # create_issues takes 1 to 10 issues
UPDATES_PER_CALL = 50  # update_issues takes 1 to 50 updates
NEW_PARENT = "<key of the new parent, from the first create_issues result>"


def _fields(**by_constant):
    """[{field, value}] by field name, for create_issues / update_issues. A None value is left out."""
    return [{"field": common.atlas_setting(c), "value": v} for c, v in by_constant.items() if v is not None]


def _plain(text):
    return " ".join((text or "").split())


def _project_of(row):
    p = row.get("project")
    return p.get("id") if isinstance(p, dict) else p


def changed_fields(row, want):
    """The part of `want` (one ticket as plan would write it) that differs from `row`, the
    ticket as the list tool read it. A field the row does not hold counts as changed."""
    out = {}
    for k in ("title", "priority", "status"):
        if k in want and row.get(k) != want[k]:
            out[k] = want[k]
    if "description" in want and ("description" not in row or _plain(row["description"]) != _plain(want["description"])):
        out["description"] = want["description"]
    if "project" in want and _project_of(row) != want["project"]:
        out["project"] = want["project"]
    have = row.get("customFields") or {}
    fields = [f for f in want.get("customFields", []) if have.get(f["field"]) != f["value"]]
    if fields:
        out["customFields"] = fields
    return out


def plan_calls(module, result, existing_rows, project_id, idempotency_prefix, gaps_by_id,
               update=False, book=None):
    """{"creates": [...], "updates": [...]}: the create_issues and update_issues items that
    bring Atlas in step with this module's slices.

    `existing_rows` are the project's tickets as the list tool returns them (with
    description, customFields and project). A ticket is matched by its Book id field. An
    update names only the fields that differ, and a ticket with none is left out. Status is
    sent only with `update=True`, and only while the ticket's own status is one plan sets
    itself (AUTO_SET_STATUSES): a ticket a person moved on is never moved back.

    Every slice ticket is checked by `check_slice_shape` first; one that breaks the
    team-ready shape raises `ShapeError` instead of being planned.
    """
    by_book_id = {common.ticket_book_id(r): r for r in existing_rows if common.ticket_book_id(r)}
    slices = result["slices"]
    creates, updates = [], []

    def keep(want, row):
        diff = changed_fields(row, want)
        if diff:
            updates.append(dict(issue=row["key"], **diff))

    all_module_rows = [gaps_by_id[g] for s in slices for g in s["gaps"] if g in gaps_by_id]
    parent_book_id = common.book_id_of("module", module)
    parent = {
        "project": project_id,
        "title": f"{common.module_title(module)} [{parent_book_id}]",
        "description": parent_description(module, slices),
        "customFields": _fields(ATLAS_BOOK_ID_FIELD=parent_book_id,
                                ATLAS_AREA_FIELD=common.area_option_for(all_module_rows)),
    }
    parent_row = by_book_id.get(parent_book_id)
    if parent_row:
        keep(parent, parent_row)
        parent_ref = parent_row["key"]
    else:
        creates.append(dict(parent, team=common.ATLAS_TEAM_ID,
                            idempotencyKey=f"{idempotency_prefix}:{parent_book_id}"))
        parent_ref = NEW_PARENT

    for s in slices:
        book_id = common.book_id_of("slice", s["slice"])
        slice_rows = [gaps_by_id[g] for g in s["gaps"] if g in gaps_by_id]
        is_screen_change = common.touches_screen(slice_rows)
        status_key = common.status_for_slice(s["needs_pm"], is_screen_change)
        want = {
            "project": project_id,
            "title": f"{common.slice_title(s['slice'])} [{book_id}]",
            "description": slice_description(module, s, gaps_by_id, book=book),
            "priority": common.SEVERITY_PRIORITY[s["severity"]],
            "customFields": _fields(ATLAS_BOOK_ID_FIELD=book_id,
                                    ATLAS_SEVERITY_FIELD=common.ATLAS_SEVERITY_OPTION[s["severity"]],
                                    ATLAS_AREA_FIELD=common.area_option_for(slice_rows)),
        }
        row = by_book_id.get(book_id)
        if row:
            move_status = update and common.ticket_status_key(row) in common.AUTO_SET_STATUSES
            if move_status:
                want["status"] = common.ATLAS_STATUS[status_key]
            check_slice_shape(book_id=book_id, title=want["title"], body=want["description"], has_project=True,
                              status=status_key if move_status else None,
                              needs_pm=s["needs_pm"], is_screen_change=is_screen_change)
            keep(want, row)
        else:
            check_slice_shape(book_id=book_id, title=want["title"], body=want["description"], has_project=True,
                              status=status_key, needs_pm=s["needs_pm"], is_screen_change=is_screen_change)
            want["status"] = common.ATLAS_STATUS[status_key]
            want["customFields"] += _fields(
                ATLAS_DEV_CATEGORY_FIELD=dev_category_for(s),
                ATLAS_CATEGORY_FIELD=common.ATLAS_CATEGORY_OPTION["Bug"])
            creates.append(dict(want, team=common.ATLAS_TEAM_ID, parent=parent_ref,
                                idempotencyKey=f"{idempotency_prefix}:{book_id}"))
    return {"creates": creates, "updates": updates}


def batch_calls(plan):
    """The plan as tool calls: a new parent alone first (its key is needed by the rest), then
    create_issues in tens and update_issues in fifties."""
    creates, calls = list(plan["creates"]), []
    if creates and "parent" not in creates[0]:
        calls.append({"tool": "create_issues", "args": {"issues": [creates.pop(0)]}})
    for i in range(0, len(creates), CREATES_PER_CALL):
        calls.append({"tool": "create_issues", "args": {"issues": creates[i:i + CREATES_PER_CALL]}})
    for i in range(0, len(plan["updates"]), UPDATES_PER_CALL):
        calls.append({"tool": "update_issues", "args": {"updates": plan["updates"][i:i + UPDATES_PER_CALL]}})
    return calls


def cmd_plan(args):
    result = read_json(args.slices_json) if args.slices_json else None
    if result is None:
        sys.exit("pass --slices-json (output of slices_for.py)")
    not_live = common.settings_not_live(read_json(args.live_fields))
    if not_live:
        sys.exit("refused: product-book.json names what the tracker does not hold now. Fix the settings "
                 "(SETTINGS.md), then plan again:\n  " + "\n  ".join(not_live))
    existing = read_json(args.existing) if args.existing and os.path.isfile(args.existing) else []
    all_gap_rows = common.gaps_rows(args.work)
    gaps_by_id = {r["id"]: r for r in all_gap_rows}
    try:
        plan = plan_calls(result["module"] or args.module, result, existing, args.project_id,
                          args.idempotency_prefix or f"fix-group:{result['module'] or args.module}",
                          gaps_by_id, update=args.update, book=args.book)
    except ShapeError as e:
        sys.exit(f"refused: {e}")
    print(json.dumps(batch_calls(plan), indent=2))


DECISION_TEMPLATE = """---
id: {decision_id}
kind: decision
title: {title}
status: agreed
---

# {title}

## 1. Question
The open question `{question}` on slice `{slice}`.

## 2. Choice

```decision
id: {decision_id}
question: {question_text}
options: [{options}]
chosen: {answer}
reason: {reason}
door: one-way
decided_by: {pm}
date: {date}
answers: [{question}]
changes: [{changes}]
```

## 3. Why
Decided in Atlas, on the sub-issue tracking `{question}` (book id `{book_id}`); comment copied
by `skills/fix-group/scripts/sync_atlas.py decision`.
"""


def slugify(s):
    return "".join(c if c.isalnum() else "-" for c in s.lower()).strip("-")


def decision_required_keys():
    """Every key a decision block must carry: `DECISION_KEYS` in
    `skills/write-prd/book/scripts/parse.py`, the same list check.py's K05 (blocking) tests.
    Read from parse.py itself, never copied, so a key added there is required here at once (#754)."""
    book_scripts = os.path.join(os.path.dirname(os.path.realpath(__file__)), "..", "..",
                                "write-prd", "book", "scripts")
    sys.path.insert(0, os.path.normpath(book_scripts))
    import parse  # noqa: E402
    return list(parse.DECISION_KEYS)


def missing_decision_keys(text):
    """The keys from decision_required_keys() that the rendered decision page's own `decision`
    block is missing or leaves blank, read the same simple way md.py's own `fenced()` reads a
    block: one `key: value` line per key. Checked on the text this writer is about to write, so
    a template that drops a key is caught here, before the file is ever saved."""
    match = re.search(r"```decision\n(.*?)```", text, re.S)
    required = decision_required_keys()
    if not match:
        return required
    found = {}
    for line in match.group(1).splitlines():
        km = re.match(r"^([a-z_]+):\s?(.*)$", line)
        if km:
            found[km.group(1)] = km.group(2).strip()
    return [k for k in required if not found.get(k, "").strip()]


def cmd_decision(args):
    book_id = common.book_id_of("question", args.question)
    decision_slug = args.slug or slugify(args.question.replace("q.", ""))
    decision_id = f"dec.{args.date}.{decision_slug}"
    out_dir = os.path.join(args.book, "decisions")
    out_path = os.path.join(out_dir, f"{decision_id}.md")
    if os.path.isfile(out_path) and not args.force:
        sys.exit(f"{out_path} already exists; pass --force to replace it (never silently)")

    with open(args.answer_file, encoding="utf-8") as fh:
        answer = fh.read().strip()

    # A decision block with no `options:` or no `changes:` key fails check K05, which blocks the
    # whole book -- so a decision written without them cannot be finished, whatever app it is
    # for. Refuse rather than write a file the book's own check rejects.
    if not args.options:
        sys.exit(
            "refused: --options is required. A decision block with no `options:` fails the "
            "book's own check K05 (blocking), so the decision could never be filed. Pass every "
            "option the decider saw, joined by '; ', with --options."
        )
    options = args.options.strip()
    if answer not in [o.strip() for o in options.split(";")]:
        sys.exit(
            f"refused: the chosen answer is not one whole option of --options (check R18 wants "
            f"`chosen:` copied from `options:`).\n  chosen:  {answer}\n  options: {options}"
        )

    title = args.title or f"PM answer for {args.question}"
    text = DECISION_TEMPLATE.format(
        decision_id=decision_id,
        title=title,
        question=args.question,
        question_text=args.question_text or "(see the slice's questions.md)",
        answer=answer,
        reason=args.reason or "PM's own words, from the Atlas comment.",
        pm=args.pm,
        date=args.date,
        slice=args.slice,
        book_id=book_id,
        options=options,
        changes=", ".join(c.strip() for c in args.changes.split(",") if c.strip()),
    )

    missing = missing_decision_keys(text)
    if missing:
        sys.exit(
            f"refused: the decision block would be missing {missing} -- check.py's K05 "
            "(blocking) rejects a decision page missing any key the book's own template "
            "requires. Not written."
        )

    os.makedirs(out_dir, exist_ok=True)
    with open(out_path, "w", encoding="utf-8") as fh:
        fh.write(text)

    row = (f"| {args.question} | one-way | {answer[:120]} | from Atlas ({args.pm}) | "
           f"decisions/{decision_id}.md |")
    print(json.dumps({"decision_file": out_path, "decisions_taken_row": row}, indent=2))


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)

    p = sub.add_parser("plan", help="book -> Atlas: print the calls to create/update issues")
    p.add_argument("--work", required=True)
    p.add_argument("--book",
                    help="the book path (not <work>). When given, a PM question's "
                         "'book's answer' option reads the live decision file instead of the "
                         "gap row's own paraphrase, and labels it as decided by a named "
                         "person or by an automated step (#841, #845). Omit only when no book "
                         "is available to read; the option is then printed exactly as before, "
                         "unlabeled.")
    p.add_argument("--module")
    p.add_argument("--slices-json", required=True, help="output of slices_for.py")
    p.add_argument("--project-id", required=True)
    p.add_argument("--existing",
                    help="the project's tickets as the list tool returns them, read with "
                         "fields description, customFields and project")
    p.add_argument("--live-fields", required=True,
                   help="the tracker's custom-fields read for the team (every page, as one reply or a list); "
                        "every field and option name in product-book.json must be live in it")
    p.add_argument("--idempotency-prefix")
    p.add_argument("--update", action="store_true",
                    help="also move an existing ticket's status, while it is still one plan "
                         "sets on its own -- see the module docstring")
    p.set_defaults(func=cmd_plan)

    d = sub.add_parser("decision", help="Atlas -> book: write a decision file from a PM answer")
    d.add_argument("--book", required=True)
    d.add_argument("--slice", required=True)
    d.add_argument("--question", required=True, help="q.<id>")
    d.add_argument("--pm", required=True)
    d.add_argument("--answer-file", required=True)
    d.add_argument("--title")
    d.add_argument("--question-text")
    d.add_argument("--options", default="",
                   help="every option the decider saw, joined by '; '. Required: a decision "
                        "block with no `options:` fails check K05")
    d.add_argument("--changes", default="",
                   help="comma-separated row ids this choice changes (check R16). Empty is "
                        "allowed; it is never guessed")
    d.add_argument("--reason")
    d.add_argument("--slug")
    d.add_argument("--date", required=True)
    d.add_argument("--force", action="store_true")
    d.set_defaults(func=cmd_decision)

    args = ap.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
