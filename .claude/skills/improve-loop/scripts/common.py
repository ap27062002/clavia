"""Shared constants and small helpers for improve-loop's own scripts.

improve-loop turns real misses (open skills-todo lines, "what went wrong" pilot sections,
failed or blocked steps) into GitHub issues, one per ROOT CAUSE, never one per symptom. These
helpers hold the few rules a script can check without a person's judgment:

- a cause is written in general words (no app name, no ticket id, no file name of this app)
- every evidence row has real evidence (a file, a date, or a symptom) -- never an empty claim
- the fingerprint line that makes an issue a cause's one home, so a second run comments
  instead of filing a duplicate
"""
import os
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "scripts"))
import settings  # noqa: E402

_SETTINGS = settings.load()

HERE = os.path.dirname(os.path.realpath(__file__))
SKILL = os.path.dirname(HERE)
SKILLS = os.path.dirname(SKILL)

FINGERPRINT_FMT = "<!-- improve-loop:{slug} -->"
FINGERPRINT_RE = re.compile(r"<!--\s*improve-loop:([a-z0-9][a-z0-9-]*)\s*-->")

GENERATED_LINE = "🤖 Generated with [Claude Code](https://claude.com/claude-code)"

LABEL_SELF_IMPROVE = "self-improve"

# Words that mark a cause as written about THIS app, not in general words (the rule: "write the
# kind of miss in general words, not the app's words"). Not exhaustive -- a judge still reads
# the text -- but it catches the easy misses: the app's own name, its own ticket prefix, and
# the platform names. The app name and slug come from product-book.json (app.name, app.slug).
APP_SPECIFIC_WORDS = [
    w.lower() for w in (
        _SETTINGS.get("app.name"), _SETTINGS.get("app.slug"),
        "unifyapps", "unify-apps", "nebula", "atlas",
    ) if w
]
_PREFIX = _SETTINGS.get("atlas.ticket_prefix")
# The app's own ticket prefix (atlas.ticket_prefix), else any CAPS-NUMBER id like ABC-123.
TICKET_ID_RE = (re.compile(r"\b%s-\d+\b" % re.escape(_PREFIX), re.I) if _PREFIX
                else re.compile(r"\b[A-Z]{2,10}-\d+\b"))

# Where an issue is filed. OWN_REPO is the app repo itself: `improve.repo` in product-book.json,
# else "own", which means run `gh` inside the app repo and let its git remote pick the repo.
# A cause whose fix lives in a tool we use but do not own goes to that tool's repo
# (`improve.tool_repos`: {"owner/repo": ["words the cause may use"]}); there its cause text may
# name the tool (the words listed), never our app.
OWN_REPO = _SETTINGS.get("improve.repo") or "own"
TOOL_REPOS = {OWN_REPO: []}
TOOL_REPOS.update(_SETTINGS.get("improve.tool_repos") or {})


def _skills_repo():
    """`owner/name` of this plugin's own repo, or None. Read from its .claude-plugin/plugin.json,
    or, in an app repo's copy of the skills, from the copy's record (.claude/product-book-copy.json)."""
    import json
    root = os.path.dirname(SKILLS)
    url = ""
    for path, key in ((os.path.join(root, ".claude-plugin", "plugin.json"), "repository"),
                      (os.path.join(root, "product-book-copy.json"), "repo")):
        try:
            with open(path) as f:
                url = json.load(f).get(key) or ""
        except (OSError, ValueError):
            continue
        if url:
            break
    if re.fullmatch(r"[^/\s]+/[^/\s]+", url):
        return url
    m = re.search(r"github\.com[/:]([^/\s]+/[^/\s]+?)(?:\.git)?/?$", url)
    return m.group(1) if m else None


# A cause whose fix lives in one of this plugin's skills goes to the plugin's own repo, not the
# app's: the skills are shared by every app. Its cause text may name no app, like any cause.
SKILLS_REPO = _skills_repo()
SKILL_NAMES = {n for n in os.listdir(SKILLS) if os.path.isfile(os.path.join(SKILLS, n, "SKILL.md"))} | {"LINE"}
if SKILLS_REPO:
    TOOL_REPOS.setdefault(SKILLS_REPO, [])


def default_repo(cause):
    """Where a cause is filed when it names no `repo`: the plugin's repo when its area is a skill."""
    if SKILLS_REPO and cause.get("area", "").strip() in SKILL_NAMES:
        return SKILLS_REPO
    return OWN_REPO


def slugify(text):
    s = re.sub(r"[^a-z0-9]+", "-", text.strip().lower()).strip("-")
    return re.sub(r"-+", "-", s)


def fingerprint(slug):
    return FINGERPRINT_FMT.format(slug=slug)


def fingerprint_in(text):
    """The cause slug carried by an existing issue body's fingerprint line, or None."""
    m = FINGERPRINT_RE.search(text or "")
    return m.group(1) if m else None


def app_specific_words_in(text):
    """Every app-specific word or ticket id found in a cause's own words. Empty means the
    cause is written in general words, per CLAUDE.md's rule."""
    low = (text or "").lower()
    hits = [w for w in APP_SPECIFIC_WORDS if w in low]
    hits += [m.group(0) for m in TICKET_ID_RE.finditer(text or "")]
    return sorted(set(hits))


def has_evidence(row):
    """A row needs a real occurrence: a place it happened (file/slice/pilot) and a symptom or
    cost. An empty or placeholder row is refused, never turned into an issue."""
    where = str(row.get("where") or "").strip()
    what = str(row.get("what") or "").strip()
    return bool(where) and bool(what) and what.lower() not in ("none", "n/a", "todo", "tbd")


def area_label(area):
    return f"area:{area}"
