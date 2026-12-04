"""Shared by every make-decisions script.

It reuses write-prd's book reader (parse.py, ids.py, md.py). It never reads a book page itself.
It holds:
- how to read cases.md and hard-parts.md (written by decide-cases, step S2),
- which questions S3 must answer (the open work),
- how to read the decision files and questions.md this skill writes,
- the ten steps, the seven door tests, and the reference page search.
"""
import importlib.util
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILL = os.path.dirname(HERE)
BOOK_SCRIPTS = os.path.join(os.path.dirname(SKILL), "write-prd", "book", "scripts")
if not os.path.isdir(BOOK_SCRIPTS):
    sys.exit(f"write-prd not found at {BOOK_SCRIPTS}. make-decisions needs it beside this skill.")
sys.path.insert(0, BOOK_SCRIPTS)
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(SKILL)), "scripts"))  # the plugin's settings.py
import settings  # noqa: E402

import md  # noqa: E402  (write-prd)
from ids import shape  # noqa: E402,F401  (write-prd)
from parse import SRC, ids_in, parse, sections, shape_of_page  # noqa: E402,F401  (write-prd)

# The ten steps. Each decision page (under "## 3. Why") and each question (under its "## q.<id>")
# has one "### <n>. <words>" heading per step. Only the number is checked; the words are the template's.
STEPS = {
    1: "Restate the case",
    2: "Who is hurt, and how many",
    3: "What the reference product does",
    4: "What our code does today",
    5: "Options",
    6: "Cost to people part way through",
    7: "Data shape and undo",
    8: "Law and privacy",
    9: "Pick and why",
    10: "Proof that it works",
}
# The seven door tests (LINE.md rule 5). Each is "yes" or "no", compared with what the book's rules say today.
# Any "yes" makes the choice a one-way door: the person decides it.
DOOR_TESTS = ["stored data", "people part way", "deletes data", "sends to real people", "money",
              "law or privacy", "permissions"]
# Door words: words in a choice's text that make it a one-way door (LINE.md rule 5). One home: decide-cases
# imports this. The second run's pack reader found 4 two-way calls that should have gone to a person:
# stored report picks rewritten for good, a sender data privacy choice, a permission change, lost history.
# Each test name is one of DOOR_TESTS; each pattern says the thing happens, not that it does not.
DOOR_WORDS = {
    "stored data": [
        r"\brewrit(?:e|es|ten|ing)\b", r"\bmigrat(?:e|es|ed|ion|ing)\b", r"\bbackfill\w*", r"\bdata moves?\b",
        r"\bmoves? (?:the )?(?:old|stored|saved) (?:rows|data|picks|records)\b",
        r"\b(?:save|saves|store|stores)\s+(?:the\s+)?(?:ids?|names?)\b", r"\bstored (?:data )?shape\b",
    ],
    "deletes data": [
        r"\b(?:eras(?:e|es|ed|ing)|los(?:e|es|t|ing)|wip(?:e|es|ed|ing)|destroy(?:s|ed|ing)?)\b[^.;]{0,40}"
        r"\b(?:history|logs?|results|send rows?|records)\b",
        r"\b(?:history|logs?|results)\b[^.;]{0,30}\b(?:is |are )?(?:lost|gone|erased|wiped|destroyed)\b",
        # a delete that cannot be undone, or one that takes other rows with it (a review found "deleting a
        # project now deletes all its tasks for good" read as light)
        r"\bfor good\b", r"\b(?:permanently|hard)[- ]delet\w*", r"\bcannot be (?:undone|restored|recovered)\b",
        r"\bdelet(?:e|es|ed|ing) (?:all|every|each) (?:of )?(?:its |the |their )?\w+",
    ],
    # money moved or owed cannot be taken back the way a screen can (a review found "voiding an invoice charges a
    # refund" read as light)
    "money": [
        r"\b(?:charg(?:e|es|ed|ing)|refund\w*|invoic\w+|payments?|payouts?|billing|billed)\b",
    ],
    # e2e2.28: a message that leaves the app cannot be taken back. Email, SMS, a webhook to an outside
    # system, a Salesforce or CRM write, a test run that reaches real people, a reminder that goes again.
    "sends to real people": [
        r"\bre-?send(?:s|ing)?\b", r"\bresent\b", r"\bsends? (?:it |them |the \w+ )?again\b",
        r"\b(?:sends?|sending|emails?|emailing|texts?|texting|messag(?:es|ing))\b[^.;]{0,40}"
        r"\b(?:real|live) (?:people|persons|leads|contacts|customers|members|inbox(?:es)?)\b",
        r"\b(?:emails?|emailing|texts?|texting) (?:the |every |all |each )?(?:people|persons|leads|contacts|"
        r"customers|members)\b",
        r"\b(?:sends?|sending) (?:an? |the )?(?:SMS|texts?|text messages?|push notifications?)\b",
        # A webhook or Salesforce named as a thing is not a send; calling or writing to it is. The verbs are
        # lower case only ((?-i:...)), so step and trigger names ("Call Webhook", "Sync to SFDC") do not hit.
        r"\b(?-i:calls?|calling|fires?|firing|triggers?|re-?runs?|posts? to)\s+(?:the |a |every |each |its )?"
        r"(?:\w+ )?webhooks?\b",
        r"\bwebhooks?\s+(?:is |are )?(?-i:fires|fired|called|runs again)\b",
        r"\b(?-i:sends?|posts?|pushes|push|writes?) (?:\w+ ){0,4}to (?:an? |the )?(?:outside|external|third[- ]party) "
        r"(?:systems?|services?|apps?|tools?)\b",
        r"\bleaves? the app\b",
        r"\b(?-i:writes?|pushes|push|sends?|syncs?) (?:\w+ ){0,3}(?:to|into) (?:the )?(?:Salesforce|SFDC|CRM)\b",
        r"\b(?-i:writes?|updates?|creates?|overwrites?|changes?) (?:the |a |each |every )?(?:Salesforce|SFDC|CRM) "
        r"(?:leads?|contacts?|campaigns?|records?|fields?|accounts?|opportunit(?:y|ies))\b",
    ],
    "law or privacy": [
        r"\bpersonal\b", r"\bprivacy\b", r"\bPII\b", r"\bcontact data\b", r"\bconsent\b",
    ],
    # A new limit says how much or how often people may act, so it is a permission too: a cap, a quota, a
    # threshold or an approval step stops people doing what they could do before. An agent once added an
    # approval limit no person asked for, and no test data was big enough to show it.
    "permissions": [
        r"\bpermissions?\b", r"\b(?:write|approve|delete|edit|read) rights?\b", r"\bwho may\b", r"\broles?\b",
        # who may act widens ("guests can now edit any task")
        r"\b(?:guests?|anyone|everyone|any user|all users|viewers?|members?|admins?|owners?) (?:can|may|could) "
        r"(?:now |also )?(?:edit|delete|see|read|write|change|open|share|invite)\b",
        r"\basset\.(?:write|approve|read|delete)\b",
        # Each pattern says a limit is set, not that the word "limit" appears: "max width" and a fix that
        # removes a read limit of 500 are not new limits on people.
        r"\b(?-i:adds?|adding|sets?|setting|puts?|introduc\w+|enforc\w+|lowers?|tightens?|new)\s+(?:a |an |the )?"
        r"(?:\w+ )?(?:limits?|caps?|quotas?|thresholds?|maximum|max)\b",
        r"\b(?:capped|limited|caps? \w+|limits? \w+) (?:at|to) (?:\d+|one|two|three|five|ten)",
        r"\b(?:at most|no more than|up to|only) \d+ (?:\w+ )?(?:per|a|an|each) (?:second|minute|hour|day|week|month)\b",
        r"\b\d+ (?:\w+ ){0,2}(?:per|a|an|each) (?:second|minute|hour|day|week|month)\b",
        r"\b(?:holds?|allows?|takes?|accepts?|keeps?) (?:only )?(?:at most|no more than|up to) \d+",
        r"\b(?:refus\w+|reject\w*|block\w*|stops?|fails?) (?:\w+ ){0,6}(?:more|over|above|fewer|less) than \d+",
        r"\bthrottl\w*", r"\brate[- ]limit\w*",
        r"\b(?:needs?|requires?|requiring|waits? for)\s+(?:an? |the |\w+ )?(?:\w+ )?(?:approvals?|sign-?offs?)\b",
        r"\bmust be (?:approved|signed off)\b", r"\bapproval (?:steps?|limits?|flows?|rules?|gates?)\b",
    ],
}
_DOOR_RE = {k: [re.compile(p, re.I) for p in v] for k, v in DOOR_WORDS.items()}


