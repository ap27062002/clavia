#!/usr/bin/env python3
"""N0 of the nightly run: the feature tonight reviews, and its pages.

    python3 pick_feature.py --book <book> --date <yyyy-mm-dd> \
        --report <work>/nightly/<date>/report.json [--feature feat.x]

The features are the book's live feature pages (`feature-*.md` with kind feature, not removed).
With no --feature it picks the feature reviewed longest ago: one never reviewed first, then the
oldest date, and a tie goes to book order (part number, then file name). So N nights review each
of N features once, and no feature is ever left out.

A review is a commit whose subject starts `Nightly review: <feature id>, <yyyy-mm-dd>`. They are
read on HEAD and on every pushed `origin/nightly/*` branch, so a night whose PR is not merged yet
still counts. pr_body.py's PR title has the same shape, so a squash merge keeps it.

Then it:
- makes that commit, empty, on the night's branch, so a night that changes nothing still has a PR
  and still counts. A second run the same night finds it and keeps tonight's feature;
- writes report.json: date, feature, part (the folder of the feature page), pages (the feature
  page, its action pages, their thing pages and the screen pages whose controls call its
  actions, from the book folder), borrowed (see below), rules (how many rules those pages hold,
  for the PR body), and empty counts, failures and not_written. A key the report already has is kept;
- prints the feature id.

A feature's own actions are the ones homed in it. A feature may also run on actions homed in
other features: its "How a user does it" and "Work with no screen" rows name them, or a rule on
their page names this feature in its `feature:` key. These are its borrowed actions. Their pages
are in `pages` too, so the night's readers follow every step, and N1 scans them (new_candidates.py
keeps only the rows homed in tonight's feature, so no row is scanned on two nights).
A feature built only from other features' actions still has its work read and scanned.

Refused (exit 1), each with what to do: not in a git repo; the branch is not nightly/<date> (the
night runs in a fresh worktree of the default branch, never in a person's checkout);
origin/nightly/<date> exists (tonight already ran); git does not ignore <work>/nightly/; the
worktree has changed or new files before tonight's review commit (another run's leftovers, which
the night would commit); no feature page, or --feature names none; a bad date; a report that is
not a JSON object. A second run the same night skips the clean check: tonight's own steps wrote files.
"""
import argparse
import datetime
import glob
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "write-prd", "book", "scripts"))
import levels  # noqa: E402  (write-prd: a block's one home feature)
import md  # noqa: E402
from ids import action_of, thing_of  # noqa: E402
import parse  # noqa: E402

STEP_SECTIONS = ("3. How a user does it", "4. Work with no screen")
REVIEWED = re.compile(r"^Nightly review: (\S+), (\d{4}-\d{2}-\d{2})\b")
ACTION_ID = re.compile(r"[a-z0-9][a-z0-9-]*\.[a-z0-9][a-z0-9-]*")


def subject(feature, date):
    return f"Nightly review: {feature}, {date}"


def features(book):
    """[(feature id, part folder, page path from the book)] in book order."""
    out = []
    for path in glob.glob(os.path.join(book, "**", "feature-*.md"), recursive=True):
        with open(path, encoding="utf-8") as fh:
            fm = md.front_matter(fh.read())
        if fm.get("kind") == "feature" and fm.get("id") and fm.get("status") != "removed":
            rel = os.path.relpath(path, book)
            out.append((fm["id"], rel.split(os.sep)[0], rel))
    number = lambda part: int(m.group(1)) if (m := re.match(r"part-(\d+)-", part)) else 10 ** 6
    return sorted(out, key=lambda f: (number(f[1]), f[2]))


def last_reviewed(cwd):
    """Feature id -> the latest date a nightly review commit names, on HEAD and on origin/nightly/*."""
    got = subprocess.run(["git", "log", "HEAD", "--remotes=origin/nightly/*", "--format=%s",
                          "--grep=^Nightly review: "], cwd=cwd, capture_output=True, text=True)
    last = {}
    for line in got.stdout.splitlines():
        m = REVIEWED.match(line)
        if m:
            last[m.group(1)] = max(last.get(m.group(1), ""), m.group(2))
    return last


def pick(ids, last):
    """The feature reviewed longest ago; never reviewed sorts first, a tie goes to book order."""
    return min(ids, key=lambda f: (last.get(f, ""), ids.index(f)))


def thing_homes(B):
    """Thing -> the feature its own rows fall to, for a thing none of whose live actions names a
    feature: the first live feature its page lists (`features:`), else the first feature of its part."""
    feats = features(B["root"])
    live = {f[0] for f in feats}
    firsts = {}
    for fid, part, _ in feats:
        firsts.setdefault(part, fid)
    out = {}
    for t, v in B["things"].items():
        if levels.feature_of_block(B, t):
            continue
        with open(os.path.join(B["root"], v["rel"]), encoding="utf-8") as fh:
            listed = [f for f in md.as_list(md.front_matter(fh.read()).get("features")) if f in live]
        out[t] = listed[0] if listed else firsts.get(v["rel"].split("/")[0])
    return out


def home_feature(B, book_id, homes):
    """The feature a book id belongs to: its home feature (write-prd's feature_of_block), else its
    thing's, so a row on a removed action still has one. None for an id on no thing page, such as
    a screen or a convention."""
    thing = thing_of(book_id)
    return levels.feature_of_block(B, book_id) or levels.feature_of_block(B, thing) or homes.get(thing)


def feature_actions(B, feature):
    """The live action ids whose home feature is this one (write-prd's feature_of_block)."""
    return sorted(a for a, v in B["actions"].items()
                  if v.get("status") != "removed" and levels.feature_of_block(B, a) == feature)


