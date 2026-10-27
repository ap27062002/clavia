#!/usr/bin/env python3
"""dev-loop's check over the test-row writer: did a suite assert every write site a hard part
names for one value.

When one action writes the same value at several places, a suite asserting only ONE of them lets
a half-fix run green while the other sites stay broken (a real incident: a hard-coded
folder was written at 3 sites; the suite asserted only the row itself, and a fix touching only
that site would have shipped a visibly broken screen -- still showing the old folder --
behind an all-green run).

    python3 <plugin>/skills/dev-loop/scripts/check_write_sites.py --slice-dir <dir> --tests <tests/automations dir>

Reads `<slice-dir>/hard-parts.md`'s "## 2. Hard parts" table (the shape `skills/decide-cases`
writes it in). A row whose `becomes` column names a target of the form `sites: <a>, <b>, ...`
is naming every place one value is written; every name in that list must appear, somewhere in
the suite's test rows, as an `expect` key -- the whole dotted path, or the tail of a longer one
(a test author may assert a longer path than the hard part's own short name for a site, as long
as the site's own words are the end of it).

A hard part whose `becomes` names no `sites:` target is not this check's business -- most hard
parts are not about one value with several write sites, and this check has nothing to say about
those; they are plan-tasks' and decide-cases' own checks to make, not this one's.

Where no hard-parts.md exists at all (a short-path ticket, see dev-loop SKILL.md), there is
nothing to check -- that is not a failure here, since nothing was ever claimed about write sites.

Deriving a site list from the action's own writes, for a slice whose hard-parts.md exists but
names no sites for an action that plainly has more than one: left for a later pass (own
issue separates this as the fallback case; the incident this issue fixes is the first case,
where the sites were already known and simply never checked).

Exit 1 when a named site has no matching assertion anywhere in the suite, naming the hard part
and the missing site. Exit 0 otherwise. Run with --self-test to check the predicates themselves.
"""
import argparse
import glob
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILLS = os.path.dirname(os.path.dirname(HERE))
sys.path.append(os.path.join(SKILLS, "write-prd", "book", "scripts"))
import md  # noqa: E402  (write-prd)

SITES_RE = re.compile(r"sites:\s*(.+)", re.I)


def declared_sites(hard_parts_text):
    """[(hard_part_id, [site, ...]), ...] for every row whose `becomes` names a `sites:` target."""
    out = []
    for tb in md.tables(hard_parts_text):
        if "becomes" not in tb["header"] or "id" not in tb["header"]:
            continue
        for row in tb["rows"]:
            for target in row["becomes"].split(";"):
                m = SITES_RE.match(target.strip())
                if m:
                    sites = [s.strip() for s in m.group(1).split(",") if s.strip()]
                    if sites:
                        out.append((row["id"], sites))
    return out


def asserted_paths(tests_dir):
    """Every dotted path named in some row's `expect` (steps or cleanup), across every test
    file in `tests_dir`. A site is covered when it equals one of these, or equals the last
    segment of one of these."""
    paths = set()
    for path in glob.glob(os.path.join(tests_dir, "*.json")) if tests_dir and os.path.isdir(tests_dir) else []:
        if os.path.basename(path).startswith("_"):
            continue
        with open(path, encoding="utf-8") as fh:
            data = json.load(fh)
        for row in data.get("rows", []):
            for step in list(row.get("steps") or []) + list(row.get("cleanup") or []):
                paths.update((step.get("expect") or {}).keys())
    return paths


def unasserted(hard_parts_text, tests_dir):
    """[(hard_part_id, site), ...] for every declared site with no matching assertion. A site
    matches an asserted path that equals it exactly, or that ENDS with it as a dotted suffix
    (a test author may assert a longer path than the hard part's own short name for a site, as
    long as the site's own words are the tail of it)."""
    paths = asserted_paths(tests_dir)
    out = []
    for hp_id, sites in declared_sites(hard_parts_text):
        for site in sites:
            if not any(p == site or p.endswith("." + site) for p in paths):
                out.append((hp_id, site))
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--slice-dir", required=True)
    ap.add_argument("--tests", required=True)
    args = ap.parse_args()

    hp_path = os.path.join(args.slice_dir, "hard-parts.md")
    if not os.path.isfile(hp_path):
        print("ok: no hard-parts.md -- nothing claims a write-site list, nothing to check")
        return 0
    with open(hp_path, encoding="utf-8") as fh:
        text = fh.read()
    missing = unasserted(text, args.tests)
    if not missing:
        print("ok: every hard part's declared write sites are asserted somewhere in the suite")
        return 0
    for hp_id, site in missing:
        print(f"FAIL  {hp_id}: site {site!r} is named but no test row asserts it")
    return 1


def self_test():
    hp = (
        "## 2. Hard parts\n"
        "| id | hard part | why it is hard for this change | found by | evidence | becomes | status |\n"
        "|---|---|---|---|---|---|---|\n"
        "| hp.folder-three-sites | a value is written at three places | ... | book.1 | x.md | "
        "sites: row.folder, header.folderId, audit.props.folder | kept |\n"
        "| hp.unrelated | nothing to do with write sites | ... | book.2 | y.md | proof: it works | kept |\n"
    )
    one_site_asserted = {"a1.json": {"rows": [{"id": "r1", "steps": [{"expect": {"row.folder": "x"}}]}]}}
    all_sites_asserted = {"a1.json": {"rows": [
        {"id": "r1", "steps": [{"expect": {"row.folder": "x"}}]},
        {"id": "r2", "steps": [{"expect": {"header.folderId": "x"}}],
         "cleanup": [{"expect": {"audit.props.folder": "x"}}]},
    ]}}
    sites_by_last_segment = {"a1.json": {"rows": [
        {"id": "r1", "steps": [{"expect": {"tree.row.folder": "x"}}]},
        {"id": "r2", "steps": [{"expect": {"copy.header.folderId": "x"}}]},
        {"id": "r3", "steps": [{"expect": {"somewhere.audit.props.folder": "x"}}]},
    ]}}

    cases = [
        ("positive: a hard part names 3 sites, the suite asserts only 1", hp, one_site_asserted, True),
        ("negative: a hard part names 3 sites, the suite asserts all 3", hp, all_sites_asserted, False),
        ("negative: a site is asserted under a longer dotted path ending in the same name",
         hp, sites_by_last_segment, False),
        ("negative: a hard part naming no sites at all is not this check's business",
         "## 2. Hard parts\n| id | hard part | why it is hard for this change | found by | evidence | becomes | status |\n"
         "|---|---|---|---|---|---|---|\n| hp.x | ... | ... | book.1 | x.md | proof: it works | kept |\n",
         {}, False),
    ]
    tmp_root = "/tmp/check_write_sites_self_test"
    bad = 0
    for name, hp_text, tests, must_fail in cases:
        import shutil
        shutil.rmtree(tmp_root, ignore_errors=True)
        os.makedirs(tmp_root)
        for fname, data in tests.items():
            with open(os.path.join(tmp_root, fname), "w", encoding="utf-8") as fh:
                json.dump(data, fh)
        missing = unasserted(hp_text, tmp_root)
        got = bool(missing)
        if got != must_fail:
            bad += 1
            print(f"SELF-TEST FAIL: {name} — expected {'fail' if must_fail else 'pass'}, got {missing}")
        else:
            print(f"ok: {name}")
    shutil.rmtree(tmp_root, ignore_errors=True)
    print("self-test clean" if not bad else f"{bad} self-test failure(s)")
    return 1 if bad else 0


if __name__ == "__main__":
    if "--self-test" in sys.argv:
        sys.exit(self_test())
    sys.exit(main())