def door_hits(text):
    """[(door test, the words that hit)] for each door group the text names, first hit only."""
    out = []
    for test, pats in _DOOR_RE.items():
        for p in pats:
            m = p.search(text or "")
            if m:
                out.append((test, m.group(0)))
                break
    return out


def review_reasons(outs):
    """Why this slice's decisions need the fresh reviewer, or [] when none does. Work follows risk (2 December
    2026): a one-way outcome, or a two-way one whose words hit a door test (door_hits). A slice of plain
    two-way picks is checked by script alone, and D16 passes with no review."""
    why = []
    for o in outs:
        if o["b"].get("door", "").strip() == "one-way":
            why.append(f"{o['id']} is one-way")
            continue
        why += [f"{o['id']} names a door ({test}: {words})" for test, words in door_hits(choice_text(o["b"], o.get("steps") or {}))]
    return why


def choice_text(b, steps):
    """The words a door is judged on: the question, its options, the pick, the reason, the new rule text,
    and steps 6 (people part way) and 7 (data shape and undo). Never the door tests: they say 'no' in door words."""
    parts = [b.get(k, "") for k in ("question", "ask", "options", "chosen", "recommended", "reason", "rule_text")]
    parts += [steps.get(6, ""), steps.get(7, "")]
    return "\n".join(parts)


def permanence_faults(oid, b, facts=None):
    """A two-way pick whose changes add, change or remove a field or thing must answer a 'permanent:' door line:
    can that stored shape be changed later on this platform? A 'no' cites platform.permanent, the platform
    facts list in product-book.json. Unanswered, or no list to check against, makes it one-way."""
    stored = [i for i in md.as_list(b.get("changes")) if shape(i) in ("field", "thing")]
    if not stored or b.get("door", "").strip() != "two-way":
        return []
    facts = settings.load().get("platform.permanent") if facts is None else facts
    got = door_tests(b.get("door_tests", "")).get("permanent")
    if not facts:
        return [f"{oid}: changes stored shape {stored}, but product-book.json has no platform.permanent list to "
                f"check it against; that makes it one-way"]
    if not got:
        return [f"{oid}: changes stored shape {stored} with no 'permanent: yes|no, <reason>' door line; an "
                f"unanswered permanence question makes it one-way"]
    if got[0] == "yes":
        return [f"{oid}: 'permanent: yes' for {stored}; a stored shape that cannot change later is one-way"]
    if "platform.permanent" not in got[1]:
        return [f"{oid}: 'permanent: no' must cite platform.permanent, the platform facts it was checked against"]
    return []


def door_word_faults(oid, b, steps):
    """A two-way outcome whose text names a door: its door test for that group must name the words and say
    why they do not make it one-way. Else it is a one-way door."""
    if b.get("door", "").strip() != "two-way":
        return []
    t = door_tests(b.get("door_tests", ""))
    bad = []
    for test, words in door_hits(choice_text(b, steps)):
        got = t.get(test)
        if not got or got[0] == "yes" or words.lower() not in got[1].lower():
            bad.append(f"{oid}: two-way, but its text says '{words}' ({test}); that makes it one-way, unless the "
                       f"'{test}' door test names '{words}' and says why it is not")
    return bad


LAW = re.compile(r"GDPR|CAN-SPAM|Gmail|Yahoo|RFC ?8058|CASL|ePrivacy|CCPA|duty\.[a-z]|n/a: \S")
STEP_HEAD = re.compile(r"^### (\d+)\. ?(.*)$", re.M)
DEC_ID = re.compile(r"^dec\.\d{4}-\d{2}-\d{2}\.[a-z][a-z0-9]*(?:-[a-z0-9]+)*$")
Q_ID = re.compile(r"^q\.[a-z][a-z0-9]*(?:-[a-z0-9]+)*$")
HP_ID = re.compile(r"^hp\.[a-z][a-z0-9]*(?:-[a-z0-9]+)*$")
PERSON = re.compile(r"^person:\s*\S")
# keys this skill adds to the book's decision block (the book's own keys come from write-prd)
MY_DEC_KEYS = ["slice", "cases", "reference", "reference_option", "door_tests", "decided_by"]
Q_KEYS = ["id", "slice", "cases", "ask", "options", "recommended", "default_if_no_answer", "reference",
          "reference_option", "door", "door_tests", "blocks", "who", "batch", "status", "answer"]
