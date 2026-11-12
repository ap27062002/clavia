#!/usr/bin/env python3
"""Checks what make-decisions wrote for one slice.

    python3 scripts/check.py <slice-dir> --book <book-dir>
        [--decisions <dir>]      decision pages (default <book>/decisions)
        [--reference <dir>]      reference product docs (default: the book's alias, else folders.reference_docs)
        [--ref-alias <alias>]    the alias reference quotes use (default: the first of reference.aliases)
        [--standing <file>]      the standing answers the person already gave (a numbered list)
        [--final]                also check decisions-review.md (the fresh reviewer's file)
        [--full]                 print every failing item

Prints one line per check:  <CHECK-ID> <block|report> <count> <first 5 failing items>  # what it checks
Exit code 1 when any blocking check counts more than 0.
"""
import argparse
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
sys.path.insert(0, os.path.join(os.path.dirname(os.path.realpath(__file__)), "..", "..", "..", "scripts"))
from judged import judged_fault  # noqa: E402
from common import (answers_not_written, book_check, DEC_ID, DOOR_TESTS, LAST_ROUND, LAW, MY_DEC_KEYS, OPEN_HEADER, OPEN_SECTION, PERSON, REVIEW, Q_ID, Q_KEYS, SRC, STEPS, as_options,  # noqa: E402
                    candidate_pages, default_ref_alias, door_tests, door_word_faults, permanence_faults, find_quote, ids_in, lines_of, md, norm, open_work, parse,
                    read, read_cases, read_hard_parts, read_questions, read_standing, slice_decisions,
                    ref_path_of, reference_root, rule_texts_not_written, sections, shape_of_page, slice_id_of, steps_in,
                    topic_words, BLIND_DIR, BLIND_SECTION, read_blind)


def outcome_list(decs, qs):
    """One dict per outcome, the same shape for a decision page and a question."""
    out = []
    for d in decs:
        b = d["block"]
        out.append({"kind": "decision", "id": b.get("id", d["name"][:-3]), "where": d["name"], "b": b,
                    "steps": d["steps"], "qs": md.as_list(b.get("answers")), "cases": md.as_list(b.get("cases")),
                    "options": as_options(b.get("options")), "pick": b.get("chosen", "").strip(), "d": d})
    for qid, q in qs.items():
        b = q["block"]
        out.append({"kind": "question", "id": qid, "where": "questions.md", "b": b, "steps": q["steps"],
                    "qs": [qid], "cases": md.as_list(b.get("cases")), "options": as_options(b.get("options")),
                    "pick": b.get("recommended", "").strip(), "q": q})
    return out


# the step that picked a delegated decision; a new app with no reference product has no reference docs step:
# the PM's answer is the step there (write-prd: pm is the reference)
PICK_STEPS = ["recommended", "reference docs", "pm answer", "bug fix", "safest for people's data"]