def borrowed_actions(B, feature):
    """The live actions homed in another feature that this feature runs on: the ones its step and work
    rows name, and the ones with a rule whose own `feature:` key names this feature."""
    rel = next((r for r, v in B["pages"].items() if v.get("id") == feature and v.get("kind") == "feature"), None)
    named = set()
    if rel:
        with open(os.path.join(B["root"], rel), encoding="utf-8") as fh:
            for tb in md.tables(fh.read()):
                if tb["heading"].get(2) in STEP_SECTIONS:
                    named |= {a for r in tb["rows"] for a in ACTION_ID.findall(r.get("action") or "")}
    named |= {action_of(r) for r in B["rules"] if ".".join(levels.own_feature(B, r).split(".")[:2]) == feature}
    home = set(feature_actions(B, feature))
    return sorted(a for a in named - home
                  if a in B["actions"] and B["actions"][a].get("status") != "removed")


def feature_things(B, feature):
    """The things of the feature's actions (its own and borrowed), and the things whose own rows fall to it."""
    acts = feature_actions(B, feature) + borrowed_actions(B, feature)
    return sorted({B["actions"][a].get("thing") for a in acts}
                  | {t for t, home in thing_homes(B).items() if home == feature})


def feature_pages(B, feature, page):
    acts = set(feature_actions(B, feature)) | set(borrowed_actions(B, feature))
    out = {page} | {B["actions"][a]["rel"] for a in acts}
    out |= {B["things"][t]["rel"] for t in feature_things(B, feature) if t in B["things"]}
    out |= {c["_file"] for c in B["controls"].values() if acts & set(ACTION_ID.findall(c.get("action") or ""))}
    return sorted(out)


def git(cwd, *args):
    return subprocess.run(["git", *args], cwd=cwd, capture_output=True, text=True)


def unignored_scratch_line(report, root):
    """The ignore line to add when git would commit the night's scratch folder (<work>/nightly/), else None."""
    nightly = os.path.dirname(os.path.dirname(os.path.abspath(report)))
    line = os.path.relpath(os.path.realpath(nightly), root) + "/"
    return None if git(root, "check-ignore", "-q", line + "report.json").returncode == 0 else line


def refusal(cwd, date, report):
    top = git(cwd, "rev-parse", "--show-toplevel")
    if top.returncode != 0:
        return "not in a git repo. The night runs in a fresh worktree of the default branch"
    root = os.path.realpath(top.stdout.strip())
    branch = git(root, "branch", "--show-current").stdout.strip()
    if branch != f"nightly/{date}":
        return (f"the branch is {branch or 'none'!r}, not nightly/{date}. The night never runs in a person's "
                f"checkout: make a fresh worktree, `git worktree add <folder> -b nightly/{date} origin/<default branch>`")
    if git(root, "rev-parse", "-q", "--verify", f"refs/remotes/origin/nightly/{date}").returncode == 0:
        return f"origin/nightly/{date} exists: tonight already ran"
    line = unignored_scratch_line(report, root)
    if line:
        return f"git does not ignore the night's scratch folder. Add this line to .gitignore on the default branch, and commit it: {line}"
    return None


def start_report(path, fields):
    rep = {}
    if os.path.exists(path):
        with open(path, encoding="utf-8") as fh:
            rep = json.load(fh)
        if not isinstance(rep, dict):
            raise ValueError("not a JSON object")
    for k, v in dict(fields, counts={}, failures=[], not_written=[]).items():
        rep.setdefault(k, v)
    os.makedirs(os.path.dirname(os.path.abspath(path)), exist_ok=True)
    with open(path, "w", encoding="utf-8") as fh:
        json.dump(rep, fh, indent=1)
    return rep


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--book", required=True)
    ap.add_argument("--date", required=True)
    ap.add_argument("--report", required=True)
    ap.add_argument("--feature")
    a = ap.parse_args()
    try:
        datetime.date.fromisoformat(a.date)
    except ValueError:
        return f"--date {a.date!r} is not yyyy-mm-dd"
    why = refusal(os.getcwd(), a.date, a.report)
    if why:
        return why
    found = features(a.book)
    ids = [f[0] for f in found]
    if not ids:
        return f"{a.book} has no feature page (feature-*.md with kind: feature)"
    last = last_reviewed(os.getcwd())
    tonight = [f for f, d in last.items() if d == a.date and f in ids]
    left = [] if tonight else git(os.getcwd(), "status", "--porcelain").stdout.splitlines()
    if left:
        return (f"the worktree has {len(left)} changed or new files ({', '.join(l[3:] for l in left[:3])}). "
                f"The night starts clean, so it never commits another run's files: make a fresh worktree")
    feature = a.feature or (tonight[0] if tonight else pick(ids, last))
    if feature not in ids:
        return f"--feature {feature} is not a live feature page. The features are: {', '.join(ids)}"
    _, part, page = found[ids.index(feature)]
    B = parse.parse(a.book)
    pages, borrowed = feature_pages(B, feature, page), borrowed_actions(B, feature)
    rules = sum(1 for r in B["rules"].values() if r.get("_file") in pages)
    try:
        start_report(a.report, {"date": a.date, "feature": feature, "part": part, "pages": pages, "borrowed": borrowed,
                                "rules": rules})
    except (OSError, ValueError) as e:
        return f"cannot write the report {a.report}: {e}"
    if last.get(feature) != a.date:
        made = git(os.getcwd(), "commit", "-q", "--allow-empty", "-m", subject(feature, a.date))
        if made.returncode != 0:
            return f"cannot make the review commit: {made.stderr.strip()}"
    print(feature)
    return None


if __name__ == "__main__":
    problem = main()
    if problem:
        print(f"refused: {problem}")
        sys.exit(1)
