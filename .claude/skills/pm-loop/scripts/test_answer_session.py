#!/usr/bin/env python3
"""Proves the answer session on a book with 40 open questions, against the old flow.

    python3 test_answer_session.py

Old flow (write-prd Way 2 step 4): the PM answers a batch of 5, then waits while the answers are
carried in, then gets the next 5. New flow: the PM answers one card at a time; a background run
carries in every 5 saved answers while the PM keeps going.

The carry-in agent is played by `fake_carry`, a script that edits the book the way
`agents/carry-in.md` says: close the question and quote the row, decide the rule, write a
decision page for a one-way door, and write a new open question for a row that still waits.
6 of the 40 answers make a new question, so new questions must be found in both flows.

It checks, and exits 1 on any miss:
1. Both flows end with the same book: the same questions answered, the same new questions found,
   the same rules decided and the same decision pages.
2. The new flow never shows a question while a saved answer blocks the same rule.
3. The PM waits less in the new flow (minutes, from the times below), and each save plus next card
   takes under 1 second of real script time.
4. Planted faults are caught: a forgotten answer, a one-way door decided by `agent`, a rule left
   unknown, and each refusal of `save_answer.py` and `carry_in.py`.
5. Slice questions (make-decisions' `questions.md`) mixed with book questions, on make-decisions' own
   fixture book and 2 copies of its slice: the card names the slice, the save writes one answers.md
   row and leaves `questions.md` alone, the run writes one page per question with no `slice:` key,
   the brief runs `name_decisions.py` and `check.py` once per slice, and both slices pass `check.py`
   after. A one-way door decided by `agent` goes back to the PM. Answering the 5 questions one at a
   time ends with the same files as one batch of 5.
6. One question id in 2 slices (#246, the review of PR 257): the PM sees it once, the answer is one
   row and counts once, one batch carries it, one page answers it for both slices, and a slice made
   later does not ask it. Sent back, it is answered again, and every slice reads the new answer only.
   Planted: a page per slice, and a page that still quotes the old answer, both go back.

Times. `PM_MINUTES`: the PM reads one card and answers. `CARRY_MINUTES`: carrying in one answer;
3 minutes, from the 15 minutes the PM waits today after a batch of 5. These are the inputs of the
comparison, not measured agent times.
"""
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
MD_FIX = os.path.normpath(os.path.join(HERE, "..", "..", "make-decisions", "scripts", "fixtures"))
# make-decisions' fixture settings (reference alias mk), never a real product-book.json
os.environ["PRODUCT_BOOK_SETTINGS"] = os.path.join(MD_FIX, "product-book.json")
sys.path.insert(0, HERE)
import carry_in  # noqa: E402
import next_questions  # noqa: E402
import pm_questions  # noqa: E402
import question_card  # noqa: E402
import save_answer  # noqa: E402
from parse import parse  # noqa: E402

PM_MINUTES = 1.5
CARRY_MINUTES = 3.0
BATCH = 5
WHO, DATE = "Priya PM", "2026-10-29"

FAILS = []


def check(name, cond, detail=""):
    print(("ok   " if cond else "FAIL ") + name + (f" ({detail})" if detail and not cond else ""))
    if not cond:
        FAILS.append(name)


# ---------- the 40-question book ----------

THINGS = 10
ONE_WAY = {"q.thing2-rule1", "q.thing3-rule2", "q.thing4-rule3", "q.thing5-rule4", "q.thing6-rule1",
           "q.thing7-rule2", "q.thing8-rule3", "q.thing9-rule4"}
MAKES_NEW = {"q.thing1-rule2", "q.thing3-rule3", "q.thing5-rule1", "q.thing6-rule4", "q.thing8-rule2",
             "q.thing9-rule1"}
SHARED = "q.thing10-rule3b"   # a second question on rule thing10.edit.r.rule3


def question_block(qid, rid, door):
    return (f"```question\nid: {qid}\nblocks: [{rid}]\nask: What should {rid} do?\n"
            f"options: [keep today; change it (recommended)]\ndefault_if_no_answer: "
            f"{'wait' if door == 'one-way' else 'keep today'}\ndoor: {door}\nwho: product owner\n"
            f"status: open\nanswer: none\n```\n")


def make_book():
    root = tempfile.mkdtemp()
    book, pm = os.path.join(root, "book"), os.path.join(root, "work", "pm")
    os.makedirs(os.path.join(book, "decisions"))
    for t in range(1, THINGS + 1):
        thing = f"thing{t}"
        folder = os.path.join(book, "part-1-app", thing)
        os.makedirs(folder)
        with open(os.path.join(folder, "00-about.md"), "w") as f:
            f.write(f"---\nid: {thing}\nkind: thing\ntitle: Thing {t}\nstatus: draft\n---\n\n# Thing {t}\n")
        rules = 3 if t == THINGS else 4
        body = [f"---\nid: {thing}.edit\nkind: action\nthing: {thing}\ntitle: Edit\nstatus: draft\n---\n",
                "# Edit\n\n## 2. Rules\n"]
        for r in range(1, rules + 1):
            rid, qid = f"{thing}.edit.r.rule{r}", f"q.{thing}-rule{r}"
            qs = [qid] + ([SHARED] if qid + "b" == SHARED else [])
            body.append(f"#### {rid} · Rule {r}\nWhat rule {r} does is not decided.\n\n```rule\nid: {rid}\n"
                        f"status: unknown\ndecision: none\nquestions: [{', '.join(qs)}]\n```\n")
            for q in qs:
                body.append(question_block(q, rid, "one-way" if q in ONE_WAY else "two-way"))
        with open(os.path.join(folder, "edit.md"), "w") as f:
            f.write("\n".join(body))
    return root, book, pm


