"""Run a Python script the way `subprocess.run([sys.executable, script, ...])` does, but in a fork.

Starting a new program is slow on some laptops: a security tool checks each one, so a single
`python3` start can take 0.3 s or more. A fork of the test's own Python costs about 1 ms. A test
that runs a script 300 times saves minutes.

    from run_script import run_script
    r = run_script([sys.executable, "check.py", "--book", book], capture_output=True, text=True)

It returns a `subprocess.CompletedProcess` with the same stdout, stderr and exit code. The child is
its own process, so nothing it does reaches the test. Before the script runs, the child forgets
every module the test imported from outside the standard library, sets `sys.path[0]` to the
script's folder, and runs the script as `__main__`, the same as `python3 script.py`.

Any call it cannot copy exactly (a `-c` or `-m` call, a stdin or stdout that is a file,
no fork on this system) goes to `subprocess.run` unchanged.
"""
import atexit
import importlib
import io
import locale
import os
import runpy
import signal
import subprocess
import sys
import sysconfig
import tempfile
import time
import traceback

_KEEP_ROOTS = tuple({os.path.realpath(p) for p in (
    sys.prefix, sys.base_prefix, sys.exec_prefix, sysconfig.get_paths()["stdlib"])})
_SHORT_PYTHON = ("python", "python3")


def _is_python(word):
    word = str(word)
    return os.path.basename(word) in _SHORT_PYTHON or os.path.realpath(word) == os.path.realpath(sys.executable)


def _plain_call(args, kw):
    """True when this call is `python script.py ...` with only the options this file copies."""
    if not isinstance(args, (list, tuple)) or len(args) < 2 or not hasattr(os, "fork"):
        return False
    if not _is_python(args[0]) or str(args[1]).startswith("-") or not str(args[1]).endswith(".py"):
        return False
    allowed = {"timeout", "cwd", "env", "input", "capture_output", "stdout", "stderr", "text", "check",
               "universal_newlines", "encoding", "errors"}
    if set(kw) - allowed:
        return False
    if kw.get("stdout") not in (None, subprocess.PIPE, subprocess.DEVNULL):
        return False
    if kw.get("stderr") not in (None, subprocess.PIPE, subprocess.DEVNULL, subprocess.STDOUT):
        return False
    return True


def _kept(path):
    path = os.path.realpath(path)
    return "site-packages" in path or path.endswith(".zip") or path.startswith(_KEEP_ROOTS)


def _forget_test_modules():
    for name, mod in list(sys.modules.items()):
        where = getattr(mod, "__file__", None)
        if where and not _kept(where):
            del sys.modules[name]
    importlib.invalidate_caches()


def _child(script, argv, cwd, env, fds, encoding, errors):
    """Runs in the fork. Never returns."""
    code = 1
    try:
        atexit._clear()  # the test's own exit work (temp folder cleanup) must not run here
        if cwd is not None:
            os.chdir(cwd)
        if env is not None:
            os.environ.clear()
            os.environ.update(env)
        for target, fd in fds.items():
            os.dup2(fd, target)
        sys.stdin = open(0, "r", closefd=False)
        sys.stdout = open(1, "w", encoding=encoding, errors=errors, closefd=False)
        sys.stderr = open(2, "w", encoding=encoding, errors="backslashreplace", buffering=1, closefd=False)
        sys.__stdin__, sys.__stdout__, sys.__stderr__ = sys.stdin, sys.stdout, sys.stderr
        _forget_test_modules()
        extra = [p for p in os.environ.get("PYTHONPATH", "").split(os.pathsep) if p]
        sys.path[:] = [os.path.dirname(os.path.abspath(script))] + extra + [p for p in sys.path if _kept(p)]
        sys.argv = [script] + list(argv)
        try:
            runpy.run_path(script, run_name="__main__")
            code = 0
        except SystemExit as e:
            if e.code is None:
                code = 0
            elif isinstance(e.code, int):
                code = e.code
            else:
                print(e.code, file=sys.stderr)
                code = 1
        except BaseException:
            traceback.print_exc()
            code = 1
        atexit._run_exitfuncs()
    except BaseException:
        try:
            traceback.print_exc()
        except BaseException:
            pass
    finally:
        for stream in (sys.stdout, sys.stderr):
            try:
                stream.flush()
            except BaseException:
                pass
        os._exit(code & 0xFF)