CASES_ROW_KEYS = ["id", "answer", "question", "door"]
HARD_ROW_KEYS = ["id", "becomes", "status"]
# The fresh review runs at most LAST_ROUND rounds. The newest round is decisions-review.md; before a new round
# the new round's reviewer renames it to decisions-review-round-<n>.md (n = its round).
LAST_ROUND = 2
REVIEW = "decisions-review.md"
# After the last round, a blocking finding still open goes to the person. scripts/open_finding.py writes it to
# "## Open findings" in decisions-review.md. review-pack (S10) reads that section and owns its header:
# the same section and header as proofs.md "6. Open findings" (write-proofs).
OPEN_SECTION = "Open findings"
OPEN_HEADER = ["finding", "what", "why left open"]
# The reviewer answers the door tests blind (e2e2.34): blind_doors.py writes each two-way page without its door,
# the reviewer fills this section of decisions-review.md before it reads the maker's door_tests.
BLIND_SECTION = "Blind door tests"
BLIND_DIR = "blind-doors"
BLIND_HEADER = ["outcome"] + DOOR_TESTS


def blind_text(text):
    """A decision page with its door hidden: no door, door_tests or decided_by lines, and no 'one-way' or
    'two-way' words. The reviewer answers the 7 tests on this copy first."""
    out, skip = [], False
    for ln in text.splitlines():
        if skip and re.match(r"^\s*-\s", ln):
            continue
        skip = False
        if re.match(r"^(door|decided_by|standing):", ln):
            continue
        if re.match(r"^door_tests:", ln):
            skip = True
            continue
        out.append(re.sub(r"(?i)\b(?:one|two)-way(?: door)?\b", "[door hidden]", ln))
    return "\n".join(out) + "\n"


def read_blind(review_text):
    """{outcome id: {test: 'yes'|'no'|other}} from the review's '## Blind door tests' table."""
    out = {}
    for h, body in sections(review_text):
        if h.strip().lower() != BLIND_SECTION.lower():
            continue
        for tb in md.tables(body):
            if tb["header"] == BLIND_HEADER:
                for r in tb["rows"]:
                    out[r["outcome"].strip()] = {t: (yes_no(r.get(t)) or ((r.get(t) or "").strip(),))[0]
                                                 for t in DOOR_TESTS}
    return out


def review_findings(review_text):
    """(findings, handed) of a decision review: {finding id: its row} from the findings table (id ... blocking),
    and {finding id: its row} under "## Open findings", the findings handed to the person after the last round."""
    handed = {}
    for h, body in sections(review_text):
        if h.strip().lower() == OPEN_SECTION.lower():
            for tb in md.tables(body):
                if tb["header"] == OPEN_HEADER:
                    for r in tb["rows"]:
                        handed[r["finding"].strip()] = r
    findings = {r["id"].strip(): r for tb in md.tables(review_text)
                if tb["header"][:1] == ["id"] and "blocking" in tb["header"] for r in tb["rows"]}
    return findings, handed


def open_blocking(findings):
    """The ids of the blocking findings not fixed yet."""
    return [fid for fid, r in findings.items()
            if r.get("blocking", "").strip() == "yes" and r.get("status", "").strip() != "fixed"]


STOP = {"a", "an", "the", "to", "of", "in", "on", "for", "and", "or", "is", "by", "it", "at", "be", "as",
        "hp", "q", "dec", "slice", "kind", "f", "s", "l", "c", "r", "x", "k", "t", "reach", "with", "from",
        "md", "new", "all", "one", "not", "no"}


def read(path):
    with open(path) as fh:
        return fh.read()


def work_dir(book):
    return os.path.abspath(book).rstrip(os.sep) + "-work"


def slice_id_of(slice_dir, fm=None):
    sid = (fm or {}).get("slice", "").strip()
    return sid or os.path.basename(os.path.abspath(slice_dir).rstrip(os.sep))


def norm(s):
    return re.sub(r"\s+", " ", (s or "").strip().lower().rstrip("."))


def lines_of(v):
    """A block key written as '- item' lines, or as [a, b]."""
    v = (v or "").strip()
    if v.startswith("["):
        return md.as_list(v)
    return [x.strip() for x in v.splitlines() if x.strip() and x.strip() != "none"]


# ---------------------------------------------------------------- inputs from S2

def read_cases(path):
    """{fm, rows{id: row}, questions{q id: block}, todo[row ids]} from cases.md.
    Any table with id, answer, question and door columns is a row table (decide-cases ROW_HEADER)."""
    t = read(path)
    out = {"fm": md.front_matter(t), "rows": {}, "questions": {}, "todo": []}
    for tb in md.tables(t):
        if not all(k in tb["header"] for k in CASES_ROW_KEYS):
            continue
        for r in tb["rows"]:
            out["rows"][r["id"].strip()] = r
            if r.get("answer", "").strip() in ("todo", "") or r.get("door", "").strip() in ("todo", ""):
                out["todo"].append(r["id"])
    for d, _ in md.fenced(t, "question"):
        out["questions"][d.get("id", "").strip()] = d
    return out


def read_hard_parts(path):
    """{fm, parts{id: row}} from hard-parts.md section 2."""
    if not os.path.exists(path):
        return {"fm": {}, "parts": {}}
    t = read(path)
    out = {"fm": md.front_matter(t), "parts": {}}
    for tb in md.tables(t):
        if all(k in tb["header"] for k in HARD_ROW_KEYS):
            for r in tb["rows"]:
                out["parts"][r["id"].strip()] = r
    return out


def q_ids(v):
    return [m.group(0) for m in re.finditer(r"(?<![\w.])q\.[a-z][a-z0-9]*(?:-[a-z0-9]+)*", v or "")]