# ---------- the carry-in agent, played by a script ----------

def file_of(book, qid):
    return os.path.join(book, parse(book)["questions"][qid]["_file"])


def fake_carry(book, batch, fault=None):
    """Edit the book for each (qid, row) the way agents/carry-in.md says. `fault` plants one miss."""
    for qid, row in batch:
        if fault == ("forget", qid):
            continue
        path = file_of(book, qid)
        with open(path) as f:
            t = f.read()
        words = row["answer"]
        start = t.index(f"id: {qid}\n")
        t = t[:start] + t[start:].replace(
            "status: open\nanswer: none", f"status: answered\nanswer: {words} (pm:answers.md \"{words}\")", 1)
        rid = re.search(rf"id: {re.escape(qid)}\nblocks: \[([^\]]+)\]", t).group(1)
        rule = re.search(rf"```rule\nid: {re.escape(rid)}\nstatus: (\w+)\ndecision: (\S+)\nquestions: \[([^\]]*)\]\n```", t)
        qs = [q.strip() for q in rule.group(3).split(",")]
        if qid in MAKES_NEW and not qid.endswith("-more"):
            new = f"{qid}-more"
            qs.append(new)
            t = t.replace(rule.group(0), rule.group(0).replace(rule.group(3), ", ".join(qs)))
            t = t.rstrip("\n") + "\n\n" + question_block(new, rid, "two-way")
        else:
            with open(path, "w") as f:
                f.write(t)
            B = parse(book)
            all_done = all(B["questions"].get(q, {}).get("status") == "answered" for q in qs)
            if all_done and fault != ("leave-unknown", qid):
                t = t.replace(rule.group(0), rule.group(0).replace("status: unknown\ndecision: none",
                                                                   f"status: decided\ndecision: dec.{DATE}.{qid[2:]}"))
        with open(path, "w") as f:
            f.write(t)
        if qid in ONE_WAY:
            who = "agent" if fault == ("agent-decides", qid) else row["who"]
            dec = f"dec.{DATE}.{qid[2:]}"
            with open(os.path.join(book, "decisions", dec + ".md"), "w") as f:
                f.write(f"---\nid: {dec}\nkind: decision\nstatus: decided\n---\n\n```decision\nid: {dec}\n"
                        f"question: What should {rid} do?\nchosen: {words}\ndecided_by: {who}\ndate: {DATE}\n"
                        f"answers: [{qid}]\nchanges: [{rid}]\n```\n")


def run_background(book, pm, fault=None):
    items, _ = pm_questions.collect(book, pm)
    rows = {i["id"]: i["row"] for i in items if i["row"]}
    ids = next_questions.read_state(pm)["running"]["ids"]
    fake_carry(book, [(q, rows[q]) for q in ids], fault)
    return carry_in.check(book, pm)


def end_state(book):
    B = parse(book)
    return {
        "answered": sorted(q for q, d in B["questions"].items() if d.get("status") == "answered"),
        "open": sorted(q for q, d in B["questions"].items() if d.get("status") == "open"),
        "new": sorted(q for q in B["questions"] if q.endswith("-more")),
        "decided": sorted(r for r, d in B["rules"].items() if d.get("status") == "decided"),
        "decisions": sorted(d.get("decided_by", "") + ":" + d["id"] for d in B["decisions"].values()),
    }


# ---------- the two flows ----------

def old_flow():
    """The PM gets 5 open questions, answers them, then waits while they are carried in."""
    _root, book, pm = make_book()
    clock = waited = 0.0
    while True:
        items, _ = pm_questions.collect(book, pm)
        todo = [i["id"] for i in items if not i["row"]][:BATCH]
        if not todo:
            break
        for qid in todo:
            save_answer.save(book, pm, qid, WHO, DATE, pick="B")
            clock += PM_MINUTES
        carry_in.start(book, pm, size=BATCH, all_=True)
        res = run_background(book, pm)
        assert not res["returned"], res
        wait = CARRY_MINUTES * len(todo)
        clock += wait
        waited += wait
    return {"clock": clock, "waited": waited, "state": end_state(book)}


