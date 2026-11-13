"""Read an app's product-book.json, the one file that holds everything app-specific.

Every skill in this plugin is app-free. Anything that differs between apps (the app's name,
its folders, its reference docs, its Atlas ids) lives in `product-book.json` at the root of
the app's repo. Skills and scripts read it through this file only.

Use from Python:

    sys.path.insert(0, str(Path(__file__).resolve().parents[N] / "scripts"))
    import settings
    s = settings.load()                 # finds product-book.json from the current folder up
    s.get("atlas.team_id")              # None when it is not set
    s.need("atlas.team_id")             # stops with a plain error when it is not set
    s.folder("book")                    # absolute path of the book folder

Use from the shell:

    python3 <plugin>/scripts/settings.py get atlas.team_id
    python3 <plugin>/scripts/settings.py show

The shape of the file is in SETTINGS.md at the plugin root.
"""

import copy
import json
import os
import sys
from pathlib import Path

FILE_NAME = "product-book.json"
ENV_VAR = "PRODUCT_BOOK_SETTINGS"  # a path to the file, to skip the search

# Used when the app's file leaves a key out. Atlas ids have no defaults: they differ per team.
DEFAULTS = {
    "app": {"name": None, "slug": None},
    "folders": {
        "book": "prd",
        "work": "prd-work",
        "as_built": "prd-as-built",
        "frontend": "app",
        "backend": "backend",
        "reference_docs": None,
    },
    "reference": {"aliases": ["pm"], "name": "the PM team", "floor_decision": "pm-is-the-reference"},
    "code_reader": "unifyapps",
    "atlas": {
        "team_id": None,
        "team_name": None,
        "ticket_prefix": None,
        "project_id": None,
        "project_name": None,
        "statuses": {},
        "fields": {},
        "options": {},
    },
}


class MissingSetting(Exception):
    pass


def _merge(base, extra):
    out = copy.deepcopy(base)
    for key, value in extra.items():
        if isinstance(value, dict) and isinstance(out.get(key), dict):
            out[key] = _merge(out[key], value)
        else:
            out[key] = value
    return out


def find(start=None):
    """The path of product-book.json: from $PRODUCT_BOOK_SETTINGS, else the nearest one at or above `start`."""
    env = os.environ.get(ENV_VAR)
    if env:
        return Path(env).resolve()
    here = Path(start or os.getcwd()).resolve()
    for folder in [here] + list(here.parents):
        candidate = folder / FILE_NAME
        if candidate.is_file():
            return candidate
    return None


class Settings:
    def __init__(self, data, path):
        self.data = data
        self.path = path
        self.repo_root = path.parent if path else Path(os.getcwd()).resolve()

    def get(self, dotted, default=None):
        node = self.data
        for part in dotted.split("."):
            if not isinstance(node, dict) or part not in node:
                return default
            node = node[part]
        return default if node is None else node

    def need(self, dotted):
        value = self.get(dotted)
        if value in (None, "", {}, []):
            where = self.path or FILE_NAME + " (not found)"
            raise MissingSetting(
                "Setting '%s' is not set in %s. Add it, then run again. SETTINGS.md says what it means."
                % (dotted, where)
            )
        return value

    def folder_names(self, name):
        """folders.<name> as written, as a list. folders.frontend may name more than one folder (#224)."""
        value = self.get("folders." + name)
        return [v for v in value if v] if isinstance(value, list) else ([value] if value else [])

    def folders(self, name):
        """Absolute path of each folder folders.<name> names."""
        return [self.repo_root / v for v in self.folder_names(name)]

    def folder(self, name):
        """Absolute path of folders.<name>, the first one when it is a list, or None when it is not set."""
        found = self.folders(name)
        return found[0] if found else None


def load(start=None, required=False):
    """Settings for the app repo around `start`. With no file, the defaults (or an error if required)."""
    path = find(start)
    if path is None:
        if required:
            raise MissingSetting(
                "No %s found in this folder or any folder above it. Make one at the app repo root; "
                "SETTINGS.md shows the shape." % FILE_NAME
            )
        return Settings(copy.deepcopy(DEFAULTS), None)
    with open(path) as handle:
        data = json.load(handle)
    return Settings(_merge(DEFAULTS, data), path)


def main(argv):
    if len(argv) >= 2 and argv[1] == "show":
        s = load()
        print("# from %s" % (s.path or "defaults (no product-book.json found)"))
        print(json.dumps(s.data, indent=2))
        return 0
    if len(argv) == 3 and argv[1] == "get":
        value = load().get(argv[2])
        if value is None:
            print("not set: %s" % argv[2], file=sys.stderr)
            return 1
        print(json.dumps(value) if isinstance(value, (dict, list)) else value)
        return 0
    print("usage: settings.py show | settings.py get <dotted.key>", file=sys.stderr)
    return 2


if __name__ == "__main__":
    sys.exit(main(sys.argv))
