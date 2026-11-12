#!/usr/bin/env python3
"""Pull only the named items from the tenant, instead of `solution refresh`'s every item.

`solution refresh` re-reads every item the solution links (hundreds of
files, many of them other people's automations) so a batch's own export update has to be picked
out by hand. `nebula entity read <kind> <id1>,<id2>` reads only the ids you name, through the
same `cacheEntity` writer `solution refresh` uses: same file name `<id>_<version>.json`, same
keys. It also writes to the tenant: `entity read`'s `linkRefs` step (UnifyApps Headless's
`entity-cache.mjs`) creates, or updates, a `solution_linked_assets` record for every id named,
so an id not yet linked to this solution gets added to it. Locally that is mirrored as one
`records/assets/<id>.json` link row per item. Besides the item's own export and that one link
record, the read touches nothing else -- no other item, no other solution.

    python3 sync_items.py --only 6ab54dc13334966910de0cf9,automation:6ac61825287ed12a3eaa9674

Each id in `--only` may be written `<kind>:<id>` (kind is one of: object, automation, ai-agent,
app, page, code-app) or as a plain id. A plain id's kind is found by looking for a file named
`<id>_<version>.json` under exactly one folder of `<backend>/entities/`; an id found in no folder,
or in more than one, stops the run before any read (never a guess).

Ids are grouped by kind and each kind is read in one `entity read <kind> <ids>` call, run from
`<backend>/` (the UnifyApps Headless CLI session is bound to that folder, see skills/dev-loop/SKILL.md). Then
the same two fix-ups dev-loop already runs after any sync: `one_version.py --fix` (keep the
highest version per item -- it cleans every item under `<backend>/entities`, not only this
batch's ids, which this script's output says plainly) and `repoint_quotes.py --fix --scope
<this batch's ids>` (move book quotes to the new file and line, for these ids only -- a
citation for any other item is left exactly as it is, even if its old file is also missing
locally, because this run never synced a fresh copy of it and has no business judging what its
newest is). Without that scope, two batches syncing different items at the same time would each
"correctly" repoint a shared page's citation for an item neither of them owns to whatever that
item's stale local copy happens to be in their own worktree -- two different answers, a real git
conflict neither batch caused (dev-loop batch 25, 2026-10-20).

Prints what changed per id: entity export files added/removed, and whether its
`records/assets/` link row was added, updated or left alone. Also prints, only when it
happened, which ids got linked to the solution for the first time (the tenant's `--json`
output does not say which links are new, so this is read back from the local link rows before
and after the sync, not from that output). Any quote `repoint_quotes.py --fix` could not move,
because the code it quoted really changed, is printed again at the very end under its own
heading, so it is never buried mid-output.

The export holds an automation's DEPLOYED version. A change saved but not deployed is in no export
file, so "entities +0, -0" says nothing about it. So each automation's line also says when its saved
version is not the deployed one, read with `open_workflow` (the same read `run_tests.py` uses). This
only reports: it never changes the exit code and never deploys. If that read fails, the line says the
draft was not checked. Only automations get this: no other kind has a read this repo knows for it.

Each `entity read` retries, with a short backoff, if a deploy made moments earlier in this
same session has not yet reached the export pipeline this read draws from (todo.51, todo.64):
the retry stops the moment a new export file appears for any of this call's ids, or after three
tries (up to about 33s total), whichever comes first. A kind/id pair that genuinely has nothing
new pays that cost once and is still reported correctly; a kind/id pair that is just lagging
behind its own deploy gets picked up instead of being reported as "no change."

Exit 0: every read and fix-up worked, and no quote needs a person's look.
Exit 1: at least one read failed, or an id's kind could not be found, or the tenant reports a
higher version of an id than the highest `<id>_<version>.json` on disk (the read answered ok but
the export never reached `backend/entities/`; both versions are named). The fix-ups still run,
to clean up whatever did get written.
Exit 2: bad usage -- including `node` not being on PATH, which every `entity read` needs; when
that happens nothing is read and no fix-up runs.
Exit 3: every read worked, but a fix-up script failed, or repoint_quotes reported a quote on
one of THESE items whose words are no longer in the code (CHANGED). Nothing was read wrong,
but a person must look at the book. CHANGED quotes on other items are listed apart and do not
change the exit code: they belong to someone else's work.
"""
import argparse
import glob
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, HERE)
from repoint_quotes import SOURCE  # noqa: E402  (dev-loop)

from pathlib import Path  # noqa: E402

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "scripts"))
import settings  # noqa: E402

