#!/usr/bin/env python3
"""Find saved prompts that hold a skill's steps, and make each one a skills-todo line.

A saved prompt (a scheduled task, for example) should be setup plus one command. When it lists
a skill's steps, changes them or grows long, the steps live in a prompt nobody reviews, and
every app copies them again. A prompt is flagged when it:

- names a skill and one of that skill's step ids (the first cell of a table row in its
  SKILL.md, such as lead-loop's N0 or improve-loop's M3);
- changes a skill's steps or rules ("change these steps", "skip the rule", ...);
- is over WORD_LIMIT words.

The script only counts. The agent reads each flagged prompt and judges what its text should
become. Each flagged prompt becomes one line through `skills_todo.py add --skill prompt:<name>`;
a second run of the same prompt adds no second line. This script never writes to a prompt.

    python3 prompts.py [--prompts <file | folder | glob> ...] [--work <work>]

Where the prompts are: --prompts, else `improve.prompts` in product-book.json. A folder that
holds SKILL.md is one prompt (the shape of a scheduled task); any other folder is read for
such folders and for *.md files. Without --work it only prints what it found.
Exit 1 when a path matches nothing, so a wrong setting never reads as "all clean".
"""
import argparse
import glob
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILLS = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, os.path.join(os.path.dirname(SKILLS), "scripts"))
import settings  # noqa: E402

SKILLS_TODO = os.path.join(SKILLS, "check-today", "scripts", "skills_todo.py")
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


def add_line(work, p):
    where = " and ".join(p["steps"]) or "the skill it runs"
    what = "the saved prompt holds skill steps: it " + "; it ".join(p["reasons"])
    fix = (f"move the steps into {where} as a flag or a stage; "
           f"shrink the prompt from {p['words']} words to setup plus one command")
    out = subprocess.run([sys.executable, SKILLS_TODO, "add", "--work", work, "--slice", "gaps",
                          "--skill", f"prompt:{p['name']}", "--step", "saved prompt", "--what", what, "--fix", fix],
                         capture_output=True, text=True, check=True)
    return out.stdout.strip()


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--prompts", nargs="+", help="files, folders or globs; default: improve.prompts")
    ap.add_argument("--work", help="add one skills-todo line per flagged prompt to this work folder")
    x = ap.parse_args()
    paths = x.prompts or settings.load().get("improve.prompts") or []
    files, missing = prompt_files(paths)
    steps = skill_steps()
    found = [read_prompt(f, steps) for f in files]
    for p in found:
        if p["reasons"] and x.work:
            p["todo"] = add_line(x.work, p)
    print(json.dumps({"read": len(found), "flagged": sum(bool(p["reasons"]) for p in found),
                      "word_limit": WORD_LIMIT, "missing": missing, "prompts": found}, indent=2))
    sys.exit(1 if missing else 0)


if __name__ == "__main__":
    main()
