#!/usr/bin/env python3
"""run_tests.py --changed picks the tests that cover a changed file, on a small made-up repo.

    python3 test_run_tests.py
"""
import os
import sys
import tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, HERE)
import run_tests  # noqa: E402

FAILS = []


def check(name, cond):
    print(("ok   " if cond else "FAIL ") + name)
    if not cond:
        FAILS.append(name)


def main():
    root = tempfile.mkdtemp(prefix="run-tests-test-")
    files = {
        "skills/tasks/scripts/test_tasks.py": "import check\n",
        "skills/board/scripts/test_board.py": "import check\nos.path.join(SKILLS, 'tasks', 'scripts', 'build.py')\n",
        "skills/board/scripts/test_reads_book.py": "os.path.join(SKILLS, \"tasks\", \"sample-book\")\n",
        "skills/people/scripts/test_people.py": "import check\n",
        "scripts/test_copy.py": "open('README.md')\n",
    }
    for rel, text in files.items():
        os.makedirs(os.path.dirname(os.path.join(root, rel)), exist_ok=True)
        with open(os.path.join(root, rel), "w") as fh:
            fh.write(text)
    run_tests.ROOT = root
    tests = run_tests.find_tests()

    def picked(*changed):
        return sorted(os.path.relpath(t, root).split("/")[-1] for t in run_tests.tests_for(list(changed), tests))

    check("a change in a skill picks every test in that skill folder",
          "test_tasks.py" in picked("skills/tasks/SKILL.md"))
    check("a test in another skill that names the file and the skill is picked",
          picked("skills/tasks/scripts/build.py") == ["test_board.py", "test_tasks.py"])
    check("planted: `import check` in another skill does not pick it for tasks' check.py, the skill name is missing",
          "test_people.py" not in picked("skills/tasks/scripts/check.py"))
    check("a test that names a folder of another skill, such as \"sample-book\", is picked for a file in it",
          picked("skills/tasks/sample-book/part-1/tasks.md") == ["test_reads_book.py", "test_tasks.py"])
    check("a file outside skills/ and scripts/ picks the tests that name it",
          picked("README.md") == ["test_copy.py"])
    check("a file no test names picks nothing", picked(".claude-plugin/plugin.json") == [])
    print("FAILED: %d" % len(FAILS) if FAILS else "ALL PASS")
    return 1 if FAILS else 0


if __name__ == "__main__":
    sys.exit(main())
