#!/usr/bin/env python3
"""Run the backend test rows for some automations, without an agent.

Each automation has one test file, `tests/automations/<automation id>.json`. Each row says which book
rule it checks, the calls to make, and what each answer must hold. The file only grows: a row written
for one ticket stays, so every later change to that automation runs it again.

Two ways to run:
- draft:    the latest SAVED version, through UnifyApps Headless's own script tool (`tool-calls.mjs`, run from
            `<backend>/`). Use it in Dev Testing, before anything is deployed.
- deployed: the DEPLOYED version, through the same endpoint the app calls, signed in with
            `<frontend>/.env.local`'s TEST_SESSION_COOKIE, with each automation's own app data source
            (read from `<frontend>/src/data/`). A setup automation the app never calls runs deployed
            through UnifyApps Headless instead.

    python3 <plugin>/skills/dev-loop/scripts/run_tests.py --mode draft --automation 6abd3f3718428644f7fef5d3
    python3 <plugin>/skills/dev-loop/scripts/run_tests.py --mode draft --rule form.create.r.starter-document
    python3 <plugin>/skills/dev-loop/scripts/run_tests.py --mode deployed            (every test file)

Prints one line per row and writes every call and answer to `<out>/results.json`, so an agent reads
the table, never a raw run. Exit 0: every row passed. Exit 1: a row failed. Exit 2: nothing ran, or the
setup is wrong (a run that checked 0 rows never passes).

Row shape:
  {"id": "...", "rule": "<book rule id>", "ticket": "TB-289",
   "steps":   [{"call": "<automation id, default the file's own>", "input": {...},
                "answer_node": "<optional: the name of a step in that automation>",
                "expect": {"<dotted path>": <value> | {"contains": "..."} | {"exists": true|false}
                           | {"one_of": [...]} | {"length": n}},
                "save": {"<name>": "<dotted path>"}}],
   "cleanup": [<steps, run even when a step failed; checked exactly like a "steps" entry -- a
               cleanup step with no "expect" asserts nothing, same as before, but one that does
               name an "expect" fails the row when it is not met (a refused teardown used
               to be reported as a pass, with whatever it failed to remove left on the tenant and
               nothing naming it). End a row that creates something with a cleanup step reading
               it back and expecting it gone, so a silent leak fails the row that caused it>],
   "leaks": [<optional: free text naming a record this row creates that the harness has no way
             to remove, and why -- never silent; every run's summary lists every declared leak>]}
A row of the wrong shape is refused before anything runs (exit 2, naming the row): `leaks`, `steps`
and `cleanup` are lists; `expect`, `save`, `read` and `with` are objects; `one_of` takes a list, `length`
a number, and `exists` true or false. A string where a list belongs would otherwise run one character
at a time, and {"one_of": "active"} would pass on "act". Empty or null counts as not there.
Only what this run will run is checked: the rows `--automation`, `--rule` and `--ticket` choose, and the
shared setups those rows use. So another ticket's row never stops `--ticket TB-1`, and that row's own
ticket is refused when it runs. A note in `_setups.json` that no row names is left alone.
An operator goes in the value, never in the path: {"tasks": {"length": 3}}, not {"tasks.length": 3}.
A path ending in an operator word can be a real field, so it still runs, and its "got missing" names
the operator form.
A call's answer is what its finishing step answered. An automation no one calls (a timer, an event)
answers null, so `answer_node` names the step whose output is the answer: a row can then check what
a tick decided. Such a step reads the run through UnifyApps Headless in both modes, and a step that did
not run is an error naming the steps that did. It cannot go on a `read` step.
A step may read a stored row instead of calling an automation, for a rule about what is stored that
no automation returns: {"read": {"object": "tb_email_template", "id": "${tid}"}, "expect": {...}}.
No automation hands back that row's own id: {"read": {"object": "...", "filters": [{"field": "...",
"op": "EQUAL", "values": ["${x}"]}]}, "expect": {...}} (the object tool's own filter list; the first
matching row). The answer is that row's fields plus "id" (or {"missing": true}). It reads through
UnifyApps Headless in both modes.
{"wait": <seconds>, "why": "..."} pauses the row, for a store whose search lags its writes.
{"setup": "<name>", "with": {...}} runs a shared setup from `tests/automations/_setups.json`
(for example "approved-email-template"): its steps run in place, their saved values join the
row's, and its cleanup steps run after the row's own cleanup. Write a setup once, reuse it in
every file, so no test writer has to learn again how to make the same test data.
A setup checks the STATE it promises (read back its records and their fields). Of the call that
makes the data, it checks only that the call was accepted, never its happy-path answer: once the
records exist, a second run's creating call answers differently (a conflict per record), and a
setup that checked `status: ok` passes once and fails every run after. Check a new setup with
`--check-setup <name>`: it runs the setup twice in a row and passes only when both runs pass.
Inside any input or expected value, "${name}" is a saved value, a file or `_vars.json` value, or
"${run}", a tag unique to this run (name test records "QA ${run} ..." so they can be found and removed),
or "${row}", the row's id (rows run 4 at a time, so a shared setup names its records with it).

Steps run in order, one after another; only rows run at the same time. So a row cannot test a race
(two calls at once, one may win): its second call always starts after the first has finished, and
it passes without testing the race. A row marked "concurrent": true is refused (exit 2), never run.
Name that rule "proved by code read" instead.

A cleanup step runs even when an earlier step fails, a call times out, or the run stops. A cleanup
step that fails, or that cannot run, leaves a record on the tenant: results.json lists it in
`leaked`, with the row and the values the row saved (the record ids), so a later step can remove
it by hand. A declared leak is listed there too.

The run checks what every row needs before the first row: the solution the backend folder's records
name is open (the plugin's scripts/nebula_cli.py, the same check lead-loop's after_merge.py makes).
When a call shows that no row can run (the sign-in ran out, no test tenant is set, UnifyApps
Headless's scripts are not found), the run stops: no new row starts, each row not started is
`not run: <why>`, and the run exits 2 with that one line.

Sign-in check, before any browser step or deployed run:
    python3 <plugin>/skills/dev-loop/scripts/run_tests.py --check-sign-in
Exit 0: `<frontend>/.env` has APP_AUTH_TOKEN, and `<frontend>/.env.local` has TEST_SESSION_HOST (a test
tenant) and TEST_SESSION_COOKIE. Exit 2 names each one that is missing or wrong.
"""
import argparse
import concurrent.futures
import glob
import json
import os
import re
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "scripts"))
import nebula_cli  # noqa: E402  (the one lookup of UnifyApps Headless's scripts, and the solution check)
import settings  # noqa: E402

