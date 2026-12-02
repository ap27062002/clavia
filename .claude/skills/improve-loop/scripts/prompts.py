#!/usr/bin/env python3
"""Find saved prompts that hold a skill's steps, and make each one a lesson (a todo.<n> row).

A saved prompt (a scheduled task, for example) should be setup plus one command. When it lists
a skill's steps, changes them or grows long, the steps live in a prompt nobody reviews, and
every app copies them again. A prompt is flagged when it:

- names a skill and one of that skill's step ids (the first cell of a table row in its
  SKILL.md, such as lead-loop's N0 or improve-loop's M3);
- changes a skill's steps or rules ("change these steps", "skip the rule", ...);
- is over WORD_LIMIT words.

The script only counts. The agent reads each flagged prompt and judges what its text should
become. Each flagged prompt becomes one open row of <book>/data/lessons.json, skill
prompt:<name>, written through write-prd's data.py with check-today's id (skills_todo.new_id), and
one row of <work>/gaps/went-wrong.md that points at it. A second run of the same prompt finds its
open row and adds no second one. This script never writes to a prompt.

    python3 prompts.py [--prompts <file | folder | glob> ...] [--work <work> [--book <book>]]

Where the prompts are: --prompts, else `improve.prompts` in product-book.json. A folder that
holds SKILL.md is one prompt (the shape of a scheduled task); any other folder is read for
such folders and for *.md files. Without --work it only prints what it found.
Exit 1 when a path matches nothing, so a wrong setting never reads as "all clean".
"""
import argparse
import glob
import json
import os
import datetime
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILLS = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, os.path.join(os.path.dirname(SKILLS), "scripts"))
import settings  # noqa: E402
sys.path.append(os.path.join(SKILLS, "write-prd", "book", "scripts"))
import data  # noqa: E402  (the one writer of <book>/data/lessons.json)
sys.path.append(os.path.join(SKILLS, "check-today", "scripts"))
import skills_todo  # noqa: E402  (new_id makes the id from the line's words; add_went writes went-wrong.md)

STEP = "saved prompt"
WORD_LIMIT = 150
STEP_ROW = re.compile(r"^\|\s*\**([A-Z]{1,2}\d{1,2})\**\s*\|", re.M)
STEP_WORD = re.compile(r"\b[A-Z]{1,2}\d{1,2}\b")
CHANGES = re.compile(r"\b(?:change|override|replace|skip|ignore)\s+(?:these|this|the|its|that|those)\s+"
                     r"(?:steps?|stages?|rules?|caps?|checks?)\b|\binstead of (?:the |its )?(?:steps?|stages?|rules?)\b",
                     re.I)


def skill_steps():
    """{skill: set of step ids} from each skill's SKILL.md tables."""
    out = {}
    for p in glob.glob(os.path.join(SKILLS, "*", "SKILL.md")):
        with open(p, encoding="utf-8") as fh:
            ids = set(STEP_ROW.findall(fh.read()))
        if ids:
            out[os.path.basename(os.path.dirname(p))] = ids
    return out


def prompt_files(paths):
    """(files, missing): every prompt file the paths point at, and each path that matched nothing."""
    files, missing = [], []
    for p in paths:
        hits = sorted(glob.glob(os.path.expanduser(p)))
        found = []
        for h in hits:
            if os.path.isfile(h):
                found.append(h)
            elif os.path.isfile(os.path.join(h, "SKILL.md")):
                found.append(os.path.join(h, "SKILL.md"))
            elif os.path.isdir(h):
                found += sorted(glob.glob(os.path.join(h, "*", "SKILL.md")) + glob.glob(os.path.join(h, "*.md")))
        if not found:
            missing.append(p)
        files += [f for f in found if f not in files]
    return files, missing


def split(text):
    """(front matter name or None, body without front matter)."""
    m = re.match(r"---\n(.*?)\n---\n", text, re.S)
    if not m:
        return None, text
    name = re.search(r"^name:\s*(\S+)\s*$", m.group(1), re.M)
    return (name.group(1) if name else None), text[m.end():]


def read_prompt(path, steps):
    with open(path, encoding="utf-8") as fh:
        name, body = split(fh.read())
    if not name:
        stem = os.path.splitext(os.path.basename(path))[0]
        name = os.path.basename(os.path.dirname(path)) if stem == "SKILL" else stem
    name = re.sub(r"[^\w.-]+", "-", name).strip("-")
    named = set(STEP_WORD.findall(body))
    held = {}
    for skill, ids in sorted(steps.items()):
        if re.search(rf"(?<![\w-]){re.escape(skill)}(?![\w-])", body) and named & ids:
            held[skill] = sorted(named & ids)
    changes = sorted({m.group(0).lower() for m in CHANGES.finditer(body)})
    words = len(body.split())
    reasons = [f"names {s}'s steps {', '.join(ids)}" for s, ids in held.items()]
    reasons += [f"changes a skill's steps (\"{c}\")" for c in changes]
    if words > WORD_LIMIT:
        reasons.append(f"is over {WORD_LIMIT} words")
    return {"name": name, "path": path, "words": words, "steps": held, "changes": changes, "reasons": reasons}


def add_line(book, work, p):
    """The id of the open lesson for this prompt: the one already there, or a new row."""
    where = " and ".join(p["steps"]) or "the skill it runs"
    skill = f"prompt:{p['name']}"
    what = "the saved prompt holds skill steps: it " + "; it ".join(p["reasons"])
    fix = (f"move the steps into {where} as a flag or a stage; "
           f"shrink the prompt from {p['words']} words to setup plus one command")
    rows = data.load(book, "lessons")
    same = next((r for r in rows if r["status"] == "open" and (r["skill"], r["step"], r["what"]) == (skill, STEP, what)),
                None)
    if same:
        return same["id"]
    tid = skills_todo.new_id(skill, STEP, what, " ".join(r["id"] for r in rows))
    data.set_row(book, "lessons", {"id": tid, "skill": skill, "step": STEP, "what": what, "smallest_fix": fix,
                                   "evidence": ["gaps"], "date": datetime.date.today().isoformat(), "status": "open"})
    skills_todo.add_went(work, "gaps", skill, STEP, tid)
    return tid


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--prompts", nargs="+", help="files, folders or globs; default: improve.prompts")
    ap.add_argument("--work", help="add one lesson per flagged prompt; this work folder gets its went-wrong.md row")
    ap.add_argument("--book", help="the book whose data/lessons.json gets the row; default: folders.book of the settings")
    x = ap.parse_args()
    paths = x.prompts or settings.load().get("improve.prompts") or []
    files, missing = prompt_files(paths)
    steps = skill_steps()
    found = [read_prompt(f, steps) for f in files]
    book = (x.book or str(settings.load().folder("book"))) if x.work and any(p["reasons"] for p in found) else None
    for p in found:
        if p["reasons"] and x.work:
            p["todo"] = add_line(book, x.work, p)
    print(json.dumps({"read": len(found), "flagged": sum(bool(p["reasons"]) for p in found),
                      "word_limit": WORD_LIMIT, "missing": missing, "prompts": found}, indent=2))
    sys.exit(1 if missing else 0)


if __name__ == "__main__":
    main()
