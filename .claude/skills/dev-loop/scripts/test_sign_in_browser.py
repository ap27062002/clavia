#!/usr/bin/env python3
"""Planted faults for sign_in_browser.py. Run: python3 test_sign_in_browser.py

The test cookie below is a made-up string, never a real session."""
import contextlib
import io
import os
os.environ["PRODUCT_BOOK_SETTINGS"] = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "fixtures", "taskboard.product-book.json")
import sys
import tempfile
import threading
import urllib.error
import urllib.request

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import run_tests  # noqa: E402
import sign_in_browser  # noqa: E402

FAKE = "not-a-real-cookie-123"


def checkout(local):
    root = tempfile.mkdtemp()
    os.makedirs(os.path.join(root, "app", "public"))
    open(os.path.join(root, "app", ".env"), "w").write("APP_AUTH_TOKEN=t\n")
    open(os.path.join(root, "app", ".env.local"), "w").write(local)
    run_tests.sign_in_roots = lambda: [root]
    return root


def start(argv):
    """Run main() in a thread; return (exit code holder, printed text, the port it listens on)."""
    out, box, ready = io.StringIO(), {}, threading.Event()
    def go():
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
            box["code"] = sign_in_browser.main(argv, ready=lambda port: (box.update(port=port), ready.set()))
        ready.set()
    t = threading.Thread(target=go, daemon=True)
    t.start()
    ready.wait(5)
    return t, box, out


class NoFollow(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k):
        return None


root = checkout(f"TEST_SESSION_HOST=taskboard.uat.example.com\nTEST_SESSION_COOKIE={FAKE}\n")
t, box, out = start(["--to", "http://localhost:5173/projects", "--port", "0"])
assert "port" in box, out.getvalue()
try:
    urllib.request.build_opener(NoFollow).open(f"http://127.0.0.1:{box['port']}/", timeout=5)
    raise AssertionError("expected a redirect")
except urllib.error.HTTPError as e:
    assert e.code == 302, e.code
    assert e.headers["Location"] == "http://localhost:5173/projects", e.headers["Location"]
    assert e.headers["Set-Cookie"].startswith(f"_at={FAKE};"), e.headers["Set-Cookie"]
t.join(5)
assert box.get("code") == 0, (box, out.getvalue())
print("ok    one visit sets the _at cookie and sends the browser to the start address")

assert FAKE not in out.getvalue(), out.getvalue()
print("ok    planted: the cookie is never printed")

on_disk = [os.path.join(d, f) for d, _, fs in os.walk(root) for f in fs
           if FAKE in open(os.path.join(d, f), encoding="utf-8", errors="ignore").read()]
assert on_disk == [os.path.join(root, "app", ".env.local")], on_disk
print("ok    planted: no file in the checkout holds the cookie except the gitignored .env.local it came from")

t, box, out = start(["--to", "https://taskboard.example.com/projects", "--port", "0"])
t.join(5)
assert box.get("code") == 2 and "localhost" in out.getvalue(), (box, out.getvalue())
print("ok    planted: a start address that is not this machine is refused")

checkout("TEST_SESSION_HOST=taskboard.example.com\nTEST_SESSION_COOKIE=x\n")
t, box, out = start(["--to", "http://localhost:5173/", "--port", "0"])
t.join(5)
assert box.get("code") == 2 and "test tenant" in out.getvalue(), (box, out.getvalue())
print("ok    planted: a session for a host that is not a test tenant is refused")

print("all sign_in_browser tests passed")