_S = settings.load()
ROOT = str(_S.repo_root)
BACKEND = str(_S.folder("backend"))
FRONTEND = str(_S.folder("frontend"))
VAR = re.compile(r"\$\{([\w.]+)\}")
MISSING = object()
OPERATORS = ("contains", "exists", "one_of", "length")


class StepError(Exception):
    """The call itself failed (refused, timed out, the run crashed): not a wrong answer."""


class StopRun(Exception):
    """No row can run: the sign-in ran out, no test tenant is set, or the scripts are not found."""


# ---------------------------------------------------------------- values and checks

def fill(value, names):
    """Put saved values into an input or expected value. An unknown name is an error, never ''."""
    if isinstance(value, dict):
        return {k: fill(v, names) for k, v in value.items()}
    if isinstance(value, list):
        return [fill(v, names) for v in value]
    if not isinstance(value, str):
        return value
    whole = VAR.fullmatch(value)
    if whole:
        if whole.group(1) not in names:
            raise KeyError(whole.group(1))
        return names[whole.group(1)]
    def one(m):
        if m.group(1) not in names:
            raise KeyError(m.group(1))
        return str(names[m.group(1)])
    return VAR.sub(one, value)


def get_path(data, path):
    for part in path.split("."):
        if isinstance(data, list) and part.isdigit() and int(part) < len(data):
            data = data[int(part)]
        elif isinstance(data, dict) and part in data:
            data = data[part]
        else:
            return MISSING
    return data


def operator_problem(op, arg):
    """Why this operator cannot run on this value, in plain words. None when it can. `contains` takes
    anything. A string given to `one_of` would match any part of itself; `exists` reads any string as true."""
    if op == "one_of" and not isinstance(arg, list):
        return f"`one_of` must be a list, not {json.dumps(arg)[:60]}"
    if op == "length" and (isinstance(arg, bool) or not isinstance(arg, (int, float))):
        return f"`length` must be a number, not {json.dumps(arg)[:60]}"
    if op == "exists" and isinstance(arg, str):
        return f"`exists` must be true or false, not {json.dumps(arg)[:60]}"
    return None


def operator_hint(path, want):
    """For a path that ends in an operator word and found nothing: the form the row may have meant."""
    parent, _, last = path.rpartition(".")
    if parent and last in OPERATORS:
        return f" (did you mean {json.dumps({parent: {last: want}})}?)"
    return ""


def check(answer, expect):
    """Every way the answer breaks `expect`, in plain words. Empty means it passed."""
    wrong = []
    for path, want in expect.items():
        got = get_path(answer, path)
        shown = "missing" if got is MISSING else json.dumps(got)[:120]
        if isinstance(want, dict) and len(want) == 1 and next(iter(want)) in OPERATORS:
            op, arg = next(iter(want.items()))
            problem = operator_problem(op, arg)  # a saved value is only known here, after `fill`
            if problem:
                wrong.append(f"{path}: {problem}")
                continue
            ok = {
                "contains": lambda: got is not MISSING and str(arg).lower() in json.dumps(got).lower(),
                "exists": lambda: (got is not MISSING and got is not None) == bool(arg),
                "one_of": lambda: got is not MISSING and got in arg,
                "length": lambda: isinstance(got, (list, str, dict)) and len(got) == arg,
            }[op]()
            if not ok:
                wrong.append(f"{path}: expected {op} {json.dumps(arg)}, got {shown}")
        elif got is MISSING:
            wrong.append(f"{path}: expected {json.dumps(want)}, got missing{operator_hint(path, want)}")
        elif got != want:
            wrong.append(f"{path}: expected {json.dumps(want)}, got {shown}")
    return wrong


