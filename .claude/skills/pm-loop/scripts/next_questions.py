#!/usr/bin/env python3
"""The questions the PM can answer now, picked by a script, so the PM never waits for an agent.

    python3 next_questions.py --book <book> --pm <work>/pm [--skip q.a,q.b] [--limit 3]

A question is one of two kinds:
- a book question: an open `question` block in the book. Its answer is a row in `<book>/data/answers.json`
  (write-prd step 4's file). It waits until the background run gives the question `status: answered`.
- a slice question: a one-way door in `<work>/slices/<slice-id>/questions.md` (make-decisions), where
  `<work>` is the folder that holds `<pm>`. Its answer is a row in `<book>/data/answers.json` too. It waits until
  a person's book decision answers it: a decision page with no `slice:` key that quotes that row
  (make-decisions' `slice_decisions`, "reused"). Such a page answers it for every slice that holds it,
  so a slice made later never asks it again.

It prints JSON:
- `returned`: questions the background run could not carry in, with the reason. Asked again first.
- `ready`: open questions with no waiting answer that no waiting answer touches, in the order to ask:
  `main` before `edge`, then one-way doors first, then taking turns across features (the thing, or the
  slice, when no home feature is known), so one feature never fills the queue (write-prd's `levels.py`).
- `later`: open questions whose level is not open yet: `edge` questions of a feature still at depth small.
- `open_main_by_feature`: open `main` questions per home feature, asked or not, so /next-step knows
  when a feature's main part is done.
- `by_group`: how many returned and ready questions each group answers (`groups.py`). With `--group`,
  `returned` cards and `ready` hold only the questions whose answering group is one of those named.
- `held`: open questions that block a row a waiting answer also blocks. That answer may change
  them, so they wait until it is carried in.
- `waiting`: answers saved and not yet carried in. `running`: the batch the background run has now.

One question id is one question for the PM, even when two slices' questions.md hold it (ids are
`q.<thing>-<slug>`, so two slices of one thing can raise the same one). It is one item, with every
slice that holds it, one answer row and one decision page.

Two questions touch when their `blocks:` lists share an id. Questions on different rows go on:
the old flow already let the PM answer 5 at once before any was carried in, and an answer that
clashes with one carried in first comes back to the PM (`carry_in.py check`).

Reads the book with write-prd's own readers (`parse.py`, `pm_questions.py`), and questions.md
with make-decisions' own (`read_questions`, `slice_decisions`), never a second one.
"""
import argparse
import glob
import importlib.util
import json
import os
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
BOOK_SCRIPTS = os.path.normpath(os.path.join(HERE, "..", "..", "write-prd", "book", "scripts"))
if BOOK_SCRIPTS not in sys.path:
    sys.path.insert(0, BOOK_SCRIPTS)
import md  # noqa: E402
import pm_questions  # noqa: E402
from parse import parse  # noqa: E402
import levels  # noqa: E402
sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
import groups  # noqa: E402

MD_SCRIPTS = os.path.normpath(os.path.join(HERE, "..", "..", "make-decisions", "scripts"))
STATE_FILE = "carry-in.json"   # the one run in progress, and the answers it returned
_MD = {}


def make_decisions():
    """make-decisions' `common.py` and `check.py`, loaded under their own names.
    pm-loop has a `common.py` too, so a plain `import common` could load the wrong one."""
    if _MD:
        return _MD["common"], _MD["check"]
    saved = sys.modules.pop("common", None)
    try:
        for name in ("common", "check"):
            spec = importlib.util.spec_from_file_location(f"make_decisions_{name}", os.path.join(MD_SCRIPTS, f"{name}.py"))
            mod = importlib.util.module_from_spec(spec)
            if name == "common":
                sys.modules["common"] = mod   # check.py says `from common import ...`
            spec.loader.exec_module(mod)
            _MD[name] = mod
    finally:
        sys.modules.pop("common", None)
        if saved is not None:
            sys.modules["common"] = saved
    return _MD["common"], _MD["check"]


def work_of(pm):
    return os.path.dirname(os.path.abspath(pm))


