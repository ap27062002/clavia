#!/usr/bin/env python3
"""Open a feature's edge questions and tickets: move its depth from small to full.

    python3 open_edge.py <book> --feature feat.<page>

/next-step asks this once a feature at depth small has no main gap left and no open main question
(levels.py, features_ready_for_edge). Anyone running it may say yes. The script writes the depth in
both places that hold it, the feature page's front matter and its row in part-0-front/features.md,
and nothing else. It refuses a feature that is not at depth small.
"""
import argparse
import glob
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import md  # noqa: E402

FEATURES_PAGE = os.path.join("part-0-front", "features.md")


class Refused(Exception):
    pass


def feature_page(book, feature):
    for path in glob.glob(os.path.join(book, "**", "feature-*.md"), recursive=True):
        with open(path) as f:
            text = f.read()
        if md.front_matter(text).get("id") == feature:
            return path, text
    raise Refused(f"no feature page has id {feature}")


def open_edge(book, feature, to="full"):
    """Set the feature's depth to `to` on its page and in features.md. Returns the files written."""
    path, text = feature_page(book, feature)
    if (md.front_matter(text).get("depth") or "").strip() != "small":
        raise Refused(f"{feature} is not at depth small, so its edge is already open")
    new_text, n = re.subn(r"^depth: small$", f"depth: {to}", text, count=1, flags=re.M)
    if not n:
        raise Refused(f"{os.path.relpath(path, book)} has no 'depth: small' line in its front matter")
    written = [path]
    with open(path, "w") as f:
        f.write(new_text)
    front = os.path.join(book, FEATURES_PAGE)
    if os.path.exists(front):
        with open(front) as f:
            lines = f.read().split("\n")
        for i, line in enumerate(lines):
            cells = line.split("|")
            if len(cells) > 4 and cells[1].strip() == feature and cells[4].strip() == "small":
                cells[4] = f" {to} "
                lines[i] = "|".join(cells)
                with open(front, "w") as f:
                    f.write("\n".join(lines))
                written.append(front)
                break
    return written


def main(argv=None):
    ap = argparse.ArgumentParser(description="Move a feature from depth small to full.")
    ap.add_argument("book")
    ap.add_argument("--feature", required=True)
    a = ap.parse_args(argv)
    try:
        written = open_edge(a.book, a.feature)
    except Refused as e:
        print(f"refused: {e}")
        return 1
    for p in written:
        print(f"wrote {os.path.relpath(p, a.book)}: {a.feature} depth full")
    return 0


if __name__ == "__main__":
    sys.exit(main())