# ---------------------------------------------------------------- the two ways to call

def nebula_scripts():
    """The folder with UnifyApps Headless's `tool-calls.mjs`, found the one way every script finds it."""
    found = nebula_cli.scripts_folder(_S)
    if not found:
        raise StopRun("UnifyApps Headless's tool-calls.mjs not found; set NEBULA_SCRIPTS or `nebula.scripts` "
                      "in product-book.json to the folder that holds it, or install the plugin")
    return found


def tool_call(args, cwd, timeout):
    """One `tool-calls.mjs` run. A call that times out is a failed step, like any other refused call."""
    try:
        return subprocess.run(["node", os.path.join(nebula_scripts(), "tool-calls.mjs"), *args],
                              cwd=cwd, capture_output=True, text=True, timeout=timeout)
    except subprocess.TimeoutExpired:
        raise StepError(f"{args[1]}: no answer within {timeout} seconds")


def nebula_call(tool, args, backend=BACKEND, tries=2):
    for attempt in range(1, tries + 1):
        try:
            return nebula_call_once(tool, args, backend)
        except StepError as e:
            # A dropped connection or a tenant timeout is retried once; any other refusal is the answer.
            if attempt == tries or not any(w in str(e) for w in ("could not reach", "No Response received within")):
                raise
            time.sleep(3)


def nebula_call_once(tool, args, backend):
    res = tool_call(["automation-code", tool, json.dumps(args)], backend, 200)
    try:
        return json.loads(res.stdout)
    except ValueError:
        raise StepError(f"{tool}: {(res.stdout or res.stderr).strip()[:300]}")


def call_nebula(automation, inputs, run_type, answer_node=None):
    """Run an automation through UnifyApps Headless and return what its finishing step answered, or
    the output of the step named `answer_node`. run_type `workflow_test` is the latest saved draft;
    `workflow` the deployed version. A deployed API callable answers in `response`; any other run
    needs its step read back."""
    # trigger_workflow_run takes no `fullValues` since UnifyApps Headless 3.76.3 (it refuses the key), and already
    # answers every step and the whole `response`.
    # Never retried: a start that timed out on our side may still have run, and a second start of a create
    # then answers "duplicate" (a false fail, and a leaked record).
    run = nebula_call("trigger_workflow_run", {"runType": run_type, "workflowId": automation, "triggerInput": inputs},
                      tries=1)
    if "response" in run and not answer_node:
        return run["response"]
    if "runId" not in run:
        raise StepError(f"no run started: {json.dumps(run)[:300]}")
    steps = run.get("nodeExecutions") or []
    for _ in range(30):
        # A deployed run is started, not awaited (up to 60 s): it may not be readable, or not finished, yet.
        if steps and run.get("status") not in ("RUNNING", "QUEUED", None):
            break
        time.sleep(2)
        try:
            # UnifyApps Headless cuts a list past 10 items unless asked: a run with 11+ steps loses its finishing step.
            run = {**run, **nebula_call("inspect_workflow_run", {"runType": run_type, "workflowId": automation,
                                                                 "runId": run["runId"], "fullValues": ["nodeExecutions"]})}
            steps = run.get("nodeExecutions") or []
        except StepError as e:
            if "No run with id" not in str(e):
                raise
    failed = [s for s in steps if s.get("status") == "FAILED"]
    if failed or run.get("status") == "FAILED":
        raise StepError(f"run {run['runId']} failed at {failed[0]['name'] if failed else 'an unknown step'}")
    if answer_node:
        named = [s["nodeId"] for s in steps if s.get("name") == answer_node]
        if not named:
            ran = ", ".join(str(s.get("name")) for s in steps)
            raise StepError(f"run {run['runId']}: no step named {answer_node!r} ran; these ran: {ran}")
        node_id = named[-1]
    else:
        stops = [s["nodeId"] for s in steps if s.get("type") == "STOP"]
        if not stops:
            raise StepError(f"run {run['runId']} ended with no finishing step ({run.get('status')})")
        node_id = stops[-1]
    seen = nebula_call("inspect_workflow_run", {"runType": run_type, "workflowId": automation,
                                                "runId": run["runId"], "nodeIds": [node_id]})
    for node in seen.get("nodes") or []:
        if node.get("id") == node_id:
            return (node.get("runDetails") or {}).get("output")
    raise StepError(f"run {run['runId']}: step {node_id} has no output")


SAME_AS_DEPLOYED = {}


