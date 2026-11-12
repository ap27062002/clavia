#!/usr/bin/env python3
"""Planted faults for sync_items.py, against a fake entities folder. Run: python3 test_sync_items.py"""
import contextlib
import io
import json
import os
os.environ["PRODUCT_BOOK_SETTINGS"] = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "fixtures", "taskboard.product-book.json")
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sync_items  # noqa: E402


def make_root(entities=(), assets=()):
    """A fake repo root: backend/entities/<FOLDER>/<name> for each entities triple
    (folder, name, content), and backend/records/assets/<name> for each assets triple
    (name, asset_id, extra)."""
    root = tempfile.mkdtemp()
    for folder, name, content in entities:
        d = os.path.join(root, "backend", "entities", folder)
        os.makedirs(d, exist_ok=True)
        open(os.path.join(d, name), "w").write(content)
    for name, asset_id, version in assets:
        d = os.path.join(root, "backend", "records", "assets")
        os.makedirs(d, exist_ok=True)
        json.dump({"properties": {"asset_id": asset_id, "version": version}}, open(os.path.join(d, name), "w"))
    return root


class FakeCall:
    """Records every command. 'read' calls succeed and bump the item's export file to v2
    (and its link row) unless the item is listed in `fail_reads`; the fix-up scripts just
    report they ran, changing nothing, unless `fixup_overrides` gives a (code, out, err) for
    that script's basename ('one_version.py' or 'repoint_quotes.py')."""

    def __init__(self, fail_reads=(), fixup_overrides=None):
        self.calls = []
        self.fail_reads = set(fail_reads)
        self.fixup_overrides = fixup_overrides or {}

    def __call__(self, args, cwd):
        self.calls.append((list(args), cwd))
        if "read" in args and "entity" in args:
            kind, ids = args[args.index("read") + 1], args[args.index("read") + 2].split(",")
            failing = [i for i in ids if i in self.fail_reads]
            if failing:
                payload = {"data": {"failed": [{"id": i, "error": "tenant refused"} for i in failing]}}
                return 1, json.dumps(payload), "read failed"
            for item_id in ids:
                folder = os.path.join(cwd, "entities", sync_items.KIND_FOLDER[kind])
                os.makedirs(folder, exist_ok=True)
                old = os.path.join(folder, f"{item_id}_1.json")
                if os.path.exists(old):
                    os.remove(old)
                open(os.path.join(folder, f"{item_id}_2.json"), "w").write("{}")
                assets_dir = os.path.join(cwd, "records", "assets")
                os.makedirs(assets_dir, exist_ok=True)
                json.dump({"properties": {"asset_id": item_id, "version": 2}},
                          open(os.path.join(assets_dir, f"link-{item_id}.json"), "w"))
            return 0, json.dumps({"data": {"failed": []}}), ""
        # A fix-up script: args[1] is its path.
        basename = os.path.basename(args[1])
        if basename in self.fixup_overrides:
            return self.fixup_overrides[basename]
        return 0, "ran", ""

    def read_calls(self):
        return [c for c in self.calls if "read" in c[0] and "entity" in c[0]]


print("-- unknown id stops with an error and runs no read")
root = make_root(entities=[("WORKFLOW_DEFINITION", "auto1_1.json", "{}")])
fake = FakeCall()
code = sync_items.main(["--only", "ghost1", "--root", root, "--nebula-scripts", "/no/such/dir"], call=fake)
assert code == 2, f"expected exit 2, got {code}"
assert fake.calls == [], f"expected no calls at all, got {fake.calls}"
print("ok: unknown id -> exit 2, 0 calls")

print("-- ids of two kinds give two reads")
root = make_root(entities=[("WORKFLOW_DEFINITION", "auto1_1.json", "{}"), ("ENTITY_TYPE", "obj1_1.json", "{}")])
fake = FakeCall()
code = sync_items.main(["--only", "auto1,obj1", "--root", root, "--nebula-scripts", "/no/such/dir"], call=fake)
assert code == 0, f"expected exit 0, got {code}"
reads = fake.read_calls()
assert len(reads) == 2, f"expected 2 entity-read calls, got {len(reads)}: {reads}"
kinds_called = sorted(c[0][4] for c in reads)
assert kinds_called == ["automation", "object"], f"wrong kinds grouped: {kinds_called}"
print("ok: two kinds -> two entity-read calls, kinds found from the sample entities folder")

