#!/usr/bin/env python3
"""run_script gives the same result as subprocess.run for every kind of call the tests make.

    python3 test_run_script.py
"""
import os
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, HERE)
from run_script import run_script  # noqa: E402

FAILS = []


def check(name, cond):
    print(("ok   " if cond else "FAIL ") + name)
    if not cond:
        FAILS.append(name)


def same(name, args, **kw):
    a, b = subprocess.run(args, **kw), run_script(args, **kw)
    check(name, (a.returncode, a.stdout, a.stderr) == (b.returncode, b.stdout, b.stderr))
    if (a.returncode, a.stdout, a.stderr) != (b.returncode, b.stdout, b.stderr):
        print("  subprocess:", a.returncode, repr(a.stdout), repr(a.stderr))
        print("  run_script:", b.returncode, repr(b.stdout), repr(b.stderr))
    return b


def main():
    keep = tempfile.TemporaryDirectory(prefix="run-script-test-")
    td = keep.name
    os.makedirs(os.path.join(td, "tool"))
    with open(os.path.join(td, "tool", "common.py"), "w") as fh:
        fh.write("WHO = 'tool'\n")
    # a module of the same name in another folder, already imported by the test
    os.makedirs(os.path.join(td, "other"))
    with open(os.path.join(td, "other", "common.py"), "w") as fh:
        fh.write("WHO = 'other'\n")
    sys.path.insert(0, os.path.join(td, "other"))
    import common  # noqa: F401
    script = os.path.join(td, "tool", "say.py")
    with open(script, "w") as fh:
        fh.write(
            "import os, sys, atexit\n"
            "import common\n"
            "atexit.register(lambda: print('bye'))\n"
            "what = sys.argv[1] if len(sys.argv) > 1 else ''\n"
            "print('module', common.WHO, 'name', __name__, 'cwd', os.path.basename(os.getcwd()))\n"
            "print('env', os.environ.get('RS_TEST', '-'))\n"
            "print('to err', file=sys.stderr)\n"
            "if what == 'read': print('read', sys.stdin.read().strip())\n"
            "if what == 'exit3': sys.exit(3)\n"
            "if what == 'exitmsg': sys.exit('a message')\n"
            "if what == 'raise': raise ValueError('boom')\n"
            "if what == 'hang': import time; time.sleep(30)\n"
            "if what == 'utf': print('caf\\u00e9 \\u2713')\n"
        )
    py = sys.executable
    same("plain run, text", [py, script], capture_output=True, text=True)
    same("plain run, bytes", [py, script], capture_output=True)
    same("exit code 3", [py, script, "exit3"], capture_output=True, text=True)
    same("sys.exit with a message", [py, script, "exitmsg"], capture_output=True, text=True)
    same("utf-8 output", [py, script, "utf"], capture_output=True, text=True)
    same("input on stdin", [py, script, "read"], input="hello\n", capture_output=True, text=True)
    same("cwd and a relative script", [py, "say.py"], cwd=os.path.join(td, "tool"), capture_output=True, text=True)
    same("env", [py, script], env=dict(os.environ, RS_TEST="yes"), capture_output=True, text=True)
    same("stderr into stdout", [py, script], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    same("stdout to devnull", [py, script], stdout=subprocess.DEVNULL, stderr=subprocess.PIPE, text=True)
    r = run_script([py, script, "raise"], capture_output=True, text=True)
    check("an uncaught error exits 1 with its traceback",
          r.returncode == 1 and "ValueError: boom" in r.stderr and "Traceback" in r.stderr)
    try:
        run_script([py, script, "exit3"], capture_output=True, check=True)
        check("check=True raises on a failed run", False)
    except subprocess.CalledProcessError as e:
        check("check=True raises on a failed run", e.returncode == 3)
    try:
        run_script([py, script, "hang"], capture_output=True, text=True, timeout=0.5)
        check("a timeout stops the child and raises TimeoutExpired", False)
    except subprocess.TimeoutExpired as e:
        check("a timeout stops the child and raises TimeoutExpired", e.timeout == 0.5)
    check("the child never ran the test's own exit work", os.path.isdir(td))
    r = run_script([py, "-c", "print(1)"], capture_output=True, text=True)
    check("a -c call goes to subprocess.run", r.stdout == "1\n")
    keep.cleanup()
    print("FAILED: %d" % len(FAILS) if FAILS else "ALL PASS")
    return 1 if FAILS else 0


if __name__ == "__main__":
    sys.exit(main())