def draft_is_deployed(automation):
    """True when the latest saved version is the deployed one, so a draft run runs the deployed
    code. Asked once per automation per run (open_workflow writes the code to a file, not here)."""
    if automation not in SAME_AS_DEPLOYED:
        seen = nebula_call("open_workflow", {"workflowId": automation,
                                             "outFile": os.path.join(tempfile.gettempdir(), f"run_tests-{automation}.ts")})
        deployed = seen.get("deployment") or {}
        SAME_AS_DEPLOYED[automation] = (deployed.get("status") == "DEPLOYED"
                                        and deployed.get("definitionVersion") == seen.get("version"))
    return SAME_AS_DEPLOYED[automation]


def call_setup_deployed(automation, inputs, answer_node=None):
    """A setup automation the app never calls, in deployed mode. A deployed UnifyApps Headless run is started,
    not awaited, and can sit queued for over a minute ; a draft run answers in
    seconds. When the saved version is the deployed one the code is the same, so run the draft."""
    return call_nebula(automation, inputs, "workflow_test" if draft_is_deployed(automation) else "workflow", answer_node)


def call_draft(automation, inputs, answer_node=None):
    """Run the latest SAVED version and return what its finishing step (or `answer_node`) answered."""
    return call_nebula(automation, inputs, "workflow_test", answer_node)


def read_record(spec, backend=BACKEND):
    """One stored row, by object and id (or, with no id to call for, by `filters`, the object
    tool's own filter list), through UnifyApps Headless's object tool. For checks on stored state."""
    sync = os.path.join(backend, ".nebula", "sync.json")
    tenant = json.load(open(sync, encoding="utf-8"))["tenant"] if os.path.exists(sync) else ""
    if not tenant:
        raise StepError("read: <backend>/.nebula/sync.json names no tenant")
    if "id" in spec:
        args = {"host": f"https://{tenant}", "objectId": spec["object"], "recordIds": [spec["id"]]}
    else:
        args = {"host": f"https://{tenant}", "objectId": spec["object"], "filters": spec["filters"], "limit": 1}
    res = tool_call(["object", "get_records", json.dumps(args)], backend, 120)
    try:
        got = json.loads(res.stdout)
    except ValueError:
        raise StepError(f"read {spec['object']}: {(res.stdout or res.stderr).strip()[:300]}")
    rows = got.get("records") or got.get("data") or []
    if not rows:
        return {"missing": True}
    return {**(rows[0].get("properties") or {}), "id": rows[0].get("id")}


def read_env(*files):
    env = {}
    for f in files:
        if os.path.exists(f):
            for line in open(f, encoding="utf-8"):
                if "=" in line and not line.lstrip().startswith("#"):
                    k, v = line.strip().split("=", 1)
                    env[k] = v
    return env


def sign_in_roots():
    """The main checkout first, then this one: a worktree never has its own copy of the gitignored
    env files, and this checkout's own values win when it does."""
    try:
        common = subprocess.run(["git", "rev-parse", "--path-format=absolute", "--git-common-dir"], cwd=ROOT,
                                capture_output=True, text=True).stdout.strip()
    except OSError:
        common = ""
    main = os.path.dirname(common) if common.endswith(".git") else ""
    return [r for r in (main, ROOT) if r]


def app_data_sources(app=os.path.join(FRONTEND, "src", "data")):
    """Each automation's app data source, read from the app's own bindings: the generated
    `callables.ts` blocks, then any file binding one automation by constants or an object literal.
    The platform refuses a deployed call through another automation's data source."""
    found = {}
    gen = os.path.join(app, "callables.ts")
    if os.path.exists(gen):
        for m in re.finditer(r'id: "(e_[0-9a-f]{24})",\s*context: \{[^}]*"resourceVersion": (\d+)\},\s*automationId: "([0-9a-f]{24})"',
                             open(gen, encoding="utf-8").read()):
            found[m.group(3)] = {"id": m.group(1), "version": int(m.group(2))}
    for path in glob.glob(os.path.join(app, "**", "*.ts"), recursive=True):
        if path.endswith(".test.ts") or path == gen:
            continue
        text = open(path, encoding="utf-8").read()
        consts = {k: int(v) for k, v in re.findall(r"const\s+(\w*RESOURCE_VERSION\w*)\s*=\s*(\d+)", text)}
        for m in re.finditer(r"automationId:\s*'([0-9a-f]{24})'[^}]{0,300}?dataSourceId:\s*'(e_[0-9a-f]{24})'[^}]{0,200}?resourceVersion:\s*(\w+)", text, re.S):
            version = int(m.group(3)) if m.group(3).isdigit() else consts.get(m.group(3))
            if version:
                found.setdefault(m.group(1), {"id": m.group(2), "version": version})
        a = re.findall(r"const\s+\w*AUTOMATION_ID\w*\s*=\s*'([0-9a-f]{24})'", text)
        d = re.findall(r"const\s+\w*DATA_SOURCE_ID\w*\s*=\s*'(e_[0-9a-f]{24})'", text)
        if len(a) == 1 and len(d) == 1 and len(consts) == 1:
            found.setdefault(a[0], {"id": d[0], "version": next(iter(consts.values()))})
    return found