_S = settings.load()
ROOT = str(_S.repo_root)

# CLI kind -> the folder name UnifyApps Headless's cacheEntity writes under <backend>/entities/.
KIND_FOLDER = {
    "object": "ENTITY_TYPE",
    "automation": "WORKFLOW_DEFINITION",
    "ai-agent": "ai_agent",
    "app": "e_interface",
}
FOLDER_KIND = {v: k for k, v in KIND_FOLDER.items()}
# Kinds entity.mjs accepts but this script cannot place a plain id into (a page needs
# --app-id; code-app has no plain entities/ folder of its own). Still usable as <kind>:<id>.
OTHER_KINDS = {"page", "code-app"}
VALID_KINDS = set(KIND_FOLDER) | OTHER_KINDS


class UsageError(Exception):
    pass


def run_command(args, cwd):
    """The real command runner: run a subprocess, return (code, stdout, stderr). A missing
    binary (for example no `node` on PATH) is reported back instead of raising, so every
    caller always gets a result to act on rather than a crash."""
    try:
        res = subprocess.run(args, cwd=cwd, capture_output=True, text=True)
    except FileNotFoundError as e:
        return 127, "", str(e)
    return res.returncode, res.stdout, res.stderr


def find_nebula_mjs():
    folder = _S.get("nebula.scripts")
    if not folder:
        raise SystemExit("sync_items: UnifyApps Headless's nebula.mjs not found; set NEBULA_SCRIPTS "
                         "or `nebula.scripts` in product-book.json to the folder that holds it")
    return os.path.join(os.path.expanduser(folder), "nebula.mjs")


def nebula_mjs_path(nebula_scripts=None):
    folder = nebula_scripts or os.environ.get("NEBULA_SCRIPTS")
    if folder:
        return os.path.join(folder, "nebula.mjs")
    return find_nebula_mjs()


# ---------------------------------------------------------------- id -> kind, grouped

def kind_folders_holding(plain_id, entities_root):
    """Every folder under entities_root that has a <plain_id>_<version>.json file."""
    found = []
    if not os.path.isdir(entities_root):
        return found
    name = re.compile(r"^" + re.escape(plain_id) + r"_\d+\.json$")
    for folder in sorted(os.listdir(entities_root)):
        folder_path = os.path.join(entities_root, folder)
        if os.path.isdir(folder_path) and any(name.match(n) for n in os.listdir(folder_path)):
            found.append(folder)
    return found


def group_by_kind(only, entities_root):
    """'--only' value -> {kind: [ids, sorted, no duplicates]}. Raises UsageError before any read."""
    groups = {}
    for raw in [p.strip() for p in only.split(",") if p.strip()]:
        if ":" in raw:
            kind, item_id = (part.strip() for part in raw.split(":", 1))
            if kind not in VALID_KINDS:
                raise UsageError(f"unknown kind '{kind}' for '{raw}' (know: {', '.join(sorted(VALID_KINDS))})")
        else:
            item_id = raw
            folders = [f for f in kind_folders_holding(item_id, entities_root) if f in FOLDER_KIND]
            if len(folders) == 0:
                raise UsageError(f"cannot find the kind of '{item_id}' under {entities_root}; give it as <kind>:{item_id}")
            if len(folders) > 1:
                raise UsageError(f"'{item_id}' has files in more than one kind's folder ({', '.join(folders)}); give it as <kind>:{item_id}")
            kind = FOLDER_KIND[folders[0]]
        groups.setdefault(kind, set()).add(item_id)
    return {kind: sorted(ids) for kind, ids in groups.items()}


# ---------------------------------------------------------------- before/after, for the report

def snapshot_entities(entities_root, kind, ids):
    """id -> set of its export file names, for a kind this script knows a folder for. Each
    id matches only its own `<id>_<digits>.json` files -- a prefix check (name.startswith)
    would also catch another item's file, like `tb_email_send_6.json` for id `tb_email`."""
    before = {item_id: set() for item_id in ids}
    folder = os.path.join(entities_root, KIND_FOLDER.get(kind, ""))
    if not os.path.isdir(folder):
        return before
    patterns = {item_id: re.compile(r"^" + re.escape(item_id) + r"_\d+\.json$") for item_id in ids}
    for name in os.listdir(folder):
        for item_id in ids:
            if patterns[item_id].match(name):
                before[item_id].add(name)
    return before


