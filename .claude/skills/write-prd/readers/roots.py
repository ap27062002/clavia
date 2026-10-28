"""The code roots in inventory.json's `sources`: how a reader writes them and how a step reads them.

Every reader writes each `sources[].root` relative to the folder inventory.json lands in
(`relative_roots`). Every step that reads an inventory finds a root with `find_root`.

    sys.path.insert(0, "<plugin>/skills/write-prd/readers")
    import roots
"""
import os
import subprocess


def relative_roots(inv, out_dir):
    """Write each code root relative to the folder inventory.json lands in.

    An absolute root names the machine that made it, so the inventory stopped working the moment
    it was read anywhere else: on a worktree of the same repo every alias failed to resolve and
    check-today reported every source as a missing file. A relative root travels.
    A root on another drive (no relative path to it) is left absolute.
    """
    for s in inv.get("sources", []):
        root = s.get("root")
        if not root or not os.path.isabs(root):
            continue
        try:
            rel = os.path.relpath(root, os.path.abspath(out_dir))
        except ValueError:
            continue
        if rel != os.curdir and not rel.startswith(os.pardir + os.sep) and rel != os.pardir:
            rel = os.path.join(os.curdir, rel)
        s["root"] = rel


def find_root(root, inv_dir="."):
    """The folder a `sources[].root` names. A relative root is read from inventory.json's folder.

    An inventory written before roots were relative holds an absolute path, often inside a worktree
    that was removed when its run ended. Such a root is looked for in this checkout instead: the
    longest end of the path that is a folder under `git rev-parse --show-toplevel`.
    """
    root = os.path.expanduser(root)
    if not os.path.isabs(root):
        return os.path.normpath(os.path.join(inv_dir, root))
    if os.path.isdir(root):
        return root
    top = subprocess.run(["git", "-C", os.path.abspath(inv_dir), "rev-parse", "--show-toplevel"],
                         capture_output=True, text=True)
    if top.returncode != 0:
        return root
    parts = root.strip(os.sep).split(os.sep)
    for i in range(len(parts)):
        found = os.path.join(top.stdout.strip(), *parts[i:])
        if os.path.isdir(found):
            return found
    return root
