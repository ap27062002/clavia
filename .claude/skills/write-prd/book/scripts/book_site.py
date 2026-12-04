#!/usr/bin/env python3
"""The book's dashboard: one local page that shows how healthy each feature is, with a prompt to fix each problem.

    python3 book_site.py <book>                  read the book once, then serve the page on http://127.0.0.1:8765
    python3 book_site.py <book> --port 9000      the same, on another port
    python3 book_site.py <book> --out <dir>      write the page as <dir>/index.html, then stop

The page is book_site.html, the same for every app. This script reads the book and fills the page's one
data block (dashboard_data); the page draws everything from it. It has 2 tabs:
- Dashboard: since yesterday, the features worst first, rules proven over time, tests per feature, features
  due for a gap scan, questions answered and gaps per week.
- Features: one card per feature with one tile per rule, last night's changes replayed, and a prompt for any
  group of tiles. A card opens the feature: its rules by state, questions, gaps and book check.
Every state, colour and card title explains itself in a tooltip; the Features tab also lists what each colour means.

The history comes from the rows of <book>/data/health.json that health.py --save writes each night (lead-loop N4).
With fewer than 2 saved rows the charts that need history say so instead of drawing.

Every problem's prompt comes from one table, PROMPTS, keyed by the kind of problem. A kind that /next-step has a
step for takes its skill from next_step.py's STEPS, so the page and /next-step never name different skills.

It only reads. It never writes inside the book or the repo that holds it: it never calls check.py's main
(a full run there can rewrite known-faults.json), only check.run, read_known and apply_known.
The book is read once at start, because the book check takes about a minute on a big book.
The page's "Read again" button reads it again.
Standard library only.
"""
import argparse
import datetime
import json
import http.server
import importlib.util
import os
import re
import subprocess
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import check  # noqa: E402
import data  # noqa: E402
import levels  # noqa: E402
import md  # noqa: E402
import parse  # noqa: E402
import pm_questions  # noqa: E402
import health  # noqa: E402
import render  # noqa: E402
from ids import action_of, thing_of  # noqa: E402

SKILLS = os.path.normpath(os.path.join(HERE, "..", "..", ".."))