def snapshot_assets(assets_root, ids):
    """id -> (file name, sha256 of its bytes) of its records/assets link row, if it has one."""
    before = {}
    if not os.path.isdir(assets_root):
        return before
    wanted = set(ids)
    for name in os.listdir(assets_root):
        path = os.path.join(assets_root, name)
        try:
            raw = open(path, "rb").read()
            asset_id = json.loads(raw).get("properties", {}).get("asset_id")
        except (ValueError, OSError):
            continue
        if asset_id in wanted:
            before[asset_id] = (name, hashlib.sha256(raw).hexdigest())
    return before


def describe_change(item_id, before_entities, after_entities, before_assets, after_assets):
    added = sorted(after_entities.get(item_id, set()) - before_entities.get(item_id, set()))
    removed = sorted(before_entities.get(item_id, set()) - after_entities.get(item_id, set()))
    parts = [f"entities +{len(added)}" + (f" ({', '.join(added)})" if added else ""),
             f"-{len(removed)}" + (f" ({', '.join(removed)})" if removed else "")]
    was, now = before_assets.get(item_id), after_assets.get(item_id)
    if was is None and now is not None:
        parts.append(f"assets: added ({now[0]})")
    elif was is not None and now is not None and was[1] != now[1]:
        parts.append(f"assets: updated ({now[0]})")
    elif was is not None and now is None:
        parts.append("assets: removed")
    else:
        parts.append("assets: no change")
    return ", ".join(parts)


def newly_linked_ids(all_ids, before_assets, after_assets):
    """Ids that had no records/assets link row before this run and do now -- read back from
    the local files, because the tenant's --json output names every linked id, new or not,
    and does not say which ones are new."""
    return sorted(i for i in all_ids if i not in before_assets and i in after_assets)


# ---------------------------------------------------------------- the three kinds of call

def read_kind(call, nebula_mjs, backend_dir, kind, ids, entities_root, before, sleep=time.sleep, delays=(3, 10, 20)):
    """Run `entity read <kind> <ids>` from backend_dir, retrying on a delay when the tenant's
    own export pipeline has not caught up with a deploy made moments earlier in this same
    session. `before` is this kind's `snapshot_entities(...)` result taken before any read in
    this run. Returns (ok, detail, retries): retries is how many extra attempts it took, 0 when
    the first attempt already produced a new export file for every id (or there was never one
    to produce, e.g. nothing changed on the tenant since the last sync).

    Why this exists (todo.51/todo.64, dev-loop batches 25 and 26): `entity read` can answer ok
    and cache a version that is still the PRE-deploy one -- the deploy went through
    `compile_and_save_workflow`/`deploy_workflow`, but the generic export pipeline this script
    reads from lags behind that by anywhere from a few seconds to about two minutes (the same
    lag this repo's workflow-run tools show elsewhere). A single read right after a deploy can
    silently report "entities +0, -0" for an id that really did change, and every book quote
    that cites its old version/line then looks stale with nothing to fix it against. One quiet
    retry with backoff turns that transient staleness into a correct read without the caller
    doing anything differently; a kind/id pair that genuinely has nothing new still costs at
    most `sum(delays)` seconds once, not on every call forever, and never changes the exit code
    on its own -- only a real read failure does that.

    Also returns {id: version} for every id the tenant's answer names (its data.entities rows),
    so the caller can check the export on disk really reached that version."""
    retries = 0
    while True:
        args = ["node", nebula_mjs, "entity", "read", kind, ",".join(ids), "--json"]
        code, out, err = call(args, backend_dir)
        failed, versions = [], {}
        if out:
            try:
                data = json.loads(out).get("data", {})
            except ValueError:
                data = {}
            failed = data.get("failed", [])
            versions = {e["id"]: int(e["version"]) for e in data.get("entities", [])
                        if e.get("id") in ids and str(e.get("version", "")).isdigit()}
        ok = code == 0 and not failed
        detail = "; ".join(f"{item['id']} ({item.get('error', 'read failed')})" for item in failed) or (err or out).strip()
        if not ok or retries >= len(delays):
            return ok, detail, retries, versions
        after = snapshot_entities(entities_root, kind, ids)
        if any(after.get(item_id, set()) - before.get(item_id, set()) for item_id in ids):
            return ok, detail, retries, versions
        sleep(delays[retries])
        retries += 1


