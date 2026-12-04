#!/usr/bin/env python3
"""One ticket per action or bug: list them, make one, attach a tracker key, fill rows from the tracker,
and say when one is done.

    python3 tickets.py list <book> --group <product|engineering>
    python3 tickets.py make <book> <action id> [--gaps <ids>] [--kind feature|bug] [--key <key>] [--work <dir>]
    python3 tickets.py attach <book> <key> --gaps <ids> [--work <dir>]
    python3 tickets.py sync <book> --tickets <list_issues reply json>
    python3 tickets.py done <book> <id>

A ticket waits while one of its rules has an open one-way question at the main level (levels.py).
An edge question never makes it wait. A waiting ticket is open to the group that answers its
question (pm-loop's groups.py); a ticket that waits on nothing is open to engineering.
`list` also proposes one ticket per action whose confirmed gap rows no ticket covers. The action is
the first two parts of a gap's book_id. A proposed ticket over 10 rules says `split: <n> rules`.
`make` writes the ticket row in data/tickets.json and the ticket text <work>/tickets/<id>.json in the
shape `sync_atlas.py ticket` reads, then prints that command.
`done` prints done when every proof row of the ticket passes by data.proof_result, else one line per
row that does not pass, and exits 1. A ticket with no proof rows is not done.
"""
import argparse
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILLS = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, os.path.join(SKILLS, "write-prd", "book", "scripts"))
sys.path.append(os.path.join(SKILLS, "pm-loop", "scripts"))
sys.path.insert(0, HERE)
import data  # noqa: E402  (write-prd: the one reader and writer of <book>/data/)
import groups  # noqa: E402  (pm-loop: which group answers a question)
import levels  # noqa: E402  (write-prd: question levels and the rules a ticket reaches)
from check import work_dir_for  # noqa: E402  (write-prd: the book's work folder)
from parse import parse  # noqa: E402

GROUPS = ("product", "engineering")
DONE_WHEN_MAX = 4
CHANGE_MAX = 5


# ---- what a ticket reaches and waits on ---------------------------------------------------

def action_of_gap(row):
    return ".".join(row.get("book_id", "").split(".")[:2])


def rules_of(B, gap_rows):
    return levels.slice_rules(B, gap_rows)


def waits_on(B, rules):
    """Open one-way questions at the main level that block one of the rules."""
    qs = levels.slice_waits_on(B, [{"book_id": r} for r in rules])
    return [q for q in qs if levels.question_level(B["questions"][q]) == "main"]


def proofs_of(proofs, rules):
    wanted = set(rules)
    return sorted(p["id"] for p in proofs if wanted & set(p.get("proves") or []))


def answering_groups(B, qids, book):
    app = groups.app_groups(groups.load(book))
    return {groups.question_groups(B["questions"][q], app)[0] for q in qids}


def open_to(B, qids, book, group):
    return group in answering_groups(B, qids, book) if qids else group == "engineering"


def is_done(t, proofs, runs):
    by_id = {p["id"]: p for p in proofs}
    return bool(t["proofs"]) and all(p in by_id and data.proof_result(by_id[p], runs) == "pass" for p in t["proofs"])


def covered_rules(tickets):
    out = set()
    for t in tickets:
        out |= set(t["rules"])
    return out


def gap_rows(book):
    return data.load(book, "gaps")


# ---- list ---------------------------------------------------------------------------------

def cmd_list(a):
    B = parse(a.book)
    tickets = data.load(a.book, "tickets")
    proofs, runs = data.load(a.book, "proofs"), data.load(a.book, "runs")
    shown = 0
    for t in sorted(tickets, key=lambda t: t["id"]):
        if is_done(t, proofs, runs):
            continue
        qs = waits_on(B, t["rules"])
        if not open_to(B, qs, a.book, a.group):
            continue
        line = f"{t['id']}  {t['kind']}  {t['feature'] or 'no feature'}  {len(t['rules'])} rules  {len(t['proofs'])} proofs"
        print(line + (f"  waiting on {', '.join(qs)}" if qs else ""))
        shown += 1
    covered = covered_rules(tickets)
    by_action = {}
    for r in gap_rows(a.book):
        if r.get("status") == "confirmed" and r.get("book_id") and not set(rules_of(B, [r])) <= covered:
            by_action.setdefault(action_of_gap(r), []).append(r)
    for action, rows in sorted(by_action.items()):
        rules = rules_of(B, rows)
        qs = waits_on(B, rules)
        if not open_to(B, qs, a.book, a.group):
            continue
        line = f"propose ticket.{action}  {len(rules)} rules  make: tickets.py make {a.book} {action} --gaps {','.join(r['id'] for r in rows)}"
        if len(rules) > levels.TICKET_RULES_CAP:
            line += f"  split: {len(rules)} rules"
        print(line + (f"  waiting on {', '.join(qs)}" if qs else ""))
        shown += 1
    if not shown:
        print(f"nothing open to {a.group}")
    return 0


