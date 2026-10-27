#!/usr/bin/env python3
"""Proves skill_version.py stamps files and sees a skill change in the middle of a slice.

    python3 scripts/test_skill_version.py
"""
import os
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, HERE)
import skill_version as sv  # noqa: E402


def main():
    bad = []
    with tempfile.TemporaryDirectory() as tmp:
        a = os.path.join(tmp, "today.md")
        b = os.path.join(tmp, "release.md")
        c = os.path.join(tmp, "notes.md")
        with open(a, "w") as fh:
            fh.write("---\nslice: slice.x\n---\n\n# Today\n")
        with open(b, "w") as fh:
            fh.write("# Release\n")
        with open(c, "w") as fh:
            fh.write("no front matter\n")
        v = sv.now()
        if not v.startswith("git:") or " files:" not in v:
            bad.append(f"now() shape: {v}")
        sv.stamp(a, v)
        sv.stamp(a, v)  # twice: still one line
        if open(a).read().count("skill_version:") != 1 or "slice: slice.x" not in open(a).read():
            bad.append("stamp twice must keep one line and the other keys")
        # planted fault: S7 ran on newer skills than S1 (the second end-to-end run)
        sv.stamp(b, "git:aaaa111 files:deadbeef")
        rows = sv.show_rows(tmp)
        if dict(rows).get("notes.md") is not None:
            bad.append("an unstamped file must read as None")
        if len(sv.changed(rows)) != 2:
            bad.append("planted fault 'skills changed mid-slice' not seen")
        r = subprocess.run([sys.executable, os.path.join(HERE, "skill_version.py"), "show", tmp],
                           capture_output=True, text=True)
        if r.returncode != 0 or "the skills changed during this slice" not in r.stdout:
            bad.append(f"show must report the change and exit 0:\n{r.stdout}{r.stderr}")
        sv.stamp(b, v)
        if len(sv.changed(sv.show_rows(tmp))) != 1:
            bad.append("one version must read as one")
    for b_ in bad:
        print("FAIL", b_)
    print("ok" if not bad else f"{len(bad)} failed")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