def is_test_host(host):
    return any(word in host for word in ("uat", "qa", "orbit"))


def sign_in_problems(roots=None):
    """Why a browser step or a deployed run cannot sign in, one line each. Empty means it can."""
    roots = sign_in_roots() if roots is None else roots
    folder = _S.folder_names("frontend")[0]   # the first frontend folder is the app the dev server runs
    env = read_env(*[os.path.join(root, folder, ".env") for root in roots])
    local = read_env(*[os.path.join(root, folder, ".env.local") for root in roots])
    problems = []
    if not env.get("APP_AUTH_TOKEN"):
        problems.append(f"{folder}/.env has no APP_AUTH_TOKEN: the dev server sends it on every call the "
                        "browser makes; ask the platform to refresh .env once, never make one up")
    host, cookie = local.get("TEST_SESSION_HOST", ""), local.get("TEST_SESSION_COOKIE", "")
    if not host or not cookie:
        problems.append(f"{folder}/.env.local needs TEST_SESSION_HOST and TEST_SESSION_COOKIE: the browser's "
                        "_at sign-in cookie and --mode deployed both use them; copy a fresh _at cookie from a "
                        "signed-in session on the test tenant")
    elif not is_test_host(host):
        problems.append(f"TEST_SESSION_HOST {host} does not look like a test tenant; refusing")
    return problems


def call_deployed(automation, inputs, data_source):
    """Run the deployed version through the app's own endpoint, as the signed-in test user."""
    if not data_source:
        raise StepError(f"{automation}: no app data source binds it (<frontend>/src/data), so it cannot run deployed")
    env = read_env(*[os.path.join(root, _S.folder_names("frontend")[0], name) for root in sign_in_roots() for name in (".env", ".env.local")])
    host, cookie = env.get("TEST_SESSION_HOST", ""), env.get("TEST_SESSION_COOKIE", "")
    if not host or not cookie:
        raise StopRun("<frontend>/.env.local needs TEST_SESSION_HOST and TEST_SESSION_COOKIE (see <frontend>/.env.sample)")
    if not is_test_host(host):
        raise StopRun(f"{host} does not look like a test tenant; refusing")
    app = env.get("VITE_APPLICATION_ID", "")
    body = {"id": data_source["id"],
            "context": {"appName": "callables", "resourceName": "callables_call_automation",
                        "resourceVersion": data_source["version"]},
            "inputs": {"automationId": automation, "version": "-1", "runtimeConnections": {}, "synchronous": True,
                       "parameters": {"__internals__": {"m": "BUILDER", "s": f"e_global_{app}", "c": "PLATFORM", "p": "browser"},
                                      **inputs}},
            "options": {}}
    req = urllib.request.Request(f"https://{host}/api/workflow/execute/node?name=run_tests", method="POST",
                                 data=json.dumps(body).encode(),
                                 headers={"Content-Type": "application/json", "Cookie": f"_at={cookie}", "x-ua-app": app,
                                          "x-ua-app-auth-token": env.get("APP_AUTH_TOKEN", "")})
    for attempt in (1, 2):
        try:
            with urllib.request.urlopen(req, timeout=120) as res:
                return json.loads(res.read()).get("response")
        except urllib.error.HTTPError as e:
            if e.code == 401:
                raise StopRun(f"the test sign-in expired (401); copy a fresh _at cookie into "
                              f"{_S.folder_names('frontend')[0]}/.env.local")
            raise StepError(f"HTTP {e.code}: {e.read()[:300]!r}")
        except (urllib.error.URLError, OSError) as e:
            # A dropped connection is one row's error, never the whole run's; one retry, then report it.
            if attempt == 2:
                raise StepError(f"network: {e}")
            time.sleep(2)


# ---------------------------------------------------------------- rows

def expand(steps, setups, depth=0):
    """Replace each {"setup": name} step by that setup's steps; return (steps, its cleanup steps)."""
    out, cleanup = [], []
    for step in steps:
        if "setup" not in step:
            out.append(step)
            continue
        if depth > 3 or step["setup"] not in setups:
            raise StepError(f"unknown setup {step['setup']!r}" if depth <= 3 else "setups nest too deep")
        setup = setups[step["setup"]]
        given = [{"let": step.get("with", {})}] if step.get("with") else []
        inner, inner_cleanup = expand(setup.get("steps") or [], setups, depth + 1)
        out += given + inner
        cleanup = list(setup.get("cleanup") or []) + inner_cleanup + cleanup
    return out, cleanup


