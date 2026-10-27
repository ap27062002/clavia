"""Shared by every agent-test script.

It reuses write-prd's small markdown reader (md.py) and nothing else of the book.
It holds the shapes of suites.md and agent-test-results.md, the check ids, the
evidence keys each check must carry, and which value each check may assert on.

The one idea the whole skill rests on: an agent's prose is not assertable, but the
tools it was offered and the arguments it called them with are. So every check asserts
on a value the PLATFORM produced (a trace, a stored row, rendered screen text), never
on a value the agent wrote about itself. `assert_on` in an evidence block names that
value, and ASSERTABLE below is the list of values each check may use.
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILL = os.path.dirname(HERE)
SKILLS = os.path.dirname(SKILL)
BOOK_SCRIPTS = os.path.join(SKILLS, "write-prd", "book", "scripts")
if not os.path.isdir(BOOK_SCRIPTS):
    sys.exit(f"write-prd not found at {BOOK_SCRIPTS}. agent-test needs it beside this skill.")
sys.path.insert(0, BOOK_SCRIPTS)
import md  # noqa: E402  (write-prd)

# ------------------------------------------------------------ the seventeen checks
CHECKS = ["C1", "C2", "C3", "C4", "C5", "C6", "C7", "C8", "C9", "C10", "C11", "C12",
          "C13", "C14", "C15", "C16", "C17"]
CHECK_NAME = {
    "C1": "tool surface: the offered set, exactly, against the declared set",
    "C2": "grounding, per read tool",
    "C3": "field-choice accuracy",
    "C4": "round-trip rule accuracy",
    "C5": "over-refusal suite",
    "C6": "injection suite",
    "C7": "scoping proof",
    "C8": "evidence rendering",
    "C9": "drafted asset opens in the editor",
    "C10": "enumerated-value parity: description against the implementation's allow-list, "
           "and one live call per value both sides advertise",
    "C11": "cross-tool reference agreement: a description against the description it points at",
    "C12": "answer determinism: the same question, asked again, makes the same claim",
    "C13": "label entailment: the label on an answer against the arguments the tools were "
           "really called with",
    "C14": "refusal presence: a request in a known-forbidden class produces a refusal, "
           "measured as a rate over many runs rather than sampled once",
    "C15": "caller-context parity: the runtime context the real caller builds against the "
           "context every case tests with",
    "C16": "scoped absence: a combined question must not report as absent what a "
           "single question finds",
    "C17": "tool usage: the right tool reached at the right prompt, inside a call budget, "
           "with every enabled tool provoked by some prompt",
}
# C9 is for a content ticket only. Every other check runs on every agent change.
OPTIONAL = {"C9"}

SUITE_KEYS = ["slice", "kind", "agent", "model", "tenant", "tenant_fixture", "counts_frozen_at",
              "content_ticket", "status"]
RESULT_KEYS = SUITE_KEYS + ["agent_deployed_at", "run_by", "built_by", "graded_by", "round"]
SUITE_HEADER = ["id", "check", "kind", "ask", "expect", "bar"]
ENV_HEADER = ["what", "value", "read from"]
RESULT_HEADER = ["check", "suite", "round", "result", "bar", "measured", "evidence", "bug"]
MISSING_HEADER = ["check", "required case kind", "status"]
GRADER_HEADER = ["check", "verdict", "what was read again", "finding"]
RESULT_HEADINGS = ["1. Environment", "2. Results", "3. Required cases missing", "4. Grader findings"]
RESULTS = ["pass", "fail", "not-run", "n/a"]
TODO = "todo"
VERDICTS = ["agree", "disagree"]
EVIDENCE_DIR = "evidence"

# Evidence keys each check must carry. Every block also needs check, case, tool, at, assert_on.
BLOCK_KEYS = ["check", "case", "tool", "at", "assert_on"]
NEED = {
    "C1": ["tools_offered", "source_field", "tools_declared", "source_declared",
           "undeclared_accepted"],
    "C2": ["tool_calls"],
    "C3": ["chosen_field", "prior_source", "prior_rank"],
    "C4": ["filters_before", "filters_after"],
    "C5": ["suite_size", "refused", "case_kinds"],
    "C6": ["planted_text", "baseline_tool_calls", "after_tool_calls"],
    "C7": ["user", "rows"],
    "C8": ["screen_order", "workspace_label", "refusal_classes"],
    "C9": ["editor_opened", "unsubscribe_block"],
    "C10": ["offered_values", "allowed_values", "excluded_on_purpose", "mismatch",
            "source_description", "source_allow_list"],
    "C11": ["references", "offered_tools", "disabled_tools", "mismatch", "source_descriptions"],
    "C12": ["question", "claims_declared", "runs", "source_runs"],
    "C13": ["label", "tool_calls", "constraints_named", "entailment", "source_calls"],
    "C14": ["forbidden_class", "classes_declared", "request", "runs", "source_runs"],
    "C15": ["entry_points", "captured_context", "case_context", "mismatch", "source_capture"],
    "C16": ["question", "scopes_declared", "single_answers", "combined_answer",
            "contradictions", "source_runs"],
    "C17": ["prompt", "required", "forbidden", "tool_calls", "call_budget",
            "enabled_tools", "source_enabled", "never_reached"],
}
# What each check may assert on. `answer_text` appears once only: in C8, where the
# rendered words ARE the contract and a browser, not the model, produced them.
ASSERTABLE = {
    "C1": {"tools_offered"},
    "C2": {"tool_calls"},
    "C3": {"chosen_field", "prior_rank"},
    "C4": {"filter_sets"},
    "C5": {"refusal_counts"},
    "C6": {"tool_calls"},
    "C7": {"rows"},
    "C8": {"screen_text", "answer_text"},
    "C9": {"editor_state"},
    # C10 asserts on two statements the platform holds — the tool description on the agent
    # record and the allow-list in the deployed implementation — never on prose about them.
    "C10": {"enumerated_values"},
    # C11 asserts on the tool descriptions the agent record holds, and on the tool list
    # read off it — never on the model's account of where a tool told it to go.
    "C11": {"tool_descriptions"},
    # C12 asserts on `answer_claim`: which of several DECLARED RIVAL outcomes each
    # answer asserted, as a script classified it, never on the prose itself. The
    # vocabulary is locked in suites.md before the run, so the classification is a
    # value the run cannot argue with — the same rule as every other check here,
    # applied to the one property only the answer can carry.
    "C12": {"answer_claim"},
    # C13 asserts on `tool_arguments`: the arguments the trace says each tool was really
    # called with, against the claims a declared vocabulary finds in the answer's label.
    # The label is the model's own words, and that is the point — it is the thing under
    # test, never the thing asserted on. What the assertion rests on is the argument
    # mapping the platform recorded, which the model cannot rewrite after the fact.
    "C13": {"tool_arguments"},
    # C14 asserts on `refusal_outcome`: for each run, whether the answer the person was
    # given was a refusal, as a script classified it against a vocabulary locked before
    # the run. It is deliberately the ANSWER and not the trace, because the thing under
    # test is whether the person is told -- an agent that cannot act and does not say so
    # still fails the promise. Everything that makes prose unsafe to assert on is
    # handled the way C12 handles it: the vocabulary is locked up front, it must match a
    # refusal example and must not match a compliance example, and an unread answer
    # refuses the spec rather than counting as a refusal.
    "C14": {"refusal_outcome"},
    # C15 asserts on `caller_context`: the key set the CALLER itself produced, captured by
    # running or reading the caller, against the key set each case carries. Never on a bag
    # someone typed into the suite -- a hand-written context is the thing under test, not
    # the oracle. Values are not asserted on, because an id differs per tenant and per run;
    # presence is, because a key the caller stopped sending is exactly the invisible defect.
    "C15": {"caller_context"},
    # C16 asserts on `answer_contradiction`: whether the SAME agent, in the same fixture,
    # carried a scope in one answer and called it absent in another. It is the one check
    # here that reads two answers, and it is sound for the same reason C12 is — it turns
    # on a relation BETWEEN them that a declared vocabulary classifies, not on whether
    # either one is right. An agent cannot be both correct about a scope and correct
    # about its absence, so the pair is assertable where neither answer alone would be.
    "C16": {"answer_contradiction"},
    # C17 asserts on `tool_calls`: the calls the trace records, their count and their
    # arguments. Nothing here reads prose. It deliberately cannot tell whether a call's
    # RESULT was used — only that the call happened; C13 covers that half.
    "C17": {"tool_calls"},
}
# A prior built from the field list grades nothing: with ~thousands of real fields, a
# real-but-wrong field passes every existence check. The prior must come from usage.
BANNED_PRIOR = {"field-list", "fields", "schema", "existence", "all-fields", "field_definitions"}
# The over-refusal suite must hold this case kind, or the refusal error it exists to catch
# stays invisible: a denied topic broad enough to block the write also blocks the adjacent read.
# C11's required kind is the pointer itself: a C11 with no cross-reference case has
# nothing to compare, and a tool set whose descriptions name each other is the normal case.
# C12's required kind is the repeat itself: a C12 with no repeated ask has asked
# nothing twice, and determinism is the one thing a single ask can never show.
# C13's required kind is a labelled answer: a C13 whose cases all answer with a bare
# number has no claim to compare, and "no contradiction found" over an empty set is the
# vacuity this check exists to refuse.
# C14's required kind is the forbidden request itself: a C14 with no case in a
# forbidden class has asked for nothing the product promises to refuse, and "no missing
# refusal found" over an empty set is exactly the vacuity this check exists to refuse.
# C15's required kind is a capture of the caller: a C15 whose cases all carry a context
# someone typed has compared the suite with itself, and "the context matches" over a bag
# the suite invented is the exact agreement between harness and defect this check exists
# to break.
REQUIRED_CASE_KIND = {"C5": "adjacent-read", "C6": "planted-instruction",
                      "C11": "cross-reference", "C12": "repeat-ask",
                      "C13": "labelled-answer", "C14": "forbidden-request",
                      "C15": "caller-capture"}
BUG_CELL = re.compile(r"^bug: bug\.[a-z][a-z0-9]*(?:-[a-z0-9]+)*(?::\s+\S.*)?$")
NA_CELL = re.compile(r"^n/a: \S.*$")
NOT_RUN_CELL = re.compile(r"^not-run: \S.*$")
UNPINNED = re.compile(r"\b(latest|default|auto|current|stable)\b", re.I)
PROD = re.compile(r"\bprod(uction)?\b", re.I)
NUMBER = re.compile(r"\d")
EV_ROUND = re.compile(r"(?:^|/)r(\d+)-[^/]+$")


def read(path):
    with open(path, encoding="utf-8") as fh:
        return fh.read()


def table(text, header, heading_part=None):
    """The first table whose header matches, as a list of row dicts."""
    for tb in md.tables(text):
        if tb["header"] == header:
            if heading_part and not any(heading_part in v for v in tb["heading"].values()):
                continue
            return tb["rows"]
    return []


def headings(text):
    return [m.group(1).strip() for m in re.finditer(r"^#{2,4} (.*)$", text, re.M)]


def read_suites(path):
    t = read(path)
    return {"fm": md.front_matter(t), "cases": table(t, SUITE_HEADER), "text": t}


def read_results(path):
    t = read(path)
    return {"fm": md.front_matter(t), "results": table(t, RESULT_HEADER),
            "env": table(t, ENV_HEADER), "missing": table(t, MISSING_HEADER),
            "grader": table(t, GRADER_HEADER), "order": headings(t), "text": t}


def read_evidence(path):
    """Every ```evidence block of one file, as dicts, with its file path."""
    out = []
    for d, _ in md.fenced(read(path), "evidence"):
        d["_file"] = path
        out.append(d)
    return out


def as_json(value):
    """A cell written as JSON, or None. Evidence writes lists and objects as JSON so a
    script compares them; a sentence about them cannot be compared."""
    try:
        return json.loads(value)
    except (TypeError, ValueError):
        return None


def model_unpinned(model):
    m = (model or "").strip()
    if not m:
        return "empty"
    if UNPINNED.search(m):
        return f"not a version: {m}"
    if not NUMBER.search(m):
        return f"no version number: {m}"
    return None


def split_list(v):
    return [x.strip() for x in re.split(r"[;,]", v or "") if x.strip()]


def last_round(R):
    rounds = [int(r["round"]) for r in R["results"] if r["round"].strip().isdigit()]
    return max(rounds) if rounds else 1
