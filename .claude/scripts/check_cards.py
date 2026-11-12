"""Check that each agent card and each skill's Done table names the scripts that judge the work, and that
those scripts and check ids exist.

An agent follows its card. A script judges the file the agent writes. When the card names a check
that does not exist, or names a script with no path, the agent cannot run the check that judges it,
and the card and the check drift apart (LINE.md rule 1). A Done measure that names no script rests
on an agent's word (LINE.md rule 3).

For each card `skills/<skill>/agents/<name>.md`:
- it has a `## Judged by` part (numbered or not);
- every script it names is a full path, `<plugin>/skills/<skill>/.../<script>.py` or
  `<plugin>/scripts/<script>.py`, and the file exists;
- every check id it names (`H01`, `P20 to P26`) is defined in a script of the folder of a script it names;
- a part that names a check id names a script too;
- a part that names no script says so on a line `- No script: <who judges it, and why>`.

For each `skills/<skill>/SKILL.md` with a `## Done` table, every measure (first cell) names what counts
it: a script in backticks (.py or .mjs) that exists in the skill (or a full `<plugin>/...` path), or a
check id the skill's scripts define.

    python3 <plugin>/scripts/check_cards.py [<skills folder>]     prints one line per fault; exit 1 on any
"""
import glob
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILLS = os.path.join(os.path.dirname(HERE), "skills")

JUDGED_BY = re.compile(r"^## (?:\d+\. )?Judged by[^\n]*\n(.*?)(?=^## |\Z)", re.S | re.M)
DONE = re.compile(r"^## Done[^\n]*\n(.*?)(?=^## |\Z)", re.S | re.M)
NO_SCRIPT = re.compile(r"^- No script: \S+ \S+ \S+", re.M)
# a script in backticks: `check.py`, `scripts/check.py`, `python3 <plugin>/skills/x/scripts/check.py --final`
SCRIPT = re.compile(r"`(?:python3 )?([^`\s]*?[\w-]+\.py)\b[^`]*`")
DONE_SCRIPT = re.compile(r"`(?:python3 |node )?([^`\s]*?[\w-]+\.(?:py|mjs))\b[^`]*`")   # a Done measure may name a .mjs
FULL = re.compile(r"^<plugin>/(?:skills/[\w-]+/(?:[\w-]+/)*|scripts/)[\w-]+\.py$")
# a check id, or a range of them: H01, P20 to P26, C02-C11
CHECK_ID = re.compile(r"\b([A-Z]{1,2})(\d{1,3})\b(?:\s*(?:to|-)\s*\1?(\d{1,3})\b)?")
LINE_STEP = re.compile(r"^S\d{1,2}$")   # S1 to S10 are the line's steps, not check ids
DEFINED = re.compile(r"[\"']([A-Z]{1,2}\d{1,3})[\"']")


def check_ids(text):
    """Every check id the text names, with each range spelled out."""
    out = []
    for letters, first, last in CHECK_ID.findall(text):
        if last:
            width = len(first)
            out += [f"{letters}{n:0{width}d}" for n in range(int(first), int(last) + 1)]
        else:
            out.append(letters + first)
    return [i for i in out if not LINE_STEP.match(i)]


def defined_ids(folder):
    """The check ids written as a quoted string in the scripts of one folder (tests left out)."""
    found = set()
    for p in glob.glob(os.path.join(folder, "*.py")):
        if not os.path.basename(p).startswith("test_"):
            found |= set(DEFINED.findall(open(p, encoding="utf-8").read()))
    return found


def card_faults(card, skills=SKILLS):
    """Plain faults for one card."""
    m = JUDGED_BY.search(open(card, encoding="utf-8").read())
    if not m:
        return ["has no '## Judged by' part; name the script that judges what this agent writes, "
                "or write '- No script: <who judges it, and why>'"]
    part = m.group(1)
    faults, folders = [], []
    for name in SCRIPT.findall(part):
        if not FULL.match(name):
            faults.append(f"names `{name}` with no path; write `<plugin>/skills/<skill>/scripts/{os.path.basename(name)}`")
            continue
        path = os.path.join(os.path.dirname(skills), name[len("<plugin>/"):])
        if not os.path.isfile(path):
            faults.append(f"names {name}, and no such file exists")
            continue
        folders.append(os.path.dirname(path))
    ids = check_ids(part)
    if ids and not folders and not faults:
        faults.append(f"names {', '.join(sorted(set(ids)))} and no script; name the script that runs them")
    elif not folders and not faults and not NO_SCRIPT.search(part):
        faults.append("Judged by names no script; name it, or write '- No script: <who judges it, and why>'")
    if folders:
        known = set().union(*(defined_ids(f) for f in set(folders)))
        missing = sorted(set(i for i in ids if i not in known))
        if missing:
            faults.append(f"names {', '.join(missing)}, which no script it names defines")
    return faults


def skill_scripts(skill_dir):
    """{file name: path} of every script in one skill folder, at any depth."""
    return {os.path.basename(p): p for ext in ("py", "mjs")
            for p in glob.glob(os.path.join(skill_dir, "**", "*." + ext), recursive=True)}


def done_faults(skill_md, skills=SKILLS):
    """Plain faults for one SKILL.md: each Done measure that names no script and no check id of the skill."""
    m = DONE.search(open(skill_md, encoding="utf-8").read())
    if not m:
        return []
    skill_dir = os.path.dirname(skill_md)
    scripts = skill_scripts(skill_dir)
    known = set().union(set(), *(defined_ids(os.path.dirname(p)) for p in scripts.values() if p.endswith(".py")))
    faults = []
    rows = [ln for ln in m.group(1).splitlines() if ln.startswith("|") and not re.match(r"^\|[\s:|-]+$", ln)]
    for ln in rows[1:]:
        measure = ln.strip().strip("|").split("|")[0].strip()
        named = DONE_SCRIPT.findall(measure)
        ok_script = any((n.startswith("<plugin>/") and os.path.isfile(os.path.join(os.path.dirname(skills), n[9:])))
                        or os.path.basename(n) in scripts for n in named)
        ok_id = any(i in known for i in check_ids(measure))
        if not ok_script and not ok_id:
            faults.append(f"Done measure '{measure[:70]}' names no script and no check id that counts it; "
                          "name the check that counts it, or remove a measure no script can count")
    return faults


def all_faults(skills=SKILLS):
    out = []
    for card in sorted(glob.glob(os.path.join(skills, "*", "agents", "*.md"))):
        out += [f"{os.path.relpath(card, skills)}: {f}" for f in card_faults(card, skills)]
    for skill_md in sorted(glob.glob(os.path.join(skills, "*", "SKILL.md"))):
        out += [f"{os.path.relpath(skill_md, skills)}: {f}" for f in done_faults(skill_md, skills)]
    return out


if __name__ == "__main__":
    faults = all_faults(sys.argv[1] if len(sys.argv) > 1 else SKILLS)
    for f in faults:
        print(f)
    print(f"{len(faults)} card and Done faults")
    sys.exit(1 if faults else 0)
