#!/usr/bin/env python3
"""Stage 4 (file): build one GitHub issue body from a checked cause (triage.py's output), in
the fixed shape a developer can start from with no one to ask.

    python3 body.py --cause-json causes.json [--slug cause-slug] [--title "..."]  > body.md

`causes.json` is either one bare cause dict, or `triage.py`'s own output file straight off its
stdout (`{"causes": [...], "problems": [...]}`) -- the renderer takes the exact shape the
validator already checked, with no reshaping in between (#843). Pass `--slug` to pick one
cause out of a file that carries several; with only one, it is picked for you.

A cause carries evidence (slug, cause, fix_lives_in, area, evidence), plus the free-form
fields the triaging agent fills in by hand, since they need judgment a script cannot do:
occurrences (each with date/ticket_or_slice/file_line/symptom/cost), fix_steps, planted_test,
done_when, out_of_scope, links. An occurrence missing its symptom or its file reference is
refused rather than rendered as a placeholder (#843) -- drop it and let the evidence rows
stand in instead, or fill it in.
"""
import argparse
import json
import sys

import common


class RenderError(Exception):
    pass


def select_cause(data, slug=None):
    """`data` is either a bare cause dict, or triage.py's `{"causes": [...], "problems": [...]}`
    wrapper -- accept the exact file triage.py wrote, never a reshaped copy of it (#843)."""
    if not (isinstance(data, dict) and "cause" not in data and isinstance(data.get("causes"), list)):
        return data
    causes = data["causes"]
    if slug:
        for c in causes:
            if c.get("slug") == slug:
                return c
        raise RenderError(f"no cause with slug {slug!r} in this file. Causes present: "
                           f"{[c.get('slug') for c in causes]}")
    if len(causes) == 1:
        return causes[0]
    raise RenderError(f"this file carries {len(causes)} causes "
                       f"({[c.get('slug') for c in causes]}) -- pass --slug to pick one.")


def render(cause, title=None):
    slug = cause["slug"]
    title = title or cause.get("title") or cause["cause"][:70]
    occurrences = cause.get("occurrences", [])
    for i, o in enumerate(occurrences):
        missing = [k for k in ("symptom", "file_line") if not str(o.get(k, "")).strip()]
        if missing:
            raise RenderError(
                f"cause {slug!r} occurrence {i} is missing {missing} -- refusing to render a "
                "placeholder into the evidence section (#843). Fill it in, or drop the "
                "occurrence and let the evidence rows stand in instead."
            )
    occ_lines = []
    for o in occurrences:
        occ_lines.append(
            f"- **{o.get('date', 'unknown date')}** ({o.get('ticket_or_slice', 'n/a')}) "
            f"`{o.get('file_line', 'n/a')}` — {o.get('symptom', '')} "
            f"(cost: {o.get('cost', 'not counted')})"
        )
    if not occ_lines:
        occ_lines = [f"- {e['where']} — {e['what']}" for e in cause.get("evidence", [])]

    # The ids let dedupe.py --ids skip evidence a later run would add again.
    ids = cause.get("evidence_ids") or []
    if ids:
        occ_lines.append("")
        occ_lines.append("Evidence ids: " + ", ".join(ids))

    if not str(cause.get("cause", "")).strip():
        raise RenderError(f"cause {slug!r} has no cause text -- refusing to file an issue with "
                          "an empty summary (238 such issues were filed on 2026-11-20)")
    if not cause.get("fix_steps"):
        raise RenderError(f"cause {slug!r} names no fix steps -- refusing to file "
                          "'(fill in before filing)' (189 issues carried that line on 2026-12-01). "
                          "Name the smallest fix, from the todo row's own 'smallest fix' cell.")
    done_when = cause.get("done_when") or ["the planted test below fails on old code and passes after the fix"]
    fix_steps = cause["fix_steps"]
    out_of_scope = cause.get("out_of_scope") or ["(none named)"]
    links = cause.get("links") or ["(none yet)"]

    body = f"""{common.fingerprint(slug)}

## Summary

{cause['cause']}

## What happened

{chr(10).join(occ_lines)}

## Root cause

{cause['cause']}

## Where the fix lives

{cause['fix_lives_in']}

## The fix

{chr(10).join(f"{i + 1}. {s}" for i, s in enumerate(fix_steps))}

## Planted test to add

{cause.get('planted_test', '(name the fault a test must plant, and what it must catch)')}

## Done when

{chr(10).join(f"- [ ] {d}" for d in done_when)}

## Out of scope

{chr(10).join(f"- {o}" for o in out_of_scope)}

## Links

{chr(10).join(f"- {l}" for l in links)}

{common.GENERATED_LINE}
"""
    return title, body


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--cause-json", required=True)
    ap.add_argument("--slug", help="which cause to render, when --cause-json carries several")
    ap.add_argument("--title")
    args = ap.parse_args()
    with open(args.cause_json, encoding="utf-8") as fh:
        data = json.load(fh)
    try:
        cause = select_cause(data, args.slug)
        title, body = render(cause, args.title)
    except RenderError as e:
        sys.exit(f"refused: {e}")
    print(f"TITLE: {title}\n")
    print(body)


if __name__ == "__main__":
    main()
