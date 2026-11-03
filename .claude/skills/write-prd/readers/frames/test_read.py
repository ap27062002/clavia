#!/usr/bin/env python3
"""Tests for the frames reader. It reads the fixtures in fixtures/.

    python3 <plugin>/skills/write-prd/readers/frames/test_read.py

fixtures/figma/demo-file.json is a small Figma REST export.
fixtures/eye/email-list.json is the by-eye shape.
Prints one ok line per test. Exits 1 on the first failure.
Python 3 standard library only.
"""
import json
import os
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
SKILL = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, os.path.join(SKILL, "book", "scripts"))
sys.path.insert(0, os.path.dirname(HERE))

from ids import FULL, shape  # noqa: E402
from parse import SRC  # noqa: E402
from roots import find_root  # noqa: E402

READ = os.path.join(HERE, "read.py")
FIXTURES = os.path.join(HERE, "fixtures")
CONFIG = os.path.join(HERE, "config.example.json")
# The keys CONTRACT.md lists for inventory.json.
CONTRACT_KEYS = ["stack", "made_at", "sources", "things", "actions", "screen_controls", "automations", "kinds",
                 "json_id_paths"]


def run(out, config=CONFIG):
    cmd = [sys.executable, READ, FIXTURES, "--out", out]
    if config:
        cmd += ["--config", config]
    done = subprocess.run(cmd, capture_output=True, text=True)
    if done.returncode != 0:
        fail(f"reader failed:\n{done.stdout}\n{done.stderr}")
    with open(os.path.join(out, "inventory.json")) as fh:
        inv = json.load(fh)
    with open(os.path.join(out, "frames.md")) as fh:
        text = fh.read()
    return inv, text, done.stdout


def fail(msg):
    print(f"FAIL {msg}")
    sys.exit(1)


def check(cond, msg):
    if not cond:
        fail(msg)


def by_id(rows):
    return {r["id"]: r for r in rows}


# A screen a PM wrote in words, read by eye: a playbook with sections and clauses, and a delete pop-up.
PLAYBOOK = {"read_by": "eye", "file": "playbook", "frames": [
    {"id": "img-01", "name": "Playbook", "nodes": [
        {"id": "img-01.1", "type": "button", "text": "Add clause"},
        {"id": "img-01.2", "type": "button", "text": "Add section"},
        {"id": "img-01.3", "type": "button", "text": "Reorder sections"},
        {"id": "img-01.4", "type": "button", "text": "Delete section", "goes_to": "img-02"},
        {"id": "img-01.5", "type": "button", "text": "Save changes"}]},
    {"id": "img-02", "name": "Delete section pop-up", "nodes": [
        {"id": "img-02.1", "type": "button", "text": "Delete"},
        {"id": "img-02.2", "type": "button", "text": "Cancel"}]}]}


def words_screens(tmp):
    """Each Add control makes its own action on the thing it names, and a pop-up is a screen about
    a thing, not a thing of its own."""
    src = os.path.join(tmp, "words")
    os.makedirs(src)
    with open(os.path.join(src, "playbook.json"), "w") as fh:
        json.dump(PLAYBOOK, fh)
    done = subprocess.run([sys.executable, READ, src, "--out", os.path.join(tmp, "words-out")], capture_output=True, text=True)
    check(done.returncode == 0, f"reader failed on screens written in words: {done.stderr}")
    with open(os.path.join(tmp, "words-out", "inventory.json")) as fh:
        inv = json.load(fh)
    actions, controls = by_id(inv["actions"]), by_id(inv["screen_controls"])
    check(set(actions) == {"clause.create", "section.create", "section.reorder", "section.delete", "playbook.update"},
          f"actions from screens in words: {sorted(actions)}")
    check(controls["screen.delete-section-pop-up.delete"]["calls"] == "section.delete",
          "the pop-up's Delete button is the same action as Delete section")
    check(by_id(inv["screens"])["screen.delete-section-pop-up"]["thing"] == "section", "the pop-up is about a section")
    check(sorted(t["id"] for t in inv["things"]) == ["clause", "playbook", "section"]
          and inv["gaps"]["things_guessed"] == ["clause", "playbook", "section"],
          f"things from screens in words, each guessed so the planner asks: {inv['things']}")
    print("ok screens written in words: one action per Add control, and a pop-up is a screen, not a thing")