def new_flow(stay=True):
    """One card at a time. A background run starts at every 5 saved answers; the PM keeps going.
    stay=True: when nothing is ready, the PM waits in the chat for the run ("as I go").
    stay=False: the PM leaves when nothing is ready and comes back once the runs are done
    ("after the session"); the time away is not waiting."""
    _root, book, pm = make_book()
    clock = waited = away = 0.0
    sittings, first_pass = 1, None
    run_ends = None
    shown_while_blocked, script_seconds, saves = [], [], 0
    while True:
        if run_ends is not None and run_ends <= clock:
            res = run_background(book, pm)
            assert not res["returned"], res
            run_ends = None
        if run_ends is None:
            batch = carry_in.start(book, pm, size=BATCH)
            if batch:
                run_ends = clock + CARRY_MINUTES * len(batch)
        t0 = time.perf_counter()
        nxt = next_questions.pick(book, pm, limit=1)
        if nxt["ready"]:
            qid = nxt["ready"][0]["id"]
            question_card.card(book, qid)
            script_seconds.append(time.perf_counter() - t0)
            B = parse(book)
            mine = next_questions.blocked_ids(B["questions"][qid])
            for w in nxt["waiting"]:
                if next_questions.blocked_ids(B["questions"][w]) & mine:
                    shown_while_blocked.append((qid, w))
            t0 = time.perf_counter()
            save_answer.save(book, pm, qid, WHO, DATE, pick="B")
            script_seconds[-1] += time.perf_counter() - t0
            saves += 1
            clock += PM_MINUTES
            if first_pass is None and not any(not q.endswith("-more") for q in end_state(book)["open"]
                                              if q not in next_questions.pick(book, pm)["waiting"]):
                first_pass = (clock, waited)
            continue
        if run_ends is not None:            # nothing ready: the PM waits for the run, or leaves
            if stay:
                waited += run_ends - clock
            else:
                away += run_ends - clock
            clock = run_ends
            continue
        if nxt["waiting"]:                  # nothing ready and nothing running: carry in the rest now
            batch = carry_in.start(book, pm, size=BATCH, all_=True)
            run_ends = clock + CARRY_MINUTES * len(batch)
            continue
        break
    return {"clock": clock, "waited": waited, "away": away, "first_pass": first_pass, "state": end_state(book),
            "blocked": shown_while_blocked, "script_seconds": script_seconds, "saves": saves}


# ---------- planted faults ----------

def faults():
    for fault, qid, words in (("forget", "q.thing1-rule1", "still open"),
                              ("agent-decides", "q.thing2-rule1", "decided by a person"),
                              ("leave-unknown", "q.thing1-rule3", "rule thing1.edit.r.rule3 is still unknown")):
        _root, book, pm = make_book()
        for q in ("q.thing1-rule1", "q.thing2-rule1", "q.thing1-rule3", "q.thing1-rule4", "q.thing2-rule2"):
            save_answer.save(book, pm, q, WHO, DATE, pick="B")
        carry_in.start(book, pm, size=BATCH)
        res = run_background(book, pm, fault=(fault, qid))
        check(f"fault {fault}: the answer goes back to the PM", qid in res["returned"]
              and words in res["returned"][qid]["reason"], str(res["returned"]))
        check(f"fault {fault}: the other 4 are carried in", len(res["carried"]) == 4, str(res["carried"]))
        nxt = next_questions.pick(book, pm)
        if fault == "forget":
            check("a returned answer is asked again first, with its reason",
                  nxt["ready"][0]["id"] == qid and nxt["ready"][0]["reason"], str(nxt["ready"][:1]))
            check("a returned answer is not carried in again before the PM answers again",
                  carry_in.start(book, pm, size=1) is None)
            save_answer.save(book, pm, qid, WHO, DATE, pick="A")
            check("a new answer clears the return", qid not in next_questions.pick(book, pm)["returned"])
            carry_in.start(book, pm, size=1)
            res = run_background(book, pm)
            check("the new answer is carried in", res["carried"] == [qid], str(res))

    _root, book, pm = make_book()
    refusals = [
        ("an unknown question", dict(qid="q.nothing", pick="A")),
        ("a letter with no option", dict(qid="q.thing1-rule1", pick="C")),
        ("both a letter and own words", dict(qid="q.thing1-rule1", pick="A", own_words="x")),
        ("an agent as the person", dict(qid="q.thing1-rule1", pick="A", who="agent")),
    ]
    for name, kw in refusals:
        try:
            save_answer.save(book, pm, kw["qid"], kw.get("who", WHO), DATE, kw.get("pick"), kw.get("own_words"))
            check(f"save refuses {name}", False)
        except save_answer.Refused:
            check(f"save refuses {name}", True)
    text = save_answer.save(book, pm, "q.thing1-rule1", WHO, DATE, own_words="only for admins")
    check("own words are saved as said", text == "only for admins")
    save_answer.save(book, pm, "q.thing10-rule3", WHO, DATE, pick="A")
    nxt = next_questions.pick(book, pm)
    check("a question on the same rule as a saved answer is held",
          {"id": SHARED, "waits_on": ["q.thing10-rule3"]} in nxt["held"], str(nxt["held"]))
    check("held questions are not ready", SHARED not in [r["id"] for r in nxt["ready"]])
    check("'not now' skips a question", "q.thing1-rule2" not in
          [r["id"] for r in next_questions.pick(book, pm, skip=["q.thing1-rule2"])["ready"]])
    check("start waits for a full batch", carry_in.start(book, pm, size=BATCH) is None)
    carry_in.start(book, pm, size=BATCH, all_=True)
    try:
        carry_in.start(book, pm, size=1, all_=True)
        check("start refuses while a batch runs", False)
    except carry_in.Refused:
        check("start refuses while a batch runs", True)
    try:
        save_answer.save(book, pm, "q.thing1-rule1", WHO, DATE, pick="A")
        check("save refuses an answer that is being carried in", False)
    except save_answer.Refused:
        check("save refuses an answer that is being carried in", True)
    res = run_background(book, pm)
    check("after the run the held question is ready", SHARED in
          [r["id"] for r in next_questions.pick(book, pm)["ready"]], str(res))
    try:
        save_answer.save(book, pm, "q.thing1-rule1", WHO, DATE, pick="A")
        check("save refuses a question already answered in the book", False)
    except save_answer.Refused:
        check("save refuses a question already answered in the book", True)


