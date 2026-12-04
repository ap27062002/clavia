"""Builds 00-contents.md, generated/, answers/ and the marked blocks in hand pages. It leaves
generated/proofs.md and health.md alone: render.py makes them from the data files.

It never touches hand-written text: a block it writes into a hand page sits between the
"made by build.py" marks, and check.py strips those blocks before it reads the page.

Run:  python3 build.py <book-dir>                (writes into the book)
      python3 build.py <book-dir> --out <dir>    (writes into <dir>; check.py uses this to compare)
"""
import argparse
import os
import sys
from collections import defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import md  # noqa: E402
from ids import shape, thing_of  # noqa: E402
from parse import parse, ids_in, thing_parts  # noqa: E402
import answers  # noqa: E402
import render  # noqa: E402


def head(pid, title):
    return f"---\nid: {pid}\nkind: generated\ntitle: {title}\nstatus: generated\n---\n\n# {title}\n\nMade by `build.py`. Do not edit by hand.\n"


def cell(v):
    return str(v).replace("|", "\\|").replace("\n", " ")


def table(header, rows):
    if not rows:
        return "None.\n"
    out = ["| " + " | ".join(header) + " |", "|" + "---|" * len(header)]
    out += ["| " + " | ".join(cell(c) for c in r) + " |" for r in rows]
    return "\n".join(out) + "\n"


def order_key(rel):
    top = rel.split(os.sep)[0]
    name = os.path.basename(rel)
    # inside a part: feature pages first, then each thing folder with 00-about first
    sub = (0 if name.startswith("feature-") else 1 if name == "00-about.md" else 2 if os.sep in rel[len(top) + 1:] else 3)
    return (thing_parts(rel), top, os.path.dirname(rel) if sub != 0 else "", sub, rel)


