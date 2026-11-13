#!/usr/bin/env python3
"""Run every test_*.py under skills/ and scripts/, many at once.

    python3 scripts/run_tests.py            # one test file per CPU at a time
    python3 scripts/run_tests.py --jobs 4   # at most 4 at a time
    python3 scripts/run_tests.py --changed  # only the tests that cover what this branch changed

`--changed` compares the branch, its uncommitted edits and new files with origin/main. For each
changed file it picks:
- every test in the same skill folder (skills/<skill>/), or in scripts/ for a file in scripts/;
- every other test that names the file: its file name, an `import` of it, or a folder it sits in
  (such as "sample-book"), and for a file in a skill, also that skill's folder name (most skills
  have a check.py, so the file name alone says little);
- for a file outside skills/ and scripts/ (README.md, SETTINGS.md, templates/...), every test that
  names its file name.
Agents use `--changed` while they work. CI runs every test before a PR merges.

Each test file runs in its own python3, from the repo root, the same as `python3 <file>`.
It prints one line per failing file with that file's output, the 5 slowest files, and a count.
It exits 1 when any file fails.

On macOS, /usr/bin/git is a small program that looks for the real git and then starts it. That
costs about 0.4 s a call on a busy laptop, and some test files call git hundreds of times. So when
`xcrun --find git` names the real git, the tests get it first on PATH. It is the same git.
"""
import argparse
import ast
import os
import shutil
import subprocess
import sys
import tempfile
import time
from concurrent.futures import ThreadPoolExecutor, as_completed

ROOT = os.path.dirname(os.path.dirname(os.path.realpath(__file__)))


def find_tests():
    found = []
    for folder in ("skills", "scripts"):
        for here, dirs, files in os.walk(os.path.join(ROOT, folder)):
            dirs[:] = sorted(d for d in dirs if d != "__pycache__")
            found += [os.path.join(here, f) for f in sorted(files) if f.startswith("test_") and f.endswith(".py")]
    # bigger files first, so a long one does not start last and keep everyone waiting
    return sorted(found, key=lambda p: -os.path.getsize(p))


def changed_files():
    """Files this branch changed against origin/main, with uncommitted edits and new files."""
    def git(*args):
        return subprocess.run(["git", *args], cwd=ROOT, capture_output=True, text=True).stdout.split("\n")
    base = "origin/main"
    if not any(git("rev-parse", "--verify", "-q", base)):
        sys.exit("--changed needs origin/main: run `git fetch origin` first")
    lines = git("diff", "--name-only", base + "...HEAD") + git("diff", "--name-only", "HEAD")
    lines += git("ls-files", "--others", "--exclude-standard")
    return sorted({ln.strip() for ln in lines if ln.strip()})


def imported_names(text):
    """The last part of every module a test imports: `import check`, `from md import x` -> check, md."""
    try:
        tree = ast.parse(text)
    except SyntaxError:
        return set()
    names = set()
    for node in ast.walk(tree):
        if isinstance(node, ast.Import):
            names |= {a.name.split(".")[-1] for a in node.names}
        elif isinstance(node, ast.ImportFrom) and node.module:
            names.add(node.module.split(".")[-1])
    return names


def tests_for(changed, tests):
    """The tests that cover the changed files. See the top of this file for the rule."""
    picked = set()
    texts = {}
    for t in tests:
        with open(t, encoding="utf-8", errors="replace") as fh:
            text = fh.read()
        texts[t] = (text, imported_names(text))
    for rel in changed:
        parts = rel.split("/")
        name = parts[-1]
        stem = name[:-3] if name.endswith(".py") else None
        # a folder inside a skill, such as "sample-book", named in quotes the way os.path.join names it
        folders = [f for f in parts[2:-1] if f not in ("scripts", "fixtures")] if parts[0] == "skills" else []
        if parts[0] == "skills" and len(parts) > 2:
            home, need = os.path.join(ROOT, "skills", parts[1]) + os.sep, parts[1]
        elif parts[0] == "scripts" and len(parts) > 1:
            home, need = os.path.join(ROOT, "scripts") + os.sep, None
        else:
            home, need = None, None
        for t, (text, imports) in texts.items():
            if home and t.startswith(home):
                picked.add(t)
                continue
            names_it = (name in text or (stem is not None and stem in imports)
                        or any(f'"{folder}"' in text for folder in folders))
            if names_it and (need is None or need in text):
                picked.add(t)
    return [t for t in tests if t in picked]


def real_git_on_path(env, scratch):
    """Put the real git first on PATH when /usr/bin/git is only the macOS shim."""
    if shutil.which("git", path=env.get("PATH")) != "/usr/bin/git" or not shutil.which("xcrun"):
        return env
    found = subprocess.run(["xcrun", "--find", "git"], capture_output=True, text=True)
    real = found.stdout.strip()
    if found.returncode != 0 or not os.path.isfile(real):
        return env
    os.symlink(real, os.path.join(scratch, "git"))
    return dict(env, PATH=scratch + os.pathsep + env.get("PATH", ""))


def run_one(path, env):
    start = time.monotonic()
    p = subprocess.run([sys.executable, path], cwd=ROOT, env=env, stdout=subprocess.PIPE,
                       stderr=subprocess.STDOUT, text=True, errors="replace")
    return path, p.returncode, p.stdout, time.monotonic() - start


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--jobs", type=int, default=os.cpu_count() or 1, help="test files run at once (default: CPU count)")
    ap.add_argument("--changed", action="store_true", help="run only the tests that cover what this branch changed")
    args = ap.parse_args()
    tests = find_tests()
    if args.changed:
        every = len(tests)
        changed = changed_files()
        tests = tests_for(changed, tests)
        print(f"--changed: {len(changed)} changed files, {len(tests)} of {every} test files cover them")
        if not tests:
            return 0
    start = time.monotonic()
    failed, times = [], []
    with tempfile.TemporaryDirectory(prefix="run-tests-git-") as scratch:
        env = real_git_on_path(dict(os.environ), scratch)
        with ThreadPoolExecutor(max_workers=max(1, args.jobs)) as pool:
            for job in as_completed([pool.submit(run_one, t, env) for t in tests]):
                path, code, out, took = job.result()
                rel = os.path.relpath(path, ROOT)
                times.append((took, rel))
                if code != 0:
                    failed.append(rel)
                    print(f"FAIL {rel} (exit {code}, {took:.1f} s)\n{out.rstrip()}\n", flush=True)
    print("slowest:")
    for took, rel in sorted(times, reverse=True)[:5]:
        print(f"  {took:6.1f} s  {rel}")
    total = time.monotonic() - start
    print(f"{len(tests) - len(failed)} passed, {len(failed)} failed, {len(tests)} files, {total:.1f} s")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