def _load(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


next_step = _load("book_site_next_step", os.path.join(SKILLS, "next-step", "scripts", "next_step.py"))
# pm-loop's own card and order, so the page's answer mode asks what a PM session would ask, in the same order
question_card = _load("book_site_question_card", os.path.join(SKILLS, "pm-loop", "scripts", "question_card.py"))
groups = _load("book_site_groups", os.path.join(SKILLS, "pm-loop", "scripts", "groups.py"))
PERSON = re.compile(r"[A-Z][a-z]+(?: [A-Z][a-z]+){0,3}")   # a name of 1 to 4 words, not "Atlas LB-622"
RULE_ID = re.compile(r"\b[a-z0-9][a-z0-9-]*(?:\.[a-z0-9][a-z0-9-]*){2,}\b")


def plain_ask(text, titles):
    """The question's words with each rule id it quotes swapped for the rule's title, so a PM can read it."""
    return RULE_ID.sub(lambda m: "\u201c" + titles[m.group(0)] + "\u201d" if m.group(0) in titles else m.group(0), text or "")


def answer_names(B, book, pm):
    """The full names of people who answered before, most answers first, then the people in the app's settings.
    The page's name box takes only these names, so one person is never saved under two spellings."""
    seen = [r.get("by") or "" for r in B["answers"].values()]
    try:
        with open(os.path.join(pm, "answers.md"), encoding="utf-8") as fh:
            who = None
            for line in fh:
                cells = [c.strip() for c in line.strip().strip("|").split("|")] if line.startswith("|") else []
                if who is None and "who" in cells:
                    who = cells.index("who")
                elif who is not None and len(cells) > who:
                    seen.append(cells[who])
    except OSError:
        pass
    try:
        listed = [n for names in groups.people(groups.load(book)).values() for n in names]
    except Exception:  # noqa: BLE001  an app with no settings file still has the names above
        listed = []
    count = {}
    for raw, add in [(n, 1) for n in seen] + [(n, 0) for n in listed]:
        n = raw.split(" (")[0].split(",")[0].strip()   # "Ana Lima (Atlas reply ...)" is Ana Lima
        if PERSON.fullmatch(n):
            count[n] = count.get(n, 0) + add
    # one person, one name: "Yash" and "Harshal Kotti" go into "Yash Goyal" and "Harshal Baban Kotti", the
    # longest name whose words hold theirs in order. A one-word name with no full name is left out.
    for n in sorted(count, key=lambda x: len(x.split())):
        words = n.split()
        full = [m for m in count if len(m.split()) > len(words) and m.split()[0] == words[0]
                and (len(words) == 1 or m.split()[-1] == words[-1])]
        if full:
            m = max(full, key=lambda x: (len(x.split()), count[x]))
            count[m] += count.pop(n)
    count = {n: c for n, c in count.items() if len(n.split()) > 1}
    return sorted(count, key=lambda n: (-count[n], n.lower()))


def answer_cards(B, book, root, titles, feature_of_question):
    """The questions the PM can answer now, as cards for the page's answer mode, in pm-loop's order
    (next_questions.pick: returned ones first, then main before edge, one-way doors first). Each card holds
    what question_card.py shows: the question, the lettered options, the book's pick, what happens if nobody
    answers, and what it decides. The page never picks for the PM; it only marks the book's pick."""
    pm = check.specs_dir_for(book)
    try:
        got = question_card.next_questions.pick(book, pm, B=B)
    except Exception as e:  # noqa: BLE001  a book pm-loop cannot read shows no answer mode, and says why
        return {"cards": [], "error": str(e)[:300]}
    cards = []
    for item in got["ready"]:
        q, sids = question_card.find(book, pm, item["id"], B)
        if not q:
            continue
        opts = question_card.options(q)
        pick = next((letter for letter, shown, _ in opts if shown.endswith(pm_questions.REC)), None)
        cards.append({"id": item["id"], "ask": plain_ask(q.get("ask", ""), titles),
                      "plain": (q.get("plain") or "").strip(), "example": (q.get("example") or "").strip(),
                      "options": [{"letter": letter, "text": bare} for letter, _, bare in opts],
                      "book_pick": pick, "if_none": plain_ask(pm_questions.default_text(q), titles),
                      "decides": [titles.get(b, b) for b in md.as_list(q.get("blocks"))],
                      "door": "one-way" if q.get("door", "").strip() == "one-way" else "two-way",
                      "level": (q.get("level") or "main").strip(), "returned": item.get("reason", ""),
                      "feature": feature_of_question.get(item["id"], ""), "slices": sids})
    rel = lambda p: os.path.relpath(p, root)  # noqa: E731
    return {"cards": cards, "names": answer_names(B, book, pm), "book": rel(book), "pm": rel(pm),
            "later": len(got["later"]), "held": len(got["held"]),
            "waiting": len(got["waiting"]),
            "verified": sum(1 for q in B["questions"].values() if (q.get("status") or "").strip() == "answered")}
STEP_SKILL = {s["step"]: s["skill"] for s in next_step.STEPS}

NO_FEATURE = render.NO_FEATURE
COLUMNS = ["open gaps", "one-way questions", "two-way questions", "rules with no proof row", "proofs not agreed", "proofs stale",
           "proofs failing", "proofs never run", "check blocks", "other", "check warns"]

# One row per kind of problem. `column`: where the home page counts it. `step`: the /next-step step that does
# this work; the skill is that step's skill. `skill`: only for a kind no step covers. `what` says what is wrong,
# `job` what to do, `done` how to tell it is done. {item}, {feature}, {book}, {scripts} and {skills}
# fill every row; the other {names} come from the problem. A group prompt (every problem of one kind in one
# feature, or of one check) uses `job` and `done` with {item} as "it".
PROMPTS = {
    "gap": {
        "column": "open gaps", "step": "build",
        "what": "Gap row {item} ({severity}) says the code does not do what book row {book_id} says: {code_does}",
        "job": "Find the Atlas ticket that carries {item} (lead-loop files one for each confirmed gap row; with none "
               "yet, run /next-step's gaps step first). Then run `/next-step <that ticket key>`: dev-loop takes it "
               "through the stations to a PR.",
        "done": "`python3 {scripts}/data.py get {book} gaps {item}` shows the row closed: status fixed (write-back), "
                "or dropped with a reason that starts `fixed:` (lead-loop's close_done.py, once its ticket is Done)."},
    "gap-candidate": {
        "column": "other", "step": None, "skill": "scan-gaps",
        "what": "Gap row {item} is a candidate: nobody has confirmed or dropped it yet (book row {book_id}).",
        "job": "Read the code it quotes and confirm or drop {item}, with the reason.",
        "done": "`python3 {scripts}/data.py get {book} gaps {item}` shows status confirmed or dropped."},
    "question-one-way": {
        "column": "one-way questions", "step": "questions",
        "what": "One-way question {item} ({level}) is open. It blocks {blocks}.",
        "job": "Put {item} on the PM's session cards. A named person answers it. Do not decide it yourself.",
        "done": "{item} has status: answered on its page, and `python3 {scripts}/check.py {book} --done` "
                "shows no D1 item for it."},
    "question-two-way": {
        "column": "two-way questions", "step": "questions",
        "what": "Two-way question {item} ({level}) is open. It blocks {blocks}.",
        "job": "Ask {item} in the PM's session, or, where the book's reference answers it, write the decision page.",
        "done": "{item} has status: answered on its page."},
    "answer-waiting": {
        "column": "other", "step": "verify",
        "what": "Question {item} is answered, but not verified yet: its saved answer is not carried into the book.",
        "job": "carry-in-loop verifies it: file a 'Carry in PM answers' ticket. By hand: `python3 {skills}/pm-loop/"
               "scripts/carry_in.py start --book {book} --pm <work>/pm --all`, then `carry_in.py check`.",
        "done": "{item} has status: answered on its page and carry_in.py check passes it."},
    "edge-ready": {
        "column": "other", "step": "edge",
        "what": "Feature {item} is at depth small and all its main questions are answered.",
        "job": "Ask the PM once whether to open its edge questions. On yes, run "
               "`python3 {scripts}/open_edge.py {book} --feature {item}`.",
        "done": "{item} is at depth full on its page and in part-0-front/features.md."},
    "rule-no-proof": {
        "column": "rules with no proof row", "step": "proofs",
        "what": "Rule {item} needs a proof row and has none.",
        "job": "Run write-proofs for feature {feature}: it writes the rows from the book alone, a fresh reviewer "
               "tries to break them, and `python3 {skills}/write-proofs/scripts/feature_proofs.py agree {book} "
               "--feature {feature} --review <work>/proofs/<feature>-review.md` agrees them.",
        "done": "an agreed row in data/proofs.json names {item} in its proves list."},
    "rule-no-proof-waits": {
        "column": "rules with no proof row", "step": "questions",
        "what": "Rule {item} needs a proof row, but its feature still has {waiting} open main questions, so /next-step "
                "writes no proof row for it yet.",
        "job": "Answer the feature's open main questions first; they are listed on this page.",
        "done": "the feature has no open main question. Then {item} shows as rule-no-proof and gets its row."},
    "proof-draft": {
        "column": "proofs not agreed", "step": "proofs",
        "what": "Proof row {item} is a draft, so it proves nothing yet ({proves}).",
        "job": "Run write-proofs for feature {feature}: a fresh reviewer reads {item}, and "
               "`python3 {skills}/write-proofs/scripts/feature_proofs.py agree {book} --feature {feature} "
               "--review <work>/proofs/<feature>-review.md` agrees it once the review is clean.",
        "done": "`python3 {scripts}/data.py get {book} proofs {item}` shows status agreed."},
    "proof-stale": {
        "column": "proofs stale", "step": "proofs",
        "what": "Proof row {item} was agreed on {agreed}, but its words or the sentence of a rule it proves "
                "changed since ({proves}).",
        "job": "Run write-proofs for feature {feature}: read the rules again, fix {item} to match, and agree it "
               "again with `python3 {skills}/write-proofs/scripts/feature_proofs.py agree {book} --feature {feature} "
               "--review <work>/proofs/<feature>-review.md`.",
        "done": "`python3 {scripts}/data.py get {book} proofs {item}` shows status agreed, agreed after the rule "
                "last changed, and this page no longer lists it as stale."},
    "proof-fail": {
        "column": "proofs failing", "step": None, "skill": "next-step",
        "what": "Proof row {item} fails: {last}.",
        "job": "Run `/next-step proof row {item} fails: {last}`. It files the failure as a bug ticket, and the "
               "line's first station decides whether the code or the book is wrong.",
        "done": "the next run of {item} passes."},
    "proof-never-run": {
        "column": "proofs never run", "step": None, "skill": "prove",
        "what": "Proof row {item} is agreed and has no pass yet: {last}.",
        "job": "Run it with the nightly run: `python3 {skills}/prove/scripts/all_rows.py plan --book {book} --out "
               "<work>/proof-runs`, run the cases plan.json lists, then `python3 {skills}/prove/scripts/all_rows.py "
               "record --book {book} --work <work> --date <today>`.",
        "done": "its last run is a pass."},
    "check-block": {
        "column": "check blocks", "step": "book",
        "what": "Book check {check} blocks: {text}",
        "job": "Fix the book page so check {check} no longer names {item}.",
        "done": "`python3 {scripts}/check.py {book} --only {check}` no longer lists {item}."},
    "check-warn": {
        "column": "check warns", "step": "book",
        "what": "Book check {check} warns (an old fault listed in known-faults.json): {text}",
        "job": "Fix the book page so check {check} no longer names {item}.",
        "done": "`python3 {scripts}/check.py {book} --only {check}` no longer lists {item}."},
    "action-too-big": {
        "column": "other", "step": "split",
        "what": "Action {item} has {count} main rules, more than one ticket may reach ({cap}).",
        "job": "Split {item} into one action per trigger with write-prd Way 3, one change note, then a fresh "
               "reviewer.",
        "done": "check R39 no longer lists {item}."},
}


def skill_of(kind):
    """The skill a kind's prompt names: its /next-step step's skill, else its own."""
    row = PROMPTS[kind]
    return STEP_SKILL[row["step"]] if row.get("step") else row["skill"]


def missing_skills(table=None):
    """Kinds whose skill has no folder in skills/, or whose step /next-step does not have."""
    out = []
    for kind, row in (table or PROMPTS).items():
        if row.get("step") and row["step"] not in STEP_SKILL:
            out.append(f"{kind}: no /next-step step {row['step']}")
            continue
        skill = STEP_SKILL[row["step"]] if row.get("step") else row.get("skill", "")
        if not os.path.isfile(os.path.join(SKILLS, skill, "SKILL.md")):
            out.append(f"{kind}: no skill folder {skill}")
    return out


class Fill(dict):
    def __missing__(self, key):
        return "{" + key + "}"


def path_for_prompt(path):
    """A path as a prompt shows it: from the folder the page was started in (the app root) when it is inside it,
    so a prompt works on any laptop that has the app; else in full."""
    rel = os.path.relpath(path)
    return path if rel.startswith("..") else rel


def prompt_of(p, book, many=None):
    """The prompt for one problem, or with many=[ids], for every problem of its kind in its feature."""
    row = PROMPTS[p["kind"]]
    book = path_for_prompt(book)
    f = Fill(p, skill=skill_of(p["kind"]), book=book, scripts=path_for_prompt(HERE), skills=path_for_prompt(SKILLS))
    head = f"Run the {f['skill']} skill on the book {book}" + \
        ("." if p["feature"] == NO_FEATURE else f", feature {p['feature']}.")
    if many is None:
        return " ".join([head, row["what"].format_map(f), row["job"].format_map(f), "Done when " + row["done"].format_map(f)])
    f["item"] = "it"
    many = list(dict.fromkeys(many))
    shown = ", ".join(many[:40]) + (f" and {len(many) - 40} more" if len(many) > 40 else "")
    return " ".join([head, f"These {len(many)} items have this problem ({p['kind']}): {shown}.",
                     row["job"].format_map(f), "Done when, for each one, " + row["done"].format_map(f)])


# ---- reading the book ---------------------------------------------------------------------------

def page_of_feature(value, pages):
    """A feature page id from a feature page id or a scope row id (feat.<page>.scope.<row>), or None."""
    page = ".".join((value or "").split(".")[:2])
    return page if page in pages else None


def screen_features(B, pages):
    """{screen id: feature page id}, from the first control on the screen whose action has a home feature."""
    out = {}
    for cid, c in sorted(B["controls"].items()):
        screen = ".".join(cid.split(".")[:2])
        f = levels.feature_of_block(B, (c.get("action") or "").strip(), pages) if c.get("action") else None
        if f and screen not in out:
            out[screen] = f
    return out


def feature_of_id(B, i, pages, screens):
    if i.startswith("screen."):
        return screens.get(".".join(i.split(".")[:2]))
    return levels.feature_of_block(B, i, pages)


def check_item_home(B, item, pages, screens):
    """(feature, id) for one check item: the first id in it that has a feature, else the page it names."""
    text = str(item)
    first = check.first_id(text)
    for i in [first] + sorted(parse.ids_in(text), key=text.find):
        f = feature_of_id(B, i, pages, screens)
        if f:
            return f, i
    rel = first.split(":")[0]
    fm = B["pages"].get(rel)
    if fm and fm.get("id"):
        f = page_of_feature(fm["id"], pages) or feature_of_id(B, fm["id"], pages, screens)
        if f:
            return f, fm["id"]
    return None, first


def read_book(book):
    """Everything the pages show, read once: {features, problems, seconds, book}."""
    start = time.time()
    B = parse.parse(book)
    pages = levels.feature_pages(B)
    screens = screen_features(B, pages)
    proofs, runs, gaps = data.load(book, "proofs"), data.load(book, "runs"), data.load(book, "gaps")
    problems = []

    def add(kind, feature, item, **fields):
        problems.append(dict(fields, kind=kind, feature=feature or NO_FEATURE, item=item))

    for r in gaps:
        if r["status"] not in ("confirmed", "candidate"):
            continue
        f = page_of_feature(r.get("feature"), pages) or levels.feature_of_block(B, r["book_id"], pages)
        add("gap" if r["status"] == "confirmed" else "gap-candidate", f, r["id"], book_id=r["book_id"],
            severity=r.get("severity") or "normal", code_does=(r.get("code_does") or "").strip() or "no words",
            action=action_of(r["book_id"]) or r["book_id"], about=r["book_id"])

    items, _titles = pm_questions.collect(book, B)
    open_main = {}
    for i in items:
        blocks = ", ".join(md.as_list(i["q"].get("blocks"))) or "nothing named"
        about = (md.as_list(i["q"].get("blocks")) or [i["id"]])[0]
        if i["row"]:
            add("answer-waiting", i["feature"], i["id"], about=about)
            continue
        if i["level"] == "main" and i["feature"]:
            open_main[i["feature"]] = open_main.get(i["feature"], 0) + 1
        if i["open"]:
            add("question-" + i["door"], i["feature"], i["id"], level=i["level"], blocks=blocks, about=about)
    for f in levels.features_ready_for_edge(levels.feature_depths(book), open_main):
        add("edge-ready", f, f, about=f)

    proven = set()
    for row in proofs:
        rules = render.common.rules_of_row(B, render.book_row(row))
        proven.update(rules)
        f = page_of_feature(row["feature"], pages) or next(
            (x for x in (levels.feature_of_block(B, r, pages) for r in rules) if x), None)
        fields = dict(proves=", ".join(row["proves"]) or "nothing named", about=(rules or row["proves"] or [row["id"]])[0])
        state, result = render.state_of(B, row), render.result_of(B, row, runs)
        last = render.last_per_check(row, runs)
        last_text = "; ".join(f"{c['where']} {last[c['where']][1]} {last[c['where']][0][:10]}" if c["where"] in last
                              else f"{c['where']} never run" for c in row["checks"])
        if state == "draft":
            add("proof-draft", f, row["id"], **fields)
        elif state == "stale":
            add("proof-stale", f, row["id"], agreed=row["agreed"]["date"], **fields)
        elif result == "fail":
            add("proof-fail", f, row["id"], last=last_text, **fields)
        elif result == "not run":
            add("proof-never-run", f, row["id"], last=last_text, **fields)
    for rid in sorted(B["rules"]):
        if rid not in proven and render.common.needs_row(B, rid, pages):
            # /next-step's proofs step takes a feature only once its main questions are answered (make_health.py)
            f = levels.feature_of_block(B, rid, pages)
            if open_main.get(f):
                add("rule-no-proof-waits", f, rid, waiting=open_main[f], about=rid)
            else:
                add("rule-no-proof", f, rid, about=rid)

    for aid, n in levels.too_big_actions(B).items():
        add("action-too-big", levels.feature_of_block(B, aid, pages), aid, count=n, cap=levels.TICKET_RULES_CAP, about=aid)

    res = check.run(book)
    check.apply_known(res, check.read_known(book))
    for cid, r in res.items():
        if r.get("skipped") or not r["blocking"]:
            continue
        for kind, got in (("check-block", r["items"]), ("check-warn", r.get("warned", []))):
            for it in got:
                f, about = check_item_home(B, it, pages, screens)
                add(kind, f, about, check=cid, text=str(it), about=about)

    features = {}
    for fid, fm in pages.items():
        features[fid] = {"id": fid, "title": fm.get("title") or fid, "depth": (fm.get("depth") or "").strip()}
    if any(p["feature"] == NO_FEATURE for p in problems):
        features[NO_FEATURE] = {"id": NO_FEATURE, "title": "Problems with no feature found", "depth": ""}
    return {"runs": runs, "book": os.path.abspath(book), "B": B, "pages": pages, "titles": pm_questions.rule_titles(B), "features": features, "problems": problems,
            "seconds": round(time.time() - start, 1), "read_at": time.strftime("%Y-%m-%d %H:%M")}




def counts(problems):
    c = {col: 0 for col in COLUMNS}
    for p in problems:
        c[PROMPTS[p["kind"]]["column"]] += 1
    return c



# ---- the dashboard's data ------------------------------------------------------------------------

PAGE = os.path.join(HERE, "book_site.html")
DATA_BLOCK = '<script type="application/json" id="book-data"></script>'
# Chart.js 4.5.1 (MIT), kept beside the page and put inside it, so the page needs no network for its charts.
CHART_JS = os.path.join(HERE, "chart.umd.min.js")
CHART_TAG = '<script src="chart.umd.min.js"></script>'
SCAN_EVERY_DAYS = 21
FAIL_KINDS = ("gap", "proof-fail", "check-block")


def git(root, *args):
    r = subprocess.run(["git", "-C", root, *args], capture_output=True, text=True)
    return r.stdout if r.returncode == 0 else ""


def days_ago(day, today):
    try:
        return (datetime.date.fromisoformat(today) - datetime.date.fromisoformat(day[:10])).days
    except (TypeError, ValueError):
        return None


def last_night(root, runs, today):
    """One line: when the nightly run (newest nightly/<date> branch) and the proof rows (newest run) last ran."""
    nights = sorted(ln.strip().rsplit("/", 1)[-1] for ln in git(
        root, "for-each-ref", "--format=%(refname)", "refs/remotes/origin/nightly/", "refs/heads/nightly/").splitlines()
        if ln.strip())
    tests = sorted(str(r.get("time", ""))[:10] for r in runs if r.get("time"))

    def when(day):
        d = days_ago(day, today) if day else None
        return "never seen" if d is None else "today" if d == 0 else "yesterday" if d == 1 else f"{d} days ago"
    night = when(nights[-1] if nights else None)
    return {"nightly": night, "tests": when(tests[-1] if tests else None), "ran": night in ("today", "yesterday"),
            "date": nights[-1] if nights else None}


def last_scans(root):
    """Feature id -> the date of its last gap scan: the newest 'Nightly review: <feature>, <date>' commit."""
    pick = _load("book_site_pick", os.path.join(SKILLS, "lead-loop", "scripts", "pick_feature.py"))
    try:
        return pick.last_reviewed(root)
    except Exception:  # noqa: BLE001  no git: no scan dates, the widget says so
        return {}


def _why(c, holds):
    """The feature's biggest problem in a few words, worst kind first."""
    parts = [(c["proofs failing"], "test fails", "tests fail"), (c["open gaps"], "gap is open", "gaps are open"),
             (c["check blocks"], "book check item", "book check items"),
             (c["one-way questions"] + c["two-way questions"], "question is open", "questions are open"),
             (c["rules with no proof row"] + c["proofs not agreed"] + c["proofs stale"], "rule needs a test", "rules need a test"),
             (c["proofs never run"], "test never ran", "tests never ran")]
    words = [f"{n} {one if n == 1 else many}" for n, one, many in parts if n][:2]
    text = " and ".join(words)
    if holds and (c["one-way questions"] + c["two-way questions"]) and len(words) == 1:
        text += f", holding back {holds} rules"
    return text[:1].upper() + text[1:] if text else ""


def _weeks(today, n=8):
    """The Monday of each of the last n weeks, oldest first, and their labels; the last is this week."""
    d = datetime.date.fromisoformat(today)
    monday = d - datetime.timedelta(days=d.weekday())
    starts = [monday - datetime.timedelta(weeks=n - 1 - i) for i in range(n)]
    labels = [f"{s.strftime('%b')} {s.day}" for s in starts[:-1]] + ["This week"]
    return starts, labels


def history(rows, now, answers, today):
    """What the dashboard's charts draw, from the saved daily rows plus today's state."""
    days = sorted([r for r in rows if r.get("book") and r["date"] < today], key=lambda r: r["date"])
    days = [(r["date"], r["book"]) for r in days][-30:] + [(today, now)]
    out = {"proven_by_day": [b["rules"] - len(b["not_passing"]) for _, b in days], "days": len(days)}
    answered = {}
    for a in answers:
        answered[a["date"][:10]] = answered.get(a["date"][:10], 0) + 1
    if len(days) >= 2:
        last7 = days[-8:]
        since = {"proven": [], "failing": [], "answered": [], "new_questions": []}
        for (d0, b0), (d1, b1) in zip(last7, last7[1:]):
            n0, n1 = b0["not_passing"], b1["not_passing"]
            since["proven"].append(sum(1 for r in n0 if r not in n1))
            since["failing"].append(sum(1 for r, s in n1.items() if s == "fail" and n0.get(r) != "fail"))
            since["answered"].append(answered.get(d1, 0))
            since["new_questions"].append(len(set(b1["open_questions"]) - set(b0["open_questions"])))
        out["since"] = since
    starts, labels = _weeks(today)
    out["weeks"] = labels
    ends = starts[1:] + [datetime.date.fromisoformat(today) + datetime.timedelta(days=1)]
    out["answered_by_week"] = [sum(n for d, n in answered.items() if s.isoformat() <= d < e.isoformat())
                               for s, e in zip(starts, ends)]

    def per_week(key):
        vals = []
        for s, e in zip(starts, ends):
            inside = [b for d, b in days if s.isoformat() <= d < e.isoformat()]
            vals.append(len(inside[-1][key]) if inside else None)
        return vals if sum(v is not None for v in vals) >= 2 else None
    out["open_questions_by_week"] = per_week("open_questions")
    out["open_gaps_by_week"] = per_week("open_gaps")
    asked = {}
    for d, b in days:
        for q in b["open_questions"]:
            asked.setdefault(q, d)
    waits = [days_ago(asked[a["question"]], a["date"][:10]) for a in answers
             if a.get("question") in asked and a["date"][:10] >= starts[0].isoformat()]
    waits = [w for w in waits if w is not None and w >= 0]
    out["days_to_answer"] = round(sorted(waits)[len(waits) // 2], 1) if waits else None
    return out


def dashboard_data(site, today=None, serving=False):
    """The one JSON object the page draws from. Its shape is written at the data block in book_site.html."""
    today = today or datetime.date.today().isoformat()
    B, book, pages, problems, titles = site["B"], site["book"], site["pages"], site["problems"], site["titles"]
    root = subprocess.run(["git", "-C", book, "rev-parse", "--show-toplevel"], capture_output=True, text=True).stdout.strip() \
        or os.path.dirname(book)
    now = health.book_state(B, book)
    feature_of = now.pop("_feature")
    rows = data.load(book, "health")
    before = max((r for r in rows if r.get("book") and r["date"] < today), key=lambda r: r["date"], default=None)
    was_np = before["book"]["not_passing"] if before else None
    proofs_of = {}
    for row in data.load(book, "proofs"):
        for rid in render.common.rules_of_row(B, render.book_row(row)):
            proofs_of.setdefault(rid, []).append(row["id"])
    rank = {k: i for i, k in enumerate(("gap", "proof-fail", "question-one-way", "question-two-way", "rule-no-proof-waits",
                                        "rule-no-proof", "proof-draft", "proof-stale", "proof-never-run"))}
    for_rule = {}
    for p in problems:
        for rid in {p.get("about"), p["item"], *[x.strip() for x in p.get("proves", "").split(",")]}:
            if rid in feature_of:
                for_rule.setdefault(rid, []).append(p)
    scans = last_scans(root)
    saved = sorted([r for r in rows if r.get("book")], key=lambda r: r["date"], reverse=True)
    features = []
    for fid in pages:
        mine = [p for p in problems if p["feature"] == fid]
        rids = sorted(r for r, f in feature_of.items() if f == fid)
        if not rids and not mine:
            continue
        rules = []
        for rid in rids:
            state = now["not_passing"].get(rid, "pass")
            ps = sorted(for_rule.get(rid, []), key=lambda p: rank.get(p["kind"], 99))
            rule = {"id": rid, "name": titles.get(rid) or rid, "state": state,
                    "was": (was_np.get(rid, "pass") if was_np is not None else state),
                    "text": check.rule_sentence(B["rules"][rid]).replace("**", "").strip(),
                    "test": (proofs_of.get(rid) or [""])[0]}
            if ps:
                rule["prompt"] = prompt_of(ps[0], book)
            rules.append(rule)
        questions = [{"id": p["item"], "text": (B["questions"].get(p["item"]) or {}).get("ask", p["item"]),
                      "must_ask": p["kind"] == "question-one-way", "prompt": prompt_of(p, book),
                      "holds": sum(1 for x in md.as_list((B["questions"].get(p["item"]) or {}).get("blocks"))),
                      **({"answered": True} if p["kind"] == "answer-waiting" else {})}
                     for p in mine if p["kind"].startswith("question-") or p["kind"] == "answer-waiting"]
        gaps = [{"id": p["item"], "text": p["code_does"], "rule": p["book_id"], "high": p["severity"] != "normal",
                 "prompt": prompt_of(p, book)} for p in mine if p["kind"] == "gap"]
        checks = [{"id": p["check"], "text": p["text"], "prompt": prompt_of(p, book)} for p in mine if p["kind"] == "check-block"]
        healthy_days = 0
        if all(r["state"] == "pass" for r in rules) and not (questions or gaps or checks):
            for r in saved:
                if r["date"] >= today:
                    continue
                if any(feature_of.get(x) == fid for x in r["book"]["not_passing"]):
                    break
                healthy_days += 1
        scan = scans.get(fid)
        features.append({"id": fid, "name": site["features"][fid]["title"], "rules": rules, "questions": questions,
                         "gaps": gaps, "checks": checks, "healthy_days": healthy_days,
                         "why": _why(counts(mine), sum(q["holds"] for q in questions)),
                         "last_scan_days": days_ago(scan, today) if scan else None,
                         "scan_prompt": prompt_of({"kind": "scan-due", "feature": fid, "item": fid}, book)
                         if "scan-due" in PROMPTS else ""})
    feature_of_question = {q["id"]: f["id"] for f in features for q in f["questions"]}
    answer = answer_cards(B, book, root, titles, feature_of_question)
    app = os.path.basename(root) or "this app"
    return {"app": app, "read": site["read_at"], "demo": False, "scan_every_days": SCAN_EVERY_DAYS,
            "night": last_night(root, site["runs"], today), "reload": "/reload" if serving else "",
            "history": history(rows, now, data.load(book, "answers"), today), "features": features,
            "answer": answer}


def page_html(site, today=None, serving=False):
    """book_site.html with the data block filled: one full page."""
    with open(PAGE, encoding="utf-8") as fh:
        page = fh.read()
    blob = json.dumps(dashboard_data(site, today, serving), ensure_ascii=False).replace("</", "<\\/")
    page = page.replace(DATA_BLOCK, f'<script type="application/json" id="book-data">{blob}</script>', 1)
    with open(CHART_JS, encoding="utf-8") as fh:
        page = page.replace(CHART_TAG, "<script>" + fh.read() + "</script>", 1)  # the file has no "</script"
    return ('<!doctype html>\n<html lang="en">\n<meta name="viewport" content="width=device-width, initial-scale=1, '
            'viewport-fit=cover">\n' + page + "\n</html>\n")


def build_pages(site, serving=False):
    """{relative path: html}. The server and --out show the same dict."""
    return {"index.html": page_html(site, serving=serving)}


# ---- writing and serving ------------------------------------------------------------------------

def repo_root(book):
    r = subprocess.run(["git", "-C", book, "rev-parse", "--show-toplevel"], capture_output=True, text=True)
    return r.stdout.strip() if r.returncode == 0 else os.path.abspath(book)


def inside(path, folder):
    path, folder = os.path.realpath(path), os.path.realpath(folder)
    return path == folder or path.startswith(folder.rstrip(os.sep) + os.sep)


def write_pages(pages, out):
    for rel, text in pages.items():
        p = os.path.join(out, rel)
        os.makedirs(os.path.dirname(p), exist_ok=True)
        with open(p, "w", encoding="utf-8") as fh:
            fh.write(text)


def serve(book, port):
    state = {}

    def load():
        print(f"reading {book} (the book check takes about a minute on a big book) ...", flush=True)
        state["pages"] = build_pages(read_book(book), serving=True)

    class Handler(http.server.BaseHTTPRequestHandler):
        def do_GET(self):
            path = self.path.split("?")[0].lstrip("/")
            if path == "reload":
                load()
                self.send_response(303)
                self.send_header("Location", "/")
                self.end_headers()
                return
            text = state["pages"].get(path or "index.html")
            if text is None:
                self.send_error(404, "no such page")
                return
            body = text.encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)

        def log_message(self, *args):
            pass

    try:   # take the port before the minute-long read, so a port in use is said at once
        server = http.server.HTTPServer(("127.0.0.1", port), Handler)
    except OSError as e:
        print(f"refused: port {port} is in use ({e.strerror}); pick another with --port", file=sys.stderr)
        return 2
    load()
    print(f"open http://127.0.0.1:{port}/  (Ctrl+C stops it)", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    server.server_close()
    return 0


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("book", help="the book folder")
    ap.add_argument("--port", type=int, default=8765)
    ap.add_argument("--out", help="write the pages into this folder and stop, instead of serving them")
    a = ap.parse_args(argv)
    if not os.path.isdir(a.book):
        print(f"no such folder: {a.book}", file=sys.stderr)
        return 2
    book = os.path.abspath(a.book)
    bad = missing_skills()
    if bad:
        print("refused: a prompt names a skill that does not exist: " + "; ".join(bad), file=sys.stderr)
        return 1
    try:
        if a.out:
            if inside(a.out, book) or inside(a.out, repo_root(book)):
                print(f"refused: {a.out} is inside the book or its repo; pick a folder outside it", file=sys.stderr)
                return 2
            site = read_book(book)
            write_pages(build_pages(site), a.out)
            print(f"wrote {os.path.join(a.out, 'index.html')} ({len(site['features'])} features, "
                  f"{len(site['problems'])} problems, read in {site['seconds']} s)")
            return 0
        return serve(book, a.port)
    except data.DataError as e:
        print(f"refused: {e}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