def export_behind(item_id, reported, files):
    """A plain line when the tenant reports a higher version than the highest
    `<id>_<version>.json` on disk, else None. `entity read` can answer ok and cache the new
    version somewhere else (a gitignored cache) while backend/entities keeps the old file, so
    "entities +0, -0" can mean "the export did not land", not "nothing changed"."""
    on_disk = [int(m.group(1)) for m in (re.match(r"^" + re.escape(item_id) + r"_(\d+)\.json$", n) for n in files) if m]
    highest = max(on_disk, default=None)
    if highest is not None and reported <= highest:
        return None
    disk = f"{item_id}_{highest}.json (version {highest})" if highest is not None else "no export file"
    return f"{item_id}: the tenant reports version {reported}, but the highest export on disk is {disk}"


def undeployed_draft_note(call, nebula_mjs, backend_dir, item_id):
    """Words to add to an automation's line when its saved version is not the deployed one, else ''.
    The export this script reads holds only the deployed version, so a saved change never shows in it."""
    tool = os.path.join(os.path.dirname(nebula_mjs), "tool-calls.mjs")
    args = {"workflowId": item_id, "outFile": os.path.join(tempfile.gettempdir(), f"sync_items-{item_id}.ts")}
    code, out, err = call(["node", tool, "automation-code", "open_workflow", json.dumps(args)], backend_dir)
    try:
        seen = json.loads(out)
        saved = seen["version"]
    except (ValueError, KeyError, TypeError):
        return f"; saved draft not checked: {(err or out).strip()[:120]}"
    deployment = seen.get("deployment") or {}
    deployed = deployment.get("definitionVersion") if deployment.get("status") == "DEPLOYED" else None
    if deployed == saved:
        return ""
    now = f"deployed version {deployed}" if deployed is not None else "no deployed version"
    return f"; saved version {saved} is not deployed ({now}), so no export holds that draft"


def run_fixup(call, root, script_name, scope_ids=None):
    """Run one fix-up script's --fix from repo root. Returns (code, stdout, stderr).
    The script is the one beside this file. An app repo keeps its copy of the skills under
    `.claude/skills`, so `<root>/skills/...` is not there.

    scope_ids, when given, is passed as repoint_quotes.py's --scope: a citation for an item
    this run did not just sync is left untouched, even if its old export file happens to be
    missing locally. Without this, a batch that only read its own items would still rewrite
    any OTHER item's stale citation to whatever this worktree's local (possibly old, possibly
    ahead) copy of that item happens to be -- and a second batch, with a different local copy,
    rewrites the same shared page's citation to a different answer. Two batches running at once
    then conflict on a page neither of them actually changed (dev-loop batch 25, 2026-10-20)."""
    args = [sys.executable, os.path.join(HERE, script_name), "--fix"]
    if scope_ids and script_name == "repoint_quotes.py":
        args += ["--scope", ",".join(scope_ids)]
    if script_name == "one_version.py":
        # one_version.py --fix refuses to delete a file the book still quotes, unless told what to
        # do about those quotes. Here the answer is --no-repoint: this function runs repoint itself
        # on the very next loop, with --scope, and letting one_version repoint first would widen the
        # scope to every item it cleaned rather than only this batch's ids.
        args += ["--no-repoint"]
    return call(args, root)


def report_fixup(label, code, out, err, note=None):
    """Lines to print for one fix-up run. On success just its own output; on failure both
    streams, never only one -- a non-empty stdout used to make the stderr get dropped."""
    lines = []
    if note:
        lines.append(f"{label}: {note}")
    text = (out or "").strip()
    lines.append(f"{label}: {text}" if text else f"{label}: (no output, exit {code})")
    if code != 0:
        err_text = (err or "").strip()
        if err_text:
            lines.append(f"{label}: stderr: {err_text}")
    return lines


def changed_quote_lines(out):
    """The CHANGED lines in a repoint_quotes.py run's stdout, for reprinting at the end."""
    return [line.strip() for line in (out or "").splitlines() if line.strip().startswith("CHANGED")]


def changed_quote_item_id(line):
    """The exact item id a CHANGED line's source citation names, parsed with
    repoint_quotes.py's own SOURCE regex -- never a plain substring check on the line's
    text, which would also match id `tb_email` inside a citation for `tb_email_send_6.json`."""
    m = SOURCE.search(line)
    return m.group("item") if m else None


# ---------------------------------------------------------------------------- main