def open_work(cases, hard):
    """The questions S3 must answer, and the hard parts that go elsewhere.

    Returns (work, elsewhere, homeless):
    - work: {q id: {"rows": [...], "hps": [...], "s2_door": "one-way"|"two-way"|"", "ask": str}}
      A cases row is open when its question cell names a q. id. A kept hard part is open when its
      "becomes" cell names a q. id, or names a cases row that is open.
    - elsewhere: {hp id: becomes} for kept hard parts that become a proof, go out of the slice,
      or become a cases row S2 already answered.
    - homeless: kept hard parts whose "becomes" is empty or todo.
    """
    work, elsewhere, homeless = {}, {}, []

    def slot(q):
        b = cases["questions"].get(q, {})
        return work.setdefault(q, {"rows": [], "hps": [], "s2_door": b.get("door", "").strip(),
                                   "ask": b.get("ask", "")})

    for rid, r in cases["rows"].items():
        for q in q_ids(r.get("question", "")):
            w = slot(q)
            w["rows"].append(rid)
            if r.get("door", "").strip() == "one-way":
                w["s2_door"] = "one-way"
    for hid, h in hard["parts"].items():
        if h.get("status", "").strip() != "kept":
            continue
        becomes = h.get("becomes", "").strip()
        qs = q_ids(becomes)
        row_qs = [q for rid in ids_in(becomes) + becomes.split() if rid in cases["rows"]
                  for q in q_ids(cases["rows"][rid].get("question", ""))]
        if qs or row_qs:
            for q in qs + row_qs:
                if hid not in slot(q)["hps"]:
                    slot(q)["hps"].append(hid)
        elif becomes in ("", "todo"):
            homeless.append(hid)
        else:
            elsewhere[hid] = becomes
    return work, elsewhere, homeless


# ---------------------------------------------------------------- outputs of S3

def steps_in(text):
    """{step number: body text} for '### <n>. ...' headings inside a piece of text."""
    out = {}
    heads = list(STEP_HEAD.finditer(text))
    for i, m in enumerate(heads):
        end = heads[i + 1].start() if i + 1 < len(heads) else len(text)
        body = text[m.end():end]
        body = re.split(r"^## ", body, flags=re.M)[0]
        out[int(m.group(1))] = body.strip()
    return out


_BOOK_CHECK = []


def book_check():
    """write-prd's check.py, loaded once under its own name (this skill has a check.py too)."""
    if not _BOOK_CHECK:
        spec = importlib.util.spec_from_file_location("book_check", os.path.join(BOOK_SCRIPTS, "check.py"))
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        _BOOK_CHECK.append(mod)
    return _BOOK_CHECK[0]


def pm_answered(d, B):
    """True when a person's PM answer row backs this book decision page: the page quotes a PM answer
    (pm:answers.md "<words>", a row of the book's data/answers.json, or a table row of another file under the pm
    alias), the row answers one of the page's questions, and its by (or who cell) names the page's decided_by.
    save_answer.py writes those rows from the person's card; no agent types them (write-prd step 4). So the row,
    not the page, says a person answered (#235)."""
    bc = book_check()
    pm_dir = B["aliases"].get("pm")
    who_by = d["block"].get("decided_by", "")
    q_ids = set(md.as_list(d["block"].get("answers")))
    if not pm_dir or not q_ids or not bc.decided_by_person(who_by):
        return False
    for m in SRC.finditer(d["text"]):
        if m.group(1) == "pm" and m.group(2) == "answers.md":
            if any(m.group(3) in r["answer"] and bc.answer_bad(r, q_ids) is None and r["by"].lower() in who_by.lower()
                   for r in B["answers"].values()):
                return True
            continue
        if m.group(1) != "pm" or not os.path.isfile(os.path.join(pm_dir, m.group(2))):
            continue
        for ln in read(os.path.join(pm_dir, m.group(2))).splitlines():
            if ln.strip().startswith("|") and bc.answer_row_bad(ln, m.group(3), q_ids) is None \
                    and md.split_row(ln)[1].lower() in who_by.lower():
                return True
    return False


def read_decisions(dec_dir, slice_id, q_ids=()):
    """Decision pages of this slice: every dec.*.md in dec_dir whose decision block names the slice.
    A page with no slice key that answers one of q_ids is kept too: slice_decisions says whether it is a
    person's book decision the slice reuses, or a page of this slice with its slice key missing."""
    out = []
    if not os.path.isdir(dec_dir):
        return out
    for n in sorted(os.listdir(dec_dir)):
        if not (n.startswith("dec.") and n.endswith(".md")):
            continue
        p = os.path.join(dec_dir, n)
        t = read(p)
        blocks = list(md.fenced(t, "decision"))
        b = blocks[0][0] if blocks else {}
        own = b.get("slice", "").strip()
        if own != slice_id and not (not own and set(md.as_list(b.get("answers"))) & set(q_ids)):
            continue
        why = dict(sections(t)).get("3. Why", "")
        out.append({"file": p, "name": n, "text": t, "fm": md.front_matter(t), "block": b,
                    "nblocks": len(blocks), "steps": steps_in(why), "cases": md.as_list(b.get("cases"))})
    return out


def slice_decisions(slice_dir, dec_dir, B):
    """Every decision page of the slice: its own pages, and the person's book decisions it reuses.
    check.py, list_open.py and name_decisions.py all read this one list, so they agree (#235).
    A page is "reused" when it has no slice key, is agreed, and a person's PM answer row backs it
    (pm_answered; B is the parsed book). Else a page with no slice key is this slice's own page with
    the key missing, and check.py asks it for everything. A reused page's cases are the rows and hard parts of
    the questions it answers in this slice."""
    cases = read_cases(os.path.join(slice_dir, "cases.md"))
    work, _, _ = open_work(cases, read_hard_parts(os.path.join(slice_dir, "hard-parts.md")))
    decs = read_decisions(dec_dir, slice_id_of(slice_dir, cases["fm"]), set(work) | set(cases["questions"]))
    for d in decs:
        d["reused"] = (not d["block"].get("slice", "").strip() and d["fm"].get("status", "").strip() == "agreed"
                       and pm_answered(d, B))
        if d["reused"]:
            d["cases"] = [c for q in md.as_list(d["block"].get("answers")) if q in work
                          for c in work[q]["rows"] + work[q]["hps"]]
    return decs