def views(B):
    """Every generated page, as {relative path: text}."""
    files, pages = B["files"], B["pages"]
    rules, questions, links, actions, things = B["rules"], B["questions"], B["links"], B["actions"], B["things"]
    ripple, partway, kinds, controls, actors = B["ripple"], B["partway"], B["kinds"], B["controls"], B["actors"]
    out = {}

    # counts per page
    per = {}
    for rel in files:
        rs = [d for d in rules.values() if d["_file"] == rel]
        unk = sum(1 for d in rs if d.get("status") in ("unknown", "conflict"))
        unk += sum(1 for r in list(ripple.values()) + list(partway.values()) if r["_file"] == rel and r["answer"] == "unknown")
        qs = [q for q in questions.values() if q["_file"] == rel]
        per[rel] = (len(rs), unk, len(qs))

    # 00-contents.md
    lines = ["---\nid: book.contents\nkind: generated\ntitle: Contents\nstatus: generated\n---\n",
             "# Contents\n", "Made by `build.py` from front matter. Do not edit by hand.\n",
             "For any \"what happens when someone does X\" question, start at [answers/index.md](answers/index.md): one page per action.\n"]
    cur = None
    for rel in sorted(files, key=order_key):
        top = rel.split(os.sep)[0]
        if top != cur:
            cur = top
            lines.append(f"\n## {top}\n")
            lines.append("| page | id | kind | status | rules | open | questions |")
            lines.append("|---|---|---|---|---|---|---|")
        fm = pages[rel]
        title = fm.get("title", fm.get("id", ""))
        n = per[rel]
        lines.append(f"| [{cell(title)}]({rel}) | {fm.get('id', '')} | {fm.get('kind', '')} | {fm.get('status', '')} | {n[0]} | {n[1]} | {n[2]} |")
    out["00-contents.md"] = "\n".join(lines) + "\n"

    # questions.md
    qs = sorted(questions.values(), key=lambda q: (q.get("door") != "one-way", q.get("status") != "open", q["id"]))
    saved = {r.get("question") for r in B.get("answers", {}).values()}

    def state(q):
        """open -> answered (a PM answer is saved, carry-in-loop has not verified it) -> verified (in the book)."""
        if (q.get("status") or "").strip() == "answered":
            return "verified"
        return "answered" if q["id"] in saved else (q.get("status") or "open")
    rows = [(q["id"], q.get("door"), state(q), q.get("ask"), q.get("default_if_no_answer"), q.get("who"),
             ", ".join(md.as_list(q.get("blocks"))), q["_file"]) for q in qs]
    out["generated/questions.md"] = head("book.gen-questions", "Open questions") + \
        ("\nOne-way doors first. A one-way door is hard to undo after people are affected. A question is open, then "
         "answered (the PM's answer is saved), then verified (carry-in-loop carried it into the book).\n\n") + \
        table(["question", "door", "status", "ask", "if no answer", "who", "blocks", "page"], rows)

    # points-at-me.md
    txt = [head("book.gen-points-at-me", "Points at me"),
           "\nFor each thing: every link that points at it, what each end-of-life action does to that link, "
           "and every action row that reaches people in its part-way states.\n"]
    for tid in sorted(things):
        txt.append(f"\n## {tid}\n")
        ins = [(lid, thing_of(lid), r["depends on"], r["if target deleted"], r["if target archived"], r["if target merged"])
               for lid, r in sorted(links.items()) if r["to"] == tid]
        txt.append(table(["link", "held by", "depends on", "if deleted", "if archived", "if merged"], ins))
        touch = [(k, r["answer"], r["rule"]) for k, r in sorted(ripple.items())
                 if thing_of(r["link"]) == tid and thing_of(k) != tid]
        if touch:
            txt.append("\nActions of other things that change links this thing holds:\n\n")
            txt.append(table(["ripple row", "answer", "rule"], touch))
        pw = [(k, r["answer"], r["rule"]) for k, r in sorted(partway.items())
              if shape(k.split("~")[1]) == "state" and thing_of(k.split("~")[1]) == tid]
        if pw:
            txt.append("\nActions that reach people in this thing's part-way states:\n\n")
            txt.append(table(["part-way row", "answer", "rule"], pw))
    out["generated/points-at-me.md"] = "".join(t if t.endswith("\n") else t + "\n" for t in txt)

    # grid.md
    from parse import END_COLS
    req, full_open, full_total = [], 0, 0
    for a, x in sorted(actions.items()):
        col = END_COLS.get(x["verb"])
        for lid, r in sorted(links.items()):
            if col and r["to"] == x["thing"]:
                req.append((a, lid, "end-of-life, link in", r[col]))
            if x["verb"] == "copy" and thing_of(lid) == x["thing"]:
                req.append((a, lid, "copy, link out", r["if holder copied"]))
            if r["to"] == x["thing"] or thing_of(lid) == x["thing"]:
                full_total += 1
                if f"{a}~{lid}" not in ripple and not (col and r["to"] == x["thing"]) and not (x["verb"] == "copy" and thing_of(lid) == x["thing"]):
                    full_open += 1
    listed = {(a, lid) for a, lid, _, _ in req}
    for k, r in sorted(ripple.items()):
        if (k.split("~")[0], r["link"]) not in listed:   # an end-of-life pair is one pair, listed once (#212)
            req.append((k.split("~")[0], r["link"], "touches", f"{r['answer']} {r['rule']}"))
    for k, r in sorted(partway.items()):
        req.append((k.split("~")[0], k.split("~")[1], "part-way", f"{r['answer']} {r['rule']}"))
    out["generated/grid.md"] = head("book.gen-grid", "Grid") + \
        f"\nRequired pairs: {len(req)}. Full grid (every action x every link of its thing, in or out): " \
        f"{full_total} pairs, {full_open} not answered anywhere. The full grid is only counted.\n\n" + \
        table(["action", "link, state or kind", "why required", "answer"], req)

    # action-index.md
    starts = defaultdict(list)
    for cid, r in sorted(controls.items()):
        for i in ids_in(r["action"]):
            starts[i].append(cid)
    for kid, r in sorted(kinds.items()):
        for i in ids_in(r["calls actions"]):
            starts[i].append(kid)
    for aid, r in sorted(actors.items()):
        for i in ids_in(r.get("starts actions", "")):
            starts[i].append(aid)
    for aid, x in sorted(actions.items()):
        for b in x["started_by"]:
            starts[aid].append(b)
    listens = defaultdict(list)
    for kid, r in kinds.items():
        for h in ids_in(r["listens to"]):
            listens[h].append(kid)
    rows = []
    for a, x in sorted(actions.items()):
        trig = sorted({t for h in x["writes_history"] for t in listens.get(h, [])})
        rows.append((a, x["verb"], x["feature"] or "none",
                     ", ".join(starts.get(a, [])) or "none", ", ".join(x["started_from"]) or "none",
                     ", ".join(x["writes_history"]) or "none", ", ".join(trig) or "none", x["rel"]))
    out["generated/action-index.md"] = head("book.gen-action-index", "Action index") + "\n" + \
        table(["action", "verb", "feature", "started from", "where the code starts it", "history it writes",
               "triggers that listen", "page"], rows)

    # trigger-again.md (fix 1)
    rows = []
    for a, x in sorted(actions.items()):
        for h in x["writes_history"]:
            for t in listens.get(h, []):
                c = B["cases"].get(f"{a}.k.fires-again", {})
                rows.append((t, h, a, c.get("rule, example or reason", "missing")))
    out["generated/trigger-again.md"] = head("book.gen-trigger-again", "Can a trigger fire again") + \
        "\nEach trigger kind, the history row it listens to, and each action that writes that row. " \
        "The last column is the action's answer to 'can this trigger fire again?'.\n\n" + \
        table(["trigger", "history row", "action that writes it", "answer"], rows)

    # screen-text.md
    rows = []
    for rel, t in files.items():
        for tb in md.tables(t):
            if tb["header"][:2] == ["id", "screen control"]:
                for r in tb["rows"]:
                    if r["match"].strip() != "yes":
                        rows.append((r["id"], r["screen control"], r["text shown"], r["what really happens"], r["rule"]))
    out["generated/screen-text.md"] = head("book.gen-screen-text", "Where the screen and the system disagree") + "\n" + \
        table(["row", "screen control", "text shown", "what really happens", "rule"], sorted(rows))

    # recheck.md
    rows = []
    for cid in sorted(B["conds"]):
        users = sorted(k for k, d in rules.items() if cid in md.as_list(d.get("uses")))
        rows.append((cid, "when this condition changes", ", ".join(users) or "none"))
    for lid, r in sorted(links.items()):
        dep = r["depends on"].strip()
        if shape(dep) == "field":
            ws = sorted(a for a, x in actions.items() if dep in x["writes_fields"])
            rows.append((lid, f"when {dep} changes", ", ".join(ws) or "no action writes it yet"))
    out["generated/recheck.md"] = head("book.gen-recheck", "Rows to re-check") + \
        "\nWhen the first column changes, re-read the rows in the last column.\n\n" + \
        table(["changed", "when", "re-read"], rows)

    # coverage.md
    rows, tot = [], defaultdict(int)
    for rel in sorted(files, key=order_key):
        n = per[rel]
        if n == (0, 0, 0):
            continue
        rows.append((rel, n[0], n[1], n[2]))
        top = rel.split(os.sep)[0]
        tot[(top, 0)] += n[0]
        tot[(top, 1)] += n[1]
        tot[(top, 2)] += n[2]
    parts = sorted({k[0] for k in tot}, key=lambda p: (thing_parts(p), p))
    status = defaultdict(int)
    for d in rules.values():
        status[d.get("status")] += 1
    nw = [(i, r["what"], r["reason"], r["_file"]) for i, r in sorted(B["not_written"].items())]
    out["generated/coverage.md"] = head("book.gen-coverage", "Coverage") + \
        f"\nThings: {len(things)}. Actions: {len(actions)}. " \
        f"Rules: {len(rules)} ({', '.join(f'{k} {v}' for k, v in sorted(status.items()))}). " \
        f"Ripple rows: {len(ripple)}. Part-way rows: {len(partway)}. Questions: {len(questions)}.\n\n## Per part\n\n" + \
        table(["part", "rules", "open", "questions"], [(p, tot[(p, 0)], tot[(p, 1)], tot[(p, 2)]) for p in parts]) + \
        "\n## Per page\n\n" + table(["page", "rules", "open", "questions"], rows) + \
        "\n## Not written\n\nThings and actions the code has and this book leaves out on purpose. " \
        "Each row comes from the 'Not written' table on the features page.\n\n" + \
        table(["id", "what", "reason", "page"], nw)

    # answers/: one "what happens when" page per action
    out.update(answers.build_answers(B))
    return out


