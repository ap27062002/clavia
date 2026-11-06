#!/usr/bin/env python3
"""Every `decision:` id a book rule cites must resolve to a page in <book>/decisions/.

Two plans were built on
`dec.2026-10-20.board-home-is-the-boards-root` and
`dec.2026-10-20.system-labels-all-locked`, cited in their constraints and their task
bodies -- and neither page existed anywhere in the book. `check.py` exits 0 regardless, because
it never follows a decision citation to a file. This does.

Also checks the other half of readiness item 7: a decision page that settles a ONE-WAY door
must record **an act of authority by a person**. Two shapes do:

  decided_by: Yash Goyal                                            -- a person, named
  decided_by: project owner (delegated in chat 2026-10-18: apply...) -- a role, with the
                                                                       delegation and its date

Here the second shape is reported, not failed: this script only asks that a decision records
some act of authority. check.py K84 is stricter: a delegated pick may not settle a one-way door,
and K84 blocks it (a book that already has some lists K84 in known-faults.json). What fails is a role with NO recorded delegation -- "the product team, relayed in
chat" names nobody and records no authority, which is the failure item 7 exists to catch. An
agent wrote exactly that twice on 2026-10-20 and both pages were cited by two plans.

    check_decisions.py <book dir>        # e.g. check_decisions.py <book>
    check_decisions.py --self-test
"""
import re
import sys
import pathlib

CITES = re.compile(r"^decision:\s*(dec\.[A-Za-z0-9.\-]+)", re.M)
DECIDED_BY = re.compile(r"^decided_by:\s*(.+)$", re.M)
DOOR = re.compile(r"^door:\s*(\S+)", re.M)
# a decider that names nobody. "project owner", "the product team" and the like are roles.
# Matched against the START of decided_by: a role at the front names nobody, however much
# detail follows it -- "the product team, relayed in chat on 2026-10-20" is still a role.
NO_PERSON = re.compile(
    r"^(?:the\s+)?(?:product\s+team|product\s+owner|project\s+owner|owner|engine\s+owner|"
    r"engineering\s+lead|pm|agent|an?\s+agent)\b", re.I)
# a role is enough when the page records WHO delegated and WHEN: "delegated in chat 2026-10-18",
# "by delegation in chat 2026-10-18". "relayed in chat" is not a delegation -- nobody decided.
DELEGATED = re.compile(r"\bdelegat(?:ed|ion)\b[^\n]*?\b\d{4}-\d{2}-\d{2}", re.I)


def check(book, report=None):
    """problems are blocking. `report` collects the non-blocking delegation count."""
    book = pathlib.Path(book)
    problems = []
    if not book.is_dir():
        return [f"{book} is not a directory"]

    delegated = []
    have = {p.stem for p in (book / "decisions").glob("dec.*.md")}
    cited = {}
    for page in book.glob("part-*/**/*.md"):
        for m in CITES.finditer(page.read_text()):
            cited.setdefault(m.group(1), []).append(page.relative_to(book))

    for dec, pages in sorted(cited.items()):
        if dec not in have:
            where = ", ".join(str(p) for p in pages[:3])
            problems.append(f"`{dec}` is cited by {len(pages)} rule(s) ({where}) and resolves "
                            f"to no page in decisions/ -- write the page or fix the citation")

    for page in sorted((book / "decisions").glob("dec.*.md")):
        text = page.read_text()
        door, by = DOOR.search(text), DECIDED_BY.search(text)
        if not door or door.group(1) != "one-way":
            continue
        who = (by.group(1).strip() if by else "").strip("`\"' ")
        if not who:
            problems.append(f"{page.name} settles a one-way door and names no decided_by")
        elif NO_PERSON.match(who) and not DELEGATED.search(who):
            problems.append(f"{page.name} settles a one-way door and decided_by records no act of "
                            f"authority: it names a role ({who[:44]}) with no delegation and no "
                            f"date -- name the person, or record who delegated it and when")
        elif NO_PERSON.match(who):
            delegated.append(page.name)
    if report is not None:
        report.extend(delegated)
    return problems


def self_test():
    import tempfile
    cases = []

    def book(pages, decisions):
        d = pathlib.Path(tempfile.mkdtemp())
        (d / "part-9-x" / "thing").mkdir(parents=True)
        (d / "decisions").mkdir()
        for name, body in pages.items():
            (d / "part-9-x" / "thing" / name).write_text(body)
        for name, body in decisions.items():
            (d / "decisions" / name).write_text(body)
        return d

    ONE_WAY = "door: one-way\ndecided_by: {}\n"
    cases.append(("positive: a cited decision that does not exist",
                  book({"a.md": "decision: dec.2026-01-01.missing\n"}, {}), True))
    cases.append(("negative: a cited decision that exists",
                  book({"a.md": "decision: dec.2026-01-01.there\n"},
                       {"dec.2026-01-01.there.md": "door: two-way\n"}), False))
    cases.append(("positive: a one-way door decided by a role with no delegation",
                  book({"a.md": "decision: dec.2026-01-01.there\n"},
                       {"dec.2026-01-01.there.md": ONE_WAY.format("the product team, relayed in chat")}), True))
    cases.append(("negative: a role WITH a recorded delegation and a date",
                  book({"a.md": "decision: dec.2026-01-01.there\n"},
                       {"dec.2026-01-01.there.md": ONE_WAY.format(
                           "project owner (delegated in chat 2026-10-18: apply the recommended option)")}), False))
    cases.append(("positive: a delegation with no date is not a delegation",
                  book({"a.md": "decision: dec.2026-01-01.there\n"},
                       {"dec.2026-01-01.there.md": ONE_WAY.format("project owner (delegated in chat)")}), True))
    cases.append(("negative: a one-way door decided by a person",
                  book({"a.md": "decision: dec.2026-01-01.there\n"},
                       {"dec.2026-01-01.there.md": ONE_WAY.format("Yash Goyal")}), False))
    cases.append(("negative: a two-way door decided by a role is fine",
                  book({"a.md": "decision: dec.2026-01-01.there\n"},
                       {"dec.2026-01-01.there.md": "door: two-way\ndecided_by: product owner\n"}), False))
    cases.append(("positive: a one-way door with no decided_by at all",
                  book({"a.md": "decision: dec.2026-01-01.there\n"},
                       {"dec.2026-01-01.there.md": "door: one-way\n"}), True))

    bad = 0
    for name, d, must_fail in cases:
        got = bool(check(d))
        if got != must_fail:
            bad += 1
            print(f"SELF-TEST FAIL: {name} -- expected {'fail' if must_fail else 'pass'}, got {check(d)}")
        else:
            print(f"ok: {name}")
    print("self-test clean" if not bad else f"{bad} self-test failure(s)")
    return 1 if bad else 0


if __name__ == "__main__":
    if "--self-test" in sys.argv:
        sys.exit(self_test())
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(2)
    delegated = []
    probs = check(sys.argv[1], delegated)
    for p in probs:
        print("FAIL:", p)
    if delegated:
        print(f"report {len(delegated)}: one-way doors decided by a delegated role rather than a "
              f"named person -- check.py K84 blocks these")
    print("OK" if not probs else f"{len(probs)} problem(s)")
    sys.exit(1 if probs else 0)
