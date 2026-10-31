"""The id grammar of the book (STRUCTURE.md, "Ids"), with a self test.

Ids are plain words built from what they join. No sequence numbers.
Run: python3 ids.py
"""
import re

W = r"[a-z][a-z0-9]*(?:-[a-z0-9]+)*"          # one word slug, starts with a letter
DATE = r"\d{4}-\d{2}-\d{2}"
# words a thing may not be called, because they start other id shapes
RESERVED = ["q", "dec", "proof", "slice", "chg", "kind", "feat", "screen", "actor",
            "target", "duty", "cost", "word", "book", "conv"]
# words that mark a part of a thing or an action
PARTS = ["f", "s", "l", "c", "r", "x", "k", "t", "reach", "history", "keep", "conflict"]
NOT_THING = "(?!(?:" + "|".join(RESERVED) + r")\b)"
NOT_PART = "(?!(?:" + "|".join(PARTS) + r")\b)"
THING = NOT_THING + W
ACTION = rf"{THING}\.{NOT_PART}{W}"
THING_PART = rf"{THING}\.(?:f|s|l|c|r|x|reach|history|keep|conflict)\.{W}"
ACTION_PART = rf"{ACTION}\.(?:r|x|k|t)\.{W}"
LINK = rf"{THING}\.l\.{W}"
STATE = rf"{THING}\.s\.{W}"
KIND = rf"kind\.{W}\.{W}"
RIPPLE = rf"{ACTION}~{LINK}"
PARTWAY = rf"{ACTION}~(?:{STATE}|{KIND})"
OTHER = (
    rf"q\.{W}|dec\.{DATE}\.{W}|chg\.{DATE}\.{W}|proof\.{W}|slice\.{W}"
    rf"|kind\.{W}(?:\.{W})?|feat\.{W}(?:\.(?:scope|step|work)\.{W})?"
    rf"|screen\.{W}(?:\.k\.{W}|\.{W})?|actor\.{W}|target\.{W}|duty\.{W}|cost\.{W}|word\.{W}|book\.{W}"
    rf"|conv\.{W}(?:\.(?:r|x)\.{W})?"
)
# order matters: longest shapes first
DOTTED = rf"{RIPPLE}|{PARTWAY}|{ACTION_PART}|{THING_PART}|{OTHER}|{ACTION}"
FULL = re.compile(rf"^(?:{DOTTED}|{THING})$")
FIND = re.compile(rf"(?<![\w.~/:-])(?:{DOTTED})(?![\w~/-]|\.\w)")


def shape(i):
    """Name the id's shape. Returns None when it is not an id."""
    if not FULL.match(i):
        return None
    if "~" in i:
        return "ripple" if ".l." in i.split("~")[1] else "partway"
    head = i.split(".")[0]
    if head in RESERVED:
        n = i.count(".")
        if head == "kind":
            return "kinds-page" if n == 1 else "kind"
        if head == "screen":
            return {1: "screen", 2: "control", 3: "screen-case"}[n]
        if head == "feat":
            return "feature" if n == 1 else "feature-row"
        if head == "conv":
            return "conventions-page" if n == 1 else {"r": "rule", "x": "example"}[i.split(".")[2]]
        return {"q": "question", "dec": "decision", "chg": "change", "proof": "proof", "slice": "slice",
                "actor": "actor", "target": "target", "duty": "duty", "cost": "cost", "word": "word",
                "book": "page"}[head]
    parts = i.split(".")
    if len(parts) == 1:
        return "thing"
    if len(parts) == 2:
        return "action"
    if len(parts) == 3:
        return {"f": "field", "s": "state", "l": "link", "c": "condition", "r": "rule", "x": "example",
                "reach": "reach", "history": "history", "keep": "keep", "conflict": "conflict"}[parts[1]]
    return {"r": "rule", "x": "example", "k": "case", "t": "screen-text"}[parts[2]]


