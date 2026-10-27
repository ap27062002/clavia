#!/usr/bin/env python3
"""Plant one fault at a time in the starter lesson and make sure check.py catches it.

The starter lesson (templates/lesson-start.html) must pass clean. Each fault must make
exactly its own check fire. Run: python3 scripts/test_check.py
"""
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
GOOD = (HERE.parent / "templates" / "lesson-start.html").read_text()

# (check id that must fire, what is planted, text to find, text to put instead)
FAULTS = [
    ("E01", "title with an explainer after a colon", "<title>Two to Four Words</title>", "<title>Lesson: how it all works</title>"),
    ("E02", "chapter with no short name", 'data-short="1 · Short name"', ""),
    ("E03", "recap with only 2 lines", "<li>Each one under 20 words.</li>", ""),
    ("E04", "chapter with no picture", '<figure class="stepper side" data-stepper id="st-first"', '<div class="stepper side" id="st-first"'),
    ("E05", "no guess question on the page", 'class="quiz guess"', 'class="quiz"'),
    ("E06", "two right answers", '<button data-why="Why not.">Option</button>\n      <button data-ok', '<button data-ok data-why="Why not.">Option</button>\n      <button data-ok'),
    ("E06", "a choice that does not say why", '<button data-why="Why this is wrong, in one sentence.">', "<button>"),
    ("E07", "a step that changes nothing", "<li>What changed, and why. Name the real file or rule when you have it.</li>",
     "<li>What changed, and why. Name the real file or rule when you have it.</li>\n      <li>A third step with no change.</li>"),
    ("E07", "a step number past the last step", 'data-s="2" data-on="2"', 'data-s="2" data-on="2 9"'),
    ("E08", "an svg that does not say what it shows", 'aria-label="Say in one sentence what the picture shows.">\n      <!-- The whole', '>\n      <!-- The whole'),
    ("E09", "a dotted word with no meaning", 'A <span class="term">slice</span>', 'A <span class="term">slice</span> and a <span class="term">gate</span>'),
    ("E10", "a number with no source", 'data-src="path/to/file.md">1,234', '>1,234'),
    ("E11", "a quote with no source line", '<p class="excerpt-src">path/to/file.md, line 30</p>', ""),
    ("E12", "a sentence of 30 words", "<p>Start from one real case.",
     "<p>This sentence goes on and on with one word after another and another and another until it has far more than "
     "twenty five words in it, which is too long. Start from one real case."),
    ("E12", "a banned word", "<p>Start from one real case.", "<p>We leverage one real case."),
    ("E13", "a script in the lesson", "<section id=\"words\"", "<script>setInterval(()=>{}, 9)</script>\n<section id=\"words\""),
    ("E14", "a script from an outside host", "<section id=\"words\"", '<img src="https://example.com/x.png" alt="">\n<section id="words"'),
    ("E15", "a linked highlight with only one part", "<p>Start from one real case.", '<p><span data-ref="lonely">Start</span> from one real case.'),
    ("E16", "a moving token with no path", "style=\"offset-path: path('M200 70 H400')\"", ""),
    ("E17", "a formula that uses an unknown name", 'data-formula="ceil(rows / 3)"', 'data-formula="ceil(rows / cap)"'),
]


def run(text):
    with tempfile.NamedTemporaryFile("w", suffix=".html", delete=False) as f:
        f.write(text)
    r = subprocess.run([sys.executable, str(HERE / "check.py"), f.name], capture_output=True, text=True)
    Path(f.name).unlink()
    fired = {line.split()[0] for line in r.stdout.splitlines() if line.split()[1] == "block" and line.split()[2] != "0"}
    return r.returncode, fired, r.stdout


def main():
    failed = 0
    code, fired, out = run(GOOD)
    if code != 0:
        print("FAIL the starter lesson does not pass clean:\n" + out)
        failed += 1
    else:
        print("PASS the starter lesson passes clean")
    for cid, what, find, put in FAULTS:
        if find not in GOOD:
            print(f"FAIL {cid} {what}: the text to change is not in the starter lesson")
            failed += 1
            continue
        code, fired, out = run(GOOD.replace(find, put, 1))
        if cid in fired and code == 1:
            extra = sorted(fired - {cid})
            print(f"PASS {cid} {what}" + (f" (also {extra})" if extra else ""))
        else:
            print(f"FAIL {cid} {what}: fired {sorted(fired)}")
            failed += 1
    print(f"{len(FAULTS)} planted faults, {failed} not caught")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
