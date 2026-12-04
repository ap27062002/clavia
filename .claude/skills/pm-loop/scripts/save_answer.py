#!/usr/bin/env python3
"""Save one PM answer in about a second, with no agent, and print the next card.

    python3 save_answer.py --book <book> --pm <work>/pm --id q.<id> (--pick A | --own-words "...")
                           --who "<pm name>" --date <yyyy-mm-dd> [--skip q.a,q.b] [--show-next]

Every answer becomes one row of `<book>/data/answers.json`, written through write-prd's data.py:
`ans.<q id>`, with question, level, answer, by and date. An older answer to the same question keeps its
words under `ans.<q id>.<n>`. A book question's and a slice question's alike (a slice
question is a one-way door in a slice's `questions.md`). Nothing else is touched: no book page and no
`questions.md`. So one question has one answer, in one place, even when two slices hold its id.
The background run (`carry_in.py`) carries it in later. A later row for the same question wins.

Refuses, and writes nothing, when:
- neither the book nor a slice's questions.md has an open question with that id (a slice question
  a person's decision already answers is not open);
- the question is in the batch the background run has now (its answer is being carried in);
- `--pick` names no option, or both or neither of `--pick` and `--own-words` are given;
- `--who` is empty or the word `agent`: a person answers, never an agent;
- product-book.json names `people`, and `--who` is in none of the question's groups (`groups.py`).
With `--show-next`, the next card is one of the groups `--who` is in, when people are named.
"""
import argparse
import os
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, HERE)
import groups  # noqa: E402
import next_questions  # noqa: E402
import question_card  # noqa: E402
import data  # noqa: E402  (write-prd)
import levels  # noqa: E402  (write-prd)
from parse import parse  # noqa: E402


class Refused(Exception):
    pass


def answer_text(q, pick, own_words):
    if bool(pick) == bool(own_words):
        raise Refused("give --pick or --own-words, one of them")
    if own_words:
        return own_words.strip()
    for letter, _shown, alone in question_card.options(q):
        if letter == pick.strip().upper():
            return alone
    raise Refused(f"{pick} is not one of the options")


def save(book, pm, qid, who, date, pick=None, own_words=None, B=None):
    B = B or parse(book)
    q = B["questions"].get(qid)
    if not q:
        q = next((i["q"] for i in next_questions.slice_items(book, pm, B) if i["id"] == qid), None)
    elif q.get("status", "").strip() != "open":
        q = None
    if not q:
        raise Refused(f"{qid} is not an open question in the book or a slice's questions.md")
    if not who.strip() or who.strip().lower() == "agent":
        raise Refused("--who must name the person who answered")
    reason = groups.may_answer(groups.load(book), q, who)
    if reason:
        raise Refused(reason)
    running = (next_questions.read_state(pm)["running"] or {}).get("ids", [])
    if qid in running:
        raise Refused(f"{qid} is being carried in now; answer it again after that run")
    text = answer_text(q, pick, own_words)
    rid = f"ans.{qid}"
    mine = [r for r in data.load(book, "answers") if r["question"] == qid]
    old = next((r for r in mine if r["id"] == rid), None)
    if old:
        data.set_row(book, "answers", dict(old, id=f"{rid}.{len(mine)}"))
    data.set_row(book, "answers", {"id": rid, "question": qid, "level": levels.question_level(q),
                                   "answer": text, "by": who.strip(), "date": date})
    return text


def main(argv=None):
    ap = argparse.ArgumentParser(description="Save one PM answer and print the next card.")
    ap.add_argument("--book", required=True)
    ap.add_argument("--pm", required=True)
    ap.add_argument("--id", required=True)
    ap.add_argument("--pick")
    ap.add_argument("--own-words")
    ap.add_argument("--who", required=True)
    ap.add_argument("--date", required=True)
    ap.add_argument("--skip", default="")
    ap.add_argument("--show-next", action="store_true")
    a = ap.parse_args(argv)
    B = parse(a.book)
    try:
        text = save(a.book, a.pm, a.id, a.who, a.date, a.pick, a.own_words, B)
    except Refused as e:
        print(f"refused: {e}")
        return 1
    print(f"saved: {a.id} = {text}")
    if a.show_next:
        skip = [s.strip() for s in a.skip.split(",") if s.strip()]
        nxt = next_questions.pick(a.book, a.pm, skip, only=groups.groups_of_person(groups.load(a.book), a.who) or None)
        print(f"waiting to carry in: {len(nxt['waiting'])}; held: {len(nxt['held'])}; ready: {nxt['ready_count']}")
        if nxt["ready"]:
            first = nxt["ready"][0]
            if first.get("reason"):
                print(f"asked again, because: {first['reason']}")
            print()
            print(question_card.card(a.book, first["id"], B, a.pm))
        else:
            print("no question is ready now")
    return 0


if __name__ == "__main__":
    sys.exit(main())