def run_row(row, suite, call, names, read=read_record, setups=None):
    """One row: every step in order, then every cleanup step. Returns the row's result."""
    names = {**names, "row": row["id"]}  # a setup used by two rows at once needs names of its own
    log, wrong, saved = [], [], {}

    def do(step, is_cleanup):
        if "let" in step:
            names.update(fill(step["let"], names))
            return
        if "wait" in step:
            # A store whose search lags its writes (a CONTAINS filter can miss a row for ~40 s)
            # needs time before the next call; say why in the row, next to the wait.
            time.sleep(float(step["wait"]))
            log.append({"wait": step["wait"]})
            return
        target = "read" if "read" in step else (step.get("call") or suite["automation"])
        try:
            inputs = fill(step.get("read") or step.get("input", {}), names)
            expect = fill(step.get("expect") or {}, names)
        except KeyError as e:
            raise StepError(f"unknown value ${{{e.args[0]}}}")
        source = suite.get("data_source") if target == suite["automation"] else None
        if "read" in step:
            answer = read(inputs)
        elif step.get("answer_node"):
            answer = call(target, inputs, source, step["answer_node"])
        else:
            answer = call(target, inputs, source)
        entry = {"call": target, "input": inputs, "answer": answer}
        if is_cleanup:
            entry["cleanup"] = True
        # Logged before `expect`/`save` run, not after: a step whose `save` path is absent from
        # the answer raises below, and the one row that proves that gap must still leave its own
        # call and answer behind for a person to diagnose from.
        log.append(entry)
        entry["wrong"] = check(answer, expect)
        wrong.extend(entry["wrong"])
        for name, path in (step.get("save") or {}).items():
            got = get_path(answer, path)
            if got is MISSING:
                raise StepError(f"save {name}: {path} is not in the answer")
            names[name] = saved[name] = got

    error = stopped = None
    steps, setup_cleanup = row.get("steps") or [], []
    try:
        steps, setup_cleanup = expand(steps, setups or {})
        for step in steps:
            do(step, False)
            if wrong:
                break
    except StepError as e:
        error = str(e)
    except StopRun as e:
        error = stopped = str(e)
    except Exception as e:  # a fault of any kind still lets the cleanup run, so nothing is left behind unnamed
        error = f"{type(e).__name__}: {e}"
    left = []
    for n, step in enumerate((row.get("cleanup") or []) + setup_cleanup, 1):
        had = len(wrong)
        try:
            do(step, True)
        except Exception as e:
            log.append({"cleanup_error": str(e)})
            left.append(f"cleanup step {n} did not run to the end: {e}")
            continue
        if len(wrong) > had:
            left.append(f"cleanup step {n} did not do what it expects: {'; '.join(wrong[had:])}")
    if not row.get("steps"):
        error = "the row has no steps"
    status = "error" if error else ("fail" if wrong else "pass")
    out = {"id": row["id"], "rule": row.get("rule", ""), "ticket": row.get("ticket", ""), "status": status,
           "why": error or "; ".join(wrong), "calls": log, "leaks": row.get("leaks") or [],
           "left": [f"{why}; saved: {json.dumps(saved, sort_keys=True)}" for why in left]}
    return dict(out, stopped=stopped) if stopped else out


def not_run(row, why):
    """A row the run did not start, because an earlier row showed that no row can run."""
    return {"id": row["id"], "rule": row.get("rule", ""), "ticket": row.get("ticket", ""), "status": "error",
            "why": f"not run: {why}", "calls": [], "leaks": row.get("leaks") or [], "left": []}


def load_suites(folder, automations):
    """The test files asked for. A file that holds no list of rows raises ValueError, naming the file."""
    suites = []
    for path in sorted(glob.glob(os.path.join(folder, "*.json"))):
        if os.path.basename(path).startswith("_"):
            continue
        suite = json.load(open(path, encoding="utf-8"))
        if not isinstance(suite, dict):
            raise ValueError(f"{path} must be an object with `rows`")
        suite.setdefault("automation", os.path.basename(path)[:-5])
        if automations and suite["automation"] not in automations:
            continue
        suite["rows"] = suite.get("rows") or []
        if not isinstance(suite["rows"], list) or not all(isinstance(row, dict) for row in suite["rows"]):
            raise ValueError(f"{path}: `rows` must be a list of objects")
        suites.append(suite)
    return suites


def chosen_rows(suites, rule=None, ticket=None):
    """[(row, its suite)]: every row this run will run."""
    return [(row, suite) for suite in suites for row in suite.get("rows", [])
            if (not rule or row.get("rule") == rule) and (not ticket or row.get("ticket") == ticket)]


def step_problems(step):
    """What is wrong with one step's shape, in plain words."""
    if not isinstance(step, dict):
        return [f"a step must be an object, not {json.dumps(step)[:60]}"]
    problems = [f"`{key}` must be an object, not {json.dumps(step[key])[:60]}"
                for key in ("expect", "save", "read", "with", "let") if step.get(key) and not isinstance(step[key], dict)]
    if step.get("setup") and not isinstance(step["setup"], str):
        problems.append(f"`setup` must be a setup's name, not {json.dumps(step['setup'])[:60]}")
    if step.get("answer_node"):
        if "read" in step:
            problems.append("`answer_node` names a step of a call, so it cannot go on a `read` step")
        if not isinstance(step["answer_node"], str):
            problems.append(f"`answer_node` must be a step's name, not {json.dumps(step['answer_node'])[:60]}")
    if isinstance(step.get("expect"), dict):
        for path, want in step["expect"].items():
            if isinstance(want, dict) and len(want) == 1 and next(iter(want)) in OPERATORS:
                op, arg = next(iter(want.items()))
                # A whole "${name}" is a saved value, known only when the step runs; `check` looks at it then.
                problem = None if isinstance(arg, str) and VAR.fullmatch(arg) else operator_problem(op, arg)
                if problem:
                    problems.append(f"`expect` {path}: {problem}")
    return problems


