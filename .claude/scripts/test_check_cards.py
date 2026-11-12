"""Tests for check_cards.py: the real cards and Done tables pass, and each planted fault is caught."""
import os
import sys
import tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, HERE)
import check_cards  # noqa: E402

errs = []


def check(name, ok):
    print(("ok   " if ok else "FAIL ") + name)
    if not ok:
        errs.append(name)


def card(judged_by):
    return ("# Hard-part finder\n\n## 1. Job\nList the hard parts of a Taskboard change: deleting a label "
            "that a saved filter uses.\n\n## 6. Judged by\n" + judged_by + "\n\n## 7. Decides alone\n- The rows.\n")


def write(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w") as fh:
        fh.write(text)


def plugin(tmp):
    """A sample plugin folder: skills/sample/ with a check script, and a top-level scripts/judged.py."""
    skills = os.path.join(tmp, "plugin", "skills")
    write(os.path.join(skills, "sample", "scripts", "check.py"),
          'add("H01", "the file is done")\nadd("H02", "every row is in one hard part")\n')
    write(os.path.join(skills, "sample", "scripts", "test_check.py"), 'PLANTED = ["H09"]\n')
    write(os.path.join(tmp, "plugin", "scripts", "judged.py"), "# the judged: hash\n")
    return skills


def faults_of(judged_by, text=None):
    with tempfile.TemporaryDirectory() as tmp:
        skills = plugin(tmp)
        p = os.path.join(skills, "sample", "agents", "finder.md")
        write(p, text if text is not None else card(judged_by))
        return check_cards.card_faults(p, skills)


def done_faults_of(rows):
    with tempfile.TemporaryDirectory() as tmp:
        skills = plugin(tmp)
        p = os.path.join(skills, "sample", "SKILL.md")
        write(p, "# Sample\n\n## Done\n\n| Measure | Must be |\n|---|---|\n" + rows + "\n\n## Shapes\n")
        return check_cards.done_faults(p, skills)


GOOD = "- `python3 <plugin>/skills/sample/scripts/check.py <book> <slice>` H01 to H02 at 0."
check("a card that names its script by path and real check ids passes", faults_of(GOOD) == [])
check("a line step like S8 is not read as a check id",
      faults_of(GOOD + "\n- In S8, a row the build fails comes back.") == [])
check("PLANTED FAULT caught: a script with no path",
      any("no path" in f for f in faults_of("- `check.py` H01 (the file is done).")))
check("PLANTED FAULT caught: a check id the script does not define",
      any("H03" in f for f in faults_of("- `python3 <plugin>/skills/sample/scripts/check.py` H01 to H03 at 0.")))
check("PLANTED FAULT caught: an id only a test file has",
      any("H09" in f for f in faults_of("- `python3 <plugin>/skills/sample/scripts/check.py` H09 at 0.")))
check("PLANTED FAULT caught: check ids and no script",
      any("no script" in f for f in faults_of("- Check H01: the file is done.")))
check("PLANTED FAULT caught: a script path that does not exist",
      any("no such file" in f for f in faults_of("- `python3 <plugin>/skills/sample/scripts/feature.py` H01.")))
check("a top-level <plugin>/scripts/ script passes",
      faults_of("- `python3 <plugin>/scripts/judged.py <file>`: the judged: hash matches.") == [])
check("PLANTED FAULT caught: a card with no Judged by part",
      any("no '## Judged by' part" in f for f in faults_of("", "# Titler\n\n## 1. Job\nWrite titles.\n\n## 4. Write\n- a file\n")))
check("an unnumbered '## Judged by' part is read",
      faults_of("", "# Grader\n\n## Judged by\n- `python3 <plugin>/skills/sample/scripts/check.py` H01 at 0.\n") == [])
check("PLANTED FAULT caught: a Judged by part that names no script and does not say so",
      any("names no script" in f for f in faults_of("- The planner compares the answers.")))
check("a Judged by part may say no script judges it, and why",
      faults_of("- No script: no script reads the file; the planner judges it.") == [])
check("a Done measure that names a check id or a script passes",
      done_faults_of("| rows still todo (H01) | 0 |\n| `check.py` exit code | 0 |\n"
                     "| `python3 <plugin>/scripts/judged.py` | passes |") == [])
check("PLANTED FAULT caught: a Done measure that names no script and no check id",
      [f.split("'")[1] for f in done_faults_of("| rows still todo (H01) | 0 |\n| pack reader questions tried | 7 of 7 |")]
      == ["pack reader questions tried"])
check("PLANTED FAULT caught: a Done measure naming an id only a test file has",
      len(done_faults_of("| planted rows (H09) | 0 |")) == 1)
check("every card and Done table in this repo names real scripts and real check ids", check_cards.all_faults() == [])

print("\nall check_cards tests passed" if not errs else "\nFAILED: %s" % errs)
sys.exit(1 if errs else 0)
