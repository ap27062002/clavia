#!/usr/bin/env python3
"""The proof rows of one feature, written into the book's proof rows (data/proofs.json) from the book alone
(rules, examples, journeys), before any code.

    python3 feature_proofs.py list <book> --feature feat.<page> [--slice <slice dir>]
    python3 feature_proofs.py check <book> --feature feat.<page> [--slice <slice dir>]
                                                                      exit 1 when a blocking check fires
    python3 feature_proofs.py check <book> --all                      JSON: rules and targets with no row, per feature
    python3 feature_proofs.py agree <book> --feature feat.<page> --review <review file> [--slice <slice dir>]
                                                                      draft rows become agreed, once check passes

--slice asks only the rules of the feature that one slice touches (prove's slice_ids: its chg.md, its cases.md
rows and the rules they reach) and the rows that prove them. A feature with 200 rules and no rows once stopped
every slice of 2 rules (#268). The slice's rows are agreed alone; the rest of the feature waits for its own run.
--slice never asks more than the whole-feature check: a press in any row of the feature counts for P29. It refuses
a folder with no chg.md, and a slice that touches no rule of the feature, so it never passes on nothing.

`list` prints what the proof writer writes from: every rule of the feature that needs a row, with its sentence
and its examples (given, when, then), every target the feature page names under "5. Targets", with its number
and how it is measured, and every journey step that runs one of the feature's actions (must be seen). It never
writes a row: an agent judges the setup, the action and the expected.

A rule needs a row when its feature is this feature, its page is not removed, the rule's status is today or
decided (an unknown or conflict rule waits for its question), and the rule's level is open for the feature
(levels.py: main always; edge once the feature's depth is not small). prove's needs_row holds this test. A rule's
feature is the one its block names (`feature:`, when a feature adds the rule on an action page homed in another
feature), else its action page's home feature (K78), else, for a rule on a thing page (project.r.who-may), the
home of that thing's actions. levels.feature_of_block holds this; every step reads it there.

A target needs a row when the feature page names it under "5. Targets" and the book's Targets table defines it.
A target names no rule, so its row proves the target alone, or the target with the rules it rests on.

A row belongs to a feature when an id in its `proves` cell maps to that feature (levels.feature_of_block), or is
a target the feature page names.

Checks:
  P20  every rule of the feature that needs a row has one (its id in a row's proves, or the rule a ripple or
       part-way row in proves names)
  P21  every row of the feature has an expected you can see (screen: or stored:), a fail if: part, and no word
       nobody can check (common.expected_faults)
  P22  the oracle cell names exactly the kinds of parts in expected
  P23  every proves id is defined in the book, one of them is a rule or a target, and the status is draft or
       agreed
  P24  an agreed row's source holds the agreed hash `agree` wrote (prove's agreed_hash: the row's setup, action,
       expected and oracle, and the sentences of the rules it proves), and it matches now; a row or a rule that
       changed after the row was agreed makes the row stale
  P25  every screen. id a row's action names has a states row for normal, empty, error and deleted-item in the
       book's data/states.json (screen, state, rows; or na: <why> with no rows), naming proof rows of the book. A screen of another
       feature (its controls start only live actions of other features, one with a rule that needs a row now)
       is left out
  P26  every target the feature page names under "5. Targets" has a row (its id in a row's proves)
  P27  a rule whose result the book's links say is seen somewhere has a row that looks there (where_seen; never
       the rule's words): a rule seen on a screen needs a row whose action opens that screen and whose expected
       has a screen: part; a rule whose value leaves the app needs a row that names its reader by an actor id in
       a part, with a fail if: part (reads_as_reader)
  P28  every screen. id a row's action names has a long-content states row, and its proof rows read the screen
       at 2 widths at least, in px. Its own id, apart from P25, so a book written before it fails P28 only
  P29  every screen control that starts an action of the feature (a control id in the action page's started_from)
       is pressed by a row: the row's action names the control id as a whole id, or the control's screen id and a
       press verb (presses, clicks, taps, picks, chooses) right before the control's words. Only an action with a
       rule that needs a row now is asked
  P30  every action of the feature that starts from a screen control a person uses (not "On load" or "Timer")
       and writes a free-text field (text, long text, string, markdown, whose meaning gives no fixed format, time
       zone or number range and does not say a run writes it) has a row that types 60 characters or more without
       a pause into that field on that screen ("types a 64-character title without a pause") and reads that
       field back after a reload. The row names the field by its id or name in both places. Only an action with
       a rule that needs a row now is asked (#326)

The rows live in <book>/data/proofs.json and their runs in data/runs.json. This script reads and changes them only
through write-prd's proofs_page.py and data.py. A book with no proof rows has none yet; rows never change the
build (write-prd K36). The writer adds rows with `data.py set`, and `list` only lists.

`agree` needs the fresh reviewer's file (--review): kind proof-review, status done, slice: this feature, a
reviewed_by, a section 2 row for every row it agrees (the wrong build tried, and how the setup forces the
condition the row claims; agree checks only that both cells are filled, not that the words are right), and
rounds as the plugin's scripts/review_rounds.py says (the one rule for a review's rounds): a
round from 1 to LAST_ROUND with the earlier rounds kept beside it, and no blocking finding. In the last round, a
blocking finding the main session handed to the person under "Open findings" (with the id of its row in
<book>/data/findings.json) does not block: agree names it. It runs every check but P24 (a review is how a stale row
is agreed again), then sets the feature's rows to agreed with agreed {by: the review's reviewed_by, date: today,
hash}. Then it moves the review and its rounds into agreed/ (review_rounds.close), so the next
review starts at round 1. A row whose hash is new (a new row, a row from the old slice lock, or one whose test or
rules changed) is agreed today and its runs are removed from data/runs.json, so its `last run` is `not run`: its
old pass was for another expected. Its `test case` is kept.
With --slice, the hash uses the new rule sentences in that slice's chg.md section 3 (a decision changed them; the
book gets them at write-back). prove's slice_proofs calls a row stale for that slice until it is agreed this way.

doctor-prd's make_health.py calls features_to_write() for /next-step's `proofs` step.
"""
import argparse
import datetime
import importlib.util
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
from common import (field_faults, BOOK_SCRIPTS, as_list, data, expected_faults, ids_in, md, parse, parts, prove, read,  # noqa: E402
                    read_book_rows, shape, unquoted)

