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
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
os.environ["PRODUCT_BOOK_SETTINGS"] = os.path.join(HERE, "fixtures", "product-book.json")  # the Taskboard sample
FIX = os.path.join(HERE, "fixtures")
PLANTED = {"missing-action:invoice.void", "stale-code:customer.merge", "rule-differs:invoice.create.r.due-in-30"}
# One row per screen that calls something, always (#91): a script cannot see what a screen shows
# when an answer is not a plain success, so the confirmer answers each question.
SCREEN_ROWS = {f"rule-differs:screen.{s}.{case}" for s in ("customer-list", "invoice-list")
               for case in ("not-ok-answer", "where-actions-sit")}
SCREEN_ANSWERS = ("refused: the screen shows the refusal's reason; failed: an error line; "
                  "no status: treated as failed; new scope: n/a, the screen reads no scope; dialog input: n/a, no dialog")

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
    p = subprocess.run([sys.executable, *args], cwd=HERE, capture_output=True, text=True)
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
                         "stale-code:customer.merge": ""},
               f"each gap gets its action's home feature; a gap whose action the book lacks gets none (got {homes})")
        levels = {i: r.get("level") for i, r in rows.items() if i not in SCREEN_ROWS}
        expect(levels == {"rule-differs:invoice.create.r.due-in-30": "edge", "missing-action:invoice.void": "",
                          "stale-code:customer.merge": ""},
               f"a gap on a rule gets the rule's level; a gap not on a rule gets none (got {levels})")
        expect(all(r["part"] == "part-1-billing" for r in rows.values()), "every planted gap is put in its part")
        expect(os.path.isfile(os.path.join(gaps, "todo", "part-1-billing.json")), "todo file written for the part")
        code, out = run("check.py", gaps)
        expect(code == 1 and check_line(out, "G7") == 7, "check fails while 3 candidates and 4 screen rows are left (G7)", out)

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
            if not r["feature"]:                  # the book has no customer.merge page: the confirmer picks
                r["feature"] = "feat.billing.scope.customers"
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
        expect(code == 0 and check_line(out, "G12") == 0 and check_line(out, "R3") == 3,
               "a row with no feature key, confirmed before rows had one, is listed by R3 and not blocked", out)
        run("join.py", gaps)
        with open(os.path.join(gaps, "gaps.json")) as fh:
            joined = {r["id"]: r for r in json.load(fh)["rows"]}
        expect(joined["missing-action:invoice.void"].get("feature") == "feat.billing.scope.invoices",
               "join.py takes the candidate's feature when the done row has none")
        cand_path = os.path.join(gaps, "candidates.json")
        with open(cand_path) as fh:
            cand_data = json.load(fh)
        with open(cand_path, "w") as fh:
            json.dump(dict(cand_data, rows=[{k: v for k, v in r.items() if k != "feature"} for r in cand_data["rows"]]),
                      fh, indent=1)
        run("join.py", gaps)
        code, out = run("check.py", gaps)
        expect(code == 0 and check_line(out, "R3") == 3,
               "an old gap list, rows and candidates with no feature key, still joins and passes; R3 lists its rows", out)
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
        expect(set(cand(gaps)) == {"missing-action:invoice.void"}, f"--only invoice.void keeps 1 row (got {sorted(cand(gaps))})", out)
        code, out = run(*find, "--only", "slice.customer-merge")
        expect(set(cand(gaps)) == {"stale-code:customer.merge"}, f"--only <slice id> keeps that slice's row (got {sorted(cand(gaps))})", out)

        # 7. an unknown rule whose question has a default is a candidate, with the default as target
        page = os.path.join(book, "part-1-billing", "invoice", "create.md")
        edit(page, "status: decided\ndecision: dec.2026-01-20.reference-is-the-floor\nquestions: []",
             "status: unknown\ndecision: none\nquestions: [q.invoice-due-days]")
        edit(page, "## 8. Open questions\nNone: nothing is open.",
             "## 8. Open questions\n\n```question\nid: q.invoice-due-days\nblocks: [invoice.create.r.due-in-30]\n"
             "asks: How many days until an invoice is due?\nwhy_it_matters: customers pay late\n"
             "default_if_no_answer: due in 14 days\nwho_answers: finance\nstatus: open\n```")
        code, out = run(*find, "--only", "invoice.create")
        got = cand(gaps)
        r = got.get("rule-differs:invoice.create.r.due-in-30") or {}
        expect("due in 14 days" in r.get("target_says", ""),
               f"an unknown rule with a question default is listed, default as target (got {r.get('target_says')})", out)
        edit(page, "default_if_no_answer: due in 14 days", "default_if_no_answer: none: nobody knows")
        code, out = run(*find, "--only", "invoice.create")
        expect("rule-differs:invoice.create.r.due-in-30" not in cand(gaps),
               "an unknown rule whose question has no default is not listed", out)

        # 6. a decided rule we add beyond the reference (ours: yes) is still a gap when the code lacks it
        #    (second end-to-end run: email.delete.r.check-again never reached the gap list)
        cpage = os.path.join(book, "part-1-billing", "customer", "create.md")
        edit(cpage, "status: today\ndecision: none", "status: decided\nours: yes\ndecision: none")
        code, out = run(*find, "--only", "customer.create")
        expect("rule-differs:customer.create.r.email-needed" in cand(gaps),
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
        expect(any(k.endswith("invoice.create~invoice.l.customer") for k in cand(gaps)),
               f"a decided ripple row with the same answer but another case is listed (got {sorted(cand(gaps))})", out)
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
    test_stored_shapes()
    test_marked_not_built()
    test_sibling_more_concerns()
    test_sibling_answered()
    test_false_effect_severity()
    test_second_press()
    test_hazards()
    test_join_also()
    test_old_versions()
    test_id_gone()
    test_not_ok_answers()
    test_where_actions_sit()
    test_how_records_open()
    test_slice_feature()
    test_no_code()
    test_list_matches_join()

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
        expect("rule-differs:customer.create.r.email-needed" not in cand(gaps),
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
        r = cand(gaps).get("rule-differs:invoice.create.r.due-in-30") or {}
        expect(r.get("severity") == "normal",
               f"todo.5: a thing with runs: no gets severity normal (got {r.get('severity')!r})", out)
        about = os.path.join(book, "part-1-billing", "invoice", "00-about.md")
        edit(about, "runs: no", "runs: yes")
        code, out = run(*find, "--only", "invoice.create.r.due-in-30")
        r = cand(gaps).get("rule-differs:invoice.create.r.due-in-30") or {}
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
        got = cand(gaps)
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
        got = cand(gaps)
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
        expect("ripple-differs:invoice.create~invoice.l.customer" not in cand(gaps),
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
        got = cand(gaps)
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
        r = cand(gaps).get("rule-differs:invoice.r.always-numbered") or {}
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
        got = cand(gaps)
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
        r = cand(gaps).get("rule-differs:invoice.create.r.due-in-30") or {}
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
        expect("rule-differs:invoice.create.t.confirm" in cand(gaps),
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
        got = cand(gaps)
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
        expect("missing-action:invoice.void" in cand(gaps),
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
        got = cand(gaps)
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
        p = subprocess.run([sys.executable, *find], cwd=HERE, capture_output=True, text=True,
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
        empty_table["code_does"] += "; dialog input: the dialog closes on an unclear answer and loses the input"
        with open(done, "w") as fh:
            json.dump([empty_table], fh)
        code, out = run("check.py", done, "--draft")
        expect(code == 0 and check_line(out, "G11") == 0, "#91: a screen row that answers every question passes", out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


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
            p = subprocess.run([sys.executable, "find.py", book, "--inventory", inventory], cwd=HERE,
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


if __name__ == "__main__":
    main()