def read_questions(path):
    """{q id: {"block", "steps", "heading"}} from questions.md. Each question sits under '## <q id>'.
    Question blocks with asked_by: release-to-test are skipped (S7 adds them; they have no ten steps)."""
    out = {}
    if not os.path.exists(path):
        return out
    t = read(path)
    for h, body in sections(t):
        blocks = list(md.fenced(body, "question"))
        if not h.startswith("q.") and not blocks:
            continue
        b = blocks[0][0] if blocks else {}
        if b.get("asked_by", "").strip() == "release-to-test":
            continue    # the release step's move question: it has no ten steps, and S3 does not answer it
        qid = b.get("id", "").strip() or h.strip()
        out[qid] = {"block": b, "steps": steps_in(body), "heading": h.strip(), "nblocks": len(blocks)}
    return out


YES_NO = re.compile(r"^(yes|no)\b[,;:\s-]*(.*)$", re.I | re.S)


def yes_no(cell):
    """(yes|no, reason) from a door test answer: 'no, <reason>', 'no: <reason>', 'no; <reason>' or 'no'. None when it
    says neither. The one reader of a door test answer, for the maker's door_tests and the reviewer's blind cells."""
    m = YES_NO.match((cell or "").strip())
    return (m.group(1).lower(), m.group(2).strip()) if m else None


def door_tests(v):
    """{test name: (yes|no|?, reason)} from '- <test>: yes|no, <reason>' lines."""
    out = {}
    for ln in lines_of(v):
        m = re.match(r"^([a-z ]+):\s*(.*)$", ln.strip())
        if m and yes_no(m.group(2)):
            out[m.group(1).strip()] = yes_no(m.group(2))
    return out


def read_standing(path):
    """Numbers of the standing answers the person already gave (a numbered list)."""
    if not path or not os.path.exists(path):
        return set()
    return {int(m.group(1)) for m in re.finditer(r"^(\d+)\. ", read(path), re.M)}


# ---------------------------------------------------------------- reference product

def default_ref_alias():
    """The first alias in reference.aliases of product-book.json ("pm" when the app has no reference docs)."""
    return (settings.load().get("reference.aliases") or ["pm"])[0]


def reference_root(book, aliases, ref_alias, given=None):
    if given:
        return os.path.abspath(given)
    if ref_alias in aliases:
        return aliases[ref_alias]
    docs = settings.load().folder("reference_docs")
    return str(docs) if docs else os.path.normpath(os.path.join(os.path.abspath(book), "..", "reference-docs"))


def _sing(w):
    return w[:-1] if len(w) > 3 and w.endswith("s") and not w.endswith("ss") else w


def topic_words(ids, extra=""):
    """Plain words from the case ids and the hard-part ids, plus any words the agent added."""
    words = set()
    for i in ids:
        for w in re.split(r"[.~_/\-\s]+", i.lower()):
            if w and w not in STOP and not w.isdigit():
                words.add(_sing(w))
    for w in re.split(r"[,;\s]+", (extra or "").lower()):
        if w and w not in STOP:
            words.add(_sing(w))
    return words


_PAGES = {}


def reference_pages(root):
    if root not in _PAGES:
        base = os.path.join(root, "pages") if os.path.isdir(os.path.join(root, "pages")) else root
        found = []
        for d, subs, names in os.walk(base):
            subs[:] = [s for s in subs if "release-notes" not in s and not s.startswith(".")]
            for n in names:
                if n.endswith(".md"):
                    found.append(os.path.relpath(os.path.join(d, n), root))
        _PAGES[root] = sorted(found)
    return _PAGES[root]


def candidate_pages(root, words, n=5):
    """Reference pages whose file name holds 2 or more of the words, best first. Scripts find, agents judge."""
    scored = []
    for rel in reference_pages(root):
        stem = {_sing(w) for w in os.path.splitext(os.path.basename(rel))[0].lower().split("-")}
        hit = len(words & stem)
        if hit >= 2:
            scored.append((-hit, len(rel), rel))
    return [r for _, _, r in sorted(scored)[:n]]


def flat(s):
    return re.sub(r"\s+", " ", re.sub(r"[*\\`]", "", s or "")).strip()


def find_quote(src, aliases):
    """None when the quote is on one line of its file, otherwise the reason it was not found."""
    m = SRC.fullmatch((src or "").strip())
    if not m:
        return "not a source: alias:path \"quote\""
    alias, path, quote = m.groups()
    if alias not in aliases:
        return f"alias {alias} is not in the book's alias table"
    full = os.path.join(aliases[alias], path)
    if not os.path.isfile(full):
        return f"no file {full}"
    q = flat(quote)
    if any(q in flat(ln) for ln in read(full).splitlines()):
        return None
    return f"quote not in {path}"


def ref_path_of(v, ref_alias):
    """'ref:pages/a/b.md' or 'ref:pages/a/b.md "q"' -> 'pages/a/b.md' (paths relative to the reference root)."""
    m = re.match(rf"^{re.escape(ref_alias)}:([^\s:\"]+)", (v or "").strip())
    return m.group(1) if m else None


# ---------------------------------------------------------------- answers written back (S3 -> cases.md, chg.md)

ROW_WORDS = ("block", "cascade", "clear", "keep", "copy", "old-for-started", "new-for-all")


def split_row(line):
    """'| a | b \\| c |' -> ['a', 'b \\| c']. Keeps escaped bars inside a cell."""
    return [c.strip() for c in re.split(r"(?<!\\)\|", line.strip())[1:-1]]


def join_row(cells):
    return "| " + " | ".join(cells) + " |"


def row_answers(b, case_ids):
    """{row id: answer word} from the decision key row_answer.
    'row_answer: block' gives every row; 'row_answer: [id: block; id: keep]' gives one word per row."""
    v = (b.get("row_answer") or "").strip()
    if not v:
        return {}
    if v.startswith("[") and v.endswith("]"):
        v = v[1:-1]
    out = {}
    for part in [x.strip() for x in v.split(";") if x.strip()]:
        if ":" in part:
            rid, w = part.rsplit(":", 1)
            out[rid.strip()] = w.strip()
        else:
            for rid in case_ids:
                out.setdefault(rid, part)
    return out


