#!/usr/bin/env python3
"""Reader for a new app that has design frames and no code yet.

    python3 <plugin>/skills/write-prd/readers/frames/read.py <frames-dir> --out <dir> [--config <file>]

Reads every *.json file under <frames-dir> (sub folders too) and writes two
files into <dir>:

- frames.md: one plain line per screen, control and piece of screen text.
- inventory.json: the shape of CONTRACT.md. Every source points at a line
  of frames.md.

A json file is one of two shapes:

1. A Figma REST export: GET /v1/files/:key ({"document": ...}) or
   GET /v1/files/:key/nodes ({"nodes": {"<id>": {"document": ...}}}).
2. The by-eye shape, written by an agent that looked at PNG images:
   {"read_by": "eye", "file": ..., "frames": [{"id", "name", "image", "nodes": [...]}]}.

A frame shows what a screen offers, not what happens. So every thing and
action here is a guess from words on the screen, and says so.

Settings come from --config, else <dir>/config.json. Both are optional.
Python 3 standard library only.
"""
import argparse
import datetime
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "book", "scripts"))
sys.path.insert(0, os.path.dirname(HERE))

from ids import FULL, RESERVED, shape, slug  # noqa: E402
from roots import relative_roots  # noqa: E402

ALIAS = "fig"
FRAMES_FILE = "frames.md"

# A node whose name holds one of these words is a control.
CONTROL_WORDS = re.compile(
    r"\b(button|btn|link|menu[ -]item|tab|toggle|switch|checkbox|radio|select|dropdown|input|text field)\b", re.I)
# The control type each word stands for.
CONTROL_TYPE = {
    "button": "button", "btn": "button", "link": "link", "menu item": "menu-item", "menu-item": "menu-item",
    "tab": "tab", "toggle": "toggle", "switch": "toggle", "checkbox": "checkbox", "radio": "checkbox",
    "select": "select", "dropdown": "select", "input": "input", "text field": "input",
}
EYE_CONTROLS = ("button", "link", "menu-item", "tab", "toggle", "checkbox", "input", "select")

# First word of a label -> the verb of the action it starts.
CORE_VERBS = {
    "delete": "delete", "remove": "delete",
    "archive": "archive",
    "restore": "restore", "unarchive": "restore",
    "copy": "copy", "duplicate": "copy", "clone": "copy",
    "move": "move",
    "merge": "merge",
    "new": "create", "create": "create", "add": "create",
    "edit": "update", "save": "update", "rename": "update", "update": "update",
}
# Other first words that start an action of their own (verb "domain").
DOMAIN_VERBS = {
    "send", "approve", "reject", "publish", "unpublish", "schedule", "export", "import", "invite", "activate",
    "deactivate", "pause", "resume", "cancel", "submit", "assign", "share", "test", "preview", "upload",
    "download", "sync", "run", "reorder",
}
# Verbs whose label names the thing they act on: "Add clause" on a Playbook frame adds a clause, not a
# playbook. When the rest of such a label names no known thing, it becomes a guessed thing of its own,
# listed in gaps.things_guessed, so the planner asks about it instead of folding it into the frame.
OBJECT_VERBS = {"create", "delete", "archive", "restore", "copy", "move", "merge", "reorder"}
# A label that is only one of these closes or leaves the screen. It starts no action.
CLOSE_WORDS = {"cancel", "close", "back", "done", "ok", "dismiss"}
# Words cut from a frame name to guess its thing.
FRAME_WORDS = {"list", "detail", "details", "editor", "edit", "new", "create", "page", "view", "settings",
               "overview", "dialog", "modal", "screen", "pop", "up", "popup", "confirm", "confirmation",
               "drawer", "sheet", "panel"}
# Words skipped after the verb before the rest of a label is matched to a thing.
SKIP_AFTER_VERB = {"a", "an", "the", "this", "all", "selected", "new"}


def clean(text):
    """One line of plain text: no double quotes, no table bars, single spaces."""
    text = str(text).replace('"', "").replace("|", "/")
    return re.sub(r"\s+", " ", text).strip()


def singular(word):
    """campaigns -> campaign. Short words and words ending in ss stay."""
    if len(word) > 3 and word.endswith("s") and not word.endswith("ss"):
        return word[:-1]
    return word


def is_thing(i):
    return bool(i) and FULL.match(i) is not None and shape(i) == "thing"


def load_config(args):
    path = args.config
    if not path:
        cand = os.path.join(args.out, "config.json")
        if os.path.exists(cand):
            path = cand
    cfg = {"file_key": {}, "frame_things": {}}
    if path:
        with open(path) as fh:
            for k, v in json.load(fh).items():
                if not k.startswith("_"):
                    cfg[k] = v
    return cfg


