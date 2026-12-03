#!/usr/bin/env python3
"""Hands a batch of saved PM answers to one background run, and checks the run carried each one in.

    python3 carry_in.py start --book <book> --pm <work>/pm [--size 5] [--all]
    python3 carry_in.py check --book <book> --pm <work>/pm

`start` takes the saved answers not yet carried in: rows of `<book>/data/answers.json` whose question is
still open, in the book or in a slice's questions.md, oldest first. One question is one answer, even
when two slices hold its id. It starts a batch only when there are `--size` of them, or with `--all`
(the PM said "done"). Only one run at a time: it refuses while a batch is running. It writes the
batch to `<pm>/carry-in.json` and prints the brief for the run (`agents/carry-in.md`).

`check` reads the book after the run and, for each answer in the batch, checks that:
1. the question is `status: answered`, and its `answer` quotes its row: the words of a
   `pm:answers.md "<words>"` citation are in the `answer` of its `<book>/data/answers.json` row;
2. no rule or row still waits on it (write-prd's K50, for this question only);
3. a one-way door has a decision page that `answers:` it, decided by a person, never `agent`.
For a slice question it checks there is one person's book decision for it: a page with no `slice:`
key, `status: agreed`, that quotes the batch's row (`pm:answers.md "<words>"`, make-decisions'
`pm_answered`). Every slice that holds the question reuses that page, so for each one it checks
make-decisions' `check.py` has no blocking line that names the question or the page. `check.py` runs
once per slice in the batch.
An answer that fails goes back to the PM with the reason (`next_questions.py` shows it first). Nothing
is written back into a file: the PM's next row for the question is the new answer.
It also lists every question that is open now and was not open when the batch started: the new
questions the run found. Then the batch is closed, so the next one can start.
"""
import argparse
import datetime
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, HERE)
import next_questions  # noqa: E402
import md  # noqa: E402
from parse import SRC, parse  # noqa: E402

CARD = os.path.join(os.path.dirname(HERE), "agents", "carry-in.md")


class Refused(Exception):
    pass


def open_ids(book, pm, B):
    """Every open question now: the book's, and the slices' questions.md ones."""
    ids = {q for q, d in B["questions"].items() if q and d.get("status", "").strip() == "open"}
    ids |= {i["id"] for i in next_questions.slice_items(book, pm) if not i["row"]}
    return sorted(ids)


def start(book, pm, size=5, all_=False, only=None):
    """`only`: carry in just these question ids (a carry-in-loop ticket's list), when they wait."""
    state = next_questions.read_state(pm)
    if state["running"]:
        raise Refused(f"a batch is running: {state['running']['ids']}. Run `carry_in.py check` first")
    items, _ = next_questions.all_items(book, pm)
    waiting = [i for i in items if i["row"] and not next_questions.is_returned(i, state)
               and (only is None or i["id"] in only)]
    waiting.sort(key=lambda i: (i["row"]["date"], i["id"]))
    if not waiting or (len(waiting) < size and not all_):
        return None
    batch = waiting if all_ else waiting[:size]
    B = parse(book)
    state["running"] = {
        "ids": [i["id"] for i in batch],
        "answer_counts": {i["id"]: i["row"]["n_answers"] for i in batch},
        "answers": {i["id"]: i["row"]["answer"] for i in batch},
        "open_before": open_ids(book, pm, B),
        "started": datetime.datetime.now().isoformat(timespec="seconds"),
    }
    next_questions.write_state(pm, state)
    return batch


def brief(book, pm, batch):
    lines = [f"Read {CARD} and follow it exactly.", f"Book: {book}. PM folder: {pm}."]
    in_book = [i for i in batch if not i.get("slices")]
    if in_book:
        lines.append("Book answers to carry in:")
    for i in in_book:
        r = i["row"]
        lines.append(f"- {i['id']} ({i['door']}), {r['id']}, {r['by']}, {r['date']}: "
                     f"\"{r['answer']}\". Question in {i['q']['_file']}.")
    in_slices = [i for i in batch if i.get("slices")]
    if in_slices:
        lines.append("Slice answers to carry in (one person's book decision per question, no slice: key):")
    for i in in_slices:
        r = i["row"]
        lines.append(f"- {i['id']} (one-way), {r['id']}, person: {r['by']}, {r['date']}: "
                     f"\"{r['answer']}\". Question in {i['q']['_file']}. Slices that hold it: {', '.join(i['slices'])}.")
    dirs = sorted({d for i in in_slices for d in i["slice_dirs"]})
    if dirs:
        lines.append("Then, once per slice:")
    for sdir in dirs:
        lines.append(f"- python3 {os.path.join(next_questions.MD_SCRIPTS, 'name_decisions.py')} {sdir} --book {book}")
        lines.append(f"  then: python3 {os.path.join(next_questions.MD_SCRIPTS, 'check.py')} {sdir} --book {book}")
    lines.append(f"When done, run: python3 {os.path.join(HERE, 'carry_in.py')} check --book {book} --pm {pm}")
    return "\n".join(lines)