def run(slice_dir, book, dec_dir=None, ref_given=None, ref_alias=None, standing_path=None, final=False):
    ref_alias = ref_alias or default_ref_alias()
    checks = []

    def add(cid, blocking, name, items):
        checks.append((cid, blocking, name, items))

    cases_p = os.path.join(slice_dir, "cases.md")
    if not os.path.exists(cases_p):
        add("D1", True, "the slice has cases.md from decide-cases (S2)", [f"no {cases_p}"])
        return checks
    cases = read_cases(cases_p)
    hard = read_hard_parts(os.path.join(slice_dir, "hard-parts.md"))
    sid = slice_id_of(slice_dir, cases["fm"])
    B = parse(book)
    aliases = dict(B["aliases"])
    ref_root = reference_root(book, aliases, ref_alias, ref_given)
    aliases[ref_alias] = ref_root
    work, elsewhere, homeless = open_work(cases, hard)
    # one list for check.py and name_decisions.py (#235): the slice's own pages, and the person's book
    # decisions it reuses. A reused page is backed by the person's PM answer row (common.pm_answered): it is
    # never asked for the ten steps or the door tests, and it counts as the outcome of each question it answers.
    every = slice_decisions(slice_dir, dec_dir or os.path.join(book, "decisions"), B["aliases"].get("pm"))
    decs = [d for d in every if not d["reused"]]
    reused = [d for d in every if d["reused"]]
    qs = read_questions(os.path.join(slice_dir, "questions.md"))
    standing = read_standing(standing_path)
    outs = outcome_list(decs, qs)

    add("D1", True, "cases.md has no row still marked todo (S2 is finished)", cases["todo"])

    # D2: every open question has exactly one outcome; every kept hard part has a place
    by_q = {}
    for o in outs:
        for q in o["qs"]:
            by_q.setdefault(q, []).append(f"{o['kind']} {o['id']}")
    for d in reused:
        for q in md.as_list(d["block"].get("answers")):
            by_q.setdefault(q, []).append(f"decision {d['fm'].get('id')} (a person's book decision)")
    d2 = [f"{q}: no decision and no question for the person" for q in work if q not in by_q]
    # a question the person answered, plus the decision page written from that answer, is one outcome
    answered_pair = {q for q, v in by_q.items() if len(v) == 2 and q in qs
                     and qs[q]["block"].get("status", "").strip() == "answered"
                     and any(x.startswith("decision ") for x in v)}
    d2 += [f"{q}: {len(v)} outcomes {v}" for q, v in by_q.items() if len(v) > 1 and q not in answered_pair]
    d2 += [f"{h}: kept hard part with no 'becomes'" for h in homeless]
    add("D2", True, "every open question (rows and kept hard parts) has exactly one outcome", d2)

    # D3: each outcome names only rows that exist, and every row and hard part of its question
    known_cases = set(cases["rows"]) | set(hard["parts"])
    d3 = []
    for o in outs:
        if not o["cases"]:
            d3.append(f"{o['id']}: names no cases")
        d3 += [f"{o['id']}: case {c} is not in cases.md or hard-parts.md" for c in o["cases"] if c not in known_cases]
        for q in o["qs"]:
            w = work.get(q)
            if w:
                d3 += [f"{o['id']}: leaves out {c}, which names {q}" for c in w["rows"] + w["hps"]
                       if c not in o["cases"]]
    add("D3", True, "every outcome names its cases, and every case of its question", d3)

    # D4: decision page shape (the book's) plus this skill's keys
    d4 = []
    for d in decs:
        bad = []
        shape_of_page(d["name"], d["text"], d["fm"], "decision", bad)
        d4 += bad
        b, pid = d["block"], d["fm"].get("id", "")
        if d["fm"].get("kind") != "decision":
            d4.append(f"{d['name']}: front matter kind is not decision")
        if not DEC_ID.match(pid) or d["name"] != pid + ".md":
            d4.append(f"{d['name']}: id '{pid}' is not dec.<yyyy-mm-dd>.<slug> or not the file name")
        for k in MY_DEC_KEYS:
            if not b.get(k, "").strip():
                d4.append(f"{d['name']}: decision block has no {k}")
        # review-pack finds the decision that answers a question by answers:
        ans = md.as_list(b.get("answers"))
        if not ans or not all(Q_ID.match(x) for x in ans):
            d4.append(f"{d['name']}: answers must name the q. id(s) it settles, got '{b.get('answers', '')}'")
    add("D4", True, "every decision page has the book's decision shape and the keys slice, answers, cases, reference, "
        "reference_option, door_tests, decided_by", d4)

    # D5: the ten steps, each written
    d5 = []
    for o in outs:
        for n in STEPS:
            body = o["steps"].get(n, "")
            if len(re.findall(r"\w+", body)) < 3:
                d5.append(f"{o['id']}: step {n} ({STEPS[n]}) is missing or empty")
    add("D5", True, "every outcome writes all ten steps", d5)

    # D6: the reference product, quoted where it covers the case
    d6 = []
    for o in outs:
        ref = o["b"].get("reference", "").strip()
        if ref.startswith("silent"):
            read_list = {ref_path_of(x, ref_alias) for x in lines_of(o["b"].get("read", ""))}
            read_list.discard(None)
            if not read_list:
                d6.append(f"{o['id']}: says the reference is silent but lists no pages read")
            for p in read_list:
                if not os.path.isfile(os.path.join(ref_root, p)):
                    d6.append(f"{o['id']}: read page {p} does not exist")
            words = topic_words(o["cases"] + o["qs"], o["b"].get("topic_words", ""))
            for p in candidate_pages(ref_root, words):
                if p not in read_list:
                    d6.append(f"{o['id']}: says the reference is silent, but {p} may cover it and is not in read")
        elif SRC.fullmatch(ref):
            if not ref.startswith(ref_alias + ":"):
                d6.append(f"{o['id']}: reference quote does not use the alias {ref_alias}")
            why = find_quote(ref, aliases)
            if why:
                d6.append(f"{o['id']}: {why}")
        else:
            d6.append(f"{o['id']}: reference is neither a quote ({ref_alias}:path \"quote\") nor 'silent: ...'")
    add("D6", True, "every outcome quotes the reference product, or says it is silent after reading every page "
        "a search finds", d6)

    # D7: door tests, and the door they give
    d7 = []
    for o in outs:
        t = door_tests(o["b"].get("door_tests", ""))
        miss = [x for x in DOOR_TESTS if x not in t]
        if miss:
            d7.append(f"{o['id']}: door tests missing {miss}")
            continue
        no_reason = [x for x in DOOR_TESTS if not t[x][1]]
        if no_reason:
            d7.append(f"{o['id']}: door tests with no reason {no_reason}")
        want = "one-way" if any(t[x][0] == "yes" for x in DOOR_TESTS) else "two-way"
        door = o["b"].get("door", "").strip()
        if door != want:
            d7.append(f"{o['id']}: door is '{door}' but the tests say {want}")
        d7 += permanence_faults(o["id"], o["b"])
    add("D7", True, "every outcome answers the 7 door tests, and any 'yes' makes it one-way", d7)

    # D8: no one-way door decided without the person
    d8 = []
    for o in outs:
        b = o["b"]
        one_way = b.get("door", "").strip() == "one-way" or any(
            work.get(q, {}).get("s2_door") == "one-way" for q in o["qs"])
        if o["kind"] == "question":
            if b.get("door", "").strip() != "one-way":
                d8.append(f"{o['id']}: questions.md holds one-way doors only; decide a two-way door in a decision page")
            continue
        if not one_way:
            continue
        who = b.get("decided_by", "").strip()
        nums = {int(x) for x in re.findall(r"\d+", b.get("standing", ""))}
        answered = [q for q in o["qs"] if q in qs and qs[q]["block"].get("status", "").strip() == "answered"
                    and qs[q]["block"].get("answer", "").strip() not in ("", "none")]
        by_standing = bool(nums) and nums <= standing and "standing answer" in who
        if not PERSON.match(who) or not (answered or by_standing):
            d8.append(f"{o['id']}: one-way door decided by '{who}' with no answered question and no standing answer")
    # door words in the choice's own text, not only the door tests (the second run: 4 doors judged too lightly)
    for o in outs:
        if o["kind"] == "decision":
            d8 += door_word_faults(o["id"], o["b"], o["steps"])
    add("D8", True, "no one-way door is decided without the person; a two-way choice whose text names stored data, "
        "privacy, permissions or lost history explains it in that door test", d8)

    # book decisions this slice uses but did not make: their doors were judged elsewhere, maybe too lightly
    mine = {d["fm"].get("id") for d in every}
    used = set()
    for name in ("today.md", "chg.md", "cases.md", "hard-parts.md"):   # S1 and S2 files only (LINE.md lesson 5)
        p = os.path.join(slice_dir, name)
        if os.path.exists(p):
            used |= set(re.findall(r"\bdec\.\d{4}-\d{2}-\d{2}\.[a-z0-9-]*[a-z0-9]", read(p)))
    book_door = []
    ddir = dec_dir or os.path.join(book, "decisions")
    for did in sorted(used - mine):
        p = os.path.join(ddir, did + ".md")
        if not os.path.exists(p):
            continue
        t = read(p)
        blocks = list(md.fenced(t, "decision"))
        if blocks:

            book_door += door_word_faults(did, blocks[0][0], steps_in(t))

    # D9: options, the pick, the reference's option
    d9 = []
    for o in outs:
        opts = [norm(x) for x in o["options"]]
        if len(opts) < 2:
            d9.append(f"{o['id']}: fewer than 2 options")
        if norm(o["pick"]) not in opts:
            d9.append(f"{o['id']}: {'chosen' if o['kind'] == 'decision' else 'recommended'} '{o['pick']}' is not one of the options")
        ro = o["b"].get("reference_option", "").strip()
        is_quote = bool(SRC.fullmatch(o["b"].get("reference", "").strip()))
        if is_quote and norm(ro) not in opts:
            d9.append(f"{o['id']}: reference_option '{ro}' is not one of the options")
        if not is_quote and ro not in ("none", ""):
            d9.append(f"{o['id']}: reference is silent, so reference_option must be none")
    add("D9", True, "every outcome has 2+ options, picks one of them, and names the reference's option", d9)

    # D10: the reference is the floor; a different pick says why
    d10 = []
    for o in outs:
        ro = o["b"].get("reference_option", "").strip()
        if SRC.fullmatch(o["b"].get("reference", "").strip()) and norm(ro) != norm(o["pick"]) \
                and not o["b"].get("differs_from_reference", "").strip():
            d10.append(f"{o['id']}: picks '{o['pick']}', not the reference's '{ro}', and gives no differs_from_reference")
    add("D10", True, "a pick that is not the reference's option says why in differs_from_reference", d10)

    # D22: "the reference is silent" names what was searched (write-prd K52 asks the same; seen here first)
    d22 = []
    for o in outs:
        if o["b"].get("reference", "").strip().startswith("silent"):
            raw = o["b"].get("searched", "").strip().strip("[]")
            got = [x for x in re.split(r"[,\n]", raw) if x.strip()]
            if len(got) < 2:
                d22.append(f"{o['id']}: says the reference is silent; searched: needs 2 or more terms or pages")
    add("D22", True, "an outcome that says the reference is silent lists searched: with 2 or more terms or pages", d22)

    # D23: the step that picked a delegated decision (decided_by '...; step: <step>')
    d23 = []
    for o in outs:
        m = re.search(r";\s*step:\s*(.+)$", o["b"].get("decided_by", "").strip())
        if o["kind"] != "decision" or not m:
            continue
        st = m.group(1).strip()
        if not (st in PICK_STEPS or st.startswith("owner rule: ")):
            d23.append(f"{o['id']}: step '{st}' is not one of: {', '.join(PICK_STEPS)}, owner rule: <rule>")
        elif st == "reference docs" and ref_alias == "pm":
            d23.append(f"{o['id']}: step reference docs, but this app's reference is '{ref_alias}' (a new app: pm answer)")
        elif st == "pm answer" and not o["b"].get("reference", "").strip().startswith("pm:"):
            d23.append(f"{o['id']}: step pm answer, but reference is not a pm: quote of the PM's answer")
    add("D23", True, "a delegated decision's step is a known one; reference docs only with a docs alias, pm answer "
                     "only with a pm: quote", d23)

    # D24: a cases.md row still unknown while every question it names is answered (write-prd K50)
    d24 = []
    for rid, r in cases["rows"].items():
        qids = re.findall(r"(?<![\w.])q\.[a-z][\w-]*", r.get("question", ""))
        if r.get("answer", "").strip() == "unknown" and qids and all(
                q in qs and qs[q]["block"].get("status", "").strip() == "answered" for q in qids):
            d24.append(f"{rid}: still unknown, but {', '.join(qids)} answered")
    add("D24", True, "no cases.md row stays unknown when every question it names is answered", d24)

    # D11: question shape
    d11 = []
    for qid, q in qs.items():
        b = q["block"]
        if q["nblocks"] != 1:
            d11.append(f"{qid}: needs one question block under its heading")
        if not Q_ID.match(qid) or q["heading"] != qid:
            d11.append(f"{qid}: id is not q.<thing>-<slug>, or the heading is not the id")
        for k in Q_KEYS:
            if not b.get(k, "").strip():
                d11.append(f"{qid}: question block has no {k}")
        if b.get("slice", "").strip() not in ("", sid):
            d11.append(f"{qid}: slice is not {sid}")
        if norm(b.get("default_if_no_answer")) not in [norm(x) for x in as_options(b.get("options"))] + ["wait"]:
            d11.append(f"{qid}: default_if_no_answer is not one of the options, or wait")
        if b.get("status", "").strip() not in ("open", "answered"):
            d11.append(f"{qid}: status is not open or answered")
        if b.get("status", "").strip() == "answered" and b.get("answer", "").strip() in ("", "none"):
            d11.append(f"{qid}: answered with no answer")
    add("D11", True, "every question has the question block keys, a default that is one of its options or wait, "
        "and a status", d11)

    # D27 (#245): a one-way door waits for the person, and nothing runs on its default (review-pack tells the
    # person so). So the default of an open question in questions.md (one-way doors only, D8) is wait. An option
    # there claims to run: a maker once set one that wrote a new stored list, and no one refused it.
    d27 = [f"{qid}: default '{q['block'].get('default_if_no_answer', '').strip()}': an open one-way question waits "
           "for the person, so its default is wait" for qid, q in qs.items()
           if q["block"].get("status", "").strip() == "open" and norm(q["block"].get("default_if_no_answer")) != "wait"]
    add("D27", True, "an open one-way question's default is wait: nothing runs until the person answers", d27)

    # D12: every id an outcome points at exists
    known = set(B["defs"]) | set(B["actions"]) | set(B["things"]) | known_cases | set(cases["questions"]) | set(qs)
    known |= {d["fm"].get("id", "") for d in every}
    d12 = []
    for o in outs:
        for k in ("changes", "blocks"):
            for i in ids_in(o["b"].get(k, "")):
                if i not in known:
                    d12.append(f"{o['id']}: {k} names {i}, which the book and cases.md do not have")
    add("D12", True, "every id in changes and blocks exists in the book or in cases.md", d12)

    # D13 to D15: steps 4, 8 and 10 hold what the next steps need
    d13, d14, d15 = [], [], []
    for o in outs:
        s4, s8, s10 = o["steps"].get(4, ""), o["steps"].get(8, ""), o["steps"].get(10, "")
        if not (SRC.search(s4) or any(i in known for i in ids_in(s4))):
            d13.append(f"{o['id']}: step 4 cites no code quote and no book id")
        if not LAW.search(s8):
            d14.append(f"{o['id']}: step 8 names no law or duty, and no 'n/a: <reason>'")
        if not all(re.search(rf"\b{w}\b", s10) for w in ("Given", "When", "Then")):
            d15.append(f"{o['id']}: step 10 is not a Given / When / Then proof")
    add("D13", True, "step 4 (today) cites a code quote or a book id that exists", d13)
    add("D14", True, "step 8 names the law or duty it checked (GDPR, CAN-SPAM, Gmail/Yahoo, a duty id) or says n/a", d14)
    add("D15", True, "step 10 is a Given / When / Then proof the next step can lock", d15)

    # D17: the slice's change note names every decision (LINE.md, shapes; review-pack reads it)
    chg_p = os.path.join(slice_dir, "chg.md")
    d17 = []
    if every:
        if not os.path.exists(chg_p):
            d17.append("no chg.md in the slice to name the decisions")
        else:
            blocks = list(md.fenced(read(chg_p), "change"))
            named = md.as_list(blocks[0][0].get("decisions")) if blocks else []
            d17 += [f"chg.md decisions: does not name {d['fm'].get('id')}" for d in every
                    if d["fm"].get("id") not in named]
    add("D17", True, "chg.md names every decision of the slice under decisions:", d17)
    # D18: every slice file this skill writes says its slice
    d18 = []
    for n in ("questions.md", "decisions-review.md"):
        p = os.path.join(slice_dir, n)
        if os.path.exists(p) and md.front_matter(read(p)).get("slice", "").strip() != sid:
            d18.append(f"{n}: front matter slice is not {sid}")
    add("D18", True, "questions.md and decisions-review.md have front matter slice: <slice id>", d18)
    # D19: questions.md is always written; with no one-way door it says so (review-pack S10 needs the file)
    qp = os.path.join(slice_dir, "questions.md")
    d19 = []
    if not os.path.exists(qp):
        d19.append("no questions.md: write it, with 'None: no one-way doors' when there are none")
    elif not qs and not re.search(r"^None: \S", read(qp), re.M):
        d19.append("questions.md has no question and no 'None: no one-way doors' line")
    add("D19", True, "questions.md exists, with the one-way doors or a 'None:' line", d19)
    # D20: every decision is written back into cases.md and chg.md (name_decisions.py does it)
    add("D20", True, "each decision is written back: its cases.md rows name it and are not unknown, its "
        "questions are answered, and the chg.md rows it changes name it", answers_not_written(slice_dir, every))
    # D21: each rule a decision changes has its new sentence (rule_text) in chg.md section 3 (name_decisions.py)
    # a decision made before D21 existed (no skill_version stamp, no rule_text key) is reported, not blocked:
    # the second run's S3 output failed D21 the day it landed. Fix it: add rule_text, run name_decisions.py.
    older = {d["fm"].get("id") for d in decs if not d["fm"].get("skill_version") and "rule_text" not in d["block"]}
    d21_all = rule_texts_not_written(slice_dir, decs)
    d21_old = [x for x in d21_all if any(x.startswith(f"{o}:") for o in older)]
    add("D21", True, "each rule a decision changes has a rule_text line, and that sentence is its text in chg.md "
        "section 3", [x for x in d21_all if x not in d21_old])

    # D26: the pick lands somewhere (e2e2.34). The second run had a decision that picked a new feature (bulk delete)
    # with changes: [] and no slice to build it: nothing downstream would ever do it. changes names the ids the pick
    # changes; a pick that keeps today has changes: [] and a keeps_today: <why> key (changes stays a list of ids,
    # because plan-tasks and review-pack read it as one). Pages made before D26 (no skill_version) are reported.
    d26, d26_old = [], []
    for d in decs:
        raw = d["block"].get("changes", "").strip()
        if ids_in(raw) or len(d["block"].get("keeps_today", "").split()) >= 3:
            continue
        line = (f"{d['name']}: changes names no id, so the pick lands nowhere; name the rules, rows or fields it "
                "changes, or write 'keeps_today: <why>' when the pick keeps today")
        (d26 if d["fm"].get("skill_version") or "rule_text" in d["block"] else d26_old).append(line)
    add("D26", True, "every decision's pick lands somewhere: changes names ids, or keeps_today says why it needs none", d26)

    # D25: the book's own id check (write-prd K03) on this slice's decision pages, run here, not first at the
    # book check after S3 (the second run: 'asset.write' and 'assets.md' were read as ids there)
    d25 = []
    mine_files = {f"decisions/{d['name']}" for d in decs}
    try:
        k03 = book_check().run(book, None, build_check=False).get("K03", {}).get("items", [])
        d25 = [x for x in k03 if any(f"(in {f})" in x for f in mine_files)]
    except Exception as e:   # a crash is a failure, never a silent pass
        d25 = [f"check-crashed: {type(e).__name__}: {e}"]
    add("D25", True, "the book's id check (write-prd K03) passes on this slice's decision pages", d25)

    to_person = []
    if final:
        faults, to_person = review_faults(slice_dir, outs, judged_paths(slice_dir, decs))
        add("D16", True, f"decisions-review.md: judged: matches the outcomes now, counts match, earlier rounds are kept, and no blocking finding is open "
            f"(after round {LAST_ROUND}, one named under '## {OPEN_SECTION}' goes to the person)", faults)

    # reports
    differ = [f"{o['id']}: picks '{o['pick']}'" for o in outs
              if SRC.fullmatch(o["b"].get("reference", "").strip())
              and norm(o["b"].get("reference_option")) != norm(o["pick"])]
    add("R1", False, "outcomes whose pick is not the reference's option (each must be rare and explained)", differ)
    bad_standing = [f"{o['id']}: standing {x}" for o in outs
                    for x in re.findall(r"\d+", o["b"].get("standing", "")) if int(x) not in standing]
    add("R3", False, "standing answers cited that the standing file does not have", bad_standing)
    add("R4", False, "step 2 (who is hurt) gives no number",
        [o["id"] for o in outs if not re.search(r"\d", o["steps"].get(2, ""))])
    batches = {}
    for qid, q in qs.items():
        batches.setdefault(q["block"].get("batch", "").strip(), []).append(qid)
    add("R5", False, "question batches with more than 5 questions", [f"batch {k}: {len(v)}" for k, v in batches.items() if len(v) > 5])
    add("R6", False, "kept hard parts that go to another step (proof or another slice), for the record",
        [f"{h}: {b}" for h, b in elsewhere.items()])
    add("R8", False, f"blocking findings open after round {LAST_ROUND}, handed to the person (review-pack shows them "
        "in its section 1)", to_person)
    add("R10", False, "decisions made before D21 (no skill_version stamp) with no rule_text: add it, then run "
        "name_decisions.py", d21_old)
    add("R11", False, "decisions made before D26 (no skill_version stamp) whose changes names no id: say what the "
        "pick changes, or add keeps_today: <why>", d26_old)
    add("R9", False, "book decisions this slice uses, decided two-way, whose text names a door: ask the person "
        "(a question in questions.md that names the decision)", book_door)
    n_dec = sum(1 for o in outs if o["kind"] == "decision")
    add("R7", False, f"counts: open questions {len(work)}, decisions {n_dec}, a person's book decisions reused "
        f"{len(reused)}, questions for the person {len(qs)}", [])
    return checks