def build(root, dest=None, missing=None):
    """Write every generated page and every block. Returns the relative paths written.
    An id a row names that no page defines never stops the build: it is written as missing on the
    answer page, and added to the list `missing` as (id, page) when one is given."""
    dest = dest or root
    B = parse(root)
    out = views(B)
    out.update(answers.pages_with_blocks(B, root))
    if missing is not None:
        missing.extend(sorted(B.get("missing", ())))
    if dest == root:   # a page the build no longer makes is removed, so no stale view stays behind
        RENDERED = render.PAGES   # render.py's own pages stay
        for sub in ("generated", "answers"):
            d = os.path.join(root, sub)
            if os.path.isdir(d):
                for n in os.listdir(d):
                    if n.endswith(".md") and f"{sub}/{n}" not in out and \
                            not (sub == "generated" and n in RENDERED):
                        os.remove(os.path.join(d, n))
    for rel, text in out.items():
        p = os.path.join(dest, rel)
        os.makedirs(os.path.dirname(p), exist_ok=True)
        with open(p, "w") as f:
            f.write(text)
    if dest == root:
        render.write(root)
    return sorted(out)


def main(argv=None):
    ap = argparse.ArgumentParser(description="Build the generated parts of a product book.")
    ap.add_argument("book", help="the book folder")
    ap.add_argument("--out", help="write here instead of into the book")
    a = ap.parse_args(argv)
    if not os.path.isdir(a.book):
        print(f"no such folder: {a.book}", file=sys.stderr)
        return 2
    missing = []
    wrote = build(os.path.abspath(a.book), os.path.abspath(a.out) if a.out else None, missing)
    n_ans = sum(1 for w in wrote if w.startswith("answers/"))
    n_gen = sum(1 for w in wrote if w.startswith("generated/"))
    n_blk = len(wrote) - n_ans - n_gen - 1
    print(f"built 00-contents.md, {n_gen} generated pages, {n_ans} answer pages, blocks in {n_blk} hand pages")
    for i, rel in missing:
        print(f"missing: {i} is named in {rel}, and no page defines it", file=sys.stderr)
    if missing:
        print(f"{len(missing)} missing ids; check.py K03 lists them too", file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