def _tables_edit(text, need, fix):
    """Calls fix(header, cells) on every row of every table whose header has all of need.
    fix returns new cells or None. Returns the new text."""
    lines = text.split("\n")
    header = None
    for i, ln in enumerate(lines):
        s = ln.strip()
        if not s.startswith("|"):
            header = None
            continue
        cells = split_row(s)
        if header is None:
            header = cells
            continue
        if all(set(c) <= set("-: ") for c in cells):
            continue
        if all(k in header for k in need) and len(cells) == len(header):
            new = fix(header, cells)
            if new is not None:
                lines[i] = join_row(new)
    return "\n".join(lines)


def _set_key(block_text, key, value):
    if re.search(rf"^{key}:.*$", block_text, re.M):
        return re.sub(rf"^{key}:.*$", f"{key}: {value}", block_text, count=1, flags=re.M)
    return block_text.rstrip("\n") + f"\n{key}: {value}\n"


def set_question(text, qid, status, answer):
    """The text with the status: and answer: of question block qid set. Unchanged when no block has that id.
    name_decisions.py uses it on cases.md, and on questions.md for a person's book decision."""
    m = re.search(rf"```question\n((?:(?!```)[\s\S])*?^id: {re.escape(qid)}\s*$(?:(?!```)[\s\S])*?)```", text, re.M)
    if not m:
        return text
    body = m.group(1)
    nb = _set_key(_set_key(body, "status", status), "answer", answer)
    return text[:m.start(1)] + nb + text[m.end(1):]


def write_answers(slice_dir, decs, book_defs=None):
    """Writes each decision of the slice back into cases.md and chg.md. Returns a list of what it changed.
    - cases.md: each row the decision names (cases:) gets the decision id in its reason, and the decision's
      row_answer word when it gives one (also over an older answer: a fix round may change the pick);
      each question it answers gets status: answered and answer: <chosen> (<dec id>).
    - chg.md: each row the decision changes (changes:) gets 'decided: <dec id>: <chosen>' in its what cell.
      An older 'decided: <dec id>: ...' part is replaced with the chosen text of today. A book id it
      changes that chg.md does not list yet is added as a changed row.
    - questions.md: each question a person's book decision (reused) answers gets status: answered and
      answer: <chosen> (<dec id>). Never for the slice's own pages: the person answers those there."""
    done, book_defs = [], book_defs or {}
    cases_p = os.path.join(slice_dir, "cases.md")
    chg_p = os.path.join(slice_dir, "chg.md")
    ct = read(cases_p) if os.path.exists(cases_p) else ""
    gt = read(chg_p) if os.path.exists(chg_p) else ""
    for d in decs:
        b = d["block"]
        did = d["fm"].get("id") or b.get("id", "")
        chosen = (b.get("chosen") or "").strip()
        cases = d.get("cases", md.as_list(b.get("cases")))
        words = row_answers(b, cases)

        def fix_case(h, c, did=did, cases=cases, words=words):
            rid = c[h.index("id")]
            if rid not in cases:
                return None
            ai, ri = h.index("answer"), h.index("reason")
            new = list(c)
            if words.get(rid) in ROW_WORDS and new[ai] != words[rid]:
                new[ai] = words[rid]
            if did not in new[ri]:
                new[ri] = (new[ri].rstrip(". ") + f". Decided: {did}.").lstrip(". ")
            if new != c:
                done.append(f"cases.md {rid}: {new[ai]}, names {did}")
                return new
            return None
        ct = _tables_edit(ct, ["id", "answer", "reason", "question", "door"], fix_case)

        for q in md.as_list(b.get("answers")):
            nt = set_question(ct, q, "answered", f"{chosen} ({did})")
            if nt != ct:
                ct = nt
                done.append(f"cases.md {q}: answered")

        changes = md.as_list(b.get("changes"))
        seen = set()

        def fix_chg(h, c, did=did, changes=changes, seen=seen, chosen=chosen):
            rid = c[h.index("id")]
            if rid not in changes:
                return None
            seen.add(rid)
            wi = h.index("what")
            want = decided_part(did, chosen)
            if want in c[wi]:
                return None
            new = list(c)
            old = re.compile(rf"decided: {re.escape(did)}(?=[:;]|$).*?(?=; decided: |$)")
            if old.search(new[wi]):
                new[wi] = old.sub(lambda _m: want, new[wi], count=1)
                done.append(f"chg.md {rid}: chosen text of {did} refreshed")
            else:
                new[wi] = f"{new[wi]}; {want}".lstrip("; ")
                done.append(f"chg.md {rid}: names {did}")
            return new
        gt = _tables_edit(gt, ["id", "what"], fix_chg)
        missing = [i for i in changes if i not in seen and i in book_defs]
        if missing and gt:
            add = "\n".join(join_row([i, "changed", (book_defs[i] or [""])[0], decided_part(did, chosen)])
                            for i in missing)
            gt = _append_chg_rows(gt, add)
            m = re.search(r"(```change\n(?:(?!```)[\s\S])*?^changed:)([^\n]*)$", gt, re.M)
            if m:
                cur = md.as_list(m.group(2))
                gt = gt[:m.start(2)] + " [" + ", ".join(cur + [i for i in missing if i not in cur]) + "]" + gt[m.end(2):]
            done += [f"chg.md {i}: added as changed by {did}" for i in missing]
    if ct:
        with open(cases_p, "w") as fh:
            fh.write(ct)
    if gt:
        with open(chg_p, "w") as fh:
            fh.write(gt)
    # questions.md: a question a person's book decision answers is answered there too, so the slice
    # never asks the person again what one PM answer row already settled for every slice
    qs_p = os.path.join(slice_dir, "questions.md")
    qt = read(qs_p) if os.path.exists(qs_p) else ""
    nq = qt
    for d in decs:
        if not d.get("reused"):
            continue
        did = d["fm"].get("id") or d["block"].get("id", "")
        for q in md.as_list(d["block"].get("answers")):
            t2 = set_question(nq, q, "answered", f"{(d['block'].get('chosen') or '').strip()} ({did})")
            if t2 != nq:
                nq = t2
                done.append(f"questions.md {q}: answered")
    if nq != qt:
        with open(qs_p, "w") as fh:
            fh.write(nq)
    return done


def decided_part(did, chosen):
    """What a chg.md what cell says for a decision that changes the row (name_decisions.py writes it)."""
    return f"decided: {did}: {chosen}"