def judged_paths(slice_dir, decs):
    """The files the decision reviewer judges: questions.md and the slice's decision pages."""
    return [os.path.join(slice_dir, "questions.md")] + [d["file"] for d in decs]


def review_faults(slice_dir, outs, judged_files):
    """D16 faults, and the findings handed to the person (open after the last round, under Open findings).
    judged_files: what the review's judged: hash must still match (a revision after the last round is
    never reviewed, #903)."""
    p = os.path.join(slice_dir, REVIEW)
    if not os.path.exists(p):
        return ["no decisions-review.md: run the fresh reviewer (agents/decision-reviewer.md)"], []
    t = read(p)
    counts, faults, to_person = {}, [], []
    stale = judged_fault(md.front_matter(t).get("judged"), judged_files)
    if stale:
        faults.append(stale)
    try:
        rnd = int(md.front_matter(t).get("round", "").strip())
    except ValueError:
        rnd = 0
        faults.append("front matter round is not a number")
    if rnd > LAST_ROUND:
        faults.append(f"round {rnd}: at most {LAST_ROUND} rounds")
    for n in range(1, rnd):
        if not os.path.exists(os.path.join(slice_dir, f"decisions-review-round-{n}.md")):
            faults.append(f"round {rnd}, but decisions-review-round-{n}.md is missing: the round {n + 1} reviewer "
                          f"renames round {n} to it before it writes its own")
    handed = {}
    for h, body in sections(t):
        if h.strip().lower() == OPEN_SECTION.lower():
            for tb in md.tables(body):
                if tb["header"] == OPEN_HEADER:
                    for r in tb["rows"]:
                        handed[r["finding"].strip()] = r
    findings = {}
    for tb in md.tables(t):
        if tb["header"] == ["measure", "count"]:
            for r in tb["rows"]:
                try:
                    counts[r["measure"].strip()] = int(r["count"].strip())
                except ValueError:
                    faults.append(f"count for '{r['measure']}' is not a number")
        if tb["header"][:1] == ["id"] and "blocking" in tb["header"]:
            for r in tb["rows"]:
                fid, status = r["id"].strip(), r.get("status", "").strip()
                findings[fid] = r
                if status not in ("open", "fixed"):
                    faults.append(f"{fid}: status '{status}' is not open or fixed")
                if r.get("blocking", "").strip() != "yes" or status == "fixed":
                    continue
                h = handed.get(fid)
                if not h:
                    faults.append(f"{fid}: blocking finding is still {status or 'open'}"
                                  + (f"; after round {LAST_ROUND}, hand it to the person with scripts/open_finding.py"
                                     if rnd >= LAST_ROUND else ""))
                elif rnd < LAST_ROUND:
                    faults.append(f"{fid}: handed to the person in round {rnd}; only round {LAST_ROUND} may do that. "
                                  "Fix it and run the next round")
                else:
                    to_person.append(f"{fid}: {h.get('why left open', '').strip()}")
    for fid, h in handed.items():
        if fid not in findings:
            faults.append(f"{OPEN_SECTION}: {fid} is not a finding in this round")
        elif findings[fid].get("status", "").strip() == "fixed":
            faults.append(f"{OPEN_SECTION}: {fid} is fixed; take it out")
        if not h.get("what", "").strip() or not h.get("why left open", "").strip():
            faults.append(f"{OPEN_SECTION}: {fid} needs a what and a why left open")
    # blind door tests (e2e2.34): the reviewer answered the 7 tests on blind_doors.py's copy, before it read the
    # maker's. A blind 'yes' the maker wrote 'no' needs a wrong-door finding on that outcome.
    blind = read_blind(t)
    for o in outs:
        if o["b"].get("door", "").strip() != "two-way":
            continue
        got = blind.get(o["id"])
        if not got:
            faults.append(f"{o['id']}: no row in '## {BLIND_SECTION}'; answer the 7 tests on "
                          f"{BLIND_DIR}/{o['id']}.md (scripts/blind_doors.py) before you read the maker's")
            continue
        maker = door_tests(o["b"].get("door_tests", ""))
        for test in DOOR_TESTS:
            if got.get(test) not in ("yes", "no"):
                faults.append(f"{o['id']}: blind '{test}' is '{got.get(test)}', not yes or no")
            elif got[test] == "yes" and maker.get(test, ("?",))[0] != "yes" and not any(
                    r.get("outcome", "").strip() == o["id"] and r.get("kind", "").strip() == "wrong-door"
                    for r in findings.values()):
                faults.append(f"{o['id']}: blind '{test}' is yes, the maker wrote no, and there is no wrong-door "
                              "finding for it")
    quotes = sum(1 for o in outs if SRC.fullmatch(o["b"].get("reference", "").strip()))
    two_way = sum(1 for o in outs if o["b"].get("door", "").strip() == "two-way")
    want = {"outcomes checked": len(outs), "reference quotes opened": quotes,
            "two-way doors re-tested": two_way, "pre-mortems written": len(outs)}
    for k, v in want.items():
        if counts.get(k, -1) < v:
            faults.append(f"'{k}' is {counts.get(k, 'missing')}, needs at least {v}")
    return faults, to_person


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("slice_dir")
    ap.add_argument("--book", required=True)
    ap.add_argument("--decisions")
    ap.add_argument("--reference")
    ap.add_argument("--ref-alias", default=None)
    ap.add_argument("--standing")
    ap.add_argument("--final", action="store_true")
    ap.add_argument("--full", action="store_true")
    a = ap.parse_args()
    failed = False
    for cid, blocking, name, items in run(a.slice_dir, a.book, a.decisions, a.reference, a.ref_alias,
                                          a.standing, a.final):
        print(f"{cid} {'block' if blocking else 'report'} {len(items)} {items[:5]}  # {name}")
        if a.full:
            for i in items:
                print(f"    {i}")
        failed |= blocking and bool(items)
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