def main(argv=None, call=None, node_on_path=None):
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("--only", required=True, help="comma list of ids; each is '<kind>:<id>' or a plain id")
    ap.add_argument("--root", default=ROOT, help="repo root (default: this repo)")
    ap.add_argument("--nebula-scripts", default=None, help="folder with nebula.mjs; default is $NEBULA_SCRIPTS or the `nebula.scripts` setting")
    a = ap.parse_args(argv)

    if call is None:
        call = run_command

    root = a.root
    backend_dir = os.path.join(root, _S.get("folders.backend"))
    entities_root = os.path.join(backend_dir, "entities")
    assets_root = os.path.join(backend_dir, "records", "assets")

    try:
        groups = group_by_kind(a.only, entities_root)
    except UsageError as e:
        print(f"sync_items: {e}", file=sys.stderr)
        return 2
    if not groups:
        print("sync_items: --only named no ids", file=sys.stderr)
        return 2

    # Every `entity read` call needs `node`. Checked once, up front, so a missing binary is
    # one plain line instead of a crash mid-run, and nothing is read and no fix-up runs.
    have_node = shutil.which("node") is not None if node_on_path is None else node_on_path
    if not have_node:
        print("sync_items: 'node' is not on PATH; every entity read needs it. Nothing was read, no fix-up ran.", file=sys.stderr)
        return 2

    before_entities = {kind: snapshot_entities(entities_root, kind, ids) for kind, ids in groups.items()}
    all_ids = [item_id for ids in groups.values() for item_id in ids]
    before_assets = snapshot_assets(assets_root, all_ids)

    nebula_mjs = nebula_mjs_path(a.nebula_scripts)
    any_failed = False
    reported = {}
    for kind in sorted(groups):
        ids = groups[kind]
        ok, detail, retries, reported[kind] = read_kind(call, nebula_mjs, backend_dir, kind, ids, entities_root, before_entities[kind])
        if ok:
            retry_note = f" (after {retries} retr{'y' if retries == 1 else 'ies'}, the tenant's export lagged the deploy)" if retries else ""
            print(f"read {kind} {','.join(ids)}: ok{retry_note}")
        else:
            any_failed = True
            print(f"read {kind} {','.join(ids)}: FAILED {detail}", file=sys.stderr)

    fixup_problem = False
    all_changed_lines = []
    for script_name, label, note in (
        ("one_version.py", "one_version --fix", "cleans every item under backend/entities, not only this batch's ids"),
        ("repoint_quotes.py", "repoint_quotes --fix (scoped to this batch's own ids)", None),
    ):
        code, out, err = run_fixup(call, root, script_name, scope_ids=all_ids)
        for line in report_fixup(label, code, out, err, note):
            print(line)
        changed = changed_quote_lines(out)
        # repoint_quotes --fix exits 1 only when it lists CHANGED quotes; those are judged below.
        if code != 0 and not (script_name == "repoint_quotes.py" and changed):
            fixup_problem = True
        all_changed_lines += changed

    after_entities = {kind: snapshot_entities(entities_root, kind, ids) for kind, ids in groups.items()}
    after_assets = snapshot_assets(assets_root, all_ids)
    for kind in sorted(groups):
        for item_id in groups[kind]:
            note = undeployed_draft_note(call, nebula_mjs, backend_dir, item_id) if kind == "automation" else ""
            print(f"{kind} {item_id}: " + describe_change(
                item_id, before_entities[kind], after_entities[kind], before_assets, after_assets) + note)

    behind = []
    for kind in sorted(k for k in groups if k in KIND_FOLDER):
        for item_id, version in sorted(reported.get(kind, {}).items()):
            line = export_behind(item_id, version, after_entities[kind].get(item_id, set()))
            if line:
                behind.append(line)
                print(f"sync_items: export did not land: {line}", file=sys.stderr)

    linked_now = newly_linked_ids(all_ids, before_assets, after_assets)
    if linked_now:
        print(f"linked to the solution for the first time: {', '.join(linked_now)}")

    own_lines = [line for line in all_changed_lines if changed_quote_item_id(line) in all_ids]
    other_lines = [line for line in all_changed_lines if line not in own_lines]
    if own_lines:
        print("Book quotes on these items whose words are no longer in the code: fix them in write-back")
        for line in own_lines:
            print(line)
    if other_lines:
        print(f"Other items' book quotes with the same problem ({len(other_lines)}; not this batch's work):")
        for line in other_lines:
            print(line)

    if any_failed or behind:
        print(f"sync_items: FAILED; {sum(len(v) for v in groups.values())} ids asked, at least one read failed "
              "or did not write its export to disk", file=sys.stderr)
        return 1
    if fixup_problem or own_lines:
        print("sync_items: reads ok, but a fix-up needs a look (see above)", file=sys.stderr)
        return 3
    print(f"sync_items: ok; {sum(len(v) for v in groups.values())} ids across {len(groups)} kind(s)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