print("-- a failed read exits non-zero")
root = make_root(entities=[("WORKFLOW_DEFINITION", "auto1_1.json", "{}")])
fake = FakeCall(fail_reads={"auto1"})
code = sync_items.main(["--only", "auto1", "--root", root, "--nebula-scripts", "/no/such/dir"], call=fake)
assert code == 1, f"expected exit 1 on a failed read, got {code}"
assert len(fake.read_calls()) == 1
print("ok: failed read -> exit 1")

print("-- plain ids get their kind from a sample entities folder, explicit kind: form also works")
root = make_root(entities=[("WORKFLOW_DEFINITION", "auto1_1.json", "{}"), ("ENTITY_TYPE", "obj1_1.json", "{}")],
                  assets=[("link-auto1.json", "auto1", 1)])
fake = FakeCall()
code = sync_items.main(["--only", "auto1,object:obj1", "--root", root, "--nebula-scripts", "/no/such/dir"], call=fake)
assert code == 0, f"expected exit 0, got {code}"
reads = fake.read_calls()
got = {c[0][4]: sorted(c[0][5].split(",")) for c in reads}
assert got == {"automation": ["auto1"], "object": ["obj1"]}, got
# the old file is gone, the new one is there, and the pre-existing link row for auto1
# (version 1) was replaced by a fresh one (version 2) -- the real sync's job.
assert not os.path.exists(os.path.join(root, "backend", "entities", "WORKFLOW_DEFINITION", "auto1_1.json"))
assert os.path.exists(os.path.join(root, "backend", "entities", "WORKFLOW_DEFINITION", "auto1_2.json"))
assert os.path.exists(os.path.join(root, "backend", "records", "assets", "link-auto1.json"))
print("ok: plain ids -> kind found from the folder that already holds the item; mixed with an explicit kind: works too")

print("-- an id in two kinds' folders is ambiguous, stops before any read")
root = make_root(entities=[("WORKFLOW_DEFINITION", "dup1_1.json", "{}"), ("ENTITY_TYPE", "dup1_1.json", "{}")])
fake = FakeCall()
code = sync_items.main(["--only", "dup1", "--root", root, "--nebula-scripts", "/no/such/dir"], call=fake)
assert code == 2, f"expected exit 2 for an ambiguous id, got {code}"
assert fake.calls == [], f"expected no calls, got {fake.calls}"
print("ok: id in two kinds' folders -> exit 2, 0 calls")

print("-- an unknown explicit kind stops before any read")
root = make_root()
fake = FakeCall()
code = sync_items.main(["--only", "nosuchkind:x1", "--root", root, "--nebula-scripts", "/no/such/dir"], call=fake)
assert code == 2, f"expected exit 2, got {code}"
assert fake.calls == []
print("ok: unknown kind -> exit 2, 0 calls")

print("-- missing node stops before any call, including the fix-ups")
root = make_root()
fake = FakeCall()
code = sync_items.main(["--only", "automation:auto1", "--root", root, "--nebula-scripts", "/no/such/dir"],
                        call=fake, node_on_path=False)
assert code == 2, f"expected exit 2 when node is missing, got {code}"
assert fake.calls == [], f"expected no calls at all, got {fake.calls}"
print("ok: node missing -> exit 2, 0 calls, no fix-up ran")

print("-- the fix-ups are found beside sync_items.py, not under <root>/skills (an app repo's copy is in .claude/skills)")
root = make_root()  # an app repo: no skills/ folder at its root
assert not os.path.exists(os.path.join(root, "skills"))
fake = FakeCall()
for name in ("one_version.py", "repoint_quotes.py"):
    sync_items.run_fixup(fake, root, name, scope_ids=["auto1"])
ran = [c[0][1] for c in fake.calls]
assert all(os.path.isfile(p) for p in ran), f"a fix-up script path does not exist: {ran}"
assert [os.path.basename(p) for p in ran] == ["one_version.py", "repoint_quotes.py"], ran
print("ok: root with no skills/ folder -> both fix-up scripts still found")

print("-- repoint_quotes CHANGED lines exit non-zero and are reprinted at the end")
root = make_root(entities=[("WORKFLOW_DEFINITION", "auto1_1.json", "{}")])
changed_line = ('CHANGED (code no longer has these words; a person or write-back must look): '
                 'prd/part-1/x.md: be:entities/WORKFLOW_DEFINITION/auto1_1.json "old words"')