class Reader:
    def __init__(self, frames_dir, out_dir, cfg):
        self.frames_dir = os.path.abspath(frames_dir)
        self.out_dir = os.path.abspath(out_dir)
        self.cfg = cfg
        self.lines = []        # lines of frames.md
        self.inputs = []
        self.screens = []      # one dict per frame, in read order
        self.skipped = []      # json files that are neither shape

    # ---- frames.md ----

    def add_line(self, text):
        """Add one line to frames.md and return its source string."""
        self.lines.append(text)
        return f'{ALIAS}:{FRAMES_FILE} "{text}"'

    @staticmethod
    def header():
        return [
            "# Frames: what each design frame shows, one node per line.",
            "# Made by: python3 <plugin>/skills/write-prd/readers/frames/read.py <frames-dir> --out <dir>",
            "# Each line is <file key>/<node id> <type>: <words>. Type is frame, a control type, or text.",
            "# Sources in inventory.json point at these lines. Do not edit this file by hand.",
            "",
        ]

    # ---- reading files ----

    def json_files(self):
        found = []
        for root, dirs, files in os.walk(self.frames_dir):
            dirs[:] = sorted(d for d in dirs if os.path.abspath(os.path.join(root, d)) != self.out_dir)
            for f in files:
                if f.endswith(".json"):
                    found.append(os.path.join(root, f))
        return sorted(found, key=lambda p: os.path.relpath(p, self.frames_dir))

    def file_key(self, stem):
        key = self.cfg.get("file_key")
        if isinstance(key, str) and key:
            return clean(key).replace(" ", "-")
        if isinstance(key, dict) and key.get(stem):
            return clean(key[stem]).replace(" ", "-")
        return clean(stem).replace(" ", "-")

    def read_all(self):
        for path in self.json_files():
            rel = os.path.relpath(path, self.frames_dir)
            stem = os.path.splitext(os.path.basename(path))[0]
            with open(path) as fh:
                try:
                    data = json.load(fh)
                except ValueError:
                    self.skipped.append(rel)
                    continue
            if not isinstance(data, dict):
                self.skipped.append(rel)
            elif data.get("read_by") == "eye":
                key = slug(data.get("file") or stem)
                self.inputs.append({"file": rel, "file_key": key, "read_by": "eye"})
                self.read_eye(data, key)
            elif "document" in data or "nodes" in data:
                key = self.file_key(stem)
                self.inputs.append({"file": rel, "file_key": key, "read_by": "figma"})
                self.read_figma(data, key)
            else:
                self.skipped.append(rel)

    # ---- Figma REST export ----

    def read_figma(self, data, key):
        roots = []
        if "document" in data:
            roots.append(data["document"])
        for nid in sorted(data.get("nodes") or {}):
            doc = (data["nodes"][nid] or {}).get("document")
            if doc:
                roots.append(doc)
        frames = []
        for root in roots:
            self.find_frames(root, None, frames)
        # every node id inside a frame -> that frame's id, so a link to any node finds its screen
        owner = {}
        for f in frames:
            for n in walk(f):
                owner.setdefault(n.get("id"), f.get("id"))
        for f in frames:
            screen = {"file": key, "node": f.get("id"), "name": clean(f.get("name", "")), "read_by": "figma",
                      "controls": [], "texts": []}
            for child in f.get("children") or []:
                self.read_node(child, key, owner, screen)
            self.screens.append(screen)

    def find_frames(self, node, parent_type, out):
        if node.get("visible") is False:
            return
        t = node.get("type")
        if t == "FRAME" and parent_type in (None, "CANVAS", "SECTION"):
            out.append(node)
            return
        if t in ("DOCUMENT", "CANVAS", "SECTION"):
            for child in node.get("children") or []:
                self.find_frames(child, t, out)

    def read_node(self, node, key, owner, screen):
        if node.get("visible") is False:
            return
        name = node.get("name") or ""
        m = CONTROL_WORDS.search(name)
        if m or own_link(node):
            target = link_of(node)
            ctype = CONTROL_TYPE[re.sub(r"\s+", " ", m.group(1).lower())] if m else "button"
            label = node.get("characters") if node.get("type") == "TEXT" else first_text(node)
            screen["controls"].append({"node": node.get("id"), "type": ctype, "label": clean(label or name),
                                       "goes_to": owner.get(target) if target else None})
            return
        if node.get("type") == "TEXT":
            words = clean(node.get("characters", ""))
            if words:
                screen["texts"].append({"node": node.get("id"), "text": words})
            return
        for child in node.get("children") or []:
            self.read_node(child, key, owner, screen)

    # ---- by-eye shape ----

    def read_eye(self, data, key):
        ids = {f.get("id") for f in data.get("frames") or []}
        for f in data.get("frames") or []:
            screen = {"file": key, "node": f.get("id"), "name": clean(f.get("name", "")), "read_by": "eye",
                      "image": f.get("image"), "controls": [], "texts": []}
            for n in f.get("nodes") or []:
                t = (n.get("type") or "").lower()
                words = clean(n.get("text", ""))
                if t in EYE_CONTROLS:
                    goes = n.get("goes_to")
                    screen["controls"].append({"node": n.get("id"), "type": t, "label": words,
                                               "goes_to": goes if goes in ids else None})
                elif t == "text" and words:
                    screen["texts"].append({"node": n.get("id"), "text": words})
            self.screens.append(screen)

    # ---- inventory ----

    def guess_thing(self, name):
        """'Campaign list' -> campaign. A verb at the front is cut too: the 'Delete section pop-up'
        frame is about a section."""
        words = slug(name).split("-")
        while words and (words[0] in CORE_VERBS or words[0] in DOMAIN_VERBS):
            words = words[1:]
        words = [w for w in words if w not in FRAME_WORDS]
        if words:
            words[-1] = singular(words[-1])
        return "-".join(words)

    def run(self):
        self.read_all()
        frame_things = {k: v for k, v in (self.cfg.get("frame_things") or {}).items()}

        # screen ids, frames.md lines, and the thing of each frame
        used = {}
        for s in self.screens:
            base = slug(s["name"])
            used[base] = used.get(base, 0) + 1
            s["slug"] = base if used[base] == 1 else f"{base}-{used[base]}"
            s["id"] = f"screen.{s['slug']}"
            s["ref"] = f"{s['file']}/{s['node']}"
            s["source"] = self.add_line(f"{s['ref']} frame: {s['name']}")
            for c in s["controls"]:
                c["ref"] = f"{s['file']}/{c['node']}"
                c["source"] = self.add_line(f"{c['ref']} {c['type']}: {c['label']}")
            for t in s["texts"]:
                t["source"] = self.add_line(f"{s['file']}/{t['node']} text: {t['text']}")
            given = frame_things.get(s["name"]) or frame_things.get(s["slug"])
            if given:
                s["thing"], s["guessed"] = given, False
            else:
                s["thing"], s["guessed"] = self.guess_thing(s["name"]), True
            if not is_thing(s["thing"]) or s["thing"].split(".")[0] in RESERVED:
                s["thing"] = None

        things = {}
        for s in sorted(self.screens, key=lambda s: s["id"]):
            if not s["thing"]:
                continue
            row = things.get(s["thing"])
            if row is None:
                things[s["thing"]] = {"id": s["thing"], "table": None, "source": s["source"], "guessed": s["guessed"]}
            elif not s["guessed"] and row["guessed"]:
                row.update(source=s["source"], guessed=False)

        by_node = {(s["file"], s["node"]): s for s in self.screens}
        controls, actions, texts = [], {}, []
        for s in self.screens:
            seen = {}
            for c in s["controls"]:
                base = f"{s['id']}.{slug(c['label'])}"
                seen[base] = seen.get(base, 0) + 1
                cid = base if seen[base] == 1 else f"{base}-{seen[base]}"
                target = by_node.get((s["file"], c["goes_to"])) if c["goes_to"] else None
                aid = self.action_of(c["label"], s["thing"], things, c["source"])
                if aid:
                    calls = aid
                elif re.sub(r"[^a-z]", "", c["label"].lower()) in CLOSE_WORDS:
                    calls = "no action: closes or leaves the screen"
                elif target:
                    calls = f"opens {target['id']}"
                else:
                    calls = "unknown"
                row = {"id": cid, "label": c["label"], "type": c["type"], "calls": calls, "event": "click",
                       "screen": s["id"], "frame": s["ref"], "node": c["ref"], "read_by": s["read_by"],
                       "source": c["source"]}
                if target:
                    row["opens"] = target["id"]
                controls.append(row)
                if aid:
                    thing, word = aid.split(".")
                    verb = word if word in CORE_VERBS.values() else "domain"
                    a = actions.setdefault(aid, {"id": aid, "thing": thing, "verb": verb, "started_from": []})
                    a["started_from"].append({"kind": "screen", "ref": cid, "source": c["source"]})
            for t in s["texts"]:
                texts.append({"screen": s["id"], "text": t["text"], "source": t["source"]})

        for a in actions.values():
            a["started_from"].sort(key=lambda r: r["ref"])
            a["source"] = a["started_from"][0]["source"]

        screens = [{"id": s["id"], "name": s["name"], "frame": s["ref"], "read_by": s["read_by"],
                    "thing": s["thing"], "source": s["source"], **({"image": s["image"]} if s.get("image") else {})}
                   for s in self.screens]
        controls.sort(key=lambda r: r["id"])
        return {
            "stack": "frames",
            "made_at": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
            "sources": [{"root": self.out_dir, "kind": "frames", "alias": ALIAS}],
            "inputs": sorted(self.inputs, key=lambda r: r["file"]),
            "screens": sorted(screens, key=lambda r: r["id"]),
            "things": sorted(things.values(), key=lambda r: r["id"]),
            "actions": sorted(actions.values(), key=lambda r: r["id"]),
            "screen_controls": controls,
            "screen_texts": sorted(texts, key=lambda r: r["screen"]),
            "automations": [],
            "kinds": [],
            "json_id_paths": [],
            "gaps": {
                "controls_no_action": sorted(c["id"] for c in controls if c["calls"] == "unknown"),
                "things_guessed": sorted(t["id"] for t in things.values() if t["guessed"]),
                "frames_no_thing": sorted(s["id"] for s in self.screens if not s["thing"]),
                "read_by_eye": sorted(s["id"] for s in self.screens if s["read_by"] == "eye"),
                "files_skipped": sorted(self.skipped),
            },
        }

    def action_of(self, label, frame_thing, things, source=None):
        """The action id a control label starts, or None.

        The first word must be a verb word. The thing is the rest of the label
        when that names a known thing ("Archive campaign"), else the frame's thing.
        For a verb in OBJECT_VERBS, a rest that names no known thing is added to `things` as a guessed
        thing ("Add clause" -> clause.create).
        """
        words = re.findall(r"[a-z0-9]+", label.lower())
        if not words:
            return None
        first = words[0]
        if first in CORE_VERBS:
            word = CORE_VERBS[first]
        elif first in DOMAIN_VERBS:
            word = first
        else:
            return None
        rest = words[1:]
        if not rest and first in CLOSE_WORDS:
            return None          # a lone "Cancel" closes a dialog; "Cancel order" is an action
        while rest and rest[0] in SKIP_AFTER_VERB:
            rest = rest[1:]
        thing = frame_thing
        if rest:
            whole = "-".join(rest)
            one = "-".join(rest[:-1] + [singular(rest[-1])])
            known = next((cand for cand in (whole, one) if cand in things), None)
            if known:
                thing = known
            elif word in OBJECT_VERBS and len(rest) <= 2 and is_thing(one) and one.split("-")[0] not in RESERVED:
                things[one] = {"id": one, "table": None, "source": source, "guessed": True}
                thing = one
        if not thing:
            return None
        aid = f"{thing}.{word}"
        return aid if FULL.match(aid) and shape(aid) == "action" else None