# ---------- slice questions (make-decisions' questions.md) ----------

SLICE = "slice.project-archive-reminders"
SLICE_B = SLICE + "-b"
SLICE_Q = "q.task-reminder-after-archive"
SLICE_Q_B = SLICE_Q + "-b"
BOOK_QS = ["q.archive-while-sending", "q.project-restore", "q.remind-retry"]   # open in the fixture book
RENAME_B = [(SLICE, SLICE_B), ("dec.2026-10-18.archive-", "dec.2026-10-18.b-archive-"), (SLICE_Q, SLICE_Q_B),
            ("q.archive-while-sending", "q.archive-while-sending-b"), ("q.project-archive-dialog", "q.project-archive-dialog-b")]


def copy_slice(src, dst, book, renames):
    """A copy of the fixture slice in <work>/slices; its decision pages go to <book>/decisions."""
    os.makedirs(dst)
    for name in os.listdir(src):
        if name == "decisions":
            continue
        text = open(os.path.join(src, name)).read()
        for a, b in renames:
            text = text.replace(a, b)
        open(os.path.join(dst, name), "w").write(text)
    for name in os.listdir(os.path.join(src, "decisions")):
        text = open(os.path.join(src, "decisions", name)).read()
        for a, b in renames:
            text, name = text.replace(a, b), name.replace(a, b)
        open(os.path.join(book, "decisions", name), "w").write(text)


def make_slice_book(renames_b=None):
    root = tempfile.mkdtemp()
    book = os.path.join(root, "book")
    shutil.copytree(os.path.join(MD_FIX, "book"), book)
    readme = os.path.join(book, "README.md")    # the book's pm alias is the PM folder (write-prd step 4)
    text = open(readme).read().replace("| mk | ../reference |", "| mk | ../reference |\n| pm | ../book-work/pm |")
    open(readme, "w").write(text)
    shutil.copytree(os.path.join(MD_FIX, "reference"), os.path.join(root, "reference"))
    os.makedirs(os.path.join(book, "decisions"), exist_ok=True)
    slices = os.path.join(root, "book-work", "slices")
    sa, sb = os.path.join(slices, SLICE), os.path.join(slices, SLICE_B)
    # the fixture slice's agent decision answers q.archive-while-sending. Since #233 S3 writes that answer into
    # the book, so a slice copy that keeps the id would close the book question the PM is asked here
    copy_slice(os.path.join(MD_FIX, SLICE), sa, book, [("q.archive-while-sending", "q.archive-while-sending-a")])
    copy_slice(os.path.join(MD_FIX, SLICE), sb, book, RENAME_B if renames_b is None else renames_b)
    return root, book, os.path.join(root, "book-work", "pm"), {SLICE_Q: sa, SLICE_Q_B: sb}


def block_of(path, qid):
    mdc, _ = next_questions.make_decisions()
    return mdc.read_questions(path).get(qid, {}).get("block", {})


def slice_blocking(book, sdir):
    _, mdcheck = next_questions.make_decisions()
    return [x for _c, blocking, _n, items in mdcheck.run(sdir, book, os.path.join(book, "decisions"))
            if blocking for x in items]


def carry_book_question(book, qid, row):
    """What the carry-in card says for a book question: close it, quote the row, decide its rules."""
    mdc, _ = next_questions.make_decisions()
    path = file_of(book, qid)
    t = open(path).read()
    t = mdc.set_question(t, qid, "answered", f"{row['answer']} (pm:answers.md \"{row['answer']}\")")
    for m in list(re.finditer(r"```rule\n(?:(?!```)[\s\S])*?```", t)):
        if re.search(rf"^questions: \[[^\]]*\b{re.escape(qid)}\b", m.group(0), re.M):
            t = t.replace(m.group(0), m.group(0).replace("status: unknown", "status: decided"))
    open(path, "w").write(t)