# ---- make and attach ----------------------------------------------------------------------

def rule_title(B, rid):
    d = B["rules"].get(rid) or {}
    m = re.search(rf"^#### {re.escape(rid)} · (.+)$", d.get("_text", ""), re.M)
    return m.group(1).strip() if m else None


def action_title(B, action):
    a = B["actions"].get(action)
    return ((B["pages"].get(a["rel"]) or {}).get("title") or action) if a else action


def fits(text):
    """True when sync_atlas takes these words as one ticket line: short, plain, and no book ids."""
    import sync_atlas
    return sync_atlas._words(text) <= sync_atlas.ITEM_MAX_WORDS and not sync_atlas.plain_problems("line", text)


def capped(items, most, more):
    """At most `most` items; the last one says how many more there are."""
    if len(items) <= most:
        return items
    return items[: most - 1] + [more.format(n=len(items) - most + 1)]


def ticket_text(B, row, action, key=None):
    """The ticket for sync_atlas.py ticket: plain words on top, book ids last."""
    title = action_title(B, action)[:70]
    change = [x for x in (rule_title(B, r) for r in row["rules"]) if x and fits(x)] or [title]
    t = {
        "kind": "build",
        "title": title,
        "why": f"People who use this get what the book says only after this change. Today the code differs "
               f"from the book in {len(row['rules'])} rules.",
        "change": capped(change, CHANGE_MAX, "and {n} more rules of this action"),
        "book": row["rules"],
        "book_id": action,
        "feature": row["feature"],
        "type": "Bug" if row["kind"] == "bug" else "Feature",
        "key": f"ticket.{action}",
    }
    if key:
        t["issue"] = key
    return t


def make(book, action, gap_ids=None, kind="feature", key=None, work=None):
    B = parse(book)
    rows = gap_rows(book)
    if gap_ids:
        by_id = {r["id"]: r for r in rows}
        missing = [g for g in gap_ids if g not in by_id]
        if missing:
            sys.exit(f"not in data/gaps.json: {', '.join(missing)}")
        picked = [by_id[g] for g in gap_ids]
    else:
        picked = [r for r in rows if r.get("status") == "confirmed" and action_of_gap(r) == action]
    rules = rules_of(B, picked) if picked else levels.action_main_rules(B, action)
    if not rules:
        sys.exit(f"{action}: no gap rows and no rules in the book, so the ticket would reach nothing")
    tickets = data.load(book, "tickets")
    proofs = data.load(book, "proofs")
    tid = key or f"ticket.{action}"
    row = {"id": tid, "kind": kind, "feature": levels.feature_of_block(B, rules[0]) or "",
           "rules": rules, "proofs": proofs_of(proofs, rules), "reach": [],
           "waits_on": waits_on(B, rules), "questions": {"shown": 0, "answered": 0}}
    keep = [t for t in tickets if t["id"] not in (tid, f"ticket.{action}" if key else tid)]
    data.save(book, "tickets", keep + [row])

    t = ticket_text(B, row, action, key)
    by_id = {p["id"]: p for p in proofs}
    # a proof row's expected words, where they read as one plain ticket line; the rest stay in the book
    done = [x for x in (by_id[p]["expected"].strip().strip('"') for p in row["proofs"]) if fits(x)]
    t["done_when"] = capped(done, DONE_WHEN_MAX, "and {n} more proof rows of this ticket pass") \
        or [f"All {len(row['proofs'])} proof rows of this ticket pass." if row["proofs"]
            else "Every proof row of this ticket passes."]
    page = (B["actions"].get(action) or {}).get("rel", "")
    if page:
        t["part"] = page.split("/")[0]
    work = work or work_dir_for(book)
    path = os.path.join(work, "tickets", f"{tid}.json")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as fh:
        json.dump(t, fh, indent=2, ensure_ascii=False)
        fh.write("\n")
    return row, t, path


def say_made(book, row, t, path, existing=False):
    print(f"wrote {row['id']}: {len(row['rules'])} rules, {len(row['proofs'])} proofs"
          + (f", waiting on {', '.join(row['waits_on'])}" if row["waits_on"] else ""))
    print(f"wrote {path}")
    try:
        import sync_atlas
        sync_atlas.check_ticket(t)
    except Exception as e:  # the agent fixes the words before the tracker sees them
        print(f"sync_atlas would refuse it, fix the file first: {e}")
    if "dev_category" not in t:
        print("add dev_category (UI, BE or UI+BE) to the file before a create")
    cmd = f"python3 {os.path.join(HERE, 'sync_atlas.py')} ticket --ticket {path} --book {book}"
    print("next: " + cmd + (" --existing <the ticket as list_issues read it>" if existing else ""))