fake = FakeCall(fixup_overrides={"repoint_quotes.py": (1, f"moved: 0 quotes to the newest export file\n{changed_line}", "")})
buf = io.StringIO()
with contextlib.redirect_stdout(buf):
    code = sync_items.main(["--only", "auto1", "--root", root, "--nebula-scripts", "/no/such/dir"], call=fake)
out = buf.getvalue()
assert code == 3, f"expected exit 3 when a fix-up reports CHANGED, got {code}"
assert "Book quotes on these items whose words are no longer in the code: fix them in write-back" in out, out
assert out.count(changed_line) == 2, f"expected the CHANGED line once inline and once reprinted, got:\n{out}"
print("ok: CHANGED quotes -> exit 3, heading printed, the line reprinted at the end")

print("-- planted: a CHANGED quote on ANOTHER item is listed apart and does not fail the sync")
root = make_root(entities=[("WORKFLOW_DEFINITION", "auto1_1.json", "{}")])
other_line = ('CHANGED (code no longer has these words; a person or write-back must look): '
              'prd/part-1/y.md: be:entities/WORKFLOW_DEFINITION/someone_else_4.json "their words"')
fake = FakeCall(fixup_overrides={"repoint_quotes.py": (1, f"moved: 0 quotes to the newest export file\n{other_line}", "")})
buf = io.StringIO()
with contextlib.redirect_stdout(buf):
    code = sync_items.main(["--only", "auto1", "--root", root, "--nebula-scripts", "/no/such/dir"], call=fake)
out = buf.getvalue()
assert code == 0, f"expected exit 0 when only another item's quote is CHANGED, got {code}:\n{out}"
assert "not this batch's work" in out and other_line in out, out
print("ok: another item's CHANGED quote -> listed apart, exit 0")

print("-- a failing fix-up prints both stdout and stderr, not just one")
root = make_root(entities=[("WORKFLOW_DEFINITION", "auto1_1.json", "{}")])
fake = FakeCall(fixup_overrides={"one_version.py": (2, "some progress before it gave up", "no folder backend/entities")})
buf = io.StringIO()
with contextlib.redirect_stdout(buf):
    code = sync_items.main(["--only", "auto1", "--root", root, "--nebula-scripts", "/no/such/dir"], call=fake)
out = buf.getvalue()
assert code == 3, f"expected exit 3 when a fix-up exits non-zero, got {code}"
assert "some progress before it gave up" in out, out
assert "no folder backend/entities" in out, "stderr was dropped because stdout was not empty:\n" + out
print("ok: failing fix-up -> both its stdout and its stderr are printed")

print("-- a newly-linked id is reported; one that already had a link row is not")
root = make_root(entities=[("WORKFLOW_DEFINITION", "auto1_1.json", "{}"), ("WORKFLOW_DEFINITION", "auto2_1.json", "{}")],
                  assets=[("link-auto2.json", "auto2", 1)])
fake = FakeCall()
buf = io.StringIO()
with contextlib.redirect_stdout(buf):
    code = sync_items.main(["--only", "auto1,auto2", "--root", root, "--nebula-scripts", "/no/such/dir"], call=fake)
out = buf.getvalue()
assert code == 0, f"expected exit 0, got {code}"
assert "linked to the solution for the first time: auto1" in out, out
assert "auto2" not in out.split("linked to the solution for the first time:")[1].split("\n")[0], out
print("ok: only the id with no earlier link row is reported as newly linked")

print("-- planted: snapshot_entities for id 'tb_email' does not pick up 'tb_email_send_6.json'")
root = make_root(entities=[
    ("WORKFLOW_DEFINITION", "tb_email_1.json", "{}"),
    ("WORKFLOW_DEFINITION", "tb_email_send_6.json", "{}"),
])
entities_root = os.path.join(root, "backend", "entities")
snap = sync_items.snapshot_entities(entities_root, "automation", ["tb_email"])
assert snap["tb_email"] == {"tb_email_1.json"}, f"id 'tb_email' must not match 'tb_email_send_6.json', got {snap}"
print("ok: snapshot_entities matches only '<id>_<digits>.json', not another item's file that starts with the same words")

print("-- planted: a CHANGED quote on 'tb_email_send_6.json' is not mistaken for item 'tb_email's own quote")
root = make_root(entities=[("ENTITY_TYPE", "tb_email_1.json", "{}")])
other_item_line = ('CHANGED (code no longer has these words; a person or write-back must look): '
                    'prd/part-1/z.md: be:entities/ENTITY_TYPE/tb_email_send_6.json "their words"')
