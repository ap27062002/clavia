#!/usr/bin/env python3
"""Gate the gates: check that a slice plan's evidence assertions can actually fail.

Written 2026-10-19 after a pre-mortem found that ten `jq -e` steps added to answer
"no runnable gate" were self-assessment with extra steps. Three ways they failed, each
now a check here:

  1. SIX read a file no step writes            -> `jq` exits 2, builder edits the gate
  2. ONE could not run at all                  -> `.a | length == 1 and .b` rebinds `.`
  3. ONE graded the agent against its own field -> `all(.states[]; .groupings == .expected)`
  4. the worst passed on empty objects         -> `{"before":{},"restored":{}}` satisfied
                                                   `.restored == .before`, and that gate
                                                   decided whether live data got moved

So a plan may only assert on a value the PLATFORM produced, declared by the step that
captures it. Usage:

    check-evidence.py <plan.md> [...]      # check one or more plans
    check-evidence.py --self-test
"""
import re
import sys
import pathlib

# A gate in any of the forms a plan actually writes: `jq -e '...'`, `jq -re "..."`,
# `jq --exit-status '...'`, a nested path, or piped through cat. Revision 4's checker
# matched only `jq -e '` + a flat path, so four spellings found ZERO gates and printed OK.
JQ = re.compile(r"jq\s+(?:-{1,2}[A-Za-z\-]+\s+)*(?:'([^']+)'|\"([^\"]*)\")(?:\s+([A-Za-z0-9._/\-]+))?")
# a step that declares what it captures: "writes evidence/x.json: key, key"
WRITES = re.compile(r"writes\s+[`*]*(evidence/[A-Za-z0-9._\-]+)[`*]*\s*:\s*([^\n]+)")
# keys a jq expression reads at the top level
KEY = re.compile(r"\.([A-Za-z_][A-Za-z0-9_]*)")
# a key that holds the agent's own verdict rather than what the platform returned
VERDICT_KEY = re.compile(r"(_named|_rendered|_correct|_expected|_as_expected)$|^(extrapolated_|budget_)")
PARENS = re.compile(r"\([^()]*\)")
# a bare truth test on a key: `.looks_right and .verified`. A boolean the agent wrote IS its
# own verdict, whatever it is called, so the shape is checked and not a blacklist of names.
TRUTHY = re.compile(r"\.[A-Za-z_][A-Za-z0-9_]*\s*(?:$|\)|\band\b|\bor\b)")
# comparisons that are satisfied by a file a crashed step left behind
EMPTY_CMP = re.compile(r"==\s*(?:\[\s*\]|\{\s*\}|null|0|false)\b")
ALWAYS_EMPTY = re.compile(r">=\s*0\b|!=")
ANY_CMP = re.compile(r"(?:==|!=|<=|>=|<|>)")
# a step heading, so a gate is checked against ITS OWN step's declaration
STEP = re.compile(r"^(?=[-*]?\s*\[?[ xX]?\]?\s*\*{0,2}Step\s|^#{1,4}\s)", re.M)


def _unquote(expr):
    """Blank every string literal. A book rule id inside quotes -- "x.r.max-20" --
    is not a key read, and matching inside it invents keys that no step can declare."""
    return re.sub(r'"[^"]*"', '""', expr)


def _unparen(expr):
    """Collapse balanced parenthesised sub-expressions to a fixed point. A pipe
    inside parentheses -- (.holders | length) >= 1 -- does not rebind the outer `.`,
    so rule 2 must not see it."""
    prev = None
    while prev != expr:
        prev, expr = expr, PARENS.sub("X", expr)
    return expr


def _declared_in(block):
    out = {}
    for f, keys in WRITES.findall(block):
        out.setdefault(f, set()).update(
            k.strip().strip(".,;`*") for k in re.split(r"[,\s]+", keys) if k.strip(".,;`* ")
        )
    return out


