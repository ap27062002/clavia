#!/usr/bin/env python3
"""Proves scan-gaps finds planted gaps and that its check fires.

1. Copies fixtures/sample-book twice (target and as-built), the sample code and the inventory
   into a temp folder. find.py must find 0 candidates: nothing differs yet.
2. Plants 3 known gaps:
   - the target book gets an action the code does not have (invoice.void)  -> missing-action
   - the inventory gets an action the target book does not have (customer.merge) -> stale-code
   - a target rule changes from today to decided, with a new number   -> rule-differs
   find.py must find all 3, and nothing else.
3. Confirms the 3 the way an agent would (done/<part>.json). check.py must pass.
4. Breaks one row at a time: no source quote (G2), a book id nobody has (G1), no slice id (G5),
   a home feature that is blank, not a live `in` scope row, or not the one its slice names (G12),
   a level that is not main, edge or blank (G13). A gap on a rule gets that rule's level.
   check.py must fail each time.
5. Seeds from fixtures/findings-sample.md. Each finding must become a candidate row.

Run: python3 test_scan.py      Exit code 1 when anything is wrong.
"""
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "..", "scripts"))
from run_script import run_script  # noqa: E402  a script run in a fork: same result, no slow start
os.environ["PRODUCT_BOOK_SETTINGS"] = os.path.join(HERE, "fixtures", "product-book.json")  # the Taskboard sample
FIX = os.path.join(HERE, "fixtures")
PLANTED = {"missing-action:invoice.void", "stale-code:customer.merge", "rule-differs:invoice.create.r.due-in-30"}
# One row per screen that calls something, always (#91): a script cannot see what a screen shows
# when an answer is not a plain success, so the confirmer answers each question.
SCREEN_ROWS = {f"rule-differs:screen.{s}.{case}" for s in ("customer-list", "invoice-list")
               for case in ("not-ok-answer", "where-actions-sit")}
# The sample's customer create refuses an empty email, so its control gets a control-and-save row too (#324).
SCREEN_ROWS |= {"rule-differs:screen.customer-list.new-customer.control-matches-save"}
SCREEN_ANSWERS = ("refused: the screen shows the refusal's reason; failed: an error line; "
                  "no status: treated as failed; new scope: n/a, the screen reads no scope; dialog input: n/a, no dialog; "
                  "offers: n/a, a typed box offers no choices; accepts: an empty email is stopped before the save; "
                  "refuses: nothing the save takes; promises: n/a, no hint")

VOID_PAGE = """---
id: invoice.void
kind: action
thing: invoice
verb: domain
title: Void an invoice
feature: feat.billing.scope.invoices
who_may: [actor.clerk]
started_from: [screen.invoice-list.void]
touches: []
writes_fields: [invoice.f.status]
writes_history: []
edits_kinds: []
ours: no-code-yet
status: draft
old_ids: []
---

# Void an invoice

## 1. What it does
A clerk voids an open invoice. The customer no longer owes it.

## 2. Rules

#### invoice.void.r.only-open · Only an open invoice can be voided
**If** the invoice is paid, **the system shall** refuse to void it.

```rule
id: invoice.void.r.only-open
ears: unwanted
uses: [invoice.f.status]
cases: []
states: []
status: decided
decision: dec.2026-01-20.reference-is-the-floor
questions: []
examples: []
proofs: []
sources:
  - ref:billing-guide.md "Only open invoices can be voided"
```
"""

failures = []


def run(*args):
    p = run_script([sys.executable, *args], cwd=HERE, capture_output=True, text=True)
    return p.returncode, p.stdout + p.stderr


def expect(ok, what, out=""):
    print(("PASS " if ok else "FAIL ") + what)
    if not ok:
        failures.append(what)
        if out:
            print("    " + out.strip().replace("\n", "\n    "))


def edit(path, old, new):
    with open(path) as fh:
        text = fh.read()
    assert old in text, f"{old!r} not in {path}"
    with open(path, "w") as fh:
        fh.write(text.replace(old, new))


def ids(gaps_dir, status=None):
    with open(os.path.join(gaps_dir, "gaps.json")) as fh:
        return {r["id"] for r in json.load(fh)["rows"] if status is None or r["status"] == status}


def cand(gaps_dir):
    with open(os.path.join(gaps_dir, "candidates.json")) as fh:
        return {r["id"]: r for r in json.load(fh)["rows"]}


def only(gaps, *prefixes):
    """The folder a scoped run (--only) writes to, inside the main gaps folder (#227)."""
    sys.path.insert(0, HERE)
    from common import scope_folder
    return os.path.join(gaps, scope_folder(prefixes))


def check_line(out, cid):
    for ln in out.splitlines():
        if ln.startswith(cid + " "):
            return int(ln.split()[2])
    return -1