def slug(v):
    """A raw stored value as an id word: lower case, every run of other characters one dash.
    'date_time' -> 'date-time', 'Whole Email' -> 'whole-email'. A value that starts with a digit gets 'v-'."""
    w = re.sub(r"[^a-z0-9]+", "-", str(v).lower()).strip("-")
    if w and not w[0].isalpha():
        w = "v-" + w
    return w or "blank"


def kind_id(lst, value):
    """The kind id for one inventory kinds row (a list and a raw value)."""
    return f"kind.{slug(lst)}.{slug(value)}"


def thing_of(i):
    return i.split("~")[0].split(".")[0]


def action_of(i):
    """The action an action-part id belongs to (task.complete.r.x -> task.complete)."""
    p = i.split("~")[0].split(".")
    if p[0] in RESERVED:
        return None      # a conventions rule (conv.<area>.r.<slug>) or a kind has no action
    return ".".join(p[:2]) if len(p) >= 2 and p[1] not in PARTS else None


# Example ids from a made-up projects-and-tasks app.
GOOD = {
    "task": "thing", "task-list": "thing", "task.f.title": "field", "task.s.reminder-due": "state",
    "task.l.project": "link", "task.c.can-remind": "condition", "project.r.who-may": "rule",
    "project.x.outsider-refused": "example", "project.reach.open-reminders": "reach",
    "task.history.events": "history", "task.keep.with-project": "keep", "task.conflict.due-date": "conflict",
    "task.complete": "action", "task.complete.r.cancel-reminder": "rule", "task.complete.x.reminder-cancelled": "example",
    "task.complete.k.who-may": "case", "task.complete.t.no-warning": "screen-text",
    "label.delete~task.l.labels": "ripple", "project.archive~task.s.reminder-due": "partway",
    "project.edit-steps~kind.task-event.reminded": "partway", "q.remind-retry": "question",
    "dec.2026-01-15.reminder-once": "decision", "chg.2026-01-20.task-edit": "change",
    "proof.remind-once": "proof", "slice.add-and-remind": "slice", "kind.task-event": "kinds-page",
    "kind.task-event.done": "kind", "feat.tasks": "feature", "feat.tasks.step.add": "feature-row",
    "screen.task-board": "screen", "screen.task-board.add-task": "control",
    "screen.task-board.k.figures": "screen-case", "actor.member": "actor",
    "target.remind-on-time": "target", "duty.erase-on-request": "duty", "cost.email": "cost", "word.reminder": "word",
    "book.readme": "page", "conv.screens": "conventions-page", "conv.screens.r.dates": "rule",
    "conv.screens.x.date-shown": "example",
}
BAD = ["Task", "task.", "task.f", "q.Bad", "kind.task-event.done.x", "label.delete~task",
       "dec.2026-1-2.x", "ENT-task", "1.5", "task.f.title.x", "q.a.b", "conv.screens.k.dates", "conv.screens.dates",
       "screen.task-board.x.figures"]

if __name__ == "__main__":
    wrong = {g: (shape(g), want) for g, want in GOOD.items() if shape(g) != want}
    accepted = [b for b in BAD if FULL.match(b)]
    text = ("When label.delete runs, label.delete~task.l.labels says clear (label.delete.r.untag, "
            "q.remind-retry). See `label_store.py` and server/labels.py, done. Also project.edit~kind.task-event.done.")
    found = FIND.findall(text)
    print("wrong shapes:", wrong)
    print("bad ids accepted:", accepted)
    print("found in text:", found)
    assert not wrong and not accepted, (wrong, accepted)
    for raw, want in (("date_time", "date-time"), ("Whole Email", "whole-email"), ("salesforce_custom", "salesforce-custom"),
                      ("2fa", "v-2fa"), ("__x__", "x")):
        assert slug(raw) == want and re.fullmatch(W, slug(raw)), (raw, slug(raw))
    assert shape(kind_id("ab_test_type", "date_time")) == "kind", kind_id("ab_test_type", "date_time")
    assert action_of("conv.screens.r.dates") is None and action_of("task.complete.r.x") == "task.complete"
    assert found == ["label.delete", "label.delete~task.l.labels", "label.delete.r.untag",
                     "q.remind-retry", "project.edit~kind.task-event.done"], found
    print("ok")
