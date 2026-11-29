#!/usr/bin/env python3
"""qa_report.py: join a run's result files and write its report (markdown and Word).

    python3 .claude/lb-loops/scripts/qa_report.py --run prd-work/qa/runs/<run> [--app <address>] [--commit <sha>]
                                                   [--tenant local|qa|orbit] [--runner <name>] [--title <words>]

Reads <run>/plan.json, <run>/shard-*.json (the cases) and <run>/results/*.json (one per case, written by the run
workers), and writes <run>/results.json, <run>/summary.json, <run>/report.md (and report.docx with --docx). Failures whose
case has review=pm are appended to prd-work/qa/findings.md (once per case id).

A result file holds:
  {"id": "<case id>", "status": "pass|fail|not-run|blocked", "class": "code|book|judgement|n/a",
   "seen": ["<what was read for each expected part>"], "reads": {"<label>": <value>}, "evidence": ["evidence/x.png"],
   "console": ["..."], "network_failed": ["..."], "address": "...", "actor_user": "...", "started": "...", "ended": "...",
   "notes": "...", "ticket_title": "<screen or feature>: <what is wrong>", "data_made": ["QA test only - ..."]}
"""
import argparse
import glob
import json
import os
import sys
from collections import Counter, defaultdict
from datetime import datetime, timezone

SEV_ORDER = {"Law": 0, "One-way door": 1, "Privacy": 2, "Part-way": 3, "Normal": 4}


def api_excerpt(run, ev, max_chars=1800):
    """The request and answer of each step of an api case (qa_api.mjs evidence), short enough for a report."""
    p = ev if os.path.isabs(ev) else os.path.join(run, ev)
    d = load(p)
    if not d:
        return []
    out = []
    for st in d.get("steps", []):
        req = st.get("request") or {}
        body = req.get("body") or {}
        inputs = body.get("inputs") if isinstance(body, dict) else None
        sent = (inputs or {}).get("parameters") if isinstance(inputs, dict) and "parameters" in inputs else (inputs if inputs is not None else body)
        if isinstance(sent, dict):
            sent = {k: v for k, v in sent.items() if k != "__internals__"}
        ans = st.get("answer") or {}
        norm = st.get("normalised")
        lines = [f"step {st.get('n')} ({st.get('phase')}) {st.get('as')} {st.get('rw')} {st.get('key')}: {req.get('method', '')} {req.get('path', '')}",
                 "  sent: " + json.dumps(sent, ensure_ascii=False)[:400]]
        if st.get("error"):
            lines.append("  error: " + st["error"])
        else:
            lines.append(f"  answer: HTTP {ans.get('status')} {'ok' if ans.get('ok') else 'refused: ' + str(ans.get('refusal'))[:200]} in {ans.get('ms')} ms")
            lines.append("  read: " + json.dumps(norm, ensure_ascii=False)[:500])
        for ch in st.get("checks") or []:
            lines.append(f"  {'PASS' if ch.get('pass') else 'FAIL'} {ch.get('op')} {ch.get('path', '')} wanted {json.dumps(ch.get('expected'), ensure_ascii=False)[:120]} got {json.dumps(ch.get('actual'), ensure_ascii=False)[:120]}")
        out.extend(lines)
    text = "\n".join(out)
    return (text[:max_chars] + "\n…").split("\n") if len(text) > max_chars else out


def case_steps(c):
    """A case's steps; an api case with none written reads its api_steps."""
    if c.get("steps"):
        return c["steps"]
    out = []
    for s in c.get("api_steps") or []:
        group = s.get("parallel") or [s]
        out.append(" + ".join(f"as {x.get('as')}, {'call' if x.get('call') else 'read'} {x.get('call') or x.get('read')} {json.dumps(x.get('params', {}), ensure_ascii=False)}" for x in group))
    return out


