#!/usr/bin/env python3
"""Turn health.json and jobs.json into one HTML page. The same input always gives the same page
(check D2). Every number from health.json sits in a `data-k` span (check D1).

    python3 build_page.py --date 2026-10-30 [--repo .]
"""
import argparse
import html
import importlib.util
import os

HERE = os.path.dirname(os.path.realpath(__file__))
TEMPLATE = os.path.join(os.path.dirname(HERE), "templates", "page.html")


def _load(name):
    spec = importlib.util.spec_from_file_location(f"doctor_prd_{name}", os.path.join(HERE, f"{name}.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


common = _load("common")
lookup = _load("make_health").lookup

TILE_NAMES = {
    "one_way_doors_open": "Open one-way doors",
    "rules_unknown_or_conflict": "Rules unknown or in conflict",
    "serious_gaps": "Serious gaps",
    "open_questions": "Open questions",
    "tracker_drift": "Tracker out of step",
    "days_since_gap_scan": "Days since gap scan",
}
SYNC_NAMES = [
    ("missing_ticket", "Book gaps with no ticket"),
    ("ticket_no_gap_row", "Tickets with no gap row"),
    ("drift_now", "Status differs, working copy"),
    ("done_open_on_main", "Done in tracker, still open on main"),
    ("closed_on_main_ticket_open", "Closed on main, ticket still open"),
]
E = html.escape


# Rows of a list can move between runs, so row i last time may be another row. No change shown.
NO_CHANGE = ("features.", "stale_files.", "book.per_part.", "book.check_lines.")


def n(h, key, colour=False):
    """One value with its change since the last run. Only the tiles pass colour=True: for them
    higher is worse (red up, green down). Every other change shows in a neutral colour. Keys in
    NO_CHANGE show no change."""
    v = lookup(h, key)
    shown = E(str(v)) if v is not None else "—"
    cls = "n nc" if v == common.NOT_CHECKED else "n"
    out = f'<span class="{cls}" data-k="{E(key)}">{shown}</span>'
    last = lookup(h.get("last", {}), key)
    is_num = lambda x: isinstance(x, int) and not isinstance(x, bool)
    if is_num(v) and is_num(last) and v != last and not key.startswith(NO_CHANGE):
        diff = v - last
        cls = ("up" if diff > 0 else "down") if colour else ""
        out += f'<span class="{("d " + cls).strip()}">{"+" if diff > 0 else "−"}{abs(diff)}</span>'
    return out


# The reference range and flag for each tile, like a lab result. Higher is always worse.
TILE_REFS = {
    "one_way_doors_open": ("target 0", lambda v: "crit" if v > 0 else "ok"),
    "rules_unknown_or_conflict": ("target 0", lambda v: "high" if v > 0 else "ok"),
    "serious_gaps": ("target 0", lambda v: "crit" if v > 0 else "ok"),
    "open_questions": ("target 0", lambda v: "high" if v > 0 else "ok"),
    "tracker_drift": ("target 0", lambda v: "high" if v > 0 else "ok"),
    "days_since_gap_scan": ("target 7 days or less", lambda v: "ok" if v <= 7 else "high" if v <= 14 else "crit"),
}
FLAG_WORDS = {"crit": "Critical", "high": "High", "ok": "In range", "unread": "Not checked"}
SEVERITY_ORDER = ["law", "one-way-door", "money", "privacy", "part-way", "normal"]


def is_count(v):
    return isinstance(v, int) and not isinstance(v, bool)


def flag_of(key, v):
    if v == common.NOT_CHECKED or v is None:
        return "unread"
    return TILE_REFS[key][1](v) if is_count(v) else "unread"


def table(heads, rows, num_cols=()):
    head = "".join(f"<th>{E(x)}</th>" for x in heads)
    body = "".join("<tr>" + "".join(
        f'<td class="num">{c}</td>' if i in num_cols else f"<td>{c}</td>" for i, c in enumerate(r)) + "</tr>"
        for r in rows)
    return f'<div class="wrap"><table><thead><tr>{head}</tr></thead><tbody>{body}</tbody></table></div>'


def section(title, source, inner, lede=None):
    top = f'<p class="lede">{E(lede)}</p>' if lede else ""
    src = f'<p class="src">{E(source)}</p>' if source else ""
    return f"<section><h2>{E(title)}</h2>{top}{inner}{src}</section>"


def stats(h, pairs):
    """A grid of label and number pairs. Every number is a data-k span."""
    cells = "".join(f"<div><dt>{E(label)}</dt><dd>{n(h, key)}</dd></div>" for label, key in pairs)
    return f'<dl class="stats">{cells}</dl>'


def counts(h, base):
    """Each value in the dict at `base`, as `name <number>`, every number in a data-k span."""
    d = lookup(h, base) or {}
    return ", ".join(f"{E(k)} {n(h, f'{base}.{k}')}" for k in sorted(d)) or "—"


def severity_mix(h, base):
    """A bar drawn to scale of the counts at `base`, worst severity first, with a legend."""
    d = lookup(h, base) or {}
    keys = [k for k in SEVERITY_ORDER if is_count(d.get(k))] + sorted(k for k in d if k not in SEVERITY_ORDER)
    total = sum(d[k] for k in keys if is_count(d.get(k)))
    if not total:
        return '<p class="none">No confirmed gaps.</p>'
    bar = "".join(f'<span class="sev-{E(k)}" style="width:{d[k] * 100 / total:.2f}%" title="{E(k)}"></span>'
                  for k in keys if d[k])
    legend = "".join(f'<span><i class="sev-{E(k)}"></i>{E(k)} {n(h, f"{base}.{k}")}</span>' for k in keys)
    return f'<div class="mix"><div class="bar" role="img" aria-label="Confirmed gaps by severity">{bar}</div>' \
           f'<div class="legend">{legend}</div></div>'


def header(h, app_name):
    r = h["run"]
    fields = [("Report date", E(r["date"])), ("Main branch at", E(str(r["main_commit"] or "—"))),
              ("Tracker read", E(str(r["tracker_read_at"] or "not checked"))),
              ("Tickets read", n(h, "sync.tickets_read")), ("Skill version", E(str(r.get("skill_version") or "—")))]
    cells = "".join(f"<div><dt>{label}</dt><dd>{value}</dd></div>" for label, value in fields)
    alerts = ""
    if r.get("tracker_problem"):
        alerts += f'<p class="alert">Tracker not checked: {E(r["tracker_problem"])}</p>'
    if r.get("main_problem"):
        alerts += f'<p class="alert">Main not checked: {E(r["main_problem"])}</p>'
    return (f'<header class="chart"><div><p class="kicker">Book health report</p><h1>{E(app_name)}</h1></div>'
            f'<dl class="fields">{cells}</dl>{alerts}</header>')


def build_page(h, jobs, app_name):
    src = h.get("sources", {})
    parts = [header(h, app_name)]

    results = ""
    for k, name in TILE_NAMES.items():
        v = lookup(h, "tiles." + k)
        flag = flag_of(k, v)
        results += (f'<div class="result {flag}"><span class="name">{E(name)}</span>'
                    f'<span class="flag {flag}">{FLAG_WORDS[flag]}</span>'
                    f'<span class="value">{n(h, "tiles." + k, colour=True)}</span>'
                    f'<span class="ref">{E(TILE_REFS[k][0])}</span></div>')
    last = h.get("last", {}).get("run", {}).get("date")
    parts.append(section("Results", None, f'<div class="results">{results}</div>',
                         f"Change since the run of {last} is shown next to each value." if last
                         else "This is the first run, so no change is shown yet."))

    items = ""
    for j in jobs.get("jobs", [])[:10]:
        num = j.get("number") if isinstance(j.get("number"), dict) else {}
        items += (f'<li><span class="job-what">{E(str(j.get("what", "")))}</span>'
                  f'<span class="job-why">{E(str(j.get("why_first", "")))}</span>'
                  f'<span class="job-meta"><span class="chip skill">{E(str(j.get("skill", "—")))}</span>'
                  f'<span class="chip num">{E(str(num.get("key", "—")))} = <b>{E(str(num.get("value", "—")))}</b></span>'
                  f'<span class="chip">Owner: {E(str(j.get("owner", "—")))}</span></span></li>')
    parts.append(section("Top 10 jobs", "jobs.json, picked by the pick-jobs agent from health.json",
                         f'<ol class="jobs">{items}</ol>' if items else '<p class="none">No jobs picked.</p>'))

    rows = [[f"<b>{E(f['name'] or '')}</b>", E(f["part"] or ""), E(f["depth"] or ""), E(f["in_or_out"] or ""),
             n(h, f"features.{i}.things"), n(h, f"features.{i}.actions"), counts(h, f"features.{i}.rules"),
             counts(h, f"features.{i}.gaps"), n(h, f"features.{i}.slices"), n(h, f"features.{i}.proofs_pass"),
             n(h, f"features.{i}.proofs_fail"), n(h, f"features.{i}.proofs_not_run"),
             n(h, f"features.{i}.tickets_open"), n(h, f"features.{i}.tickets_done")]
            for i, f in enumerate(h["features"])]
    parts.append(section("Features", src.get("features"), table(
        ["feature", "part", "depth", "in or out", "things", "actions", "rules", "gaps", "slices",
         "proofs pass", "proofs fail", "proofs not run", "tickets open", "tickets done"], rows,
        num_cols=(4, 5, 8, 9, 10, 11, 12, 13))))

    b = h["book"]
    book = stats(h, [("Things", "book.things"), ("Actions", "book.actions"), ("Rules", "book.rules"),
                     ("Rules decided", "book.rules_decided"), ("Rules as the code does today", "book.rules_today"),
                     ("Rules unknown", "book.rules_unknown"), ("Rules in conflict", "book.rules_conflict"),
                     ("Things in no feature", "book.things_without_feature"),
                     ("Standard checks blocking", "book.check_block"), ("Standard checks to report", "book.check_report")])
    book += table(["check", "kind", "count", "first places"],
                  [[E(c["id"]), f'<span class="hot">{E(c["kind"])}</span>' if c["kind"] == "block" else E(c["kind"]),
                    n(h, f"book.check_lines.{i}.count"), f'<span class="list">{E(c["first"])}</span>']
                   for i, c in enumerate(b["check_lines"]) if c["count"]][:20], num_cols=(2,))
    book += table(["part", "rules", "open", "questions"],
                  [[E(p.get("part", "")), n(h, f"book.per_part.{i}.rules"), n(h, f"book.per_part.{i}.open"),
                    n(h, f"book.per_part.{i}.questions")] for i, p in enumerate(b["per_part"])], num_cols=(1, 2, 3))
    parts.append(section("Book vs the standard", src.get("book"), book))

    gaps = stats(h, [("Confirmed", "gaps.confirmed"), ("Serious", "gaps.serious"), ("Candidates", "gaps.candidate"),
                     ("Dropped", "gaps.dropped"), ("Findings", "findings.total"),
                     ("Open skill-todo lines", "skill_todo_open"), ("Proofs passed", "proofs.pass"),
                     ("Proofs failed", "proofs.fail"), ("Proofs not run", "proofs.not_run")])
    gaps += severity_mix(h, "gaps.by_severity")
    gaps += f'<p class="kv"><b>By kind</b> · {counts(h, "gaps.by_kind")}</p>'
    gaps += f'<p class="kv"><b>By part</b> · {counts(h, "gaps.by_part")}</p>'
    gaps += table(["part", "findings"], [[E(p), counts(h, f"findings.by_part.{p}")] for p in sorted(h["findings"]["by_part"])])
    parts.append(section("Gaps and bugs", src.get("gaps"), gaps))

    u = h["unknown"]
    unk = stats(h, [("Code inventory age (days)", "unknown.inventory_days"), ("As-built age (days)", "unknown.as_built_days"),
                    ("Book commits since the gap scan", "unknown.book_commits_since_scan"),
                    ("Code things with no page", "unknown.things_no_page"),
                    ("Code actions with no page", "unknown.actions_no_page"),
                    ("Gap candidates not judged", "gaps.candidate"),
                    ("Features never reviewed at night", "unknown.features_never_reviewed"),
                    ("Ids marked not written", "unknown.not_written")])
    unk += table(["feature", "last nightly review"],
                 [[E(x["feature"]), E(x["last_review"]) if x["last_review"] else '<span class="never">never</span>']
                  for x in u["nightly"]])
    if u["no_page_first"]:
        unk += f'<p class="kv"><b>No page yet</b> · {E(", ".join(u["no_page_first"]))}</p>'
    parts.append(section("Not yet known", src.get("unknown"), unk))

    if "progress" in h:
        parts.append(section("What the person did", src.get("progress"), stats(h, [
            ("Steps the person took", "progress.person_steps"), ("Questions asked", "progress.questions_asked"),
            ("Proofs passed the first time", "progress.proofs_first_time"),
            ("Proofs with a first result", "progress.proofs_run")]),
            "Each version of product-book should make the first two smaller and the third bigger."))

    pm = stats(h, [("Open questions", "pm.questions_open"), ("One-way", "pm.one_way_open"), ("Two-way", "pm.two_way_open"),
                   ("Answers in the last 7 days", "pm.answers_7_days"), ("Tickets waiting on the PM", "pm.awaiting_pm"),
                   ("Oldest wait since last update (days)", "pm.awaiting_pm_oldest_days")])
    parts.append(section("PM queue", src.get("pm"), pm))

    s = h["sync"]
    sync = stats(h, [("Tickets read", "sync.tickets_read"), ("Out of step in total", "sync.total")])
    if isinstance(s.get("by_status"), dict):
        sync += f'<p class="kv"><b>By status</b> · {counts(h, "sync.by_status")}</p>'
    if s.get("problem"):
        sync += f'<p class="alert">Not checked: {E(s["problem"])}.</p>'
    sync += table(["check", "count", "first 20"],
                  [[E(name), n(h, f"sync.{k}"), f'<span class="list">{E(", ".join(s.get(f"{k}_first", [])))}</span>']
                   for k, name in SYNC_NAMES], num_cols=(1,))
    parts.append(section("Tracker sync", src.get("sync"), sync))

    stale = table(["file", "last changed", "commits since"],
                  [[E(x["file"]), E(x["date"]), n(h, f"stale_files.{i}.commits_since")]
                   for i, x in enumerate(h["stale_files"])], num_cols=(2,)) \
        if h["stale_files"] else '<p class="none">None.</p>'
    parts.append(section("Out-of-date files", src.get("stale_files"), stale))
    with open(TEMPLATE, encoding="utf-8") as fh:
        page = fh.read()
    return page.replace("{{TITLE}}", E(f"{app_name} book health")).replace("{{BODY}}", "\n".join(parts))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--date", required=True)
    ap.add_argument("--repo", default=".")
    a = ap.parse_args()
    root = os.path.abspath(a.repo)
    s = common.settings().load(root)
    run = os.path.join(root, s.get("folders.work"), "doctor", a.date)
    health = common.read_json(os.path.join(run, "health.json"))
    jobs = common.read_json(os.path.join(run, "jobs.json"))
    path = os.path.join(run, "page.html")
    with open(path, "w", encoding="utf-8") as fh:
        fh.write(build_page(health, jobs, s.get("app.name") or "App"))
    print(path)


if __name__ == "__main__":
    main()
