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

Book -> Atlas, by feature (`plan-feature`, `titles`, `fill`):
    python3 sync_atlas.py titles --work <work> --book <book> --feature feat.emails
    python3 sync_atlas.py plan-feature --work <work> --book <book> --feature feat.emails \
        --project-id <id> --existing existing.json --live-fields live-fields.json
    python3 sync_atlas.py fill --call call.json --results reply1.json [reply2.json ...]
  The feature ticket, and one work ticket per slice under it, titled `Feature | Scope | Screen ›
  Control | What`: the Feature option, the scope row (left out when it repeats the feature), the
  control the book's started_from names (left out when none), and a plain sentence from
  <work>/gaps/titles.json (agent `agents/ticket-titler.md` writes them; `titles --check` checks it). A new parent's key is
  only known once its call answers, so a child carries `{{key:<idempotencyKey>}}` and `fill`
  swaps it for the real key before the child's call is sent.
  The feature ticket and each work ticket list the targets the feature page names under "5. Targets",
  each with its number (`common.feature_targets`), so the person who builds it knows the numbers.
  A slice that waits on an open one-way question (`waits_on` in slices_for.py's output) is filed as
  Awaiting Customer, and its body has a "Waits on the PM" section that lists the questions. A slice in
  `too_big` is never filed: each command prints it on stderr with the reason (`common.too_big_words`).
  A slice whose rows name no feature is in no feature's plan. So `plan-feature` refuses while any
  exists, and names its rows (the list scan-gaps check R3 prints). `--no-feature-group "<name>"`
  files them instead, under one ticket by that name (Book id `no-feature`).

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

A ticket's text never loses what a person wrote (`plan`, `plan-feature` and `ticket`). Every body this
script writes ends with a line that says which version of the book's text it wrote, then a **Notes** part
that belongs to people. On an update, stderr first shows a short list of each ticket's changed lines:
  - the book's text is still the version on the ticket: nothing is sent, whatever the ticket holds now. So a
    line a person wrote anywhere stays, and a rerun with no change writes nothing, however the tracker
    gave the text back;
  - the book's text changed and the ticket still holds the version it names: the new text is sent, and the
    Notes part stays;
  - the book's text changed and the ticket's text is not that version, or it names none (filed before there
    was a version line): a person may have written anywhere. An update that only adds lines is sent. One that
    would lose a line is not sent, until a person has read those lines and says so: `--rewrite TB-7,TB-9`,
    or `--rewrite all`;
  - a ticket whose text the plan could not read is not sent. The tracker gives a text over 2000 characters
    as {length, sha256, head}. That hash is over the tracker's own markdown, which this script cannot
    make again, so read the ticket whole (`fullValues`, with the paths in the reply's `shortened`).
    Rich text can tell that nothing changed, but its words alone cannot make a new body, because a link's
    address and an image are not words. So a changed book needs it read as markdown (`list_issues`).

Every sub-issue `plan` prints -- create or update -- is a team-ready ticket on its own, never a
thin stub someone has to rewrite by hand before a Dev or PM can start from it (the cost
of an older loader: about 110 content tickets rewritten by hand
because an older loader made sub-issues with no project, an id-first title and a gap-list-only
body). `check_slice_shape`
below is the one place that rule is enforced, so a future change to this file cannot bring that
shape back without a planted test noticing.

One ticket by hand (`ticket`): every other ticket a skill files (a finding, a fix, a question
found while building) goes through here too. No skill writes a ticket's text straight into
the tracker.
    python3 sync_atlas.py ticket --ticket ticket.json [--book <book>] [--existing <rows> [--rewrite <keys>]]
  ticket.json holds: kind (build or question), title, why (who it is for and what goes wrong
  for them), change (build) or question and options (question), done_when, and optionally
  now (where it stands), details (for the developer), book (book ids), parent, priority,
  issue (to update instead of create; then --existing must hold the ticket as read, and its text
  is decided as above) and key (its idempotency key). The tracker fields:
  type (a key of atlas.options.category, needed on a create), dev_category (a key of
  atlas.options.dev_category, needed on a build create; a question is Product), severity
  (default normal), status (a key of atlas.statuses; default awaiting-pm for a question,
  dev-todo for a build), part (a book part, for Area), book_id (the Book id field) and
  feature (a feature id, for the assignees in atlas.assignees_by_feature). Watchers come from
  atlas.watchers and links from app.repo_file_url. An update sets only the fields it names.
  Each field a create leaves unset is printed on stderr as a "left out" line. The top of the body is
  plain words only; `check_ticket` refuses book ids, code and raw ids there, and caps the
  words. Team and project always come from product-book.json.

A short comment (`comment --issue <key> --text-file <file>`): refused over 120 words.

Keeping tickets true (`audit --tickets <list_issues reply> [--book <book>]`): lists every
ticket outside the app's project, not in the ticket shape, pointing at a book id the book has
removed, or a parent left open after all its children closed. It prints the update_issues
calls that move tickets into the project, and nothing else.

Old settings (`names --reads <file> [<file> ...]`): the team's fetch_statuses and fetch_custom_fields
replies, saved as files. Each status, field or option setting that still holds an id gets the name
the reads give that id, in product-book.json. An id no read names is listed, and the run exits 1.

`plan --update` also moves an existing ticket's status, but only while its own status is still
one `plan` sets on its own (Dev Todo or Awaiting Customer), and only when that status means
another step. A ticket a person moved on is never moved back.
"""
import argparse
import hashlib
import json
import os
import re
import sys
import textwrap

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, HERE)
import atlas_common as common  # noqa: E402
import plain_english  # noqa: E402  (<plugin>/scripts, put on the path by common)
import md  # noqa: E402  (write-prd's md.py, put on the path by common: split_options, the one options reader)


NOTES_PART = "**Notes**\nAdd your notes here. An update from the book keeps them."
BOOK_TEXT_VERSION = "Book text version: "
TEXT_LINES_SHOWN = 5
TEXT_LINE_CHARS = 100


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


def check_slice_shape(*, book_id, title, body, has_project, status, needs_pm, title_has_id=True):
    """Refuses (raises `ShapeError`) a slice sub-issue call that would repeat an old miss that
    had to be fixed by hand: no project, an id-first title, a body
    with nothing but a gap list, or a slice with a PM question not left for the PM. Called on every
    create and update `plan_calls` builds for a slice -- there is no second
    code path that can print a slice call this check did not see."""
    errors = []
    if not has_project:
        errors.append("no projectId set on this sub-issue (Atlas sub-issues do not take the "
                       "parent's project on their own)")
    if title_has_id and title.lstrip().startswith("["):
        errors.append(f"title {title!r} puts the book id first; plain words must come first, "
                       f"the id last: \"... [{book_id}]\"")
    if title_has_id and f"[{book_id}]" not in title:
        errors.append(f"title {title!r} does not carry its book id as [{book_id}]")
    if not title_has_id:
        errors += [f"title {title!r} {p}" for p in title_problems(title)]
    missing = [h for h in REQUIRED_BODY_SECTIONS if h not in body]
    if missing:
        errors.append(f"body is missing {missing} -- a gap list alone is not a ticket a "
                       "Dev or PM can start from")
    # `status=None` means this call does not set or claim a status at all (an existing ticket
    # a person already moved past Dev Todo/Awaiting Customer, left untouched on
    # purpose) -- the status rule below only applies to a call that is actually setting one.
    if status is not None and needs_pm and status != "awaiting-pm":
        errors.append(f"needs a PM answer but status is {status!r}, not awaiting-pm")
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
                  "Built by `skills/dev-loop/scripts/sync_atlas.py plan`.")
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


_EXAMPLES = {}


def book_examples(book, rule_id):
    """The book's worked examples for one rule, each {given, when, then}, read once per book."""
    if book not in _EXAMPLES:
        found = {}
        for root, _dirs, files in os.walk(book):
            for name in files:
                if name.endswith(".md"):
                    with open(os.path.join(root, name), encoding="utf-8", errors="replace") as fh:
                        for block in re.findall(r"^```example\n(.*?)^```", fh.read(), re.M | re.S):
                            rules = re.search(r"^rules:\s*\[(.*?)\]", block, re.M)
                            when = re.search(r"^when:\s*(.+)$", block, re.M)
                            ex = {"given": _yaml_list(block, "given"), "when": when.group(1).strip() if when else "",
                                  "then": _yaml_list(block, "then")}
                            for rid in (rules.group(1).split(",") if rules else []):
                                found.setdefault(rid.strip(), []).append(ex)
        _EXAMPLES[book] = found
    return _EXAMPLES[book].get(rule_id, [])


def _yaml_list(block, key):
    m = re.search(rf"^{key}:\s*\n((?:\s+-\s.*\n?)+)", block, re.M)
    return [line.strip()[2:].strip() for line in m.group(1).splitlines() if line.strip()] if m else []


def how_to_check(rows, book, most=3):
    """Checks a person can run, from the book's examples for the slice's rules; [] when it has none."""
    out, seen = [], set()
    for r in rows:
        for ex in book_examples(book, r["book_id"]):
            key = (ex["when"], tuple(ex["then"]))
            if key in seen or not ex["when"]:
                continue
            seen.add(key)
            given = "; ".join(ex["given"])
            out.append(f"{len(seen)}. " + (f"Given {given}. " if given else "") + f"When {ex['when']}:")
            out += [f"   - {t}" for t in ex["then"]]
            if len(seen) == most:
                return out
    return out


def slice_description(module, s, gaps_by_id, book=None, plain=False):
    """The team-ready ticket body, built only from
    `gaps_by_id` -- never a guess. A fact the gap rows do not carry (how to click through the
    check in the app, which screen it is on) says "unknown" plainly, rather than inventing a
    plausible-looking step nobody can trust."""
    rows = [gaps_by_id[g] for g in s["gaps"] if g in gaps_by_id]
    needs_pm = s["needs_pm"]
    is_screen_change = common.touches_screen(rows)
    who = "PM" if needs_pm else "Dev"

    tag = (lambda r: "") if plain else (lambda r: f"`{r['book_id']}`: ")
    lines = ["**What is wrong today**"]
    for r in rows:
        lines.append(f"- {tag(r)}{r['code_does']}")
    lines.append("")

    lines.append("**What it should do**")
    for r in rows:
        says = r["target_says"]
        if says.startswith("[decided]"):
            says = says[len("[decided]"):].strip()
        lines.append(f"- {tag(r)}{says}")
    lines.append("")

    for pmq in pm_question_for(s, gaps_by_id, book=book):
        lines.append("**PM question**")
        lines.append(pmq["question"])
        for opt in pmq["options"]:
            lines.append(f"{opt['letter']}. {opt['text']}")
        lines.append("")

    if s.get("waits_on"):
        asks = common.parsed_book(book)["questions"] if book else {}
        lines.append("**Waits on the PM**")
        lines.append("The PM answers these in /next-step. A dev cannot start before.")
        for qid in s["waits_on"]:
            ask = _plain((asks.get(qid) or {}).get("ask"))
            lines.append(f"- `{qid}`" + (f": {ask}" if ask else ""))
        lines.append("")

    lines.append("**How to check it**")
    checks = how_to_check(rows, book) if plain and book else []
    if checks:
        lines += checks
    elif plain:
        lines.append("The book has no worked example for these rules yet. Write one in the book first.")
    else:
        lines.append(
            f"unknown -- sync_atlas.py builds this body from `{common.work_folder_name()}/gaps/gaps.json` only, which "
            "holds no click-through steps; add them from the book's own examples/answers pages "
            "before a Dev picks this up, or leave this line as the open question it is."
        )
    if is_screen_change:
        lines.append(
            f"The tests for this change are the agreed rows of `{common.book_folder_name()}/proofs.md` that prove "
            "the rules below. Each row names the screen to open and the text it must show."
        )
    lines.append("")

    targets = common.feature_targets(book, common.feature_of(rows))
    if targets:
        lines.append("**Targets**")
        lines.append("The feature this ticket touches promises these numbers. Do not make one worse; "
                     f"the proof rows in `{common.book_folder_name()}/proofs.md` that name them measure them.")
        lines += common.target_lines(targets, plain)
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
    paths = sorted({common.book_page_of(book, r["book_id"]) or "unknown" for r in rows})
    lines.append(f"`{s['slice']}` · " + ", ".join(f"`{p}`" for p in paths))
    if plain:
        lines.append("Rules: " + ", ".join(f"`{r['book_id']}`" for r in rows))
        if targets:
            lines.append("Targets: " + ", ".join(f"`{t}`" for t, _ in targets))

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


LINE_START = re.compile(r"^\s*(?:[-+*>]\s+|#+\s+|\d+\.\s+)+")
LINE_MARKUP = re.compile(r"\*+|`|~~|\\(?=[^\w\s]|$)")
TABLE_OR_RULE_LINE = re.compile(r"[\s|:\-]*")


def _project_of(row):
    p = row.get("project")
    return p.get("id") if isinstance(p, dict) else p


def status_moves(row, status_key):
    """True when `plan --update` may move this ticket to `status_key`: plan set its status
    itself, and it reads as another key now."""
    have = common.ticket_status_key(row)
    return have in common.AUTO_SET_STATUSES and have != status_key


def changed_fields(row, want):
    """The part of `want` (one ticket as plan would write it) that differs from `row`, the
    ticket as the list tool read it. A field the row does not hold counts as changed. The text is
    not one of these: `text_update` decides it."""
    out = {}
    for k in ("title", "priority", "status"):
        if k in want and row.get(k) != want[k]:
            out[k] = want[k]
    if "project" in want and _project_of(row) != want["project"]:
        out["project"] = want["project"]
    have = row.get("customFields") or {}
    fields = [f for f in want.get("customFields", []) if have.get(f["field"]) != f["value"]]
    if fields:
        out["customFields"] = fields
    return out


def _bare(line):
    """One line with its markup off, so it reads the same however the tracker gives it back: as the plan
    wrote it, as other markdown, or as rich text with no markup at all."""
    line = LINE_MARKUP.sub("", LINE_START.sub("", line))
    return "" if TABLE_OR_RULE_LINE.fullmatch(line) else _plain(line)


def _lines(text):
    return [_plain(line) for line in text.splitlines() if _bare(line)]


def book_text_version(text):
    """The version of a text: a hash of its words, so a change of markup or line breaks is not a new version."""
    words = " ".join(_bare(line) for line in _lines(text))
    return hashlib.sha256(words.encode()).hexdigest()[:12]


def with_notes(text, notes=NOTES_PART):
    """The body this script writes: the book's text, the line that says its version, then the part that
    belongs to people."""
    return f"{text}\n\n{BOOK_TEXT_VERSION}{book_text_version(text)}\n\n{notes}"


def split_notes(text):
    """(the book's text, the Notes part or '') of one stored body. The first line that says only
    `Notes`, in any emphasis, starts it, so a person's own notes heading counts too. On a body with a
    version line, only a line under it counts: above it is the book's text."""
    lines = text.splitlines()
    start = next((n for n, line in enumerate(lines) if _bare(line).startswith(BOOK_TEXT_VERSION)), 0)
    for n, line in enumerate(lines[start:], start):
        if line.strip(" *_#").lower() == "notes":
            return "\n".join(lines[:n]), "\n".join(lines[n:])
    return text, ""


def split_version(text):
    """(the text with no version line, the version it names or None)."""
    lines, version = [], None
    for line in text.splitlines():
        bare = _bare(line)
        if bare.startswith(BOOK_TEXT_VERSION):
            version = bare[len(BOOK_TEXT_VERSION):]
        else:
            lines.append(line)
    return "\n".join(lines), version


def stored_text(description):
    """One stored description as text, in any form the tracker gives it: markdown, rich text (Tiptap), or
    nothing. None for a form with no whole text to read, such as a long text given as a hash."""
    if isinstance(description, dict):
        return common.tiptap_text(description) if description.get("type") == "doc" else None
    return description or ""


def text_change(row, text):
    """How the book's `text` differs from the ticket as read. None when there is nothing to send. Else
    either {"unread": why} when the stored text cannot be read, or {"lost", "added", "same_version", "body"}."""
    if "description" not in row:
        return {"unread": "it was read with no description"}
    stored = stored_text(row["description"])
    if stored is None:
        if "sha256" in row["description"]:
            return {"unread": f"the tracker gave only a hash of its {row['description'].get('length')} characters; "
                              "read it whole with `fullValues`"}
        return {"unread": "the tracker gave its text in a form this script does not read; read it as markdown"}
    above, notes = split_notes(stored)
    old, version = split_version(above)
    new_version = book_text_version(text)
    if new_version in (version, book_text_version(old)):
        return None
    if isinstance(row["description"], dict):
        return {"unread": "the tracker gave rich text, and a body built from its words would lose a link or an image in it; "
                          "read it as markdown with `list_issues`"}
    new_lines, old_lines = _lines(text), _lines(old)
    new_bare, old_bare = {_bare(l) for l in new_lines}, {_bare(l) for l in old_lines}
    return {"lost": [l for l in old_lines if _bare(l) not in new_bare], "added": [l for l in new_lines if _bare(l) not in old_bare],
            "same_version": version == book_text_version(old), "body": with_notes(text, notes or NOTES_PART)}


def text_update(row, text, rewrite, changes):
    """The ticket's `description` field for an update, {} when none is sent. Adds what it decided to `changes`."""
    change = text_change(row, text)
    if change is None:
        return {}
    if "unread" in change:
        changes.append({"issue": row["key"], "sent": False, "why": change["unread"], "lost": [], "added": [], "unread": True})
        return {}
    told = row["key"] in rewrite or "all" in rewrite
    sent = not change["lost"] or change["same_version"] or told
    why = "" if sent else "its text is not the version this script wrote, so a person may have written a line it would lose"
    changes.append({"issue": row["key"], "sent": sent, "why": why, "lost": change["lost"], "added": change["added"]})
    return {"description": change["body"]} if sent else {}


def say_text_changes(changes, out=None):
    """Each ticket's changed lines, before any call goes out, cut short except the lines a person must read to
    say yes: those of a ticket held back, where their own line may be any one of them. Stdout stays only the calls."""
    out = out or sys.stderr
    for c in changes:
        if c.get("unread"):
            print(f"{c['issue']}: text not read; NOT sent: {c['why']}", file=out)
            continue
        verdict = "sent" if c["sent"] else f"NOT sent: {c['why']}"
        print(f"{c['issue']}: text changes, {len(c['lost'])} line(s) lost, {len(c['added'])} added; {verdict}", file=out)
        for mark, lines in (("-", c["lost"]), ("+", c["added"])):
            whole = mark == "-" and not c["sent"]
            for line in lines if whole else lines[:TEXT_LINES_SHOWN]:
                print(f"  {mark} {line if whole else line[:TEXT_LINE_CHARS]}", file=out)
            if not whole and len(lines) > TEXT_LINES_SHOWN:
                print(f"  {mark} and {len(lines) - TEXT_LINES_SHOWN} more", file=out)
    held = [c["issue"] for c in changes if not c["sent"] and c["lost"]]
    if held:
        print(f"{len(held)} ticket(s) keep their old text. Read the lines above. To send them: "
              f"--rewrite {','.join(held)}", file=out)


def people_fields(assignees, watchers, row=None):
    """Assignees and watchers for one item. A create (no `row`) gets both. An update fills
    assignees only while the ticket read has none, and adds watchers it is missing, because
    the tracker replaces the whole list: a person's own pick is never overwritten, and a row
    read without the list is left alone."""
    out = {}
    if row is None:
        if assignees:
            out["assignees"] = list(assignees)
        if watchers:
            out["watchers"] = list(watchers)
        return out
    if assignees and "assignees" in row and not row["assignees"]:
        out["assignees"] = list(assignees)
    have = row.get("watchers")
    if watchers and isinstance(have, list):
        missing = [w for w in watchers if w not in have]
        if missing:
            out["watchers"] = list(have) + missing
    return out


def plan_calls(module, result, existing_rows, project_id, idempotency_prefix, gaps_by_id,
               update=False, book=None, rewrite=()):
    """{"creates": [...], "updates": [...], "text_changes": [...]}: the create_issues and update_issues
    items that bring Atlas in step with this module's slices, and what `text_update` decided per ticket.

    `existing_rows` are the project's tickets as the list tool returns them (with
    description, customFields and project). A ticket is matched by its Book id field. An
    update names only the fields that differ, and a ticket with none is left out. Status is
    sent only with `update=True`, only while the ticket's own status is one plan sets
    itself (AUTO_SET_STATUSES), and only when it reads as another key: a ticket a person moved
    on is never moved back, and a ticket in an old status (OLD_STATUS_KEYS) is never moved.

    Every slice ticket is checked by `check_slice_shape` first; one that breaks the
    team-ready shape raises `ShapeError` instead of being planned.
    """
    by_book_id = {common.ticket_book_id(r): r for r in existing_rows if common.ticket_book_id(r)}
    slices = result["slices"]
    creates, updates, text_changes = [], [], []

    watchers = common.atlas_setting("ATLAS_WATCHERS")

    def keep(want, row, assignees=()):
        diff = dict(changed_fields(row, want), **text_update(row, want["description"], rewrite, text_changes),
                    **people_fields(assignees, watchers, row))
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
        creates.append(dict(parent, description=with_notes(parent["description"]), team=common.ATLAS_TEAM_ID,
                            **people_fields((), watchers),
                            idempotencyKey=f"{idempotency_prefix}:{parent_book_id}"))
        parent_ref = NEW_PARENT

    for s in slices:
        book_id = common.book_id_of("slice", s["slice"])
        slice_rows = [gaps_by_id[g] for g in s["gaps"] if g in gaps_by_id]
        assignees = common.assignees_for(slice_rows)
        status_key = common.status_for_slice(s["needs_pm"])
        want = {
            "project": project_id,
            "title": f"{common.slice_title(s['slice'])} [{book_id}]",
            "description": slice_description(module, s, gaps_by_id, book=book),
            "priority": common.ticket_priority(s.get("level", "main"), s["severity"]),
            "customFields": _fields(ATLAS_BOOK_ID_FIELD=book_id,
                                    ATLAS_SEVERITY_FIELD=common.ATLAS_SEVERITY_OPTION[s["severity"]],
                                    ATLAS_AREA_FIELD=common.area_option_for(slice_rows)),
        }
        row = by_book_id.get(book_id)
        if row:
            move_status = update and status_moves(row, status_key)
            if move_status:
                want["status"] = common.ATLAS_STATUS[status_key]
            check_slice_shape(book_id=book_id, title=want["title"], body=want["description"], has_project=True,
                              status=status_key if move_status else None, needs_pm=s["needs_pm"])
            keep(want, row, assignees)
        else:
            check_slice_shape(book_id=book_id, title=want["title"], body=want["description"], has_project=True,
                              status=status_key, needs_pm=s["needs_pm"])
            want["status"] = common.ATLAS_STATUS[status_key]
            want["customFields"] += _fields(
                ATLAS_DEV_CATEGORY_FIELD=dev_category_for(s),
                ATLAS_CATEGORY_FIELD=common.ATLAS_CATEGORY_OPTION[common.category_for(slice_rows)])
            links = common.book_links(sorted({common.book_page_of(book, r["book_id"]) or "unknown" for r in slice_rows}), book)
            if links:
                want["links"] = links
            creates.append(dict(want, description=with_notes(want["description"]), team=common.ATLAS_TEAM_ID, parent=parent_ref,
                                **people_fields(assignees, watchers),
                                idempotencyKey=f"{idempotency_prefix}:{book_id}"))
    return {"creates": creates, "updates": updates, "text_changes": text_changes}


# ---- by feature: the feature ticket, then one work ticket per slice under it ----------------
#
# A person plans work by feature ("Emails"), never by stored table. So a feature's work tickets
# sit right under one feature ticket, and the title says the rest, all read from the book:
# `Emails | Snippets | Snippet row menu › Rename | <what>`. The last part is a plain sentence in
# <work>/gaps/titles.json (written by an agent, checked here), never an id.

def new_key(idempotency_key):
    """The placeholder a child carries for a parent made in the same run. `fill` swaps it
    for the parent's real key once the call that made the parent has answered."""
    return "{{key:" + idempotency_key + "}}"


PLACEHOLDER = re.compile(r"\{\{key:([^}]+)\}\}")


def title_problems(title):
    """Why a slice title is not one plain sentence a lead understands in 10 seconds."""
    out = []
    if not title or len(title) > TITLE_MAX_CHARS:
        out.append(f"must be 1 to {TITLE_MAX_CHARS} characters, is {len(title or '')}")
    if "[" in (title or ""):
        out.append("has square brackets; the Book id field holds the id")
    return out + plain_problems("title", title)


def titles_todo(slices, gaps_by_id, titles):
    """The slices with no good title yet, each with what its gap rows say, for the writer."""
    todo = []
    for s in slices:
        have = titles.get(s["slice"])
        if have and not title_problems(have):
            continue
        rows = [gaps_by_id[g] for g in s["gaps"] if g in gaps_by_id]
        todo.append({"slice": s["slice"], "now": have, "problems": title_problems(have) if have else [],
                     "rows": [{"book_says": r.get("target_says", ""), "code_does": r.get("code_does", "")}
                              for r in rows]})
    return todo


def tree_parent_description(slices, titles, targets=()):
    """A feature or scope ticket's body: its work tickets by their titles, PM waits first, then the
    feature's targets (common.feature_targets)."""
    waiting = [s for s in slices if s["needs_pm"]]
    ready = [s for s in slices if not s["needs_pm"]]
    gap_count = sum(len(s["gaps"]) for s in slices)
    lines = [f"**{len(slices)} tickets, {gap_count} gaps.** {len(ready)} ready to build, "
             f"{len(waiting)} wait for a PM answer first.", ""]
    for head, group in (("**Waiting for the PM**", waiting), ("**Ready to build**", ready)):
        if group:
            lines.append(head)
            lines += [f"- {titles[s['slice']]}" for s in group]
            lines.append("")
    if targets:
        lines.append("**Targets**")
        lines += common.target_lines(targets)
        lines.append("")
    lines.append(f"Built from `{common.work_folder_name()}/gaps/gaps.json` by `sync_atlas.py plan-feature`.")
    return "\n".join(lines)


_STARTS = {}


def _book_starts(book):
    """(labels, action id -> its started_from), read once per book. labels holds each control's
    label from screens/index.md and each screen's own name from the Screens tables in screens/."""
    if book not in _STARTS:
        labels, starts = {}, {}
        screens_dir = os.path.join(book, "screens")
        for name in sorted(os.listdir(screens_dir)) if os.path.isdir(screens_dir) else []:
            if name.endswith(".md"):
                for line in open(os.path.join(screens_dir, name), encoding="utf-8"):
                    m = re.match(r"^\| (screen\.[a-z0-9-]+(?:\.[a-z0-9-]+)?) \| ([^|]+) \|", line)
                    if m and m.group(1) not in labels:
                        labels[m.group(1)] = m.group(2).strip()
        for root, _dirs, files in os.walk(book):
            for name in files:
                if name.endswith(".md"):
                    with open(os.path.join(root, name), encoding="utf-8", errors="replace") as fh:
                        head = fh.read(4000)
                    i = re.search(r"^id:\s*(\S+)", head, re.M)
                    sf = re.search(r"^started_from:\s*\[(.*?)\]", head, re.M)
                    if i and sf:
                        starts[i.group(1)] = [x.strip() for x in sf.group(1).split(",") if x.strip()]
        _STARTS[book] = (labels, starts)
    return _STARTS[book]


API_CALL = re.compile(r"^(GET|POST|PUT|PATCH|DELETE)\b")
MAX_LABEL_WORDS = 6


def screen_name(control_id, labels):
    """`screen.campaigns-smart-sc-id.abort-campaign` -> `Smart campaign page › Abort Campaign`: the
    screen's own name from the book's Screens table (its id in words when it has none), and the
    control's label cut to its first choice and the last step of a menu path, with no note in
    brackets. An API call or a label over 6 words gives the screen alone."""
    parts = control_id.split(".")
    short = lambda text: re.split(r",\s|\s/\s", re.sub(r"\s*\(.*?\)", "", text))[0].strip()
    label = short(labels.get(control_id) or (parts[2].replace("-", " ").capitalize() if len(parts) > 2 else ""))
    label = label.split(" > ")[-1].strip()  # a menu path keeps its last step
    if API_CALL.match(label) or len(label.split()) > MAX_LABEL_WORDS:
        label = ""  # an API path or a sentence is no control name; the screen alone says where
    screen_id = ".".join(parts[:2])
    screen = short(labels.get(screen_id) or parts[1].replace("-", " ").capitalize())
    return f"{screen} › {label}" if label else screen


MAX_START_CONTROLS = 3


def where_for(rows, book):
    """The screen control most of a slice's rows start from, by the book's started_from. A row
    that is itself a screen control counts 3 times. None when no row reaches a screen."""
    if not book:
        return None
    labels, starts = _book_starts(book)
    votes = {}
    for r in rows:
        b = r.get("book_id", "")
        if b.startswith("screen."):
            controls, weight = [b], 3
        else:
            controls = [c for c in starts.get(".".join(b.split("~")[0].split(".")[:2]), []) if c.startswith("screen.")]
            action = ".".join(b.split("~")[0].split(".")[:2])
            thing = set(action.split(".")[0].split("-"))
            rule = b.split(".r.", 1)[1] if ".r." in b else ""
            words = {w for w in re.split(r"[.~-]", rule) if len(w) > 3 and w not in thing}
            named = [c for c in controls if any(w in c.split(".")[-1] for w in words)]
            if not named:  # then the action's own verb: campaign-delete -> the Delete controls
                verb = {w for w in action.split(".")[-1].split("-") if len(w) > 3 and w not in thing}
                named = [c for c in controls if any(w in c.split(".")[-1] for w in verb)]
            # the control the rule's own words name; else every control, but only when there are
            # few, since an action started from many places names none of them on its own
            controls, weight = (named, 2) if named else ((controls, 1) if len(controls) <= MAX_START_CONTROLS else ([], 0))
        for c in controls:
            name = screen_name(c, labels)
            votes[name] = votes.get(name, 0) + weight
    return max(votes, key=votes.get) if votes else None  # a tie goes to the control the book lists first


def ticket_title(label, scope, where, what):
    """`Emails | Snippets | Snippet row menu › Rename | <what>`. The scope is left out when it
    repeats the feature, and the screen when no row reaches one."""
    scope_name = common.scope_title(scope) if scope else None
    if scope_name and label and scope_name.lower() == label.lower():
        scope_name = None
    return " | ".join(x for x in (label, scope_name, where, what) if x)


# a feature ticket's priority by how many of its work tickets are urgent: at least this many
FEATURE_PRIORITY_BY_URGENT = [(10, "urgent"), (5, "high"), (1, "medium"), (0, "low")]


def feature_priority(slices):
    """The feature ticket's priority, from the count of its work tickets that are urgent. Taking
    the highest child's priority would make nearly every feature urgent, which ranks nothing."""
    urgent = sum(1 for s in slices if common.ticket_priority(s.get("level", "main"), s["severity"]) == "urgent")
    return next(p for least, p in FEATURE_PRIORITY_BY_URGENT if urgent >= least)


def feature_label(feature):
    return common.ATLAS_FEATURE_OPTION.get(feature) or common.module_title(feature.split(".", 1)[-1])


def plan_feature_calls(feature, result, existing_rows, project_id, idempotency_prefix, gaps_by_id,
                       titles, update=False, book=None, group_title=None, rewrite=()):
    """{"creates": [...], "updates": [...], "text_changes": [...]} for one feature page: the feature ticket, and one work
    ticket per slice under it, titled `Feature | Scope | Screen › Control | What` (`ticket_title`).
    A ticket is matched by its Book id field (the feature id, or `slice.<id>`), so a rerun updates.
    A new feature ticket gets a priority from how many of its work tickets are urgent
    (`feature_priority`); a rerun leaves an existing one alone.
    With `group_title`, `feature` is `common.NO_FEATURE`: one group ticket by that title holds the
    slices whose rows name no feature, with no Feature option, owners or targets.
    Refuses (ShapeError) while any slice has no good title in `titles`, and names them."""
    missing = titles_todo(result["slices"], gaps_by_id, titles)
    if missing:
        raise ShapeError(f"{len(missing)} slice(s) of {feature} have no good title in titles.json: "
                         + ", ".join(m["slice"] for m in missing[:10])
                         + ". Run `sync_atlas.py titles --todo` and write them first")
    by_book_id = {common.ticket_book_id(r): r for r in existing_rows if common.ticket_book_id(r)}
    watchers = common.atlas_setting("ATLAS_WATCHERS")
    label = None if group_title else common.ATLAS_FEATURE_OPTION.get(feature)
    name = group_title or feature_label(feature)
    creates, updates, text_changes = [], [], []

    def file(want, book_id, parent, assignees):
        row = by_book_id.get(book_id)
        if row:
            diff = dict(changed_fields(row, want), **text_update(row, want["description"], rewrite, text_changes),
                        **people_fields(assignees, watchers, row))
            if diff:
                updates.append(dict(issue=row["key"], **diff))
            return row["key"]
        key = f"{idempotency_prefix}:{book_id}"
        item = dict(want, description=with_notes(want["description"]), team=common.ATLAS_TEAM_ID, idempotencyKey=key,
                    **people_fields(assignees, watchers))
        if parent:
            item["parent"] = parent
        creates.append(item)
        return new_key(key)

    rows_of = {s["slice"]: [gaps_by_id[g] for g in s["gaps"] if g in gaps_by_id] for s in result["slices"]}
    all_rows = [r for rs in rows_of.values() for r in rs]
    owners = [] if group_title else common.assignees_for([{"feature": feature}])
    top = {
        "project": project_id,
        "title": name,
        "description": tree_parent_description(result["slices"], titles,
                                               () if group_title else common.feature_targets(book, feature)),
        "customFields": _fields(ATLAS_BOOK_ID_FIELD=feature, ATLAS_FEATURE_FIELD=label,
                                ATLAS_AREA_FIELD=common.area_option_for(all_rows)),
    }
    if feature not in by_book_id:  # set once; a person may rank the feature by hand later
        top["priority"] = feature_priority(result["slices"])
    feature_ref = file(top, feature, None, owners)

    for s in sorted(result["slices"], key=lambda s: (common.feature_of(rows_of[s["slice"]]) or "", s["slice"])):
        book_id = common.book_id_of("slice", s["slice"])
        rows = rows_of[s["slice"]]
        status_key = common.status_for_slice(s["needs_pm"])
        want = {
            "project": project_id,
            "title": ticket_title(label or name, common.feature_of(rows),
                                  where_for(rows, book), titles[s["slice"]]),
            "description": slice_description(feature, s, gaps_by_id, book=book, plain=True),
            "priority": common.ticket_priority(s.get("level", "main"), s["severity"]),
            "customFields": _fields(ATLAS_BOOK_ID_FIELD=book_id, ATLAS_FEATURE_FIELD=label,
                                    ATLAS_SEVERITY_FIELD=common.ATLAS_SEVERITY_OPTION[s["severity"]],
                                    ATLAS_AREA_FIELD=common.area_option_for(rows)),
        }
        row = by_book_id.get(book_id)
        move_status = row is None or (update and status_moves(row, status_key))
        check_slice_shape(book_id=book_id, title=titles[s["slice"]], body=want["description"], has_project=True,
                          status=status_key if move_status else None, needs_pm=s["needs_pm"], title_has_id=False)
        if move_status:
            want["status"] = common.ATLAS_STATUS[status_key]
        if row is None:
            want["customFields"] += _fields(
                ATLAS_DEV_CATEGORY_FIELD=dev_category_for(s),
                ATLAS_CATEGORY_FIELD=common.ATLAS_CATEGORY_OPTION[common.category_for(rows)])
            links = common.book_links(sorted({common.book_page_of(book, r["book_id"]) or "unknown" for r in rows}), book)
            if links:
                want["links"] = links
        file(want, book_id, feature_ref, common.assignees_for(rows))
    return {"creates": creates, "updates": updates, "text_changes": text_changes}


def tree_batches(plan):
    """The tree plan as tool calls, parents before children: each create_issues call holds
    only items whose parent already exists or was made by an earlier call. Then the updates."""
    made, waiting, calls = set(), list(plan["creates"]), []
    while waiting:
        ready = [c for c in waiting if not PLACEHOLDER.fullmatch(c.get("parent") or "")
                 or PLACEHOLDER.fullmatch(c["parent"]).group(1) in made]
        if not ready:
            raise ShapeError("a planned ticket names a parent this plan never makes")
        for i in range(0, len(ready), CREATES_PER_CALL):
            calls.append({"tool": "create_issues", "args": {"issues": ready[i:i + CREATES_PER_CALL]}})
        made |= {c["idempotencyKey"] for c in ready}
        waiting = [c for c in waiting if c not in ready]
    for i in range(0, len(plan["updates"]), UPDATES_PER_CALL):
        calls.append({"tool": "update_issues", "args": {"updates": plan["updates"][i:i + UPDATES_PER_CALL]}})
    return calls


def fill_keys(call, results):
    """`call` with every parent placeholder swapped for the key Atlas gave that parent.
    `results` are earlier create_issues replies (their `results` lists hold {ref, key}).
    Refuses while a placeholder has no key yet, so a child is never filed with no parent."""
    keys = {r["ref"]: r["key"] for reply in results for r in reply.get("results", []) if r.get("key")}
    text = json.dumps(call)
    missing = sorted({m for m in PLACEHOLDER.findall(text) if m not in keys})
    if missing:
        raise ShapeError(f"no key yet for {missing[:5]}; send the earlier calls first")
    return json.loads(PLACEHOLDER.sub(lambda m: keys[m.group(1)], text))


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


# ---- one ticket, written by hand by any skill ---------------------------------------------
#
# A ticket is read first by someone who does not know the book (an AVP, a lead, a new dev).
# So the top of every ticket is plain words only: why it matters, what changes, how to tell it
# is done. Book ids, file paths and raw ids go in "For the developer" and the Book line, last.

TICKET_KINDS = {"build", "question"}
TITLE_MAX_CHARS = 70
WHY_MAX_WORDS = 50
ITEM_MAX_WORDS = 30
NOW_MAX_WORDS = 40
DETAILS_MAX_WORDS = 150
COMMENT_MAX_WORDS = 120
BODY_MAX_CHARS = 2500
RAW_ID = re.compile(r"\b(?:e_)?[0-9a-f]{20,}\b")
WHY_HEAD = "**Why it matters**"


def _words(text):
    return len((text or "").split())


def book_codes_in(text):
    """The book ids in text, such as `obj-lb-request.r.who-may` or `q.who-may`. A plain word
    or a two-part name like `e.g` is not one."""
    if common._id_shape is None:
        return []
    found = []
    for token in re.findall(r"[a-z][a-z0-9~.-]*\.[a-z0-9~.-]*[a-z0-9]", text or ""):
        shape = _id_shape_or_none(token)
        if shape and (shape not in ("thing", "action") or token.split(".")[0] in ("q", "dec", "chg", "feat", "slice")):
            found.append(token)
    return found


def plain_problems(where, text):
    """Why text is not plain enough for the top of a ticket, as a list (empty when it is)."""
    out = []
    if "`" in (text or ""):
        out.append(f"{where} has code in backticks; move it to details")
    codes = book_codes_in(text)
    if codes:
        out.append(f"{where} names book ids {codes[:3]}; say it in plain words and list the ids in book")
    if RAW_ID.search(text or ""):
        out.append(f"{where} holds a raw id; move it to details")
    if text:
        out += plain_english.problems(where, text)
    return out


def book_id_status(book, book_id):
    """The `status:` a book id carries in the book, "missing" when the book does not hold it.
    The book is read by write-prd's parse.py, the reader check.py's K03 uses, so an id a table row
    defines (a screen control, a screen text) is found as well as a page or a block."""
    B = common.parsed_book(book)
    if book_id not in B["defs"]:
        return "missing"
    for store in ("rules", "examples", "questions", "decisions", "proofs"):
        if book_id in B[store]:
            return B[store][book_id].get("status") or "present"
    page = B["pages"].get(B["defs"][book_id][0]) or {}
    return (page.get("status") if page.get("id") == book_id else None) or "present"


def check_ticket(t, book=None):
    """Refuses (raises ShapeError) a ticket someone who does not know the book could not read."""
    errors = []
    kind = t.get("kind")
    if kind not in TICKET_KINDS:
        errors.append(f"kind must be one of {sorted(TICKET_KINDS)}")
    title = t.get("title") or ""
    if not title or len(title) > TITLE_MAX_CHARS:
        errors.append(f"title must be 1 to {TITLE_MAX_CHARS} characters, is {len(title)}")
    errors += plain_problems("title", title)
    why = t.get("why") or ""
    if not why or _words(why) > WHY_MAX_WORDS:
        errors.append(f"why must say in 1 to {WHY_MAX_WORDS} words who it is for and what goes wrong "
                      f"for them, is {_words(why)}")
    errors += plain_problems("why", why)

    lists = {"done_when": (1, 4)}
    if kind == "build":
        lists["change"] = (1, 5)
    if kind == "question":
        lists["options"] = (2, 4)
        q = t.get("question") or ""
        if not q or _words(q) > ITEM_MAX_WORDS:
            errors.append(f"question must be 1 to {ITEM_MAX_WORDS} words")
        errors += plain_problems("question", q)
        lists["done_when"] = (0, 4)
    for name, (low, high) in lists.items():
        items = t.get(name) or []
        if not low <= len(items) <= high:
            errors.append(f"{name} must have {low} to {high} items, has {len(items)}")
        for i, item in enumerate(items):
            if _words(item) > ITEM_MAX_WORDS:
                errors.append(f"{name}[{i}] is {_words(item)} words, over {ITEM_MAX_WORDS}")
            errors += plain_problems(f"{name}[{i}]", item)

    now = t.get("now") or ""
    if _words(now) > NOW_MAX_WORDS:
        errors.append(f"now is {_words(now)} words, over {NOW_MAX_WORDS}")
    errors += plain_problems("now", now)
    details_words = sum(_words(d) for d in t.get("details") or [])
    if details_words > DETAILS_MAX_WORDS:
        errors.append(f"details are {details_words} words, over {DETAILS_MAX_WORDS}; long evidence "
                      "belongs in the repo, linked once")

    for bid in t.get("book") or []:
        if _id_shape_or_none(bid) is None:
            errors.append(f"book entry {bid!r} is not a book id")
        elif book:
            status = book_id_status(book, bid)
            if status in ("missing", "removed"):
                errors.append(f"book id {bid} is {status} in the book; the ticket would point at "
                              "something that is no longer true")
    if errors:
        raise ShapeError(f"{title or '(no title)'}: " + "; ".join(errors))


def ticket_body(t):
    lines = [WHY_HEAD, t["why"], ""]
    if t["kind"] == "build":
        lines.append("**What changes**")
        lines += [f"- {c}" for c in t["change"]]
    else:
        lines.append("**Question for the PM**")
        lines.append(t["question"])
        lines += [f"{chr(65 + i)}. {o}" for i, o in enumerate(t["options"])]
    lines.append("")
    done = t.get("done_when") or (["The PM answers with one letter in a comment."] if t["kind"] == "question" else [])
    lines.append("**Done when**")
    lines += [f"- {d}" for d in done]
    if t.get("now"):
        lines += ["", "**Where it stands**", t["now"]]
    if t.get("details"):
        lines += ["", "**For the developer**"] + [f"- {d}" for d in t["details"]]
    if t.get("book"):
        lines += ["", "**Book:** " + ", ".join(f"`{b}`" for b in t["book"])]
    return "\n".join(lines)


# ticket.json key -> the settings map its value must be a key of
TICKET_CHOICES = {
    "type": "ATLAS_CATEGORY_OPTION",
    "dev_category": "ATLAS_DEV_CATEGORY_OPTION",
    "severity": "ATLAS_SEVERITY_OPTION",
    "status": "ATLAS_STATUS",
}


def ticket_choices(t, create):
    """Each choice key of t, checked against product-book.json. A create fills every one: a
    question defaults to Dev Category Product and status awaiting-pm, a build to dev-todo, and
    a create with no type, or a build with no dev_category, is refused. An update sets only
    the keys t names, so a field a person changed is never reset to a default."""
    defaults = {"severity": "normal",
                "status": "awaiting-pm" if t.get("kind") == "question" else "dev-todo",
                "dev_category": "Product" if t.get("kind") == "question" else None}
    out, errors = {}, []
    for key, setting in TICKET_CHOICES.items():
        value = t.get(key) if (key in t or not create) else defaults.get(key)
        if value is None:
            if create and key in ("type", "dev_category"):
                errors.append(f"a new ticket needs {key}, one of {sorted(common.atlas_setting(setting))}")
            continue
        if value not in common.atlas_setting(setting):
            errors.append(f"{key} '{value}' is not one of {sorted(common.atlas_setting(setting))}")
            continue
        out[key] = value
    if errors:
        raise ShapeError(f"{t.get('title') or '(no title)'}: " + "; ".join(errors))
    return out


def ticket_call(t, book=None, row=None, rewrite=(), changes=None):
    """The one create_issues or update_issues call for ticket t. Team and project always come
    from product-book.json, never from t, so a ticket cannot land outside the app's project.
    A create sets every field the settings name: status, priority, the Book id, Severity, Area,
    Dev Category and Type fields, the feature's assignees, the watchers, and links to the book
    pages of its book ids. An update needs `row`, the ticket as read: `text_update` decides its text."""
    check_ticket(t, book=book)
    body = ticket_body(t)
    if len(body) > BODY_MAX_CHARS:
        raise ShapeError(f"{t['title']}: body is {len(body)} characters, over {BODY_MAX_CHARS}")
    create = not t.get("issue")
    if not create and row is None:
        raise ShapeError(f"{t['issue']}: an update replaces the ticket's text, so pass --existing with the ticket as read")
    picked = ticket_choices(t, create)
    item = {"title": t["title"], "project": common.atlas_setting("PM_LOOP_PROJECT_ID")}
    item.update({"description": with_notes(body)} if create else text_update(row, body, rewrite, [] if changes is None else changes))
    for k in ("priority", "parent"):
        if t.get(k):
            item[k] = t[k]
    if "status" in picked:
        item["status"] = common.ATLAS_STATUS[picked["status"]]
    area = common.ATLAS_AREA_OPTION_BY_PART.get(t["part"]) if t.get("part") else None
    fields = _fields(
        ATLAS_BOOK_ID_FIELD=t.get("book_id"),
        ATLAS_SEVERITY_FIELD=common.ATLAS_SEVERITY_OPTION[picked["severity"]] if "severity" in picked else None,
        ATLAS_AREA_FIELD=area,
        ATLAS_DEV_CATEGORY_FIELD=common.ATLAS_DEV_CATEGORY_OPTION[picked["dev_category"]] if "dev_category" in picked else None,
        ATLAS_CATEGORY_FIELD=common.ATLAS_CATEGORY_OPTION[picked["type"]] if "type" in picked else None)
    if fields:
        item["customFields"] = fields
    if not create:
        return {"tool": "update_issues", "args": {"updates": [dict(item, issue=t["issue"])]}}
    assignees = common.assignees_for([{"feature": t["feature"]}]) if t.get("feature") else []
    item.update(people_fields(assignees, common.atlas_setting("ATLAS_WATCHERS")))
    if book and t.get("book"):
        pages = sorted({p for p in (common.book_page_of(book, b) for b in t["book"]) if p})
        links = common.book_links(pages, book)
        if links:
            item["links"] = links
    key = t.get("key") or slugify(t["title"])[:60]
    return {"tool": "create_issues", "args": {"issues": [dict(
        item, team=common.atlas_setting("ATLAS_TEAM_ID"), idempotencyKey=f"ticket:{key}")]}}


def ticket_left_out(t, call):
    """The fields a create leaves unset, in plain words, so the caller sees them before the call."""
    if call["tool"] != "create_issues":
        return []
    item = call["args"]["issues"][0]
    names = {f["field"] for f in item.get("customFields", [])}
    out = [f"field '{common.atlas_setting(c)}': {why}" for c, why in (
        ("ATLAS_BOOK_ID_FIELD", "add book_id"), ("ATLAS_AREA_FIELD", "add part, a book part with an Area"))
        if common.atlas_setting(c) not in names]
    if not item.get("assignees"):
        out.append("assignees: add feature, one atlas.assignees_by_feature names")
    return out


def cmd_ticket(args):
    try:
        t = read_json(args.ticket)
        rows = read_json(args.existing) if args.existing else []
        changes = []
        call = ticket_call(t, book=args.book, row=next((r for r in rows if r.get("key") == t.get("issue")), None),
                           rewrite=keys_named(args.rewrite), changes=changes)
        say_text_changes(changes)
        for line in ticket_left_out(t, call):
            print(f"left out: {line}", file=sys.stderr)
        print(json.dumps(call, indent=2))
    except ShapeError as e:
        sys.exit(f"refused: {e}")


def comment_call(issue, text):
    """A progress comment: short. Long evidence lives in the repo and is linked once."""
    if _words(text) > COMMENT_MAX_WORDS:
        raise ShapeError(f"comment is {_words(text)} words, over {COMMENT_MAX_WORDS}. Put the result "
                         "in the ticket's 'Where it stands' line and the evidence in the repo")
    found = plain_english.problems("comment", text)
    if found:
        raise ShapeError("; ".join(found))
    return {"tool": "create_comments", "args": {"comments": [{"issue": issue, "body": text}]}}


def cmd_comment(args):
    with open(args.text_file, encoding="utf-8") as fh:
        text = fh.read().strip()
    try:
        print(json.dumps(comment_call(args.issue, text), indent=2))
    except ShapeError as e:
        sys.exit(f"refused: {e}")


# ---- keeping the project's tickets true -----------------------------------------------------

CLOSED = {"completed", "canceled"}
REWRITE_HELP = ("ticket keys, comma separated, or all: send a new text that would lose a line of a ticket whose text "
                "is not the version this script wrote, once a person has read those lines")


def _key_of(ref):
    return ref.get("key") if isinstance(ref, dict) else ref


def audit_tickets(rows, book=None):
    """What is wrong with the team's tickets, and the calls that fix what can be fixed safely.

    `rows` are the team's tickets as list_issues returns them, with fields description,
    project and parent. Returns {"problems": [{key, problems}], "calls": [...]}. Only a move
    into the app's project is printed as a call: every other problem needs a person or a
    rewrite through `ticket`."""
    project = common.atlas_setting("PM_LOOP_PROJECT_ID")
    children = {}
    for r in rows:
        if r.get("parent"):
            children.setdefault(_key_of(r["parent"]), []).append(r)
    problems, moves = [], []
    for r in rows:
        found = []
        desc = stored_text(r.get("description"))
        desc = r["description"].get("head", "") if desc is None else desc  # a long text comes back as {length, sha256, head}
        if _project_of(r) != project:
            found.append("not in the app's project")
            moves.append({"issue": r["key"], "project": project})
        lines = [_bare(ln) for ln in desc.splitlines()]
        if r.get("statusCategory") not in CLOSED and _bare(WHY_HEAD) not in lines:
            found.append("not in the ticket shape; rewrite it through `sync_atlas.py ticket`")
        if book and r.get("statusCategory") not in CLOSED:
            line = next((ln for ln in lines if ln.startswith("Book:")), "")
            for bid in re.findall(r"[\w-]+(?:\.[\w-]+)+", line):
                status = book_id_status(book, bid)
                if status in ("missing", "removed"):
                    found.append(f"points at {bid}, which is {status} in the book")
        kids = children.get(r["key"], [])
        if kids and r.get("statusCategory") not in CLOSED and all(k.get("statusCategory") in CLOSED for k in kids):
            found.append(f"all {len(kids)} children are closed but this parent is still open")
        if found:
            problems.append({"key": r["key"], "problems": found})
    calls = [{"tool": "update_issues", "args": {"updates": moves[i:i + UPDATES_PER_CALL]}}
             for i in range(0, len(moves), UPDATES_PER_CALL)]
    return {"problems": problems, "calls": calls}


def cmd_audit(args):
    print(json.dumps(audit_tickets(read_json(args.tickets), book=args.book), indent=2))


def keys_named(rewrite):
    """The ticket keys in a `--rewrite` value, or {"all"}."""
    return {key.strip() for key in (rewrite or "").split(",") if key.strip()}


def cmd_plan(args):
    # The book is always read. A caller that names no --book gets the app's own, so every Book line
    # names the page that defines its id, read from the book (#296), and never `unknown`.
    args.book = args.book or common.book_folder()
    result = read_json(args.slices_json) if args.slices_json else None
    if result is None:
        sys.exit("pass --slices-json (output of slices_for.py)")
    say_too_big(result)
    not_live = common.settings_not_live(read_json(args.live_fields))
    if not_live:
        sys.exit("refused: product-book.json names what the tracker does not hold now. Fix the settings "
                 "(SETTINGS.md), then plan again:\n  " + "\n  ".join(not_live))
    existing = read_json(args.existing) if args.existing and os.path.isfile(args.existing) else []
    all_gap_rows = common.gaps_rows(args.work)
    gaps_by_id = {r["id"]: r for r in all_gap_rows}
    if args.book:
        # an edge ticket of a feature still at depth small is not filed yet (write-prd levels.py)
        depths = common.levels.feature_depths(args.book)
        result = dict(result, slices=[s for s in result["slices"] if s.get("level") != "edge" or all(
            common.levels.edge_open(gaps_by_id[g], depths) for g in s["gaps"] if g in gaps_by_id)])
    try:
        # The "fix-group:" key prefix stays: tickets already filed carry it, and a retry must match.
        plan = plan_calls(result["module"] or args.module, result, existing, args.project_id,
                          args.idempotency_prefix or f"fix-group:{result['module'] or args.module}",
                          gaps_by_id, update=args.update, book=args.book, rewrite=keys_named(args.rewrite))
    except ShapeError as e:
        sys.exit(f"refused: {e}")
    say_text_changes(plan["text_changes"])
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
by `skills/dev-loop/scripts/sync_atlas.py decision`.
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
            "option the decider saw, joined by ' | ' (or by '; ' when no option holds a ';'), with --options."
        )
    options = args.options.strip()
    if not any(answer in r for r in md.option_readings(options)):   # a cell may read two ways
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


def titles_path(args):
    return args.titles or os.path.join(args.work, "gaps", "titles.json")


def read_titles(path):
    return read_json(path) if os.path.isfile(path) else {}


def feature_result(args, feature=None):
    """The slices of one feature page, or with `common.NO_FEATURE` the slices whose rows name none."""
    feature = feature or args.feature
    slices_for = __import__("slices_for")
    grouped = (common.slices_with_no_feature(args.work) if feature == common.NO_FEATURE
               else common.slices_in_feature(args.work, feature))
    return say_too_big(slices_for.to_result(feature, grouped, book=args.book))


def no_feature_refusal(work):
    """The refusal text while some slices' rows name no feature, or None. A per-feature plan never
    visits those slices, so without this they would get no ticket and nobody would know."""
    lost = common.slices_with_no_feature(work)
    if not lost:
        return None
    rows = sorted(r["id"] for rs in lost.values() for r in rs)
    return (f"{len(rows)} confirmed gap row(s) in {len(lost)} slice(s) name no feature, so no feature plan "
            "files them (scan-gaps check R3 lists them): " + ", ".join(rows[:10])
            + (f", and {len(rows) - 10} more" if len(rows) > 10 else "")
            + ". Confirm them again with scan-gaps to give each a feature, or pass "
              "--no-feature-group \"<name>\" to file them under one ticket by that name")


def say_too_big(result):
    """Print each slice slices_for.py set aside as too big, so nobody wonders why it has no ticket.
    Returns the result, so a command can wrap the call that read it."""
    for t in result.get("too_big", []):
        print(f"{t['slice']}: {common.too_big_words(t['rules'])}", file=sys.stderr)
    return result


def cmd_plan_feature(args):
    not_live = common.settings_not_live(read_json(args.live_fields))
    if not_live:
        sys.exit("refused: product-book.json names what the tracker does not hold now. Fix the settings "
                 "(SETTINGS.md), then plan again:\n  " + "\n  ".join(not_live))
    existing = read_json(args.existing) if args.existing and os.path.isfile(args.existing) else []
    refusal = no_feature_refusal(args.work)
    if refusal and not args.no_feature_group:
        sys.exit(f"refused: {refusal}")
    gaps_by_id = {r["id"]: r for r in common.gaps_rows(args.work)}
    titles = read_titles(titles_path(args))
    try:
        plan = plan_feature_calls(args.feature, feature_result(args), existing, args.project_id,
                                  args.idempotency_prefix or f"feature:{args.feature}", gaps_by_id,
                                  titles, update=args.update, book=args.book, rewrite=keys_named(args.rewrite))
        if refusal:
            group = plan_feature_calls(common.NO_FEATURE, feature_result(args, common.NO_FEATURE), existing,
                                       args.project_id, f"feature:{common.NO_FEATURE}", gaps_by_id, titles,
                                       update=args.update, book=args.book, group_title=args.no_feature_group,
                                       rewrite=keys_named(args.rewrite))
            plan = {k: plan[k] + group[k] for k in ("creates", "updates", "text_changes")}
        say_text_changes(plan["text_changes"])
        print(json.dumps(tree_batches(plan), indent=2))
    except ShapeError as e:
        sys.exit(f"refused: {e}")


def cmd_titles(args):
    titles = read_titles(titles_path(args))
    if args.check:
        bad = {sid: title_problems(t) for sid, t in titles.items() if title_problems(t)}
        for sid, probs in bad.items():
            print(f"{sid}: {titles[sid]!r}: " + "; ".join(probs))
        sys.exit(1 if bad else 0)
    gaps_by_id = {r["id"]: r for r in common.gaps_rows(args.work)}
    print(json.dumps(titles_todo(feature_result(args)["slices"], gaps_by_id, titles), indent=2))


def cmd_fill(args):
    try:
        print(json.dumps(fill_keys(read_json(args.call), [read_json(r) for r in args.results]), indent=2))
    except ShapeError as e:
        sys.exit(f"refused: {e}")


def cmd_names(args):
    path = common._settings.find()
    if path is None:
        sys.exit("no product-book.json found in this folder or above it")
    with open(path, encoding="utf-8") as fh:
        text = fh.read()
    new, left = common.ids_to_names(text, [read_json(r) for r in args.reads])
    if new != text:
        with open(path, "w", encoding="utf-8") as fh:
            fh.write(new)
    print(f"{path}: {'ids moved to names' if new != text else 'no id had a name in the reads'}")
    if left:
        sys.exit("still ids, so save the read that names each one and run again:\n" + "\n".join("  - " + x for x in left))


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)

    p = sub.add_parser("plan", help="book -> Atlas: print the calls to create/update issues")
    p.add_argument("--work", required=True)
    p.add_argument("--book",
                    help="the book path (not <work>); default: folders.book in product-book.json. "
                         "Each ticket's Book line and links name the page that defines each id, and a PM "
                         "question's 'book's answer' option reads the live decision file (#841, #845). "
                         "With no book at all, the Book line says `unknown` and the option is the gap "
                         "row's own words, unlabeled.")
    p.add_argument("--module")
    p.add_argument("--slices-json", required=True, help="output of slices_for.py")
    p.add_argument("--project-id", required=True)
    p.add_argument("--existing",
                    help="the project's tickets as the list tool returns them, read with "
                         "fields description, customFields and project, whole (`fullValues`)")
    p.add_argument("--live-fields", required=True,
                   help="the tracker's custom-fields read for the team (every page, as one reply or a list); "
                        "every field and option name in product-book.json must be live in it")
    p.add_argument("--idempotency-prefix")
    p.add_argument("--update", action="store_true",
                    help="also move an existing ticket's status, while it is still one plan "
                         "sets on its own -- see the module docstring")
    p.add_argument("--rewrite", help=REWRITE_HELP)
    p.set_defaults(func=cmd_plan)

    f = sub.add_parser("plan-feature", help="book -> Atlas, by feature: the feature ticket and a work ticket per slice under it")
    f.add_argument("--work", required=True)
    f.add_argument("--book", required=True)
    f.add_argument("--feature", required=True, help="a feature page id, such as feat.emails")
    f.add_argument("--project-id", required=True)
    f.add_argument("--existing", help="the project's tickets as the list tool returns them, read with "
                                      "fields description, customFields and project, whole (`fullValues`)")
    f.add_argument("--live-fields", required=True)
    f.add_argument("--titles", help="the slice titles file; default <work>/gaps/titles.json")
    f.add_argument("--idempotency-prefix")
    f.add_argument("--update", action="store_true")
    f.add_argument("--no-feature-group", metavar="NAME",
                   help="file the slices whose rows name no feature under one ticket by this name, instead "
                        "of refusing; their titles come from `titles --feature no-feature`")
    f.add_argument("--rewrite", help=REWRITE_HELP)
    f.set_defaults(func=cmd_plan_feature)

    ti = sub.add_parser("titles", help="the feature's slices with no good title, or --check the titles file")
    ti.add_argument("--work", required=True)
    ti.add_argument("--book")
    ti.add_argument("--feature", help="a feature page id, or no-feature for the slices whose rows name none")
    ti.add_argument("--titles")
    ti.add_argument("--check", action="store_true")
    ti.set_defaults(func=cmd_titles)

    fl = sub.add_parser("fill", help="swap parent placeholders in one call for the keys earlier calls returned")
    fl.add_argument("--call", required=True, help="one call from plan-feature, as JSON")
    fl.add_argument("--results", nargs="+", required=True, help="the replies of the earlier create_issues calls")
    fl.set_defaults(func=cmd_fill)

    t = sub.add_parser("ticket", help="one ticket by hand: print its create or update call, or refuse")
    t.add_argument("--ticket", required=True, help="the ticket as JSON; the fields are in the module docstring")
    t.add_argument("--book", help="the book path; when given, every book id must still be live there")
    t.add_argument("--existing", help="for an update: rows from the list tool, whole (`fullValues`), one of them this ticket")
    t.add_argument("--rewrite", help=REWRITE_HELP)
    t.set_defaults(func=cmd_ticket)

    c = sub.add_parser("comment", help="a short progress comment: print its call, or refuse")
    c.add_argument("--issue", required=True)
    c.add_argument("--text-file", required=True)
    c.set_defaults(func=cmd_comment)

    a = sub.add_parser("audit", help="list what is wrong with the team's tickets, and print the project moves")
    a.add_argument("--tickets", required=True,
                   help="the team's tickets as list_issues returns them, with fields description, project and parent")
    a.add_argument("--book", help="the book path; when given, a Book line naming a removed id is listed")
    a.set_defaults(func=cmd_audit)

    d = sub.add_parser("decision",help="Atlas -> book: write a decision file from a PM answer")
    d.add_argument("--book", required=True)
    d.add_argument("--slice", required=True)
    d.add_argument("--question", required=True, help="q.<id>")
    d.add_argument("--pm", required=True)
    d.add_argument("--answer-file", required=True)
    d.add_argument("--title")
    d.add_argument("--question-text")
    d.add_argument("--options", default="",
                   help="every option the decider saw, joined by ' | ' or '; ' (read by write-prd's "
                        "md.split_options, the one options reader). Required: a decision "
                        "block with no `options:` fails check K05")
    d.add_argument("--changes", default="",
                   help="comma-separated row ids this choice changes (check R16). Empty is "
                        "allowed; it is never guessed")
    d.add_argument("--reason")
    d.add_argument("--slug")
    d.add_argument("--date", required=True)
    d.add_argument("--force", action="store_true")
    d.set_defaults(func=cmd_decision)

    n = sub.add_parser("names", help="put the board's names in product-book.json where a setting still holds an id")
    n.add_argument("--reads", nargs="+", required=True,
                   help="the team's fetch_statuses and fetch_custom_fields replies, saved as files (every page)")
    n.set_defaults(func=cmd_names)

    args = ap.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