def write_book_decision(book, pm, qid, fault=None):
    """The carry-in run's one page for an answered slice question: a person's book decision, no slice: key,
    that quotes the PM's answers.md row. Faults: decided by agent; one page per slice, each with its slice key."""
    mdc, _ = next_questions.make_decisions()
    rows = {r["question"]: r for r in pm_questions.answer_rows(os.path.join(pm, "answers.md"))}
    row = rows[qid]
    dirs = next_questions.slice_folders(pm)[qid]
    b = block_of(os.path.join(dirs[0], "questions.md"), qid)
    who = "agent" if fault == ("agent-decides", qid) else f"person: {row['who']}, {row['date']}"
    pages = [("", f"dec.{DATE}.{qid[2:]}")]
    if fault == ("page-per-slice", qid):
        sids = [mdc.slice_id_of(d, next_questions.md.front_matter(mdc.read(os.path.join(d, "questions.md")))) for d in dirs]
        pages = [(f"slice: {sid}\n", f"dec.{DATE}.{qid[2:]}-{i}") for i, sid in enumerate(sids)]
    for slice_line, did in pages:
        page = (f"---\nid: {did}\nkind: decision\ntitle: {b['ask']}\nstatus: agreed\n---\n\n# {b['ask']}\n\n"
                f"## 1. Question\n{b['ask']}\n\n## 2. Choice\n\n```decision\nid: {did}\n{slice_line}question: {b['ask']}\n"
                f"options: {b['options']}\nchosen: {row['answer']}\nreason: pm:answers.md \"{row['answer']}\"\n"
                f"door: one-way\ndecided_by: {who}\ndate: {row['date']}\nanswers: [{qid}]\nchanges: []\n"
                f"may_change_if: the person answers it again\n```\n\n## 3. Why\nThe person answered it on the session card.\n")
        open(os.path.join(book, "decisions", did + ".md"), "w").write(page)


def run_scripts(*cmd):
    return run_script([sys.executable, *cmd], capture_output=True, text=True)


def run_slice_background(book, pm, fault=None):
    """Plays the carry-in run on one batch. Returns check's result and the slices whose steps ran."""
    run = next_questions.read_state(pm)["running"]
    items, _ = next_questions.all_items(book, pm)
    rows = {i["id"]: i["row"] for i in items if i["row"]}
    holders = next_questions.slice_folders(pm)
    dirs = set()
    for qid in run["ids"]:
        if qid in holders:
            if fault != ("old-quote", qid):     # planted: the page of the first answer is left as it was
                write_book_decision(book, pm, qid, fault)
            dirs |= set(holders[qid])
        else:
            carry_book_question(book, qid, rows[qid])
    for sdir in sorted(dirs) if fault != ("skip-steps", None) else []:   # once per slice: name_decisions.py, check.py
        run_scripts(os.path.join(next_questions.MD_SCRIPTS, "name_decisions.py"), sdir, "--book", book)
        run_scripts(os.path.join(next_questions.MD_SCRIPTS, "check.py"), sdir, "--book", book)
    return carry_in.check(book, pm), sorted(dirs)


def tree(root):
    """Every file under root but the session's own state, with its text."""
    out = {}
    for d, _subs, names in os.walk(root):
        for n in names:
            if n != next_questions.STATE_FILE:
                p = os.path.join(d, n)
                out[os.path.relpath(p, root)] = open(p).read()
    return out


def answer_in_order(book, pm, ids):
    for qid in ids:
        save_answer.save(book, pm, qid, WHO, DATE, pick="A")