def slice_folders(pm):
    """{q id: [slice folder]}: every slice whose questions.md holds the question, any status."""
    mdc, _ = make_decisions()
    out = {}
    for path in sorted(glob.glob(os.path.join(work_of(pm), "slices", "*", "questions.md")), key=os.path.dirname):
        for qid in mdc.read_questions(path):
            out.setdefault(qid, []).append(os.path.dirname(path))
    return out


def slice_decisions(mdc, sdir, dec_dir, B):
    """make-decisions' list of the slice's decision pages. A slice made before its cases step has no
    cases.md and no decision pages yet, so its list is empty."""
    if not os.path.exists(os.path.join(sdir, "cases.md")):
        return []
    return mdc.slice_decisions(sdir, dec_dir, B)


def answered_by_person(decs, qid, sid, mdc):
    """A page of the slice's list answers the question for a person: a person's book decision (reused),
    or, from before one page per question, the slice's own page decided by a person."""
    return any(qid in md.as_list(d["block"].get("answers")) and (
        d["reused"] or (d["block"].get("slice", "").strip() == sid
                        and mdc.PERSON.match(d["block"].get("decided_by", "").strip())))
        for d in decs)


def slice_items(book, pm, B=None):
    """The slice questions not carried in yet, one item per question id: those no person's decision
    answers yet, and those the background run sent back. Same shape as `pm_questions.collect`'s items,
    plus `slices` and `slice_dirs` (every slice that holds it). `row` is its newest answer row."""
    mdc, _ = make_decisions()
    B = B if B is not None else parse(book)
    pages = levels.feature_pages(B)
    rows = pm_questions.last_answers(B)
    returned = read_state(pm)["returned"]
    dec_dir = os.path.join(book, "decisions")
    items, decs = {}, {}
    for qid, dirs in slice_folders(pm).items():
        for sdir in dirs:
            path = os.path.join(sdir, "questions.md")
            b = dict(mdc.read_questions(path)[qid]["block"])
            if b.get("status", "").strip() not in ("open", "answered"):
                continue
            sid = mdc.slice_id_of(sdir, md.front_matter(mdc.read(path)))
            if sdir not in decs:
                decs[sdir] = slice_decisions(mdc, sdir, dec_dir, B)
            if qid not in returned and answered_by_person(decs[sdir], qid, sid, mdc):
                continue
            if qid not in items:
                b["_file"] = path
                items[qid] = {"id": qid, "q": b, "door": "one-way" if b.get("door", "").strip() == "one-way" else "two-way",
                              "slices": [], "slice_dirs": [], "row": rows.get(qid), **pm_questions.level_keys(B, b, pages)}
            items[qid]["slices"].append(sid)
            items[qid]["slice_dirs"].append(sdir)
    return list(items.values())


def all_items(book, pm, B=None):
    """Book questions (write-prd's `collect`), then slice questions whose id the book does not use.
    A slice question the book already holds, open or answered, is the book's: the book's answer settles it,
    and `save_answer.py` refuses a second one. B is the parsed book, when the caller already has it."""
    B = B if B is not None else parse(book)
    items, titles = pm_questions.collect(book, B)
    seen = {i["id"] for i in items} | set(B["questions"])
    return items + [i for i in slice_items(book, pm, B) if i["id"] not in seen], titles


def read_state(pm):
    path = os.path.join(pm, STATE_FILE)
    if not os.path.exists(path):
        return {"running": None, "returned": {}}
    with open(path) as f:
        state = json.load(f)
    state.setdefault("running", None)
    state.setdefault("returned", {})
    return state


def write_state(pm, state):
    os.makedirs(pm, exist_ok=True)
    with open(os.path.join(pm, STATE_FILE), "w") as f:
        json.dump(state, f, indent=2, sort_keys=True)
        f.write("\n")


def blocked_ids(q):
    return set(md.as_list(q.get("blocks")))