def main():
    tmp = tempfile.mkdtemp(prefix="frames-test-")
    try:
        inv, text, stdout = run(os.path.join(tmp, "a"))
        tests(inv, text, stdout, tmp)
        words_screens(tmp)
    finally:
        shutil.rmtree(tmp)
    print("all ok")


def tests(inv, text, stdout, tmp):
    screens = by_id(inv["screens"])
    controls = by_id(inv["screen_controls"])
    things = by_id(inv["things"])
    actions = by_id(inv["actions"])
    gaps = inv["gaps"]

    for k in CONTRACT_KEYS:
        check(k in inv, f"inventory has no {k}")
    check(inv["stack"] == "frames", "stack is not frames")
    check(inv["sources"] == [{"root": ".", "kind": "frames", "alias": "fig"}], f"sources: {inv['sources']}")
    check({(i["file"], i["read_by"]) for i in inv["inputs"]}
          == {("figma/demo-file.json", "figma"), ("eye/email-list.json", "eye")}, f"inputs: {inv['inputs']}")
    print("ok every key CONTRACT.md lists is there")

    want_screens = {"screen.campaign-list", "screen.campaign-editor", "screen.delete-campaign-dialog",
                    "screen.email-list"}
    check(set(screens) == want_screens, f"screens: {sorted(screens)}")
    check(screens["screen.email-list"]["read_by"] == "eye", "email list not read by eye")
    check(screens["screen.campaign-list"]["frame"] == "demo-file/1:2", "frame ref of campaign list")
    print("ok screens")

    want_controls = {
        "screen.campaign-list.new-campaign": "campaign.create",
        "screen.campaign-list.delete": "campaign.delete",
        "screen.campaign-list.open": "opens screen.campaign-editor",
        "screen.campaign-editor.save": "campaign.update",
        "screen.campaign-editor.archive-campaign": "campaign.archive",
        "screen.campaign-editor.send-test-email": "campaign.send",
        "screen.campaign-editor.help": "unknown",
        "screen.delete-campaign-dialog.delete-campaign": "campaign.delete",
        "screen.delete-campaign-dialog.cancel": "no action: closes or leaves the screen",
        "screen.email-list.new-email": "email.create",
        "screen.email-list.duplicate": "email.copy",
        "screen.email-list.approve": "email.approve",
        "screen.email-list.back": "no action: closes or leaves the screen",
    }
    got = {c: controls[c]["calls"] for c in controls}
    check(got == want_controls, f"controls: {json.dumps(got, indent=1)}")
    check("Hidden" not in text, "a hidden node was read")
    print("ok controls and what each calls")

    check(controls["screen.campaign-list.open"]["calls"] == "opens screen.campaign-editor", "Open is not navigation")
    check(not any(r["ref"] == "screen.campaign-list.open" for a in actions.values() for r in a["started_from"]),
          "Open starts an action")
    print("ok Open is a navigation control with no action")

    check(controls["screen.campaign-editor.help"]["calls"] == "unknown", "Help calls something")
    check("campaign.cancel" not in actions, "a lone Cancel made an action")
    check(gaps["controls_no_action"] == ["screen.campaign-editor.help"],
          f"controls_no_action: {gaps['controls_no_action']}")
    print("ok Help has calls unknown and is in gaps")

    check(set(things) == {"campaign", "email"}, f"things: {sorted(things)}")
    check(things["campaign"]["guessed"] is False, "campaign should not be guessed (config names it)")
    check(things["email"]["guessed"] is True, "email should be guessed")
    check(screens["screen.delete-campaign-dialog"]["thing"] == "campaign", "dialog frame thing")
    check(gaps["things_guessed"] == ["email"], f"things_guessed: {gaps['things_guessed']}")
    check(gaps["read_by_eye"] == ["screen.email-list"], f"read_by_eye: {gaps['read_by_eye']}")
    check(gaps["frames_no_thing"] == [], f"frames_no_thing: {gaps['frames_no_thing']}")
    print("ok config maps the dialog frame to campaign, guessed false")

    for aid in ("campaign.create", "campaign.delete", "campaign.update", "campaign.archive", "campaign.send",
                "email.create", "email.copy", "email.approve"):
        check(aid in actions, f"no action {aid}")
    check(actions["campaign.send"]["verb"] == "domain", "send verb")
    check(actions["campaign.delete"]["verb"] == "delete", "delete verb")
    refs = [r["ref"] for r in actions["campaign.delete"]["started_from"]]
    check(refs == ["screen.campaign-list.delete", "screen.delete-campaign-dialog.delete-campaign"],
          f"campaign.delete started_from: {refs}")
    print("ok actions, and two controls merged into one campaign.delete")

    # every id passes ids.FULL with the right shape
    want_shape = [(screens, "screen"), (controls, "control"), (things, "thing"), (actions, "action")]
    for rows, sh in want_shape:
        for i in rows:
            check(FULL.match(i) and shape(i) == sh, f"{i} is not a {sh} id (got {shape(i)})")
    for a in actions.values():
        check(a["thing"] in things, f"{a['id']} names a thing that is not in things")
    print("ok every id passes ids.FULL with the right shape")

    # every source quote is on its line, whole, and parses with parse.SRC
    lines = text.split("\n")
    sources = [r["source"] for k in ("screens", "screen_controls", "screen_texts", "things", "actions")
               for r in inv[k]]
    sources += [s["source"] for a in inv["actions"] for s in a["started_from"]]
    for src in sources:
        m = SRC.fullmatch(src)
        check(m, f"source does not parse: {src}")
        alias, path, quote = m.groups()
        check(alias == "fig" and path == "frames.md", f"source alias or path: {src}")
        check(quote in lines, f"quote is not one whole line of frames.md: {src}")
    print(f"ok {len(sources)} source quotes are whole lines of frames.md")

    check('"' not in text, "frames.md has a double quote")
    check(all(ln.startswith("#") or not ln for ln in lines[:5]), "header lines are not first")
    check("demo-file/2:2 text: Edit Spring launch" in lines, "quotes not dropped from screen text")
    print("ok frames.md has no double quote")

    inv2, text2, _ = run(os.path.join(tmp, "a"))
    inv.pop("made_at"), inv2.pop("made_at")
    check(inv == inv2, "two runs give different inventories")
    check(text == text2, "two runs give different frames.md")
    print("ok two runs give the same output except made_at")

    inv3, _, _ = run(os.path.join(tmp, "c"), config=None)
    things3 = by_id(inv3["things"])
    check("delete-campaign" not in things3 and things3["campaign"]["guessed"] is True,
          f"without config the dialog frame is about a guessed campaign, not a 'delete-campaign' thing: {sorted(things3)}")
    print("ok without a config every thing is guessed")

    check("screens 4" in stdout and "gaps:" in stdout, f"printed counts: {stdout}")
    print("ok prints counts and gaps")

    roots_travel(tmp)


