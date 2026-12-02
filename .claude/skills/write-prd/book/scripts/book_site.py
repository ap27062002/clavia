#!/usr/bin/env python3
"""A local web page for the whole book: what is left in each feature, every problem, and a prompt to fix each one.

    python3 book_site.py <book>                  read the book once, then serve it on http://127.0.0.1:8765
    python3 book_site.py <book> --port 9000      the same, on another port
    python3 book_site.py <book> --out <dir>      write the same pages as HTML files into <dir>, then stop

The home page has one row per feature with its counts, worst first, and the totals on top. Each feature
has one page: its things, actions and rules, with each problem under the item it is about. Every problem
has a "Copy prompt" button. The prompt names the skill to run, the item id, and what done looks like.

Every prompt comes from one table, PROMPTS, keyed by the kind of problem. A kind that /next-step has a step
for takes its skill from next_step.py's STEPS, so the page and /next-step never name different skills.

It only reads. It never writes inside the book or the repo that holds it: it never calls check.py's main
(a full run there can rewrite known-faults.json), only check.run, read_known and apply_known.
The book is read once at start, because the book check takes about a minute on a big book.
The server's "Read the book again" link reads it again.
Standard library only.
"""
import argparse
import html
import http.server
import importlib.util
import os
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
import render  # noqa: E402
from ids import action_of, thing_of  # noqa: E402

SKILLS = os.path.normpath(os.path.join(HERE, "..", "..", ".."))