def cmd_make(a):
    gap_ids = [g.strip() for g in (a.gaps or "").split(",") if g.strip()]
    row, t, path = make(a.book, a.action, gap_ids, a.kind, a.key, a.work)
    say_made(a.book, row, t, path, existing=bool(a.key))
    return 0


def cmd_attach(a):
    gap_ids = [g.strip() for g in a.gaps.split(",") if g.strip()]
    by_id = {r["id"]: r for r in gap_rows(a.book)}
    actions = sorted({action_of_gap(by_id[g]) for g in gap_ids if g in by_id})
    if len(actions) != 1:
        sys.exit(f"the gap rows must name one action, they name {actions or 'none'}")
    row, t, path = make(a.book, actions[0], gap_ids, a.kind, a.key, a.work)
    say_made(a.book, row, t, path, existing=True)
    return 0


# ---- sync ---------------------------------------------------------------------------------

def cmd_sync(a):
    import atlas_common as common
    B = parse(a.book)
    with open(a.tickets, encoding="utf-8") as fh:
        reply = json.load(fh)
    issues = reply if isinstance(reply, list) else reply.get("issues") or reply.get("rows") or []
    tickets = data.load(a.book, "tickets")
    have = {t["id"] for t in tickets}
    proofs = data.load(a.book, "proofs")
    added, kept, skipped = [], 0, 0
    for issue in issues:
        ids = [x for x in re.split(r"[,\s]+", common.ticket_book_id(issue) or "") if x]
        ids = [x for x in ids if x in B["rules"] or x in B["actions"]]
        if not ids:
            skipped += 1
            continue
        if issue["key"] in have:
            kept += 1
            continue
        rules = sorted({r for x in ids for r in ([x] if x in B["rules"] else levels.action_main_rules(B, x) or [x])})
        added.append({"id": issue["key"], "kind": "feature", "feature": levels.feature_of_block(B, rules[0]) or "",
                      "rules": rules, "proofs": proofs_of(proofs, rules), "reach": [],
                      "waits_on": waits_on(B, rules), "questions": {"shown": 0, "answered": 0}})
        have.add(issue["key"])
    if added:
        data.save(a.book, "tickets", tickets + added)
    print(f"added {len(added)}, kept {kept} that exist, skipped {skipped} with no rule or action in Book id")
    for t in added:
        print(f"  {t['id']}  {len(t['rules'])} rules")
    return 0


# ---- done ---------------------------------------------------------------------------------

def cmd_done(a):
    t = next((t for t in data.load(a.book, "tickets") if t["id"] == a.id), None)
    if t is None:
        sys.exit(f"no ticket {a.id} in data/tickets.json")
    if not t["proofs"]:
        print(f"{a.id} has no proof rows, so nothing says it is done: proofs.py missing {a.book} --ticket {a.id}")
        return 1
    by_id = {p["id"]: p for p in data.load(a.book, "proofs")}
    runs = data.load(a.book, "runs")
    bad = []
    for pid in t["proofs"]:
        result = data.proof_result(by_id[pid], runs) if pid in by_id else "not in proofs.json"
        if result != "pass":
            bad.append(f"{pid}  {result}")
    if bad:
        print("\n".join(bad))
        return 1
    print("done")
    return 0


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("list"); s.add_argument("book"); s.add_argument("--group", required=True, choices=GROUPS)
    for name, what in (("make", "action"), ("attach", "key")):
        s = sub.add_parser(name); s.add_argument("book"); s.add_argument(what)
        s.add_argument("--gaps", required=name == "attach", help="gap row ids, comma separated")
        s.add_argument("--kind", default="feature", choices=("feature", "bug"))
        s.add_argument("--work", help="the work folder; default as write-prd's check.py finds it")
        if name == "make":
            s.add_argument("--key", help="the tracker key, once the ticket exists")
    s = sub.add_parser("sync"); s.add_argument("book"); s.add_argument("--tickets", required=True)
    s = sub.add_parser("done"); s.add_argument("book"); s.add_argument("id")
    a = ap.parse_args(argv)
    try:
        return {"list": cmd_list, "make": cmd_make, "attach": cmd_attach, "sync": cmd_sync, "done": cmd_done}[a.cmd](a)
    except data.DataError as e:
        print(f"refused: {e}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
