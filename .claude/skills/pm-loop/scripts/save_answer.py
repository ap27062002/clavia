#!/usr/bin/env python3
"""Save one PM answer in about a second, with no agent, and print the next card.

    python3 save_answer.py --book <book> --pm <work>/pm --id q.<id> (--pick A | --own-words "...")
                           --who "<pm name>" --date <yyyy-mm-dd> [--skip q.a,q.b] [--show-next]

A book question's answer becomes one row in `<pm>/answers.md`, write-prd step 4's own file:
`| q.<id> | <who> | <date> | <answer> |`. The book is not touched.
A slice question's answer goes in its block in `<work>/slices/<slice-id>/questions.md`, the way
make-decisions says: `status: answered`, `answer: <answer> (person: <who>, <date>)`.
The background run (`carry_in.py`) carries either in later.

Refuses, and writes nothing, when:
- neither the book nor a slice's questions.md has an open question with that id;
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
import pm_questions  # noqa: E402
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


def open_slice_question(book, pm, qid):
    for i in next_questions.slice_items(book, pm):
        if i["id"] == qid and not i["row"]:
            return i
    return None


def save(book, pm, qid, who, date, pick=None, own_words=None, B=None):
    B = B or parse(book)
    q = B["questions"].get(qid)
    item = None if q else open_slice_question(book, pm, qid)
    if item:
        q = item["q"]
    elif not q or q.get("status", "").strip() != "open":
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
    if item:
        mdc, _ = next_questions.make_decisions()
        path = item["q"]["_file"]
        with open(path) as f:
            body = f.read()
        words = text.replace("\n", " ")
        with open(path, "w") as f:
            f.write(mdc.set_question(body, qid, "answered", f"{words} (person: {who.strip()}, {date})"))
        return text
    os.makedirs(pm, exist_ok=True)
    path = os.path.join(pm, "answers.md")
    if not os.path.exists(path):
        with open(path, "w") as f:
            f.write(pm_questions.ANSWERS_START)
    with open(path) as f:
        body = f.read()
    cells = [qid, who.strip(), date, text]
    row = "| " + " | ".join(c.replace("|", "\\|").replace("\n", " ") for c in cells) + " |\n"
    with open(path, "a") as f:
        if body and not body.endswith("\n"):
            f.write("\n")
        f.write(row)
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