def _block_span(text, kind, bid):
    """(start, end) of the body of the ```<kind> block whose id is bid, or None."""
    m = re.search(rf"```{kind}\n((?:(?!```)[\s\S])*?^id: {re.escape(bid)}\s*$(?:(?!```)[\s\S])*?)```", text, re.M)
    return (m.start(1), m.end(1)) if m else None


def _key_of(body, key):
    m = re.search(rf"^{key}:(.*)$", body, re.M)
    return m.group(1).strip() if m else ""


def _waits_on(q):
    return re.compile(rf"\bwaits? (?:on|for) {re.escape(q)}\b")


def write_book(book, decs):
    """#233: the book half of each decision, written at S3 so the book is whole after every step.
    The decision page is in <book>/decisions/ already; this writes what the book check reads with it:
    - each book rule in changes: gets decision: <dec id> when it says none (K60), and status: decided when it
      was unknown or conflict (K50). Its new sentence still waits in chg.md section 3 for write-back (S9);
    - each book question in answers: that is not answered yet gets status: answered and answer: <chosen> (<dec id>);
    - an example block that says it 'waits on' that question gets 'follows <dec id>: <chosen>' instead (K58).
    Returns a list of what it changed. Running it twice changes nothing the second time."""
    B = parse(book)
    edits, done = {}, []

    def text_of(rel):
        if rel not in edits:
            edits[rel] = read(os.path.join(book, rel))
        return edits[rel]

    for d in decs:
        b = d["block"]
        did = d["fm"].get("id") or b.get("id", "")
        chosen = (b.get("chosen") or "").strip()
        for rid in md.as_list(b.get("changes")):
            r = B["rules"].get(rid)
            if not r:
                continue
            t = text_of(r["_file"])
            span = _block_span(t, "rule", rid)
            if not span:
                continue
            body = new = t[span[0]:span[1]]
            if _key_of(body, "decision") in ("", "none"):
                new = _set_key(new, "decision", did)
            if _key_of(body, "status") in ("unknown", "conflict"):
                new = _set_key(new, "status", "decided")
            if new != body:
                edits[r["_file"]] = t[:span[0]] + new + t[span[1]:]
                done.append(f"book {rid}: decision {did}")
        for q in md.as_list(b.get("answers")):
            qd = B["questions"].get(q)
            t = text_of(qd["_file"]) if qd else ""
            span = qd and _block_span(t, "question", q)
            if span and _key_of(t[span[0]:span[1]], "status") != "answered":    # a person's own answer stays
                nt = set_question(t, q, "answered", f"{chosen} ({did})")
                if nt != t:
                    edits[qd["_file"]] = nt
                    done.append(f"book {q}: answered")
            for eid, e in B["examples"].items():
                t = text_of(e["_file"])
                span = _block_span(t, "example", eid)
                if not span or not _waits_on(q).search(t[span[0]:span[1]]):
                    continue
                body = _waits_on(q).sub(f"follows {did}: {chosen}", t[span[0]:span[1]])
                edits[e["_file"]] = t[:span[0]] + body + t[span[1]:]
                done.append(f"book {eid}: follows {did}")
    for rel, t in edits.items():
        p = os.path.join(book, rel)
        if read(p) != t:
            with open(p, "w") as fh:
                fh.write(t)
    return done


def _append_chg_rows(text, rows):
    """Adds rows at the end of the first table that has id and what columns."""
    lines = text.split("\n")
    header, last = None, None
    for i, ln in enumerate(lines):
        s = ln.strip()
        if s.startswith("|"):
            if header is None:
                header = split_row(s)
            if "id" in header and "what" in header:
                last = i
        else:
            if last is not None:
                break
            header = None
    if last is None:
        return text
    lines.insert(last + 1, rows)
    return "\n".join(lines)


def answers_not_written(slice_dir, decs):
    """What check.py D20 blocks: a decision of the slice not yet written back into cases.md and chg.md."""
    bad = []
    cases_p = os.path.join(slice_dir, "cases.md")
    chg_p = os.path.join(slice_dir, "chg.md")
    C = read_cases(cases_p) if os.path.exists(cases_p) else {"rows": {}, "questions": {}}
    chg_rows = {}
    if os.path.exists(chg_p):
        for tb in md.tables(read(chg_p)):
            if "id" in tb["header"] and "what" in tb["header"]:
                for r in tb["rows"]:
                    chg_rows[r["id"].strip()] = r
    # a question is still open when no decision of the slice answers it and cases.md does not mark it answered
    decided = {q for d in decs for q in md.as_list(d["block"].get("answers"))}

    def still_open(r):
        return [q for q in q_ids(r.get("question", "")) if q not in decided
                and (C["questions"].get(q) or {}).get("status", "").strip() != "answered"]

    for d in decs:
        b = d["block"]
        did = d["fm"].get("id") or b.get("id", "")
        chosen = (b.get("chosen") or "").strip()
        cases = d.get("cases", md.as_list(b.get("cases")))
        words = row_answers(b, cases)
        for rid in cases:
            r = C["rows"].get(rid)
            if not r:
                continue
            if did not in r.get("reason", ""):
                bad.append(f"cases.md {rid}: reason does not name {did}; run name_decisions.py")
            if words.get(rid) and words[rid] not in ROW_WORDS:
                bad.append(f"cases.md {rid}: {did} gives row_answer '{words[rid]}', not one of {'|'.join(ROW_WORDS)}")
            elif words.get(rid) and r.get("answer", "").strip() != words[rid]:
                bad.append(f"cases.md {rid}: answer is '{r.get('answer', '').strip()}', but {did} says row_answer "
                           f"'{words[rid]}'; run name_decisions.py")
            elif r.get("answer", "").strip() == "unknown" and not still_open(r):
                # a row that also names a question still open stays unknown: an answer would decide that one too
                bad.append(f"cases.md {rid}: answer still unknown after {did}; give row_answer: <{'|'.join(ROW_WORDS)}> "
                           "in the decision, then run name_decisions.py")
        for q in md.as_list(b.get("answers")):
            qb = C["questions"].get(q)
            if qb is not None and qb.get("status", "").strip() != "answered":
                bad.append(f"cases.md {q}: status is '{qb.get('status', '')}', not answered; run name_decisions.py")
        for i in md.as_list(b.get("changes")):
            if i not in chg_rows:
                continue
            what = chg_rows[i].get("what", "")
            if did not in what:
                bad.append(f"chg.md {i}: what does not name {did}; run name_decisions.py")
            elif decided_part(did, chosen) not in what:
                bad.append(f"chg.md {i}: what names {did} with an old chosen text; run name_decisions.py")
    return bad