def is_returned(item, state):
    """A returned question stays returned until the PM saves a new answer after it: the question has more
    answer rows than when it was returned."""
    r = state["returned"].get(item["id"])
    if not r:
        return False
    return not item["row"] or item["row"]["n_answers"] <= (r.get("after_answers") or 0)


def ask_order(ready):
    """`main` before `edge`, then one-way doors before two-way ones. Inside each group, take turns
    across features: the first question of each feature, then the second of each, and so on. Inside
    one feature, the book's own order (part, thing, id) stays."""
    out = []
    for level in levels.LEVELS:
        for door in ("one-way", "two-way"):
            turns = {}
            for i in ready:
                if i["level"] == level and i["door"] == door:
                    turns.setdefault(i.get("feature") or i.get("thing") or (i.get("slices") or [""])[0], []).append(i)
            queues = list(turns.values())
            while queues:
                out += [q.pop(0) for q in queues]
                queues = [q for q in queues if q]
    return out


def pick(book, pm, skip=(), limit=None, only=None, B=None):
    """`only`: group names; keep only the returned and ready questions those groups answer first.
    B is the parsed book, when the caller already has it (book_site.py does)."""
    items, _titles = all_items(book, pm, B)
    app = groups.app_groups(groups.load(book))
    for i in items:
        i["group"] = groups.question_groups(i["q"], app)[0]
    state = read_state(pm)
    running = set((state["running"] or {}).get("ids", []))
    returned, waiting, open_ = [], [], []
    for i in items:
        if is_returned(i, state):
            returned.append(i)
        elif i["row"]:
            waiting.append(i)
        else:
            open_.append(i)
    wait_blocks = [(w["id"], blocked_ids(w["q"])) for w in waiting]
    ready, held, later = [], [], []
    for i in open_:
        if i["id"] in skip:
            continue
        if not i["open"]:
            later.append(i["id"])
            continue
        mine = blocked_ids(i["q"])
        on = [wid for wid, g in wait_blocks if g & mine]
        if on:
            held.append({"id": i["id"], "waits_on": on})
        else:
            ready.append(i)
    ready = ask_order(ready)
    open_main_by_feature = {}
    for i in returned + open_:
        if i["level"] == "main" and i.get("feature"):
            open_main_by_feature[i["feature"]] = open_main_by_feature.get(i["feature"], 0) + 1
    returned = [i for i in returned if i["id"] not in skip]
    by_group = {}
    for i in returned + ready:
        by_group[i["group"]] = by_group.get(i["group"], 0) + 1
    if only:
        returned = [i for i in returned if i["group"] in only]
        ready = [i for i in ready if i["group"] in only]
    shown = [{"id": i["id"], "group": i["group"], "reason": state["returned"][i["id"]]["reason"]} for i in returned]
    shown += [dict({"id": i["id"], "door": i["door"], "level": i["level"], "group": i["group"]},
                   **({"slices": i["slices"]} if i.get("slices") else {}))
              for i in ready]
    return {
        "returned": [r["id"] for r in returned],
        "ready": shown if limit is None else shown[:limit],
        "ready_count": len(shown),
        "held": held,
        "later": later,
        "by_group": by_group,
        "open_main_by_feature": open_main_by_feature,
        "waiting": [w["id"] for w in waiting],
        "running": sorted(running),
        "skipped": sorted(set(skip)),
    }


def main(argv=None):
    ap = argparse.ArgumentParser(description="List the questions the PM can answer now.")
    ap.add_argument("--book", required=True)
    ap.add_argument("--pm", required=True, help="the pm folder, usually <work>/pm")
    ap.add_argument("--skip", default="", help="question ids the PM said 'not now' to, comma separated")
    ap.add_argument("--limit", type=int, default=None)
    ap.add_argument("--group", default="", help="only the questions these groups answer, comma separated")
    a = ap.parse_args(argv)
    skip = [s.strip() for s in a.skip.split(",") if s.strip()]
    only = [g.strip() for g in a.group.split(",") if g.strip()] or None
    print(json.dumps(pick(a.book, a.pm, skip, a.limit, only), indent=2))


if __name__ == "__main__":
    main()
