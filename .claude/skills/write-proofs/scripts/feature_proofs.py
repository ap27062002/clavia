#!/usr/bin/env python3
"""The proof rows of one feature, written into the book's proofs page from the book alone (rules, examples,
journeys), before any code.

    python3 feature_proofs.py list <book> --feature feat.<page>
    python3 feature_proofs.py check <book> --feature feat.<page>      exit 1 when a blocking check fires
    python3 feature_proofs.py check <book> --all                      JSON: rules and targets with no row, per feature
    python3 feature_proofs.py agree <book> --feature feat.<page> --review <review file> [--slice <slice dir>]
                                                                      draft rows become agreed, once check passes

`list` prints what the proof writer writes from: every rule of the feature that needs a row, with its sentence
and its examples (given, when, then), every target the feature page names under "5. Targets", with its number
and how it is measured, and every journey step that runs one of the feature's actions (must be seen). It never
writes a row: an agent judges the setup, the action and the expected.

A rule needs a row when its action page's home feature (K78) is this feature, the page is live, the rule's
status is today or decided (an unknown or conflict rule waits for its question), and the rule's level is open
for the feature (levels.py: main always; edge once the feature's depth is not small).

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
       page's `screen | state | rows` table, naming proof rows of the page or n/a: <why>
  P26  every target the feature page names under "5. Targets" has a row (its id in a row's proves)

`agree` needs the fresh reviewer's file (--review): kind proof-review, status done, slice: this feature, a
reviewed_by, and no blocking finding. It runs every check but P24 (a review is how a stale row is agreed
again), then sets the feature's rows to agreed and writes the agreed hash into their source, after the source's
own words. A row whose hash is new (a new row, a row from the old slice lock, or one whose test or rules changed)
gets `last run` = `not run`: its old pass was for another expected. Its `test case` is kept.
With --slice, the hash uses the new rule sentences in that slice's chg.md section 3 (a decision changed them; the
book gets them at write-back). prove's slice_proofs calls a row stale for that slice until it is agreed this way.

doctor-prd's make_health.py calls features_to_write() for /next-step's `proofs` step.
"""
import argparse
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
from common import (BOOK_SCRIPTS, as_list, expected_faults, md, parse, prove, read, read_book_rows,  # noqa: E402
                    set_cells, unquoted)

sys.path.insert(0, BOOK_SCRIPTS)
import levels  # noqa: E402  (write-prd)
from parse import live_actions  # noqa: E402  (write-prd)

ROW_STATUSES = ("draft", "agreed")
STATES = ("normal", "empty", "error", "deleted-item")
STATES_HEADER = ["screen", "state", "rows"]
SOURCE_FROM_BOOK = "n/a: written from the book"
SCREEN_ID = re.compile(r"(?<![\w.])screen\.[a-z][a-z0-9]*(?:-[a-z0-9]+)*")
FEATURE_CHECKS = [("P20", "every rule of the feature that needs a row has one"),
                  ("P21", "every row has an expected you can see, a fail if: part, and no word nobody can check"),
                  ("P22", "the oracle cell names exactly the kinds of parts in expected"),
                  ("P23", "every proves id is in the book, one is a rule or a target, and the status is from the list"),
                  ("P24", "an agreed row's agreed hash matches the row and its rule sentences now"),
                  ("P25", "every screen a row names has its normal, empty, error and deleted-item states rows"),
                  ("P26", "every target the feature page names has a row")]


def feature_actions(B, feature):
    """The live action ids whose home feature is this feature page."""
    return sorted(a for a, x in live_actions(B).items()
                  if ".".join((x.get("feature") or "").split(".")[:2]) == feature)


def rule_title(d):
    m = re.search(rf"^#### {re.escape(d['id'])} · (.*)$", d.get("_text", ""), re.M)
    return m.group(1).strip() if m else ""


def rules_needing_rows(B, feature):
    """{rule id: rule block} of this feature's actions that need a row (prove's rules_needing_row)."""
    return {rid: B["rules"][rid] for a in feature_actions(B, feature) for rid in prove.rules_needing_row(B, a)}


def targets_needing_rows(B, feature):
    """{target id: its Targets row} for each target the feature page names under "5. Targets"."""
    return {t: B["targets"][t] for t in B["feature_targets"].get(feature, []) if t in B["targets"]}


