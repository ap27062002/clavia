#!/usr/bin/env python3
"""Sign the test browser in to the local dev server, without writing the session cookie anywhere.

    python3 <plugin>/skills/dev-loop/scripts/sign_in_browser.py --to http://localhost:5173/<start address>

Reads TEST_SESSION_COOKIE from `<frontend>/.env.local` (the same gitignored file and the same
checks as `run_tests.py --check-sign-in`) into this process only. Then it answers one visit to
http://localhost:8765/ with the `_at` cookie and a redirect to `--to`, and exits. A browser keeps
a localhost cookie across ports, so the dev server sees it on every later call.

The cookie never lands in a file, a tool call, a command line or the printed output. Writing it
into a page inside the checkout (for example `<frontend>/public/<page>.html` that sets
document.cookie) is refused by the agent's own checks as writing a secret to disk, and that
refusal is correct. Do not retry it; run this instead.

Exit 0 after the one visit. Exit 2 when the sign-in files are missing or not for a test tenant,
or when `--to` is not on this machine.
"""
import argparse
import http.server
import os
import sys
import urllib.parse

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import run_tests  # noqa: E402

LOCAL_HOSTS = ("localhost", "127.0.0.1")


def main(argv=None, ready=None):
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--to", required=True, help="the dev server address to open after sign-in")
    ap.add_argument("--port", type=int, default=8765)
    a = ap.parse_args(argv)
    if urllib.parse.urlparse(a.to).hostname not in LOCAL_HOSTS:
        print(f"sign_in_browser: --to must be a localhost address, got {a.to}", file=sys.stderr)
        return 2
    problems = run_tests.sign_in_problems()
    if problems:
        for p in problems:
            print(f"sign_in_browser: no sign-in: {p}", file=sys.stderr)
        return 2
    folder = run_tests._S.folder_names("frontend")[0]
    cookie = run_tests.read_env(*[os.path.join(r, folder, ".env.local") for r in run_tests.sign_in_roots()])["TEST_SESSION_COOKIE"]

    class SignIn(http.server.BaseHTTPRequestHandler):
        def do_GET(self):
            self.send_response(302)
            self.send_header("Set-Cookie", f"_at={cookie}; Path=/; SameSite=Lax")
            self.send_header("Location", a.to)
            self.end_headers()

        def log_message(self, *args):
            pass  # the request line is harmless, but keep the output to our own two lines

    server = http.server.HTTPServer(("127.0.0.1", a.port), SignIn)
    port = server.server_address[1]
    print(f"sign_in_browser: open http://localhost:{port}/ in the test browser; it signs in and goes to {a.to}")
    if ready:
        ready(port)
    server.handle_request()
    server.server_close()
    print("sign_in_browser: signed in")
    return 0


if __name__ == "__main__":
    sys.exit(main())