def row_problems(row):
    """What is wrong with one row or setup's shape, in plain words. Its steps are read one by one and
    its leaks are printed one by one, so a string in place of a list would go one character at a time.
    A row's code reads an empty or null value as not there, so this does too."""
    problems = []
    for key in ("steps", "cleanup", "leaks"):
        if row.get(key) and not isinstance(row[key], list):
            problems.append(f"`{key}` must be a list, not {json.dumps(row[key])[:60]}")
    for key in ("steps", "cleanup"):
        if isinstance(row.get(key), list):
            problems += [p for step in row[key] for p in step_problems(step)]
    return problems


def setups_used(steps, setups, found=None):
    """The names of the shared setups these steps run, the ones nested inside them too."""
    found = set() if found is None else found
    for step in steps if isinstance(steps, list) else []:
        name = step.get("setup") if isinstance(step, dict) else None
        if isinstance(name, str) and name in setups and name not in found:
            found.add(name)
            if isinstance(setups[name], dict):
                setups_used(setups[name].get("steps"), setups, found)
    return found


def shape_problems(chosen, setups):
    """One line per fault in the chosen rows and the shared setups they use, each naming its row or setup."""
    lines = [f"row {row.get('id', '(no id)')}: {p}" for row, _suite in chosen
             for p in row_problems(row) + ([] if "id" in row else ["a row needs an `id`"])]
    used = set().union(*[setups_used(row.get("steps"), setups) for row, _suite in chosen])
    for name in sorted(used):
        setup = setups[name]
        problems = row_problems(setup) if isinstance(setup, dict) else [f"must be an object, not {json.dumps(setup)[:60]}"]
        lines += [f"setup {name}: {p}" for p in problems]
    return lines


def run(suites, call, shared_vars, rule=None, ticket=None, workers=4, read=read_record, setups=None, tag=None):
    tag = tag or time.strftime("%m%d-%H%M%S")
    jobs = [(row, suite, {**shared_vars, **suite.get("vars", {}), "run": tag})
            for row, suite in chosen_rows(suites, rule, ticket)]
    stop = []  # the reason, once one row showed that no row can run

    def one(job):
        if stop:
            return not_run(job[0], stop[0])
        got = run_row(job[0], job[1], call, job[2], read, setups)
        if got.get("stopped"):
            stop.append(got["stopped"])
        return got

    with concurrent.futures.ThreadPoolExecutor(max_workers=workers) as pool:
        return list(pool.map(one, jobs))


def setup_suite(name):
    """A one-row suite that runs one shared setup, for --check-setup."""
    return {"automation": None, "rows": [{"id": f"setup-{name}", "steps": [{"setup": name}]}]}


def check_setup(name, call, shared_vars, read, setups):
    """Run one shared setup twice in a row, each with its own run tag and its cleanup, the way two
    later test runs would. Exit 0 only when both runs pass."""
    if name not in setups:
        print(f"run_tests: no setup {name!r} in _setups.json", file=sys.stderr)
        return 2
    suite = setup_suite(name)
    base = time.strftime("%m%d-%H%M%S")
    for which in ("first", "second"):
        result = run([suite], call, shared_vars, read=read, setups=setups, tag=f"{base}-{which[0]}")[0]
        if result["status"] != "pass":
            print(f"run_tests: setup {name!r} failed on its {which} run: {result['why'][:300]}. A setup checks "
                  "the records it promises, and of the creating call only that it was accepted.", file=sys.stderr)
            return 1
    print(f"run_tests: setup {name!r} passed twice in a row")
    return 0


