#!/usr/bin/env python3
"""Builds review.md, the one page a person reads before saying yes or no to a slice going live.

    python3 scripts/build_review.py <slice-dir> [--book <book-dir>] [--decisions <dir>] [--stdout]

Reads every file in the slice folder (SKILL.md lists them) and the decisions the slice names.
The only words an agent writes are in summary.md. Every other line is copied by this script,
so no fact on the page is typed by hand. Run it again after any slice file changes.
"""
import argparse
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
from common import (ADDED_AFTER_PROVE, BUGS, FIRST_SECTION, REVIEW, SLICE_FILES, UNDO_SECTION, WENT,  # noqa: E402
                    answering_decision, bugs, cell, inputs_hash, load_slice, md, open_one_way, results_by_proof,
                    skills_todo, still_waiting, waiting_on)

VERSIONS_SECTION = "11. Skill versions"

BUGS_TITLE = "### Bugs and why the book missed them"
WENT_TITLE = "### What went wrong in each skill"
NO_BUGS = "No bugs in this slice: it has no bugs.md (a feature slice)."

MARK = "<!-- made by build_review.py. Do not edit by hand. Change the slice files or summary.md, then build again. -->"


def link(path):
    p = (path or "").strip()
    if not p or p.lower() in ("none", "-"):
        return "none"
    return f"[{p}]({p})"


def n(count, one, many=None):
    """'1 proof', '2 proofs'."""
    return f"{count} {one if count == 1 else (many or one + 's')}"


def word(v):
    v = (v or "").strip().lower()
    return v.split()[0].strip(".,:;") if v else ""


def same_word(a, b):
    """'copies' and 'copy' are the same answer."""
    def stem(w):
        return w[:-3] + "y" if w.endswith("ies") else (w[:-1] if w.endswith("s") else w)
    return stem(a) == stem(b)


def case_changed(r, answers):
    """A two-way case row changed from the book when its answer differs from what the book says.
    The 'book says' cell can be free text (e2e2.35: it was cut to 'the' and 'a'): then only an answer
    word at its start counts. A reason that starts with 'unchanged' is never a change."""
    if (r.get("reason") or "").strip().lower().startswith("unchanged"):
        return False
    book = word(r.get("book says"))
    if book not in answers and not any(same_word(book, a) for a in answers):
        return False
    return not same_word(book, word(r.get("answer")))


def undo_step(step):
    """An undo step copied from release.md: its section numbers point at release.md, not at this page."""
    return re.sub(r"(?<![\w.])(section|§)\s*(\d+)", lambda m: f"release.md section {m.group(2)}", step)


def table(header, rows):
    out = ["| " + " | ".join(header) + " |", "|" + "---|" * len(header)]
    out += ["| " + " | ".join(cell(c) for c in r) + " |" for r in rows]
    return out


def proof_rows(S, kind):
    res = results_by_proof(S)
    rows = []
    for p in S["proofs"]:
        if (p.get("kind") or "").strip() != kind:
            continue
        r = res.get(p["id"].strip(), {})
        result = (r.get("result") or "no result").strip()
        rows.append((result, [p["id"], p.get("rule", ""), p.get("expected", ""), result, link(r.get("evidence"))]))
    order = {"fail": 0, "no result": 1, "not-run": 2, "pass": 3}
    rows.sort(key=lambda x: order.get(x[0], 1))
    return [r for _, r in rows]


def counts(S):
    res = results_by_proof(S)
    c = {"pass": 0, "fail": 0, "not-run": 0, "no result": 0}
    for p in S["proofs"]:
        r = (res.get(p["id"].strip(), {}).get("result") or "no result").strip()
        c[r if r in c else "no result"] += 1
    return c


def no_went_row(S):
    """S1 to S9 skills that left no row in went-wrong.md."""
    have = {r["skill"] for r in S["went"]}
    return [s for s in skills_todo.SLICE_SKILLS if s not in have]


def bug_lines(S):
    """Section 1, part 2: bugs by class, why the book missed each book bug, and similar misses."""
    L = [BUGS_TITLE, ""]
    if not S["has_bugs"]:
        return L + [NO_BUGS, ""]
    c = S["bug_counts"]
    L += [f"{n(len(S['bugs']), 'bug')}: {c['code']} code, {c['book']} book ([{BUGS}]({BUGS})). "
          "A code bug: the book was right and the code was wrong. "
          "A book bug: the book was wrong or said nothing, so the book was fixed first.", ""]
    if S["bugs"]:
        L += table(["bug", "class", "what", "why missed", "book change", "stop repeat"],
                   [[r["id"], r["class"] or "no class", r["what"], r["why missed"], r["book change"],
                     r["stop repeat"]] for r in S["bugs"]])
        L.append("")
    L.append(f"Similar misses: {c['similar']} found, {c['fixed']} fixed, {c['question']} a question, "
             f"{c['rejected']} rejected, {c['open']} still open ([{bugs.SIMILAR_DIR}/]({bugs.SIMILAR_DIR}/)).")
    if c["open"]:
        L += ["", f"**{n(c['open'], 'similar miss', 'similar misses')} still open.** The slice is not done "
              "until each is fixed, made a question, or rejected with a reason."]
    return L + [""]