def check(text, name="plan"):
    problems = []
    # A gate must be declared by the step it sits in. Plan-wide scoping let step 2 assert on
    # step 1's output file and pass whatever step 2 did.
    gates = []
    for block in STEP.split(text):
        local = _declared_in(block)
        for q, qq, path in JQ.findall(block):
            gates.append(((q or qq), path, local))
    if not gates:
        return problems  # a plan with no jq gates is not this script's business

    for expr, path, declared in gates:
        # 0. a gate with no evidence file asserts on nothing a reader can find
        if not path:
            problems.append(f"{name}: gate `{expr[:50]}` names no evidence file "
                            f"(write: jq -e '...' evidence/x.json)")
            continue
        # 1. the file must be declared by THIS step
        if path not in declared:
            problems.append(f"{name}: `{path}` is asserted on by a step that does not declare "
                            f"writing it — declare it in this step, or gate the step that does")
            continue

        bare = _unquote(expr)        # string literals blanked
        flat = _unparen(bare)        # and parenthesised sub-expressions collapsed

        # 1b. a jq variable hides a self-comparison: `.before as $b | .restored == $b`
        if "as $" in expr or re.search(r"\$[A-Za-z_]", bare):
            problems.append(f"{name}: `{path}` gate binds a jq variable, which hides a "
                            f"self-comparison ({expr[:50]}); compare to a literal instead")

        # 1c. green on a file a crashed step left behind. `>= 0` and `!=` are always that;
        # `== 0` / `== []` / `== null` only when EVERY comparison in the gate is one, so
        # `.found == 0 and .total == 32` stays legal and `.errors == [] and .rows >= 0` does not.
        cmps, empties = ANY_CMP.findall(flat), EMPTY_CMP.findall(flat)
        if ALWAYS_EMPTY.search(flat) or (empties and len(cmps) == len(empties)):
            problems.append(f"{name}: `{path}` gate is green on an empty or absent value "
                            f"({expr[:50]}); assert what the platform returned — a count above "
                            f"zero, a status string, a message")

        # 1d. a bare truth test on a key the agent wrote
        if TRUTHY.search(flat):
            problems.append(f"{name}: `{path}` gate truth-tests a key instead of comparing it "
                            f"({expr[:50]}); a boolean the agent wrote is its own verdict")

        # 2. a pipe before a conjunction rebinds `.` and the expression cannot run
        if re.search(r"\|\s*[^|]*\b(and|or)\b", flat):
            problems.append(f"{name}: `{path}` gate pipes before a conjunction, so `.` is rebound "
                            f"and jq errors: {expr[:70]}")

        # 3. comparing two fields of the same file grades the agent against itself
        cmp_fields = re.findall(r"\.([A-Za-z_][A-Za-z0-9_]*)\s*==\s*\.([A-Za-z_][A-Za-z0-9_]*)", bare)
        if cmp_fields:
            a, b = cmp_fields[0]
            problems.append(f"{name}: `{path}` gate compares two fields of the same file "
                            f"(.{a} == .{b}), which the agent wrote; assert against a literal")

        # 4. every key must be declared by the producing step
        for k in set(KEY.findall(bare)):
            if k in ("states", "length") or k in declared[path]:
                continue
            problems.append(f"{name}: `{path}` gate reads `.{k}`, which its producing step "
                            f"does not declare")

        # 5. a key must hold what the platform returned, never a verdict the agent decided
        for k in sorted(set(KEY.findall(bare))):
            if VERDICT_KEY.search(k):
                problems.append(f"{name}: `{path}` gate asserts `.{k}`, which names a verdict the "
                                f"agent decided, not what the platform returned; assert the "
                                f"returned value instead (a status, a count, an error message)")
    return problems