# ---------------------------------------------------------------- rule text written into chg.md section 3

def rule_texts(b):
    """{rule id: (title or '', sentence)} from the decision key rule_text.
    One line per rule: '- <rule id> · <title>: <sentence>', or '- <rule id>: <sentence>' to keep the title."""
    out = {}
    for ln in lines_of(b.get("rule_text", "")):
        m = re.match(r"^(\S+?)(?:\s+·\s+(.+?))?:\s+(\S.*)$", ln.strip())
        if m:
            out[m.group(1)] = ((m.group(2) or "").strip(), m.group(3).strip())
    return out


def changed_rules(b):
    """The rule ids in the decision's changes: list."""
    return [i for i in md.as_list(b.get("changes")) if shape(i) == "rule"]


def _sec3(text):
    """(start, end) of chg.md section 3 ('## 3. ...'), or None."""
    m = re.search(r"^## 3\.[^\n]*\n", text, re.M)
    if not m:
        return None
    n = re.search(r"^## ", text[m.end():], re.M)
    return m.end(), (m.end() + n.start() if n else len(text))


def _rule_in_sec3(text, rid):
    """(title, sentence) of '#### <rid> · <title>' and the line after it in section 3, or None."""
    s = _sec3(text)
    if not s:
        return None
    m = re.search(rf"^#### {re.escape(rid)} · ([^\n]*)\n([^\n]*)", text[s[0]:s[1]], re.M)
    return (m.group(1).strip(), m.group(2).strip()) if m else None


def _book_rule(book, rel, rid):
    """(title, section heading) of a rule on its book page, or ('', '')."""
    if not book or not rel or not os.path.isfile(os.path.join(book, rel)):
        return "", ""
    t = read(os.path.join(book, rel))
    m = re.search(rf"^#### {re.escape(rid)} · ([^\n]*)$", t, re.M)
    if not m:
        return "", ""
    heads = [h for h in re.finditer(r"^## ([^\n]*)$", t, re.M) if h.start() < m.start()]
    return m.group(1).strip(), (heads[-1].group(1).strip() if heads else "")


def _chg_pages(text):
    out = {}
    for tb in md.tables(text):
        if "id" in tb["header"] and "page" in tb["header"]:
            for r in tb["rows"]:
                out[r["id"].strip()] = r.get("page", "").strip()
    return out


def write_rule_texts(slice_dir, decs, book=None, book_defs=None):
    """Writes the rule_text of each decision into chg.md section 3: '#### <id> · <title>', then the sentence
    on the next line. A block already there gets the new sentence (and the new title, when rule_text gives one).
    A missing block is added under '### <page>, <section>', with the title from rule_text or the book.
    Returns a list of what it changed."""
    chg_p = os.path.join(slice_dir, "chg.md")
    if not os.path.exists(chg_p):
        return []
    t = read(chg_p)
    done, book_defs = [], book_defs or {}
    pages = _chg_pages(t)
    for d in decs:
        did = d["fm"].get("id", "")
        texts = rule_texts(d["block"])
        for rid in changed_rules(d["block"]):
            if rid not in texts:
                continue
            title, sentence = texts[rid]
            s = _sec3(t)
            if not s:
                done.append(f"chg.md has no section 3: {rid} not written")
                continue
            sec = t[s[0]:s[1]]
            m = re.search(rf"^#### {re.escape(rid)} · ([^\n]*)\n([^\n]*)", sec, re.M)
            if m:
                nxt = m.group(2)
                keep = "\n" + nxt if (not nxt.strip() or nxt.startswith(("#", "```", "|", "<!--"))) else ""
                block = f"#### {rid} · {title or m.group(1).strip()}\n{sentence}{keep}"
                if block != m.group(0):
                    sec = sec[:m.start()] + block + sec[m.end():]
                    done.append(f"chg.md section 3 {rid}: rule text from {did}")
            else:
                rel = pages.get(rid) or (book_defs.get(rid) or [""])[0]
                book_title, section = _book_rule(book, rel, rid)
                title = title or book_title
                if not title:
                    done.append(f"chg.md section 3 {rid}: NOT written, no title; write '- {rid} · <title>: ...' in rule_text")
                    continue
                block = f"#### {rid} · {title}\n{sentence}\n"
                head = f"### {rel}, {section or '2. Rules'}"
                hm = re.search(rf"^{re.escape(head)}[ \t]*$", sec, re.M)
                if hm:
                    nx = re.search(r"^### ", sec[hm.end():], re.M)
                    at = hm.end() + nx.start() if nx else len(sec)
                    rest = sec[at:]
                    sec = sec[:at].rstrip("\n") + "\n\n" + block + ("\n" + rest if rest.strip() else "")
                else:
                    sec = sec.rstrip("\n") + f"\n\n{head}\n\n{block}"
                if t[s[1]:]:
                    sec = sec.rstrip("\n") + "\n\n"
                done.append(f"chg.md section 3 {rid}: added from {did}")
            t = t[:s[0]] + sec + t[s[1]:]
    with open(chg_p, "w") as fh:
        fh.write(t)
    return done


def rule_texts_not_written(slice_dir, decs):
    """What check.py D21 blocks: a rule a decision changes whose new sentence is not in chg.md section 3."""
    bad = []
    chg_p = os.path.join(slice_dir, "chg.md")
    t = read(chg_p) if os.path.exists(chg_p) else ""
    for d in decs:
        did = d["fm"].get("id") or d["block"].get("id", "")
        texts = rule_texts(d["block"])
        for rid in changed_rules(d["block"]):
            if rid not in texts:
                bad.append(f"{did}: changes rule {rid} but has no rule_text line for it")
                continue
            have = _rule_in_sec3(t, rid)
            if not have:
                bad.append(f"chg.md section 3 has no '#### {rid} · <title>' block; run name_decisions.py")
            elif norm(have[1]) != norm(texts[rid][1]):
                bad.append(f"chg.md section 3 {rid}: sentence is not the rule_text of {did}; run name_decisions.py")
    return bad