def problems(B, qid, row_answer):
    """Why book question qid is not carried into the book yet, as a list (empty when it is).
    row_answer None skips the quote check: `answer.py record` asks this with no data/answers.json row."""
    q = B["questions"].get(qid, {})
    out = []
    if q.get("status", "").strip() != "answered":
        return ["the question is still open in the book"]
    if row_answer is not None and not any(m["alias"] == "pm" and m["path"] == "answers.md" and m["quote"] in row_answer
               for m in SRC.finditer(q.get("answer", ""))):
        out.append('its answer does not quote its row: pm:answers.md "<words from the answer cell>"')
    for rid, d in sorted(B["rules"].items()):
        qs = md.as_list(d.get("questions"))
        if qid in qs and d.get("status") in ("unknown", "conflict") and all(
                B["questions"].get(x, {}).get("status") == "answered" for x in qs):
            out.append(f"rule {rid} is still {d['status']}")
    for k, r in sorted(list(B["ripple"].items()) + list(B["partway"].items())):
        if r.get("rule", "").strip() == qid and r.get("answer", "").strip() == "unknown":
            out.append(f"row {k} is still unknown")
    if q.get("door", "").strip() == "one-way":
        pages = [d for d in B["decisions"].values() if qid in md.as_list(d.get("answers"))]
        if not any((d.get("decided_by") or "").strip() not in ("", "agent") for d in pages):
            out.append("a one-way door needs a decision page decided by a person")
    return out


def quotes(d, words):
    """The page quotes the PM row whose answer cell is words: pm:<file> "<part of words>"."""
    return any(m["alias"] == "pm" and m["quote"] in words for m in SRC.finditer(d["text"]))


def slice_problems(book, pm, run, qids, B):
    """{q id: [problem]} for the slice questions of one batch. make-decisions' check.py runs once per slice."""
    mdc, mdcheck = next_questions.make_decisions()
    dec_dir = os.path.join(book, "decisions")
    holders = next_questions.slice_folders(pm)
    lines, decs = {}, {}
    for sdir in sorted({d for q in qids for d in holders.get(q, [])}):
        standing = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(sdir))), "notes", "defaults-used.md")
        lines[sdir] = [x for _cid, blocking, _n, items in mdcheck.run(sdir, book, dec_dir,
                                                                      standing_path=standing if os.path.exists(standing) else None)
                       if blocking for x in items]
        decs[sdir] = next_questions.slice_decisions(mdc, sdir, dec_dir, B)
    out = {}
    for qid in qids:
        bad = [] if holders.get(qid) else ["no slice's questions.md holds it now"]
        row = run.get("answers", {}).get(qid)
        for sdir in holders.get(qid, []):
            mine = [d for d in decs[sdir] if qid in md.as_list(d["block"].get("answers"))]
            if row is None:   # a batch an older version started: its run wrote one page per slice
                sid = mdc.slice_id_of(sdir, md.front_matter(mdc.read(os.path.join(sdir, "questions.md"))))
                ok = next_questions.answered_by_person(mine, qid, sid, mdc)
            else:
                ok = any(d["reused"] and quotes(d, row) for d in mine)
            if not ok:
                bad.append(f"{os.path.basename(sdir)}: no person's book decision (no slice: key, status: agreed) "
                           "quotes its answers.md row")
            names = [qid] + [d["fm"].get("id") or d["block"].get("id", "") for d in mine]
            bad += [f"{os.path.basename(sdir)}: check.py: {x}" for x in lines[sdir]
                    if any(re.search(rf"(?<![\w.-]){re.escape(n)}(?![\w-])", x) for n in names if n)]
        if bad:
            out[qid] = bad
    return out


def check(book, pm):
    state = next_questions.read_state(pm)
    run = state["running"]
    if not run:
        raise Refused("no batch is running")
    B = parse(book)
    # a question the book does not hold is a slice question (a batch an older version started also
    # names its slice folders under "slices"; the folders are found again from the question id)
    in_slice = slice_problems(book, pm, run, [q for q in run["ids"] if q not in B["questions"]], B)
    carried, returned = [], {}
    for qid in run["ids"]:
        if qid in B["questions"]:
            bad = problems(B, qid, run.get("answers", {}).get(qid, ""))
        else:
            bad = in_slice.get(qid, [])
        if bad:
            returned[qid] = {"reason": "; ".join(bad), "after_answers": run["answer_counts"].get(qid)}
        else:
            carried.append(qid)
            state["returned"].pop(qid, None)
    state["returned"].update(returned)
    before = set(run["open_before"])
    new = [q for q in open_ids(book, pm, B) if q not in before and q not in returned]
    state["running"] = None
    next_questions.write_state(pm, state)
    return {"carried": carried, "returned": returned, "new_questions": new}


def main(argv=None):
    ap = argparse.ArgumentParser(description="Start or check one background carry-in run.")
    ap.add_argument("step", choices=["start", "check"])
    ap.add_argument("--book", required=True)
    ap.add_argument("--pm", required=True)
    ap.add_argument("--size", type=int, default=5)
    ap.add_argument("--all", action="store_true", help="carry in every saved answer (the PM said done)")
    a = ap.parse_args(argv)
    try:
        if a.step == "start":
            batch = start(a.book, a.pm, a.size, a.all)
            if batch is None:
                print("not yet: fewer saved answers than --size")
                return 0
            print(brief(a.book, a.pm, batch))
            return 0
        res = check(a.book, a.pm)
    except Refused as e:
        print(f"refused: {e}")
        return 1
    print(json.dumps(res, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