def self_test():
    cases = [
        ("positive: file with no producing step",
         "- [ ] Step 9: Gate. `jq -e '.ok == true' evidence/9.json`", True),
        ("positive: pipe before a conjunction",
         "Step 1 writes evidence/1.json: refused, editable\n"
         "Gate. `jq -e '.refused | length == 4 and .editable == true' evidence/1.json`", True),
        ("positive: self-comparison",
         "Step 1 writes evidence/2.json: before, restored\n"
         "Gate. `jq -e '.restored == .before' evidence/2.json`", True),
        ("positive: undeclared key",
         "Step 1 writes evidence/3.json: rows\n"
         "Gate. `jq -e '.rows == 4 and .idempotent == true' evidence/3.json`", True),
        ("negative: declared keys, literal comparison, no pipe",
         "Step 1 writes `evidence/4.json`: rows, status\n"
         "Gate. `jq -e '.rows == 1200 and .status == \"ok\"' evidence/4.json`", False),
        ("positive: a key holding the agent's own verdict",
         "Step 1 writes `evidence/5.json`: status, limit_named\n"
         "Gate. `jq -e '.status == \"refused\" and .limit_named == true' evidence/5.json`", True),
        ("positive: an extrapolation the agent computed",
         "Step 1 writes `evidence/6.json`: extrapolated_hours\n"
         "Gate. `jq -e '.extrapolated_hours > 0' evidence/6.json`", True),
        ("negative: a plan with no jq gates at all",
         "- [ ] Step 1: Run `bun test`.", False),
        ("negative: a book rule id inside a string literal is not a key read",
         "Step 1 writes `evidence/7.json`: rules_added\n"
         "Gate. `jq -e '.rules_added | index(\"segmentation.create.r.max-40\")' evidence/7.json`", False),
        ("negative: a pipe inside parentheses does not rebind the outer dot",
         "Step 1 writes `evidence/8.json`: status, holders\n"
         "Gate. `jq -e '.status == \"refused\" and (.holders | length) >= 1' evidence/8.json`", False),
        # the ten bypasses a round-2 adversarial judge drove through this script
        ("positive: a double-quoted jq program was invisible",
         "Step 1 writes `evidence/1.json`: before, restored\n"
         "Gate. `jq -e \".restored == .before\" evidence/1.json`", True),
        ("positive: jq -re was invisible",
         "Step 1 writes `evidence/7.json`: before, restored\n"
         "Gate. `jq -re '.restored == .before' evidence/7.json`", True),
        ("positive: piped through cat, so the path followed the file not the program",
         "Step 1 writes `evidence/5.json`: a\n"
         "Gate. `cat evidence/5.json | jq -e '.a == .a'`", True),
        ("positive: a jq variable hiding a self-comparison",
         "Step 1 writes `evidence/1.json`: before, restored\n"
         "Gate. `jq -e '.before as $b | .restored == $b' evidence/1.json`", True),
        ("positive: green on an empty result",
         "Step 1 writes `evidence/3.json`: errors, rows\n"
         "Gate. `jq -e '.errors == [] and .rows >= 0' evidence/3.json`", True),
        ("positive: a tautology on a value that cannot occur",
         "Step 1 writes `evidence/4.json`: status\n"
         "Gate. `jq -e '.status != \"never-this-string\"' evidence/4.json`", True),
        ("positive: a verdict key rule 5's name list does not cover",
         "Step 1 writes `evidence/2.json`: looks_right, verified\n"
         "Gate. `jq -e '.looks_right and .verified' evidence/2.json`", True),
        ("positive: a gate reading a file ANOTHER step declares",
         "Step 1 writes `evidence/a.json`: rows\n"
         "Step 2 writes `evidence/b.json`: status\n"
         "Step 2 gate. `jq -e '.rows == 1200' evidence/a.json`", True),
        ("negative: zero compared alongside a real literal is a legitimate absence assertion",
         "Step 1 writes `evidence/9.json`: found, total\n"
         "Gate. `jq -e '.found == 0 and .total == 32' evidence/9.json`", False),
        ("negative: a nested evidence path is still a gate",
         "Step 1 writes `evidence/10.json`: rows\n"
         "Gate. `jq -e '.rows == 1200' evidence/10.json`", False),
    ]
    bad = 0
    for label, text, must_fail in cases:
        got = bool(check(text))
        if got != must_fail:
            bad += 1
            print(f"SELF-TEST FAIL: {label} — expected {'fail' if must_fail else 'pass'}")
        else:
            print(f"ok: {label}")
    print("self-test clean" if not bad else f"{bad} self-test failure(s)")
    return 1 if bad else 0


if __name__ == "__main__":
    if "--self-test" in sys.argv:
        sys.exit(self_test())
    paths = [a for a in sys.argv[1:] if not a.startswith("-")]
    if not paths:
        print("usage: check-evidence.py <plan.md> [...] | --self-test")
        sys.exit(2)
    all_problems = []
    for p in paths:
        f = pathlib.Path(p)
        all_problems += check(f.read_text(), f.parent.name)
    for problem in all_problems:
        print("FAIL:", problem)
    print("OK" if not all_problems else f"{len(all_problems)} problem(s)")
    sys.exit(1 if all_problems else 0)