def slice_questions():
    root, book, pm, sdirs = make_slice_book()
    check("the fixture slices pass check.py before any answer",
          not slice_blocking(book, sdirs[SLICE_Q]) and not slice_blocking(book, sdirs[SLICE_Q_B]),
          str(slice_blocking(book, sdirs[SLICE_Q])[:2]))
    nxt = next_questions.pick(book, pm)
    ready = {r["id"]: r for r in nxt["ready"]}
    check("slice questions are ready with book questions",
          set(BOOK_QS + [SLICE_Q, SLICE_Q_B]) <= set(ready), str(sorted(ready)))
    check("a ready slice question names its slice", ready.get(SLICE_Q, {}).get("slices") == [SLICE], str(ready.get(SLICE_Q)))
    check("one-way slice questions come before two-way book questions",
          {r["id"] for r in nxt["ready"][:2]} == {SLICE_Q, SLICE_Q_B}, str(nxt["ready"][:3]))
    c = question_card.card(book, SLICE_Q, pm=pm)
    check("the card of a slice question names the slice, its options and its door",
          SLICE in c and "A. cancel waiting reminders (recommended)" in c and "cannot be undone" in c, c)
    order = [SLICE_Q] + BOOK_QS[:2] + [SLICE_Q_B] + BOOK_QS[2:]
    answer_in_order(book, pm, order)
    b = block_of(os.path.join(sdirs[SLICE_Q], "questions.md"), SLICE_Q)
    check("a slice answer leaves questions.md alone", b.get("status") == "open" and b.get("answer") == "none", str(b))
    rows = pm_questions.answer_rows(os.path.join(pm, "answers.md"))
    check("a slice answer is one answers.md row, like a book answer", [r["question"] for r in rows] == order, str(rows))
    check("the slice answers wait with the book answers",
          set(next_questions.pick(book, pm)["waiting"]) == set(order), str(next_questions.pick(book, pm)["waiting"]))
    batch = carry_in.start(book, pm, size=BATCH)
    text = carry_in.brief(book, pm, batch)
    check("one batch holds the 3 book and 2 slice answers", sorted(i["id"] for i in batch) == sorted(order))
    check("the brief runs check.py and name_decisions.py once per slice",
          all(text.count(f"check.py {d} ") == 1 and text.count(f"name_decisions.py {d} ") == 1 for d in sdirs.values()),
          text)
    res, ran = run_slice_background(book, pm)
    check("the batch is carried in, slice and book answers both", sorted(res["carried"]) == sorted(order)
          and not res["returned"], str(res))
    check("the slice steps ran once per slice", ran == sorted(sdirs.values()), str(ran))
    check("both slices pass check.py after the batch",
          not slice_blocking(book, sdirs[SLICE_Q]) and not slice_blocking(book, sdirs[SLICE_Q_B]),
          str(slice_blocking(book, sdirs[SLICE_Q])[:3]))
    cases = open(os.path.join(sdirs[SLICE_Q], "cases.md")).read()
    check("name_decisions.py wrote the answer into cases.md", f"Decided: dec.{DATE}.{SLICE_Q[2:]}" in cases)
    b = block_of(os.path.join(sdirs[SLICE_Q], "questions.md"), SLICE_Q)
    check("name_decisions.py wrote the answer into questions.md",
          b.get("status") == "answered" and b.get("answer") == f"cancel waiting reminders (dec.{DATE}.{SLICE_Q[2:]})", str(b))
    check("nothing is left to ask", not next_questions.pick(book, pm)["ready"] and not next_questions.pick(book, pm)["waiting"])
    try:
        save_answer.save(book, pm, SLICE_Q, WHO, DATE, pick="B")
        check("save refuses a slice question already carried in", False)
    except save_answer.Refused:
        check("save refuses a slice question already carried in", True)
    batch_tree = tree(root)

    root1, book1, pm1, _ = make_slice_book()
    for qid in order:
        answer_in_order(book1, pm1, [qid])
        carry_in.start(book1, pm1, size=1)
        run_slice_background(book1, pm1)
    one_tree = tree(root1)
    diff = sorted(k for k in set(batch_tree) | set(one_tree) if batch_tree.get(k) != one_tree.get(k))
    check("answering one at a time ends with the same files as one batch", not diff, str(diff[:5]))

    root2, book2, pm2, sdirs2 = make_slice_book()
    answer_in_order(book2, pm2, order)
    carry_in.start(book2, pm2, size=BATCH)
    res, _ = run_slice_background(book2, pm2, fault=("agent-decides", SLICE_Q))
    check("fault agent-decides on a slice question: it goes back to the PM",
          SLICE_Q in res["returned"] and "person's book decision" in res["returned"][SLICE_Q]["reason"], str(res["returned"]))
    check("fault agent-decides on a slice question: the other 4 are carried in", len(res["carried"]) == 4, str(res))
    check("a returned slice question is still open in questions.md",
          block_of(os.path.join(sdirs2[SLICE_Q], "questions.md"), SLICE_Q).get("status") == "open")
    check("a returned slice question is not a new question", SLICE_Q not in res["new_questions"], str(res))
    first = next_questions.pick(book2, pm2)["ready"][0]
    check("a returned slice question is asked again first, with its reason",
          first["id"] == SLICE_Q and first.get("reason"), str(first))
    answer_in_order(book2, pm2, [SLICE_Q])
    carry_in.start(book2, pm2, size=1)
    res, _ = run_slice_background(book2, pm2)
    check("the new slice answer is carried in", res["carried"] == [SLICE_Q] and not res["returned"], str(res))
    for r in (root, root1, root2):
        shutil.rmtree(r)


def statuses(sdirs, qid):
    return [(block_of(os.path.join(d, "questions.md"), qid).get("status"),
             block_of(os.path.join(d, "questions.md"), qid).get("answer")) for d in sdirs]


def pages_for(book, qid):
    """The decision pages in the book that answer the question."""
    out = []
    for n in sorted(os.listdir(os.path.join(book, "decisions"))):
        blocks = list(next_questions.md.fenced(open(os.path.join(book, "decisions", n)).read(), "decision"))
        if blocks and qid in next_questions.md.as_list(blocks[0][0].get("answers")):
            out.append(n)
    return out