fake = FakeCall(fixup_overrides={"repoint_quotes.py": (1, f"moved: 0 quotes to the newest export file\n{other_item_line}", "")})
buf = io.StringIO()
with contextlib.redirect_stdout(buf):
    code = sync_items.main(["--only", "object:tb_email", "--root", root, "--nebula-scripts", "/no/such/dir"], call=fake)
out = buf.getvalue()
assert code == 0, f"expected exit 0 (the quote is on 'tb_email_send', not 'tb_email'), got {code}:\n{out}"
assert "not this batch's work" in out and other_item_line in out, out
print("ok: a quote on 'tb_email_send_6.json' with --only object:tb_email does not force exit 3 (id prefix bug)")

print("-- planted: a read that lags one deploy behind is retried until the new export appears")
root = make_root(entities=[("WORKFLOW_DEFINITION", "auto1_1.json", "{}")])


class LaggingCall(FakeCall):
    """The first N reads of 'auto1' answer ok but write back the SAME old version file,
    exactly like a tenant export pipeline that has not caught up with a deploy yet. Read
    N+1 behaves like FakeCall's normal read and finally writes the new version."""

    def __init__(self, stale_reads):
        super().__init__()
        self.stale_reads = stale_reads
        self.read_attempts = 0

    def __call__(self, args, cwd):
        if "read" in args and "entity" in args:
            self.read_attempts += 1
            if self.read_attempts <= self.stale_reads:
                self.calls.append((list(args), cwd))
                return 0, json.dumps({"data": {"failed": []}}), ""
        return super().__call__(args, cwd)


sleeps = []
# main() does not expose a sleep hook, so call read_kind directly to check the retry mechanics
# (and that it needed no real wall-clock wait when the test supplies its own sleep).
entities_root = os.path.join(root, "backend", "entities")
before = sync_items.snapshot_entities(entities_root, "automation", ["auto1"])
fake2 = LaggingCall(stale_reads=2)
ok, detail, retries, _ = sync_items.read_kind(fake2, "/no/such/nebula.mjs", os.path.join(root, "backend"),
                                               "automation", ["auto1"], entities_root, before,
                                               sleep=lambda s: sleeps.append(s), delays=(1, 1, 1))
assert ok, f"expected the eventual real read to succeed, got ok={ok} detail={detail}"
assert retries == 2, f"expected 2 retries (2 stale reads before the real one), got {retries}"
assert sleeps == [1, 1], f"expected one sleep per stale read, got {sleeps}"
assert os.path.exists(os.path.join(entities_root, "WORKFLOW_DEFINITION", "auto1_2.json")), \
    "the real read's new export file must exist after the retries"
print("ok: planted lag (2 stale reads) -> read_kind retries twice, sleeps twice, and reports the real version")

print("-- planted: a read with genuinely nothing new still returns ok after using up every retry")
root = make_root(entities=[("WORKFLOW_DEFINITION", "auto1_1.json", "{}")])


class NeverChangesCall(FakeCall):
    """Every read answers ok but never writes a new export file -- the honest 'nothing to
    sync' case, not lag. read_kind must not treat exhausting its retries as a failure."""

    def __call__(self, args, cwd):
        if "read" in args and "entity" in args:
            self.calls.append((list(args), cwd))
            return 0, json.dumps({"data": {"failed": []}}), ""
        return super().__call__(args, cwd)


fake3 = NeverChangesCall()
entities_root = os.path.join(root, "backend", "entities")
before = sync_items.snapshot_entities(entities_root, "automation", ["auto1"])
sleeps3 = []
ok, detail, retries, _ = sync_items.read_kind(fake3, "/no/such/nebula.mjs", os.path.join(root, "backend"),
                                               "automation", ["auto1"], entities_root, before,
                                               sleep=lambda s: sleeps3.append(s), delays=(1, 1, 1))
assert ok, f"expected ok even with nothing new, got ok={ok} detail={detail}"
assert retries == 3, f"expected all 3 retries used up, got {retries}"
assert sleeps3 == [1, 1, 1], f"expected one sleep per retry, got {sleeps3}"
assert len(fake3.calls) == 4, f"expected 1 original + 3 retries = 4 calls, got {len(fake3.calls)}"
print("ok: planted no-change -> read_kind uses every retry, still reports ok, costs delays once")

