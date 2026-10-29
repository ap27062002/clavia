"""Adds counts, kept items and failures to the night's report.json.

    import report_json
    report_json.add(path, counts={"notes_kept": 1}, kept=[{...}], failures=[{...}])

Counts add to what is there. Kept items and failures are added to their lists.
A kept item is an expected outcome, not a failure: {"step", "file", "why", "cited_by"}.
"""
import json
import os


def add(path, counts=None, kept=None, failures=None):
    rep = {}
    if os.path.exists(path):
        with open(path, encoding="utf-8") as fh:
            rep = json.load(fh)
        if not isinstance(rep, dict):
            raise ValueError(f"{path} is not a JSON object")
    c = rep.setdefault("counts", {})
    for k, v in (counts or {}).items():
        c[k] = c.get(k, 0) + v
    if kept:
        rep.setdefault("kept", []).extend(kept)
    if failures:
        rep.setdefault("failures", []).extend(failures)
    os.makedirs(os.path.dirname(os.path.abspath(path)), exist_ok=True)
    with open(path, "w", encoding="utf-8") as fh:
        json.dump(rep, fh, indent=1)
    return rep