def load(p, default=None):
    try:
        with open(p, encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return default


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--run", required=True)
    ap.add_argument("--app", default="")
    ap.add_argument("--commit", default="")
    ap.add_argument("--tenant", default="local")
    ap.add_argument("--runner", default="")
    ap.add_argument("--title", default="Legal Brain QA run")
    ap.add_argument("--findings", default="prd-work/qa/findings.md")
    ap.add_argument("--docx", action="store_true", help="also write report.docx and report-failures.docx (needs python-docx); off by default, report.md is the report")
    a = ap.parse_args()
    run = a.run.rstrip("/")
    plan = load(os.path.join(run, "plan.json"), {})
    cases = {}
    for sh in sorted(glob.glob(os.path.join(run, "shard-*.json"))):
        for c in load(sh, {}).get("cases", []):
            cases[c["id"]] = c
    results = {}
    for rp in sorted(glob.glob(os.path.join(run, "results", "*.json"))):
        r = load(rp)
        if r and r.get("id"):
            results[r["id"]] = r
    rows = []
    for cid, c in cases.items():
        r = results.get(cid) or {"id": cid, "status": "not-run", "notes": "no result file: the worker never reached it", "class": "n/a"}
        r.setdefault("class", "n/a")
        rows.append({**r, "case": c})
    extra = [r for cid, r in results.items() if cid not in cases]

    by_status = Counter(r["status"] for r in rows)
    by_status_api = Counter(r["status"] for r in rows if r["case"]["category"] == "api")
    by_cat = defaultdict(Counter)
    by_feat = defaultdict(Counter)
    for r in rows:
        by_cat[r["case"]["category"]][r["status"]] += 1
        by_feat[r["case"]["feature"]][r["status"]] += 1
    fails = [r for r in rows if r["status"] == "fail"]
    # a failure is a bug only when the case is review: bug AND the runner read it as a code error;
    # a runner that found the book wrong or silent (class book / judgement) sends it to the PM instead
    def is_pm(r):
        return r["case"]["review"] == "pm" or r.get("class") in ("book", "judgement")
    bugs = sorted([r for r in fails if not is_pm(r)], key=lambda r: (SEV_ORDER.get(r["case"]["severity"], 9), r["case"]["feature"], r["id"]))
    pm = sorted([r for r in fails if is_pm(r)], key=lambda r: (r["case"]["feature"], r["id"]))
    not_run = [r for r in rows if r["status"] in ("not-run", "blocked")]
    data_made = sorted({d for r in rows for d in (r.get("data_made") or [])})
    now = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
    summary = {
        "run": os.path.basename(run), "made_at": now, "app": a.app, "commit": a.commit or plan.get("commit"), "tenant": a.tenant, "runner": a.runner,
        "planned": len(cases), "by_status": dict(by_status), "by_category": {k: dict(v) for k, v in by_cat.items()},
        "by_feature": {k: dict(v) for k, v in by_feat.items()}, "by_status_api": dict(by_status_api), "bugs": len(bugs), "pm_findings": len(pm), "not_run": len(not_run), "unplanned_results": len(extra),
    }
    with open(os.path.join(run, "results.json"), "w", encoding="utf-8") as f:
        json.dump({"summary": summary, "results": [{k: v for k, v in r.items() if k != "case"} for r in rows]}, f, indent=1, ensure_ascii=False)
    with open(os.path.join(run, "summary.json"), "w", encoding="utf-8") as f:
        json.dump(summary, f, indent=1)

    # ---------------- markdown
    md = [f"# {a.title}", "", f"Run `{summary['run']}` · {now} · app {a.app or 'n/a'} · tenant {a.tenant} · build `{summary['commit'] or 'n/a'}` · runner {a.runner or 'n/a'}", ""]
    md += ["## Counts", "", "| status | count | of them API (no browser) |", "|---|---|---|"] + [f"| {s} | {by_status.get(s, 0)} | {by_status_api.get(s, 0)} |" for s in ("pass", "fail", "not-run", "blocked")] + [f"| planned | {len(cases)} | {sum(by_status_api.values())} |", ""]
    md += ["| category | pass | fail | not-run | blocked |", "|---|---|---|---|---|"] + [f"| {k} | {v.get('pass', 0)} | {v.get('fail', 0)} | {v.get('not-run', 0)} | {v.get('blocked', 0)} |" for k, v in sorted(by_cat.items())] + [""]
    md += ["## Per feature", "", "| feature | pass | fail | not-run | blocked |", "|---|---|---|---|---|"] + [f"| {k} | {v.get('pass', 0)} | {v.get('fail', 0)} | {v.get('not-run', 0)} | {v.get('blocked', 0)} |" for k, v in sorted(by_feat.items())] + [""]

    def block(r, i, heading):
        c = r["case"]
        o = c.get("oracle", [])
        lines = [f"### {i}. {c['title']}", "", f"`{c['id']}` · {c['category']} / {c['state']} · {c['feature']} · {c.get('screen') or c.get('action') or ''} · actor {c['actor']} · severity **{c['severity']}** · class **{r.get('class', 'n/a')}**", "",
                 f"**Why it matters.** {c['description']}", "", "**Steps**", ""] + [f"{n + 1}. {s}" for n, s in enumerate(case_steps(c))] + ["", "**Expected**", ""] + [f"- {e}" for e in c["expected"]] + ["", "**Source of the expectation**", ""]
        for x in o:
            lines.append(f"- {x['kind']} `{x.get('ref', '')}`" + (f": “{x['quote']}”" if x.get("quote") else ""))
        lines += ["", "**Seen**", ""] + [f"- {s}" for s in (r.get("seen") or [r.get("notes", "no reading recorded")])]
        if r.get("reads"):
            lines += ["", "```json", json.dumps(r["reads"], indent=1, ensure_ascii=False)[:2000], "```"]
        for ev in r.get("evidence") or []:
            if ev.endswith(".api.json"):
                # an api case has no screenshot: its evidence is each step's request and answer
                lines += ["", f"**API evidence** ([{os.path.basename(ev)}]({ev}))", "", "```"] + api_excerpt(run, ev) + ["```"]
            else:
                lines += ["", f"![{os.path.basename(ev)}]({ev})"]
        if r.get("console"):
            lines += ["", "**Console**", "", "```"] + [str(x)[:300] for x in r["console"][:10]] + ["```"]
        if r.get("network_failed"):
            lines += ["", "**Failed calls**", "", "```"] + [str(x)[:300] for x in r["network_failed"][:10]] + ["```"]
        if r.get("notes"):
            lines += ["", f"**Notes.** {r['notes']}"]
        if r.get("ticket_title"):
            lines += ["", f"**Suggested ticket.** {r['ticket_title']}"]
        return lines + [""]

    md += [f"## Failures ({len(bugs)}), worst first", ""]
    if not bugs:
        md += ["None.", ""]
    for i, r in enumerate(bugs, 1):
        md += block(r, i, "fail")
    md += [f"## Findings for the PM ({len(pm)})", "", "A failed case whose expectation rests on judgement, not on the book. Each is a question with the recommended answer, never a bug.", ""]
    if not pm:
        md += ["None.", ""]
    for i, r in enumerate(pm, 1):
        md += block(r, i, "pm")
    md += [f"## Not run ({len(not_run)})", ""]
    if not_run:
        md += ["| case | status | why |", "|---|---|---|"] + [f"| {r['id']} | {r['status']} | {(r.get('notes') or '').replace('|', '/')[:200]} |" for r in not_run] + [""]
    else:
        md += ["None.", ""]
    md += ["## Passed", "", "| case | title | reads |", "|---|---|---|"] + [f"| {r['id']} | {r['case']['title']} | {'; '.join(r.get('seen') or [])[:200].replace('|', '/')} |" for r in rows if r["status"] == "pass"] + [""]
    md += ["## Test data made on the tenant", ""] + ([f"- {d}" for d in data_made] or ["None."]) + [""]
    if extra:
        md += ["## Results with no planned case", ""] + [f"- {r['id']}: {r.get('status')}" for r in extra] + [""]
    with open(os.path.join(run, "report.md"), "w", encoding="utf-8") as f:
        f.write("\n".join(md))

    # ---------------- findings for the PM
    if pm:
        existing = ""
        if os.path.exists(a.findings):
            with open(a.findings, encoding="utf-8") as f:
                existing = f.read()
        add = []
        for r in pm:
            if r["id"] in existing:
                continue
            c = r["case"]
            add.append(f"- [ ] `{c['id']}` ({c['feature']}, run {summary['run']}): {c['title']}. Seen: {'; '.join(r.get('seen') or [])[:300]}. Recommended: {c['expected'][0]}")
        if add:
            os.makedirs(os.path.dirname(a.findings) or ".", exist_ok=True)
            with open(a.findings, "a", encoding="utf-8") as f:
                if not existing:
                    f.write("# QA findings waiting for the PM\n\nEach line is a failed case the book does not decide: `review: pm`, or a failure the runner classed as a book error. Tick it when a PM answer lands in `prd-work/pm/answers.md` and the book page is updated.\n\n")
                f.write("\n".join(add) + "\n")

    # ---------------- docx, only when asked: report.md and the Atlas tickets are the report
    docx_note = "no docx (pass --docx)"
    if a.docx:
        try:
            write_docx(run, a, summary, rows, bugs, pm, not_run, by_cat, by_feat, data_made)
            write_docx(run, a, summary, rows, bugs, pm, not_run, by_cat, by_feat, data_made, failures_only=True)
            docx_note = "report.docx, report-failures.docx"
        except ImportError:
            docx_note = "no report.docx (pip3 install python-docx)"
    print(f"planned={len(cases)} pass={by_status.get('pass', 0)} fail={by_status.get('fail', 0)} not-run={by_status.get('not-run', 0)} blocked={by_status.get('blocked', 0)} bugs={len(bugs)} pm={len(pm)} -> {run}/report.md, {docx_note}")


def write_docx(run, a, summary, rows, bugs, pm, not_run, by_cat, by_feat, data_made, failures_only=False):
    # failures_only: only the failed cases (bugs, then PM findings) with their proof, for the people who fix them;
    # not-run and passed cases are counted, not listed. Saved as report-failures.docx beside report.docx.
    from docx import Document
    from docx.enum.text import WD_ALIGN_PARAGRAPH
    from docx.shared import Inches, Pt, RGBColor

    doc = Document()
    st = doc.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)
    doc.add_heading(a.title + (": failed cases" if failures_only else ""), 0)
    p = doc.add_paragraph()
    p.add_run(f"Run {summary['run']}  ·  {summary['made_at']}\n").bold = True
    p.add_run(f"App: {a.app or 'n/a'}    Tenant: {a.tenant}    Build: {summary['commit'] or 'n/a'}    Runner: {a.runner or 'n/a'}")

    def table(headers, data, widths=None):
        t = doc.add_table(rows=1, cols=len(headers))
        t.style = "Light Grid Accent 1"
        for i, h in enumerate(headers):
            t.rows[0].cells[i].text = h
            for r in t.rows[0].cells[i].paragraphs[0].runs:
                r.bold = True
        for row in data:
            cells = t.add_row().cells
            for i, v in enumerate(row):
                cells[i].text = str(v)
        if widths:
            for row in t.rows:
                for i, w in enumerate(widths):
                    row.cells[i].width = Inches(w)
        doc.add_paragraph()
        return t

    doc.add_heading("1. Counts", 1)
    bs = summary["by_status"]
    ba = summary.get("by_status_api", {})
    table(["Status", "Count", "API"], [(s, bs.get(s, 0), ba.get(s, 0)) for s in ("pass", "fail", "not-run", "blocked")] + [("planned", summary["planned"], sum(ba.values()))], [2, 1, 1])
    table(["Category", "Pass", "Fail", "Not run", "Blocked"], [(k, v.get("pass", 0), v.get("fail", 0), v.get("not-run", 0), v.get("blocked", 0)) for k, v in sorted(by_cat.items())])
    doc.add_heading("2. Per feature", 1)
    api_feat = defaultdict(Counter)
    for r in rows:
        if r["case"]["category"] == "api":
            api_feat[r["case"]["feature"]][r["status"]] += 1
    table(["Feature", "Pass", "Fail", "Not run", "Blocked", "API"], [(k, v.get("pass", 0), v.get("fail", 0), v.get("not-run", 0), v.get("blocked", 0), f"{api_feat[k].get('pass', 0)}/{sum(api_feat[k].values())}") for k, v in sorted(by_feat.items())], [2.6, 0.7, 0.7, 0.7, 0.7, 0.7])

    def case_block(r, i):
        c = r["case"]
        doc.add_heading(f"{i}. {c['title']}", 2)
        meta = doc.add_paragraph()
        meta.add_run(f"{c['id']}\n").italic = True
        meta.add_run(f"{c['category']} / {c['state']}  ·  {c['feature']}  ·  {c.get('screen') or c.get('action') or ''}  ·  actor {c['actor']}\n")
        sev = meta.add_run(f"Severity: {c['severity']}    Class: {r.get('class', 'n/a')}    Review: {c['review']}")
        sev.bold = True
        if c["severity"] in ("Law", "One-way door", "Privacy"):
            sev.font.color.rgb = RGBColor(0xB0, 0x00, 0x20)
        doc.add_paragraph().add_run("Why it matters. ").bold = True
        doc.paragraphs[-1].add_run(c["description"])
        doc.add_paragraph().add_run("Steps").bold = True
        for s in case_steps(c):
            doc.add_paragraph(s, style="List Number")
        doc.add_paragraph().add_run("Expected").bold = True
        for e in c["expected"]:
            doc.add_paragraph(e, style="List Bullet")
        doc.add_paragraph().add_run("Source of the expectation (the proof)").bold = True
        for o in c.get("oracle", []):
            q = f" — “{o['quote']}”" if o.get("quote") else ""
            doc.add_paragraph(f"{o['kind']}: {o.get('ref', '')}{q}", style="List Bullet")
        doc.add_paragraph().add_run("Seen").bold = True
        for s in r.get("seen") or [r.get("notes", "no reading recorded")]:
            doc.add_paragraph(s, style="List Bullet")
        for ev in r.get("evidence") or []:
            p = os.path.join(run, ev) if not os.path.isabs(ev) else ev
            if ev.endswith(".api.json"):
                doc.add_paragraph().add_run(f"API evidence ({os.path.basename(ev)})").bold = True
                para = doc.add_paragraph()
                run_ = para.add_run("\n".join(api_excerpt(run, ev)))
                run_.font.name = "Menlo"
                run_.font.size = Pt(8)
                continue
            if os.path.exists(p) and p.lower().endswith((".png", ".jpg", ".jpeg")):
                try:
                    doc.add_picture(p, width=Inches(6.2))
                    cap = doc.add_paragraph(os.path.basename(p))
                    cap.alignment = WD_ALIGN_PARAGRAPH.CENTER
                    cap.runs[0].italic = True
                except Exception:
                    doc.add_paragraph(f"(screenshot {ev} could not be embedded)")
        if r.get("console"):
            doc.add_paragraph().add_run("Console").bold = True
            for x in r["console"][:8]:
                doc.add_paragraph(str(x)[:300], style="List Bullet")
        if r.get("network_failed"):
            doc.add_paragraph().add_run("Failed calls").bold = True
            for x in r["network_failed"][:8]:
                doc.add_paragraph(str(x)[:300], style="List Bullet")
        if r.get("notes"):
            doc.add_paragraph().add_run("Notes. ").bold = True
            doc.paragraphs[-1].add_run(r["notes"])
        if r.get("ticket_title"):
            doc.add_paragraph().add_run("Suggested ticket. ").bold = True
            doc.paragraphs[-1].add_run(r["ticket_title"])

    doc.add_heading(f"3. Failures ({len(bugs)}), worst first", 1)
    if not bugs:
        doc.add_paragraph("None.")
    for i, r in enumerate(bugs, 1):
        case_block(r, i)
    doc.add_heading(f"4. Findings for the PM ({len(pm)})", 1)
    doc.add_paragraph("A failed case whose expectation rests on judgement, not on the book. Each is a question with the recommended answer, never a bug.")
    if not pm:
        doc.add_paragraph("None.")
    for i, r in enumerate(pm, 1):
        case_block(r, i)
    if failures_only:
        doc.add_heading("5. Not listed here", 1)
        doc.add_paragraph(f"{len(not_run)} cases were not run or blocked, and {sum(1 for r in rows if r['status'] == 'pass')} passed. Their reasons and readings are in report.docx.")
        doc.add_heading("6. Test data made on the tenant", 1)
        for d in data_made or ["None."]:
            doc.add_paragraph(d, style="List Bullet" if data_made else None)
        doc.save(os.path.join(run, "report-failures.docx"))
        return
    doc.add_heading(f"5. Not run ({len(not_run)})", 1)
    if not_run:
        table(["Case", "Status", "Why"], [(r["id"], r["status"], (r.get("notes") or "")[:300]) for r in not_run], [2.5, 0.8, 3.5])
    else:
        doc.add_paragraph("None.")
    doc.add_heading("6. Passed", 1)
    table(["Case", "Title", "Reads"], [(r["id"], r["case"]["title"], "; ".join(r.get("seen") or [])[:300]) for r in rows if r["status"] == "pass"], [2.2, 2.6, 2.2])
    doc.add_heading("7. Test data made on the tenant", 1)
    for d in data_made or ["None."]:
        doc.add_paragraph(d, style="List Bullet" if data_made else None)
    doc.save(os.path.join(run, "report.docx"))


if __name__ == "__main__":
    main()