def _load(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


next_step = _load("book_site_next_step", os.path.join(SKILLS, "next-step", "scripts", "next_step.py"))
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
        "column": "other", "step": "questions",
        "what": "Question {item} has a saved answer that is not carried into the book yet.",
        "job": "Carry the saved answers in: `python3 {skills}/pm-loop/scripts/carry_in.py start --book {book} "
               "--pm <work>/pm --all`, then `carry_in.py check`.",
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
    return {"book": os.path.abspath(book), "B": B, "pages": pages, "titles": pm_questions.rule_titles(B), "features": features, "problems": problems,
            "seconds": round(time.time() - start, 1), "read_at": time.strftime("%Y-%m-%d %H:%M")}


# ---- counts -------------------------------------------------------------------------------------

def counts(problems):
    c = {col: 0 for col in COLUMNS}
    for p in problems:
        c[PROMPTS[p["kind"]]["column"]] += 1
    return c


def worst_first(site):
    """Feature ids, the one with the most problems first; check warns only break a tie."""
    def key(fid):
        c = counts([p for p in site["problems"] if p["feature"] == fid])
        return (-sum(v for k, v in c.items() if k != "check warns"), -c["check warns"], fid)
    return sorted(site["features"], key=key)


# ---- pages --------------------------------------------------------------------------------------

E = html.escape
STYLE = """
:root{--bg:#fbfaf8;--fg:#1d1d1b;--dim:#6b6a66;--line:#e4e1db;--card:#fff;--bad:#b3261e;--warn:#8a5a00;--ok:#2e6b3a;--btn:#1d1d1b;--btnfg:#fff}
@media (prefers-color-scheme:dark){:root{--bg:#161615;--fg:#eceae6;--dim:#9b9993;--line:#2e2d2a;--card:#1e1d1b;--bad:#f2867e;--warn:#e0b257;--ok:#8fcf9b;--btn:#eceae6;--btnfg:#161615}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font:15px/1.5 -apple-system,system-ui,sans-serif}
main{max-width:1100px;margin:0 auto;padding:24px 16px 64px}a{color:inherit}h1{font-size:24px;margin:0 0 4px}
h2{font-size:18px;margin:32px 0 8px}h3{font-size:15px;margin:20px 0 6px}.dim{color:var(--dim)}
.wrap{overflow-x:auto}table{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums}
th,td{border-bottom:1px solid var(--line);padding:6px 8px;text-align:left;vertical-align:top}th{font-size:12px;color:var(--dim);font-weight:600}
td.n{text-align:right}td.z{color:var(--dim)}tr.total td{font-weight:700}
.p{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:8px 10px;margin:6px 0}
.p .k{font-size:12px;color:var(--dim)}code{font-size:13px}.item{margin:4px 0 4px 16px}
button{background:var(--btn);color:var(--btnfg);border:0;border-radius:6px;padding:3px 10px;font-size:12px;cursor:pointer;margin-top:4px}
details{margin:4px 0}summary{cursor:pointer}textarea.hide{position:absolute;left:-9999px}
"""
SCRIPT = """
function copyPrompt(b){var t=b.nextElementSibling.value;function done(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy prompt'},1500)}
function old(){var a=b.nextElementSibling;a.classList.remove('hide');a.select();try{document.execCommand('copy');done()}catch(e){}a.classList.add('hide')}
if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(t).then(done,old)}else{old()}}
"""


def frame(title, body, up=""):
    return (f"<!doctype html><html lang=en><head><meta charset=utf-8><meta name=viewport content='width=device-width,"
            f"initial-scale=1'><title>{E(title)}</title><style>{STYLE}</style><script>{SCRIPT}</script></head>"
            f"<body><main>{body}</main></body></html>")


def copy_button(text):
    return f"<button onclick='copyPrompt(this)'>Copy prompt</button><textarea class=hide readonly>{E(text)}</textarea>"


def problem_html(p, book):
    what = PROMPTS[p["kind"]]["what"].format_map(Fill(p))
    return (f"<div class=p><div class=k>{E(p['kind'])} · <code>{E(p['item'])}</code> · {E(skill_of(p['kind']))}</div>"
            f"<div>{E(what)}</div>{copy_button(prompt_of(p, book))}</div>")


def counts_row(label, c, link=None):
    cells = "".join(f"<td class='n{' z' if not c[k] else ''}'>{c[k]}</td>" for k in COLUMNS)
    name = f"<a href='{E(link)}'>{E(label)}</a>" if link else E(label)
    return f"<tr><td>{name}</td>{cells}</tr>"


def feature_file(fid):
    return "feature/" + ("no-feature" if fid == NO_FEATURE else fid) + ".html"


def home_page(site, serving):
    total = counts(site["problems"])
    named = sum(1 for f in site["features"] if f != NO_FEATURE)
    rows = [f"<tr class=total><td>All {named} features</td>"
            + "".join(f"<td class=n>{total[k]}</td>" for k in COLUMNS) + "</tr>"]
    for fid in worst_first(site):
        rows.append(counts_row(fid, counts([p for p in site["problems"] if p["feature"] == fid]), feature_file(fid)))
    head = "<tr><th>feature</th>" + "".join(f"<th>{E(k)}</th>" for k in COLUMNS) + "</tr>"
    again = " · <a href='/reload'>Read the book again</a>" if serving else ""
    body = (f"<h1>What is left</h1><p class=dim>{E(site['book'])} · read {E(site['read_at'])} in {site['seconds']} s{again}</p>"
            f"<p>{len(site['problems'])} problems in all. Worst feature first. Open a feature to see each problem "
            "and copy a prompt that fixes it in Claude Code. Check warns are old faults listed in known-faults.json; "
            "they do not block, so they come last.</p>"
            f"<div class=wrap><table>{head}{''.join(rows)}</table></div>"
            "<h2>Which skill each kind of problem goes to</h2><div class=wrap><table><tr><th>kind</th><th>counted in</th>"
            "<th>skill</th><th>/next-step step</th></tr>"
            + "".join(f"<tr><td>{E(k)}</td><td>{E(r['column'])}</td><td>{E(skill_of(k))}</td><td>{E(r.get('step') or '')}</td></tr>"
                      for k, r in PROMPTS.items()) + "</table></div>")
    return frame("What is left", body)


def node_of(B, i):
    """Where a problem sits on its feature page: ("rule", id), ("action", id), ("thing", id) or ("other", "")."""
    rule = levels.rule_of_block(B, i)
    if rule:
        return "rule", rule
    a = action_of(i)
    if a in B["actions"]:
        return "action", a
    if thing_of(i) in B["things"]:
        return "thing", thing_of(i)
    return "other", ""


def feature_page(site, fid):
    B, book = site["B"], site["book"]
    mine = [p for p in site["problems"] if p["feature"] == fid]
    titles = site["titles"]
    under, shown = {}, set()
    for p in mine:
        under.setdefault(node_of(B, p.get("about") or p["item"]), []).append(p)
    rules = {r for r in B["rules"] if levels.feature_of_block(B, r, site["pages"]) == fid} | \
            {i for (k, i) in under if k == "rule"}
    actions = sorted(a for a in B["actions"] if levels.feature_of_block(B, a, site["pages"]) == fid
                     or ("action", a) in under or a in {action_of(r) for r in rules})
    things = sorted({thing_of(a) for a in actions} | {thing_of(r) for r in rules} | {i for (k, i) in under if k == "thing"})

    def problems(key):
        shown.add(key)
        ps = under.get(key, [])
        return "".join(problem_html(p, book) for p in ps)

    def rule_block(r):
        ps = under.get(("rule", r), [])
        mark = f" <span class=dim>· {len(ps)} problems</span>" if ps else ""
        return (f"<div class=item id='{E(r)}'><code>{E(r)}</code> {E(titles.get(r, ''))}{mark}"
                + (f"<details{' open' if len(ps) <= 3 else ''}><summary>show</summary>{problems(('rule', r))}</details>" if ps else "")
                + "</div>")

    c = counts(mine)
    head = "<tr><th></th>" + "".join(f"<th>{E(k)}</th>" for k in COLUMNS) + "</tr>"
    f = site["features"][fid]
    out = [f"<p><a href='../index.html'>What is left</a></p><h1>{E(f['title'])}</h1>",
           f"<p class=dim><code>{E(fid)}</code>{' · depth ' + E(f['depth']) if f['depth'] else ''} · {len(mine)} problems</p>",
           f"<div class=wrap><table>{head}{counts_row('this feature', c)}</table></div>"]
    by_kind = {}
    for p in mine:
        by_kind.setdefault((p["kind"], p.get("check", "")), []).append(p)
    if by_kind:
        out.append("<h2>Fix a whole kind at once</h2>")
        for (kind, cid), ps in sorted(by_kind.items(), key=lambda kv: (-len(kv[1]), kv[0])):
            out.append(f"<div class=p><div>{len(ps)} × <b>{E(kind)}</b>{' ' + E(cid) if cid else ''} · {E(skill_of(kind))}</div>"
                       f"{copy_button(prompt_of(ps[0], book, many=[p['item'] for p in ps]))}</div>")
    for t in things:
        out.append(f"<h2 id='{E(t)}'>Thing <code>{E(t)}</code></h2>{problems(('thing', t))}")
        for r in sorted(r for r in rules if thing_of(r) == t and action_of(r) not in B["actions"]):
            out.append(rule_block(r))
        for a in (a for a in actions if thing_of(a) == t):
            title = (B["pages"].get(B["actions"][a]["rel"]) or {}).get("title", "")
            out.append(f"<h3 id='{E(a)}'>Action <code>{E(a)}</code> {E(title)}</h3>{problems(('action', a))}")
            out += [rule_block(r) for r in sorted(r for r in rules if action_of(r) == a)]
    left = [k for k in under if k not in shown]   # every problem shows once, even one no heading above holds
    if left:
        out.append("<h2>Other problems</h2>" + "".join(problems(k) for k in left))
    return frame(f['title'], "".join(out))


def build_pages(site, serving=False):
    """{relative path: html} for every page. The server and --out show the same dict."""
    out = {"index.html": home_page(site, serving)}
    for fid in site["features"]:
        out[feature_file(fid)] = feature_page(site, fid)
    return out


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
            print(f"wrote {len(site['features']) + 1} pages to {a.out} ({len(site['problems'])} problems, "
                  f"read in {site['seconds']} s)")
            return 0
        return serve(book, a.port)
    except data.DataError as e:
        print(f"refused: {e}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