rules_of_row = prove.rules_of_row
rule_sentence = prove.rule_sentence


def rows_of_feature(B, rows, feature):
    """{proof id: row} whose proves maps to this feature, or names a target the feature page names."""
    pages = levels.feature_pages(B)
    mine = set(B["feature_targets"].get(feature, []))
    return {pid: r for pid, r in rows.items()
            if any(i in mine or levels.feature_of_block(B, i, pages) == feature for i in as_list(r.get("proves")))}


def missing_rules(B, rows, feature):
    """The rule ids of the feature that need a row and have none (P20)."""
    have = {rid for r in rows_of_feature(B, rows, feature).values() for rid in rules_of_row(B, r)}
    return sorted(rid for rid in rules_needing_rows(B, feature) if rid not in have)


def missing_targets(B, rows, feature):
    """The target ids the feature page names that no row proves (P26)."""
    have = {i for r in rows.values() for i in as_list(r.get("proves"))}
    return sorted(t for t in targets_needing_rows(B, feature) if t not in have)


def features_to_write(B, rows, features):
    """The feature page ids, out of `features`, with a rule or a target that needs a row and has none."""
    return [f for f in features if missing_rules(B, rows, f) or missing_targets(B, rows, f)]


def read_states(path):
    """The page's states table: {(screen id, state): rows cell}. {} with no page or no table."""
    if not os.path.isfile(path):
        return {}
    out = {}
    for tb in md.tables(read(path)):
        if tb["header"] == STATES_HEADER:
            for r in tb["rows"]:
                out[(r["screen"].strip(), r["state"].strip().lower())] = r["rows"].strip()
    return out


def state_faults(rows, mine, states):
    """P25: every screen a row of the feature names has its 4 states rows, naming rows of the page or n/a."""
    out = []
    screens = sorted({s for r in mine.values() for s in SCREEN_ID.findall(unquoted(r.get("action")))})
    for screen in screens:
        for state in STATES:
            cell = states.get((screen, state))
            if cell is None:
                out.append(f"{screen}: no states row for {state} (the table is screen | state | rows)")
            elif cell.lower().startswith("n/a"):
                if not cell[3:].strip(" :"):
                    out.append(f"{screen} {state}: n/a with no reason")
            else:
                ids = [i.strip().strip("`") for i in cell.split(";") if i.strip()]
                unknown = [i for i in ids if i not in rows]
                if not ids or unknown:
                    out.append(f"{screen} {state}: names {', '.join(unknown) or 'no row'}, not a proof row of the page; "
                               "name the rows that show it, or n/a: <why>")
    return out


def run(B, rows, feature, states=None, skip=()):
    """{check id: {name, blocking, items}} for one feature. `skip` names checks to leave empty."""
    mine = rows_of_feature(B, rows, feature)
    p20 = missing_rules(B, rows, feature)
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
            elif m.group(1) != prove.agreed_hash(B, r):
                p24.append(f"{pid}: stale: the row or a rule it proves changed since it was agreed; re-read it, "
                           "review, and run agree again")
    items = {"P20": p20, "P21": p21, "P22": p22, "P23": p23, "P24": p24,
             "P25": state_faults(rows, mine, states or {}), "P26": missing_targets(B, rows, feature)}
    return {cid: {"name": name, "blocking": True, "items": [] if cid in skip else items[cid]}
            for cid, name in FEATURE_CHECKS}


def show_list(B, rows, feature):
    rules = rules_needing_rows(B, feature)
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
    targets = targets_needing_rows(B, feature)
    proven = {i for r in rows.values() for i in as_list(r.get("proves"))}
    print(f"\ntargets this feature names: {len(targets)}, {len(set(targets) - proven)} with no row")
    for tid, t in sorted(targets.items()):
        print(f"\n{tid} [{'has a row' if tid in proven else 'no row'}]")
        for k in ("target", "number and unit", "measured how"):
            print(f"  {k}: {(t.get(k) or '').strip()}")
    acts = set(feature_actions(B, feature))
    steps = [(j["id"], s) for j in B["journeys"] for s in j["steps"] if s["action"] in acts]
    print(f"\njourney steps that run this feature's actions: {len(steps)}")
    for jid, s in steps:
        print(f"  {jid} step {s['n']}: {s['action']} by {s['who']}: {s['must be seen']}"
              f"{'' if s['wait'] in ('', 'none') else ' (wait: ' + s['wait'] + ')'}")