def _decode(data, text, encoding, errors):
    if data is None or not text:
        return data
    return io.TextIOWrapper(io.BytesIO(data), encoding=encoding, errors=errors).read()


def _wait(pid, timeout):
    """The child's exit status, or None after killing it when it ran past timeout seconds."""
    if timeout is None:
        return os.waitpid(pid, 0)[1]
    end, pause = time.monotonic() + timeout, 0.001
    while True:
        done, status = os.waitpid(pid, os.WNOHANG)
        if done:
            return status
        if time.monotonic() >= end:
            os.kill(pid, signal.SIGKILL)
            os.waitpid(pid, 0)
            return None
        time.sleep(pause)
        pause = min(pause * 2, 0.05)


def run_script(args, **kw):
    """Same arguments and result as `subprocess.run`, for a `python script.py ...` call."""
    if not _plain_call(args, kw):
        return subprocess.run(args, **kw)
    text = bool(kw.get("text") or kw.get("universal_newlines") or kw.get("encoding") or kw.get("errors"))
    encoding = kw.get("encoding") or locale.getpreferredencoding(False)
    errors = kw.get("errors") or "strict"
    out_mode = subprocess.PIPE if kw.get("capture_output") else kw.get("stdout")
    err_mode = subprocess.PIPE if kw.get("capture_output") else kw.get("stderr")
    script = str(args[1])
    if kw.get("cwd") is not None and not os.path.isabs(script):
        script = os.path.join(str(kw["cwd"]), script)
    with tempfile.TemporaryDirectory(prefix="run-script-") as td:
        fds, files = {}, {}

        def file_for(name):
            path = os.path.join(td, name)
            files[name] = path
            return os.open(path, os.O_RDWR | os.O_CREAT | os.O_TRUNC, 0o600)

        if kw.get("input") is not None:
            data = kw["input"]
            if isinstance(data, str):
                data = data.encode(encoding, errors)
            fd = file_for("in")
            os.write(fd, data)
            os.lseek(fd, 0, os.SEEK_SET)
            fds[0] = fd
        for target, mode, name in ((1, out_mode, "out"), (2, err_mode, "err")):
            if mode == subprocess.PIPE:
                fds[target] = file_for(name)
            elif mode == subprocess.DEVNULL:
                fds[target] = os.open(os.devnull, os.O_RDWR)
            elif mode == subprocess.STDOUT:
                fds[target] = fds.get(1, 1)
        for stream in (sys.stdout, sys.stderr):
            stream.flush()
        pid = os.fork()
        if pid == 0:
            _child(script, args[2:], kw.get("cwd"), kw.get("env"), fds, encoding, errors)
        for fd in set(fds.values()):
            if fd > 2:
                os.close(fd)

        def read(name):
            if name not in files:
                return None
            with open(files[name], "rb") as fh:
                return _decode(fh.read(), text, encoding, errors)

        status = _wait(pid, kw.get("timeout"))
        if status is None:
            raise subprocess.TimeoutExpired(list(args), kw["timeout"], read("out"), read("err"))
        code = os.waitstatus_to_exitcode(status) if hasattr(os, "waitstatus_to_exitcode") else (
            -os.WTERMSIG(status) if os.WIFSIGNALED(status) else os.WEXITSTATUS(status))
        stdout, stderr = read("out"), read("err")
    result = subprocess.CompletedProcess(list(args), code, stdout, stderr)
    if kw.get("check"):
        result.check_returncode()
    return result
