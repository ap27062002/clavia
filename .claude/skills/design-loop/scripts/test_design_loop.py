#!/usr/bin/env python3
"""Fixture tests for design-loop's scripts, with planted faults each must catch.

    python3 test_design_loop.py

Exit 0 only when every real behaviour holds AND every planted fault is caught.
Uses a tiny, app-agnostic fixture book (a task board) under
fixtures/book/, so the test never depends on a real app.
"""
import os
import sys
import tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, HERE)
import check_build  # noqa: E402
import common  # noqa: E402
import review  # noqa: E402
import spec  # noqa: E402
import touched  # noqa: E402

FIXTURE_BOOK = os.path.join(os.path.dirname(HERE), "fixtures", "book")
FIXTURE_APP = os.path.join(os.path.dirname(HERE), "fixtures", "app", "src")

FAILS = []


def check(name, cond):
    if cond:
        print(f"ok   {name}")
    else:
        print(f"FAIL {name}")
        FAILS.append(name)


def write(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        f.write(text)


# design.md is the one file `start` (section 1) and `spec` (sections 2-3) write
# together — the only slice file this skill commits (the book rules: a slice folder
# is scratch space; only evidence.md and design.md survive).
GOOD_DESIGN_MD = """---
slice: slice.task-archive-guard
action: task.archive
---

# Design for task.archive

## 1. States

| state | reachable (why) | cites | precedent |
|---|---|---|---|
| normal | a member archives an active task | task.archive.r.main | TaskBoard renders the board |
| empty | n/a: the board is never empty on this screen, it shows one task's row | n/a: one task's own row, always present | n/a |
| error | archiving twice is refused with a reason | task.archive.r.already-archived | ErrorBanner |
| deleted-item | the task still has a reminder waiting, so the archive is blocked | task.archive~task.l.reminder | ErrorBanner |

## 2. Spec

| state | pattern or NEW | figma |
|---|---|---|
| normal | existing board row, no change | no figma — working from the app's existing screen |
| empty | NEW: no empty state exists for a single task row | no figma — working from the app's existing screen |
| error | ErrorBanner (fixtures/app/src/components/TaskBoard.tsx) | no figma — working from the app's existing screen |
| deleted-item | ErrorBanner (fixtures/app/src/components/TaskBoard.tsx), reused for the blocked-by-reminder case | no figma — working from the app's existing screen |

## 3. Figma / pattern reference

The Figma MCP was unreachable this run; every row above works from the app's own
ErrorBanner and board-row components instead of a frame.
"""


def main():
    # ---- touched.py: finds the real action page, lists its rules and ripple ----
    with tempfile.TemporaryDirectory() as tmp:
        data = touched.build(FIXTURE_BOOK, "task.archive")
        check("touched.py finds task.archive's own page", data["page"].endswith("archive.md"))
        check("touched.py lists both of task.archive's rules",
              {r["id"] for r in data["rules"]} == {"task.archive.r.main", "task.archive.r.already-archived"})
        check("touched.py lists the ripple row that blocks on a waiting reminder",
              any(r["id"] == "task.archive~task.l.reminder" and r["answer"] == "block" for r in data["ripple"]))
        check("task.archive has a screen start, so it is not a skip",
              data["skip"] is False)
        check("touched.py also pulls in a rule from the thing's own 00-about.md",
              any(r["id"] == "task.r.who-may" for r in data["thing_rules"]))

        # planted fault: an action with no screen.* start must be flagged to skip
        auto_close = touched.build(FIXTURE_BOOK, "task.auto-close")
        check("task.auto-close (timer-only, no screen control) is flagged to skip",
              auto_close["skip"] is True and "screen control" in auto_close["skip_reason"])

    # ---- review.py: the 4-state gate, read from design.md's '## 1. States' ------
    with tempfile.TemporaryDirectory() as tmp:
        write(os.path.join(tmp, "design.md"), GOOD_DESIGN_MD)
        data = touched.build(FIXTURE_BOOK, "task.archive")
        data["slice"] = "slice.task-archive-guard"
        common.dump_json(os.path.join(tmp, "touched.json"), data)

        problems = review.check(tmp, data)
        check("a complete design.md, citing real rule and ripple ids, passes clean", problems == [])

        # planted fault 1: drop the required "error" state row entirely
        missing_error = GOOD_DESIGN_MD.replace(
            "| error | archiving twice is refused with a reason | task.archive.r.already-archived | ErrorBanner |\n",
            "",
        )
        write(os.path.join(tmp, "design.md"), missing_error)
        problems = review.check(tmp, data)
        check("missing the 'error' state row is caught",
              any("missing the required state 'error'" in p for p in problems))

        # planted fault 2: a state cites a rule id that does not exist on this action
        bad_cite = GOOD_DESIGN_MD.replace(
            "task.archive.r.already-archived", "task.archive.r.made-up-rule-nobody-wrote"
        )
        write(os.path.join(tmp, "design.md"), bad_cite)
        problems = review.check(tmp, data)
        check("a cite to a rule the book never wrote for this action is caught",
              any("made-up-rule-nobody-wrote" in p for p in problems))

        # planted fault 3: wrong action in front matter
        write(os.path.join(tmp, "design.md"), GOOD_DESIGN_MD.replace(
            "action: task.archive", "action: task.auto-close"
        ))
        problems = review.check(tmp, data)
        check("design.md written for the wrong action is caught",
              any("touched.json says" in p for p in problems))

        # a cite to a rule the thing's own 00-about.md holds (not the action page) must
        # also count as real: the central rule for a ticket often lives there
        cites_thing_rule = GOOD_DESIGN_MD.replace(
            "task.archive.r.main | TaskBoard renders the board",
            "task.r.who-may | TaskBoard renders the board",
        )
        write(os.path.join(tmp, "design.md"), cites_thing_rule)
        problems = review.check(tmp, data)
        check("a cite to a rule on the thing's own 00-about.md page is accepted, not just the action's own rules",
              problems == [])

    # ---- spec.py: precedent search + the completeness check --------------------
    hits = spec.grep_precedent(FIXTURE_APP, spec.PATTERN_WORDS["empty"])
    check("spec.py finds the fixture app's own EmptyState as a precedent", any("EmptyState" in h for h in hits))
    hits = spec.grep_precedent(FIXTURE_APP, spec.PATTERN_WORDS["error"])
    check("spec.py finds the fixture app's own ErrorBanner as a precedent", any("ErrorBanner" in h for h in hits))

    with tempfile.TemporaryDirectory() as tmp:
        write(os.path.join(tmp, "design.md"), GOOD_DESIGN_MD)
        problems = spec.check_spec(tmp)
        check("a design.md whose Spec section answers every state, with a pattern/NEW and a figma cell, passes clean",
              problems == [])

        # planted fault 4: a spec row left blank in the figma column
        blank_figma = GOOD_DESIGN_MD.replace(
            "| error | ErrorBanner (fixtures/app/src/components/TaskBoard.tsx) | no figma — working from the app's existing screen |",
            "| error | ErrorBanner (fixtures/app/src/components/TaskBoard.tsx) |  |",
        )
        write(os.path.join(tmp, "design.md"), blank_figma)
        problems = spec.check_spec(tmp)
        check("a blank figma cell (no frame, and no reason given) is caught",
              any("blank figma column" in p for p in problems))

        # planted fault 5: "NEW" with no reason at all
        bare_new = GOOD_DESIGN_MD.replace(
            "| empty | NEW: no empty state exists for a single task row | no figma — working from the app's existing screen |",
            "| empty | NEW | no figma — working from the app's existing screen |",
        )
        write(os.path.join(tmp, "design.md"), bare_new)
        problems = spec.check_spec(tmp)
        check("a bare 'NEW' with no reason is caught", any("NEW with no reason" in p for p in problems))

        # planted fault 6: a state the States section lists with no row in Spec at all
        no_deleted_item_spec = GOOD_DESIGN_MD.replace(
            "| deleted-item | ErrorBanner (fixtures/app/src/components/TaskBoard.tsx), reused for the blocked-by-reminder case | no figma — working from the app's existing screen |\n",
            "",
        )
        write(os.path.join(tmp, "design.md"), no_deleted_item_spec)
        problems = spec.check_spec(tmp)
        check("a state the States section lists but the Spec section never answers is caught",
              any("no row for state 'deleted-item'" in p for p in problems))

        # planted fault 6b: `spec` run before `start` has written any States section
        write(os.path.join(tmp, "design.md"), "---\nslice: slice.task-archive-guard\naction: task.archive\n---\n\n# Design\n")
        problems = spec.check_spec(tmp)
        check("running spec's check before design.md has a Spec section is caught, not a false clean",
              any("no '## 2. Spec' section" in p for p in problems))

    # ---- check_build.py: the diff table gate ------------------------------------
    with tempfile.TemporaryDirectory() as tmp:
        write(os.path.join(tmp, "build-match.md"),
              "| state | property | spec | build | fix site |\n|---|---|---|---|---|\n")
        check("an empty diff table (header only) passes", check_build.check(tmp) == [])

        write(os.path.join(tmp, "build-match.md"),
              "| state | property | spec | build | fix site |\n|---|---|---|---|---|\n"
              "| error | color | #b42318 | #b42318 | accepted — token already matches |\n")
        check("a row explicitly accepted with a real reason passes", check_build.check(tmp) == [])

        # planted fault 7: an open diff row with no accepted reason
        write(os.path.join(tmp, "build-match.md"),
              "| state | property | spec | build | fix site |\n|---|---|---|---|---|\n"
              "| error | color | #b42318 | #ff0000 | fix the cascade in ErrorBanner.tsx |\n")
        problems = check_build.check(tmp)
        check("an unexplained open diff row is caught, not silently passed", len(problems) == 1)

        # planted fault 8: "accepted" with no real reason after the dash
        write(os.path.join(tmp, "build-match.md"),
              "| state | property | spec | build | fix site |\n|---|---|---|---|---|\n"
              "| error | color | #b42318 | #ff0000 | accepted — |\n")
        problems = check_build.check(tmp)
        check("'accepted' with nothing after the dash is caught, not a free pass",
              any("no real reason" in p for p in problems))

    print()
    if FAILS:
        print(f"{len(FAILS)} FAILED: {FAILS}")
        sys.exit(1)
    print("all checks passed")


if __name__ == "__main__":
    main()