def main():
    tmp = tempfile.mkdtemp(prefix="scan-gaps-test-")
    try:
        book, built = os.path.join(tmp, "book"), os.path.join(tmp, "book-as-built")
        inv = os.path.join(tmp, "inventory.json")
        gaps = os.path.join(tmp, "book-work", "gaps")
        shutil.copytree(os.path.join(FIX, "sample-book"), book)
        shutil.copytree(os.path.join(FIX, "sample-book"), built)
        shutil.copytree(os.path.join(FIX, "sample-src"), os.path.join(tmp, "sample-src"))
        shutil.copy(os.path.join(FIX, "inventory.json"), inv)
        find = ["find.py", book, "--as-built", built, "--inventory", inv]

        # 1. clean
        code, out = run(*find)
        expect(code == 0 and ids(gaps) == SCREEN_ROWS, "clean fixture gives 0 candidates, but one per screen", out)

        # 2. plant 3 gaps
        with open(os.path.join(book, "part-1-billing", "invoice", "void.md"), "w") as fh:
            fh.write(VOID_PAGE)
        edit(os.path.join(book, "part-1-billing", "invoice", "00-about.md"),
             "| create | invoice.create |", "| domain | invoice.void | ref:billing-guide.md \"voided\" |\n| create | invoice.create |")
        with open(inv) as fh:
            data = json.load(fh)
        data["actions"].append({"id": "customer.merge", "thing": "customer", "verb": "merge", "started_from": [],
                                "source": "app:server/billing.py \"def merge_customers(keep_id, drop_id):\""})
        # #207: a read-only item with no page is named by the book's done count, so it makes no work row here
        data["actions"].append({"id": "customer.lookup", "thing": "customer", "verb": "read", "only_reads": True,
                                "started_from": [{"kind": "automation", "ref": "send-reminders"}],
                                "source": "app:server/billing.py \"def merge_customers(keep_id, drop_id):\""})
        with open(inv, "w") as fh:
            json.dump(data, fh, indent=1)
        page = os.path.join(book, "part-1-billing", "invoice", "create.md")
        edit(page, "**the system shall** set it due 30 days later.", "**the system shall** set it due 14 days later.")
        edit(page, "status: today\ndecision: none", "status: decided\ndecision: dec.2026-01-20.reference-is-the-floor")
        edit(page, "cases: []\nstates: []\nstatus: decided", "cases: []\nstates: []\nlevel: edge\nstatus: decided")
        code, out = run(*find)
        found = ids(gaps)
        expect(PLANTED <= found, f"all 3 planted gaps found (missing: {sorted(PLANTED - found)})", out)
        expect(found == PLANTED | SCREEN_ROWS, f"nothing else found (extra: {sorted(found - PLANTED - SCREEN_ROWS)})", out)
        with open(os.path.join(gaps, "gaps.json")) as fh:
            rows = {r["id"]: r for r in json.load(fh)["rows"]}
        want = {"rule-differs:invoice.create.r.due-in-30": "slice.bill-a-customer",
                "missing-action:invoice.void": "slice.invoice-void", "stale-code:customer.merge": "slice.customer-merge"}
        got = {i: r.get("slice") for i, r in rows.items() if i not in SCREEN_ROWS}
        expect(got == want, f"each gap gets its book slice, or a suggested slice.<thing>-<slug> (got {got})")
        homes = {i: r.get("feature") for i, r in rows.items() if i not in SCREEN_ROWS}
        expect(homes == {"rule-differs:invoice.create.r.due-in-30": "feat.billing.scope.invoices",
                         "missing-action:invoice.void": "feat.billing.scope.invoices",
                         "stale-code:customer.merge": "feat.billing.scope.customers"},
               f"each gap gets its action's home feature; a gap whose action the book lacks gets its thing's (got {homes})")
        levels = {i: r.get("level") for i, r in rows.items() if i not in SCREEN_ROWS}
        expect(levels == {"rule-differs:invoice.create.r.due-in-30": "edge", "missing-action:invoice.void": "",
                          "stale-code:customer.merge": ""},
               f"a gap on a rule gets the rule's level; a gap not on a rule gets none (got {levels})")
        expect(all(r["part"] == "part-1-billing" for r in rows.values()), "every planted gap is put in its part")
        expect(os.path.isfile(os.path.join(gaps, "todo", "part-1-billing.json")), "todo file written for the part")
        code, out = run("check.py", gaps)
        expect(code == 1 and check_line(out, "G7") == 8, "check fails while 3 candidates and 5 screen rows are left (G7)", out)

        # 3. confirm the 3, as an agent would
        src = {"missing-action:invoice.void": "app:server/billing.py \"INVOICE_STATUSES = [\"",
               "stale-code:customer.merge": "app:server/billing.py \"def merge_customers(keep_id, drop_id):\"",
               "rule-differs:invoice.create.r.due-in-30": "app:server/billing.py \"due_days = 30\""}
        done = []
        for rid, r in rows.items():
            if rid in SCREEN_ROWS:
                done.append(dict(r, status="dropped", reason=SCREEN_ANSWERS, found_by="test-agent"))
                continue
            r = dict(r, status="confirmed", source=src[rid], found_by="test-agent")
            if r["kind"] == "missing-action":
                r["code_does"] = "invoice statuses are open and paid only; nothing voids an invoice"
                r["severity"] = "money"
            done.append(r)
        os.makedirs(os.path.join(gaps, "done"))
        done_path = os.path.join(gaps, "done", "part-1-billing.json")
        with open(done_path, "w") as fh:
            json.dump(done, fh, indent=1)
        code, out = run("join.py", gaps)
        expect(code == 0 and ids(gaps, "confirmed") == PLANTED, "join takes the agent's rows", out)
        code, out = run("check.py", gaps)
        expect(code == 0 and check_line(out, "R1") == 0, "check passes on 3 confirmed rows, every quote found", out)
        with open(os.path.join(gaps, "gaps.md")) as fh:
            md_text = fh.read()
        expect(all(i in md_text for i in PLANTED) and "## Confirmed: money (1)" in md_text,
               "gaps.md lists the 3 rows, worst first")

        # todo.2: the book's own README alias table can be stale (it names the main
        # checkout's folder, not a worktree's own copy); the inventory's source, read
        # fresh for this run, must win
        edit(os.path.join(book, "README.md"), "| app | ../sample-src |", "| app | ../no-such-folder |")
        code, out = run("check.py", gaps)
        expect(code == 0 and check_line(out, "R1") == 0,
               "R1 uses the inventory's source root, not a stale book README alias", out)
        edit(os.path.join(book, "README.md"), "| app | ../no-such-folder |", "| app | ../sample-src |")

        code, out = run("pick_sample.py", gaps, "--round", "1")
        expect(code == 0 and os.path.isfile(os.path.join(gaps, "review", "sample-round-1.json")) and "picked 3 of 3" in out,
               "the reviewer's sample is at least 20% of confirmed rows, at least 1 per part and 1 per slice", out)
        with open(os.path.join(gaps, "review", "sample-round-1.json")) as fh:
            picked = {r["slice"] for r in json.load(fh)}
        expect(picked == set(want.values()), f"every slice has a row in the sample (got {sorted(picked)})")

        # R2: with slices.md, a suggested slice is reported; with no slices.md, the suggestion is the id
        code, out = run("check.py", gaps)
        expect(check_line(out, "R2") == 2, "R2 reports the 2 suggested slices the book's slices.md lacks", out)
        os.rename(os.path.join(book, "slices.md"), os.path.join(tmp, "slices.md"))
        code, out = run("check.py", gaps)
        expect(code == 0 and check_line(out, "R2") == 0 and "no slices.md" in out,
               "R2 accepts suggested slice ids when the book has no slices.md", out)
        os.rename(os.path.join(tmp, "slices.md"), os.path.join(book, "slices.md"))

        # 4. break one row at a time
        for cid, key, bad in (("G2", "source", ""), ("G1", "book_id", "invoice.no-such-thing"),
                              ("G5", "slice", "none: not sure")):
            broken = [dict(r, **{key: bad}) if r["id"] == "stale-code:customer.merge" else r for r in done]
            with open(done_path, "w") as fh:
                json.dump(broken, fh, indent=1)
            run("join.py", gaps)
            code, out = run("check.py", gaps)
            expect(code == 1 and check_line(out, cid) == 1, f"check fires {cid} when a row has no {key}", out)
        # 4a. a row that cites a retired id: G1 names the page whose old_ids holds it, and its live id
        inv_page = os.path.join(book, "part-1-billing", "invoice", "create.md")
        with open(inv_page) as fh:
            page_text = fh.read()
        with open(inv_page, "w") as fh:
            fh.write(page_text.replace("old_ids: []", "old_ids: [invoice.create.r.gone -> invoice.create]", 1))
        broken = [dict(r, book_id="invoice.create.r.gone") if r["id"] == "stale-code:customer.merge" else r for r in done]
        with open(done_path, "w") as fh:
            json.dump(broken, fh, indent=1)
        run("join.py", gaps)
        code, out = run("check.py", gaps)
        expect(code == 1 and "an old id on part-1-billing/invoice/create.md; use invoice.create" in out,
               "G1 names the page whose old_ids holds a retired id, and its live id", out)
        with open(inv_page, "w") as fh:
            fh.write(page_text)
        with open(done_path, "w") as fh:
            json.dump(done, fh, indent=1)

        # 4b. one done/<part>.json alone, before join.py (the second run could not check one part)
        code, out = run("check.py", done_path)
        expect(code == 0 and check_line(out, "G1") == 0, "check.py checks one done/<part>.json alone", out)
        broken = [dict(r, source="") if r["id"] == "stale-code:customer.merge" else r for r in done]
        part_bad = os.path.join(gaps, "done", "part-9-bad.json")
        with open(part_bad, "w") as fh:
            json.dump(broken, fh, indent=1)
        code, out = run("check.py", part_bad)
        expect(code == 1 and check_line(out, "G2") == 1, "check.py on one part file fires G2 for its row", out)
        os.remove(part_bad)

        # 4c. one-way-door only when the row says what cannot be undone (it fitted every refused delete)
        one_way = [dict(r, severity="one-way-door") if r["id"] == "stale-code:customer.merge" else r for r in done]
        with open(done_path, "w") as fh:
            json.dump(one_way, fh, indent=1)
        code, out = run("check.py", done_path)
        expect(code == 1 and check_line(out, "G10") == 1,
               "G10 fires: a one-way-door row that does not say what cannot be undone", out)
        one_way = [dict(r, reason="cannot undo: the dropped customer's invoices move and its row is deleted, "
                                  "with no restore") if r["severity"] == "one-way-door" else r for r in one_way]
        with open(done_path, "w") as fh:
            json.dump(one_way, fh, indent=1)
        code, out = run("check.py", done_path)
        expect(code == 0 and check_line(out, "G10") == 0, "a one-way-door row with 'cannot undo: <what>' passes", out)
        with open(done_path, "w") as fh:
            json.dump(done, fh, indent=1)

        # 4d. every confirmed row names one home feature, shared by its whole slice
        merge = "stale-code:customer.merge"
        for what, change in (("a blank feature", {"feature": ""}),
                             ("a scope row no feature page has", {"feature": "feat.billing.scope.gone"}),
                             ("a scope row marked out", {"feature": "feat.billing.scope.refunds"}),
                             ("a slice whose rows name 2 features", {"slice": "slice.invoice-void"})):
            with open(done_path, "w") as fh:
                json.dump([dict(r, **change) if r["id"] == merge else r for r in done], fh, indent=1)
            code, out = run("check.py", done_path)
            expect(code == 1 and check_line(out, "G12") == 1, f"G12 fires on {what}", out)
        # 4e. a row's level is main, edge or blank; an old row with no level key passes
        due = "rule-differs:invoice.create.r.due-in-30"
        for what, level, want in (("a level that is not main or edge", "later", 1), ("main", "main", 0),
                                  ("blank", "", 0)):
            with open(done_path, "w") as fh:
                json.dump([dict(r, level=level) if r["id"] == due else r for r in done], fh, indent=1)
            code, out = run("check.py", done_path)
            expect(code == want and check_line(out, "G13") == want, f"G13 on {what}: {want}", out)
        with open(done_path, "w") as fh:
            json.dump([{k: v for k, v in r.items() if k != "level"} for r in done], fh, indent=1)
        code, out = run("check.py", done_path)
        expect(code == 0 and check_line(out, "G13") == 0, "an old row with no level key passes G13", out)
        old_rows = [{k: v for k, v in r.items() if k != "feature"} for r in done]
        with open(done_path, "w") as fh:
            json.dump(old_rows, fh, indent=1)
        code, out = run("check.py", done_path)
        expect(code == 0 and check_line(out, "G12") == 0 and check_line(out, "R3") == 0,
               "a done row with no feature key takes its candidate's, as join.py does", out)
        run("join.py", gaps)
        with open(os.path.join(gaps, "gaps.json")) as fh:
            joined = {r["id"]: r for r in json.load(fh)["rows"]}
        expect(joined["missing-action:invoice.void"].get("feature") == "feat.billing.scope.invoices",
               "join.py takes the candidate's feature when the done row has none")
        # #198: rows and candidates with no feature key, as on an app's old list
        cand_path = os.path.join(gaps, "candidates.json")
        with open(cand_path) as fh:
            cand_data = json.load(fh)
        with open(cand_path, "w") as fh:
            json.dump(dict(cand_data, rows=[{k: v for k, v in r.items() if k != "feature"} for r in cand_data["rows"]]),
                      fh, indent=1)
        code, out = run("check.py", done_path)
        expect(code == 1 and check_line(out, "G12") == 3 and "no feature key" in out,
               "#198: PLANTED FAULT caught: a row being written with no feature key fails G12 on its done file", out)
        run("join.py", gaps)
        code, out = run("check.py", gaps)
        with open(os.path.join(gaps, "gaps.json")) as fh:
            joined = {r["id"]: r for r in json.load(fh)["rows"]}
        expect(code == 0 and check_line(out, "G12") == 0 and check_line(out, "G14") == 0 and check_line(out, "R3") == 3,
               "#198: an old list with no feature keys blocks nothing, so a copy adds no block: R3 lists its rows", out)
        expect(all("feature" not in joined[i] for i in ("stale-code:customer.merge", "missing-action:invoice.void")),
               f"#198: join.py writes no guess on an old row (got {joined['stale-code:customer.merge']})")
        with open(cand_path, "w") as fh:
            json.dump(cand_data, fh, indent=1)
        with open(done_path, "w") as fh:
            json.dump(done, fh, indent=1)
        run("join.py", gaps)

        # 5. seed from a findings file
        code, out = run(*find, "--seed", os.path.join(FIX, "findings-sample.md"))
        seeded = {i for i in ids(gaps) if i.startswith("seed:")}
        expect(len(seeded) == 3, f"3 findings seeded as candidates (got {len(seeded)})", out)
        code, out = run("check.py", gaps, "--draft")
        expect(code == 0 and check_line(out, "G7") == 3, "check --draft passes with seeded candidates left", out)

        # 6. --only keeps a scoped run to its rows; nobody edits candidates.json by hand
        code, out = run(*find, "--only", "invoice.void")
        expect(set(cand(only(gaps, "invoice.void"))) == {"missing-action:invoice.void"}, f"--only invoice.void keeps 1 row (got {sorted(cand(only(gaps, 'invoice.void')))})", out)
        code, out = run(*find, "--only", "slice.customer-merge")
        expect(set(cand(only(gaps, "slice.customer-merge"))) == {"stale-code:customer.merge"}, f"--only <slice id> keeps that slice's row (got {sorted(cand(only(gaps, 'slice.customer-merge')))})", out)
        # #272: a ticket whose book id names a decided rule of an action the code lacks: the rule folds into the
        # action's missing-action row, and a scoped run on the rule kept no row, so the ticket had nothing to build
        code, out = run(*find, "--only", "invoice.void.r.only-open")
        got = sorted(cand(only(gaps, "invoice.void.r.only-open")))
        expect(got == ["missing-action:invoice.void"],
               f"#272: --only <a rule of a missing action> keeps the action's row (got {got})", out)
        # a rule the code already follows keeps no row, and the run says so
        code, out = run(*find, "--only", "customer.create.r.email-needed")
        expect(not cand(only(gaps, "customer.create.r.email-needed")) and "--only customer.create.r.email-needed: no row" in out,
               "#272: a scope that keeps no row says so", out)

        # 7. an unknown rule whose question has a default is a candidate, with the default as target
        page = os.path.join(book, "part-1-billing", "invoice", "create.md")
        edit(page, "status: decided\ndecision: dec.2026-01-20.reference-is-the-floor\nquestions: []",
             "status: unknown\ndecision: none\nquestions: [q.invoice-due-days]")
        edit(page, "## 8. Open questions\nNone: nothing is open.",
             "## 8. Open questions\n\n```question\nid: q.invoice-due-days\nblocks: [invoice.create.r.due-in-30]\n"
             "asks: How many days until an invoice is due?\nwhy_it_matters: customers pay late\n"
             "default_if_no_answer: due in 14 days\nwho_answers: finance\nstatus: open\n```")
        code, out = run(*find, "--only", "invoice.create")
        got = cand(only(gaps, "invoice.create"))
        r = got.get("rule-differs:invoice.create.r.due-in-30") or {}
        expect("due in 14 days" in r.get("target_says", ""),
               f"an unknown rule with a question default is listed, default as target (got {r.get('target_says')})", out)
        edit(page, "default_if_no_answer: due in 14 days", "default_if_no_answer: none: nobody knows")
        code, out = run(*find, "--only", "invoice.create")
        expect("rule-differs:invoice.create.r.due-in-30" not in cand(only(gaps, "invoice.create")),
               "an unknown rule whose question has no default is not listed", out)

        # 6. a decided rule we add beyond the reference (ours: yes) is still a gap when the code lacks it
        #    (second end-to-end run: email.delete.r.check-again never reached the gap list)
        cpage = os.path.join(book, "part-1-billing", "customer", "create.md")
        edit(cpage, "status: today\ndecision: none", "status: decided\nours: yes\ndecision: none")
        code, out = run(*find, "--only", "customer.create")
        expect("rule-differs:customer.create.r.email-needed" in cand(only(gaps, "customer.create")),
               "a decided rule marked ours: yes that the as-built book has as today is listed", out)

        # 8. --only says how many seeded findings rows it dropped (the second run dropped 692 with no word)
        code, out = run(*find, "--seed", os.path.join(FIX, "findings-sample.md"), "--only", "customer.create")
        expect("--only dropped" in out and "seeded findings rows" in out,
               "--only says how many seeded findings rows it dropped", out)

        # 9. a decided ripple row with the same answer word but another case is a candidate (the A/B test row)
        page = os.path.join(book, "part-1-billing", "invoice", "create.md")
        edit(page, "| block | a missing customer refuses the invoice | n/a: no rule block yet | today |",
             "| block | a missing customer refuses the invoice and names the customer id | n/a: no rule block yet | decided |")
        code, out = run(*find, "--only", "invoice.create~")
        expect(any(k.endswith("invoice.create~invoice.l.customer") for k in cand(only(gaps, "invoice.create~"))),
               f"a decided ripple row with the same answer but another case is listed (got {sorted(cand(only(gaps, 'invoice.create~')))})", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    test_chunk()
    test_sibling_concern()
    test_more_fixes()
    test_join_fixes()
    test_check_g8()
    test_show_code()
    test_screen_texts_built()
    test_merge_keeps_worse_severity()
    test_fold_keeps_each_code_site()
    test_stored_shapes()
    test_marked_not_built()
    test_trigger_path()
    test_sibling_more_concerns()
    test_sibling_answered()
    test_sibling_false_leads()
    test_history_copies_a_field_of_another_thing()
    test_one_row_for_one_missing_cause()
    test_code_that_never_runs()
    test_seeded_once()
    test_false_effect_severity()
    test_second_press()
    test_hazards()
    test_known_traps()
    test_long_lines()
    test_reads_no_writer()
    test_decided_differently()
    test_decided_differently_on_a_listed_field()
    test_home_feature()
    test_uneven_pre_checks()
    test_join_also()
    test_hazard_reader()
    test_old_versions()
    test_id_gone()
    test_not_ok_answers()
    test_controls_against_save()
    test_where_actions_sit()
    test_how_records_open()
    test_slice_feature()
    test_no_code()
    test_list_matches_join()
    test_no_false_leads()
    test_no_silent_skip()
    test_two_scopes()
    test_scope_reaches_full_list()
    test_kind_change_keeps_id()
    test_mapped_twice()
    test_near_copy_reads()
    test_target_quotes_the_book()
    test_renamed_ids()
    test_rename_ids_keeps_close()
    test_rename_clash()
    test_cited_ids()
    test_no_word_guesses()
    test_shared_gates()
    test_loading_from_empty()
    test_effect_calls_prop()
    test_reads_in_a_row()
    test_settings_read_when_run()
    test_set_only_at_create()
    test_worked_out_apart()
    test_link_picker_states()
    test_mapped_in_backend()
    test_gate_made_elsewhere()

    print()
    print("ok" if not failures else f"{len(failures)} failed")
    sys.exit(1 if failures else 0)


def fresh_book():
    """A new, untouched copy of the sample book (target, as-built, code, inventory),
    in its own temp folder. Returns (tmp, book, built, inv, gaps, find_cmd)."""
    tmp = tempfile.mkdtemp(prefix="scan-gaps-more-test-")
    book, built = os.path.join(tmp, "book"), os.path.join(tmp, "book-as-built")
    inv = os.path.join(tmp, "inventory.json")
    gaps = os.path.join(tmp, "book-work", "gaps")
    shutil.copytree(os.path.join(FIX, "sample-book"), book)
    shutil.copytree(os.path.join(FIX, "sample-book"), built)
    shutil.copytree(os.path.join(FIX, "sample-src"), os.path.join(tmp, "sample-src"))
    shutil.copy(os.path.join(FIX, "inventory.json"), inv)
    find = ["find.py", book, "--as-built", built, "--inventory", inv]
    return tmp, book, built, inv, gaps, find


INVOICE_OPENS = "| screen.invoice-list.k.how-records-open | how-records-open | n/a: each row shows the invoice itself, and names no other record |"
ALWAYS_RULE = (
    "## 9. Always-true rules\n\n"
    "#### invoice.r.always-numbered · Every invoice has a number\n"
    "**The system shall** give every invoice a unique number when it is made.\n\n"
    "```rule\n"
    "id: invoice.r.always-numbered\n"
    "ears: ubiquitous\n"
    "uses: []\n"
    "cases: []\n"
    "states: []\n"
    "status: decided\n"
    "decision: dec.2026-01-20.reference-is-the-floor\n"
    "questions: []\n"
    "examples: []\n"
    "proofs: []\n"
    "sources:\n"
    "  - app:server/billing.py \"invoice_number =\"\n"
    "```"
)


def test_more_fixes():
    """Planted cases for todo.4 to todo.15 (the gap confirmer's own find.py fixes),
    one isolated book copy per case so none of them step on another's edits."""

    # todo.4: status differs, but the rule's own sentence is the same word for word:
    # not worth a confirmer's time
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        page = os.path.join(book, "part-1-billing", "customer", "create.md")
        edit(page, "status: today\ndecision: none", "status: decided\ndecision: none")
        code, out = run(*find, "--only", "customer.create.r.email-needed")
        expect("rule-differs:customer.create.r.email-needed" not in cand(only(gaps, "customer.create.r.email-needed")),
               "todo.4: a status-only difference with the same rule text is not a candidate", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    # todo.5: part-way severity only for a thing whose own page says people run
    # through it over time (runs: yes); the sample things say runs: no
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        page = os.path.join(book, "part-1-billing", "invoice", "create.md")
        edit(page, "**the system shall** set it due 30 days later.", "**the system shall** set it due 14 days later.")
        edit(page, "status: today\ndecision: none", "status: decided\ndecision: none")
        code, out = run(*find, "--only", "invoice.create.r.due-in-30")
        r = cand(only(gaps, "invoice.create.r.due-in-30")).get("rule-differs:invoice.create.r.due-in-30") or {}
        expect(r.get("severity") == "normal",
               f"todo.5: a thing with runs: no gets severity normal (got {r.get('severity')!r})", out)
        about = os.path.join(book, "part-1-billing", "invoice", "00-about.md")
        edit(about, "runs: no", "runs: yes")
        code, out = run(*find, "--only", "invoice.create.r.due-in-30")
        r = cand(only(gaps, "invoice.create.r.due-in-30")).get("rule-differs:invoice.create.r.due-in-30") or {}
        expect(r.get("severity") == "part-way",
               f"todo.5: a thing with runs: yes gets severity part-way (got {r.get('severity')!r})", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    # todo.6: a keep-and-erase row is a privacy candidate only for a thing that has
    # a personal field; invoice has none, customer has one (email)
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        edit(os.path.join(built, "part-1-billing", "customer", "00-about.md"),
             "Customers are kept until an admin deletes them.", "Customers are kept forever, with no erase.")
        edit(os.path.join(built, "part-1-billing", "invoice", "00-about.md"),
             "Invoices are kept forever.", "Invoices are kept for 7 years, then erased.")
        code, out = run(*find, "--only", "customer.keep", "--only", "invoice.keep")
        got = cand(only(gaps, "customer.keep", "invoice.keep"))
        expect(any(k.startswith("privacy:customer.keep") for k in got),
               f"todo.6: a keep row of a thing with a personal field is a candidate (got {sorted(got)})", out)
        expect(not any(k.startswith("privacy:invoice.keep") for k in got),
               f"todo.6: a keep row of a thing with no personal field is not a candidate (got {sorted(got)})", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    # todo.7: a second ripple row that cites the same rule folds into that rule's own
    # row, instead of becoming a row of its own (one code cause, one row)
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        page = os.path.join(book, "part-1-billing", "invoice", "create.md")
        edit(page, "**the system shall** set it due 30 days later.", "**the system shall** set it due 14 days later.")
        edit(page, "status: today\ndecision: none", "status: decided\ndecision: none")
        edit(page,
             '| invoice.create~invoice.l.customer | invoice.l.customer | block | a missing customer refuses '
             'the invoice | n/a: no rule block yet | today | app:server/billing.py "no such customer" |',
             '| invoice.create~invoice.l.customer | invoice.l.customer | block | a missing customer refuses '
             'the invoice | n/a: no rule block yet | today | app:server/billing.py "no such customer" |\n'
             '| invoice.create~invoice.l.customer-extra | invoice.l.customer | cascade | a second effect '
             'that follows the same rule | invoice.create.r.due-in-30 | decided | '
             'app:server/billing.py "due_days = 30" |')
        code, out = run(*find, "--only", "invoice.create")
        got = cand(only(gaps, "invoice.create"))
        expect("rule-differs:invoice.create.r.due-in-30" in got, "the rule itself is still a candidate", out)
        expect("ripple-differs:invoice.create~invoice.l.customer-extra" not in got,
               f"todo.7: a ripple row citing the same rule folds into it, not a row of its own (got {sorted(got)})", out)
        expect("invoice.create~invoice.l.customer-extra" in got.get("rule-differs:invoice.create.r.due-in-30", {}).get("code_does", ""),
               "the folded ripple's evidence is appended to the rule row's code_does", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    # todo.8: a "keep" ripple row the as-built book lacks is not a gap when the
    # action never writes the linked table in the first place
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        page = os.path.join(book, "part-1-billing", "invoice", "create.md")
        edit(page,
             '| invoice.create~invoice.l.customer | invoice.l.customer | block | a missing customer refuses '
             'the invoice | n/a: no rule block yet | today | app:server/billing.py "no such customer" |',
             '| invoice.create~invoice.l.customer | invoice.l.customer | keep | the customer id is stored and '
             'never changes | n/a: no rule cited | decided | app:server/billing.py "no such customer" |')
        bpage = os.path.join(built, "part-1-billing", "invoice", "create.md")
        edit(bpage,
             '| invoice.create~invoice.l.customer | invoice.l.customer | block | a missing customer refuses '
             'the invoice | n/a: no rule block yet | today | app:server/billing.py "no such customer" |\n',
             '')  # the as-built book never had a row for this link
        code, out = run(*find, "--only", "invoice.create~invoice.l.customer")
        expect("ripple-differs:invoice.create~invoice.l.customer" not in cand(only(gaps, "invoice.create~invoice.l.customer")),
               "todo.8: a keep row the as-built book lacks is not a gap when the action never writes "
               "the linked table (invoice.create never writes customers)", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    # todo.9: a thing-level rule on a thing with no code at all is folded (dropped):
    # the thing's missing actions already carry the gap
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        edit(os.path.join(book, "part-1-billing", "invoice", "00-about.md"),
             "## 9. Always-true rules\nNone: every rule belongs to an action.", ALWAYS_RULE)
        with open(inv) as fh:
            data = json.load(fh)
        data["actions"] = [a for a in data["actions"] if a["id"] != "invoice.create"]
        with open(inv, "w") as fh:
            json.dump(data, fh, indent=1)
        code, out = run(*find, "--only", "invoice")
        got = cand(only(gaps, "invoice"))
        expect("missing-action:invoice.create" in got, "the missing action itself is still listed", out)
        expect("rule-differs:invoice.r.always-numbered" not in got,
               f"todo.9: a thing-level rule on a thing with zero code is folded, not its own row "
               f"(got {sorted(got)})", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    # todo.15: a thing-level rule's suggested slice is slice.<thing>-rules, not
    # slice.<thing>-<gap kind> (the gap kind is not a slug a person would pick)
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        edit(os.path.join(book, "part-1-billing", "invoice", "00-about.md"),
             "## 9. Always-true rules\nNone: every rule belongs to an action.", ALWAYS_RULE)
        code, out = run(*find, "--only", "invoice.r.always-numbered")
        r = cand(only(gaps, "invoice.r.always-numbered")).get("rule-differs:invoice.r.always-numbered") or {}
        expect(r.get("slice") == "slice.invoice-rules",
               f"todo.15: a thing-level rule's slice names the thing, not the gap kind (got {r.get('slice')!r})", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    # todo.10: a missing-screen-control candidate is dropped when the control's own
    # quote is still found in its file (a shifted inventory id, not a missing control)
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        edit(os.path.join(book, "screens", "index.md"),
             '| screen.invoice-list.new-invoice | New invoice | top of the list | invoice.create | '
             'actor.clerk | app:web/InvoiceList.tsx "New invoice" |',
             '| screen.invoice-list.new-invoice | New invoice | top of the list | invoice.create | '
             'actor.clerk | app:web/InvoiceList.tsx "New invoice" |\n'
             '| screen.invoice-list.new-invoice-2 | New invoice | top of the list | invoice.create | '
             'actor.clerk | app:web/InvoiceList.tsx "New invoice" |\n'
             '| screen.invoice-list.ghost-button | Ghost button | top of the list | invoice.create | '
             'actor.clerk | app:web/InvoiceList.tsx "This text is not in the file" |')
        code, out = run(*find, "--only", "screen.invoice-list")
        got = cand(only(gaps, "screen.invoice-list"))
        expect("missing-screen-control:screen.invoice-list.new-invoice-2" not in got,
               f"todo.10: a quote still found in its file is not a missing control (got {sorted(got)})", out)
        expect("missing-screen-control:screen.invoice-list.ghost-button" in got,
               "a quote really not found is still a missing control", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    # todo.11: controls_with_unmatched_job is not always missing-action: a variable
    # job ("job not known") is unknown, not missing; a control already joined to a
    # real action for another job plainly has code
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        with open(inv) as fh:
            data = json.load(fh)
        data["gaps"]["controls_with_unmatched_job"] = [
            "screen.customer-list.new-customer: Some Automation: job not known",
            "screen.invoice-list.new-invoice: Another Automation: job rename is not one the automation does",
        ]
        for c in data["screen_controls"]:
            if c["id"] == "screen.invoice-list.new-invoice":
                c["actions"] = ["invoice.create"]
        with open(inv, "w") as fh:
            json.dump(data, fh, indent=1)
        code, out = run(*find)
        got = cand(gaps)
        expect("missing-action:screen.customer-list.new-customer" not in got,
               f"todo.11: a job sent as a variable is unknown, not missing (got {sorted(got)})", out)
        expect("missing-action:screen.invoice-list.new-invoice" not in got,
               f"todo.11: a control already joined to a real action is not missing (got {sorted(got)})", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    # #214: "nothing in the code starts this action" holds only when the reader read the screens.
    # A no-code app's pages are not read, so its actions have no screen start and are not stale.
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        with open(inv) as fh:
            data = json.load(fh)
        data["gaps"]["actions_with_no_start"] = ["invoice.create"]
        with open(inv, "w") as fh:
            json.dump(data, fh, indent=1)
        code, out = run(*find)
        expect("stale-code:invoice.create" in cand(gaps), "#214: an action nothing starts is stale code", out)
        data["gaps"]["screens_not_read"] = ["be:entities/e_interface/billing_2.json: a no-code app's pages are not read"]
        with open(inv, "w") as fh:
            json.dump(data, fh, indent=1)
        code, out = run(*find)
        expect("stale-code:invoice.create" in cand(gaps),
               "#214: one no-code page is not read, but the reader read the invoice list (it found a control there), "
               "so an action the book starts there and nothing in the code starts is stale code", out)
        data["screen_controls"] = [c for c in data["screen_controls"] if not c["id"].startswith("screen.invoice-list.")]
        with open(inv, "w") as fh:
            json.dump(data, fh, indent=1)
        code, out = run(*find)
        got = cand(gaps)
        expect("stale-code:invoice.create" not in got,
               f"#214: the invoice list is the page not read, so an action with no start found there is not stale code "
               f"(got {sorted(got)})", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    # todo.12: an automation called only by another automation, never the frontend,
    # is a missing-automation-file gap too
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        with open(inv) as fh:
            data = json.load(fh)
        data["automations"].append({"id": "auto-known", "name": "Known caller", "version": 1, "trigger": [],
                                    "writes": [], "reads": [], "calls": ["auto-missing"],
                                    "source": "app:server/billing.py \"known\""})
        with open(inv, "w") as fh:
            json.dump(data, fh, indent=1)
        code, out = run(*find)
        got = cand(gaps)
        expect("missing-automation-file:auto-missing" in got,
               f"todo.12: an automation called only by another automation is a gap too (got {sorted(got)})", out)
        expect("Known caller" in got.get("missing-automation-file:auto-missing", {}).get("target_says", ""),
               "the row names the automation that calls it", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    # todo.13: the rule's own sentence is kept whole in target_says, not cut at the
    # old 300 characters (the part that showed the real difference was often cut,
    # so a confirmer had to reopen the page)
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        page = os.path.join(book, "part-1-billing", "invoice", "create.md")
        long_tail = " ".join(f"word{i}" for i in range(60))  # well over 300 characters
        edit(page, "**the system shall** set it due 30 days later.",
             f"**the system shall** set it due 30 days later, and also: {long_tail}.")
        edit(page, "status: today\ndecision: none", "status: decided\ndecision: none")
        code, out = run(*find, "--only", "invoice.create.r.due-in-30")
        r = cand(only(gaps, "invoice.create.r.due-in-30")).get("rule-differs:invoice.create.r.due-in-30") or {}
        expect("word59" in r.get("target_says", ""),
               f"todo.13: the full rule sentence is kept, not cut at 300 characters (len {len(r.get('target_says', ''))})", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    # todo.14: a target screen-text row marked match: no is a rule-differs candidate
    # by itself (found from the target book alone, no as-built needed)
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        page = os.path.join(book, "part-1-billing", "invoice", "create.md")
        edit(page, "## 7. Screen text that must match\nNone: the button says New invoice and nothing more.",
             "## 7. Screen text that must match\n"
             "| id | screen control | text shown | what really happens | rule | match |\n"
             "|---|---|---|---|---|---|\n"
             "| invoice.create.t.confirm | screen.invoice-list.new-invoice | New invoice | "
             "the invoice is due in 30 days, which the button does not say | n/a: no rule cited | no |")
        code, out = run(*find, "--only", "invoice.create.t")
        expect("rule-differs:invoice.create.t.confirm" in cand(only(gaps, "invoice.create.t")),
               "todo.14: a screen-text row marked match: no is a candidate", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    # #832: a screen's own timing claim about its own effect, checked against the rule it
    # cites -- not only once a person has already noticed and set match: no
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        page = os.path.join(book, "part-1-billing", "invoice", "create.md")
        edit(page, "\n\n## 3. Examples",
             "\n\n#### invoice.create.r.visible-now · The invoice is visible right away\n"
             "**When** an invoice is made, **the system shall** show it to the customer right away.\n\n"
             "```rule\n"
             "id: invoice.create.r.visible-now\n"
             "ears: event\nuses: []\ncases: []\nstates: []\nstatus: today\ndecision: none\n"
             "questions: []\nexamples: []\nproofs: []\n"
             "sources:\n  - app:server/billing.py \"due_days = 30\"\n"
             "```\n\n## 3. Examples")
        edit(page, "## 7. Screen text that must match\nNone: the button says New invoice and nothing more.",
             "## 7. Screen text that must match\n"
             "| id | screen control | text shown | what really happens | rule | match |\n"
             "|---|---|---|---|---|---|\n"
             "| invoice.create.t.visible | screen.invoice-list.new-invoice | "
             "Your invoice is not shown until you confirm it | shown to the customer right away once saved | "
             "invoice.create.r.visible-now | yes |\n"
             "| invoice.create.t.visible-ok | screen.invoice-list.new-invoice | "
             "Your invoice is shown right away | shown to the customer right away once saved | "
             "invoice.create.r.visible-now | yes |\n"
             "| invoice.create.t.uncited | screen.invoice-list.new-invoice | "
             "Nothing happens until you confirm it | n/a | n/a: no rule cited | yes |")
        code, out = run(*find, "--only", "invoice.create.t")
        got = cand(only(gaps, "invoice.create.t"))
        expect("rule-differs:invoice.create.t.visible" in got,
               "#832: a DEFERRED screen-text claim against a rule that claims IMMEDIATE is a "
               "candidate, even though match says yes (planted fault)", out)
        expect("rule-differs:invoice.create.t.visible-ok" not in got,
               "#832: a screen-text timing claim that matches its cited rule's own claim is not a candidate", out)
        expect("rule-differs:invoice.create.t.uncited" in got,
               "#832: a screen text making a timing claim with no rule cited is a candidate too "
               "(planted fault)", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    # #833: (a) a not-built page's own `ours: no-code-yet` must be read directly -- an
    # inventory entry that happens to share the id must never suppress the row
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        with open(os.path.join(book, "part-1-billing", "invoice", "void.md"), "w") as fh:
            fh.write(VOID_PAGE)
        edit(os.path.join(book, "part-1-billing", "invoice", "00-about.md"),
             "| create | invoice.create |", "| domain | invoice.void | ref:billing-guide.md \"voided\" |\n| create | invoice.create |")
        with open(inv) as fh:
            data = json.load(fh)
        # something else in the code happens to share this exact id -- the absence check
        # alone (missing_actions) would call the not-built page covered by this
        data["actions"].append({"id": "invoice.void", "thing": "invoice", "verb": "domain", "started_from": [],
                                "source": "app:server/billing.py \"def unrelated_void_helper():\""})
        with open(inv, "w") as fh:
            json.dump(data, fh, indent=1)
        code, out = run(*find, "--only", "invoice.void")
        expect("missing-action:invoice.void" in cand(only(gaps, "invoice.void")),
               "#833a: a no-code-yet page is still a candidate even though the inventory has "
               "an entry under the same id (planted fault)", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    # #833: (b) a code catalogue entry with no book row of its own is a gap, even when its
    # id string happens to be quoted inside some other page's table cell
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        page = os.path.join(book, "part-1-billing", "invoice", "create.md")
        edit(page, "## 8. Open questions\nNone: nothing is open.",
             "## 8. Open questions\nNone: nothing is open.\n\n"
             "## 9. Catalogue (test only)\n"
             "| id | name |\n"
             "|---|---|\n"
             "| kind.step.webhook | Webhook step |")
        # a mention of the uncovered id inside a wholly unrelated cell must not count as
        # the book having a row of its own for it
        edit(page, "a missing customer refuses the invoice |",
             "a missing customer refuses the invoice (see also kind.step.delay) |")
        with open(inv) as fh:
            data = json.load(fh)
        data["kinds"] = [{"list": "step", "value": "webhook"}, {"list": "step", "value": "delay"}]
        with open(inv, "w") as fh:
            json.dump(data, fh, indent=1)
        code, out = run(*find, "--only", "kind.step")
        got = cand(only(gaps, "kind.step"))
        expect("missing-catalogue-entry:kind.step.delay" in got,
               "#833b: a catalogue entry with no book row of its own is a candidate, even "
               "though its id is quoted inside another page's table cell (planted fault)", out)
        expect("missing-catalogue-entry:kind.step.webhook" not in got,
               "#833b: a catalogue entry that does have its own book row is not a candidate", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    # todo.16a: a bullet naming 2 distinct ids holds 2 gaps, and seed.py splits it
    tmp = tempfile.mkdtemp(prefix="scan-gaps-seed-test-")
    try:
        findings = os.path.join(tmp, "unsorted.md")
        with open(findings, "w") as fh:
            fh.write("# Findings\n\n## Section\n"
                     "- **bug** q.invoice-due-days and q.invoice-currency both need review.\n")
        code, out = run("seed.py", findings)
        expect(code == 0 and "2 findings would be seeded" in out,
               f"todo.16: a bullet naming 2 ids splits into 2 seed rows (got {out.strip()!r})", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    # a findings folder: open part files only, F- ids in the hint, never in the row id
    folder = os.path.join(FIX, "findings-sample")
    code, out = run("seed.py", folder)
    expect(code == 0 and "3 findings would be seeded" in out,
           f"a findings folder seeds its 3 open findings only (got {out.strip()!r})", out)
    sys.path.insert(0, HERE)
    import seed as seed_mod
    got = seed_mod.rows(folder)
    expect(all("#F-2026-02-01-" in r["hint"] for r in got),
           f"a folder finding's hint names its F- id (got {[r['hint'] for r in got]})", "")
    expect(not any("f-2026" in r["id"] for r in got),
           f"the F- id is not in the row id (got {[r['id'] for r in got]})", "")

    # log and code-quality bullets are not gaps; bug and book-error bullets are
    skip_folder = os.path.join(FIX, "findings-skip")
    code, out = run("seed.py", skip_folder)
    expect(code == 0 and "2 findings would be seeded" in out,
           f"log and code-quality bullets are not seeded (got {out.strip()!r})", out)
    got = seed_mod.rows(skip_folder)
    expect(sorted(r["hint"].split("word: ")[1].split(" ")[0] for r in got) == ["book-error", "bug"],
           f"only the bug and book-error bullets are seeded (got {[r['hint'] for r in got]})", "")

    # todo.16b: a bullet naming a rule find.py already made a candidate for is not
    # seeded again
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        page = os.path.join(book, "part-1-billing", "invoice", "create.md")
        edit(page, "**the system shall** set it due 30 days later.", "**the system shall** set it due 14 days later.")
        edit(page, "status: today\ndecision: none", "status: decided\ndecision: none")
        findings = os.path.join(tmp, "unsorted.md")
        with open(findings, "w") as fh:
            fh.write("# Findings\n\n## Section\n"
                     "- **bug** invoice.create.r.due-in-30 fires the wrong number of days. (someone)\n")
        code, out = run(*find, "--seed", findings)
        got = cand(gaps)
        seeded = [k for k in got if k.startswith("seed:")]
        expect(seeded == [],
               f"todo.16: a bullet naming a rule find.py already has a candidate for is not seeded (got {seeded})", out)
        expect("rule-differs:invoice.create.r.due-in-30" in got, "the rule's own candidate is still there", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def gap_row(rid, book_id, slice_):
    return {"id": rid, "kind": "rule-differs", "book_id": book_id, "part": "part-1", "target_says": "t",
            "code_does": "c", "source": "", "severity": "normal", "slice": slice_, "status": "candidate",
            "reason": "", "found_by": "find.py", "hint": ""}


ROLLBACK_RULE = (
    "#### invoice.create.r.header-rollback \u00b7 A create that fails part way leaves nothing behind\n"
    "**If** the second write fails after the invoice row is stored, **then the system shall** "
    "delete the row again, so nothing is half-created and the clerk can simply retry.\n\n"
    "```rule\n"
    "id: invoice.create.r.header-rollback\n"
    "ears: unwanted\n"
    "uses: [invoice.f.status]\n"
    "cases: []\n"
    "states: []\n"
    "status: today\n"
    "decision: none\n"
    "questions: []\n"
    "examples: []\n"
    "proofs: []\n"
    "sources:\n"
    "  - app:server/billing.py \"due_days = 30\"\n"
    "```\n\n"
    "#### invoice.create.r.due-in-30"
)


def test_sibling_concern():
    """A concern settled on one action of a verb and never mentioned by its sibling.

    Two real misses in one day were invisible to every other pass, because the book's
    rules, ripple rows and part-way rows are all written per action and nothing ever put
    two actions of the same verb side by side. Planted here on the sample app's own two
    creates: `invoice.create` learns to roll back a half-finished create, `customer.create`
    says nothing about it, and nothing else in the book changes.
    """
    # a. clean: the two creates differ in every rule they have, and that is NOT a gap --
    #    an invoice is due in 30 days and a customer needs an email, and diffing rule tails
    #    would report both. Nothing fires until a listed concern is one-sided.
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        code, out = run(*find)
        sib = {i for i in cand(gaps) if i.startswith("sibling-differs:")}
        expect(code == 0 and sib == set(),
               f"sibling: two creates with wholly different rules are not a gap (got {sorted(sib)})", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    # b. planted: invoice.create answers rollback, customer.create never mentions it
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        page = os.path.join(book, "part-1-billing", "invoice", "create.md")
        edit(page, "#### invoice.create.r.due-in-30", ROLLBACK_RULE)
        code, out = run(*find)
        rows = cand(gaps)
        want = "sibling-differs:customer.create.rollback"
        expect(want in rows, f"sibling: the silent sibling is named (got {sorted(rows)})", out)
        expect("sibling-differs:invoice.create.rollback" not in rows,
               "sibling: the page that ANSWERS the concern is not itself a gap", out)
        if want in rows:
            r = rows[want]
            expect(r["kind"] == "sibling-differs" and r["book_id"] == "customer.create"
                   and "invoice.create" in r["target_says"],
                   f"sibling: the row names the concern, the verb and the sibling that settles it (got {r})")
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    # c. the page itself clears it: one line of prose saying why it does not apply is enough,
    #    because only the page can say the silence was deliberate
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        edit(os.path.join(book, "part-1-billing", "invoice", "create.md"),
             "#### invoice.create.r.due-in-30", ROLLBACK_RULE)
        edit(os.path.join(book, "part-1-billing", "customer", "create.md"),
             "## 2. Rules",
             "## 2. Rules\n\nA customer create writes one row and nothing else, so there is "
             "nothing to roll back when it fails.\n")
        code, out = run(*find)
        rows = cand(gaps)
        expect("sibling-differs:customer.create.rollback" not in rows,
               f"sibling: a page that accounts for the concern in prose is cleared (got {sorted(rows)})", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def test_chunk():
    """todo.3: SKILL.md says split a part over 60 candidates into two halves, but a real
    run had parts of 205 to 888 rows, chunked by hand. chunk.py must do it: at most 60
    rows a chunk, rows of one thing kept together, a thing bigger than 60 cut into
    pieces of exactly 60."""
    tmp = tempfile.mkdtemp(prefix="scan-gaps-chunk-test-")
    try:
        gaps = os.path.join(tmp, "gaps")
        todo = os.path.join(gaps, "todo")
        os.makedirs(todo)
        rows = [gap_row(f"rule-differs:thing-a.create.r.x{i}", f"thing-a.create.r.x{i}", "slice.thing-a-create")
                for i in range(70)]
        rows += [gap_row(f"rule-differs:thing-b.create.r.x{i}", f"thing-b.create.r.x{i}", "slice.thing-b-create")
                 for i in range(60)]
        with open(os.path.join(todo, "part-1-billing.json"), "w") as fh:
            json.dump(rows, fh)
        code, out = run("chunk.py", gaps)
        expect(code == 0, "chunk.py exits 0", out)
        expect(not os.path.exists(os.path.join(todo, "part-1-billing.json")),
               "chunk.py removes the single todo/<part>.json it replaces")
        chunk_files = sorted(f for f in os.listdir(todo) if f.startswith("part-1-billing-"))
        expect(len(chunk_files) == 3, f"a 70-row thing and a 60-row thing make 3 chunks (got {chunk_files})", out)
        total, things = 0, []
        for f in chunk_files:
            with open(os.path.join(todo, f)) as fh:
                cr = json.load(fh)
            expect(len(cr) <= 60, f"{f} has at most 60 rows (got {len(cr)})")
            total += len(cr)
            things.append({r["book_id"].split(".")[0] for r in cr})
        expect(total == 130, f"no row lost or duplicated across chunks (got {total})")
        expect(all(len(t) == 1 for t in things), f"each chunk holds rows of one thing only (got {things})")

        # a rerun with no single todo/<part>.json left (find.py's own cleanup leaves
        # chunk files alone until it writes fresh ones) touches nothing
        code, out = run("chunk.py", gaps)
        expect(code == 0 and "nothing chunked" in out, "a part with no un-chunked file left is untouched", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def test_join_fixes():
    """todo.19: join.py false and repeat rows.
    - two chunk files of the same part (chunk.py) can both touch one border id;
      the later chunk wins instead of being refused.
    - a gap two confirmers each dropped as "same as" the other is never confirmed;
      join.py must list that, not silently lose it."""
    tmp = tempfile.mkdtemp(prefix="scan-gaps-join-test-")
    try:
        gaps = os.path.join(tmp, "gaps")
        done = os.path.join(gaps, "done")
        os.makedirs(done)
        a = gap_row("rule-differs:thing-a.r.x1", "thing-a.r.x1", "slice.thing-a-create")
        b = gap_row("rule-differs:thing-a.r.x2", "thing-a.r.x2", "slice.thing-a-create")
        with open(os.path.join(gaps, "candidates.json"), "w") as fh:
            json.dump({"made_at": "2026-01-01T00:00:00Z", "book": "x", "as_built": None, "inventory": "x",
                      "seed": None, "rows": [a, b]}, fh)

        # same border id confirmed differently by two chunk files of one part: the
        # later one (part-1-billing-2) wins, not a refused write
        row_v1 = dict(a, status="confirmed", source='app:x.py "one"', reason="")
        row_v2 = dict(a, status="confirmed", source='app:x.py "one"', code_does="the final word", reason="")
        with open(os.path.join(done, "part-1-billing-1.json"), "w") as fh:
            json.dump([row_v1], fh)
        with open(os.path.join(done, "part-1-billing-2.json"), "w") as fh:
            json.dump([row_v2], fh)
        problems = run_join(gaps)
        expect(not any("thing-a.r.x1" in p and "written by both" in p for p in problems),
               f"todo.19: two chunks of one part touching the same id is not refused (got {problems})", problems)
        with open(os.path.join(gaps, "gaps.json")) as fh:
            final = {r["id"]: r for r in json.load(fh)["rows"]}
        expect(final["rule-differs:thing-a.r.x1"]["code_does"] == "the final word",
               "the later chunk file's row wins")
        os.remove(os.path.join(done, "part-1-billing-1.json"))
        os.remove(os.path.join(done, "part-1-billing-2.json"))

        # two different parts writing the same id is still a real problem
        with open(os.path.join(done, "part-1-billing.json"), "w") as fh:
            json.dump([row_v1], fh)
        with open(os.path.join(done, "part-2-content.json"), "w") as fh:
            json.dump([row_v2], fh)
        problems = run_join(gaps)
        expect(any("thing-a.r.x1" in p and "written by both" in p for p in problems),
               f"two unrelated parts writing the same id is still a problem (got {problems})", problems)
        os.remove(os.path.join(done, "part-1-billing.json"))
        os.remove(os.path.join(done, "part-2-content.json"))

        # two confirmers each drop their row as "same as" the other: neither is
        # ever confirmed, and join.py must say so
        drop1 = dict(a, status="dropped", reason="same as rule-differs:thing-a.r.x2")
        drop2 = dict(b, status="dropped", reason="same as rule-differs:thing-a.r.x1")
        with open(os.path.join(done, "part-1-billing.json"), "w") as fh:
            json.dump([drop1, drop2], fh)
        problems = run_join(gaps)
        expect(any("dropped as same as" in p and "not confirmed" in p for p in problems),
               f"todo.19: two rows each dropped as same-as the other is reported (got {problems})", problems)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def run_join(gaps):
    code, out = run("join.py", gaps)
    return [ln.split("problem: ", 1)[1] for ln in out.splitlines() if ln.startswith("problem: ")]


def test_check_g8():
    """todo.21: G8 accepted a drop reason that was just the as-built text find.py
    already quoted as code_does ("the as-built book has no such rule, so the code
    does not do it") -- that sentence argues the gap is real, not that it should
    be dropped. check.py must block it."""
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        head = {"made_at": "2026-01-01T00:00:00Z", "book": book, "as_built": built,
                "inventory": inv, "seed": None}

        def write(reason):
            row_ = gap_row("rule-differs:invoice.create.r.due-in-30", "invoice.create.r.due-in-30",
                           "slice.bill-a-customer")
            row_.update(status="dropped", code_does=code_does, reason=reason, source="")
            os.makedirs(gaps, exist_ok=True)
            with open(os.path.join(gaps, "gaps.json"), "w") as fh:
                json.dump(dict(head, rows=[row_]), fh)

        code_does = "the as-built book has no such rule, so the code does not do it"
        write(code_does)
        code, out = run("check.py", gaps)
        expect(code == 1 and check_line(out, "G8") == 1,
               "todo.21: a drop reason that is just the as-built text is blocked", out)

        write("as-built [today] the admin screen shows the same count")
        code, out = run("check.py", gaps)
        expect(code == 1 and check_line(out, "G8") == 1,
               "todo.21: a drop reason starting 'as-built [' is blocked too", out)

        write("fixed: the newest version 9 does it, see app:server/billing.py \"fixed\"")
        code, out = run("check.py", gaps)
        expect(code == 0 and check_line(out, "G8") == 0, "a real drop reason still passes", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def test_show_code():
    """todo.17: a saved automation's code is a JSON string (or a list of line
    strings) inside a file whose own lines almost all hold a double quote.
    show_code.py must show the code split the way a person reads it, and say
    whether a candidate quote is usable as a source quote."""
    tmp = tempfile.mkdtemp(prefix="scan-gaps-showcode-test-")
    try:
        auto = os.path.join(tmp, "auto_1.json")
        with open(auto, "w") as fh:
            json.dump({"id": "auto", "version": 1, "entity": {"nodes": [
                {"id": "n1", "title": "Check status", "inputs": {
                    "code": "def run(x):\n    if x[\"status\"] == \"open\":\n        return True\n"}}]}}, fh)
        code, out = run("show_code.py", auto)
        expect(code == 0 and "code line 2:" in out and 'x["status"]' in out,
               "show_code.py splits the code the way a person reads it, with its own line numbers", out)
        code, out = run("show_code.py", auto, "--check", 'if x["status"] == "open":')
        expect("holds a double quote" in out, "a quote with a double quote mark is flagged unusable", out)
        code, out = run("show_code.py", auto, "--check", "def run(x):")
        expect("holds a double quote" not in out and "<-- here" in out,
               "a real one-line, no-quote quote is found and not flagged", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def test_screen_texts_built():
    """#740: the reader lists the words a screen builds on its own (inventory screen_texts). A book
    screen text row whose words the screen nearly, not exactly, repeats is a candidate; a row the
    screen shows word for word is not; a row the screen has no text for is not."""
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        page = os.path.join(book, "part-1-billing", "invoice", "create.md")
        edit(page, "## 7. Screen text that must match\nNone: the button says New invoice and nothing more.",
             "## 7. Screen text that must match\n"
             "| id | screen control | text shown | what really happens | rule | match |\n|---|---|---|---|---|---|\n"
             "| invoice.create.t.in-use | screen.invoice-list.new-invoice | This customer has 2 open invoices and cannot be removed | "
             "the clerk is told | n/a: screen words only | yes |\n"
             "| invoice.create.t.saved | screen.invoice-list.new-invoice | Invoice saved | the clerk is told | n/a: screen words only | yes |\n"
             "| invoice.create.t.exported | screen.invoice-list.new-invoice | Invoice exported as a file | the clerk is told | n/a: screen words only | yes |\n")
        with open(inv) as fh:
            data = json.load(fh)
        data["screen_texts"] = [
            {"screen": "invoice-list", "kind": "error", "built_from": ["count"],
             "text": "This customer has <count> open invoices and cannot be deleted",
             "source": "app:web/InvoiceList.tsx \"New invoice\""},
            {"screen": "invoice-list", "kind": "toast", "built_from": [], "text": "Invoice saved",
             "source": "app:web/InvoiceList.tsx \"New invoice\""},
        ]
        with open(inv, "w") as fh:
            json.dump(data, fh, indent=1)
        code, out = run(*find)
        got = cand(gaps)
        expect("rule-differs:invoice.create.t.in-use" in got,
               f"#740: a screen that builds its own copy of a message with one word changed is listed (got {sorted(got)})", out)
        row = got.get("rule-differs:invoice.create.t.in-use") or {}
        expect("cannot be deleted" in row.get("code_does", "") and row.get("source", "").startswith("app:web/InvoiceList.tsx"),
               "#740: the row quotes the screen's own words and their source")
        expect("rule-differs:invoice.create.t.saved" not in got, "#740: a screen that shows the book's exact words is not listed")
        expect("rule-differs:invoice.create.t.exported" not in got, "#740: a book row the screen has no text for is not listed")
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def test_merge_keeps_worse_severity():
    """todo.20: when two gap causes fold into one row by id (Finder.add()), the
    merged row keeps the worse of the two severities, not whichever was added
    first; 19 merged gaps once got two different severities from two agents."""
    sys.path.insert(0, HERE)
    import find as find_mod
    from common import row as row_

    f = find_mod.Finder.__new__(find_mod.Finder)
    f.rows = {}
    f.add(row_("rule-differs", "thing.r.x", "part-1", "t1", "c1", severity="normal"))
    f.add(row_("rule-differs", "thing.r.x", "part-1", "t2", "c2", severity="money"))
    got = f.rows["rule-differs:thing.r.x"]["severity"]
    expect(got == "money", f"todo.20: a merge keeps the worse severity, normal then money (got {got!r})")

    g = find_mod.Finder.__new__(find_mod.Finder)
    g.rows = {}
    g.add(row_("rule-differs", "thing.r.y", "part-1", "t1", "c1", severity="money"))
    g.add(row_("rule-differs", "thing.r.y", "part-1", "t2", "c2", severity="normal"))
    got = g.rows["rule-differs:thing.r.y"]["severity"]
    expect(got == "money", f"todo.20: the same, in the other order, money then normal (got {got!r})")


def test_fold_keeps_each_code_site():
    """#250: two gap rows on one rule, one quoting the backend and one quoting a screen. A fold
    joined them as one row with the backend source only, so the screen half of the rule never
    became work. Rows fold only when the rule and the code site both match."""
    sys.path.insert(0, HERE)
    import find as find_mod
    from common import row as row_

    back = 'app:server/billing.py "def create_invoice(customer, lines):"'
    screen = 'app:web/InvoiceList.tsx "New invoice"'

    def finder():
        f = find_mod.Finder.__new__(find_mod.Finder)
        f.rows, f.missing = {}, []
        f.new = lambda kind, bid, t, c, source="", rid=None, promised="": f.add(
            row_(kind, bid, "part-1-billing", t, c, source=source, rid=rid))
        return f

    def sites(f):
        return sorted(r["source"] for r in f.rows.values())

    # the same row id twice, one per site (Finder.add())
    f = finder()
    f.new("rule-differs", "invoice.create.r.due-in-30", "due in 30 days", "server sets 14", source=back)
    f.new("rule-differs", "invoice.create.r.due-in-30", "due in 30 days", "screen shows 14", source=screen)
    expect(sites(f) == sorted([back, screen]),
           f"#250: two rows on one rule with two code sites keep both sites (got {sites(f)})")

    # a screen text row that cites the rule (Finder.new_or_fold())
    g = finder()
    g.new("rule-differs", "invoice.create.r.due-in-30", "due in 30 days", "server sets 14", source=back)
    g.new_or_fold("rule-differs", "invoice.create.t.due", "screen text: Due in 30 days", "the screen says 14",
                  source=screen, cited_rule="invoice.create.r.due-in-30")
    expect(screen in sites(g), f"#250: a screen row folded into a backend row keeps its screen site (got {sites(g)})")

    # the same rule and the same site still fold into one row
    h = finder()
    h.new("rule-differs", "invoice.create.r.due-in-30", "due in 30 days", "server sets 14", source=back)
    h.new("rule-differs", "invoice.create.r.due-in-30", "due in 30 days", "and skips weekends", source=back)
    h.new_or_fold("rule-differs", "invoice.create.t.due", "screen text", "also wrong", source=back,
                  cited_rule="invoice.create.r.due-in-30")
    expect(len(h.rows) == 1, f"#250: one rule and one site is still one row (got {sorted(h.rows)})")


NOTE_FIELDS = (
    '| invoice.f.note-mode | note mode | `note_mode` | choice | yes | no | n/a: not an id | short or long: which field holds the note | app:server/notes.py "note_mode" |\n'
    '| invoice.f.note | note | `note` | text | when invoice.f.note-mode = short | no | n/a: not an id | the note, when it is short | app:server/notes.py "note" |\n'
    '| invoice.f.long-note | long note | `long_note` | text | when invoice.f.note-mode = long | no | n/a: not an id | the note, when it is long | app:server/notes.py "long_note" |\n'
)
NOTE_WRITER = """def save_note(invoice, text):
    if len(text) > 200:
        return db.update(INVOICES, invoice, {"note_mode": "long", "long_note": text})
    return db.update(INVOICES, invoice, {"note_mode": "short", "note": text})
"""
NOTE_READER_ONE = """export function InvoiceNote({ invoice }) {
  return <p>{invoice.note}</p>
}
"""
NOTE_READER_BOTH = """export function InvoiceNoteFull({ invoice }) {
  const text = invoice.note_mode === 'long' ? invoice.long_note : invoice.note
  return <p>{text}</p>
}
"""


def test_stored_shapes():
    """Issue #32: a stored value with two shapes. A mode field picks which field holds the
    note: `note` when short, `long_note` when long. One writer fills `long_note` for a long
    note. A reader that reads only `note` shows an empty note, with no error anywhere. The
    pass must flag that reader, and must not flag a reader that handles both modes."""
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        about = os.path.join(book, "part-1-billing", "invoice", "00-about.md")
        marker = "| invoice.f.status |"
        edit(about, marker, NOTE_FIELDS + marker)
        src = os.path.join(tmp, "sample-src")
        for rel, text in (("server/notes.py", NOTE_WRITER), ("web/InvoiceNote.tsx", NOTE_READER_ONE),
                          ("web/InvoiceNoteFull.tsx", NOTE_READER_BOTH)):
            with open(os.path.join(src, rel), "w") as fh:
                fh.write(text)
        code, out = run(*find)
        rows = {i: r for i, r in cand(gaps).items() if i.startswith("reader-misses-shape:")}
        want = "reader-misses-shape:invoice.f.long-note@app:web/InvoiceNote.tsx"
        expect(want in rows, f"#32: a reader of only one shape is flagged (got {sorted(rows)})", out)
        expect(not any("InvoiceNoteFull" in i for i in rows),
               f"#32: a reader that handles both modes is not flagged (got {sorted(rows)})", out)
        expect(not any("notes.py" in i for i in rows),
               f"#32: the writer itself is not flagged (got {sorted(rows)})", out)
        if want in rows:
            r = rows[want]
            expect(r["kind"] == "reader-misses-shape" and r["book_id"] == "invoice.f.long-note"
                   and "server/notes.py" in r["code_does"] and r["source"].startswith("app:web/InvoiceNote.tsx "),
                   f"#32: the row names the reader, the writer and the missed shape (got {r})")
        sys.path.insert(0, HERE)
        from common import KINDS
        expect("reader-misses-shape" in KINDS, "#32: check.py (G3) knows the new kind")
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    # no mode field in the book: the pass reads no code and adds nothing (the clean run)
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        code, out = run(*find)
        got = [i for i in cand(gaps) if i.startswith("reader-misses-shape:")]
        expect(got == [], f"#32: a book with no mode field gives no rows (got {got})", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def plant(tmp, rel, text):
    """One sample code file in the Taskboard fixture's code root."""
    path = os.path.join(tmp, "sample-src", rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w") as fh:
        fh.write(text)


def hazard_rows(gaps, name):
    return {r["source"].split('"')[0].strip(): r for i, r in cand(gaps).items() if i.startswith(f"seed:hazard-{name}@")}


def scan_with(files, name):
    """find.py over the sample book plus these code files; the rows of one built-in hazard."""
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        for rel, text in files.items():
            plant(tmp, rel, text)
        code, out = run(*find)
        return hazard_rows(gaps, name), out
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


MOCK_MENU = """export function RowMenu() {
  return <Menu>
    {IS_MOCK && <MenuItem onClick={archive}>Archive</MenuItem>}
    <MenuItem onClick={open}>Open</MenuItem>
  </Menu>
}
"""
LIVE_MENU = """export function RowMenu() {
  return <Menu><MenuItem onClick={archive}>Archive</MenuItem></Menu>
}
// the demographic split is drawn elsewhere
const demographic = isReady ? rows : []
"""
CAPPED_READ = """def find_oldest(workspace):
    rows = db.read(FOLDERS, {"workspace": workspace}, limit=2000, offset=0)
    return min(rows, key=lambda r: r["created_at"])
"""
PAGED_READ = """def read_all(workspace):
    rows, offset = [], 0
    while True:
        page = db.read(FOLDERS, {"workspace": workspace}, limit=2000, offset=offset)
        rows += page
        offset += len(page)
        if not page:
            return rows
"""
CAPPED_AUTOMATION = '{"nodes": [{"code": "const rows = read(\\"folders\\", {\\"limit\\": 1000, \\"offset\\": 0})"}]}\n'
BODY_MENU = """export function RowMenu({ items }) {
  return createPortal(<ul role="menu">{items.map(i => <li onClick={i.run}>{i.label}</li>)}</ul>, document.body)
}
"""
KEYED_MENU = """export function RowMenu({ items, trigger }) {
  const onKeyDown = e => {
    if (e.key === 'Escape') trigger.current.focus()
    if (e.key === 'ArrowDown') next.current.focus()
  }
  useEffect(() => { first.current.focus() }, [])
  return createPortal(<ul role="menu" onKeyDown={onKeyDown}>{items.map(i => <li>{i.label}</li>)}</ul>, document.body)
}
"""
CLICK_GRID = """export function PeopleGrid({ rows }) {
  return <table>{rows.map(r => <tr onClick={() => pick(r.id)}><td>{r.name}</td></tr>)}</table>
}
"""
KEYED_GRID = """export function PeopleGrid({ rows }) {
  const onKeyDown = e => { if (e.key === 'ArrowDown') moveOrPick(e) }
  return <table onKeyDown={onKeyDown}>{rows.map(r => <tr onClick={() => pick(r.id)}><td>{r.name}</td></tr>)}</table>
}
"""
LOGS_EVERY_KEY = """def save_invoice(invoice_id, changes):
    changes["title_sort"] = changes["title"].lower()
    db.update(INVOICES, invoice_id, changes)
    for key, value in changes.items():
        db.insert("invoice_history", {"invoice": invoice_id, "field": key, "value": value})
"""
LOGS_NAMED = """def save_invoice(invoice_id, title):
    db.update(INVOICES, invoice_id, {"title": title, "title_sort": title.lower()})
    db.insert("invoice_history", {"invoice": invoice_id, "field": "Title", "value": title})
"""
NO_HISTORY_LOOP = """def total(rows):
    return sum(r["amount"] for r in rows)
"""
OUTSIDE_ROW = "| invoice.create.k.outside | outside | invoice.create.x.due-date |\n"


def test_known_traps():
    """#164 (mock gate, capped read, history), #177 (keys) and #178 (a value per install): a trap any app can
    fall in, listed from the code. Before this, no pass read the code for them, so each was found by a person."""
    found, out = scan_with({"web/RowMenu.tsx": MOCK_MENU}, "mock-gate")
    expect("app:web/RowMenu.tsx" in found and found["app:web/RowMenu.tsx"]["part"] == "unplaced",
           f"#164: a menu item behind a mock flag is reported (got {sorted(found)})", out)
    found, out = scan_with({"web/RowMenu.tsx": LIVE_MENU, "web/RowMenu.test.tsx": MOCK_MENU}, "mock-gate")
    expect(not found, f"#164: no mock flag, a word like demographic, or a test file gives no row (got {sorted(found)})", out)

    found, out = scan_with({"server/folders.py": CAPPED_READ, "automations/folders_3.json": CAPPED_AUTOMATION}, "capped-read")
    expect({"app:server/folders.py", "app:automations/folders_3.json"} <= set(found),
           f"#164: a read with a fixed limit and no paging is reported, in code and in a saved automation (got {sorted(found)})", out)
    found, out = scan_with({"server/folders.py": PAGED_READ}, "capped-read")
    expect(not found, f"#164: a read that pages until there is no more gives no row (got {sorted(found)})", out)

    found, out = scan_with({"web/RowMenu.tsx": BODY_MENU}, "floating-menu-keys")
    expect("app:web/RowMenu.tsx" in found and "Where does focus" in found["app:web/RowMenu.tsx"]["target_says"],
           f"#177: a menu drawn on the page body with no key handler raises the focus questions (got {sorted(found)})", out)
    found, out = scan_with({"web/RowMenu.tsx": KEYED_MENU}, "floating-menu-keys")
    expect(not found, f"#177: a menu that moves focus in and returns it gives no row (got {sorted(found)})", out)
    found, out = scan_with({"web/PeopleGrid.tsx": CLICK_GRID}, "grid-pick-keys")
    expect("app:web/PeopleGrid.tsx" in found, f"#177: a grid whose rows pick only on click is reported (got {sorted(found)})", out)
    found, out = scan_with({"web/PeopleGrid.tsx": KEYED_GRID}, "grid-pick-keys")
    expect(not found, f"#177: a grid with a key handler gives no row (got {sorted(found)})", out)

    found, out = scan_with({"server/save.py": LOGS_EVERY_KEY}, "history-every-key")
    expect("app:server/save.py" in found and "not logged" in found["app:server/save.py"]["target_says"],
           f"#164: a history writer that loops over every key, with a derived sort copy, is reported (got {sorted(found)})", out)
    found, out = scan_with({"server/save.py": LOGS_NAMED, "server/total.py": NO_HISTORY_LOOP}, "history-every-key")
    expect(not found, f"#164: a writer that logs named fields, or a loop with no history, gives no row (got {sorted(found)})", out)

    test_more_trap_cases()
    test_outside_values()


def rows_of(files, name):
    found, out = scan_with(files, name)
    return sorted(found), out


# Each: what, code, the file name, the trap, True when it must give a row.
TRAP_CASES = (
    # the reviewer's faults: a word somewhere in the file used to clear the mark
    ("#164: conn.cursor() does not page", 'def read(conn):\n    c = conn.cursor()\n    c.execute("select * from folders limit 2000")\n    return c.fetchall()\n',
     "server/folders.py", "capped-read", True),
    ("#164: CSS cursor does not page", "const box = { cursor: 'pointer' }\nconst rows = read({ limit: 2000 })\n", "web/rows.ts", "capped-read", True),
    ("#164: a paging loop far away does not page this read",
     "const rows = read({ limit: 2000 })\n" + "// more\n" * 30 + "function all() { while (res.has_more) { res = next() } }\n", "web/two.ts", "capped-read", True),
    ("#164: a limit held in a constant is a capped read", "const rows = read({ limit: PAGE_SIZE })\n", "web/k.ts", "capped-read", True),
    ("#164: a limit beside its paging loop gives no row", "while (res.has_more) {\n  res = read({ limit: 2000 })\n}\n", "web/p.ts", "capped-read", False),
    ("#164: a game's style top: 120 is not a read", "const hud = { top: 120, left: 300 }\n", "game/hud.ts", "capped-read", False),
    # mock names
    ("#164: mockEnabled && gates a control", "{mockEnabled && <Item/>}\n", "web/a.tsx", "mock-gate", True),
    ("#164: shouldMock gates a control", "if (shouldMock) { show() }\n", "web/b.tsx", "mock-gate", True),
    ("#164: isMocked() gates a control", "return isMocked() ? <Item/> : null\n", "web/c.tsx", "mock-gate", True),
    ("#164: a mock word split from its test by a line", "const a = useMockApi\n  ? <Item/>\n  : null\n", "web/d.tsx", "mock-gate", True),
    ("#164: mockup and demographic are not a mock flag", "const a = isReady ? mockup : demographics\n", "web/e.tsx", "mock-gate", False),
    # keys
    ("#177: a <tr with onClick on a later line", 'return <tr\n  key={r.id}\n  className={cn(() => "row")}\n  onClick={() => pick(r.id)}>\n</tr>\n',
     "web/g.tsx", "grid-pick-keys", True),
    ("#177: a button in a cell is not a row click", "return <tr><td><button onClick={go}/></td></tr>\n", "web/h.tsx", "grid-pick-keys", False),
    ("#177: a text box's key handler does not give a grid keys", "<tr onClick={pick}/>\n<input onKeyDown={send}/>\n", "web/i.tsx", "grid-pick-keys", True),
    ("#177: a search box's keys and focus do not give a menu keys",
     "createPortal(<ul role='menu'/>, document.body)\n<input onKeyDown={search} />\nbox.current.focus()\n", "web/j.tsx", "floating-menu-keys", True),
    ("#177: a menu appended to the page body", "document.body.appendChild(menuEl)\n", "web/k.js", "floating-menu-keys", True),
    ("game: a canvas on the page body is no menu", "document.body.appendChild(canvas)\n", "game/start.js", "floating-menu-keys", False),
    # history: a loop over keys, not any loop
    ("chatbot: a loop over messages is not a loop over keys", "chat_history = load()\nfor m in messages:\n    send(m)\n", "server/chat.py", "history-every-key", False),
    ("video: a loop over clips is not a loop over keys", "const timeline = make()\nfor (const clip of clips) { draw(clip) }\n", "web/video.ts", "history-every-key", False),
    ("game: a loop over moves is not a loop over keys", "const moveHistory = []\nfor (const m of moves) { play(m) }\n", "game/board.ts", "history-every-key", False),
    ("#164: Object.entries beside a history write", "for (const [k, v] of Object.entries(changes)) { auditLog.add(k, v) }\n", "server/save.ts", "history-every-key", True),
    ("#164: a loop item named k that writes history", "for k in changes: audit_rows.append(k)\n", "server/k1.py", "history-every-key", True),
    ("#164: the same over 2 lines", "for k in changes:\n    audit_rows.append(k)\n", "server/k2.py", "history-every-key", True),
    ("#164: the same in a script", "for (const k in changes) {\n  auditRows.push(k)\n}\n", "server/k3.js", "history-every-key", True),
    ("#164: the same with forEach", "changes.forEach(k => auditRows.push(k))\n", "server/k4.js", "history-every-key", True),
    ("#164: the same inside a list", "audit_rows.extend(k for k in changes)\n", "server/k5.py", "history-every-key", True),
    ("chatbot: a loop that reads the history writes none", "for m in chat_history:\n    send(m)\n", "server/chat2.py", "history-every-key", False),
    ("game: a loop over a history with forEach writes none", "moveHistory.forEach(m => play(m))\n", "game/replay.js", "history-every-key", False),
    # a clear reads the marked line's own function
    ("#164: another function's next_cursor above does not page this read",
     "def all_rows():\n    while res['next_cursor']:\n        res = read()\n\ndef some_rows():\n    return list({'limit': 2000})\n",
     "server/up.py", "capped-read", True),
    ("#164: and below", "function some() {\n  return list({limit: 2000})\n}\nfunction all() {\n  return res.next_cursor\n}\n", "web/down.js", "capped-read", True),
    ("#164: and in an arrow function", "export const all = async () => {\n  return res.next_cursor\n}\nconst some = () => {\n  return list({limit: 2000})\n}\n",
     "web/arrow.js", "capped-read", True),
    ("#164: and in a method", "class Rows {\n  async all() {\n    return res.next_cursor\n  }\n  async some() {\n    return list({limit: 2000})\n  }\n}\n",
     "web/method.js", "capped-read", True),
    # #316: a paging word clears nothing unless it ends a loop that holds the read
    ("#316: a paging word in a function inside this one ends no loop",
     "function all() {\n  const step = async () => {\n    return res.next_cursor\n  }\n  return list({limit: 2000})\n}\n", "web/inner.js", "capped-read", True),
    ("#316: a has-more in an if block reads nothing more", "function all() {\n  if (res.has_more) {\n    more()\n  }\n  return list({limit: 2000})\n}\n",
     "web/block.js", "capped-read", True),
    ("#316: a loop that stops after 5 pages",
     "export async function tree(read) {\n  const nodes = []\n  let cursor = null\n  for (let i = 0; i < 5; i++) {\n"
     "    const res = await read({ limit: 2000, cursor })\n    nodes.push(...res.rows)\n    if (!res.has_more) break\n"
     "    cursor = res.next_cursor\n  }\n  return nodes\n}\n", "web/tree.ts", "capped-read", True),
    ("#316: the same with range(1, 6)",
     "def tree():\n    nodes, cursor = [], None\n    for page in range(1, 6):\n        res = db.read(T, limit=2000, cursor=cursor)\n"
     "        nodes += res['rows']\n        if not res['has_more']:\n            break\n        cursor = res['next_cursor']\n    return nodes\n",
     "server/tree.py", "capped-read", True),
    ("#316: the same with range(MAX_PAGES)", "for page in range(MAX_PAGES):\n    rows += db.read(T, limit=500, offset=page * 500)\n",
     "server/cap.py", "capped-read", True),
    ("#316: a row cap that ends a loop that pages",
     "export async function nodes(read) {\n  const rows = []\n  let cursor = null\n  while (true) {\n    const res = await read({ limit: 2000, cursor })\n"
     "    rows.push(...res.rows)\n    if (rows.length >= MAX_NODES) break\n    if (!res.has_more) break\n    cursor = res.next_cursor\n  }\n"
     "  return rows\n}\n", "web/nodes.ts", "capped-read", True),
    ("#316: a has-more kept in a flag that leads to a refusal",
     "def delete_tag(tag_id):\n    res = db.read(TASKS, {'tag': tag_id}, limit=1000, offset=0)\n    incomplete = res['has_more']\n"
     "    if incomplete:\n        raise Refused('in_use_check_incomplete')\n    db.delete(TAGS, tag_id)\n", "server/del.py", "capped-read", True),
    ("#316: a has-more refusal two lines down",
     "def delete_tag(tag_id):\n    res = db.read(TASKS, {'tag': tag_id}, limit=1000, offset=0)\n    if res['has_more']:\n"
     "        log.warn('too many rows')\n        raise Refused('in_use_check_incomplete')\n    db.delete(TAGS, tag_id)\n",
     "server/del2.py", "capped-read", True),
    ("#316: a saved name looked up in the options loaded so far, with a Map",
     "export function Pick({ saved, read }) {\n  const [opts, setOpts] = useState([])\n  const [cursor, setCursor] = useState(null)\n"
     "  const more = async () => { const r = await read({ limit: 100, cursor }); setOpts([...opts, ...r.rows]); setCursor(r.next_cursor) }\n"
     "  const byId = new Map(opts.map(o => [o.id, o.name]))\n  return <Picker label={byId.get(saved)} onScrollEnd={more} />\n}\n",
     "web/Pick.tsx", "capped-read", True),
    ("#316: the same with find",
     "export function Pick({ saved, read }) {\n  const [opts, setOpts] = useState([])\n  const [cursor, setCursor] = useState(null)\n"
     "  const more = async () => { const r = await read({ limit: 100, cursor }); setOpts([...opts, ...r.rows]); setCursor(r.next_cursor) }\n"
     "  const label = opts.find(({ id }) => id === saved)?.name\n  return <Picker label={label} onScrollEnd={more} />\n}\n",
     "web/Pick2.tsx", "capped-read", True),
    ("#316: a page cap in the loop's own test",
     "export async function tree(read) {\n  let res = { has_more: true }, page = 0\n  while (res.has_more && page < 5) {\n"
     "    res = await read({ limit: 2000, cursor: res.next_cursor })\n    rows.push(...res.rows)\n    page++\n  }\n}\n",
     "web/capped-while.ts", "capped-read", True),
    ("#316: the same in Python",
     "def tree():\n    has_more, pages, cursor = True, 0, None\n    while has_more and pages < MAX_PAGES:\n"
     "        res = db.read(T, limit=2000, cursor=cursor)\n        has_more, cursor = res['has_more'], res['next_cursor']\n"
     "        pages += 1\n", "server/capped_while.py", "capped-read", True),
    ("#316: a page cap in a do-while's test",
     "export async function all(read) {\n  let cursor = '', pages = 0\n  do {\n    const res = await read({ limit: 2000, cursor })\n"
     "    rows.push(...res.rows)\n    cursor = res.next_cursor\n    pages++\n  } while (cursor && pages < 5)\n}\n",
     "web/capped-do.ts", "capped-read", True),
    ("#316: a page cap beside the no-more in one exit",
     "export async function all(read) {\n  let cursor = null, pages = 0\n  while (true) {\n    const res = await read({ limit: 2000, cursor })\n"
     "    rows.push(...res.rows)\n    if (!res.next_cursor || ++pages === 5) break\n    cursor = res.next_cursor\n  }\n}\n",
     "web/capped-exit.ts", "capped-read", True),
    ("#316: a loop over items reads one capped page per item",
     "def counts(tag_ids):\n    out = {}\n    for tag in tag_ids:\n        rows = db.read(TASKS, {'tag': tag}, limit=1000)\n"
     "        out[tag] = len(rows)\n    return out\n", "server/per_tag.py", "capped-read", True),
    ("enterprise: an endpoint that serves one page and hands the cursor back",
     "export async function listPage(req) {\n  const res = await read({ limit: 100, cursor: req.cursor })\n"
     "  return { rows: res.rows, next_cursor: res.next_cursor }\n}\n", "server/page.ts", "capped-read", False),
    ("messenger: the same in Python",
     "def list_messages(channel, cursor=None):\n    res = db.read(MESSAGES, {'channel': channel}, limit=PAGE_SIZE, cursor=cursor)\n"
     "    return {'rows': res['rows'], 'next_cursor': res['next_cursor']}\n", "server/messages.py", "capped-read", False),
    ("video: a feed that loads the next page on scroll",
     "export function useFeed() {\n  return useInfiniteQuery({\n    queryFn: ({ pageParam }) => read({ limit: 100, cursor: pageParam }),\n"
     "    getNextPageParam: last => last.next_cursor,\n  })\n}\n", "web/Feed.tsx", "capped-read", False),
    ("chat: a search that pages until it finds a match",
     "export async function findByName(read, name) {\n  let cursor = null\n  while (true) {\n    const res = await read({ limit: 500, cursor })\n"
     "    const hit = res.rows.find(r => r.name === name)\n    if (hit) return hit\n    if (!res.has_more) return null\n"
     "    cursor = res.next_cursor\n  }\n}\n", "web/find.ts", "capped-read", False),
    ("#316: a loop that reads every page, with an empty answer in its catch",
     "export async function all(read) {\n  const rows = []\n  let cursor = null\n  while (true) {\n    try {\n"
     "      const res = await read({ limit: 500, cursor })\n      rows.push(...res.rows)\n      if (!res.has_more) break\n"
     "      cursor = res.next_cursor\n    } catch (e) {\n      return []\n    }\n  }\n  return rows\n}\n",
     "web/all-catch.ts", "capped-read", False),
    ("#316: a loop that reads every page, and logs before it returns",
     "def all_rows():\n    rows, cursor = [], None\n    while True:\n        res = db.read(T, limit=500, cursor=cursor)\n"
     "        rows += res['rows']\n        if not res['has_more']:\n            log.info('read %d rows', len(rows))\n"
     "            return rows\n        cursor = res['next_cursor']\n", "server/all_log.py", "capped-read", False),
    ("game: a pager with a type, read to the end",
     "export async function scores(client) {\n  const out = []\n  for await (const page of paginate<Score>(client, { limit: 500 })) {\n"
     "    out.push(...page)\n  }\n  return out\n}\n", "game/scores.ts", "capped-read", False),
    ("chat: a loop that reads every page, and a find in another function",
     "export async function allChannels(read) {\n  const rows = []\n  let cursor = null\n  while (true) {\n"
     "    const res = await read({ limit: 200, cursor })\n    rows.push(...res.rows)\n    if (!res.has_more) break\n"
     "    cursor = res.next_cursor\n  }\n  return rows\n}\nexport function active(rows, id) {\n  return rows.find(c => c.id === id)\n}\n",
     "web/channels.ts", "capped-read", False),
    ("#316: a loop that reads every page, with a guard on a broken cursor",
     "export async function all(read) {\n  const rows = []\n  let cursor = null\n  while (true) {\n    const res = await read({ limit: 500, cursor })\n"
     "    rows.push(...res.rows)\n    if (res.has_more && !res.next_cursor) throw new Error('store sent has_more with no cursor')\n"
     "    if (!res.has_more) break\n    cursor = res.next_cursor\n  }\n  return rows\n}\n", "web/all.ts", "capped-read", False),
    ("#316: a loop that reads every page, and a page guard in another function",
     "def all_rows():\n    rows, cursor = [], None\n    while True:\n        res = db.read(T, limit=500, cursor=cursor)\n"
     "        rows += res['rows']\n        if not res['has_more']:\n            return rows\n        cursor = res['next_cursor']\n\n\n"
     "def one_page(page):\n    if page < 1:\n        page = 1\n    return page\n", "server/all.py", "capped-read", False),
    ("#316: a do-while that reads until the store says no more",
     "export async function all(read) {\n  let res\n  do {\n    res = await read({ limit: 500, cursor: res?.next_cursor })\n"
     "    keep(res.rows)\n  } while (res.has_more)\n}\n", "web/doall.ts", "capped-read", False),
    ("#177: another function's keys do not give a menu keys",
     "function Search() {\n  const k = e => { if (e.key === 'ArrowDown' || e.key === 'Escape') box.current.focus() }\n  return <input onKeyDown={k}/>\n}\n"
     "function Menu() {\n  return createPortal(<ul role='menu'/>, document.body)\n}\n", "web/two.jsx", "floating-menu-keys", True),
)


def test_more_trap_cases():
    """The cases a reviewer proved on the first version of these traps, and wrong leads on 3 very different
    kinds of app. All of them run in one find.py, each in its own file."""
    for name in {c[3] for c in TRAP_CASES}:
        cases = [c for c in TRAP_CASES if c[3] == name]
        found, out = rows_of({c[2]: c[1] for c in cases}, name)
        for what, _, rel, _, want in cases:
            expect((f"app:{rel}" in found) == want, f"{what} (got {found})", out)


def test_outside_values():
    """#178: a value that differs per install may sit in a helper, a constant or an argument, so no text
    pattern finds it. The question is asked of each built action that sends something out."""
    rid = "rule-differs:invoice.create.outside-values"
    for what, has_outside, want in (("an action that sends something out is asked where each value comes from", True, True),
                                    ("an action that stays inside the app is not asked", False, False)):
        tmp, book, built, inv, gaps, find = fresh_book()
        try:
            if has_outside:
                edit(os.path.join(book, "part-1-billing", "invoice", "create.md"),
                     "| invoice.create.k.time | time |", OUTSIDE_ROW + "| invoice.create.k.time | time |")
            _, out = run(*find)
            rows = cand(gaps)
            expect((rid in rows) == want, f"#178: {what} (got {sorted(i for i in rows if 'outside-values' in i)})", out)
            if want and rid in rows:
                r = rows[rid]
                expect("same on every install" in r["target_says"] and r["book_id"] == "invoice.create" and r["feature"]
                       and r["part"] != "unplaced", f"#178: the row asks the question and is placed on its action (got {r})")
        finally:
            shutil.rmtree(tmp, ignore_errors=True)


SYNC_FIELD = ('| invoice.f.sync-state | sync state | `sync_state` | text | no | no | n/a: not an id | {meaning} | '
              'app:server/billing.py "status" |\n')
SYNC_CARD = """// The card of one invoice.
export function InvoiceCard({ invoice }: { invoice: { sync_state: string } }) {
  return <Row label="Sync">{invoice.sync_state}</Row>
}
"""
SYNC_WRITER = """def mark_synced(invoice_id):
    db.update(INVOICES, invoice_id, {"sync_state": "synced"})
"""


LONG_LINE = 350_000
# A generated file can hold 350 KB on one line. Each of these takes at most 2.5 seconds, so 10 does not flake on a slow
# machine, and those a fix changed most took over 16 before it. 30 seconds stops a run that has gone wrong, so a fault fails fast.
LONG_LINE_LIMIT, LONG_LINE_STOP = 10, 30


def long_line(unit, size=LONG_LINE):
    return (unit * (size // len(unit) + 1))[:size]


URL = '"https://cdn.taskboard.example/a/b/c.png?w=1&h=2",'
LONG_LINE_FILES = (
    ("a JSON list of URLs with ?", "web/urls.json", "[" + long_line(URL) + '""]\n'),
    ("the same list, with a mock word and a history word in it", "web/urls.json", '["demo","history",' + long_line(URL) + '""]\n'),
    ("a minified script that names history", "web/app.min.js", "var history=1;" + long_line("x.map(e=>e.id),") + "\n"),
    ("a minified script with branches", "web/app.min.js", long_line("if(a&&b){x.map(function(e){return e.id?1:0})};") + "\n"),
    ("capped reads with a paging word at the end", "web/app.min.js", long_line("q({limit:100}),") + "hasMore\n"),
    ("menus the key words at the end clear", "web/app.min.js", long_line("createPortal(a),") + "keydown .focus( ArrowUp Escape\n"),
    ("loop words with no colon, in a file that names history", "server/gen.py", "history = 1\n" + long_line("for a in b ") + "\n"),
    ("reads of a stored key, 8 times the size", "web/app.min.js", long_line("e.status,e.name,", 8 * LONG_LINE) + "\n"),
    ("tests of a stored key, 4 times the size", "web/app.min.js", long_line('if(e.status==="a"||e.status==="b");', 4 * LONG_LINE) + "\n"),
    ("open brackets, in a file that names a stored key", "web/app.min.js", "e.status;" + long_line("a[") + "\n"),
    ("the 25,000 lines of a lock file, each setting a key of a field's name", "package-lock.json", long_line('"status": "x",\n')),
)
# Each trap still finds its mark on such a line: the time must not come from reading less of the line's end.
LONG_LINE_MARKS = (
    ("mock-gate", "web/urls.json", "[" + long_line(URL) + '""];if(isDemo&&x){y()}\n'),
    ("capped-read", "web/urls.json", "[" + long_line(URL) + '{"limit":500}]\n'),
    ("history-every-key", "web/app.min.js", long_line("a=b+1,") + ";x.map(e=>{writeHistory(e)})\n"),
    ("floating-menu-keys", "web/app.min.js", long_line("a=b+1,") + ";createPortal(m,d)\n"),
)


def timed_scan(rel, text):
    """(seconds, gaps folder's rows or None if it was stopped) for find.py over the sample book plus one file."""
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        plant(tmp, rel, text)
        plant(tmp, "web/show.ts", "show(row.status)\n")    # a reader, so find.py looks for this key's writer
        began = time.time()
        try:
            run_script([sys.executable, *find], cwd=HERE, capture_output=True, text=True, timeout=LONG_LINE_STOP)
        except subprocess.TimeoutExpired:
            return time.time() - began, None
        return time.time() - began, cand(gaps)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def test_long_lines():
    """One long line in a generated file must not stop a scan. Each pattern reads a line once, not once per mark."""
    for what, rel, text in LONG_LINE_FILES:
        took, rows = timed_scan(rel, text)
        expect(rows is not None and took < LONG_LINE_LIMIT, f"a file of {what} takes under {LONG_LINE_LIMIT} seconds (took {took:.1f})")
    for name, rel, text in LONG_LINE_MARKS:
        took, rows = timed_scan(rel, text)
        got = [i for i in rows or {} if i == f"seed:hazard-{name}@app:{rel}"]
        expect(bool(got) and took < LONG_LINE_LIMIT, f"{name} still finds its mark at the end of a 350 KB line (took {took:.1f}, got {got})")


def test_reads_no_writer():
    """#108: a card row reads a stored copy no writer sets any more, and shows an old or empty value with no error."""
    rid = "reader-misses-shape:invoice.f.sync-state.no-writer"
    marker = "| invoice.f.status |"
    cases = ((("the last sync result",), {"web/InvoiceCard.tsx": SYNC_CARD}, True, "a card row reading a field no writer sets is reported"),
             (("the last sync result",), {"web/InvoiceCard.tsx": SYNC_CARD, "server/sync.py": SYNC_WRITER}, False,
              "a field a writer sets is not reported"),
             (("filled by an outside system",), {"web/InvoiceCard.tsx": SYNC_CARD}, False,
              "a field the book says is filled from outside is not reported"),
             (("the last sync result",), {"web/InvoiceCard.test.tsx": SYNC_CARD}, False, "a read in a test file is not reported"),
             (("the last sync result",), {"web/Card.tsx": "const sync_state = invoice.sync_state\n"}, True,
              "a local name set from a read is a read, not a write"),
             (("the last sync result",), {"server/card.py": 'sync_state = row["sync_state"]\n'}, True,
              "the same in Python"),
             (("the last sync result",), {"web/Card.tsx": "const { sync_state = 'Not synced' } = invoice\n"}, True,
              "a default in a destructure is a read"),
             (("the last sync result",), {"web/Card.tsx": "const { sync_state: state } = invoice\n"}, True,
              "a renamed destructure is a read"),
             (("the last sync result",), {"web/Card.tsx": "<Badge sync_state={invoice.sync_state}/>\n"}, True,
              "a screen part's prop is not a write"),
             (("the last sync result",), {"web/Card.tsx": "{rows.map(r => <Badge sync_state={r.sync_state}/>)}\n"}, True,
              "nor is a prop inside a call"),
             (("the last sync result",), {"web/Card.tsx": "type Row = {\n  sync_state: SyncState;\n}\nshow(row.sync_state)\n"}, True,
              "a type line with a named type is not a write"),
             (("the last sync result",), {"web/Types.ts": "interface Invoice { sync_state?: string }\n"}, False,
              "a file with only a type line reads nothing"),
             (("the last sync result",), {"web/Types.ts": "// sync_state is shown on the card\n"}, False,
              "a comment reads nothing"),
             (("the last sync result",), {"web/Card.tsx": SYNC_CARD, "server/sync.py": "def mark(invoice):\n    invoice.sync_state = 'done'\n"}, False,
              "an assignment to a member is a write"),
             (("the last sync result",), {"web/Card.tsx": SYNC_CARD, "server/pay.py": "payments.send({'sync_state': 'x'})\n"}, True,
              "a key sent to something else, in a file that names neither the thing nor its table, is not a write"),
             (("the last sync result",), {"web/Card.tsx": SYNC_CARD, "server/out.js": "payments.send({sync_state: x})\n"}, True,
              "the same in a script"),
             (("the last sync result",), {"web/Card.tsx": SYNC_CARD, "schema/rows.json": '{"table": "invoices", "sync_state": {"type": "text"}}\n'}, True,
              "a schema that describes the field is not a write, even when it names the table"),
             (("the last sync result",), {"web/Card.tsx": SYNC_CARD, "automations/mark_2.json": '{"table": "invoices", "set": {"sync_state": "done"}}\n'}, False,
              "a saved automation that sets the field is a write"),
             (("the last sync result",), {"server/card.py": "sync_state: Optional[str]\nshow(row.sync_state)\n"}, True,
              "a type line is not a write: sync_state: Optional[str]"),
             (("the last sync result",), {"server/card.py": "sync_state: List[str]\nshow(row.sync_state)\n"}, True,
              "a type line is not a write: sync_state: List[str]"),
             (("the last sync result",), {"server/card.py": "sync_state: Optional[List[str]] = None\nshow(row.sync_state)\n"}, True,
              "a type line is not a write: sync_state: Optional[List[str]] = None"),
             (("the last sync result",), {"server/card.py": "sync_state: str = ''\nshow(row.sync_state)\n"}, True,
              "a type line is not a write: sync_state: str = ''"),
             (("the last sync result",), {"server/card.py": "sync_state: list[str]\nshow(row.sync_state)\n"}, True,
              "a type line is not a write: sync_state: list[str]"),
             (("the last sync result",), {"server/card.py": "sync_state: Dict[str, Any]\nshow(row.sync_state)\n"}, True,
              "a type line is not a write: sync_state: Dict[str, Any]"),
             (("the last sync result",), {"server/card.py": "sync_state: str | None\nshow(row.sync_state)\n"}, True,
              "a type line is not a write: sync_state: str | None"),
             (("the last sync result",), {"server/card.py": "def show(sync_state: Optional[str]):\nshow(row.sync_state)\n"}, True,
              "a type line is not a write: def show(sync_state: Optional[str]):"),
             (("the last sync result",), {"server/card.py": "sync_state: Array<string>;\nshow(row.sync_state)\n"}, True,
              "a type line is not a write: sync_state: Array<string>;"),
             (("the last sync result",), {"server/card.py": "sync_state: Record<string, Row>;\nshow(row.sync_state)\n"}, True,
              "a type line is not a write: sync_state: Record<string, Row>;"),
             (("the last sync result",), {"server/card.py": "sync_state: string[];\nshow(row.sync_state)\n"}, True,
              "a type line is not a write: sync_state: string[];"),
             (("the last sync result",), {"web/Card.tsx": SYNC_CARD, "server/sync.js": "save(invoice, { sync_state: Status.DONE })\n"}, False,
              "a value is a write: sync_state: Status.DONE"),
             (("the last sync result",), {"web/Card.tsx": SYNC_CARD, "server/sync.js": "save(invoice, { sync_state: compute(x) })\n"}, False,
              "a value is a write: sync_state: compute(x)"),
             (("the last sync result",), {"web/Card.tsx": SYNC_CARD, "server/sync.js": "save(invoice, { sync_state: x })\n"}, False,
              "a value is a write: sync_state: x"),
             (("the last sync result",), {"web/Card.tsx": SYNC_CARD, "server/sync.js": "save(invoice, { sync_state: 'done' })\n"}, False,
              "a value is a write: sync_state: 'done'"),
             (("the last sync result",), {"web/Card.tsx": SYNC_CARD, "server/sync.js": "save(invoice, { sync_state: DONE })\n"}, False,
              "a value is a write: sync_state: DONE"),
             (("the last sync result",), {"web/Card.tsx": SYNC_CARD, "server/sync.js": "save(invoice, { 'sync_state': Status })\n"}, False,
              "a value is a write: 'sync_state': Status"),
             (("the last sync result",), {"web/Card.tsx": SYNC_CARD, "server/sync.py": "Invoice(sync_state='done').save()\n"}, False,
              "a keyword argument is a write"))
    for (meaning,), files, want, what in cases:
        tmp, book, built, inv, gaps, find = fresh_book()
        try:
            edit(os.path.join(book, "part-1-billing", "invoice", "00-about.md"), marker,
                 SYNC_FIELD.format(meaning=meaning) + marker)
            for rel, text in files.items():
                plant(tmp, rel, text)
            _, out = run(*find)
            rows = cand(gaps)
            expect((rid in rows) == want, f"#108: {what} (got {sorted(i for i in rows if 'no-writer' in i)})", out)
            if want and rid in rows:
                expect(rows[rid]["book_id"] == "invoice.f.sync-state" and rows[rid]["source"].split(" ")[0][len("app:"):] in files,
                       f"#108: the row names the field and the reader (got {rows[rid]})")
        finally:
            shutil.rmtree(tmp, ignore_errors=True)


PARENT_FIELD = ('| invoice.f.parent | parent | `parent_id` | id | no | no | n/a: not an id | the folder it sits in | '
                'app:server/billing.py "status" |\n')
AREA_VIEW_A = """const inTopArea = (invoice) => invoice.parent_id == null
"""
AREA_VIEW_B = """const inTopArea = (invoice) => invoice.parent_id == null || invoice.parent_id === 'legacy-root'
"""
STATUS_VIEWS = {"web/OpenList.tsx": "const show = (i) => i.parent_id === 'open-folder'\n",
                "web/PaidList.tsx": "const show = (i) => i.parent_id === 'paid-folder'\n"}
AREA_VIEW_SPLIT = """const inTopArea = (invoice) =>
  invoice.parent_id == null
    || invoice.parent_id === 'legacy-root'
"""
AREA_VIEW_HELPER = "const inTopArea = (invoice, x) => invoice.parent_id == null || isRoot(x) || invoice.parent_id === 'legacy-root'\n"
AREA_VIEW_HELPER_PY = "def in_top(invoice, x):\n    return invoice.parent_id is None or is_root(x) or invoice.parent_id == 'legacy-root'\n"
TWO_TESTS_JS = "const top = (i) => i.parent_id == null\nconst legacy = (x, i) => isRoot(x) || i.parent_id === 'legacy-root'\n"
TWO_TESTS_PY = "if invoice.parent_id is None:\n    y = x or z\nif invoice.parent_id == 'legacy-root':\n    pass\n"
AREA_VIEW_LIST = "const inTopArea = (invoice) => [null, 'legacy-root'].includes(invoice.parent_id)\n"
AREA_VIEW_PY = "def in_top_area(invoice):\n    return invoice.parent_id in (None, 'legacy-root')\n"
EDIT_AND_DELETE = {"web/CanEdit.tsx": "const canEdit = (i) => i.parent_id === 'draft' || i.parent_id === 'open'\n",
                   "web/CanDelete.tsx": "const canDelete = (i) => i.parent_id === 'draft'\n"}


def test_decided_differently():
    """#154: two list views decide a record's area with different tests, and one treats a sentinel parent id
    as the other area. The scan must raise one gap row, and none for tests that ask two different things."""
    rid = "rule-differs:invoice.f.parent.decided-differently"
    marker = "| invoice.f.status |"
    for files, want, what in (({"web/ListA.tsx": AREA_VIEW_A, "web/ListB.tsx": AREA_VIEW_B}, True, "two tests that differ on a sentinel raise one row"),
                              ({"web/ListA.tsx": AREA_VIEW_A, "web/ListB.tsx": AREA_VIEW_A}, False, "two readers with one test raise nothing"),
                              (STATUS_VIEWS, False, "tests that share no value ask two things, and raise nothing"),
                              ({"web/ListA.tsx": AREA_VIEW_A, "web/ListB.tsx": AREA_VIEW_SPLIT}, True, "a test split over 3 lines is one test"),
                              ({"web/ListA.tsx": AREA_VIEW_A, "web/ListB.tsx": AREA_VIEW_HELPER}, True, "a test with a helper call in the middle is one test"),
                              ({"web/ListA.tsx": AREA_VIEW_A, "server/top.py": AREA_VIEW_HELPER_PY}, True, "the same in Python"),
                              ({"web/ListA.tsx": AREA_VIEW_A, "web/ListB.tsx": TWO_TESTS_JS}, False, "two statements are two tests"),
                              ({"web/ListA.tsx": AREA_VIEW_A, "server/two.py": TWO_TESTS_PY}, False, "the same in Python"),
                              ({"web/ListA.tsx": AREA_VIEW_A, "web/ListB.tsx": AREA_VIEW_LIST}, True, "a test against a list is one test"),
                              ({"web/ListA.tsx": AREA_VIEW_A, "server/area.py": AREA_VIEW_PY}, True, "so is a Python test against a tuple"),
                              (EDIT_AND_DELETE, False, "edit and delete asking two things of ordinary values raise nothing")):
        tmp, book, built, inv, gaps, find = fresh_book()
        try:
            edit(os.path.join(book, "part-1-billing", "invoice", "00-about.md"), marker, PARENT_FIELD + marker)
            for rel, text in files.items():
                plant(tmp, rel, text)
            _, out = run(*find)
            rows = cand(gaps)
            got = [i for i in rows if i.endswith(".decided-differently")]
            expect(got == ([rid] if want else []), f"#154: {what} (got {got})", out)
            if want and rid in rows:
                expect("legacy-root" in rows[rid]["code_does"] and "web/ListA.tsx" in rows[rid]["code_does"]
                       and any(rows[rid]["source"].split('"')[1] in text for text in files.values()),
                       f"#154: the row names both readers and the value they differ on (got {rows[rid]['code_does']})")
        finally:
            shutil.rmtree(tmp, ignore_errors=True)


def test_decided_differently_on_a_listed_field():
    """#154: when the book lists a field's values, a word outside the list is a stand-in, and a word on it is not."""
    rid = "rule-differs:invoice.f.status.decided-differently"
    both = "const a = (i) => i.status === 'open'\n"
    for other, want, what in (("const b = (i) => i.status === 'open' || i.status === 'old-open'\n", True, "a word the book does not list raises a row"),
                              ("const b = (i) => i.status === 'open' || i.status === 'paid'\n", False, "two words the book lists raise nothing")):
        tmp, book, built, inv, gaps, find = fresh_book()
        try:
            edit(os.path.join(book, "part-1-billing", "invoice", "00-about.md"),
                 "| invoice.f.status | status | `status` | choice |", "| invoice.f.status | status | `status` | choice: open, paid |")
            plant(tmp, "web/A.tsx", both)
            plant(tmp, "web/B.tsx", other)
            _, out = run(*find)
            got = [i for i in cand(gaps) if i.endswith(".decided-differently")]
            expect(got == ([rid] if want else []), f"#154: {what} (got {got})", out)
        finally:
            shutil.rmtree(tmp, ignore_errors=True)


def test_home_feature():
    """#198: a row on a thing or a screen has no action of its own, so it had no feature, and tickets by
    feature never reached it. find.py gives it the book's home. A row being written with no key fails G12 on
    its done file. join.py guesses for no old row, and an old row blocks no later PR, because a copy may not
    add blocking items (README, "Changing a skill")."""
    sys.path.insert(0, HERE)
    import common
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        T = common.parse(book)
        for bid, want, what in (("invoice.create.r.due-in-30", "feat.billing.scope.invoices", "a rule takes its action's"),
                                ("invoice.void", "feat.billing.scope.invoices", "an action the book has no page for takes its thing's"),
                                ("customer.f.name", "feat.billing.scope.customers", "a field takes its thing's"),
                                ("screen.customer-list", "feat.billing.scope.customers", "a screen takes what its controls call"),
                                ("feat.billing.scope.invoices", "feat.billing.scope.invoices", "a scope row is its own"),
                                ("feat.billing.scope.refunds", "", "a scope row marked out is no home"),
                                ("nothing.at.all", "", "an id on no page has none")):
            got = common.home_feature(T, bid)
            expect(got == want, f"#198: {what} (got {got!r})")
        # #242: a rule that names its own feature takes it, in home_feature and in find.py's gap rows, so a
        # rule a deeper feature added on another feature's page waits on the depth of the feature that added it
        create = os.path.join(book, "part-1-billing", "invoice", "create.md")
        text = open(create).read()
        open(create, "w").write(text.replace("id: invoice.create.r.due-in-30\n",
                                             "id: invoice.create.r.due-in-30\nfeature: feat.billing.scope.customers\n", 1))
        own = common.home_feature(common.parse(book), "invoice.create.r.due-in-30")
        expect(own == "feat.billing.scope.customers",
               f"#242: PLANTED FAULT caught: a rule's own feature: key wins over its action's home (got {own!r})")
        import find as find_py
        own = find_py.Finder(book, {}).feature_of("invoice.create.r.due-in-30")
        expect(own == "feat.billing.scope.customers",
               f"#242: PLANTED FAULT caught: find.py writes a rule's own feature on its gap row, not its slice's (got {own!r})")
        open(create, "w").write(text)

        run(*find)
        os.makedirs(os.path.join(gaps, "done"), exist_ok=True)
        keep = {"id": "rule-differs:customer.f.name", "kind": "rule-differs", "book_id": "customer.f.name", "part": "part-1-billing",
                "target_says": "a", "code_does": "b", "source": 'app:server/billing.py "status"', "severity": "normal",
                "slice": "slice.customer-name", "status": "confirmed", "reason": "", "found_by": "by-hand", "hint": ""}
        out_of_scope = dict(keep, id="rule-differs:feat.billing.scope.refunds", book_id="feat.billing.scope.refunds", slice="slice.billing-refunds")
        by_hand = dict(keep, id="rule-differs:invoice.f.status", book_id="invoice.f.status", slice="slice.billing-mixed", feature="feat.billing.scope.invoices")
        no_key = dict(keep, id="rule-differs:customer.f.email", book_id="customer.f.email", slice="slice.billing-mixed")
        done_file = os.path.join(gaps, "done", "by-hand.json")
        with open(done_file, "w") as fh:
            json.dump([keep, out_of_scope, by_hand, no_key], fh)
        code, out = run("check.py", done_file, "--draft")
        expect(code == 1 and check_line(out, "G12") == 3 and out_of_scope["id"] in out,
               "#198: PLANTED FAULT caught: a row written with no feature key fails G12 on its done file, on a thing, a screen or an out row", out)
        run("join.py", gaps)
        with open(os.path.join(gaps, "gaps.json")) as fh:
            joined = {r["id"]: r for r in json.load(fh)["rows"]}
        expect("feature" not in joined[keep["id"]] and "feature" not in joined[no_key["id"]],
               f"#198: join.py writes no guess: a row with no key keeps none (got {joined[no_key['id']]})")
        expect(joined[by_hand["id"]]["feature"] == "feat.billing.scope.invoices",
               "#198: a feature chosen by hand in a done file stays")
        code, out = run("check.py", gaps, "--draft")
        expect(code == 0 and check_line(out, "G12") == 0 and check_line(out, "G14") == 0 and check_line(out, "R3") == 3 and out_of_scope["id"] in out,
               "#198: a row with no key on an out row, on the whole list, is listed by R3 and blocks no PR", out)
        with open(done_file, "w") as fh:
            json.dump([dict(r, feature="feat.billing.scope.customers") for r in (keep, no_key)], fh)
        code, out = run("check.py", done_file, "--draft")
        expect(code == 0 and check_line(out, "G12") == 0, "#198: a done row that names its feature passes G12", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def needs_rule(tail, field, words):
    return (f"#### invoice.create.r.{tail} · An invoice needs {tail}\n"
            f"**If** {words}, **then the system shall** refuse the invoice.\n\n"
            f"```rule\nid: invoice.create.r.{tail}\nears: unwanted\nuses: [{field}]\ncases: []\nstates: []\n"
            f"status: today\ndecision: none\nquestions: []\nexamples: []\nproofs: []\nsources:\n"
            f"  - app:server/billing.py \"status\"\n```\n\n")


PRE_CHECK_TWO = """export function InvoiceList() {
  const save = () => {
    if (!form.customer_id) return setError('Pick a customer')
    if (!form.amount) return setError('Type an amount')
    api.createInvoice(form)
  }
  return <Button disabled={busy} onClick={save}>New invoice</Button>
}
"""
PRE_CHECK_ALL = PRE_CHECK_TWO.replace("    api.createInvoice", "    if (!form.status) return setError('Pick a status')\n    api.createInvoice")


def test_uneven_pre_checks():
    """#164: an action with three required-field rules, and a screen that checks two of them before the call.
    The third reaches the person only as the server's refusal, after a save."""
    rid = "rule-differs:invoice.create.uneven-pre-check"
    for screen, words, want, what in (
            (PRE_CHECK_TWO, "the status is missing", True, "a screen that pre-checks 2 of 3 is reported"),
            (PRE_CHECK_ALL, "the status is missing", False, "a screen that pre-checks all 3 is not reported"),
            (PRE_CHECK_TWO, "the status is missing, which is server only because the status list can change", False,
             "a rule that says it is left to the server is not counted")):
        tmp, book, built, inv, gaps, find = fresh_book()
        try:
            rules = (needs_rule("customer", "invoice.f.customer", "the customer is missing")
                     + needs_rule("amount", "invoice.f.amount", "the amount is empty")
                     + needs_rule("a-status", "invoice.f.status", words))
            edit(os.path.join(book, "part-1-billing", "invoice", "create.md"), "## 3. Examples\n", rules + "## 3. Examples\n")
            plant(tmp, "web/InvoiceList.tsx", screen)
            _, out = run(*find)
            rows = cand(gaps)
            expect((rid in rows) == want, f"#164: {what} (got {sorted(i for i in rows if 'pre-check' in i)})", out)
            if want and rid in rows:
                expect("invoice.create.r.a-status" in rows[rid]["code_does"], f"#164: the row names the rule left out (got {rows[rid]['code_does']})")
        finally:
            shutil.rmtree(tmp, ignore_errors=True)


def add_void_page(book, rule_status="decided"):
    """The not-built invoice.void page, listed on the invoice thing page."""
    with open(os.path.join(book, "part-1-billing", "invoice", "void.md"), "w") as fh:
        fh.write(VOID_PAGE.replace("status: decided\ndecision: dec", f"status: {rule_status}\ndecision: dec"))
    edit(os.path.join(book, "part-1-billing", "invoice", "00-about.md"),
         "| create | invoice.create |", "| domain | invoice.void | ref:billing-guide.md \"voided\" |\n| create | invoice.create |")


def edit_inventory(inv, change):
    with open(inv) as fh:
        data = json.load(fh)
    change(data)
    with open(inv, "w") as fh:
        json.dump(data, fh, indent=1)


def test_marked_not_built():
    """Issue #16: a page marked `ours: no-code-yet` is a claim about the code, and the claim can
    be false. When the inventory holds a start that reaches the action (here a screen control
    that calls it), the mark is wrong: one row says so, and the page's rules are compared like
    any other page's. With no start in the inventory, the page stays a missing action."""
    void_action = {"id": "invoice.void", "thing": "invoice", "verb": "domain", "writes": ["invoices"],
                   "started_from": [{"kind": "screen", "ref": "screen.invoice-list.void",
                                     "source": "app:web/InvoiceList.tsx \"New invoice\""}],
                   "source": "app:server/billing.py \"INVOICE_STATUSES = [\""}

    # a. a start in the code: the mark is wrong, and the rules are compared
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        add_void_page(book)
        edit_inventory(inv, lambda d: d["actions"].append(void_action))
        code, out = run(*find)
        got = cand(gaps)
        expect("marked-not-built:invoice.void" in got,
               f"#16: a no-code-yet page whose action has a start in the code is raised (got {sorted(got)})", out)
        expect("rule-differs:invoice.void.r.only-open" in got,
               f"#16: the rules of a wrongly marked page are compared (got {sorted(got)})", out)
        expect("missing-action:invoice.void" not in got,
               f"#16: an action the code starts is not called missing (got {sorted(got)})", out)
        r = got.get("marked-not-built:invoice.void") or {}
        expect("screen.invoice-list.void" in r.get("code_does", ""),
               f"#16: the row names the start it found (got {r.get('code_does')!r})")
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    # b. no start in the code: still a missing action, no mark row
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        add_void_page(book)
        code, out = run(*find)
        got = cand(gaps)
        expect("missing-action:invoice.void" in got and "marked-not-built:invoice.void" not in got,
               f"#16: a no-code-yet page with no start stays a missing action (got {sorted(got)})", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    # c. a `today` rule says the code does it now, which the mark denies: the page says both
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        add_void_page(book, rule_status="today")
        code, out = run(*find)
        got = cand(gaps)
        expect("marked-not-built:invoice.void" in got,
               f"#16: a no-code-yet page with a today rule is raised (got {sorted(got)})", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


SHOWS_AT_ONCE_RULE = (
    "#### invoice.create.r.shows-at-once · The new invoice shows in the list at once\n"
    "**When** an invoice is made, **the system shall** put it in the list at once, with no reload.\n\n"
    "```rule\n"
    "id: invoice.create.r.shows-at-once\n"
    "ears: event\nuses: []\ncases: []\nstates: []\nstatus: today\ndecision: none\n"
    "questions: []\nexamples: []\nproofs: []\n"
    "sources:\n  - app:web/InvoiceList.tsx \"New invoice\"\n"
    "```\n\n"
    "#### invoice.create.r.due-in-30"
)

IMPORT_PAGE = """---
id: customer.import
kind: action
thing: customer
verb: create
title: Import customers
who_may: [actor.clerk]
started_from: []
touches: []
writes_fields: [customer.f.name]
writes_history: []
edits_kinds: []
status: draft
old_ids: []
---

# Import customers

## 1. What it does
A clerk imports a file of customers. Each line becomes one customer.
The new customers show in the list at once: n/a, the import runs at night and nobody has the list open.

## 2. Rules
None: the import has no rules of its own.

## 3. Examples
None: no examples yet.

## 4. Ripple
None: an import changes no link.

## 5. People part way through
None: nobody waits on an import.

## 6. Other cases
None: no other cases yet.

## 7. Screen text that must match
None: the import has no screen.

## 8. Open questions
None: nothing is open.
"""


EVENT_KINDS = """---
id: kind.billing-event
kind: kinds
title: Billing history types
of: billing_events.type
closed: yes
status: draft
---

# Billing history types

## 1. What the list is
The closed list of billing history types, and the trigger that listens to one of them.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.billing-event.customer-added | `customer_added` | Customer added | built | n/a: a history row calls nothing | n/a: it names its customer only | no | n/a: a history row is not a trigger | app:server/billing.py "customers" |
| kind.billing-event.invoiced | `invoiced` | Invoiced | built | n/a: a history row calls nothing | n/a: it names its invoice only | no | n/a: a history row is not a trigger | app:server/billing.py "invoices" |
| kind.billing-event.on-invoiced | `on_invoiced` | When an invoice is made | built | invoice.create | n/a: none | yes | kind.billing-event.invoiced | app:server/billing.py "invoices" |

## 3. Open questions
None: the list is closed and known.
"""


def trigger_path_rows(customer_calls, invoice_writes, invoice_calls):
    """The skips-trigger-path rows of one run. The trigger kind on-invoiced listens to the history kind that
    invoice.create writes. customer.create writes the other kind of the same list, through auto.record-event
    when customer_calls is set, else itself."""
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        with open(os.path.join(book, "part-1-billing", "kinds-billing-event.md"), "w") as fh:
            fh.write(EVENT_KINDS)
        for thing, h in (("customer", "customer-added"), ("invoice", "invoiced")):
            edit(os.path.join(book, "part-1-billing", thing, "create.md"),
                 "writes_history: []", f"writes_history: [kind.billing-event.{h}]")

        def change(d):
            cust_calls = ["auto.record-event"] if customer_calls else []
            d["automations"] += [
                {"id": "auto.record-event", "name": "Record event", "writes": ["billing_events"], "calls": []},
                {"id": "auto.customer-create", "name": "Customer create", "calls": cust_calls,
                 "writes": ["customers"] + ([] if customer_calls else ["billing_events"])},
                {"id": "auto.invoice-create", "name": "Invoice create", "writes": invoice_writes, "calls": invoice_calls}]
            for a in d["actions"]:
                if a["id"] == "customer.create":
                    a.update(automation="auto.customer-create", automation_name="Customer create",
                             writes=d["automations"][-2]["writes"],
                             writes_through_calls=["billing_events"] if customer_calls else [])
                if a["id"] == "invoice.create":
                    a.update(automation="auto.invoice-create", automation_name="Invoice create", writes=invoice_writes,
                             writes_through_calls=["billing_events"] if invoice_calls else [])
        edit_inventory(inv, change)
        code, out = run(*find)
        return {i: r for i, r in cand(gaps).items() if i.endswith(".skips-trigger-path")}, out
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def test_trigger_path():
    """Issue #252: a trigger was offered and marked built, and its only writer stored the event straight in the
    history table, around the shared step the trigger engine reads, so it never fired. The code shows the step
    by its structure: another writer of the same history list reaches the table only through a call."""
    rows, out = trigger_path_rows(True, ["invoices", "billing_events"], [])
    row = rows.get("rule-differs:invoice.create.skips-trigger-path") or {}
    expect(set(rows) == {"rule-differs:invoice.create.skips-trigger-path"} and "Record event" in row.get("code_does", "")
           and row.get("book_id") == "invoice.create",
           f"#252: a trigger kind's writer that stores the event itself, around the shared step, is a row (got {sorted(rows)})", out)
    rows, out = trigger_path_rows(True, ["invoices"], ["auto.record-event"])
    expect(not rows, f"#252: a writer that goes through the shared step gives no row (got {sorted(rows)})", out)
    # like a chat app's 'message posted' trigger that reads the messages table itself: every writer stores the
    # row itself, so the code shows no shared step, and there is nothing to skip
    rows, out = trigger_path_rows(False, ["invoices", "billing_events"], [])
    expect(not rows, f"#252: with no writer through a shared step, a direct writer gives no row (got {sorted(rows)})", out)


def test_sibling_more_concerns():
    """Issue #52: a behaviour settled for one writer of a list (the new item shows in the list
    at once) was never asked of the other writers. Three creates: invoice.create settles it,
    customer.create is silent, customer.import says why it does not apply."""
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        edit(os.path.join(book, "part-1-billing", "invoice", "create.md"),
             "#### invoice.create.r.due-in-30", SHOWS_AT_ONCE_RULE)
        with open(os.path.join(book, "part-1-billing", "customer", "import.md"), "w") as fh:
            fh.write(IMPORT_PAGE)
        edit(os.path.join(book, "part-1-billing", "customer", "00-about.md"),
             "| create | customer.create |", "| create | customer.create |\n| create | customer.import | ref:billing-guide.md \"import\" |")
        code, out = run(*find)
        got = {i for i in cand(gaps) if i.startswith("sibling-differs:")}
        expect("sibling-differs:customer.create.shows-at-once" in got,
               f"#52: a silent writer of the list is a candidate (got {sorted(got)})", out)
        expect("sibling-differs:customer.import.shows-at-once" not in got,
               f"#52: a sibling that says why it does not apply is not listed (got {sorted(got)})", out)
        expect("sibling-differs:invoice.create.shows-at-once" not in got,
               f"#52: the page that settles it is not listed (got {sorted(got)})", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


DUPLICATE_RULE = (
    "#### invoice.create.r.one-per-press · A create pressed twice makes one invoice\n"
    "**If** the clerk presses New invoice twice, **the system shall** make one invoice.\n\n"
    "```rule\n"
    "id: invoice.create.r.one-per-press\n"
    "ears: unwanted\nuses: []\ncases: []\nstates: []\nstatus: today\ndecision: none\n"
    "questions: []\nexamples: []\nproofs: []\n"
    "sources:\n  - app:web/InvoiceList.tsx \"New invoice\"\n"
    "```\n\n"
    "#### invoice.create.r.due-in-30"
)
ESCAPE_RULE = (
    "#### customer.create.r.name-escaped · A customer name is escaped\n"
    "**When** a name is shown, **the system shall** show it escaped, never as raw html.\n\n"
    "```rule\n"
    "id: customer.create.r.name-escaped\n"
    "ears: event\nuses: [customer.f.name]\ncases: []\nstates: []\nstatus: today\ndecision: none\n"
    "questions: []\nexamples: []\nproofs: []\n"
    "sources:\n  - app:server/billing.py \"name\"\n"
    "```\n\n"
    "#### customer.create.r.email-needed"
)
SHARED_ROLLBACK_RULE = (
    "## 9. Always-true rules\n\n"
    "#### customer.r.one-write · A customer is one write\n"
    "**The system shall** store a customer in one write, so a failed add leaves nothing behind.\n\n"
    "```rule\n"
    "id: customer.r.one-write\n"
    "ears: ubiquitous\nuses: []\ncases: []\nstates: []\nstatus: today\ndecision: none\n"
    "questions: []\nexamples: []\nproofs: []\n"
    "sources:\n  - app:server/billing.py \"db.insert(CUSTOMERS\"\n"
    "```"
)


def test_sibling_answered():
    """Issue #74: 80% of the sibling candidates of one night were dropped by hand, because the
    page already answered the case in its other-cases table or in a shared rule, or the case
    could not apply to it."""
    # a. the same-time row of the other-cases table answers the duplicate concern
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        edit(os.path.join(book, "part-1-billing", "invoice", "create.md"),
             "#### invoice.create.r.due-in-30", DUPLICATE_RULE)
        edit(os.path.join(book, "part-1-billing", "customer", "create.md"),
             "| customer.create.k.who-may |",
             "| customer.create.k.same-time | same-time | n/a: two adds make two customers |\n| customer.create.k.who-may |")
        code, out = run(*find)
        got = {i for i in cand(gaps) if i.startswith("sibling-differs:")}
        expect("sibling-differs:customer.create.duplicate" not in got,
               f"#74: a page whose same-time row answers it gets no duplicate candidate (got {sorted(got)})", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    # b. a shared rule of the page's own thing answers it
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        edit(os.path.join(book, "part-1-billing", "invoice", "create.md"),
             "#### invoice.create.r.due-in-30", ROLLBACK_RULE)
        for b in (book, built):
            edit(os.path.join(b, "part-1-billing", "customer", "00-about.md"),
                 "## 9. Always-true rules\nNone: every rule belongs to an action.", SHARED_ROLLBACK_RULE)
        code, out = run(*find)
        got = {i for i in cand(gaps) if i.startswith("sibling-differs:")}
        expect("sibling-differs:customer.create.rollback" not in got,
               f"#74: a shared rule of the page's thing answers the concern (got {sorted(got)})", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    # c. escaping cannot apply to an action that stores no text and sends nothing
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        edit(os.path.join(book, "part-1-billing", "customer", "create.md"),
             "#### customer.create.r.email-needed", ESCAPE_RULE)
        code, out = run(*find)
        got = {i for i in cand(gaps) if i.startswith("sibling-differs:")}
        expect("sibling-differs:invoice.create.injection" not in got,
               f"#74: an action that stores no text and sends nothing is not asked about escaping (got {sorted(got)})", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def action_page(aid, verb, writes, rules="None: no rules of its own.", ours=""):
    """A small action page of the sample app, for the sibling tests."""
    thing = aid.split(".")[0]
    page = IMPORT_PAGE.replace("id: customer.import", f"id: {aid}").replace("thing: customer", f"thing: {thing}")
    page = page.replace("verb: create", f"verb: {verb}").replace("writes_fields: [customer.f.name]", f"writes_fields: [{writes}]")
    page = page.replace("The new customers show in the list at once: n/a, the import runs at night and nobody has the list open.\n", "")
    page = page.replace("None: the import has no rules of its own.", rules)
    return page.replace("status: draft", f"status: draft\nours: {ours}") if ours else page


THING_ROLLBACK_RULE = SHARED_ROLLBACK_RULE.replace("customer.r.one-write", "invoice.r.one-write").replace(
    "A customer is one write", "An invoice is one write").replace("store a customer", "store an invoice")


def sibling_rows(change):
    """The sibling rows of one find.py run on the sample book after change(tmp, book, inv)."""
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        change(tmp, book, inv)
        code, out = run(*find)
        rows = cand(gaps)
        return {i for i in rows if i.startswith("sibling-differs:")}, rows, out
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def test_sibling_false_leads():
    """Issue #269: most sibling rows of a night were dropped by hand, because the pass raised them where its own
    method cannot speak: an action with no code, a concern only a write can have on an action that writes nothing,
    two `domain` actions of unrelated things, and a concern that only an open question or a removed rule names."""
    invoice_page = lambda b: os.path.join(b, "part-1-billing", "invoice", "create.md")
    customer_dir = lambda b: os.path.join(b, "part-1-billing", "customer")

    def unbuilt_sibling(tmp, book, inv):
        edit(invoice_page(book), "#### invoice.create.r.due-in-30", ROLLBACK_RULE)
        with open(os.path.join(customer_dir(book), "import.md"), "w") as fh:
            fh.write(action_page("customer.import", "create", "customer.f.name", ours="no-code-yet"))
    got, rows, out = sibling_rows(unbuilt_sibling)
    expect("sibling-differs:customer.create.rollback" in got,
           f"#269: a built silent sibling is still a lead (got {sorted(got)})", out)
    expect("sibling-differs:customer.import.rollback" not in got,
           f"#269: an action with no code gets no sibling row (got {sorted(got)})", out)
    unbuilt = rows.get("missing-action:customer.import", {})
    expect("rollback" in unbuilt.get("code_does", ""),
           f"#269: its missing-action row carries the concern, so the build sees it (got {unbuilt})", out)

    def read_only_sibling(tmp, book, inv):
        rule = ROLLBACK_RULE.replace("invoice.create.r.header-rollback", "customer.archive-old.r.rollback").replace(
            "#### invoice.create.r.due-in-30", "")
        for aid, writes, rules in (("customer.archive-old", "customer.f.name", rule),
                                   ("customer.preview", "", "None: it reads and shows, and stores nothing."),
                                   ("customer.rename-all", "customer.f.name", "None: no rules yet.")):
            with open(os.path.join(customer_dir(book), aid.split(".")[1] + ".md"), "w") as fh:
                fh.write(action_page(aid, "domain", writes, rules))
        edit(invoice_page(book), "verb: create", "verb: domain")
        edit_inventory(inv, lambda d: d["actions"].extend(
            {"id": aid, "thing": "customer", "verb": "domain", "writes": [], "writes_through_calls": [],
             "started_from": [], "source": 'app:server/billing.py "def create_customer(name, email):"'}
            for aid in ("customer.archive-old", "customer.preview", "customer.rename-all")))
    got, rows, out = sibling_rows(read_only_sibling)
    expect("sibling-differs:customer.rename-all.rollback" in got,
           f"#269: a domain action that writes, on the same thing, is still a lead (got {sorted(got)})", out)
    expect("sibling-differs:customer.preview.rollback" not in got,
           f"#269: an action that stores nothing and sends nothing is not asked about rollback (got {sorted(got)})", out)
    expect("sibling-differs:invoice.create.rollback" not in got,
           f"#269: two domain actions of unrelated things are not siblings (got {sorted(got)})", out)

    # one rule says the same wherever it is written: on invoice.create's page, or as a rule of the whole thing
    for what, change in (
            ("a rule on invoice.create's page",
             lambda tmp, book, inv: edit(invoice_page(book), "#### invoice.create.r.due-in-30", ROLLBACK_RULE)),
            ("the same rule as a rule of the whole invoice thing",
             lambda tmp, book, inv: edit(os.path.join(book, "part-1-billing", "invoice", "00-about.md"),
                                         "## 9. Always-true rules\nNone: every rule belongs to an action.", THING_ROLLBACK_RULE))):
        got, rows, out = sibling_rows(change)
        expect("sibling-differs:customer.create.rollback" in got,
               f"#269: {what} that settles rollback makes the silent sibling a lead (got {sorted(got)})", out)

    for what, change in (
            ("a removed rule",
             lambda tmp, book, inv: edit(invoice_page(book), "#### invoice.create.r.due-in-30",
                                         ROLLBACK_RULE.replace("status: today", "status: removed"))),
            ("an open question",
             lambda tmp, book, inv: edit(invoice_page(book), "## 8. Open questions\nNone: nothing is open.",
                                         "## 8. Open questions\n\n```question\nid: q.invoice-create-rollback\n"
                                         "blocks: []\nasks: Should a failed create roll back the invoice row?\n"
                                         "why_it_matters: a half-made invoice\nstatus: open\n```"))):
        got, rows, out = sibling_rows(change)
        expect("sibling-differs:customer.create.rollback" not in got,
               f"#269: {what} that names rollback is no settled rule, so it makes no lead (got {sorted(got)})", out)


def test_history_copies_a_field_of_another_thing():
    """Issue #269 (todo.269): a history row may copy a field of another thing, when its target row lists it. The
    privacy join reads every field id of the target row's cell, so the allowed copy is no lead."""
    for target, want in (("invoice.f.status, customer.f.email", []), ("invoice.f.status", ["privacy:invoice.history.events"])):
        tmp, book, built, inv, gaps, find = fresh_book()
        try:
            for b, copies in ((book, target), (built, "invoice.f.status, customer.f.email")):
                edit(os.path.join(b, "part-1-billing", "invoice", "00-about.md"), "## 11. History rule\nNone: no history is written.",
                     "## 11. History rule\n| id | action | record written | copies fields | name readable after target delete | "
                     "kept for | source |\n|---|---|---|---|---|---|---|\n| invoice.history.events | invoice.create | one invoice "
                     f"history row | {copies} | yes | 365 days | app:server/billing.py \"invoice_number =\" |")
            code, out = run(*find)
            got = [i for i in cand(gaps) if i.startswith("privacy:")]
            expect(code == 0 and got == want,
                   f"#269: the target row lists {target}, so the copy of customer.f.email gives {want} (got {got})", out)
        finally:
            shutil.rmtree(tmp, ignore_errors=True)


def test_one_row_for_one_missing_cause():
    """Issue #269 (todo.101): a cascade of an action with no code gave one privacy row per linked table, and no row
    named their one cause. A row that cites a rule of a missing action folds into that action's row."""
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        add_void_page(book)
        edit(os.path.join(book, "part-1-billing", "customer", "00-about.md"),
             "| customer.keep.forever | Customers are kept until an admin deletes them. |",
             "| customer.keep.forever | A voided invoice's customer email is erased (invoice.void.r.only-open). |")
        code, out = run(*find)
        rows = cand(gaps)
        expect("privacy:customer.keep.forever" not in rows,
               f"#269: a keep row that cites a rule of a missing action is not a row of its own (got {sorted(rows)})", out)
        expect("customer.keep.forever" in rows.get("missing-action:invoice.void", {}).get("code_does", ""),
               f"#269: the missing action's row names it (got {rows.get('missing-action:invoice.void')})", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    # a second keep row that cites the same rule folds in too, and the row of an action with no code quotes no code
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        add_void_page(book)
        for b in (book, built):
            edit(os.path.join(b, "part-1-billing", "invoice", "00-about.md"),
                 "| invoice.f.amount | amount | `amount` | number | yes | no |",
                 "| invoice.f.amount | amount | `amount` | number | yes | yes |")
        edit(os.path.join(book, "part-1-billing", "customer", "00-about.md"),
             "| customer.keep.forever | Customers are kept until an admin deletes them. |",
             "| customer.keep.forever | A voided invoice's customer email is erased (invoice.void.r.only-open). |")
        edit(os.path.join(book, "part-1-billing", "invoice", "00-about.md"),
             "| invoice.keep.forever | Invoices are kept forever. |",
             "| invoice.keep.forever | A voided invoice's amount is erased (invoice.void.r.only-open). |")
        code, out = run(*find)
        rows = cand(gaps)
        unbuilt = rows.get("missing-action:invoice.void", {})
        expect(not [i for i in rows if i.startswith("privacy:")],
               f"#269: two keep rows that cite one rule of a missing action give no privacy row (got {sorted(rows)})", out)
        expect("customer.keep.forever" in unbuilt.get("code_does", "") and "invoice.keep.forever" in unbuilt.get("code_does", ""),
               f"#269: the missing action's one row names both (got {unbuilt})", out)
        expect(not unbuilt.get("source"), f"#269: a row for an action with no code quotes no code (got {unbuilt})", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def test_code_that_never_runs():
    """Issue #269: most hazard rows of one chunk came from tests, mocks and a tool's draft folder, and the app's
    own platform hazards and the stored-shape pass read those files too. Every join reads only code that runs."""
    capped = 'export const rows = () => api.read("folders", { limit: 1000 })\n'
    tests = ["web/.nebula/Folders.tsx", "web/__tests__/Folders.tsx", "web/tests/folders.ts", "web/__mocks__/api.ts",
             "web/__fixtures__/folders.ts", "web/Folders.test.tsx", "web/Folders.spec.ts", "web/Folders.stories.tsx",
             "server/test_folders.py", "server/folders_test.py"]
    # real code a name guess once skipped: fixtures are a feature of a sports app, and .server/ runs in a Remix app
    runs = ["web/Folders.tsx", "web/fixtures/FixtureList.tsx", "web/Fixtures.tsx", "web/fixture.ts", "app/.server/matches.ts",
            "app/.client/player.ts", "web/stub.ts", "web/e2e/Run.tsx", "web/mock-interview.tsx", "web/stubs/PaymentStub.tsx",
            "web/Mockup.tsx", "web/speed_test.ts"]
    found, out = scan_with({f: capped for f in tests + runs}, "capped-read")
    expect(set(found) == {f"app:{f}" for f in runs},
           f"#269: every file that runs gives a hazard row, and no test file does (got {sorted(found)})", out)

    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        edit(os.path.join(book, "part-1-billing", "invoice", "00-about.md"), "| invoice.f.status |",
             NOTE_FIELDS + "| invoice.f.status |")
        plant(tmp, "server/notes.py", NOTE_WRITER)
        plant(tmp, "web/InvoiceNoteFull.tsx", NOTE_READER_BOTH)
        plant(tmp, "web/InvoiceNote.test.tsx", NOTE_READER_ONE)
        plant(tmp, "web/.nebula/InvoiceNote.tsx", NOTE_READER_ONE)
        code, out = run(*find)
        got = [i for i in cand(gaps) if i.startswith("reader-misses-shape:")]
        expect(got == [], f"#269: a test or a draft that reads one shape is not a reader of the app (got {got})", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def test_false_effect_severity():
    """Issue #57: a screen that tells a person an effect happened, when the code never does it,
    was ranked normal. The row takes the severity of the effect it promises."""
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        edit(os.path.join(book, "part-1-billing", "invoice", "create.md"),
             "## 7. Screen text that must match\nNone: the button says New invoice and nothing more.",
             "## 7. Screen text that must match\n"
             "| id | screen control | text shown | what really happens | rule | match |\n"
             "|---|---|---|---|---|---|\n"
             "| invoice.create.t.pushed | screen.invoice-list.new-invoice | Saved. We push your invoice to the outside system | "
             "nothing is sent anywhere | n/a: no rule cited | no |")
        code, out = run(*find)
        r = cand(gaps).get("rule-differs:invoice.create.t.pushed") or {}
        expect(r.get("severity") == "one-way-door",
               f"#57: a screen promising a send the code never does is ranked by that send (got {r.get('severity')!r})", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def test_second_press():
    """Issue #58: no pass read how a control behaves when it is used. A save button with no
    guard against a second press must be listed; a button with a guard must not."""
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        code, out = run(*find)
        got = {i for i in cand(gaps) if i.endswith(".second-press")}
        expect(got == set(), f"#58: buttons with a busy guard are not listed (got {sorted(got)})", out)
        edit(os.path.join(tmp, "sample-src", "web", "InvoiceList.tsx"), "disabled={busy} ", "")
        code, out = run(*find)
        got = cand(gaps)
        want = "rule-differs:screen.invoice-list.new-invoice.second-press"
        expect(want in got, f"#58: a save button with no guard against a second press is listed (got {sorted(got)})", out)
        r = got.get(want) or {}
        expect(r.get("book_id") == "screen.invoice-list.new-invoice" and r.get("source", "").startswith("app:web/InvoiceList.tsx "),
               f"#58: the row names the control and quotes its line (got {r})")
        edit(os.path.join(book, "part-1-billing", "invoice", "create.md"),
             "| invoice.create.k.time |",
             "| invoice.create.k.input-while-busy | input-while-busy | n/a: the call is one quick write |\n| invoice.create.k.time |")
        code, out = run(*find)
        expect(want not in cand(gaps), "#58: a page that says input-while-busy does not apply is not listed", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def test_hazards():
    """Issue #59: a known platform hazard lived only in notes no scan reads. The app's settings
    name it (platform.hazards), with the code text that marks a guard of that kind; every code
    line holding that text becomes a candidate."""
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        with open(os.path.join(tmp, "sample-src", "server", "reminders.py"), "w") as fh:
            fh.write("def remind(invoice):\n    if is_empty(invoice['notes']):\n        return\n    send(invoice)\n")
        with open(os.path.join(FIX, "product-book.json")) as fh:
            s = json.load(fh)
        s["platform"] = {"hazards": [{"says": "is_empty is false for a list that holds one empty string",
                                      "code": "is_empty("}]}
        settings_path = os.path.join(tmp, "product-book.json")
        with open(settings_path, "w") as fh:
            json.dump(s, fh)
        p = run_script([sys.executable, *find], cwd=HERE, capture_output=True, text=True,
                           env=dict(os.environ, PRODUCT_BOOK_SETTINGS=settings_path))
        rows = [r for r in cand(gaps).values() if r["id"].startswith("seed:hazard-")]
        expect(len(rows) == 1 and rows[0]["source"] == 'app:server/reminders.py "is_empty("',
               f"#59: the guard a settings hazard names is a candidate (got {rows})", p.stdout + p.stderr)
        if rows:
            expect("is false for a list" in rows[0]["target_says"] and rows[0]["part"] == "unplaced",
                   f"#59: the row says the hazard and waits for a confirmer to place it (got {rows[0]})")
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def test_join_also():
    """Issue #75: a scratch gaps folder joined alone cannot see the main gap list, so a drop
    that points at a row confirmed there was reported as pointing at nothing."""
    tmp = tempfile.mkdtemp(prefix="scan-gaps-also-test-")
    try:
        main_dir, scratch = os.path.join(tmp, "main"), os.path.join(tmp, "scratch")
        a = gap_row("rule-differs:thing-a.r.x1", "thing-a.r.x1", "slice.thing-a-create")
        b = gap_row("rule-differs:thing-a.r.x2", "thing-a.r.x2", "slice.thing-a-create")
        os.makedirs(main_dir)
        with open(os.path.join(main_dir, "gaps.json"), "w") as fh:
            json.dump({"rows": [dict(a, status="confirmed")]}, fh)
        os.makedirs(os.path.join(scratch, "done"))
        with open(os.path.join(scratch, "candidates.json"), "w") as fh:
            json.dump({"made_at": "2026-01-01T00:00:00Z", "book": "x", "as_built": None, "inventory": "x",
                       "seed": None, "rows": [b]}, fh)
        with open(os.path.join(scratch, "done", "part-1.json"), "w") as fh:
            json.dump([dict(b, status="dropped", reason="same as rule-differs:thing-a.r.x1")], fh)
        problems = run_join(scratch)
        expect(any("thing-a.r.x2" in p for p in problems),
               f"#75: alone, the scratch join still says the target is not a row (got {problems})")
        code, out = run("join.py", scratch, "--also", os.path.join(main_dir, "gaps.json"))
        expect(code == 0 and "problem:" not in out,
               "#75: with --also, a drop pointing at a row confirmed in the main list is no problem", out)
        # #277: the scratch scan lists the same target again, still a candidate there. Its copy in the
        # main list is confirmed, so the drop points at a confirmed row: no problem.
        with open(os.path.join(scratch, "candidates.json"), "w") as fh:
            json.dump({"made_at": "2026-01-01T00:00:00Z", "book": "x", "as_built": None, "inventory": "x",
                       "seed": None, "rows": [a, b]}, fh)
        code, out = run("join.py", scratch, "--also", os.path.join(main_dir, "gaps.json"))
        expect(code == 0 and "problem:" not in out,
               "#277: a target still a candidate in the scratch copy but confirmed in the main list is no problem", out)
        with open(os.path.join(main_dir, "gaps.json"), "w") as fh:
            json.dump({"rows": [dict(a, status="candidate")]}, fh)
        code, out = run("join.py", scratch, "--also", os.path.join(main_dir, "gaps.json"))
        expect(code == 1 and "not confirmed" in out,
               "#277: a target confirmed in neither copy is still a problem", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def test_hazard_reader():
    """Issue #208: a trap was judged at the line that holds it. The same empty value can do nothing
    in one reader and match stored empty rows in another, so a confirmed trap row must name its reader."""
    tmp = tempfile.mkdtemp(prefix="scan-gaps-reader-test-")
    try:
        trap = gap_row("seed:hazard-empty-test@app:server/tasks.py", "task.list", "slice.task-list")
        other = gap_row("rule-differs:task.list.r.limit", "task.list.r.limit", "slice.task-list")
        os.makedirs(os.path.join(tmp, "done"))
        with open(os.path.join(tmp, "candidates.json"), "w") as fh:
            json.dump({"made_at": "2026-01-01T00:00:00Z", "book": "x", "as_built": None, "inventory": "x",
                       "seed": None, "rows": [trap, other]}, fh)

        def join_with(trap_row):
            with open(os.path.join(tmp, "done", "part-1.json"), "w") as fh:
                json.dump([trap_row, dict(other, status="confirmed")], fh)
            code, out = run("join.py", tmp)
            with open(os.path.join(tmp, "gaps.json")) as fh:
                return code, out, {r["id"]: r for r in json.load(fh)["rows"]}

        for words, row in (("no reader field", dict(trap, status="confirmed")),
                           ("a blank reader", dict(trap, status="confirmed", reader="  "))):
            code, out, _ = join_with(row)
            expect(code == 1 and f"problem: {trap['id']}" in out and "reader" in out,
                   f"PLANTED FAULT caught: #208: join refuses a confirmed trap row with {words}", out)
        reader = "task list filter: an empty value matches every task with no project"
        code, out, rows = join_with(dict(trap, status="confirmed", reader=reader))
        expect(code == 0 and "problem:" not in out and rows[trap["id"]].get("reader") == reader,
               "#208: the same row with a reader passes, and gaps.json keeps the reader", out)
        expect("reader" not in rows[other["id"]], "#208: a row that is not a trap gets no reader key",
               rows[other["id"]])
        code, out, _ = join_with(dict(trap, status="dropped", reason="the line is guarded at app:server/tasks.py"))
        expect(code == 0 and "problem:" not in out, "#208: a dropped trap row needs no reader", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def test_old_versions():
    """Issue #76: the inventory keeps the version a file had when it was read. find.py warns
    per item when a higher version of that file is on disk."""
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        flows = os.path.join(tmp, "sample-src", "server", "flows")
        os.makedirs(flows)
        for v in (4, 7):
            with open(os.path.join(flows, f"invoice-create_{v}.json"), "w") as fh:
                fh.write('{"name": "create invoice"}\n')
        edit_inventory(inv, lambda d: d["actions"][1].update(
            automation="invoice-create", version=4, source='app:server/flows/invoice-create_4.json "create invoice"'))
        code, out = run(*find)
        expect("warning:" in out and "invoice.create" in out and "invoice-create_7.json" in out,
               "#76: an inventory naming v4 with v7 on disk prints a warning", out)
        edit_inventory(inv, lambda d: d["actions"][1].update(
            version=7, source='app:server/flows/invoice-create_7.json "create invoice"'))
        code, out = run(*find)
        expect("warning:" not in out, "#76: no warning when the inventory names the newest version", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


FILTER_LINK = ("| invoice.l.filter-customer | customer | `filter.customer_ids[]` | many | code | id only | {deleted} | "
               "n/a: customers have no archive | n/a: customers are never merged | n/a: invoices are never copied | "
               "app:server/billing.py \"db.get(CUSTOMERS, customer_id)\" |\n")


def test_id_gone():
    """Issue #79: a saved filter keeps the ids of other things inside a JSON value. When a target is
    deleted and the id stays (`keep`), nothing asked what a reader does with an id that no longer
    resolves, and the reader answered ok with zero matches."""
    def plant(book, inv, deleted):
        edit(os.path.join(book, "part-1-billing", "invoice", "00-about.md"),
             "| invoice.l.customer |", FILTER_LINK.format(deleted=deleted) + "| invoice.l.customer |")
        edit_inventory(inv, lambda d: d["json_id_paths"].append(
            {"holder": "invoice", "field": "filter", "path": "filter.customer_ids[]", "points_to": "customer",
             "source": "app:server/billing.py \"db.get(CUSTOMERS, customer_id)\""}))

    want = "rule-differs:invoice.l.filter-customer.target-gone"
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        plant(book, inv, "keep")
        code, out = run(*find)
        got = cand(gaps)
        expect(want in got, f"#79: an id kept in a stored value after its target is deleted is a candidate (got {sorted(got)})", out)
        r = got.get(want) or {}
        expect(r.get("book_id") == "invoice.l.filter-customer" and "filter.customer_ids[]" in r.get("target_says", ""),
               f"#79: the row names the link and the stored path (got {r})")
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        plant(book, inv, "keep: a filter naming a customer that no longer exists is refused")
        code, out = run(*find)
        expect(want not in cand(gaps), "#79: a link row that says what a reader does with a gone id is answered", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        plant(book, inv, "clear")
        code, out = run(*find)
        expect(want not in cand(gaps), "#79: an id cleared when its target is deleted cannot be gone", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def test_not_ok_answers():
    """Issue #91: no pass asked what a screen shows when an answer is not a plain success, so a
    refusal shown as an empty table and a dialog that closed on an unclear answer were never listed.
    A script cannot see a screen. So find.py lists one row per screen that calls something, with the
    questions, and check.py G11 blocks a checked row that skips one."""
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        code, out = run(*find)
        got = cand(gaps)
        expect(set(got) == SCREEN_ROWS, f"#91: one row per screen that calls something (got {sorted(got)})", out)
        r = got.get("rule-differs:screen.invoice-list.not-ok-answer") or {}
        expect(r.get("book_id") == "screen.invoice-list" and "createInvoice" in r.get("target_says", "")
               and all(q in r.get("target_says", "") for q in ("refused:", "failed:", "no status:", "new scope:", "dialog input:")),
               f"#91: the row names the screen, its calls and every question (got {r})")
        with open(inv) as fh:
            data = json.load(fh)
        for c in data["screen_controls"]:
            if c["id"] == "screen.customer-list.new-customer":
                c.pop("calls")
        with open(inv, "w") as fh:
            json.dump(data, fh, indent=1)
        code, out = run(*find)
        expect("rule-differs:screen.customer-list.not-ok-answer" not in cand(gaps),
               "#91: a screen that calls nothing gets no row", out)

        rows = [cand(gaps)["rule-differs:screen.invoice-list.not-ok-answer"]]
        empty_table = dict(rows[0], status="confirmed", found_by="test-agent",
                           source="app:web/InvoiceList.tsx \"New invoice\"",
                           code_does="refused: a refused read shows as an empty table, not the reason; "
                                     "failed: an error line; no status: treated as failed; new scope: n/a, no scope")
        os.makedirs(os.path.join(gaps, "done"))
        done = os.path.join(gaps, "done", "part-1-billing.json")
        with open(done, "w") as fh:
            json.dump([empty_table], fh)
        code, out = run("check.py", done, "--draft")
        expect(code == 1 and check_line(out, "G11") == 1 and "dialog input:" in out,
               "#91: a confirmed screen row that skips the dialog question is blocked", out)
        closes = dict(empty_table, status="dropped", code_does=rows[0]["code_does"],
                      reason="refused: shows the reason; failed: an error line; new scope: n/a, no scope; "
                             "dialog input: the dialog stays open with the typed name")
        with open(done, "w") as fh:
            json.dump([closes], fh)
        code, out = run("check.py", done, "--draft")
        expect(code == 1 and check_line(out, "G11") == 1 and "no status:" in out,
               "#91: a dropped screen row that skips the no-status question is blocked", out)
        labels_only = dict(closes, reason="refused: failed: no status: new scope: dialog input:")
        with open(done, "w") as fh:
            json.dump([labels_only], fh)
        code, out = run("check.py", done, "--draft")
        expect(code == 1 and check_line(out, "G11") == 1 and "skips refused:, failed:, no status:, new scope:, dialog input:" in out,
               "#91: a screen row of bare labels with no answers answers nothing (G11)", out)
        empty_table["code_does"] += "; dialog input: the dialog closes on an unclear answer and loses the input"
        with open(done, "w") as fh:
            json.dump([empty_table], fh)
        code, out = run("check.py", done, "--draft")
        expect(code == 0 and check_line(out, "G11") == 0, "#91: a screen row that answers every question passes", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


# A new-invoice form with a fixed input shape and no refusal rule on its save (#324): a number box
# refuses a token the save takes, and a hint promises a split the save never makes.
SHAPED_INVOICE = """// The list of invoices.
export function InvoiceList() {
  return <form>
    <input type="number" value={amount} onChange={setAmount} />
    <input value={tags} placeholder="Tags, comma separated" onChange={setTags} />
    <Button disabled={busy} onClick={() => api.createInvoice(customer.id, amount, tags)}>New invoice</Button>
  </form>
}
"""
# Valid controls from 3 other kinds of app. None may get a control-matches-save row: a chat box whose
# hint names no format, a video like button with no input, and a game volume slider that feeds no save.
OTHER_KINDS = {
    "web/ChatRoom.tsx": """// A chat room.
export function ChatRoom() {
  const shown = Math.max(0, unread - 1)
  return <form><textarea type="text" placeholder="Type a message" value={text} />
    <Button disabled={busy} onClick={() => api.sendMessage(room.id, text)}>Send</Button></form>
}
""",
    "web/Player.tsx": """// A video player.
export function Player() {
  return <Button disabled={busy} onClick={() => api.likeVideo(video.id)}>Like</Button>
}
""",
    "web/GameSettings.tsx": """// A game's sound settings.
export function GameSettings() {
  return <input type="range" min="0" max="100" value={volume} onChange={setVolume} />
}
""",
}
OTHER_CONTROLS = (("screen.chat-room.send", "Send", "sendMessage", "web/ChatRoom.tsx", "message.send", ["messages"]),
                  ("screen.player.like", "Like", "likeVideo", "web/Player.tsx", "video.like", ["likes"]),
                  ("screen.game-settings.volume", "Volume", "setVolume", "web/GameSettings.tsx", "sound.set-volume", []))


def test_controls_against_save():
    """#324: a control and the save rule for the same value were written apart. A picker offered a choice
    the save refused on one kind of record, a number box refused a token the save took, and a hint said
    "comma separated" while the save kept one value. A script cannot see what a control offers, so find.py
    lists one row per control whose save has a refusal on a field it writes, or whose own code fixes an
    input shape, with 4 questions. check.py G11 blocks a row that skips one."""
    rid = "rule-differs:screen.invoice-list.new-invoice.control-matches-save"
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        run(*find)
        got = cand(gaps)
        expect(rid not in got, "#324: a control with no input shape, whose save refuses nothing, gets no row",
               str(sorted(got)))
        r = got.get("rule-differs:screen.customer-list.new-customer.control-matches-save") or {}
        expect("customer.f.email (customer.create.r.email-needed)" in r.get("target_says", ""),
               f"#324: a control whose save refuses a field gets a row naming the field and the rule (got {r})")

        page = os.path.join(book, "part-1-billing", "invoice", "create.md")
        edit(page, "## 3. Examples\n", needs_rule("open-status", "invoice.f.status", "the status is paid on a new invoice")
             + needs_rule("paid-on-new", "invoice.f.status, invoice.f.customer",
                          "the status is paid and the customer has no paid invoice yet")
             + needs_rule("still-open", "invoice.f.customer", "the customer is closed").replace("status: today", "status: unknown")
             + needs_rule("email-known", "customer.f.email", "the customer has no email")
             + "## 3. Examples\n")
        run(*find)
        r = cand(gaps).get(rid) or {}
        says = r.get("target_says", "")
        expect(r.get("book_id") == "screen.invoice-list.new-invoice"
               and all(q in says for q in ("offers:", "accepts:", "refuses:", "promises:"))
               and "invoice.f.status (invoice.create.r.open-status)" in says,
               f"#324: the row names the control, each refused field with its rule, and the 4 questions (got {r})")
        expect("invoice.f.status, invoice.f.customer (invoice.create.r.paid-on-new)" in says,
               f"#324: a refusal on 2 fields, one the control sets, is listed (got {says})")
        expect("still-open" not in says and "email-known" not in says,
               f"#324: an open rule, or a rule on no field the save writes, is not listed (got {says})")
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        with open(os.path.join(tmp, "sample-src", "web", "InvoiceList.tsx"), "w") as fh:
            fh.write(SHAPED_INVOICE)
        for rel, text in OTHER_KINDS.items():
            with open(os.path.join(tmp, "sample-src", rel), "w") as fh:
                fh.write(text)

        def plant(d):
            for cid, label, calls, rel, aid, writes in OTHER_CONTROLS:
                d["screen_controls"].append({"id": cid, "label": label, "calls": calls, "source": f"app:{rel} \"{label}\""})
                d["actions"].append({"id": aid, "thing": aid.split(".")[0], "verb": "domain", "writes": writes,
                                     "writes_through_calls": [], "started_from": [{"kind": "screen", "ref": cid}],
                                     "source": f"app:{rel} \"{calls}\""})
        edit_inventory(inv, plant)
        run(*find)
        got = cand(gaps)
        r = got.get(rid) or {}
        says = r.get("target_says", "")
        expect("type=\"number\"" in says and "comma separated" in says
               and all(q in says for q in ("offers:", "accepts:", "refuses:", "promises:")),
               f"#324: a control with a number box and a split hint gets a row, though its save refuses nothing (got {r})")
        others = sorted(k for k in got if k.endswith(".control-matches-save") and k.split(":")[1].startswith(
            ("screen.chat-room", "screen.player", "screen.game-settings")))
        expect(not others, f"#324: a chat box with a plain hint, a like button and a game slider that saves "
                           f"nothing get no row (got {others})")

        # The planted faults, as a confirmer would find them in the control's code.
        found = ("offers: n/a, no picker; "
                 "refuses: the amount box is a number input, so it will not take a token the save takes; "
                 "promises: the hint says comma separated, but the save keeps the whole text as one value")
        row_ = dict(r, status="confirmed", found_by="test-agent", source="app:web/InvoiceList.tsx \"New invoice\"",
                    code_does=found)
        os.makedirs(os.path.join(gaps, "done"))
        done = os.path.join(gaps, "done", "part-1-billing.json")
        for rows, want, what in (
                ([row_], "accepts:", "a confirmed row that skips the accepts question is blocked"),
                ([dict(row_, code_does="offers: accepts: refuses: promises:")], "offers:, accepts:, refuses:, promises:",
                 "a row of bare labels answers nothing"),
                ([dict(row_, status="dropped", code_does=r.get("code_does"), reason="offers: n/a, a typed box; "
                       "accepts: n/a; refuses: nothing")], "promises:", "a dropped row that skips the promises question is blocked")):
            with open(done, "w") as fh:
                json.dump(rows, fh)
            code, out = run("check.py", done, "--draft")
            expect(code == 1 and check_line(out, "G11") == 1 and f"skips {want}" in out, f"#324: {what} (G11)", out)
        with open(done, "w") as fh:
            json.dump([dict(row_, code_does=found + "; accepts: any number reaches the save, which takes it")], fh)
        code, out = run("check.py", done, "--draft")
        expect(code == 0 and check_line(out, "G11") == 0, "#324: a row that answers all 4 questions passes", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


SEEDED_ONCE = """export function CadenceDialog({ cadence, onSave }) {
  const [mode, setMode] = useState<string>(toMode(cadence.repeat))
  return <Dialog><ModePicker value={mode} onChange={setMode} /></Dialog>
}
"""
SEEDED_AND_RESET = """export function CadenceDialog({ cadence, onSave }) {
  const [mode, setMode] = useState(toMode(cadence.repeat))
  useEffect(() => { setMode(toMode(cadence.repeat)) }, [cadence])
  return <Dialog><ModePicker value={mode} onChange={setMode} /></Dialog>
}
"""
SEEDED_FIXED = """export function CadenceDialog({ onSave }) {
  const [open, setOpen] = useState(false)
  const [mode, setMode] = useState(DEFAULT_MODE)
  const [rows, setRows] = useState<string[]>([])
  return <Dialog open={open}><ModePicker value={mode} onChange={setMode} /></Dialog>
}
"""


def test_seeded_once():
    """Issue #267: a dialog stayed drawn while another record opened, and its mode kept the first record's value.
    A screen part's state that starts from what the part was given is a lead, unless an effect watches that same
    value. A state that starts from a fixed value, or from something no record gives (the clock, a random number,
    the window, the browser's store), is no lead: another record cannot change it."""
    found, out = scan_with({"web/CadenceDialog.tsx": SEEDED_ONCE}, "seeded-once")
    expect("app:web/CadenceDialog.tsx" in found and "worked out again" in found["app:web/CadenceDialog.tsx"]["target_says"],
           f"#267: a dialog whose mode is worked out once from its record is a lead (got {sorted(found)})", out)
    found, out = scan_with({"web/CadenceDialog.tsx": SEEDED_AND_RESET, "web/Plain.tsx": SEEDED_FIXED}, "seeded-once")
    expect(not found, f"#267: a mode reset by an effect on its record, or a value that starts fixed, gives no row "
                      f"(got {sorted(found)})", out)
    not_given = {
        "web/Timer.tsx": "export function Timer() {\n  const [start] = useState(Date.now())\n  return <div>{start}</div>\n}\n",
        "web/Dice.tsx": "export function Dice({ sides }) {\n  const [roll, setRoll] = useState(Math.random())\n"
                        "  return <b onClick={() => setRoll(Math.random())}>{roll}</b>\n}\n",
        "web/Size.tsx": "export function Size() {\n  const [w, setW] = useState(window.innerWidth)\n  return <i>{w}</i>\n}\n",
        "web/Volume.tsx": "export function Volume({ track }) {\n  const [v] = useState(() => localStorage.getItem('volume'))\n"
                          "  return <i>{track.name} {v}</i>\n}\n",
        "web/Prop.tsx": "export function Prop({ record }) {\n  const [m] = useState(record.mode)\n  return <i>{m}</i>\n}\n",
        "web/Whole.tsx": "export const Whole = (props: Props) => {\n  const [m] = useState(props.mode)\n  return <i>{m}</i>\n}\n",
    }
    found, out = scan_with(not_given, "seeded-once")
    expect(set(found) == {"app:web/Prop.tsx", "app:web/Whole.tsx"},
           f"#267: only a state that starts from what the part was given is a lead (got {sorted(found)})", out)


def edit_file(path, old, new):
    with open(path) as fh:
        text = fh.read()
    assert old in text, f"{old!r} not in {path}"
    with open(path, "w") as fh:
        fh.write(text.replace(old, new, 1))


def answered_question(book):
    edit_file(os.path.join(book, "part-1-billing", "invoice", "create.md"), "## 8. Open questions\nNone: nothing is open.",
              "## 8. Open questions\n\n```question\nid: q.invoice-menu-place\nblocks: [invoice.create.r.due-in-30]\n"
              "asks: Where does New invoice sit?\nwhy_it_matters: people look for it\n"
              "default_if_no_answer: top of the list\nwho_answers: product\nstatus: answered\n```")


def test_where_actions_sit():
    """Issue #182: the reference puts two actions in one menu, and the code shows two loose buttons.
    The book's where cells hold the place and nothing compared them with the code. A script cannot
    see a screen, so find.py lists the where cells for the confirmer to read against the code. An
    earlier version let a row that said n/a hide them, so the fuller book got less checking."""
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        screens = os.path.join(book, "screens", "index.md")
        code, out = run(*find)
        plain = cand(gaps).get("rule-differs:screen.invoice-list.where-actions-sit") or {}
        says = plain.get("target_says", "")
        expect("New invoice: top of the list" in says, f"#182: the row holds each control's where cell (got {says!r})", out)
        expect("This screen:" in says, f"#182: and the screen's own, which says how a sub-list opens (got {says!r})", out)
        expect(plain.get("book_id") == "screen.invoice-list" and "not read yet" in plain.get("code_does", ""),
               f"#182: the row names the screen, and says the code is not read yet (got {plain})")

        edit_file(screens, INVOICE_OPENS, INVOICE_OPENS +
                  "\n| screen.invoice-list.k.where-actions-sit | where-actions-sit | n/a: no shared menu and no sub-list |")
        code, out = run(*find)
        again = cand(gaps).get("rule-differs:screen.invoice-list.where-actions-sit") or {}
        expect(again.get("target_says") == says, f"#182: a row that says n/a hides nothing (got {again})", out)

        edit_file(screens, "| New invoice | top of the list |", "| New invoice | q.invoice-menu |")
        code, out = run(*find)
        says = (cand(gaps).get("rule-differs:screen.invoice-list.where-actions-sit") or {}).get("target_says", "")
        expect("New invoice" not in says and "This screen:" in says,
               f"#182: a cell that waits on a question has no target to compare yet (got {says!r})", out)

        answered_question(book)
        edit_file(screens, "| New invoice | q.invoice-menu |", "| New invoice | q.invoice-menu-place |")
        code, out = run(*find)
        says = (cand(gaps).get("rule-differs:screen.invoice-list.where-actions-sit") or {}).get("target_says", "")
        expect("New invoice: q.invoice-menu-place" in says,
               f"a cell that names an answered question is not hidden for good (got {says!r})", out)
    finally:
        shutil.rmtree(tmp)


def test_how_records_open():
    """Issue #107: a panel prints a record's name and id, with no link. The name is right, so no
    check saw the dead end. Unless the book says why not, the confirmer is asked how each one opens."""
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        screens = os.path.join(book, "screens", "index.md")
        edit_file(screens, INVOICE_OPENS + "\n", "")
        edit_file(screens, "| screen.invoice-list | Invoice list |",
                  "| screen.customer-panel | Customer panel | the side of the invoice list | app:web/CustomerList.tsx \"export function CustomerList\" |\n"
                  "| screen.invoice-list | Invoice list |")
        code, out = run(*find)
        got = cand(gaps)
        for sid in ("screen.invoice-list", "screen.customer-panel"):
            r = got.get(f"rule-differs:{sid}.how-records-open") or {}
            expect("opens" in r.get("target_says", "") and "link" in r.get("target_says", ""),
                   f"#107: {sid} names records and the book is silent, so the row asks how each opens (got {r})", out)
        expect("rule-differs:screen.customer-list.how-records-open" not in got,
               "#107: a screen whose page says n/a gets no row", out)

        answered_question(book)
        edit_file(screens, "| screen.customer-list.k.how-records-open | how-records-open | n/a: each row shows the customer itself, and names no other record |",
                  "| screen.customer-list.k.how-records-open | how-records-open | q.invoice-menu-place |")
        code, out = run(*find)
        r = cand(gaps).get("rule-differs:screen.customer-list.how-records-open")
        expect(r, "a how-records-open row that names an answered question is not hidden for good", out)

        edit_file(os.path.join(book, "part-1-billing", "invoice", "create.md"), "who_answers: product\nstatus: answered", "who_answers: product\nstatus: open")
        code, out = run(*find)
        r = cand(gaps).get("rule-differs:screen.customer-list.how-records-open")
        expect(not r, f"a how-records-open row that names an open question has no target yet (got {r})", out)
    finally:
        shutil.rmtree(tmp)


def test_slice_feature():
    """A slice in slices.md takes the home feature of its trigger, so every row of the slice
    names the same one, even a row whose own action has another home."""
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        edit(os.path.join(book, "slices.md"), "| invoice.create.r.due-in-30 |",
             "| invoice.create.r.due-in-30, customer.create |")
        code, out = run(*find)
        with open(os.path.join(gaps, "gaps.json")) as fh:
            row_ = {r["id"]: r for r in json.load(fh)["rows"]}["rule-differs:screen.customer-list.not-ok-answer"]
        expect(row_["slice"] == "slice.bill-a-customer" and row_["feature"] == "feat.billing.scope.invoices",
               f"a row of a slices.md slice gets its trigger's feature, not its own action's (got {row_})", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def test_no_code():
    """A new app has a book and no code. find.py does not stop: every action is not built, its edge
    rules get rows of their own, and it confirms them itself in done/no-code.json, quoting the book.
    A second run changes nothing, and a row a later step closed stays closed."""
    edge_void = VOID_PAGE.replace("status: decided\ndecision:", "level: edge\nstatus: decided\ndecision:")
    tmp = tempfile.mkdtemp(prefix="scan-gaps-no-code-")
    try:
        book, gaps = os.path.join(tmp, "book"), os.path.join(tmp, "book-work", "gaps")
        shutil.copytree(os.path.join(FIX, "sample-book"), book)
        add_void_page(book)
        with open(os.path.join(book, "part-1-billing", "invoice", "void.md"), "w") as fh:
            fh.write(edge_void)
        settings_path = os.path.join(tmp, "product-book.json")
        with open(settings_path, "w") as fh:
            json.dump({"folders": {"book": "book", "work": "book-work", "frontend": "app", "backend": "backend"}}, fh)
        env = dict(os.environ, PRODUCT_BOOK_SETTINGS=settings_path)
        no_inv = os.path.join(tmp, "book-work", "inventory.json")

        def find(inventory=no_inv):
            p = run_script([sys.executable, "find.py", book, "--inventory", inventory], cwd=HERE,
                               capture_output=True, text=True, env=env)
            return p.returncode, p.stdout + p.stderr

        def read(name):
            with open(os.path.join(gaps, name)) as fh:
                return fh.read()

        code, out = find()
        rows = {r["id"]: r for r in json.loads(read("gaps.json"))["rows"]}
        want = {"missing-action:customer.create", "missing-action:invoice.create", "missing-action:invoice.void",
                "missing-action:invoice.void.r.only-open"}
        expect(code == 0 and set(rows) == want and all(r["status"] == "confirmed" for r in rows.values()),
               f"no code: every action is a confirmed not-built row, and its edge rule one more (got {sorted(rows)})", out)
        edge = rows.get("missing-action:invoice.void.r.only-open", {})
        expect(edge.get("level") == "edge" and edge.get("slice") == rows["missing-action:invoice.void"]["slice"]
               and edge.get("source") == 'ref:billing-guide.md "Only open invoices can be voided"',
               f"no code: the edge rule's row is level edge, in its action's slice, quoting the rule's own source (got {edge})")
        expect(not os.listdir(os.path.join(gaps, "todo")) and os.path.isfile(os.path.join(gaps, "done", "no-code.json")),
               "no code: no row is left for a confirm agent; find.py's rows are in done/no-code.json", out)
        code, out = run("check.py", gaps)
        expect(code == 0, "no code: check.py passes on find.py's own rows (G2 quotes the book)", out)

        before, before_gaps = read("done/no-code.json"), json.loads(read("gaps.json"))["rows"]
        code, out = find()
        expect(code == 0 and read("done/no-code.json") == before and json.loads(read("gaps.json"))["rows"] == before_gaps,
               "no code: a second run changes nothing", out)

        closed = [dict(r, status="dropped", reason="fixed: TB-7 (2026-11-03)") if r["id"].endswith("only-open") else r
                  for r in json.loads(before)]
        with open(os.path.join(gaps, "done", "no-code.json"), "w") as fh:
            json.dump(closed, fh)
        find()
        again = {r["id"]: r for r in json.loads(read("gaps.json"))["rows"]}
        expect(again["missing-action:invoice.void.r.only-open"]["status"] == "dropped",
               "planted: a row close-done closed stays closed when find.py runs again")

        os.makedirs(os.path.join(tmp, "backend"))
        code, out = find()
        expect(code == 1 and "Run the code reader first" in out,
               "planted: no inventory but a backend folder means the reader has not run, not that there is no code", out)

        frames = os.path.join(tmp, "frames-inventory.json")
        with open(frames, "w") as fh:
            json.dump({"sources": [{"root": ".", "kind": "frames", "alias": "fig"}],
                       "actions": [{"id": "invoice.void", "thing": "invoice"}]}, fh)
        shutil.rmtree(gaps)
        code, out = find(frames)
        frames_rows = json.loads(read("gaps.json"))["rows"]
        expect(code == 0 and len(frames_rows) == 4 and all(r["status"] == "confirmed" for r in frames_rows),
               "an inventory read from frames only is drawn, not code: every action is still not built", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    tmp, book, built, inv, gaps, find_cmd = fresh_book()
    try:
        add_void_page(book)
        with open(os.path.join(book, "part-1-billing", "invoice", "void.md"), "w") as fh:
            fh.write(edge_void)
        code, out = run(*find_cmd)
        got = cand(gaps)
        expect(got.get("missing-action:invoice.void.r.only-open", {}).get("level") == "edge"
               and got["missing-action:invoice.void.r.only-open"]["status"] == "candidate",
               "with code too, a missing action's edge rule is a row of its own, for a confirm agent", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def rule_block(rid, title, sentence, status, uses):
    """One rule of the sample book, in the shape write-prd reads."""
    return (f"#### {rid} · {title}\n{sentence}\n\n```rule\nid: {rid}\nears: event\nuses: [{uses}]\ncases: []\n"
            f"states: []\nstatus: {status}\ndecision: dec.2026-01-20.reference-is-the-floor\nquestions: []\nexamples: []\n"
            f"proofs: []\nsources:\n  - ref:billing-guide.md \"{title}\"\n```\n\n")


CONTROL_ROWS = (
    '| screen.invoice-list.export | Export | top of the list | no action: a file the browser saves | actor.clerk | '
    'ref:billing-guide.md "Export all invoices" · app:web/InvoiceList.tsx "Export" |\n'
    '| screen.invoice-list.print | Print | top of the list | no action: the browser prints the list | actor.clerk | '
    'ref:billing-guide.md "Print the list" |\n'
    '| screen.invoice-list.new-invoice-5 | New invoice | top of the list | invoice.create | actor.clerk | '
    'ref:billing-guide.md "New invoice" |\n'
    '| screen.invoice-list.ghost | Ghost | top of the list | no action: not built | actor.clerk | '
    'ref:billing-guide.md "Ghost" |\n')
REMOVED_MERGE = VOID_PAGE.replace("id: invoice.void", "id: customer.merge", 1).replace("thing: invoice", "thing: customer") \
    .replace("feature: feat.billing.scope.invoices", "feature: feat.billing.scope.customers") \
    .replace("status: draft", "status: removed").replace("invoice.void.r.only-open", "customer.merge.r.only-open")


def test_no_false_leads():
    """#226: find.py raised leads it had the data to clear."""
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        index = os.path.join(book, "screens", "index.md")
        edit(index, "| screen.invoice-list.new-invoice | New invoice |",
             CONTROL_ROWS + "| screen.invoice-list.new-invoice | New invoice |")
        edit(os.path.join(tmp, "sample-src", "web", "InvoiceList.tsx"), "New invoice</Button>",
             "New invoice</Button><Button onClick={save}>Export</Button><Button onClick={print}>Print</Button>")
        with open(os.path.join(book, "part-1-billing", "customer", "merge.md"), "w") as fh:
            fh.write(REMOVED_MERGE)
        edit_inventory(inv, lambda d: d["actions"].append(
            {"id": "customer.merge", "thing": "customer", "verb": "merge", "started_from": [],
             "source": "app:server/billing.py \"def merge_customers(keep_id, drop_id):\""}))
        _, out = run(*find)
        got = cand(gaps)
        missing = sorted(i for i in got if i.startswith("missing-screen-control:"))
        expect(missing == ["missing-screen-control:screen.invoice-list.ghost"],
               "#226: a control whose code quote follows a reference quote, one whose words are in its screen's file, and "
               f"one the inventory names under another id are not missing; one with no code is (got {missing})", out)
        r = got.get("stale-code:customer.merge") or {}
        expect("is removed" in r.get("target_says", "") and "no page" not in r.get("target_says", ""),
               f"#226: a stale-code row on a removed page says the page is removed (got {r.get('target_says')!r})", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    for prose, want, what in (("A clerk signs in with a token before making an invoice.", False,
                               "a page that says token in prose makes no injection lead"),
                              ("The amount is escaped before the clerk sees it.", True,
                               "a page that settles escaping still makes the lead for its silent sibling")):
        tmp, book, built, inv, gaps, find = fresh_book()
        try:
            edit(os.path.join(book, "part-1-billing", "invoice", "create.md"),
                 "The invoice starts open.", "The invoice starts open. " + prose)
            _, out = run(*find)
            got = "sibling-differs:customer.create.injection" in cand(gaps)
            expect(got == want, f"#226: {what} (got {got})", out)
        finally:
            shutil.rmtree(tmp, ignore_errors=True)

    # the words a control shows clear it whatever their case or spaces, in the inventory and in the code alike
    print_row = ('| screen.invoice-list.print | Print list | top of the list | no action: the browser prints the list | '
                 'actor.clerk | ref:billing-guide.md "Print the list" |\n')
    for code, label, want, what in (
            ("<Button onClick={print}>Print List</Button>", None, False, "code words in another case"),
            ("<Button onClick={print}><Icon />  Print   list </Button>", None, False, "code words with more spaces"),
            ("", "PRINT LIST", False, "an inventory label in another case"),
            ("<Button onClick={print}>Print</Button>", None, True, "other words")):
        tmp, book, built, inv, gaps, find = fresh_book()
        try:
            index = os.path.join(book, "screens", "index.md")
            edit(index, "| screen.invoice-list.new-invoice | New invoice |", print_row + "| screen.invoice-list.new-invoice | New invoice |")
            if code:
                edit(os.path.join(tmp, "sample-src", "web", "InvoiceList.tsx"), "New invoice</Button>", "New invoice</Button>" + code)
            if label:
                edit_inventory(inv, lambda d: d["screen_controls"].append(
                    {"id": "screen.invoice-list.print-2", "label": label, "calls": "", "source": "app:web/InvoiceList.tsx \"New invoice\""}))
            _, out = run(*find)
            got = "missing-screen-control:screen.invoice-list.print" in cand(gaps)
            expect(got == want, f"#226: a control whose words differ from the book's only by {what} is "
                                f"{'missing' if want else 'found'} (got {got})", out)
        finally:
            shutil.rmtree(tmp, ignore_errors=True)


def test_no_silent_skip():
    """#228: an input find.py or seed.py cannot use is named, never skipped with no word."""
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        page = os.path.join(book, "part-1-billing", "invoice", "create.md")
        edit(page, "## 3. Examples", rule_block(
            "invoice.create.r.starts-draft", "A new invoice starts as a draft",
            "**When** an invoice is made, **the system shall** set its status to draft.", "decided", "invoice.f.status")
            + rule_block("invoice.create.r.names-clerk", "An invoice names its clerk",
                         "**When** an invoice is made, **the system shall** keep who made it.", "decided",
                         "invoice.f.customer") + "## 3. Examples")
        rule_rows = lambda rows: {i for i in rows if re.fullmatch(r"rule-differs:[\w-]+\.[\w-]+\.r\.[\w-]+", i)}
        _, out = run(*find)
        with_book = rule_rows(cand(gaps))
        code, out = run("find.py", book, "--inventory", inv)
        got = cand(gaps)
        expect(rule_rows(got) == with_book == {"rule-differs:invoice.create.r.starts-draft",
                                               "rule-differs:invoice.create.r.names-clerk"},
               f"#228: with no as-built book, the target's today rules stand in for it, so the rule rows are the same "
               f"as with an as-built book that lacks the two decided rules, one beside a today rule or not "
               f"(got {sorted(rule_rows(got))}, with the book {sorted(with_book)})", out)
        r = got.get("rule-differs:invoice.create.r.names-clerk") or {}
        expect("no today rule says it" in r.get("code_does", ""),
               f"#228: the row says no today rule says it (got {r.get('code_does')!r})", out)
        expect("today rules stand in for its rules" in out, "#228: the run says what it compared", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    tmp = tempfile.mkdtemp(prefix="scan-gaps-seed-")
    try:
        table = os.path.join(tmp, "part-1-billing.md")
        with open(table, "w") as fh:
            fh.write("# Findings\n\n| id | kind | what |\n|---|---|---|\n"
                     "| F-2026-01-02-111111 | bug | An invoice for a deleted customer can still be paid. |\n"
                     "| F-2026-01-02-222222 | privacy | The send log copies the email. |\n")
        code, out = run("seed.py", tmp)
        expect("0 findings would be seeded" in out and "holds 2 table rows, and they are not seeded" in out,
               f"#228: a findings file written as a table is named, with its row count (got {out.strip()!r})", out)
        tmp2, book, built, inv, gaps, find = fresh_book()
        try:
            _, out = run(*find, "--seed", tmp)
            expect("warning: seed:" in out and "2 table rows" in out, "#228: find.py --seed prints the same warning", out)
        finally:
            shutil.rmtree(tmp2, ignore_errors=True)
        code, out = run("seed.py", os.path.join(FIX, "findings-sample"))
        expect("warning" not in out, f"#228: a findings folder of bullets gives no warning (got {out.strip()!r})", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def test_two_scopes():
    """#227: two scoped runs over one gaps folder. Each scope gets its own folder, so the second never writes
    over the first's candidates, done or review files, and a sample of one scope holds only its rows."""
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        add_void_page(book)
        run(*find)
        full = set(cand(gaps))
        a, b = only(gaps, "customer.create"), only(gaps, "invoice.void")
        run(*find, "--only", "customer.create")
        mine = cand(a)
        done_a = os.path.join(a, "done", "part-1-billing.json")
        os.makedirs(os.path.dirname(done_a))
        with open(done_a, "w") as fh:
            json.dump([dict(r, status="dropped", reason="checked: fine (test)") for r in mine.values()], fh)
        code, out = run(*find, "--only", "invoice.void")
        expect(code == 0 and set(cand(b)) == {"missing-action:invoice.void"} and set(cand(gaps)) == full
               and set(cand(a)) == set(mine) and os.path.isfile(done_a),
               "#227: a second scope writes to its own folder; the full list and the first scope keep their files", out)
        code, out = run(*find, "--only", "invoice.void", "--out", a)
        expect(code != 0 and "holds the scope customer.create" in out and set(cand(a)) == set(mine),
               "#227: a scope is refused in a folder whose other scope has done rows", out)
        code, out = run(*find, "--only", "invoice.void", "--out", gaps)
        expect(code != 0 and "holds the full gap list" in out and set(cand(gaps)) == full,
               "#227: a scope is refused in the full list's folder", out)
        code, out = run(*find, "--only", "customer.create")
        expect(code == 0, "#227: the same scope runs again in its own folder", out)
        rows = {r["id"]: r for r in json.load(open(os.path.join(b, "candidates.json")))["rows"]}
        os.makedirs(os.path.join(b, "done"))
        with open(os.path.join(b, "done", "part-1-billing.json"), "w") as fh:
            json.dump([dict(r, status="confirmed", source='app:server/billing.py "INVOICE_STATUSES"')
                       for r in rows.values()], fh)
        run("join.py", b)
        code, out = run("pick_sample.py", b, "--round", "1")
        picked = {r["id"] for r in json.load(open(os.path.join(b, "review", "sample-round-1.json")))}
        expect(code == 0 and picked == {"missing-action:invoice.void"} and not os.path.isdir(os.path.join(gaps, "review")),
               f"#227: a scope's sample holds only its rows, in its own folder (got {picked})", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def confirm_scope(folder, status="confirmed"):
    """A confirmer of a scoped run checks every row of its folder, then join.py runs on that folder."""
    rows = json.load(open(os.path.join(folder, "candidates.json")))["rows"]
    os.makedirs(os.path.join(folder, "done"), exist_ok=True)
    with open(os.path.join(folder, "done", "part-1-billing.json"), "w") as fh:
        json.dump([dict(r, status=status, source='app:server/billing.py "INVOICE_STATUSES"',
                        reason="" if status == "confirmed" else "checked: fine (test)") for r in rows], fh)
    return run("join.py", folder)


def gap_rows(gaps):
    """What every reader of the gap list reads: <gaps>/gaps.json (check-today, dev-loop, lead-loop)."""
    return {r["id"]: r for r in json.load(open(os.path.join(gaps, "gaps.json")))["rows"]}


def test_scope_reaches_full_list():
    """#227: a scoped run writes to its own folder, but every reader of the gap list reads <gaps>/gaps.json.
    The scope's checked rows must reach it, with no file of another run written over."""
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        add_void_page(book)
        run(*find)
        void, cust = only(gaps, "invoice.void"), only(gaps, "customer.create")
        run(*find, "--only", "invoice.void")
        code, out = confirm_scope(void)
        r = gap_rows(gaps).get("missing-action:invoice.void") or {}
        expect(code == 0 and r.get("status") == "confirmed",
               f"#227: a row a scoped run confirmed is confirmed in <gaps>/gaps.json (got {r.get('status')!r})", out)
        code, out = run("check.py", gaps, "--draft")
        expect(check_line(out, "G14") == 0, "#227: the full list is what join.py builds from its own done/ files", out)
        held = os.path.join(gaps, "done", os.path.basename(void) + ".json")
        rows = json.load(open(held))
        with open(held, "w") as fh:
            json.dump([dict(x, status="dropped", reason="fixed: proof.invoice-void (chg.1)") for x in rows], fh)
        run(*find, "--only", "customer.create")
        code, out = confirm_scope(cust, "dropped")
        code2, out2 = run("join.py", void)
        got = gap_rows(gaps)
        expect(got["missing-action:invoice.void"]["status"] == "dropped"
               and all(got[i]["status"] == "dropped" for i in cand(cust)),
               "#227: a second scope's rows reach the full list too, and a row closed in the full list stays closed "
               "when the first scope is joined again", out + out2)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        add_void_page(book)
        run(*find, "--only", "invoice.void")
        code, out = confirm_scope(only(gaps, "invoice.void"))
        r = gap_rows(gaps).get("missing-action:invoice.void") if os.path.isfile(os.path.join(gaps, "gaps.json")) else None
        expect(code == 0 and (r or {}).get("status") == "confirmed",
               "#227: with no full run yet, a scoped run's confirmed row still reaches <gaps>/gaps.json", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def test_kind_change_keeps_id():
    """#229: a confirmer that changes a row's kind keeps its id, so join.py still matches the row to its
    candidate. check.py allows that on purpose."""
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        add_void_page(book)
        run(*find)
        void = cand(gaps)["missing-action:invoice.void"]
        done = os.path.join(gaps, "done", "part-1-billing.json")
        os.makedirs(os.path.dirname(done))
        rows = [dict(r, status="dropped", reason="checked: fine (test). " + SCREEN_ANSWERS)
                for r in cand(gaps).values() if r["id"] != void["id"]]
        with open(done, "w") as fh:
            json.dump(rows + [dict(void, kind="rule-differs", status="confirmed",
                                   source='app:server/billing.py "INVOICE_STATUSES"')], fh)
        code, out = run("check.py", done)
        expect(code == 0, "#229: a confirmed row whose id names its old kind passes its done-file check", out)
        run("join.py", gaps)
        code, out = run("check.py", gaps)
        joined = {r["id"]: r for r in json.load(open(os.path.join(gaps, "gaps.json")))["rows"]}
        expect(code == 0 and joined["missing-action:invoice.void"]["kind"] == "rule-differs",
               "#229: join.py matches it to its candidate, and the full check passes with no candidate left", out)
        with open(done, "w") as fh:
            json.dump(rows + [dict(void, id="rule-differs:invoice.void", kind="rule-differs", status="confirmed",
                                   source='app:server/billing.py "INVOICE_STATUSES"')], fh)
        run("join.py", gaps)
        code, out = run("check.py", gaps)
        expect(code == 1 and check_line(out, "G7") == 1,
               "#229: a renamed id leaves its candidate open, and G7 blocks it", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


STATUS_CHOICE = ("| invoice.f.status | status | `status` | choice |", "| invoice.f.status | status | `status` | choice: open, paid, void |")
EDITOR_WORDS = "export const STATUS_WORDS = { open: 'Open', paid: 'Paid' }\n"


def test_mapped_twice():
    """#154: a read-only view built its own map from a field's values to the words it shows, beside the editor's,
    so the two drifted. One map that every screen uses cannot drift."""
    rid = "rule-differs:invoice.f.status.mapped-twice"
    for files, want, what in (
            ({"web/Editor.tsx": EDITOR_WORDS, "web/Summary.tsx": "const words = { 'open': 'Not paid', 'paid': 'Paid' }\n"}, True,
             "a summary with its own label map raises one row"),
            ({"web/Editor.tsx": EDITOR_WORDS, "web/Summary.tsx": "function word(s) {\n  switch (s) {\n    case 'open': return 'Due'\n"
              "    case 'paid': return 'Paid'\n  }\n}\n"}, True, "a switch with a case for each value is a map too"),
            ({"web/Editor.tsx": EDITOR_WORDS, "web/Summary.tsx": "import { STATUS_WORDS } from './Editor'\n"}, False,
             "a summary that uses the editor's map raises nothing"),
            ({"web/Editor.tsx": EDITOR_WORDS, "web/Counts.ts": "type Counts = { open: number; paid: number }\n"}, False,
             "a type keyed by the values is not a map"),
            ({"web/Editor.tsx": EDITOR_WORDS, "web/Editor.test.tsx": EDITOR_WORDS}, False, "a test file is not read"),
            # a map of another job is not compared with the words (the review found each one raised a row)
            ({"web/Editor.tsx": EDITOR_WORDS, "web/Badge.tsx": "const COLOURS = { open: 'blue', paid: 'green' }\n"}, False,
             "a colour map is another job"),
            ({"web/Editor.tsx": EDITOR_WORDS, "web/Totals.tsx": "const [counts, setCounts] = useState({ open: 0, paid: 0 })\n"},
             False, "a count that starts at 0 per value is another job"),
            ({"web/Editor.tsx": EDITOR_WORDS, "server/moves.py": "NEXT = {'open': ['paid'], 'paid': []}\n"}, False,
             "a backend map of the next state is another job, in a file that draws no screen"),
            ({"web/Editor.tsx": EDITOR_WORDS, "web/Summary.tsx": "const STATUS_WORDS = { open: 'Open', paid: 'Paid' }\n"}, False,
             "two maps that give the same words raise nothing"),
            ({"web/Editor.tsx": EDITOR_WORDS, "web/Summary.tsx": "const words = { open: 'open', paid: 'paid' }\n"}, False,
             "a map to the stored words in small letters shows no words of its own"),
            ({"web/Editor.tsx": "export const STATUS_WORDS = { open: 'Open', paid: 'Paid', void: 'Void' }\n",
              "web/Summary.tsx": "const words = { open: 'Open', paid: 'Paid' }\n"}, True,
             "a view that lacks a value shows its raw key, so the words differ")):
        tmp, book, built, inv, gaps, find = fresh_book()
        try:
            edit(os.path.join(book, "part-1-billing", "invoice", "00-about.md"), *STATUS_CHOICE)
            for rel, text in files.items():
                plant(tmp, rel, text)
            _, out = run(*find)
            rows = cand(gaps)
            got = [i for i in rows if i.endswith(".mapped-twice")]
            expect(got == ([rid] if want else []), f"#154: {what} (got {got})", out)
            if want and rid in rows:
                expect("web/Summary.tsx" in rows[rid]["code_does"] and "web/Editor.tsx" in rows[rid]["code_does"],
                       f"#154: the row names both maps (got {rows[rid]['code_does']})")
        finally:
            shutil.rmtree(tmp, ignore_errors=True)


HIDDEN_FIELD = ('| invoice.f.hidden | hidden | `hidden` | yes or no | no | no | n/a: not an id | a hidden invoice is left '
                'out of pickers | app:server/billing.py "status" |\n')
FULL_READ = ("export const INVOICE_FIELDS = ['customer_id', 'amount', 'status', 'hidden']\n"
             "export const listInvoices = () => fetchInvoices({ fields: INVOICE_FIELDS })\n"
             "export const show = (invoice) => !invoice.hidden\n")


def test_near_copy_reads():
    """#108: a list's items gained a field and screens act on it, but one read feeding a picker is a joined copy
    of the list that never names the new field. The scan must raise one row for that read."""
    rid = "reader-misses-shape:invoice.f.hidden.near-copy@app:web/InvoicePicker.tsx"
    for picker, want, what in (
            ("const rows = fetchInvoices({ fields: ['customer_id', 'amount', 'status'] })\n", True,
             "a read that lacks the new field its near copy names raises one row"),
            ("const rows = fetchInvoices({ fields: ['customer_id', 'amount', 'status', 'hidden'] })\n", False,
             "a read that names the field raises nothing"),
            ("const rows = db.query(`select customer_id, amount, status from invoices`)\n", True,
             "a SQL select that lacks the field raises the row too"),
            ("const rows = fetchInvoices({ fields: ['customer_id', 'amount'] })\n", False,
             "a short read of 2 fields is not a copy of the list"),
            # a list no read gets says nothing about what a screen is fed (the review found each one raised a row)
            ("const REQUIRED = ['customer_id', 'amount', 'status']\n", False, "a list of required fields is not a read"),
            ("const SORTABLE = ['customer_id', 'amount', 'status']\nconst rows = fetchInvoices({ sort: 'amount' })\n",
             False, "a list of sortable columns is not a read"),
            ("const tip = 'Sort by amount, status or customer_id'\n", False, "a help text is not a read"),
            ("const rows = fetchInvoices({ fields: ['customer_id', 'amount', 'status', 'hidden'] })\n"
             "const REQUIRED = ['customer_id', 'amount', 'status']\n", False,
             "a required list beside a full read in one file is not a read"),
            ("const SHOWN = ['customer_id', 'amount', 'status']\nconst rows = fetchInvoices({ fields: SHOWN })\n", True,
             "a list whose name a read gets is a read")):
        tmp, book, built, inv, gaps, find = fresh_book()
        try:
            edit(os.path.join(book, "part-1-billing", "invoice", "00-about.md"), "| invoice.f.status |",
                 HIDDEN_FIELD + "| invoice.f.status |")
            plant(tmp, "web/invoiceApi.ts", FULL_READ)
            plant(tmp, "web/InvoicePicker.tsx", "// picks an invoice\n" + picker)
            _, out = run(*find)
            got = [i for i in cand(gaps) if ".near-copy@" in i]
            expect(got == ([rid] if want else []), f"#108: {what} (got {got})", out)
        finally:
            shutil.rmtree(tmp, ignore_errors=True)


def test_list_matches_join():
    """A gap list built by join.py was edited by hand: a row closed in gaps.json, not in done/.
    The next join quietly opens it again. G14 runs the join into a temp folder and blocks the
    difference, naming the row; a list equal to the join's output passes, and a close made in
    done/ and joined passes."""
    tmp, book, built, inv, gaps, find_cmd = fresh_book()
    try:
        add_void_page(book)
        code, out = run(*find_cmd)
        gaps_json = os.path.join(gaps, "gaps.json")
        with open(gaps_json) as fh:
            joined = json.load(fh)
        void = "missing-action:invoice.void"
        expect(any(r["id"] == void for r in joined["rows"]), "the sample gap list has the row to close", out)
        code, out = run("check.py", gaps, "--draft")
        expect(code == 0 and check_line(out, "G14") == 0, "G14 passes a gap list equal to join.py's output", out)

        closed = "fixed: closed by hand (2026-01-02)"
        with open(gaps_json, "w") as fh:
            json.dump(dict(joined, rows=[dict(r, status="dropped", reason=closed) if r["id"] == void else r
                                         for r in joined["rows"]]), fh, indent=1)
        code, out = run("check.py", gaps, "--draft")
        expect(code == 1 and check_line(out, "G14") == 1 and f"{void}: status 'dropped' in gaps.json" in out,
               "planted: a row closed by hand in gaps.json is blocked by G14, which names the row", out)

        with open(gaps_json, "w") as fh:
            json.dump(dict(joined, rows=[dict(r, status="closed") if r["id"] == void else r
                                         for r in joined["rows"]]), fh, indent=1)
        code, out = run("check.py", gaps, "--draft")
        expect(code == 1 and check_line(out, "G8") == 1 and check_line(out, "G14") == 1,
               "planted: a made-up status written by hand is blocked by G8 and G14", out)

        with open(gaps_json, "w") as fh:
            json.dump(dict(joined, rows=joined["rows"] + [dict(joined["rows"][0], id="missing-action:by-hand")]),
                      fh, indent=1)
        code, out = run("check.py", gaps, "--draft")
        expect(code == 1 and "missing-action:by-hand: in gaps.json, but join.py does not make it" in out,
               "planted: a row added by hand to gaps.json is blocked by G14", out)

        with open(os.path.join(gaps, "gaps.md"), "a") as fh:
            fh.write("\nclosed by hand\n")
        code, out = run("check.py", gaps, "--draft")
        expect(code == 1 and "gaps.md: differs from join.py's output" in out,
               "planted: gaps.md edited by hand is blocked by G14", out)

        row = next(r for r in joined["rows"] if r["id"] == void)
        os.makedirs(os.path.join(gaps, "done"), exist_ok=True)
        with open(os.path.join(gaps, "done", "part-1-billing.json"), "w") as fh:
            json.dump([dict(row, status="dropped", reason=closed, found_by="a person")], fh, indent=1)
        code, out = run("check.py", gaps, "--draft")
        expect(code == 1 and check_line(out, "G14") >= 1,
               "planted: a close written in done/ but not joined yet is blocked by G14", out)
        run("join.py", gaps)
        code, out = run("check.py", gaps, "--draft")
        expect(code == 0 and check_line(out, "G14") == 0 and void in ids(gaps, "dropped"),
               "a close made in done/ and joined by join.py passes G14", out)

        code, out = run("check.py", os.path.join(gaps, "done", "part-1-billing.json"), "--draft")
        expect(check_line(out, "G14") == 0, "G14 is not run on one done/<part>.json alone", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


DUE = "rule-differs:invoice.create.r.due-in-30"


def decide_due_in_14(book):
    """The target book decides invoices are due in 14 days; the as-built book and the code still say 30."""
    page = os.path.join(book, "part-1-billing", "invoice", "create.md")
    edit(page, "**the system shall** set it due 30 days later.", "**the system shall** set it due 14 days later.")
    edit(page, "status: today\ndecision: none", "status: decided\ndecision: dec.2026-01-20.reference-is-the-floor")
    return page


def write_done(gaps, rows):
    path = os.path.join(gaps, "done", "part-1-billing.json")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w") as fh:
        json.dump(rows, fh, indent=1)
    return path


def test_target_quotes_the_book():
    """Issue #303: a confirmer wrote target_says from memory, and a review refuted most of its rows. A row being
    written must quote its rule's own text (G15), not just any words of the page, or keep find.py's own words for
    it. A number counts in digits or spelled out, with or without a comma. A correct row is never blocked. A row whose target
    is silent on the case cannot quote it: it is a book question. On the whole list, R4 lists old rows and blocks
    nothing, so a copy adds no blocking item to an app's list."""
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        page = decide_due_in_14(book)
        edit(page, "set it due 14 days later.", "set it due 14 days later. An invoice holds at most fifty lines, "
                                                "and at most 1,000 rows are read at once.")
        run(*find)
        r = dict(cand(gaps)[DUE], status="confirmed", source='app:server/billing.py "due_days = 30"', found_by="test-agent",
                 code_does="the code sets every invoice due in 30 days")
        for says, want, what in ((r["target_says"], 0, "find.py's own words"),
                                 ("Make it due 14 days later, the system shall set it due 14 days later.", 0,
                                  "5 words in a row from the live page"),
                                 ("Invoices are due two weeks after they are made.", 1, "words written from memory"),
                                 ("When an invoice is made, the system shall set it due 21 days later.", 1, "a number the page does not hold"),
                                 ("An invoice holds at most 50 lines.", 0, "a number the rule spells out (fifty)"),
                                 ("At most 1000 rows are read at once.", 0, "a number the rule writes as 1,000"),
                                 ("Ana makes an invoice, and it is due on 31 March.", 1, "words of an example on the page, "
                                                                                       "not of the rule"),
                                 ("The system shall set it due 14 days later, and 31 days at most.", 1,
                                  "a number of the page that the rule does not hold")):
            path = write_done(gaps, [dict(r, target_says=says)])
            code, out = run("check.py", path)
            expect(check_line(out, "G15") == want and (code == 1) == bool(want),
                   f"#303: G15 on a done file, target_says in {what}: {want}", out)
        write_done(gaps, [dict(r, target_says="Invoices are due two weeks after they are made.")])
        run("join.py", gaps)
        code, out = run("check.py", gaps, "--draft")
        expect(check_line(out, "R4") == 1 and check_line(out, "G15") == 0 and "G15 report" in out,
               "#303: on the whole list an old row is listed by R4 and blocks nothing", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def test_renamed_ids():
    """Issue #266: a gap row cited a book id the book had since renamed. The rename record (old_ids) was never read,
    so: a close made on the old id was lost while the live candidate opened again, the as-built book's copy under
    the old id was never compared, a finding on the old id was seeded twice, and a comment citing the old id said
    nothing. Each one now reads the id through old_ids first."""
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        page = decide_due_in_14(book)
        run(*find)
        closed = "fixed: the code sets 14 days (2026-11-01)"
        write_done(gaps, [dict(cand(gaps)[DUE], status="dropped", reason=closed, found_by="a person")])
        run("join.py", gaps)
        live = "invoice.create.r.due-in-14"
        edit(page, "invoice.create.r.due-in-30", live)
        edit(page, "old_ids: []", f"old_ids: [invoice.create.r.due-in-30 -> {live}]")
        edit(os.path.join(book, "slices.md"), "invoice.create.r.due-in-30", live)
        plant(tmp, "web/Due.ts", "// follows invoice.create.r.due-in-30\nexport const DUE_DAYS = 30\n")
        findings = os.path.join(tmp, "bugs-found.md")
        with open(findings, "w") as fh:
            fh.write("# Findings\n\n- **bug** invoice.create.r.due-in-30 still sets 30 days. (billing-writer)\n")
        code, out = run(*find, "--seed", findings)
        got = cand(gaps)
        new = got.get(f"rule-differs:{live}") or {}
        expect(new.get("code_does", "").startswith("as-built [today]"),
               f"#266: the as-built rule under its old id is compared with the renamed rule (got {new.get('code_does')!r})", out)
        with open(os.path.join(gaps, "gaps.json")) as fh:
            rows = {r["id"]: r for r in json.load(fh)["rows"]}
        expect(rows.get(f"rule-differs:{live}", {}).get("status") == "dropped" and DUE not in rows
               and rows[f"rule-differs:{live}"]["reason"] == closed and rows[f"rule-differs:{live}"]["book_id"] == live,
               f"#266: a close made on the old id closes the live row (got {sorted(i for i in rows if 'due' in i)})", out)
        expect(not [i for i in got if i.startswith("seed:")],
               f"#266: a finding on the old id is not seeded again (got {[i for i in got if i.startswith('seed:')]})", out)
        cited = got.get("rule-differs:invoice.create.r.due-in-30.cited@app:web/Due.ts") or {}
        expect(f"renamed it {live}" in cited.get("target_says", "") and cited.get("book_id") == live,
               f"#266: a comment that cites the old id says the live one (got {cited.get('target_says')!r})", out)
        code, out = run("check.py", gaps, "--draft")
        expect(check_line(out, "G1") == 0 and check_line(out, "G14") == 0, "#266: the moved row passes G1 and G14", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def test_rename_ids_keeps_close():
    """Issue #266: write-prd's rename_ids.py moves `book_id` in done/ to the live id but keeps the row id. join.py
    read the old id from `book_id` alone, so after a real rename the close was lost: the live row was a candidate
    again. The old id is now read from the row id too."""
    tmp, book, built, inv, gaps, find = fresh_book()
    live = "invoice.create.r.due-in-14"
    try:
        decide_due_in_14(book)
        run(*find)
        closed = "fixed: the code sets 14 days (2026-11-01)"
        write_done(gaps, [dict(cand(gaps)[DUE], status="dropped", reason=closed, found_by="a person")])
        run("join.py", gaps)
        code, out = run(os.path.join(HERE, "..", "..", "write-prd", "book", "scripts", "rename_ids.py"), book,
                        "--map", f"invoice.create.r.due-in-30={live}")
        expect(code == 0, "#266: rename_ids.py renames the rule", out)
        code, out = run(*find)
        with open(os.path.join(gaps, "gaps.json")) as fh:
            rows = {r["id"]: r for r in json.load(fh)["rows"]}
        got = rows.get(f"rule-differs:{live}") or {}
        expect(got.get("status") == "dropped" and got.get("reason") == closed and DUE not in rows,
               f"#266: a close made before rename_ids.py closes the live row (got "
               f"{[(i, r['status']) for i, r in rows.items() if 'due-in' in i]})", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def test_rename_clash():
    """Issue #266: two done rows that move onto one live row were merged with no word, the later one winning: a
    dropped `a` and a confirmed `b` both renamed to `c`, or an old-id row after its newer live-id row in one file.
    join.py now names the clash, and the first row stays as it was written."""
    def row(rid, status, why):
        return {"id": f"rule-differs:{rid}", "kind": "rule-differs", "book_id": rid, "part": "part-1",
                "target_says": "t", "code_does": why, "source": 'app:x "y"', "severity": "normal", "slice": "",
                "feature": "f", "level": "", "status": status, "reason": why if status == "dropped" else "",
                "found_by": "a person", "hint": ""}
    for what, renamed, done in (
            ("two old ids renamed to one live id", {"task.r.a": "task.r.c", "task.r.b": "task.r.c"},
             [row("task.r.a", "dropped", "fixed: a works"), row("task.r.b", "confirmed", "b is wrong")]),
            ("an old-id row after its live-id row", {"task.r.a": "task.r.c"},
             [row("task.r.c", "confirmed", "still wrong today"), row("task.r.a", "dropped", "fixed: last month")])):
        tmp = tempfile.mkdtemp()
        try:
            os.makedirs(os.path.join(tmp, "done"))
            with open(os.path.join(tmp, "candidates.json"), "w") as fh:
                json.dump({"book": "b", "renamed": renamed, "rows": [row("task.r.c", "candidate", "")]}, fh)
            with open(os.path.join(tmp, "done", "part-1.json"), "w") as fh:
                json.dump(done, fh)
            code, out = run("join.py", tmp)
            with open(os.path.join(tmp, "gaps.json")) as fh:
                rows = json.load(fh)["rows"]
            expect(code == 1 and "both move onto it after a rename" in out
                   and [(r["id"], r["status"]) for r in rows] == [("rule-differs:task.r.c", done[0]["status"])],
                   f"#266: {what} is a clash, not a silent merge (got {[(r['id'], r['status']) for r in rows]})", out)
        finally:
            shutil.rmtree(tmp, ignore_errors=True)


def test_cited_ids():
    """Issue #317: a code comment cited a rule id the book did not have. Only a rule id of a thing the book has,
    in a comment or a string, counts. An expression with the same shape is code (a drawing app's `color.r.value`),
    and a rule id of a thing this book does not hold (a game's `player.r.max-hp`) is another book's."""
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        plant(tmp, "server/lines.py", "# invoice.r.max-lines: at most 50 lines\n"
                                      "# invoice.create.r.due-in-30 sets the due date\n"
                                      "total = invoice.r.total\n"
                                      "# player.r.max-hp is a game rule\n"
                                      "ERR = 'invoice.r.no-zero-amount'\n")
        run(*find)
        got = sorted(i for i in cand(gaps) if ".cited@" in i)
        expect(got == ["rule-differs:invoice.r.max-lines.cited@app:server/lines.py",
                       "rule-differs:invoice.r.no-zero-amount.cited@app:server/lines.py"],
               f"#317: a rule id cited in a comment or a string that the book lacks is a lead; one the book has, an "
               f"expression, or another book's thing is not (got {got})")
        r = cand(gaps)[got[0]]
        expect(r["book_id"] == "invoice" and "the book has no invoice.r.max-lines" in r["target_says"],
               f"#317: the row is placed on the cited id's thing (got {r['book_id']!r})")
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def test_no_word_guesses():
    """Two checks of this PR's first draft read words, not code, so they gave false leads in apps of every kind, and
    they are gone (#317, #318). A cap test gave a row for a trim that logs, a game's spawn limit and a codec's frame
    check, and a rule's unrelated number cleared it. A read after a timeout gave a row for a toast's text, an editor
    that says the save may still land, and a game's element by id."""
    files = {
        "web/Trim.ts": "export function keep(rows) {\n  if (rows.length > 200) {\n    console.error('trimming history')\n"
                       "    rows = rows.slice(-200)\n  }\n  return rows\n}\n",
        "game/spawn.ts": "const MAX_ENEMIES = 40\nexport function canSpawn(enemies) {\n"
                         "  if (enemies.length >= MAX_ENEMIES) return false\n  return true\n}\n",
        "video/codec.ts": "const MAX_FRAME = 65536\nexport function readFrame(buf) {\n"
                          "  if (buf.length > MAX_FRAME) throw new Error('bad frame')\n  return decode(buf)\n}\n",
        "web/Send.tsx": "export function Composer({ channel }) {\n  async function send(text) {\n    try {\n"
                        "      await api.sendMessage(channel.id, text)\n    } catch (e) {\n      if (e instanceof TimeoutError) {\n"
                        "        showToast(i18n.get('send.timeout'))\n      }\n    }\n  }\n}\n",
        "web/Save.tsx": "export function Editor({ id }) {\n  async function save(form) {\n    const res = await api.saveRecord(id, form)\n"
                        "    if (res.status === 504) {\n      setError('The server is slow. Your change may still save.')\n"
                        "      return\n    }\n    const rows = await api.listRecords()\n    setRows(rows)\n  }\n}\n",
        "game/score.ts": "export async function submitScore(score) {\n  try {\n    await api.postScore(score)\n  } catch (e) {\n"
                         "    if (e.code === 'ETIMEDOUT') document.getElementById('banner').textContent = 'Saved offline'\n  }\n}\n",
    }
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        for rel, text in files.items():
            plant(tmp, rel, text)
        run(*find)
        got = sorted(i for i in cand(gaps) if i.startswith(("rule-differs:cap-", "seed:hazard-lost-answer-once@")))
        expect(not got, f"#317, #318: a word guess about a cap or a lost answer gives no row (got {got})")
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def test_shared_gates():
    """Issue #319: one endpoint served create and import, and its gate asked the import right for both. Two book
    actions the code runs through one endpoint, whose who_may differ, each get a row. The same rights give none."""
    for rights, want in (("[actor.manager]", {"access:invoice.create.gate-per-action", "access:invoice.import.gate-per-action"}),
                         ("[actor.clerk]", set())):
        tmp, book, built, inv, gaps, find = fresh_book()
        try:
            page = VOID_PAGE.replace("invoice.void", "invoice.import").replace("ours: no-code-yet\n", "") \
                .replace("who_may: [actor.clerk]", f"who_may: {rights}").replace("Void an invoice", "Import invoices")
            with open(os.path.join(book, "part-1-billing", "invoice", "import.md"), "w") as fh:
                fh.write(page)
            edit(os.path.join(book, "part-1-billing", "invoice", "00-about.md"),
                 "| create | invoice.create |", "| domain | invoice.import | ref:billing-guide.md \"import\" |\n| create | invoice.create |")
            edit_inventory(inv, lambda d: d["actions"].append(
                dict(next(a for a in d["actions"] if a["id"] == "invoice.create"), id="invoice.import", verb="domain")))
            run(*find)
            got = {i for i in cand(gaps) if i.endswith(".gate-per-action")}
            expect(got == want, f"#319: one endpoint for two actions with rights {rights} and [actor.clerk] (got {sorted(got)})")
        finally:
            shutil.rmtree(tmp, ignore_errors=True)


def test_loading_from_empty():
    """Issue #321: a picker said 'loading' from an empty list, so an empty answer loaded for ever. A loading mark
    worked out from emptiness is a lead, also when the request's flag is joined to it by "or". Loading from the
    request's own flag (alone, or joined by "and" to the empty test), a game's `loadingDone` queue, and an empty
    state drawn for an empty list are not."""
    found, out = scan_with({"web/TagPicker.tsx": "export function TagPicker({ tags }) {\n  const loading = tags.length === 0\n"
                                                 "  return loading ? <Spinner /> : <List items={tags} />\n}\n",
                            "web/ValuePicker.tsx": "export function ValuePicker({ values }) {\n"
                                                   "  return !values.length ? <Spinner /> : <List items={values} />\n}\n",
                            "web/Members.tsx": "export function Members({ isLoading, rows }) {\n"
                                               "  return isLoading || !rows.length ? <Spinner /> : <List rows={rows} />\n}\n"},
                           "loading-from-empty")
    expect(set(found) == {"app:web/TagPicker.tsx", "app:web/ValuePicker.tsx", "app:web/Members.tsx"},
           f"#321: loading worked out from an empty list is a lead (got {sorted(found)})", out)
    fine = {"web/TagPicker.tsx": "export function TagPicker() {\n  const { data, isLoading } = useTags()\n"
                                 "  return isLoading ? <Spinner /> : data.length === 0 ? <p>No tags</p> : <List items={data} />\n}\n",
            "web/Assets.ts": "export function ready(queue) {\n  const loadingDone = queue.length === 0\n  return loadingDone\n}\n",
            "web/Chat.tsx": "export function Chat({ messages }) {\n  return <div>{messages.length === 0 && <EmptyState />}</div>\n}\n",
            # loading from the request's own flag, joined by "and" to the empty test: it ends when the request ends
            "web/List.tsx": "export function List() {\n  const { data = [], isFetching } = useRows()\n"
                            "  const loading = isFetching && data.length === 0\n  return loading ? <Spinner /> : <Rows rows={data} />\n}\n",
            "web/Feed.tsx": "export function Feed() {\n  const { data = [], isPending } = useVideos()\n"
                            "  const showSkeleton = isPending && !data.length\n  return showSkeleton ? <Skeleton /> : <Grid items={data} />\n}\n",
            "web/Inbox.tsx": "export function Inbox({ isLoading, rows }) {\n"
                             "  return isLoading && !rows.length ? <Spinner /> : <List rows={rows} />\n}\n"}
    found, out = scan_with(fine, "loading-from-empty")
    expect(not found, f"#321: loading from the request's flag, a game queue and an empty state give no row (got {sorted(found)})", out)


PALETTE = """export function FieldPalette({ value, onTerm }) {
  const [term, setTerm] = useState('')
  useEffect(() => {
    onTerm({ ...value, term })
  }, [term, value, onTerm])
  return <input value={term} onChange={e => setTerm(e.target.value)} />
}
"""


def test_effect_calls_prop():
    """Issue #326: a search box's effect called the parent's inline callback and listed it in what it watches, so
    every draw of the parent ran the effect again, and fast typing lost characters. An effect that calls a
    function its part was given, and watches it, in a file with a typed box, is a lead. A callback kept in a ref,
    a function of the part's own, and a game screen with no typed box are not."""
    notes = ("export function NoteTitle(props) {\n  useEffect(() => { props.onChange(props.title) }, "
             "[props.title, props.onChange])\n  return <textarea value={props.title} />\n}\n")
    found, out = scan_with({"web/FieldPalette.tsx": PALETTE, "web/NoteTitle.tsx": notes}, "effect-calls-prop")
    expect(set(found) == {"app:web/FieldPalette.tsx", "app:web/NoteTitle.tsx"}
           and "same one on every draw" in found.get("app:web/FieldPalette.tsx", {}).get("target_says", ""),
           f"#326: an effect that calls and watches a callback it was given, beside a typed box, is a lead "
           f"(got {sorted(found)})", out)
    fine = {
        # the callback is kept in a ref, so the effect watches only the typed term
        "web/FieldPalette.tsx": PALETTE.replace("  useEffect(() => {\n    onTerm({ ...value, term })\n  }, [term, value, onTerm])",
                                                "  const onTermRef = useRef(onTerm)\n"
                                                "  useEffect(() => { onTermRef.current = onTerm })\n"
                                                "  useEffect(() => {\n    onTermRef.current({ ...value, term })\n"
                                                "  }, [term, value])"),
        # a chat app's own function, made with useCallback in this part, is the same one on every draw
        "web/Composer.tsx": "export function Composer() {\n  const [text, setText] = useState('')\n"
                            "  const save = useCallback(() => drafts.save(text), [text])\n  useEffect(() => { save() }, [save])\n"
                            "  return <textarea value={text} onChange={e => setText(e.target.value)} />\n}\n",
        # a game's score screen has no box a person types in
        "web/Score.tsx": "export function Score({ score, onScore }) {\n  useEffect(() => { onScore(score) }, [score, onScore])\n"
                         "  return <canvas />\n}\n",
        # a game hands its callback to a key listener: the listener runs on a key, not when the effect runs
        "web/Board.tsx": "export function Board({ onMove }) {\n  const [name, setName] = useState('')\n  useEffect(() => {\n"
                         "    const key = (e) => { if (e.key === 'ArrowUp') onMove('up') }\n    addEventListener('keydown', key)\n"
                         "    return () => removeEventListener('keydown', key)\n  }, [onMove])\n"
                         "  return <input value={name} onChange={e => setName(e.target.value)} />\n}\n",
        # a video app's callback in a listener with no braces, and a menu's in a function the effect names
        "web/Player.tsx": "export function Player({ onProgress }) {\n  const [q, setQ] = useState('')\n  useEffect(() => {\n"
                          "    const v = ref.current\n    const tick = () => onProgress(v.currentTime)\n"
                          "    v.addEventListener('timeupdate', tick)\n  }, [onProgress])\n"
                          "  return <input value={q} onChange={e => setQ(e.target.value)} />\n}\n",
        "web/Menu.tsx": "export function Menu({ onClose }) {\n  const [q, setQ] = useState('')\n  useEffect(() => {\n"
                        "    function out(e) { if (!el.contains(e.target)) onClose() }\n    addEventListener('mousedown', out, true)\n"
                        "    const t = setTimeout(() => onClose(), 9000)\n  }, [onClose])\n"
                        "  return <input value={q} onChange={e => setQ(e.target.value)} />\n}\n",
        # a chat thread that only looks for a box in a string draws none itself
        "web/Thread.tsx": "export function Thread({ onChat }) {\n  useEffect(() => { onChat(id) }, [id, onChat])\n"
                          "  const ready = host.querySelector('textarea, [contenteditable=\"true\"]')\n  return <div />\n}\n"}
    found, out = scan_with(fine, "effect-calls-prop")
    expect(not found, f"#326: a callback in a ref, a function of the part's own, and a screen with no typed box give "
                      f"no row (got {sorted(found)})", out)


def test_reads_in_a_row():
    """Issue #267: a screen waited for one read before it asked the next, and the next did not need the answer. Two
    awaited reads in a row, where the second call does not name what the first gave, are a lead. A chat app that
    reads a channel's messages by the channel it just read, and reads asked at once, are not."""
    files = {"web/Profile.ts": "export async function open(id) {\n  const user = await api.getUser(id)\n"
                               "  const prefs = await api.getPrefs(id)\n  return { user, prefs }\n}\n",
             "server/report.py": "async def report(team_id):\n    tasks = await db.read_tasks(team_id)\n"
                                 "    people = await db.read_people(team_id)\n    return tasks, people\n"}
    found, out = scan_with(files, "reads-in-a-row")
    expect(set(found) == {"app:web/Profile.ts", "app:server/report.py"},
           f"#267: two reads in a row that do not depend on each other are a lead (got {sorted(found)})", out)
    fine = {"web/Channel.ts": "export async function open(id) {\n  const channel = await getChannel(id)\n"
                              "  const messages = await listMessages(channel.id)\n  return { channel, messages }\n}\n",
            "web/Profile.ts": "export async function open(id) {\n"
                              "  const [user, prefs] = await Promise.all([api.getUser(id), api.getPrefs(id)])\n}\n",
            "web/Budget.ts": "export async function plan() {\n  const a = await budget(1)\n  const b = await budget(2)\n}\n"}
    found, out = scan_with(fine, "reads-in-a-row")
    expect(not found, f"#267: a read that needs the first answer, reads asked at once, and calls that are not reads "
                      f"give no row (got {sorted(found)})", out)


def test_gate_made_elsewhere():
    """Issue #247: a settings panel returned "not available yet" unless SHOW_CONTROLS_WITHOUT_BACKEND, a name made in
    another file from MOCK_CALLABLES, which only a dev build turns on. No real build set it, and the branch's own name
    had no mock word, so mock-gate never read it. A name made from a gate, in the file that makes it or a file that
    imports it, is a gate too, and so is a dev build's own mark in a screen file."""
    flags = ("export const MOCK_CALLABLES = import.meta.env.DEV && import.meta.env.VITE_MOCK_CALLABLES === '1'\n"
             "export const SHOW_CONTROLS_WITHOUT_BACKEND = MOCK_CALLABLES\n"
             "export const useNode = MOCK_CALLABLES ? useMockNode : useLiveNode\n")
    files = {"web/flags.ts": flags,
             "web/Settings.tsx": "import { SHOW_CONTROLS_WITHOUT_BACKEND } from './flags'\n"
                                 "export function Settings() {\n  if (!SHOW_CONTROLS_WITHOUT_BACKEND) return <NotYet/>\n"
                                 "  return <Panel/>\n}\n",
             "game/Hud.tsx": "export function Hud() {\n  return <div>{import.meta.env.DEV && <Fps/>}</div>\n}\n",
             # a chat app's own `show`, with the same name as a gate made in another file it does not import
             "chat/Composer.tsx": "export function Composer({ open, draft }) {\n  const show = open && draft\n"
                                  "  return show ? <Send/> : null\n}\n",
             "chat/typing.ts": "export const show = isMocked && typing\n",
             # a value a flag picks is no flag: a video app's player uses it with no branch on it
             "video/Player.tsx": "import { useNode } from '../web/flags'\nexport function Player() {\n"
                                 "  const node = useNode()\n  return node.ready ? <Video/> : <Spinner/>\n}\n"}
    found, out = scan_with(files, "mock-gate")
    want = {"app:web/flags.ts", "app:web/Settings.tsx", "app:game/Hud.tsx", "app:chat/typing.ts"}
    expect(set(found) == want, f"#247: a branch on a flag made from a mock or dev flag in another file, and on a dev "
                               f"build's own mark, is a lead; a same-named value and a value a flag picks are not "
                               f"(got {sorted(found)}, want {sorted(want)})", out)


def test_settings_read_when_run():
    """Issue #293: a save kept a step setting that no runner read, so the step saved and did nothing. The book now
    names the rule that reads each setting when the step runs (write-prd K100, read-when-run). The book names no
    stored key, so find.py asks the confirmer to compare the save's keys with the runner's reads, once per built
    action that edits a kind list. An n/a answer (a video app's playlist keeps only the order) or an open question
    gives no row."""
    rid = "rule-differs:invoice.create.read-when-run"
    for what, answer, want in (
            ("an action that edits a kind list, with a runner named, is asked if the runner reads each setting",
             "invoice.create.r.due-in-30", True),
            ("an answer that says no setting is read gives no row",
             "n/a: the list holds only the order, and the player reads the order", False),
            ("an answer that names an open question gives no row", "q.reminder-days", False)):
        tmp, book, built, inv, gaps, find = fresh_book()
        try:
            page = os.path.join(book, "part-1-billing", "invoice", "create.md")
            edit(page, "edits_kinds: []", "edits_kinds: [kind.invoice-step]")
            edit(page, "| invoice.create.k.time | time |",
                 f"| invoice.create.k.read-when-run | read-when-run | {answer} |\n| invoice.create.k.time | time |")
            _, out = run(*find)
            rows = cand(gaps)
            expect((rid in rows) == want, f"#293: {what} (got {sorted(i for i in rows if 'read-when-run' in i)})", out)
            if want and rid in rows:
                expect("invoice.create.r.due-in-30" in rows[rid]["target_says"]
                       and "same stored key" in rows[rid]["target_says"] and rows[rid]["part"] != "unplaced",
                       f"#293: the row names the runner's rule and asks the question (got {rows[rid]})")
        finally:
            shutil.rmtree(tmp, ignore_errors=True)
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        run(*find)
        expect(not any(i.endswith(".read-when-run") for i in cand(gaps)),
               "#293: a book whose actions edit no kind list gets no read-when-run row")
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


UPDATE_PAGE = VOID_PAGE.replace("id: invoice.void", "id: invoice.update", 1).replace("verb: domain", "verb: update") \
    .replace("title: Void an invoice", "title: Change an invoice").replace("ours: no-code-yet\n", "") \
    .replace("writes_fields: [invoice.f.status]", "writes_fields: [invoice.f.amount]") \
    .replace("started_from: [screen.invoice-list.void]", "started_from: [screen.invoice-list.new-invoice]")
INVOICE_PAGE = "export function InvoicePage({ invoice }) {\n  return <p>{invoice.customer_id}</p>\n}\n"


def test_set_only_at_create():
    """Issue #325: a field a screen showed was stored only when the record was made, and no later action could
    change it. A field that only a create writes, that a screen file reads, on a thing whose update writes other
    fields, is a lead. A rule outside the create that uses the field (it is fixed after create), another action
    that writes it (a game's level up), and a thing with no update action give no row. A field the platform sets,
    a bare name of the same word, the key on another object, and a line in a block comment do not count."""
    rid = "rule-differs:invoice.f.customer.set-only-at-create"
    fixed = ALWAYS_RULE.replace("invoice.r.always-numbered", "invoice.r.customer-fixed") \
        .replace("Every invoice has a number", "An invoice keeps its customer") \
        .replace("give every invoice a unique number when it is made", "keep an invoice's customer once it is made") \
        .replace("uses: []", "uses: [invoice.f.customer]")
    about = os.path.join("part-1-billing", "invoice", "00-about.md")
    platform = (about, "| who pays |", "| who pays. The platform stamps it |")
    for what, update, change, page, want in (
            ("a shown field that only the create writes, while the update writes other fields, is a lead", True, None,
             INVOICE_PAGE, True),
            ("a key taken out of the record shows it too", True, None,
             "export function InvoicePage({ invoice }) {\n  const { customer_id } = invoice\n  return <p>{customer_id}</p>\n}\n", True),
            ("a rule of the thing that uses the field says it is fixed after create", True,
             (about, "## 9. Always-true rules\nNone: every rule belongs to an action.", fixed), INVOICE_PAGE, False),
            ("an action that is not a create writes the field too", True,
             (os.path.join("part-1-billing", "invoice", "update.md"), "writes_fields: [invoice.f.amount]",
              "writes_fields: [invoice.f.amount, invoice.f.customer]"), INVOICE_PAGE, False),
            ("a thing with no update action gets no row", False, None, INVOICE_PAGE, False),
            ("a field the platform sets (its meaning says so) gets no row", True, platform, INVOICE_PAGE, False),
            ("a bare name of the same word, not read from a record, does not show the field", True, None,
             "export function InvoicePage() {\n  const v = sessionStorage.getItem(customer_id)\n  return <p>{v}</p>\n}\n", False),
            ("the same key on another object, in a file that never names the thing, does not show the field", True, None,
             "export function Picker({ pick }) {\n  return <p>{pick.customer_id}</p>\n}\n", False),
            ("a line inside a /* */ comment does not show the field", True, None,
             "export function InvoicePage() {\n  /* once it showed\n     the invoice.customer_id here */\n  return <p />\n}\n", False)):
        tmp, book, built, inv, gaps, find = fresh_book()
        try:
            if update:
                with open(os.path.join(book, "part-1-billing", "invoice", "update.md"), "w") as fh:
                    fh.write(UPDATE_PAGE)
            if change:
                edit(os.path.join(book, change[0]), change[1], change[2])
            plant(tmp, "web/InvoicePage.tsx", page)
            _, out = run(*find)
            rows = cand(gaps)
            expect((rid in rows) == want, f"#325: {what} (got {sorted(i for i in rows if 'set-only-at-create' in i)})", out)
            if want and rid in rows:
                expect("invoice.update" in rows[rid]["target_says"] and "web/InvoicePage.tsx" in rows[rid]["source"],
                       f"#325: the row names the update and quotes the screen that shows the field (got {rows[rid]})")
        finally:
            shutil.rmtree(tmp, ignore_errors=True)


def test_worked_out_apart():
    """Issue #323: a screen worked out a value the rule also works out, from other inputs, so the screen showed one
    value and the engine used another. A screen text with a worked-out value whose rule uses fields the screen's
    file never reads is a lead. A screen file that reads the rule's inputs, and a text with no worked-out value,
    give no row."""
    rid = "rule-differs:invoice.create.t.due.worked-out-apart"
    for what, shown, screen, want in (
            ("a screen that shows the due date from inputs other than the rule's is a lead", "Due in {days} days",
             "const days = settings.default_days\n", True),
            ("a screen that reads the rule's own input gives no row", "Due in {days} days",
             "const days = invoice.status === 'open' ? 30 : 0\n", False),
            # a line that puts the key in a new row and reads it from the record does read it
            ("a screen that copies the rule's input into a new row reads it", "Due in {days} days",
             "const copy = clone({ status: invoice.status, days: settings.default_days })\n", False),
            ("a text with no worked-out value gives no row", "Invoice saved", "const days = settings.default_days\n", False)):
        tmp, book, built, inv, gaps, find = fresh_book()
        try:
            edit(os.path.join(book, "part-1-billing", "invoice", "create.md"),
                 "None: the button says New invoice and nothing more.",
                 "| id | screen control | text shown | what really happens | rule | match |\n|---|---|---|---|---|---|\n"
                 f"| invoice.create.t.due | screen.invoice-list.new-invoice | {shown} | the due date of the new invoice | "
                 "invoice.create.r.due-in-30 | yes |")
            with open(os.path.join(tmp, "sample-src", "web", "InvoiceList.tsx"), "a") as fh:
                fh.write(screen)
            _, out = run(*find)
            rows = cand(gaps)
            got = sorted(i for i in rows if "worked-out-apart" in i)
            expect((rid in rows) == want, f"#323: {what} (got {got})", out)
        finally:
            shutil.rmtree(tmp, ignore_errors=True)


def test_link_picker_states():
    """Issue #321: a picker for a link offered only one state of the target while the link may point at any. The
    save stores a link to a thing with 2 or more states, so its control gets the control-and-save row, and its
    `offers:` question asks about the states the link may hold. A link to a thing with one state (or none) adds
    nothing: the clean sample's invoice links to a customer, who has no states."""
    rid = "rule-differs:screen.invoice-list.new-invoice.control-matches-save"
    tmp, book, built, inv, gaps, find = fresh_book()
    try:
        run(*find)
        expect(rid not in cand(gaps), "#321: a link to a thing with no states gives no row")
        edit(os.path.join(book, "part-1-billing", "customer", "00-about.md"), "## 3. States\nNone: a customer has no states.",
             "## 3. States\n| id | state | meaning | stored as | enters by | leaves by | final? | source |\n"
             "|---|---|---|---|---|---|---|---|\n"
             "| customer.s.active | Active | can get invoices | `active = true` | customer.create | n/a: not written | no | "
             "app:server/billing.py \"customers\" |\n"
             "| customer.s.closed | Closed | gets no new invoices | `active = false` | n/a: not written | n/a: final | yes | "
             "app:server/billing.py \"customers\" |")
        _, out = run(*find)
        r = cand(gaps).get(rid) or {}
        expect("invoice.l.customer to a customer, which may be Active, Closed" in r.get("target_says", "")
               and "state of the target the link may hold" in r.get("target_says", ""),
               f"#321: a link to a thing with states gets the row, and its offers question asks about the states "
               f"(got {r.get('target_says')})", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def test_mapped_in_backend():
    """Issue #283: a name made in the backend and again on the screen drifted, and the map compare read only screen
    files. A backend map and a saved automation's map of a field's values to words are compared too. A backend map
    of the next state is another job."""
    rid = "rule-differs:invoice.f.status.mapped-twice"
    for files, want, what in (
            ({"web/Editor.tsx": EDITOR_WORDS, "server/email.py": "STATUS_WORDS = {'open': 'Not paid', 'paid': 'Paid'}\n"},
             True, "an email's own map of the values in the backend is compared with the screen's"),
            ({"web/Editor.tsx": EDITOR_WORDS, "automations/remind_2.json":
              '{"nodes": [{"code": "const words = {\\"open\\": \\"Due\\", \\"paid\\": \\"Paid\\"}"}]}\n'},
             True, "a saved automation's map is compared too"),
            ({"web/Editor.tsx": EDITOR_WORDS, "server/email.py": "STATUS_WORDS = {'open': 'Open', 'paid': 'Paid'}\n"},
             False, "a backend map with the same words raises nothing")):
        tmp, book, built, inv, gaps, find = fresh_book()
        try:
            edit(os.path.join(book, "part-1-billing", "invoice", "00-about.md"), *STATUS_CHOICE)
            for rel, text in files.items():
                plant(tmp, rel, text)
            _, out = run(*find)
            got = [i for i in cand(gaps) if i.endswith(".mapped-twice")]
            expect(got == ([rid] if want else []), f"#283: {what} (got {got})", out)
        finally:
            shutil.rmtree(tmp, ignore_errors=True)


if __name__ == "__main__":
    main()