sys.path.insert(0, BOOK_SCRIPTS)
import levels  # noqa: E402  (write-prd)
from ids import action_of  # noqa: E402  (write-prd)
from parse import OUTSIDE_NOT_CASES, OUTSIDE_VALUE_CASES, live_actions, sections  # noqa: E402  (write-prd)


def _load(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


PLUGIN_SCRIPTS = os.path.join(BOOK_SCRIPTS, "..", "..", "..", "..", "scripts")
# review-pack owns the "Open findings" header (make-decisions uses it too); a finding's id is its row in
# <book>/data/findings.json; review_rounds.py holds the one rule for a review's rounds (cap, hand-off in the last round, start again)
_review_pack = _load("review_pack_common", os.path.join(BOOK_SCRIPTS, "..", "..", "..", "review-pack", "scripts", "common.py"))
OPEN_FINDINGS, OPEN_FINDINGS_HEADER = _review_pack.OPEN_FINDINGS, _review_pack.OPEN_FINDINGS_HEADER
review_rounds = _load("review_rounds", os.path.join(PLUGIN_SCRIPTS, "review_rounds.py"))
# decide-cases owns the one test of whether a slice is light (risk_of); a light slice gets one proof review round
decide_cases = _load("decide_cases_common_for_proofs", os.path.join(BOOK_SCRIPTS, "..", "..", "..", "decide-cases", "scripts", "common.py"))
FINDING_ID = re.compile(r"\bF-\d{4}-\d{2}-\d{2}-\w+\b")
LAST_ROUND = 2   # the proof review runs at most 2 rounds; then an open blocking finding goes to the person
LIGHT_LAST_ROUND = 1   # a light slice (decide-cases risk_of) gets one review round (rounds follow risk, 2 December 2026)
HAND_HOW = "hand it to the person under 'Open findings', with the id of its row in data/findings.json"
# the review's section 2 column that says how each row's setup reaches the exact condition it claims (#280)
FORCES = "how the setup forces it"
# words that leave a section 2 cell blank; agree can check only that a cell is filled, never that its words are right
BLANK = ("", "n/a", "na", "-", "none", "todo", "tbd", "?")

ROW_STATUSES = ("draft", "agreed")
STATES = ("normal", "empty", "error", "deleted-item")
LONG = "long-content"
# a long-content row reads the screen at 2 widths at least, named in px ("at 1280 px and 390 px wide")
WIDTH = re.compile(r"\b(\d{3,4}) ?px\b")
ACTOR_ID = re.compile(r"(?<![\w.])actor\.[a-z][a-z0-9]*(?:-[a-z0-9]+)*")
SOURCE_FROM_BOOK = "n/a: written from the book"
SCREEN_ID = re.compile(r"(?<![\w.])screen\.[a-z][a-z0-9]*(?:-[a-z0-9]+)*")
FEATURE_CHECKS = [("P20", "every rule of the feature that needs a row has one"),
                  ("P21", "every row has an expected you can see, a fail if: part, and no word nobody can check"),
                  ("P22", "the oracle cell names exactly the kinds of parts in expected"),
                  ("P23", "every proves id is in the book, one is a rule or a target, and the status is from the list"),
                  ("P24", "an agreed row's agreed hash matches the row and its rule sentences now"),
                  ("P25", "every screen a row names has its normal, empty, error and deleted-item states rows"),
                  ("P26", "every target the feature page names has a row"),
                  ("P27", "a rule whose result is seen on a screen or outside the app has a row that looks there"),
                  ("P28", "every screen a row names has its long-content states row, read at 2 widths"),
                  ("P29", "every screen control that starts an action of the feature is pressed by a row"),
                  ("P30", "every action that writes a text field from a screen has a row that types 60 characters "
                          "without a pause and reads them back after a reload")]
# the case kinds that say a value leaves the app (write-prd CASES.md): its rule's row reads it as its reader gets it
OUTSIDE_KINDS = {"outside"} | OUTSIDE_VALUE_CASES | OUTSIDE_NOT_CASES
# P30: a row types a long value with no pause, the way a fast typist does ("types a 64-character title without a
# pause"), and reads it back after a reload. A test that pauses, or types a short word, never drops a key
FAST_TYPED = 60
# a typing clause: "types" up to the next comma, semicolon, sentence end or "and" ("types the 64-character title
# without a pause"; "types 64 characters into the title box")
TYPING = re.compile(r"\btyp(?:e|es|ed|ing)\b(.*?)(?=[,;]|\.(?:\s|$)|\band\b|$)", re.I)
COUNT = re.compile(r"\b(\d+)[- ]characters?\b", re.I)
NO_PAUSE = re.compile(r"\b(?:without|with no|no)\s+(?:a\s+|any\s+)?(?:pause|delay|wait)s?\b", re.I)
RELOAD = re.compile(r"\b(?:reload|refresh)(?:es|s|ed|ing)?\b", re.I)
NOT_BEFORE = re.compile(r"(?:\b(?:not|no|never|without)|n't)\s+(?:\w+\s+){0,2}$", re.I)
# a field type cell that holds typed words: text, long text, string, text (markdown), rich text, markdown
TEXT_TYPE = re.compile(r"\b(?:text|string|markdown)\b", re.I)
# P30 asks only where a person types free words. The book has no column that says a field's format or who writes
# it, so P30 reads the two places that say it today. (1) A control's words: write-prd's readers label a start with
# no click "On load" or "Timer", and nobody types there. (2) A field's meaning cell: a text field that holds a clock
# or date format (`HH:MM`, `yyyy-MM-dd`), a time zone, a number from a range ("1 to 28", but not a length like
# "1 to 80 characters") or what a run or job did is not free words. A meaning that says a person writes the field
# keeps it free words.
NO_PERSON_START = re.compile(r"^\s*(?:on load|timer)\b", re.I)
DATE_PART = r"(?:HH|hh|mm|ss|YYYY|yyyy|YY|yy|MM|DD|dd)"
FIXED_SHAPE = re.compile(rf"\b{DATE_PART}(?:[:/.-]{DATE_PART})+\b|\btime ?zone\b|"
                         r"\b\d+ to \d+\b(?! ?(?:characters|letters|words))")
SYSTEM_WRITES = re.compile(r"\b(?:the|a|each|every|the last) (?:run|job)\b|\brunner\b|"
                           r"\b(?:filled|written|set) by the (?:system|app|server|run|runner|job|timer)\b", re.I)
PERSON_WRITES = re.compile(r"\b(?:a person|people|the user|a user)\b.{0,20}\b(?:writes?|types?|gives?|enters?)\b|"
                           r"\btyped\b", re.I)


def free_text(field):
    """True when a person can type free words into this field: its type cell holds typed words (TEXT_TYPE), and its
    meaning cell gives no fixed shape (FIXED_SHAPE) and does not say a run or the system writes it (SYSTEM_WRITES),
    unless it also says a person writes it (PERSON_WRITES)."""
    if not TEXT_TYPE.search(field.get("type", "")):
        return False
    meaning = field.get("meaning", "")
    if FIXED_SHAPE.search(meaning):
        return False
    return not SYSTEM_WRITES.search(meaning) or bool(PERSON_WRITES.search(meaning))


# a rule id inside a field's meaning cell: the action is the part before ".r."
RULE_IN_MEANING = re.compile(r"\b([a-z0-9-]+\.[a-z0-9-]+)\.r\.[a-z0-9-]+")


def typed_by(field, action):
    """True unless the field's meaning says this action writes the field with no person typing it. A meaning
    often names each writer in its own clause, split by ';', with its rule id ("a person may type any name over it
    (task.rename.r.sets-the-name); and adding a task fills it from the project's next number
    (task.create.r.project-active)"). When clauses name this action's rules, and none of them says a person
    writes or types (PERSON_WRITES), the action fills the field itself: nobody types 60 characters into it there,
    so no honest P30 row exists. An action no clause names keeps P30."""
    mine = [c for c in (field.get("meaning", "")).split(";")
            if any(m.group(1) == action for m in RULE_IN_MEANING.finditer(c))]
    return not mine or any(PERSON_WRITES.search(c) for c in mine)


def feature_rules(B, feature):
    """The rule ids whose feature is this feature page (levels.feature_of_block: the rule's own `feature:`,
    else its action's home)."""
    pages = levels.feature_pages(B)
    return {rid for rid in B["rules"] if levels.feature_of_block(B, rid, pages) == feature}


def feature_actions(B, feature):
    """The live action ids whose home feature is this feature page, and the live actions that hold a rule of
    this feature (a feature may add a rule on an action page homed in another feature)."""
    held = {action_of(rid) for rid in feature_rules(B, feature)}
    return sorted(a for a, x in live_actions(B).items()
                  if ".".join((x.get("feature") or "").split(".")[:2]) == feature or a in held)


def rule_title(d):
    m = re.search(rf"^#### {re.escape(d['id'])} · (.*)$", d.get("_text", ""), re.M)
    return m.group(1).strip() if m else ""


def rules_needing_rows(B, feature, only=None):
    """{rule id: rule block} of this feature that need a row (prove's needs_row). A rule's feature is
    levels.feature_of_block: the rule's own `feature:`, else its action's home, else, for a thing rule with no
    action, the home of its thing's actions. So a rule a feature adds on an action page homed in another feature
    is this feature's to prove, and so is a rule on a thing page (#282). `only`: the ids one slice touches
    (--slice); then only the rules among them."""
    pages = levels.feature_pages(B)
    return {rid: B["rules"][rid] for rid in sorted(feature_rules(B, feature))
            if (only is None or rid in only) and prove.needs_row(B, rid, pages)}


def targets_needing_rows(B, feature):
    """{target id: its Targets row} for each target the feature page names under "5. Targets"."""
    return {t: B["targets"][t] for t in B["feature_targets"].get(feature, []) if t in B["targets"]}


rules_of_row = prove.rules_of_row
rule_sentence = prove.rule_sentence


def rows_of_feature(B, rows, feature, only=None):
    """{proof id: row} whose proves maps to this feature, or names a target the feature page names. `only`: the
    ids one slice touches (--slice); then only the rows whose proves names one of them, or a rule one reaches."""
    pages = levels.feature_pages(B)
    mine = set(B["feature_targets"].get(feature, []))
    out = {pid: r for pid, r in rows.items()
           if any(i in mine or levels.feature_of_block(B, i, pages) == feature for i in as_list(r.get("proves")))}
    if only is None:
        return out
    return {pid: r for pid, r in out.items() if (set(as_list(r.get("proves"))) | set(rules_of_row(B, r))) & set(only)}


def missing_rules(B, rows, feature, only=None):
    """The rule ids of the feature that need a row and have none (P20)."""
    have = {rid for r in rows_of_feature(B, rows, feature).values() for rid in rules_of_row(B, r)}
    return sorted(rid for rid in rules_needing_rows(B, feature, only) if rid not in have)


def listed(v):
    """A list cell or key, read as a list: front matter gives a list, a rule block gives '[a, b]'."""
    return [str(x).strip() for x in v] if isinstance(v, list) else md.as_list(v)


def screen_of(B, sid):
    """The screen id a screen. or control id sits on, or None when the screens page has no such screen."""
    bits = (sid or "").strip().split(".")
    return next((".".join(bits[:n]) for n in range(len(bits), 1, -1) if ".".join(bits[:n]) in B["screens"]), None)


def where_seen(B):
    """{rule id: {"screen": {screen id: why}, "outside": why}} for the rules whose result the book says is seen
    somewhere. Only links the book already has, never the rule's words:
    - on a screen: a screen case row or a screen text row names the rule (or an example of it); its uses name a
      screen. id; or it refuses (ears: unwanted) and its action starts from a screen control, so the person who
      pressed it sees the refusal there.
    - outside the app: its action's outside or outside-value case row names the rule (or an example of it), or
      its own cases hold one of them: a value handed to someone outside the app (an email, a snippet, a file).
    A rule that says where something shows with no such link is a gap in the book, for write-prd."""
    def named(cell):
        ids = ids_in(cell or "")
        return set(ids) | {r for x in ids for r in listed((B["examples"].get(x) or {}).get("rules"))}
    out = {}

    def place(rid):
        return out.setdefault(rid, {"screen": {}, "outside": ""})

    def screen(rid, sid, why):
        if sid:
            place(rid)["screen"].setdefault(sid, why)

    for k, row in sorted(B["screen_cases"].items()):
        for r in named(row.get("rule, example or reason")):
            screen(r, k.split(".k.")[0], f"screen case row {k} names it")
    for k, row in sorted(B["screen_texts"].items()):
        for r in named(row.get("rule")):
            screen(r, screen_of(B, row.get("screen control")), f"screen text row {k} names it")
    outside = {}
    for k, row in sorted(B["cases"].items()):
        if row.get("case", "").strip() in OUTSIDE_KINDS:
            for r in named(row.get("rule, example or reason")):
                outside.setdefault(r, f"case row {k} names it")
    for rid, d in sorted(B["rules"].items()):
        for i in listed(d.get("uses")):
            if shape(i) in ("screen", "control"):
                screen(rid, screen_of(B, i), f"its uses name {i}")
        act = action_of(rid)
        if (d.get("ears") or "").strip() == "unwanted":
            for c in listed((B["actions"].get(act or "") or {}).get("started_from")):
                screen(rid, screen_of(B, c) if c.startswith("screen.") else None,
                       f"it refuses, and {act} starts from {c}")
        cases = OUTSIDE_KINDS & set(listed(d.get("cases")))
        why = outside.get(rid) or (f"its cases hold {', '.join(sorted(cases))}" if cases else "")
        if why:
            place(rid)["outside"] = why
    return {rid: p for rid, p in out.items() if rid in B["rules"]}


def reads_as_reader(B, row):
    """True when a row reads its output the way the one outside the app gets it: a part (not fail if:) names the
    reader by an actor id of the book ("run: the email body, as actor.member Ana gets it, holds ..."), and the
    row has a fail if: part that says what the output must not hold."""
    ps = parts(unquoted(row.get("expected")))
    return (any(not p.startswith("fail if:") and set(ACTOR_ID.findall(p)) & set(B["actors"]) for p in ps)
            and any(p.startswith("fail if:") and p[len("fail if:"):].strip() for p in ps))


def unseen_rules(B, rows, feature, only=None):
    """P27: a rule of the feature whose result the book says is seen somewhere (where_seen), with rows that never
    look there. A screen rule needs a row whose action opens that screen (its screen. id) and whose expected has a
    screen: part, so a prover can run it. An outside rule needs a row that reads the output as its reader gets
    it (reads_as_reader). A rule with no row at all is P20's."""
    mine = rows_of_feature(B, rows, feature)
    seen = where_seen(B)
    out = []
    for rid in sorted(set(rules_needing_rows(B, feature, only)) & set(seen)):
        proving = [r for r in mine.values() if rid in rules_of_row(B, r)]
        if not proving:
            continue
        screens = seen[rid]["screen"]
        if screens and not any(set(SCREEN_ID.findall(unquoted(r.get("action")))) & set(screens)
                               and any(p.startswith("screen:") for p in parts(unquoted(r.get("expected"))))
                               for r in proving):
            why = sorted(screens.items())[0][1]
            out.append(f"{rid}: it is seen on {', '.join(sorted(screens))} ({why}), and no row of it opens that "
                       "screen in its action and reads it with a screen: part; a build that shows it in the wrong "
                       "place or not at all still passes")
        if seen[rid]["outside"] and not any(reads_as_reader(B, r) for r in proving):
            out.append(f"{rid}: it hands a value to someone outside the app ({seen[rid]['outside']}), and no row "
                       "reads that output as its reader gets it: a part that names the reader by an actor id "
                       "('as actor.member Ana gets it'), and a fail if: part with what it must not hold; a build "
                       "whose output holds an internal host, a comment or a test value still passes")
    return out


def missing_targets(B, rows, feature, only=None):
    """The target ids the feature page names that no row proves (P26). A slice (`only`) touches no target, so
    with --slice none is asked."""
    if only is not None:
        return []
    have = {i for r in rows.values() for i in as_list(r.get("proves"))}
    return sorted(t for t in targets_needing_rows(B, feature) if t not in have)


def features_to_write(B, rows, features):
    """The feature page ids, out of `features`, with a rule or a target that needs a row and has none, or a
    rule whose rows never look where its result is seen (P27)."""
    return [f for f in features if missing_rules(B, rows, f) or missing_targets(B, rows, f)
            or unseen_rules(B, rows, f)]


PRESS = r"\b(?:press|presses|pressed|click|clicks|clicked|tap|taps|tapped|pick|picks|picked|choose|chooses|chose)\s+"


def presses(text, cid, screen, words):
    """True when a row's action presses the control: it names the control id as a whole id (not the start of a
    longer one, like ...delete-all), or it names the control's screen id and a press verb right before the control's
    words, as whole words ("presses Delete", not "sees that a deleted label is gone")."""
    if re.search(rf"(?<![\w.-]){re.escape(cid)}(?![\w-]|\.\w)", text):
        return True
    if not words or screen not in SCREEN_ID.findall(text):
        return False
    return bool(re.search(PRESS + r"(?:the\s+)?[\"'“]?" + re.escape(words) + r"(?![\w-])", text, re.I))


def unpressed_controls(B, rows, feature, only=None, screens=None):
    """P29: the controls in started_from of the feature's actions that no row of the feature presses (presses).
    With --slice (`only`), only the actions of the slice's rules are asked, but a press in any row of the feature
    counts: a control another row already presses needs no second row, so --slice never asks more than the
    whole-feature check. `screens`: with --slice, the screen and control ids the slice's chg.md names; a control
    is asked only when chg.md names it or its screen. A backend fix changes no control, and a row that presses one
    with no code yet can never pass, so the slice could never be done (2 December 2026)."""
    out = []
    actions = live_actions(B)
    texts = [unquoted(r.get("action")) for r in rows_of_feature(B, rows, feature).values()]
    acts = feature_actions(B, feature)
    if only is not None:
        acts = [a for a in acts if a in {action_of(r) for r in rules_needing_rows(B, feature, only)}]
    for a in acts:
        if not prove.rules_needing_row(B, a):
            continue    # every rule of the action waits on a question, so no row can press its controls yet
        for cid in actions[a].get("started_from", []):
            c = B["controls"].get(cid)
            if c is None:
                continue    # a timer, an automation or another start, not a control a person presses
            screen, words = cid.rsplit(".", 1)[0], (c.get("control (words shown)") or "").strip()
            if screens is not None and not {cid, screen} & screens:
                continue
            if not any(presses(t, cid, screen, words) for t in texts):
                out.append(f"{cid} ('{words}') starts {a}, and no row's action presses it on {screen}")
    return out


def names_field(text, fid, name):
    """True when `text` names the field: its id as a whole id, or its name from the book as whole words."""
    if re.search(rf"(?<![\w.-]){re.escape(fid)}(?![\w-]|\.\w)", text):
        return True
    return bool(name) and bool(re.search(rf"(?<![\w-]){re.escape(name)}(?![\w-])", text, re.I))


def reloads(part):
    """True when a part says the page reloads, and not that it does not ("the board does not reload")."""
    return any(not NOT_BEFORE.search(part[:m.start()]) for m in RELOAD.finditer(part))


def types_fast(text, expected, screens, fid, name):
    """True when a row types a long value with no pause into field `fid` on one of `screens` and reads that field
    back after a reload. Its action names the screen id and says it types without a pause, and one typing clause
    holds FAST_TYPED or more characters and names the field ("types the 64-character title"; "types 64 characters
    into the title box", not "into the search box"). A part of its expected (not fail if:) reloads and names the
    field again, so the row reads the saved value, not the box it just typed into."""
    if not (set(SCREEN_ID.findall(text)) & screens) or not NO_PAUSE.search(text):
        return False
    typed = any(any(int(n) >= FAST_TYPED for n in COUNT.findall(c)) and names_field(c, fid, name)
                for c in TYPING.findall(text))
    return typed and any(not p.startswith("fail if:") and reloads(p) and names_field(p, fid, name)
                         for p in parts(expected))


def untyped_actions(B, rows, feature, only=None):
    """P30: an action of the feature that starts from a control a person uses (not one NO_PERSON_START labels) and
    writes a field a person types free words into (free_text), with no row of the feature that types FAST_TYPED or
    more characters without a pause into one of those fields on that screen and reads that field back after a
    reload (types_fast). A box whose code saves or reports on each key once dropped 1 character in 50 under fast
    typing ('juliet' saved as 'juiet'), and every test typed short words or paused (#326). With --slice (`only`),
    only the actions of the slice's rules are asked; a row anywhere in the feature counts, as in P29."""
    out = []
    actions = live_actions(B)
    mine = [(unquoted(r.get("action")), unquoted(r.get("expected"))) for r in rows_of_feature(B, rows, feature).values()]
    acts = feature_actions(B, feature)
    if only is not None:
        acts = [a for a in acts if a in {action_of(r) for r in rules_needing_rows(B, feature, only)}]
    for a in acts:
        if not prove.rules_needing_row(B, a):
            continue    # every rule of the action waits on a question, so no row can type into it yet
        screens = {screen_of(B, c) for c in actions[a].get("started_from", []) if c in B["controls"]
                   and not NO_PERSON_START.search(B["controls"][c].get("control (words shown)") or "")} - {None}
        typed = sorted(f for f in actions[a].get("writes_fields", [])
                       if free_text(B["fields"].get(f) or {}) and typed_by(B["fields"].get(f) or {}, a))
        named = {f: (B["fields"][f].get("name") or "").strip() for f in typed}
        if screens and typed and not any(types_fast(t, e, screens, f, named[f]) for t, e in mine for f in typed):
            out.append(f"{a} writes {', '.join(typed)} from {', '.join(sorted(screens))}, and no row types "
                       f"{FAST_TYPED} characters or more there without a pause and reads them back after a reload "
                       "('types a 64-character title without a pause'; 'screen: after a reload, the card shows all "
                       "64 characters')")
    return out


def read_states(book):
    """The book's states rows (data/states.json): {(screen id, state): cell}. The cell is the row's proof ids
    joined by "; ", or "n/a: <na>" for a row with no proof ids. {} with no states rows."""
    out = {}
    for r in data.load(book, "states"):
        cell = "; ".join(r["rows"]) if r["rows"] else "n/a: " + (r.get("na") or "").strip()
        out[(r["screen"].strip(), r["state"].strip().lower())] = cell.strip()
    return out


def other_features_screens(B, feature):
    """The screens of other features: the controls on the screen start live actions (a removed page starts
    nothing), none of those actions is this feature's (feature_actions), and one of them has a rule that needs a
    row now. That feature's row presses its control on the screen (P29), so its P25 asks the screen's states. A
    row's action may pass through such a screen on its way; that feature's page holds its states rows (#218).
    While every rule of those actions waits on a question, no feature asks the screen's states, so this one does."""
    mine = set(feature_actions(B, feature))
    live = live_actions(B)
    starts = {}
    for cid, c in B["controls"].items():
        acts = {i for i in ids_in(c.get("action") or "") if i in live}
        starts.setdefault(cid.rsplit(".", 1)[0], set()).update(acts)
    return {s for s, acts in starts.items()
            if acts and not acts & mine and any(prove.rules_needing_row(B, a) for a in acts)}


def state_faults(B, feature, rows, mine, states, wanted=STATES):
    """P25 (wanted: the 4 STATES): every screen a row of the feature names has its states rows, naming rows of
    the page or n/a. P28 (wanted: long-content): the same for the long-content row, whose proof rows read the
    screen at 2 widths at least. Its own check id, so a book written before it fails P28, not more P25 items
    (README "Changing a skill"). A screen of another feature the row only passes through is left out."""
    out = []
    screens = sorted({s for r in mine.values() for s in SCREEN_ID.findall(unquoted(r.get("action")))}
                     - other_features_screens(B, feature))
    for screen in screens:
        for state in wanted:
            cell = states.get((screen, state))
            if cell is None:
                out.append(f"{screen}: no states row for {state} (data/states.json: screen, state, rows or na)")
            elif cell.lower().startswith("n/a"):
                if not cell[3:].strip(" :"):
                    out.append(f"{screen} {state}: n/a with no reason")
            else:
                ids = [i.strip().strip("`") for i in cell.split(";") if i.strip()]
                unknown = [i for i in ids if i not in rows]
                if not ids or unknown:
                    out.append(f"{screen} {state}: names {', '.join(unknown) or 'no row'}, not a proof row of the page; "
                               "name the rows that show it, or n/a: <why>")
                elif state == LONG:
                    for i in ids:
                        widths = set(WIDTH.findall(unquoted(rows[i].get("expected"))))
                        if len(widths) < 2:
                            out.append(f"{screen} long-content: {i} reads the screen at {len(widths)} width in px; "
                                       "read it at 2 widths at least (at 1280 px and 390 px wide)")
    return out


def run(B, rows, feature, states=None, skip=(), only=None, sentences=None, screens=None):
    """{check id: {name, blocking, items}} for one feature. `skip` names checks to leave empty. `only`: the ids one
    slice touches (--slice, prove's slice_ids); then every check asks only the feature's rules among them and the
    rows that prove them (#268), and `screens` the screen ids its chg.md names (P29). `sentences`: that slice's new rule sentences (chg.md section 3), for P24."""
    mine = rows_of_feature(B, rows, feature, only)
    p20 = missing_rules(B, rows, feature, only)
    p21, p22, p23, p24 = [], [], [], []
    for pid, r in mine.items():
        status = r.get("status", "").strip()
        if status not in ROW_STATUSES:
            p23.append(f"{pid}: status '{status}' is not one of {', '.join(ROW_STATUSES)}")
        ids = as_list(r.get("proves"))
        p23 += [f"{pid}: proves {i}, which the book does not define" for i in ids if i not in B["defs"]]
        if not any(prove.shape(i) in ("rule", "target") for i in ids):
            p23.append(f"{pid}: proves names no rule and no target")
        seen, orc = expected_faults(pid, unquoted(r.get("expected")), r.get("oracle"))
        p21 += seen
        p22 += orc
        if status == "agreed":
            m = prove.AGREED_HASH.search(r.get("source") or "")
            if not m:
                p24.append(f"{pid}: agreed, but source holds no agreed hash; review it and run agree again")
            elif m.group(1) != prove.agreed_hash(B, r, sentences):
                p24.append(f"{pid}: stale: the row or a rule it proves changed since it was agreed; re-read it, "
                           "review, and run agree again")
    items = {"P20": p20, "P21": p21, "P22": p22, "P23": p23, "P24": p24,
             "P25": state_faults(B, feature, rows, mine, states or {}), "P26": missing_targets(B, rows, feature, only),
             "P27": unseen_rules(B, rows, feature, only),
             "P28": state_faults(B, feature, rows, mine, states or {}, (LONG,)),
             "P29": unpressed_controls(B, rows, feature, only, screens), "P30": untyped_actions(B, rows, feature, only)}
    return {cid: {"name": name, "blocking": True, "items": [] if cid in skip else items[cid]}
            for cid, name in FEATURE_CHECKS}


def show_list(B, rows, feature, only=None):
    rules = rules_needing_rows(B, feature, only)
    have = {rid for r in rows_of_feature(B, rows, feature).values() for rid in rules_of_row(B, r)}
    print(f"{feature}: {len(rules)} rules need a row, {len(rules) - len(set(rules) & have)} have none; "
          f"levels open: {', '.join(levels.open_levels(B, feature))}")
    for rid, d in sorted(rules.items()):
        print(f"\n{rid} · {rule_title(d)} [{(d.get('level') or 'main').strip()}, {d['status'].strip()}"
              f"{', has a row' if rid in have else ', no row'}]")
        print(f"  {rule_sentence(d)}")
        for xid in as_list(d.get("examples")):
            x = B["examples"].get(xid)
            if not x:
                continue
            print(f"  example {xid}")
            for k in ("given", "when", "then"):
                for line in (x.get(k) or "").split("\n"):
                    if line.strip():
                        print(f"    {k}: {line.strip()}")
    targets = targets_needing_rows(B, feature) if only is None else {}
    proven = {i for r in rows.values() for i in as_list(r.get("proves"))}
    print(f"\ntargets this feature names: {len(targets)}, {len(set(targets) - proven)} with no row")
    for tid, t in sorted(targets.items()):
        print(f"\n{tid} [{'has a row' if tid in proven else 'no row'}]")
        for k in ("target", "number and unit", "measured how"):
            print(f"  {k}: {(t.get(k) or '').strip()}")
    acts = set(feature_actions(B, feature)) if only is None else {action_of(r) for r in rules}
    steps = [(j["id"], s) for j in B["journeys"] for s in j["steps"] if s["action"] in acts]
    print(f"\njourney steps that run this feature's actions: {len(steps)}")
    for jid, s in steps:
        print(f"  {jid} step {s['n']}: {s['action']} by {s['who']}: {s['must be seen']}"
              f"{'' if s['wait'] in ('', 'none') else ' (wait: ' + s['wait'] + ')'}")


def handed_findings(t):
    """{finding id: row} of the review's "Open findings" section (review-pack's header): the blocking findings
    the main session handed to the person after the last round."""
    body = "".join(b for h, b in sections(t) if re.sub(r"^\d+\.\s*", "", h.strip()).lower() == OPEN_FINDINGS.lower())
    return {r["finding"].strip(): r for tb in md.tables(body) if tb["header"] == OPEN_FINDINGS_HEADER
            for r in tb["rows"] if r["finding"].strip()}


def filled(cell, blank=BLANK):
    """True when a section 2 cell holds something other than a blank word (BLANK) or a <placeholder>."""
    c = (cell or "").strip().strip("`").strip().lower()
    return c not in blank and not c.startswith("<")


def every_proof_faults(t, path, proof_ids, rnd):
    """Section 2 of a review: one row per proof of the feature, each with the wrong build tried and how the setup
    forces the condition the row claims, both filled. A row the reviewer never read is never reviewed (#280).
    This judges only that each row is there and each cell is filled; it cannot judge if the words are right.
    "none found" fills the wrong build cell, as the card allows after the reviewer tried. It never fills the
    other cell: a setup always reaches its condition some way, and the reviewer says which.
    A review written before the column has a way out that keeps the round cap: a fresh reviewer writes the same
    round again with the column, so it never needs a round past the last."""
    tables = [tb for tb in md.tables(t) if tb["header"][:1] == ["proof"] and "wrong build tried" in tb["header"]]
    if not tables:
        return [f"{path}: no '2. Every proof' table (proof | wrong build tried | {FORCES} | ...)"]
    if not any(FORCES in tb["header"] for tb in tables):
        return [f"{path}: section 2 has no '{FORCES}' column, so it was written before the column. Start a fresh "
                f"reviewer for the same round {rnd}: it writes this file again with the template's columns and keeps "
                f"round: {rnd}. The column is not a new round, so the {LAST_ROUND}-round cap holds"]
    got = {r["proof"].strip().strip("`"): r for tb in tables for r in tb["rows"]}
    out = [f"{path}: section 2 has no row for {pid}; every proof of the feature gets one" for pid in sorted(proof_ids)
           if pid not in got]
    for pid in sorted(set(proof_ids) & set(got)):
        for col, blank in (("wrong build tried", BLANK), (FORCES, BLANK + ("none found",))):
            if not filled(got[pid].get(col), blank):
                out.append(f"{path}: section 2, {pid}: '{col}' is blank; fill it (agree checks only that it is "
                           "filled, not that it is right)")
    return out


def review_faults(path, feature, proofs, book, last=LAST_ROUND):
    """(why a review file cannot stand for a fresh review of this feature, the findings it hands to the person).
    Its rounds follow review_rounds.py, the one rule for a review's rounds: at most `last`, earlier rounds
    kept beside it, and a blocking finding blocks unless the last round hands it to the person under "Open
    findings". Here a handed finding also names the id of its row in <book>/data/findings.json, so the person
    sees it. So the loop always has a way out (LINE.md lesson 6)."""
    if not path or not os.path.isfile(path):
        return [f"no review file at {path or '(none given)'}; --review names the fresh reviewer's file"], []
    t = read(path)
    fm = md.front_matter(t)
    rnd, out = review_rounds.round_of(fm.get("round"))
    if fm.get("kind", "").strip() != "proof-review":
        out.append(f"{path}: front matter kind is not proof-review")
    if fm.get("status", "").strip() != "done":
        out.append(f"{path}: status is '{fm.get('status', '').strip()}', not done")
    if fm.get("slice", "").strip() != feature:
        out.append(f"{path}: slice is '{fm.get('slice', '').strip()}', not {feature}")
    if not fm.get("reviewed_by", "").strip() or fm["reviewed_by"].strip().startswith("<"):
        out.append(f"{path}: no reviewed_by")
    blocking = [r.get("id", "").strip() for tb in md.tables(t) if "blocking" in tb["header"] and "proof" in tb["header"]
                for r in tb["rows"] if r["blocking"].strip().lower() == "yes"]
    faults, passed = review_rounds.round_faults(path, rnd, last, blocking, handed_findings(t), HAND_HOW)
    out += faults + every_proof_faults(t, path, proofs, rnd)
    found = {r["id"] for r in data.load(book, "findings")}
    to_person = []
    for fid, h in passed.items():
        ids = FINDING_ID.findall(f"{h.get('what', '')} {h.get('why left open', '')}")
        if not ids or not all(i in found for i in ids):
            out.append(f"{path}: Open findings {fid} needs the id of its row in data/findings.json, "
                       "so the person sees it")
        else:
            to_person.append(f"{fid} ({', '.join(ids)}): {h['why left open'].strip()}")
    return out, to_person


def agreed_cells(B, row, sentences=None):
    """What agree writes into one row, as cells: status, the source with its agreed hash, and `last run` = not run
    when the hash is new (the old run tested something else). `sentences` are a slice's new rule sentences."""
    source = (row.get("source") or "").strip()
    old = prove.AGREED_HASH.search(source)
    words = re.sub(r";?\s*agreed hash [0-9a-f]{16}", "", source).strip() or SOURCE_FROM_BOOK
    new = prove.agreed_hash(B, row, sentences)
    cells = {"status": "agreed", "source": f"{words}; agreed hash {new}"}
    if not old or old.group(1) != new:
        cells["last run"] = prove.NOT_RUN
    return cells


def agree_rows(book, cells_by_pid, by, date):
    """Write agree's cells into data/proofs.json: status agreed, the source's own words, and agreed {by, date, hash}.
    A row whose hash is new is agreed on `date`, and its runs leave data/runs.json, so its `last run` reads not
    run. Its test case is kept. Returns how many rows changed."""
    rows, changed, new_hash = data.load(book, "proofs"), 0, set()
    for r in rows:
        cells = cells_by_pid.get(r["id"])
        if not cells:
            continue
        h = prove.AGREED_HASH.search(cells["source"]).group(1)
        words = re.sub(r";?\s*agreed hash [0-9a-f]{16}", "", cells["source"]).strip()
        old = (r["status"], r.get("source"), r.get("agreed"))
        r["status"], r["source"] = "agreed", words
        if "last run" in cells or not r.get("agreed"):
            r["agreed"] = {"by": by, "date": date, "hash": h}
            new_hash.add(r["id"])
        changed += old != (r["status"], r["source"], r["agreed"])
    data.save(book, "proofs", rows)
    runs = data.load(book, "runs")
    kept = [r for r in runs if r["proof"] not in new_hash]
    if len(kept) != len(runs):
        data.save(book, "runs", kept)
    return changed


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("command", choices=["list", "check", "agree"])
    ap.add_argument("book")
    ap.add_argument("--feature", help="the feature page id, feat.<page>")
    ap.add_argument("--all", action="store_true",
                    help="check: the rules and targets with no row of every live feature, as JSON")
    ap.add_argument("--review", help="agree: the fresh reviewer's file for this feature")
    ap.add_argument("--inventory", help="agree: the inventory.json the field check reads (default: <work>/inventory.json)")
    ap.add_argument("--slice", help="list, check, agree: only the rules of the feature this slice folder touches, "
                    "and their rows; their hash uses the new rule sentences of its chg.md section 3")
    a = ap.parse_args(argv)
    if not os.path.isdir(a.book):
        print(f"no such folder: {a.book}", file=sys.stderr)
        return 2
    if not a.feature and not (a.command == "check" and a.all):
        ap.error("--feature feat.<page> is needed")
    B = parse(os.path.abspath(a.book))
    rows = read_book_rows(a.book)
    if a.all:
        print(json.dumps({f: missing_rules(B, rows, f) + missing_targets(B, rows, f)
                          for f in sorted(levels.feature_pages(B))}, indent=1))
        return 0
    if a.feature not in levels.feature_pages(B):
        print(f"no live feature page has id {a.feature}", file=sys.stderr)
        return 2
    only, sentences, screens, last = None, {}, None, LAST_ROUND
    if a.slice:
        if not os.path.isdir(a.slice):
            print(f"no such slice folder: {a.slice}", file=sys.stderr)
            return 2
        if not os.path.isfile(os.path.join(a.slice, "chg.md")):
            print(f"no chg.md in {a.slice}: --slice reads the rules a slice touches from its chg.md (check-today, "
                  "S1). Name the slice folder, or finish S1 first", file=sys.stderr)
            return 2
        only, sentences = prove.slice_ids(B, a.slice)[0], prove.new_sentences(a.slice)
        chg = read(os.path.join(a.slice, "chg.md"))
        screens = {i for i in ids_in(chg) if shape(i) in ("screen", "control")}
        # the same risk test decide-cases and plan-tasks use: with the slice's answered rows, a one-way row counts
        cases_p = os.path.join(a.slice, "cases.md")
        case_rows = decide_cases.read_cases(cases_p)["rows"] if os.path.isfile(cases_p) else None
        if not decide_cases.risk_of(a.slice, case_rows):
            last = LIGHT_LAST_ROUND
        if not only & feature_rules(B, a.feature):
            print(f"{a.slice} touches no rule of {a.feature}, so --slice would check and agree nothing. Name a slice "
                  f"of this feature, or the feature its rules belong to", file=sys.stderr)
            return 2
    if a.command == "list":
        show_list(B, rows, a.feature, only)
        return 0
    res = run(B, rows, a.feature, read_states(a.book), skip=("P24",) if a.command == "agree" else (), only=only,
              sentences=sentences, screens=screens)
    for cid, r in res.items():
        print(f"{cid} block {len(r['items'])} {' '.join(str(i).split()[0] for i in r['items'][:5])}".rstrip())
        for it in r["items"]:
            print(f"    {it}")
    if any(r["items"] for r in res.values()):
        return 1
    if a.command == "agree":
        mine = rows_of_feature(B, rows, a.feature, only)
        bad, to_person = review_faults(a.review, a.feature, mine, a.book, last)
        if bad:
            print("Not agreed. A fresh review with no blocking finding comes first:")
            print("\n".join(bad))
            return 1
        new_ids = {p for p, r in mine.items() if r.get("status", "").strip() != "agreed"}
        fields = field_faults(a.book, new_ids, set(mine) - new_ids, a.inventory)
        if fields:
            print("Not agreed. A field these rows read is not one the app gives back or stores:")
            print("\n".join(fields))
            return 1
        cells = {pid: agreed_cells(B, r, sentences) for pid, r in mine.items()}
        by = md.front_matter(read(a.review)).get("reviewed_by", "").strip()
        n = agree_rows(a.book, cells, by, datetime.date.today().isoformat())
        print(f"agreed {n} rows of {a.feature}")
        for pid in sorted(p for p, c in cells.items() if "last run" in c and rows[p].get("last run", "").strip() != "not run"):
            print(f"  {pid}: last run set to not run; its old run was for another expected or rule")
        for f in to_person:
            print(f"  agreed with a finding the person holds: {f}")
        rnd = review_rounds.round_of(md.front_matter(read(a.review)).get("round"))[0]
        print(f"  the review is closed: moved to {review_rounds.close(a.review, rnd)}; the next review starts at round 1")
    return 0


if __name__ == "__main__":
    sys.exit(main())