def roots_travel(tmp):
    moved = os.path.join(tmp, "moved")
    shutil.copytree(os.path.join(tmp, "a"), moved)
    with open(os.path.join(moved, "inventory.json")) as fh:
        root = json.load(fh)["sources"][0]["root"]
    check(os.path.isfile(os.path.join(find_root(root, moved), "frames.md")),
          f"the root {root} does not resolve from a moved copy of the inventory's folder")
    print("ok the root is relative, so a moved inventory still finds frames.md")

    repo_b = os.path.join(tmp, "worktree-b")
    os.makedirs(os.path.join(repo_b, "prd-work", "frames"))
    subprocess.run(["git", "init", "-q", repo_b], check=True)
    gone = os.path.join(tmp, "worktree-a", "prd-work", "frames")
    found = find_root(gone, os.path.join(repo_b, "prd-work"))
    check(found == os.path.join(subprocess.run(["git", "-C", repo_b, "rev-parse", "--show-toplevel"],
                                               capture_output=True, text=True).stdout.strip(), "prd-work", "frames"),
          f"an absolute root from a removed worktree is not found in this checkout: {found}")
    check(find_root("./frames", os.path.join(repo_b, "prd-work")) == os.path.join(repo_b, "prd-work", "frames"),
          "a relative root is not read from the inventory's folder")
    print("ok an absolute root from a removed worktree is found again under git rev-parse --show-toplevel")


if __name__ == "__main__":
    main()