print("-- planted (#783): the tenant reports a higher version than the export on disk")
root = make_root(entities=[("WORKFLOW_DEFINITION", "auto1_43.json", "{}")])


class CachedElsewhereCall(FakeCall):
    """Every read answers ok and names version 45, but writes nothing to backend/entities --
    the 2026-10-27 run, where `entity read` cached v45 in a gitignored folder and the repo
    kept _43."""

    def __call__(self, args, cwd):
        if "read" in args and "entity" in args:
            self.calls.append((list(args), cwd))
            return 0, json.dumps({"data": {"failed": [], "entities": [
                {"entityType": "WORKFLOW_DEFINITION", "id": "auto1", "version": 45}]}}), ""
        return super().__call__(args, cwd)


sync_items.read_kind.__defaults__ = (lambda s: None, (0, 0, 0))  # no real 33s of retry waits
buf_out, buf_err = io.StringIO(), io.StringIO()
with contextlib.redirect_stdout(buf_out), contextlib.redirect_stderr(buf_err):
    code = sync_items.main(["--only", "auto1", "--root", root, "--nebula-scripts", "/no/such/dir"],
                           call=CachedElsewhereCall())
err = buf_err.getvalue()
assert code == 1, f"expected exit 1 when the export did not land, got {code}:\n{buf_out.getvalue()}\n{err}"
assert "version 45" in err and "auto1_43.json (version 43)" in err, err
print("ok: tenant v45, disk _43 -> exit 1, naming both")

root = make_root(entities=[("WORKFLOW_DEFINITION", "auto1_45.json", "{}")])
with contextlib.redirect_stdout(io.StringIO()), contextlib.redirect_stderr(io.StringIO()):
    code = sync_items.main(["--only", "auto1", "--root", root, "--nebula-scripts", "/no/such/dir"],
                           call=CachedElsewhereCall())
assert code == 0, f"expected exit 0 when disk already holds the reported version, got {code}"
print("ok: tenant v45, disk _45 -> exit 0")

print("-- planted (#186): a saved change that is not deployed is named, never a bare 'no change'")


class SavedDraftCall(NeverChangesCall):
    """The tenant's export stays on the deployed version, as a real read does. `opened` is what
    open_workflow answers: the saved version and what is deployed. None means the read fails."""

    def __init__(self, opened):
        super().__init__()
        self.opened = opened

    def __call__(self, args, cwd):
        if "open_workflow" in args:
            self.calls.append((list(args), cwd))
            return (0, json.dumps(self.opened), "") if self.opened else (1, "", "tenant refused")
        return super().__call__(args, cwd)


def sync_with(opened, only="auto1"):
    root = make_root(entities=[("WORKFLOW_DEFINITION", "auto1_4.json", "{}"), ("ENTITY_TYPE", "obj1_1.json", "{}")])
    fake = SavedDraftCall(opened)
    out = io.StringIO()
    with contextlib.redirect_stdout(out):
        code = sync_items.main(["--only", only, "--root", root, "--nebula-scripts", "/no/such/dir"], call=fake)
    return code, out.getvalue(), fake


code, out, _ = sync_with({"version": 6, "deployment": {"status": "DEPLOYED", "definitionVersion": 4}})
assert code == 0, f"a draft only reports, it must not change the exit code, got {code}:\n{out}"
assert "entities +0, -0" in out and "saved version 6 is not deployed (deployed version 4)" in out, out
print("ok: saved v6, deployed v4 -> the line names both, exit 0")

code, out, _ = sync_with({"version": 2, "deployment": {"status": "NOT_DEPLOYED"}})
assert code == 0 and "saved version 2 is not deployed (no deployed version)" in out, out
print("ok: an automation never deployed -> the line says so")

code, out, _ = sync_with({"version": 4, "deployment": {"status": "DEPLOYED", "definitionVersion": 4}})
assert code == 0 and "not deployed" not in out and "not checked" not in out, out
print("ok: saved is the deployed version -> nothing added, a true 'no change'")

code, out, _ = sync_with(None)
assert code == 0 and "saved draft not checked: tenant refused" in out, out
print("ok: the draft read fails -> the line says it was not checked, exit 0")

code, out, fake = sync_with(None, only="obj1")
assert code == 0 and "not checked" not in out and not [c for c in fake.calls if "open_workflow" in c[0]], out
print("ok: an object is not asked about a draft")

print("all 23 tests passed")
