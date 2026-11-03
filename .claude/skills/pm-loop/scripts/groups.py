"""Who answers a question: the groups an app has, and which of them a question goes to.

Every app has two groups: product and engineering. An app adds its own (legal, privacy, design, ...)
and names the people of every group in product-book.json:

    "people": {"product": ["Ana Lima"], "engineering": ["Sam Okoro", "Lee Chen"], "legal": ["Kim Park"]}

A question's `who:` names its groups, the one that answers first: `who: [product, legal]`.
An old free-text `who:` ("product owner with legal") counts by its first word. A first word that
names no group of the app sends the question to product, so no question is left with nobody.

    python3 groups.py --book <book> --who "<name>"     prints the groups that person is in, comma separated
"""
import argparse
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
PLUGIN_SCRIPTS = os.path.normpath(os.path.join(HERE, "..", "..", "..", "scripts"))
if PLUGIN_SCRIPTS not in sys.path:
    sys.path.insert(0, PLUGIN_SCRIPTS)
import settings  # noqa: E402

BUILT_IN = ("product", "engineering")
# first words of an old free-text `who:` that mean an engineer, in any app
ENGINEERING_WORDS = ("engineering", "engineer", "tech", "backend", "frontend")


def load(book):
    """The app's settings, found from the book's folder up."""
    return settings.load(start=book)


def people(s):
    """Group -> the names in it, from product-book.json `people`. Empty when the app names nobody."""
    p = s.get("people") or {}
    return {g: [n.strip() for n in names if n.strip()] for g, names in p.items() if isinstance(names, list)}


def app_groups(s):
    """The groups this app has: the two built in, then the app's own, in the order it lists them."""
    return list(BUILT_IN) + [g for g in people(s) if g not in BUILT_IN]


def question_groups(q, groups):
    """The groups a question goes to, the answering one first. Never empty."""
    who = (q.get("who") or "").strip()
    entries = [e.strip() for e in who.strip("[]").split(",")] if who.startswith("[") else [who]
    out = []
    for e in entries:
        first = (re.findall(r"[a-z]+", e.lower()) or [""])[0]
        g = "engineering" if first in ENGINEERING_WORDS else first
        if g in groups and g not in out:
            out.append(g)
    return out or ["product"]


def may_answer(s, q, who):
    """None when `who` may answer the question, else the reason they may not.
    With no `people` in product-book.json, anyone may answer, as before groups existed."""
    p = people(s)
    if not any(p.values()):
        return None
    qg = question_groups(q, app_groups(s))
    if any(who.strip() in p.get(g, []) for g in qg):
        return None
    return f"{who.strip()} is not in the {' or '.join(qg)} group in product-book.json 'people'"


def groups_of_person(s, who):
    """The groups a person is in, in the app's order."""
    p = people(s)
    return [g for g in app_groups(s) if who.strip() in p.get(g, [])]


def main(argv=None):
    ap = argparse.ArgumentParser(description="Print the groups one person is in.")
    ap.add_argument("--book", required=True)
    ap.add_argument("--who", required=True)
    a = ap.parse_args(argv)
    print(",".join(groups_of_person(load(a.book), a.who)))


if __name__ == "__main__":
    main()