def review_faults(path, feature):
    """Why a review file cannot stand for a fresh review of this feature, or [] when it can."""
    if not path or not os.path.isfile(path):
        return [f"no review file at {path or '(none given)'}; --review names the fresh reviewer's file"]
    t = read(path)
    fm = md.front_matter(t)
    out = []
    if fm.get("kind", "").strip() != "proof-review":
        out.append(f"{path}: front matter kind is not proof-review")
    if fm.get("status", "").strip() != "done":
        out.append(f"{path}: status is '{fm.get('status', '').strip()}', not done")
    if fm.get("slice", "").strip() != feature:
        out.append(f"{path}: slice is '{fm.get('slice', '').strip()}', not {feature}")
    if not fm.get("reviewed_by", "").strip() or fm["reviewed_by"].strip().startswith("<"):
        out.append(f"{path}: no reviewed_by")
    for tb in md.tables(t):
        if "blocking" in tb["header"] and "proof" in tb["header"]:
            out += [f"{path}: blocking finding {r.get('id', '').strip()} on {r['proof'].strip()}"
                    for r in tb["rows"] if r["blocking"].strip().lower() == "yes"]
    return out


def agreed_cells(B, row, sentences=None):
    """The cells agree writes into one row: status, the source with its agreed hash, and `last run` = not run
    when the hash is new (the old run tested something else). `sentences` are a slice's new rule sentences."""
    source = (row.get("source") or "").strip()
    old = prove.AGREED_HASH.search(source)
    words = re.sub(r";?\s*agreed hash [0-9a-f]{16}", "", source).strip() or SOURCE_FROM_BOOK
    new = prove.agreed_hash(B, row, sentences)
    cells = {"status": "agreed", "source": f"{words}; agreed hash {new}"}
    if not old or old.group(1) != new:
        cells["last run"] = prove.NOT_RUN
    return cells


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("command", choices=["list", "check", "agree"])
    ap.add_argument("book")
    ap.add_argument("--feature", help="the feature page id, feat.<page>")
    ap.add_argument("--all", action="store_true",
                    help="check: the rules and targets with no row of every live feature, as JSON")
    ap.add_argument("--review", help="agree: the fresh reviewer's file for this feature")
    ap.add_argument("--slice", help="agree: a slice folder whose chg.md section 3 changes rule sentences")
    a = ap.parse_args(argv)
    if not os.path.isdir(a.book):
        print(f"no such folder: {a.book}", file=sys.stderr)
        return 2
    if not a.feature and not (a.command == "check" and a.all):
        ap.error("--feature feat.<page> is needed")
    B = parse(os.path.abspath(a.book))
    page = os.path.join(a.book, "proofs.md")
    rows = read_book_rows(page)
    if a.all:
        print(json.dumps({f: missing_rules(B, rows, f) + missing_targets(B, rows, f)
                          for f in sorted(levels.feature_pages(B))}, indent=1))
        return 0
    if a.feature not in levels.feature_pages(B):
        print(f"no live feature page has id {a.feature}", file=sys.stderr)
        return 2
    if a.command == "list":
        show_list(B, rows, a.feature)
        return 0
    res = run(B, rows, a.feature, read_states(page), skip=("P24",) if a.command == "agree" else ())
    for cid, r in res.items():
        print(f"{cid} block {len(r['items'])} {' '.join(str(i).split()[0] for i in r['items'][:5])}".rstrip())
        for it in r["items"]:
            print(f"    {it}")
    if any(r["items"] for r in res.values()):
        return 1
    if a.command == "agree":
        bad = review_faults(a.review, a.feature)
        if bad:
            print("Not agreed. A fresh review with no blocking finding comes first:")
            print("\n".join(bad))
            return 1
        sentences = prove.new_sentences(a.slice) if a.slice else {}
        cells = {pid: agreed_cells(B, r, sentences) for pid, r in rows_of_feature(B, rows, a.feature).items()}
        n = set_cells(page, cells)
        print(f"agreed {n} rows of {a.feature}")
        for pid in sorted(p for p, c in cells.items() if "last run" in c and rows[p].get("last run", "").strip() != "not run"):
            print(f"  {pid}: last run set to not run; its old run was for another expected or rule")
    return 0


if __name__ == "__main__":
    sys.exit(main())
