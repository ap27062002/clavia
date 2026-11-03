#!/usr/bin/env python3
""""Not yet known" numbers for doctor-prd: how old the code inventory and as-built are, code
things and actions with no book page and no "not written" reason, book commits since the last
gap scan, and the last nightly review of each feature (from `Nightly review: <feature>, <date>`
commit titles, the ones lead-loop's nightly run makes)."""
import importlib.util
import os
import re

HERE = os.path.dirname(os.path.realpath(__file__))
_spec = importlib.util.spec_from_file_location("doctor_prd_common", os.path.join(HERE, "common.py"))
common = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(common)

ID_RE = re.compile(r"^id:\s*([a-z0-9.\-~]+)\s*$", re.M)


def book_ids(book):
    ids = set()
    for dirpath, _, files in os.walk(book):
        for name in files:
            if name.endswith(".md"):
                m = ID_RE.search(common.read_text(os.path.join(dirpath, name))[:600])
                if m:
                    ids.add(m.group(1))
    return ids


def not_written_ids(book):
    text = common.read_text(os.path.join(book, "part-0-front", "features.md"))
    _, _, tail = text.partition("## Not written")
    return {r.get("id") for r in common.md_table(tail, "id") if r.get("id")}


FEATURE_KIND = re.compile(r"^kind:\s*feature\s*$", re.M)


def feature_ids(book):
    """The feature page ids, in path order."""
    out = []
    for dirpath, _, files in sorted(os.walk(book)):
        for name in sorted(files):
            if name.startswith("feature-") and name.endswith(".md"):
                head = common.read_text(os.path.join(dirpath, name))[:600]
                m = ID_RE.search(head)
                if m and FEATURE_KIND.search(head):
                    out.append(m.group(1))
    return out


def count_unknown(root, folders, today, gaps_made_at):
    book = os.path.join(root, folders["book"])
    inv_path = os.path.join(root, folders["work"], "inventory.json")
    inv = common.read_json(inv_path) if os.path.isfile(inv_path) else None
    not_written = not_written_ids(book)
    have = book_ids(book) | not_written
    things = [t["id"] for t in (inv or {}).get("things", []) if t.get("id") not in have]
    actions = [a["id"] for a in (inv or {}).get("actions", []) if a.get("id") not in have]
    _, as_built_day = common.last_commit(root, folders["as_built"])
    since = common.git(root, "rev-list", "--count", f"--since={gaps_made_at}", "HEAD", "--",
                       folders["book"]) if gaps_made_at else ""
    nightly = []
    for feature in feature_ids(book):
        day = common.git(root, "log", "-1", "--format=%cs", f"--grep=Nightly review: {feature},")
        nightly.append({"feature": feature, "last_review": day or None})
    no_inventory = inv is None
    return {"inventory_days": common.days_since((inv or {}).get("made_at"), today),
            "as_built_days": common.days_since(as_built_day, today),
            "things_no_page": common.NOT_CHECKED if no_inventory else len(things),
            "actions_no_page": common.NOT_CHECKED if no_inventory else len(actions),
            "not_written": len(not_written),
            "no_page_first": (things + actions)[:20],
            "book_commits_since_scan": int(since) if since else common.NOT_CHECKED,
            "features_never_reviewed": sum(1 for n in nightly if not n["last_review"]),
            "nightly": nightly}