def count_work():
    import importlib.util
    path = os.path.join(HERE, "..", "..", "doctor-prd", "scripts", "count_work.py")
    spec = importlib.util.spec_from_file_location("doctor_prd_count_work", path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def book_blocking(book):
    """write-prd's blocking check lines for the book, with --done."""
    r = run_scripts(os.path.join(HERE, "..", "..", "write-prd", "book", "scripts", "check.py"), book, "--done")
    return {x.split(" ")[0] + " " + x.split(" ", 3)[-1] for x in (r.stdout + r.stderr).splitlines()
            if " block " in x and " block 0 " not in x}


def same_id_in_two_slices():
    """Two Taskboard slices hold the same question id (ids are q.<thing>-<slug>). The answer is one PM row
    and one page with no slice: key, and every slice that holds the id reads it, a slice made later too.
    On PR 257 before this fix: the save wrote the answer into both copies (counted twice), a sent-back
    copy could get a second answer, and a slice made later asked it again."""
    keep_q = [(a, b) for a, b in RENAME_B if a != SLICE_Q]
    root, book, pm, _ = make_slice_book(keep_q)
    sa, sb = (os.path.join(root, "book-work", "slices", s) for s in (SLICE, SLICE_B))
    book_before = book_blocking(book)
    ready = [r["id"] for r in next_questions.pick(book, pm)["ready"]]
    check("same id in two slices: the PM sees it once", ready.count(SLICE_Q) == 1, str(ready))
    check("same id in two slices: its card names both slices",
          f"slices {SLICE}, {SLICE_B}" in question_card.card(book, SLICE_Q, pm=pm))
    save_answer.save(book, pm, SLICE_Q, WHO, DATE, pick="A")
    rows = [r["question"] for r in pm_questions.answer_rows(os.path.join(pm, "answers.md"))]
    check("same id in two slices: one answer is one answers.md row, and no copy in questions.md",
          rows == [SLICE_Q] and statuses((sa, sb), SLICE_Q) == [("open", "none")] * 2, str(rows))
    check("same id in two slices: one answer counts once in questions asked (planted)",
          count_work().questions_asked(os.path.join(root, "book-work")) == 1,
          str(count_work().questions_asked(os.path.join(root, "book-work"))))
    nxt = next_questions.pick(book, pm)
    check("same id in two slices: it is not asked again", SLICE_Q not in [r["id"] for r in nxt["ready"]], str(nxt["ready"]))
    check("same id in two slices: it waits once, and is never held behind itself",
          nxt["waiting"].count(SLICE_Q) == 1 and SLICE_Q not in [h["id"] for h in nxt["held"]], str(nxt))
    batch = carry_in.start(book, pm, size=1)
    run = next_questions.read_state(pm)["running"]
    check("same id in two slices: one answer fills a batch of 1", batch is not None and run["ids"] == [SLICE_Q], str(run))
    text = carry_in.brief(book, pm, batch)
    check("same id in two slices: the brief names both slices and runs each slice's steps once",
          f"Slices that hold it: {SLICE}, {SLICE_B}" in text
          and all(text.count(f"check.py {d} ") == 1 and text.count(f"name_decisions.py {d} ") == 1 for d in (sa, sb)), text)
    res, ran = run_slice_background(book, pm)
    did = f"dec.{DATE}.{SLICE_Q[2:]}"
    check("same id in two slices: one page answers it, and the answer is carried in",
          res["carried"] == [SLICE_Q] and not res["returned"] and ran == [sa, sb] and pages_for(book, SLICE_Q) == [did + ".md"],
          str(res) + str(pages_for(book, SLICE_Q)))
    check("same id in two slices: both slices read the one answer",
          statuses((sa, sb), SLICE_Q) == [("answered", f"cancel waiting reminders ({did})")] * 2, str(statuses((sa, sb), SLICE_Q)))
    check("same id in two slices: both slices pass check.py", not slice_blocking(book, sa) and not slice_blocking(book, sb),
          str(slice_blocking(book, sa)[:2] + slice_blocking(book, sb)[:2]))
    check("same id in two slices: nothing waits after", SLICE_Q not in next_questions.pick(book, pm)["waiting"])
    new = sorted(x for x in book_blocking(book) - book_before if x.split(" ")[0] in ("K47", "D3"))
    check("same id in two slices: write-prd's book check takes the PM row and the page (K47, D3)", not new, str(new))

    sc = os.path.join(root, "book-work", "slices", SLICE + "-c")       # a slice made later, with the same id
    copy_slice(os.path.join(MD_FIX, SLICE), sc, book, [(SLICE, SLICE + "-c"), ("dec.2026-10-18.archive-", "dec.2026-10-18.c-archive-"),
                                                       ("q.archive-while-sending", "q.archive-while-sending-c"),
                                                       ("q.project-archive-dialog", "q.project-archive-dialog-c")])
    nxt = next_questions.pick(book, pm)
    check("a slice made later with the same id: it is not asked (planted)",
          SLICE_Q not in [r["id"] for r in nxt["ready"]] + nxt["waiting"] + nxt["returned"], str(nxt))
    try:
        save_answer.save(book, pm, SLICE_Q, WHO, DATE, pick="B")
        check("a slice made later with the same id: save refuses a second answer", False)
    except save_answer.Refused:
        check("a slice made later with the same id: save refuses a second answer", True)
    run_scripts(os.path.join(next_questions.MD_SCRIPTS, "name_decisions.py"), sc, "--book", book)
    check("a slice made later with the same id: its make-decisions run reuses the one page",
          statuses((sc,), SLICE_Q) == [("answered", f"cancel waiting reminders ({did})")] and not slice_blocking(book, sc),
          str(statuses((sc,), SLICE_Q)) + str(slice_blocking(book, sc)[:3]))
    shutil.rmtree(root)

    root, book, pm, _ = make_slice_book(keep_q)
    sa, sb = (os.path.join(root, "book-work", "slices", s) for s in (SLICE, SLICE_B))
    save_answer.save(book, pm, SLICE_Q, WHO, DATE, pick="A")
    carry_in.start(book, pm, size=1)
    res, _ = run_slice_background(book, pm, fault=("skip-steps", None))
    check("sent back: the one answer goes back, and no copy in questions.md holds an answer",
          SLICE_Q in res["returned"] and statuses((sa, sb), SLICE_Q) == [("open", "none")] * 2, str(res))
    first = next_questions.pick(book, pm)["ready"][0]
    check("sent back: it is asked again once, with its reason", first["id"] == SLICE_Q and first.get("reason")
          and [r["id"] for r in next_questions.pick(book, pm)["ready"]].count(SLICE_Q) == 1, str(first))
    save_answer.save(book, pm, SLICE_Q, WHO, DATE, pick="B")
    carry_in.start(book, pm, size=1)
    res, _ = run_slice_background(book, pm, fault=("old-quote", SLICE_Q))
    check("fault: the page still quotes the first answer: it goes back (planted)",
          SLICE_Q in res["returned"] and "quotes its answers.md row" in res["returned"][SLICE_Q]["reason"], str(res))
    save_answer.save(book, pm, SLICE_Q, WHO, DATE, pick="B")
    carry_in.start(book, pm, size=1)
    res, _ = run_slice_background(book, pm)
    did = f"dec.{DATE}.{SLICE_Q[2:]}"
    check("sent back and answered again: it is carried in, with one page", res["carried"] == [SLICE_Q]
          and pages_for(book, SLICE_Q) == [did + ".md"], str(res) + str(pages_for(book, SLICE_Q)))
    check("sent back and answered again: every slice reads the new answer only, never two (planted)",
          statuses((sa, sb), SLICE_Q) == [("answered", f"still send waiting reminders ({did})")] * 2,
          str(statuses((sa, sb), SLICE_Q)))
    check("sent back and answered again: it counts once in questions asked",
          count_work().questions_asked(os.path.join(root, "book-work")) == 1)
    shutil.rmtree(root)

    root, book, pm, _ = make_slice_book(keep_q)
    save_answer.save(book, pm, SLICE_Q, WHO, DATE, pick="A")
    carry_in.start(book, pm, size=1)
    res, _ = run_slice_background(book, pm, fault=("page-per-slice", SLICE_Q))
    check("fault: one page per slice, each with its slice key: it goes back (planted)",
          SLICE_Q in res["returned"] and "person's book decision" in res["returned"][SLICE_Q]["reason"], str(res))
    shutil.rmtree(root)

    for old in ("one folder", "a list of folders"):    # a batch file an older version started
        root, book, pm, _ = make_slice_book(keep_q)
        sa, sb = (os.path.join(root, "book-work", "slices", s) for s in (SLICE, SLICE_B))
        next_questions.write_state(pm, {"returned": {}, "running": {
            "ids": [SLICE_Q], "lines": {}, "answers": {}, "slices": {SLICE_Q: sa if old == "one folder" else [sa, sb]},
            "open_before": [SLICE_Q], "started": "2026-10-29T10:00:00"}})
        res = carry_in.check(book, pm)
        check(f"a batch an older version started still reads (slices: {old}); with no page it goes back",
              res["returned"].get(SLICE_Q, {}).get("reason", "").count("person's book decision") == 2
              and next_questions.read_state(pm)["running"] is None, str(res))
        shutil.rmtree(root)


def main():
    old, new, later = old_flow(), new_flow(), new_flow(stay=False)
    o, n = old["state"], new["state"]
    print(f"\nold flow: {old['clock']:.0f} min in total, {old['waited']:.0f} min of it waiting")
    print(f"new flow, as I go: all 40 first questions answered at {new['first_pass'][0]:.0f} min, "
          f"{new['first_pass'][1]:.0f} min of it waiting; {new['clock']:.0f} min in total with the 6 new "
          f"questions, {new['waited']:.0f} min of it waiting for them")
    print(f"new flow, after the session: {later['clock'] - later['away']:.0f} min in the chat, 0 min waiting; "
          f"{later['away']:.0f} min away while the runs finish")
    per = sorted(new["script_seconds"])
    print(f"new flow script time per answer (next card + save): median {per[len(per) // 2] * 1000:.0f} ms, "
          f"slowest {per[-1] * 1000:.0f} ms, over {len(per)} answers\n")

    check("40 questions at the start", len(pm_questions.collect(make_book()[1], "/nonexistent")[0]) == 40)
    check("both flows answer every question, new ones too", not o["open"] and not n["open"], f"{o['open']} {n['open']}")
    check("both flows answer the same 46 questions", o["answered"] == n["answered"] and len(n["answered"]) == 46,
          f"{len(o['answered'])} vs {len(n['answered'])}")
    check("both flows find the same 6 new questions", o["new"] == n["new"] and len(n["new"]) == 6, f"{o['new']} {n['new']}")
    check("both flows decide the same 39 rules", o["decided"] == n["decided"] and len(n["decided"]) == 39,
          f"{len(o['decided'])} vs {len(n['decided'])}")
    check("both flows write the same 8 decision pages, each by the PM", o["decisions"] == n["decisions"]
          and len(n["decisions"]) == 8 and all(d.startswith(WHO) for d in n["decisions"]))
    check("the PM answers 46 times, each question once", new["saves"] == 46, str(new["saves"]))
    check("no question shown while a saved answer blocks the same rule", not new["blocked"], str(new["blocked"]))
    check("the PM waits less in the new flow", new["waited"] < old["waited"], f"{new['waited']} vs {old['waited']}")
    check("the PM answers all 40 first questions with no wait", new["first_pass"][1] == 0, str(new["first_pass"]))
    check("'after the session' ends with the same book", later["state"] == n)
    check("'after the session' never makes the PM wait", later["waited"] == 0)
    check("each save plus next card is under 1 second", max(new["script_seconds"]) < 1.0)
    faults()
    slice_questions()
    same_id_in_two_slices()
    print(f"\n{len(FAILS)} failed" if FAILS else "\nall passed")
    return 1 if FAILS else 0


if __name__ == "__main__":
    sys.exit(main())