def main(argv=None, call=None, read=read_record):
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--mode", choices=["draft", "deployed"])
    ap.add_argument("--check-sign-in", action="store_true", help="only check the sign-in files; run nothing")
    ap.add_argument("--deployed-via-nebula", action="store_true",
                    help="with --mode deployed: run the deployed versions through UnifyApps Headless instead of the "
                         "app endpoint, for when no test sign-in cookie is at hand")
    ap.add_argument("--automation", action="append", default=[], help="an automation id; repeat for more; default all")
    ap.add_argument("--rule", help="only rows for this book rule id")
    ap.add_argument("--ticket", help="only rows for this ticket, e.g. TB-289")
    ap.add_argument("--check-setup", metavar="NAME", help="run one shared setup twice in a row; both runs must pass")
    ap.add_argument("--tests", default=os.path.join(ROOT, "tests", "automations"))
    ap.add_argument("--out", default=os.path.join(str(_S.folder("work")), "test-runs", "latest"))
    a = ap.parse_args(argv)
    if a.check_sign_in:
        problems = sign_in_problems()
        for p in problems:
            print(f"run_tests: no sign-in: {p}", file=sys.stderr)
        if not problems:
            print("run_tests: the sign-in files are in place for a test tenant")
        return 2 if problems else 0
    if not a.mode:
        ap.error("--mode is required")

    try:
        suites = load_suites(a.tests, set(a.automation))
    except ValueError as e:
        print(f"run_tests: refusing {e}", file=sys.stderr)
        return 2
    missing = set(a.automation) - {s["automation"] for s in suites}
    if missing:
        print(f"run_tests: no test file for {', '.join(sorted(missing))} in {a.tests}", file=sys.stderr)
        return 2
    setups, shared_vars = {}, {}
    for name, into in (("_setups.json", setups), ("_vars.json", shared_vars)):
        path = os.path.join(a.tests, name)
        held = json.load(open(path, encoding="utf-8")) if os.path.exists(path) else {}
        if not isinstance(held, dict):
            print(f"run_tests: refusing {path}: it must be an object", file=sys.stderr)
            return 2
        into.update(held)
    chosen = chosen_rows([setup_suite(a.check_setup)]) if a.check_setup else chosen_rows(suites, a.rule, a.ticket)
    bad_shape = shape_problems(chosen, setups)
    if bad_shape:
        for line in bad_shape:
            print(f"run_tests: refusing {line}", file=sys.stderr)
        return 2
    racing = [row["id"] for row, _suite in chosen if row.get("concurrent")]
    if racing:
        print(f"run_tests: refusing rows marked concurrent: {', '.join(racing)}. This harness runs a row's "
              "steps one after another, so a race test passes without testing the race. Name the rule "
              "\"proved by code read\" instead.", file=sys.stderr)
        return 2
    if call is None:
        step = nebula_cli.solution_step(_S, out=lambda line: print(f"run_tests: {line}", file=sys.stderr))
        if step:
            print(f"run_tests: the solution is not ready, so no row ran: {step}", file=sys.stderr)
            return 2
    if call is None and a.mode == "draft":
        call = lambda aid, inputs, ds, node=None: call_draft(aid, inputs, node)
    elif call is None and a.deployed_via_nebula:
        # No app sign-in cookie: run each automation's DEPLOYED version through UnifyApps Headless (runType
        # `workflow`, or the saved draft when it is the deployed version), the same path a setup takes.
        call = lambda aid, inputs, ds, node=None: call_setup_deployed(aid, inputs, node)
    elif call is None:
        sources = app_data_sources()
        # The app's endpoint answers only `response`, so a step's own output is read through UnifyApps Headless.
        call = lambda aid, inputs, ds, node=None: (call_deployed(aid, inputs, ds or sources[aid])
                                                   if (ds or aid in sources) and not node
                                                   else call_setup_deployed(aid, inputs, node))
    if a.check_setup:
        return check_setup(a.check_setup, call, shared_vars, read, setups)
    results = run(suites, call, shared_vars, a.rule, a.ticket, read=read, setups=setups)

    leaked = [{"row": r["id"], "ticket": r["ticket"], "leak": leak}
              for r in results for leak in r["leaks"] + r.get("left", [])]
    stopped = next((r["stopped"] for r in results if r.get("stopped")), None)

    os.makedirs(a.out, exist_ok=True)
    with open(os.path.join(a.out, "results.json"), "w", encoding="utf-8") as fh:
        json.dump({"mode": a.mode, "results": results, "leaked": leaked}, fh, indent=1)
    for r in results:
        print(f"{r['status'].upper():5}  {r['id']}  {r['rule']}" + (f"  -- {r['why'][:200]}" if r["why"] else ""))
    counts = {s: sum(r["status"] == s for r in results) for s in ("pass", "fail", "error")}
    print(f"{len(results)} rows: {counts['pass']} pass, {counts['fail']} fail, {counts['error']} error "
          f"({a.mode}); every call is in {os.path.relpath(os.path.join(a.out, 'results.json'), ROOT)}")
    if leaked:
        # Never silent: a row that cannot remove what it made must say so, and the run must
        # keep saying so until a person reads this and acts.
        print(f"{len(leaked)} record(s) this run left on the tenant (declared leaks and failed cleanups):")
        for l in leaked:
            print(f"  - {l['row']} ({l['ticket'] or 'no ticket'}): {l['leak']}")
    if stopped:
        print(f"run_tests: the run stopped, so the rows after it did not run: {stopped}", file=sys.stderr)
        return 2
    if not results:
        print("run_tests: 0 rows ran; a run that checks nothing never passes", file=sys.stderr)
        return 2
    return 0 if counts["pass"] == len(results) else 1


if __name__ == "__main__":
    sys.exit(main())