def walk(node):
    yield node
    for child in node.get("children") or []:
        yield from walk(child)


def own_link(node):
    """The node this node's own prototype link goes to, or None."""
    if node.get("transitionNodeID"):
        return node["transitionNodeID"]
    for r in node.get("reactions") or []:
        for a in [r.get("action")] + list(r.get("actions") or []):
            if a and a.get("destinationId"):
                return a["destinationId"]
    return None


def link_of(node):
    """The node a control's prototype link goes to. The link may sit on a node inside the control."""
    for n in walk(node):
        if own_link(n):
            return own_link(n)
    return None


def first_text(node):
    for n in walk(node):
        if n.get("type") == "TEXT" and clean(n.get("characters", "")):
            return n["characters"]
    return None


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("frames_dir", help="folder with the frame json files (Figma export or by-eye shape)")
    ap.add_argument("--out", required=True, help="folder to write frames.md and inventory.json into")
    ap.add_argument("--config", help="config file (see config.example.json)")
    args = ap.parse_args()
    cfg = load_config(args)
    reader = Reader(args.frames_dir, args.out, cfg)
    inv = reader.run()
    os.makedirs(args.out, exist_ok=True)
    with open(os.path.join(args.out, FRAMES_FILE), "w") as fh:
        fh.write("\n".join(reader.header() + reader.lines) + "\n")
    path = os.path.join(args.out, "inventory.json")
    relative_roots(inv, args.out)
    with open(path, "w") as fh:
        json.dump(inv, fh, indent=1, ensure_ascii=False)
        fh.write("\n")
    print(f"wrote {path} and {FRAMES_FILE}")
    print(", ".join(f"{k} {len(inv[k])}" for k in ("screens", "things", "actions", "screen_controls", "screen_texts")))
    g = inv["gaps"]
    print(f"gaps: {len(g['controls_no_action'])} controls with no action, {len(g['things_guessed'])} things guessed, "
          f"{len(g['frames_no_thing'])} frames with no thing, {len(g['read_by_eye'])} screens read by eye "
          f"(check each against its image), {len(g['files_skipped'])} files skipped")


if __name__ == "__main__":
    main()