def went_lines(S):
    """Section 1, part 3: what each line skill said went wrong in this run."""
    L = [WENT_TITLE, ""]
    todo = [r for r in S["went"] if r["todo"] != "none"]
    missing = no_went_row(S)
    L.append(f"{n(len(S['went']), 'row')} in [{WENT}]({WENT}): {len(S['went']) - len(todo)} said none, "
             f"{len(todo)} named a todo. {n(len(missing), 'skill')} with no row.")
    L.append("")
    if S["went"]:
        L += table(["skill", "step", "todo"], [[r["skill"], r["step"], r["todo"]] for r in S["went"]])
        L.append("")
    if missing:
        L += ["Skills with no row: " + ", ".join(missing) + ".", ""]
    return L


def render(S):
    ch, summ = S["change"], S["summary"]
    opens = open_one_way(S)
    c = counts(S)
    two_way_dec = {i: d for i, d in S["decisions"].items() if (d.get("door") or "").strip() == "two-way"}
    one_way_dec = {i: d for i, d in S["decisions"].items() if (d.get("door") or "").strip() == "one-way"}
    answers = {word(r.get("answer")) for r in S["cases"] if word(r.get("answer"))}
    two = [r for r in S["cases"] if (r.get("door") or "").strip() == "two-way"]
    differ = [r for r in two if case_changed(r, answers)]
    same = [r for r in two if not case_changed(r, answers)]
    left_out = [h for h in S["hard_parts"] if (h.get("status") or "").strip() == "kept"
                and (h.get("becomes") or "").strip().startswith("out of slice:")]
    not_ready = []
    wait = waiting_on(S)
    if c["fail"]:
        not_ready.append(n(c["fail"], "proof") + " failed")
    if c["not-run"]:
        not_ready.append(n(c["not-run"], "proof") + " not run")
    if c["no result"]:
        not_ready.append(n(c["no result"], "proof") + " with no result")
    if S["open_findings"]:
        not_ready.append(n(len(S["open_findings"]), "open review finding"))
    if [w for w in S["waiting"] if still_waiting(S, w)]:
        not_ready.append(n(len([w for w in S["waiting"] if still_waiting(S, w)]), "proof") + " waiting on a question")
    if S["bug_counts"]["open"]:
        not_ready.append(n(S["bug_counts"]["open"], "similar miss", "similar misses") + " still open")
    if no_went_row(S):
        not_ready.append(n(len(no_went_row(S)), "skill") + " with no went-wrong row")
    rel_status = S["release_status"] or "missing"
    if rel_status != "ready":
        not_ready.append(f"release status: {rel_status}")

    title = (summ.get("plain_title") or S["id"]).strip()
    L = ["---", f"id: review.{S['id'].replace('slice.', '', 1)}", "kind: review", f"slice: {S['id']}",
         f"change: {ch['id']}", f"inputs: {inputs_hash(S)}", "status: draft", "---", MARK, "",
         f"# Review: {title}", "",
         f"Slice `{S['id']}` · change `{ch['id']}` · built from {len(SLICE_FILES) + 1} files and "
         f"{n(len(S['decisions']), 'decision')}.", "",
         "Ready to go live: **" + ("no** (" + (f"not ready, waiting on: {', '.join(wait)}; " if wait else "")
                                   + ", ".join(not_ready) + ")" if not_ready or wait
                                   else "yes** (release status: ready)"), ""]

    # 1. open one-way doors: always first
    L += [f"## {FIRST_SECTION}", ""]
    if opens:
        L += ["You must answer these before the slice can go live. Nothing runs on a default for these.", ""]
        L += table(["question", "what is asked", "options", "default if no answer", "blocks"],
                   [[q, S["questions"][q].get("ask", ""), S["questions"][q].get("options", ""),
                     S["questions"][q].get("default_if_no_answer", ""), S["questions"][q].get("blocks", "")]
                    for q in opens])
    if S["open_findings"]:
        L += ([""] if opens else []) + ["Review findings the writer could not close (proofs.md and decisions-review.md, Open findings). "
              "Accept each, or send the slice back.", ""]
        L += table(["finding", "what", "why left open"],
                   [[f["finding"], f.get("what", ""), f.get("why left open", "")] for f in S["open_findings"]])
    if not opens and not S["open_findings"]:
        L.append("None open.")
    L.append("")
    L += bug_lines(S) + went_lines(S)

    # 2. what changed
    L += ["## 2. What changed", "", (summ.get("what_changed") or "").strip(), "",
          f"Book rows: {len(ch['added'])} added, {len(ch['changed'])} changed, {len(ch['removed'])} removed "
          f"([chg.md](chg.md)). Tasks: {len(S['tasks'])} ([tasks.md](tasks.md)). "
          f"UnifyApps Headless briefs: {len(S['briefs'])} ([nebula-brief.md](nebula-brief.md)).", ""]
    if ch["added"] or ch["changed"] or ch["removed"]:
        L += table(["row", "change"], [[i, "added"] for i in ch["added"]] + [[i, "changed"] for i in ch["changed"]]
                   + [[i, "removed"] for i in ch["removed"]])
        L.append("")

    # 3. one-way doors already decided
    L += ["## 3. One-way doors you decided", ""]
    answered = [q for q in S["questions"] if q not in opens]
    if answered:
        rows = []
        for q in answered:
            d = answering_decision(S, q) or {}
            rows.append([q, S["questions"][q].get("answer", ""), d.get("id", "none"), d.get("decided_by", ""),
                         d.get("date", "")])
        L += table(["question", "answer", "decision", "decided by", "date"], rows)
    else:
        L.append("None.")
    extra = [i for i in one_way_dec if not set(md.as_list(one_way_dec[i].get("answers"))) & set(S["questions"])]
    if extra:
        L += ["", "One-way decisions with no question in questions.md:", ""]
        L += table(["decision", "chosen", "decided by"],
                   [[i, one_way_dec[i].get("chosen", ""), one_way_dec[i].get("decided_by", "")] for i in extra])
    L.append("")

    # 4. two-way doors the agents decided
    L += ["## 4. Two-way doors the agents decided", "",
          f"{n(len(two_way_dec), 'decision')}. {n(len(differ), 'case row')} changed from what the book says. "
          f"{n(len(same), 'case row')} kept what the book says ([cases.md](cases.md)).", ""]
    if two_way_dec:
        L += table(["decision", "chosen", "reason", "decided by"],
                   [[i, d.get("chosen", ""), d.get("reason", ""), d.get("decided_by", "")]
                    for i, d in two_way_dec.items()])
        L.append("")
    if differ:
        L += table(["case row", "book says", "now", "reason"],
                   [[r["id"], r.get("book says", ""), r.get("answer", ""), r.get("reason", "")] for r in differ])
        L.append("")

    # 5. proofs of what changed
    L += ["## 5. Proofs", "",
          f"{n(len(S['proofs']), 'proof')}: {c['pass']} pass, {c['fail']} fail, {c['not-run']} not run, "
          f"{c['no result']} with no result ([proofs.md](proofs.md), [proof-results.md](proof-results.md)). "
          "Only each proof's last round counts.", ""]
    new = proof_rows(S, "new")
    L += table(["proof", "rule", "expected", "result", "evidence"], new) if new else ["None."]
    L.append("")
    if S["waiting"]:
        L += [f"{n(len(S['waiting']), 'proof')} wait on a one-way question ([proofs.md](proofs.md), Waiting proofs). "
              "Not counted above; each runs once its question is answered.", ""]
        L += table(["proof", "rule", "expected", "result"],
                   [[w["id"], w.get("rule", ""), w.get("expected", ""),
                     (results_by_proof(S).get(w["id"].strip(), {}).get("result") or
                      ("waiting on " + ", ".join(still_waiting(S, w)) if still_waiting(S, w) else "no result"))]
                    for w in S["waiting"]])
        L.append("")
    if S["added_after_prove"]:
        L += [f"{n(len(S['added_after_prove']), 'proof')} added by write-back after prove ran. "
              "Not counted above; they run in the next slice.", ""]
        L += table(["proof", "rule", "expected", "result"],
                   [[p["id"], p.get("rule", ""), p.get("expected", ""), ADDED_AFTER_PROVE]
                    for p in S["added_after_prove"]])
        L.append("")

    # 6. old things re-proved
    old = proof_rows(S, "ripple")
    L += ["## 6. Old things re-proved", "",
          f"{n(len(old), 'proof')} of old rules the change could break.", ""]
    L += table(["proof", "rule", "expected", "result", "evidence"], old) if old else ["None."]
    L.append("")

    # 7. risks left and what is watched
    L += ["## 7. Risks left and what is watched", "",
          f"{n(len(left_out), 'hard part')} left out of this slice. {n(c['fail'], 'failed proof')} (section 5). "
          f"{n(len(S['watch']), 'thing')} watched after release.", ""]
    if left_out:
        L += table(["hard part", "why it is hard", "where it goes"],
                   [[h["hard part"], h.get("why it is hard for this change", ""),
                     h["becomes"].split(":", 1)[1].strip()] for h in left_out])
        L.append("")
    if S["watch"]:
        hdr = [k for k in S["watch"][0] if not k.startswith("_")]
        L += table(hdr, [[w.get(k, "") for k in hdr] for w in S["watch"]])
    else:
        L.append(f"Nothing watched: {(S['watch_none'] or 'release.md gives no reason').rstrip('.')}.")
    L.append("")

    # 8. release to test
    fm = S["fm"]["release.md"]
    L += ["## 8. What was released to test", "",
          f"Released to `{fm.get('released_to', '')}` at {fm.get('released_at', '')} ([release.md](release.md)).", ""]
    if S["released"]:
        hdr = [k for k in S["released"][0] if not k.startswith("_")]
        L += table(hdr, [[r.get(k, "") for k in hdr] for r in S["released"]])
        L.append("")
    if S["moved"]:
        L += ["Old data moved:", ""]
        hdr = [k for k in S["moved"][0] if not k.startswith("_")]
        L += table(hdr, [[r.get(k, "") for k in hdr] for r in S["moved"]])
    else:
        L.append(f"Old data moved: none ({(S['moved_none'] or 'release.md gives no reason').rstrip('.')}).")
    L.append("")

    # 9. how to undo
    L += [f"## {UNDO_SECTION}", "",
          f"Undo was tried on test: **{fm.get('undo_tested', 'no')}**.", ""]
    L += [f"{i}. {undo_step(s)}" for i, s in enumerate(S["undo"], 1)] if S["undo"] else ["No undo steps in release.md."]
    L.append("")

    # 10. what you say yes to
    yes = []
    for q in opens:
        d = S["questions"][q]
        yes.append(f"Answer `{q}`: pick one of {d.get('options', '')}. Recommended: {d.get('default_if_no_answer', '')}.")
    for f in S["open_findings"]:
        yes.append(f"Accept open proof finding `{f['finding'].strip()}` ({f.get('what', '').strip()}), "
                   "or send the slice back.")
    res = results_by_proof(S)
    for p in S["proofs"]:
        r = (res.get(p["id"].strip(), {}).get("result") or "no result").strip()
        if r != "pass":
            yes.append(f"Go live with `{p['id']}` at **{r}**, or send the slice back.")
    yes.append(f"Release the {n(len(S['released']), 'item')} in section 8 to live"
               + (f", and move the old data the same way ({n(len(S['moved']), 'line')} under \"Old data moved\")." if S["moved"]
                  else "."))
    if left_out:
        yes.append(f"Leave the {n(len(left_out), 'hard part')} in section 7 to later slices.")
    yes.append(f"If it goes wrong, undo with the {n(len(S['undo']), 'step')} in section 9.")
    L += ["## 10. What you say yes to", ""] + [f"{i}. {y}" for i, y in enumerate(yes, 1)] + [""]

    # 11. which skills made each file (report only)
    seen = []
    for _f, v in S["versions"]:
        if v and v not in seen:
            seen.append(v)
    L += [f"## {VERSIONS_SECTION}", ""]
    if len(seen) > 1:
        L += [f"**The skills changed during this slice: {len(seen)} versions.** "
              "Steps made on older skills may need to run again.", ""]
    elif seen:
        L += [f"One skill version for every stamped file: `{seen[0]}`.", ""]
    else:
        L += ["No slice file has a skill_version stamp.", ""]
    L += table(["file", "skill version"], [[f, v or "not stamped"] for f, v in S["versions"]])
    L.append("")
    return "\n".join(L)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("slice_dir")
    ap.add_argument("--book")
    ap.add_argument("--decisions")
    ap.add_argument("--stdout", action="store_true")
    a = ap.parse_args()
    S = load_slice(a.slice_dir, a.decisions, a.book)
    if not S["book"]:
        print(f"book not found for {a.slice_dir}: pass --book <book-dir>. "
              "Without it the page has no decisions (the second run built from 0).", file=sys.stderr)
        sys.exit(2)
    if S["missing"]:
        print("missing in the slice folder: " + ", ".join(S["missing"]), file=sys.stderr)
        print("build anyway; check.py will block (P01).", file=sys.stderr)
    text = render(S)
    if a.stdout:
        print(text)
        return
    with open(os.path.join(S["dir"], REVIEW), "w") as fh:
        fh.write(text)
    print(f"wrote {os.path.join(S['dir'], REVIEW)} ({len(text.splitlines())} lines)")


if __name__ == "__main__":
    main()
