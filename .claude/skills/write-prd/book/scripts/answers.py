"""Builds the "what happens when" pages and the blocks the build writes into hand pages.

1. answers/<thing>-<action>.md: one page per action. It joins every fact the action reaches,
   pulled word for word from that fact's one home: its rules, the link rows of other things,
   people part way through, step kinds and triggers, history rows, other cases and open questions.
2. A block on each thing page: every action on another thing that changes this thing or its members.
3. A block on each action page and on the screens index that points at the answer pages.

Blocks sit between START and END. check.py strips them before it reads a page,
and checks that they equal a fresh build (K36).
"""
import os
import re
from collections import defaultdict

import md
from ids import shape, thing_of
from parse import START, END, END_COLS, ids_in, is_na, sections, strip_blocks

VERB_WORD = {"delete": "deleted", "archive": "archived", "merge": "merged"}


def answer_path(aid):
    t, a = aid.split(".", 1)
    return f"answers/{t}-{a}.md"


def link(from_rel, to_rel, label):
    return f"[{label}]({os.path.relpath(to_rel, os.path.dirname(from_rel) or '.')})"


def relink(text, src, dst):
    """Keep a relative link working when its words are copied from page src to page dst."""
    def fix(m):
        target = os.path.normpath(os.path.join(os.path.dirname(src), m.group(2)))
        return f"]({os.path.relpath(target, os.path.dirname(dst) or '.')})"
    return re.sub(r"\]\(((?!https?:)([^)#]+\.md))\)", fix, text)


def cell(v):
    return str(v).replace("|", "\\|").replace("\n", " ")


def control_actions(r):
    """The action ids a screen control names: one, or 2 or more ('a or b', 'a, b')."""
    v = r.get("action", "").strip()
    return [] if v.startswith("no action: ") or is_na(v) else [p for p in re.split(r", | or ", v) if shape(p) == "action"]


def cap(v):
    v = (v or "").strip()
    return v[:1].upper() + v[1:]


class Book:
    """Read-only helpers over the parsed book (check.parse)."""

    def __init__(self, B):
        self.B = B
        for k in ("files", "pages", "things", "actions", "rules", "examples", "questions", "links", "ripple",
                  "partway", "cases", "kinds", "controls", "actors", "conds", "partway_states", "states", "history"):
            setattr(self, k, B[k])
        self.ids_in = ids_in
        self.missing = B.setdefault("missing", set())   # (id, page) for ids a row names and no page defines
        self.rule_head = {}
        for rid, d in self.rules.items():
            before = d["_text"][: d["_off"]].rstrip().splitlines()
            sentence = next((ln for ln in reversed(before) if ln.strip()), "").strip()
            title = next((ln.split(" · ", 1)[1] for ln in reversed(before) if ln.startswith(f"#### {rid} · ")), rid)
            self.rule_head[rid] = (title.strip(), sentence)
        self.screens = {}
        for rel, t in self.files.items():
            for tb in md.tables(t):
                if tb["header"][:2] == ["id", "screen"]:
                    for r in tb["rows"]:
                        self.screens[r["id"]] = r
        self.listens = defaultdict(list)
        for kid, r in self.kinds.items():
            for h in self.ids_in(r["listens to"]):
                self.listens[h].append(kid)

    # ---- where a fact lives
    def home(self, i):
        """The page that defines id i."""
        if i in self.rules:
            return self.rules[i]["_file"]
        if i in self.questions:
            return self.questions[i]["_file"]
        if i in self.examples:
            return self.examples[i]["_file"]
        t = thing_of(i)
        if shape(i) in ("kind", "kinds-page"):
            return next((k["_file"] for k in self.kinds.values() if k["_list"] == ".".join(i.split(".")[:2])), None)
        if shape(i) == "action" and i in self.actions:
            return self.actions[i]["rel"]
        if t in self.things:
            return self.things[t]["rel"]
        return None

    def ref(self, frm, i):
        h = self.home(i)
        return link(frm, h, i) if h else f"`{i}`"

    def say(self, i):
        """What the home of id i says, word for word."""
        if i in self.rules:
            title, sentence = self.rule_head[i]
            return sentence
        if i in self.questions:
            # the question's own status says if it is open; an answered one is never called open (#216)
            q = self.questions[i]
            return ("Open question: " if q.get("status") != "answered" else "Answered question: ") + q.get("ask", "")
        if i in self.examples:
            e = self.examples[i]
            return f"Given {e.get('given', '').replace(chr(10), '; ')}. When {e.get('when', '')}. Then {e.get('then', '').replace(chr(10), '; ')}."
        if i in self.conds:
            return self.conds[i]["test, in plain words"]
        return ""

    def rule_status(self, i):
        d = self.rules.get(i)
        if not d:
            return ""
        qs = md.as_list(d.get("questions"))
        done = [q for q in qs if self.questions.get(q, {}).get("status") == "answered"]
        still = [q for q in qs if q not in done]
        return d.get("status", "") + (f"; open: {', '.join(still)}" if still else "") + \
            (f"; answered: {', '.join(done)}" if done else "")

    def answer_cell(self, v):
        """'keep label.delete.r.untag' -> ('keep', 'label.delete.r.untag'); 'n/a: why' -> ('n/a', 'why')."""
        v = (v or "").strip()
        if is_na(v):
            return "n/a", v[5:].strip()
        m = re.fullmatch(r"([a-z-]+) \(?([a-z][\w.~-]*)\)?", v)
        return (m.group(1), m.group(2)) if m else (v, "")

    def actor_name(self, i):
        return self.actors.get(i, {}).get("name", i)

    def kind_label(self, k):
        r = self.kinds.get(k)
        return f"{r['label']} ({k})" if r else k

    def title(self, aid):
        x = self.actions.get(aid)
        return self.pages[x["rel"]].get("title", aid) if x else aid

    def state_label(self, s):
        r = self.partway_states.get(s) or self.states.get(s)
        if r:
            return f"{r.get('state', s)} on {thing_of(s)}"
        if s in self.kinds:
            return f"{self.kinds[s]['label']} ({self.pages[self.kinds[s]['_file']].get('title', 'kinds')})"
        return s

    def starters(self, aid):
        out = []
        for cid, r in sorted(self.controls.items()):
            if aid in control_actions(r):
                scr = self.screens.get(".".join(cid.split(".")[:2]), {})
                out.append(("screen", cid, f"\"{r['control (words shown)']}\" on {scr.get('screen', cid)} ({r['where']})"))
        for kid, r in sorted(self.kinds.items()):
            if aid in self.ids_in(r["calls actions"]):
                out.append(("kind", kid, f"the {r['label']} kind on {self.pages[r['_file']].get('title', r['_list'])}"))
        for xid, r in sorted(self.actors.items()):
            if aid in self.ids_in(r.get("starts actions", "")):
                out.append(("actor", xid, f"{r['name']} ({r['type']})"))
        for b in self.actions.get(aid, {}).get("started_by", []):
            if b in self.actions and b != aid:
                out.append(("action", b, f"the action {self.title(b)}"))
        return out

    def members(self, tid):
        """Things that hold people part way through and store a link to tid."""
        holders = {thing_of(s) for s in self.partway_states}
        return sorted({thing_of(l) for l, r in self.links.items() if r["to"] == tid and thing_of(l) in holders and thing_of(l) != tid})

    def kinds_storing(self, lid):
        return sorted(k for k, r in self.kinds.items() if lid in self.ids_in(r["stores links"]))

    def trigger_status(self, k):
        """The catalogue status of a history type that is ITSELF a trigger type; None otherwise.

        A trigger type is subscribed to by its stored value or type id, not by another kind
        naming it in `listens to` — so its `listens to` cell is `n/a` by convention and the
        `listens` map is empty for it. An empty `listens` list therefore must never be read as
        "nothing listens to this". Computed from the catalogue, never from `listens`.

        The status matters as much as the kind: only `built` is really subscribable. `gated`
        says so itself ("not subscribable until Walk loop ships"), and `planned` and
        `unsupported` are not there at all — claiming a subscriber for those would trade one
        false generated claim for another.
        """
        r = self.kinds.get(k)
        if not r or "trigger:" not in (r.get("value stored") or ""):
            return None
        return (r.get("status") or "").strip()


# ------------------------------------------------------------------ answer pages

def end_of_life(bk, tid, col, seen, depth=0):
    """Links into tid and their answer for col. A cascade takes the holder too, so follow it."""
    rows = []
    for lid, r in sorted(bk.links.items()):
        if r["to"] != tid:
            continue
        rows.append((depth, lid, r))
        holder = thing_of(lid)
        ans, _ = bk.answer_cell(r[col])
        if ans == "cascade" and holder not in seen and depth < 4:
            rows += end_of_life(bk, holder, col, seen | {holder}, depth + 1)
    return rows


def answer_page(bk, aid):
    x = bk.actions[aid]
    rel = answer_path(aid)
    tid, verb = x["thing"], x["verb"]
    src = x["rel"]
    text = bk.files[src]
    title = bk.title(aid)
    qs = []          # questions met on the way, in order
    other_rules = []  # rules on other pages this action depends on
    missing = []      # rule ids a row names that no page defines (check K03 counts them)

    def note_ids(v):
        for i in bk.ids_in(v or ""):
            if shape(i) == "question" and i not in qs:
                qs.append(i)
            if shape(i) == "rule" and i not in bk.rules:
                if i not in missing:
                    missing.append(i)
                    bk.missing.add((i, src))
            elif shape(i) == "rule" and bk.rules[i]["_file"] != src and i not in other_rules:
                other_rules.append(i)

    out = [f"---\nid: book.answer-{aid.replace('.', '-')}\nkind: generated\ntitle: What happens when someone does this: {title}\nstatus: generated\n---\n",
           f"# What happens when: {title}\n",
           f"Action `{aid}`. Made by `build.py` from the one home of each fact. Do not edit by hand.",
           f"Each line names where its words come from. The action's own page is {link(rel, src, src)}.\n"]

    # in short
    own_rules = [r for r, d in bk.rules.items() if d["_file"] == src]
    rip = sorted((k, r) for k, r in bk.ripple.items() if k.split("~")[0] == aid)
    pw = sorted((k, r) for k, r in bk.partway.items() if k.split("~")[0] == aid)
    col = END_COLS.get(verb)
    eol = end_of_life(bk, tid, col, {tid}) if col else []
    copy_rows = sorted((l, r) for l, r in bk.links.items() if thing_of(l) == tid) if verb == "copy" else []
    starters = bk.starters(aid)

    out.append("## In short\n")
    out.append(f"- **Who may:** {', '.join(f'{bk.actor_name(a)} (`{a}`)' for a in x['who_may']) or 'nobody named'}.")
    out.append(f"- **Started from:** {'; '.join(s[2] for s in starters) or 'nothing names it'}.")
    if x.get("started_from"):
        out.append(f"- **Where the code starts it:** {', '.join(f'`{s}`' for s in x['started_from'])}.")
    stat = defaultdict(int)
    for r in own_rules:
        stat[bk.rules[r].get("status")] += 1
    out.append(f"- **Its own rules:** {len(own_rules)} ({', '.join(f'{v} {k}' for k, v in sorted(stat.items())) or 'none'}).")
    out.append(f"- **Linked things it reaches:** {len(rip) + len(eol) + len(copy_rows)} rows. **People part way through:** {len(pw)} rows.")
    glance = [f"{r['link']} → {r['answer']}" for _, r in rip]
    glance += [f"{lid} → {bk.answer_cell(r[col])[0]}" for _, lid, r in eol if bk.answer_cell(r[col])[0] != "n/a"]
    glance += [f"{l} → {bk.answer_cell(r['if holder copied'])[0]}" for l, r in copy_rows if bk.answer_cell(r["if holder copied"])[0] != "n/a"]
    glance += [f"people in {k.split('~')[1]} → {r['answer']}" for k, r in pw if not is_na(r["answer"])]
    if glance:
        out.append(f"- **At a glance:** {'; '.join(glance)}. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.")
    out.append("")

    # 1
    secs = dict(sections(text))
    out.append("## 1. What it does\n")
    out.append(relink(secs.get("1. What it does", "").strip(), src, rel))
    out.append(f"\n(from {link(rel, src, src)})\n")

    # 2 rules
    out.append("## 2. Rules it follows\n")
    if not own_rules:
        out.append("None of its own.\n")
    for r in sorted(own_rules, key=lambda r: bk.rules[r]["_off"]):
        title_r, sentence = bk.rule_head[r]
        d = bk.rules[r]
        note_ids(" ".join(md.as_list(d.get("questions"))))
        out.append(f"#### {r} · {title_r}")
        out.append(relink(sentence, src, rel))
        out.append(f"- Status: {bk.rule_status(r)}.")
        uses = [u for u in md.as_list(d.get("uses")) if u in bk.conds]
        for u in uses:
            out.append(f"- Uses the test {bk.ref(rel, u)} ({bk.conds[u]['name']}): {bk.conds[u]['test, in plain words']}")
        exs = md.as_list(d.get("examples"))
        for e in exs:
            if e in bk.examples:
                out.append(f"- Example {e}: {bk.say(e)}")
        out.append("")

    shown = set(own_rules)   # rule sentences already on this page

    def why_lines(pad, *texts):
        """The rule or question behind a row, and any rule its text points at; a sentence once per page."""
        lines = []
        for i in dict.fromkeys(j for t in texts for j in ([t.strip()] if t.strip() in bk.rules or t.strip() in bk.questions else []) + bk.ids_in(t)):
            if i in bk.rules:
                if i in shown:
                    lines.append(f"{pad}  - Rule {bk.ref(rel, i)} · {bk.rule_head[i][0]} (its words are above).")
                else:
                    shown.add(i)
                    lines.append(f"{pad}  - Rule {bk.ref(rel, i)} ({bk.rule_status(i)}): {relink(bk.say(i), bk.home(i), rel)}")
            elif i in bk.questions:
                lead = "Decided" if bk.questions[i].get("status") == "answered" else "Not decided"
                lines.append(f"{pad}  - {lead}: {bk.ref(rel, i)}. {bk.say(i)}")
        return lines

    # 3 linked things
    out.append("## 3. What happens to linked things\n")
    if rip:
        out.append("### Links this action changes\n")
        for k, r in rip:
            l = r["link"]
            lr = bk.links.get(l, {})
            note_ids(r["rule"])
            note_ids(r["answer"] + " " + r["what happens to the linked thing"])
            out.append(f"- **{l}** ({thing_of(l)} → {lr.get('to', '?')}): **{r['answer']}**. {cap(r['what happens to the linked thing'])}.")
            out += why_lines("", r["rule"], r["what happens to the linked thing"])
        out.append("")
    if eol:
        out.append(f"### Things that point at this {tid}, when it is {VERB_WORD[verb]}\n")
        out.append("Each answer lives on the link row of the thing that stores the id. A cascade takes that thing too, so its own links are listed under it. "
                   "Those lower rows say what happens when that thing is deleted by itself; the cascade rule above them comes first.\n")
        for depth, lid, r in eol:
            ans, why = bk.answer_cell(r[col])
            pad = "  " * depth
            note_ids(r[col])
            what = f"{thing_of(lid)} stores it at {r['stored at']}"
            if ans == "n/a":
                out.append(f"{pad}- **{lid}** ({what}): n/a, {why}.")
                continue
            out.append(f"{pad}- **{lid}** ({what}): **{ans}**. Home: {bk.ref(rel, lid)}.")
            out += why_lines(pad, why)
        out.append("")
    if copy_rows:
        out.append(f"### Links the {tid} stores, when it is copied\n")
        for lid, r in copy_rows:
            ans, why = bk.answer_cell(r["if holder copied"])
            note_ids(r["if holder copied"])
            if ans == "n/a":
                out.append(f"- **{lid}** (to {r['to']}): n/a, {why}.")
                continue
            out.append(f"- **{lid}** (to {r['to']}): **{ans}**. Home: {bk.ref(rel, lid)}.")
            out += why_lines("", why)
        out.append("")
    if not (rip or eol or copy_rows):
        out.append("None: it changes no link, and no end-of-life or copy answer applies.\n")

    # 4 people part way through
    out.append("## 4. People part way through\n")
    if not pw:
        out.append("None: no part-way state reaches this action.\n")
    for k, r in pw:
        s = k.split("~")[1]
        note_ids(r["rule"] + " " + r["what happens to the person"] + " " + r["answer"])
        out.append(f"- **{bk.state_label(s)}** (`{s}`): **{r['answer']}**. {cap(r['what happens to the person'])}.")
        out += why_lines("", r["rule"], r["what happens to the person"])
    out.append("")

    # 5 kinds and triggers
    out.append("## 5. Step kinds and triggers it reaches\n")
    n5 = len(out)
    ks = [s_ for s_ in starters if s_[0] == "kind"]
    if ks:
        out.append("Kinds that run this action:\n")
        for _, kid, txt in ks:
            out.append(f"- {bk.kind_label(kid)}: {txt}. Home: {bk.ref(rel, kid)}.")
        out.append("")
    if x["edits_kinds"]:
        out.append(f"It edits a list that people walk through ({', '.join(x['edits_kinds'])}). Each kind with an outside effect has its row in section 4.\n")
    if x["writes_history"]:
        out.append("History types it writes, and the triggers that listen to them:\n")
        for h in x["writes_history"]:
            trig = bk.listens.get(h, [])
            trig_status = bk.trigger_status(h)
            if trig:
                who = ", ".join(bk.kind_label(t) for t in trig)
            elif trig_status == "built":
                # A type that is itself a trigger type is subscribed to by its own value, not by
                # another kind naming it in `listens to`. Saying "none" here told readers that
                # nothing could listen to a row a campaign listens to directly.
                who = "it is itself a trigger type, so any campaign subscribed to it listens"
            elif trig_status:
                # A trigger type nobody can subscribe to yet. "None" is true but says nothing;
                # claiming a subscriber would be the same defect in the other direction.
                who = f"none: it is a trigger type, but its status is {trig_status}, so nothing can subscribe to it yet"
            else:
                who = "none"
            out.append(f"- {bk.kind_label(h)}. Triggers that listen: {who}.")
        c = bk.cases.get(f"{aid}.k.fires-again")
        if c:
            v = c["rule, example or reason"]
            note_ids(v)
            out.append(f"- Can such a trigger fire again? {'No: ' + v[5:].strip() if is_na(v) else bk.ref(rel, v) + '. ' + bk.say(v)}")
        out.append("")
    reached = sorted({r["link"] for _, r in rip} | {lid for _, lid, _ in eol} | {l for l, _ in copy_rows})
    stored = [(l, bk.kinds_storing(l)) for l in reached]
    stored = [(l, k) for l, k in stored if k]
    if stored:
        out.append("Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):\n")
        for l, k in stored:
            out.append(f"- {l}: {', '.join(bk.kind_label(i) for i in k)}.")
        out.append("")
    if len(out) == n5:
        out.append("None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.\n")

    # 6 history
    out.append("## 6. History rows it writes\n")
    hist = [(rel_, r) for rel_, r in bk.history if aid in bk.ids_in(r["action"])]
    if not hist and not x["writes_history"]:
        out.append("None: no history rule names this action.\n")
    for rel_, r in hist:
        note_ids(" ".join(v for k, v in r.items() if k != "_line"))
        out.append(f"- {bk.ref(rel, r['id'])}: {r['record written']}. Copies: {r['copies fields']}. Name readable after the target is deleted: {r['name readable after target delete']}. Kept for: {r['kept for']}.")
    for h in x["writes_history"]:
        out.append(f"- A person's history row of type {bk.kind_label(h)}; see {bk.ref(rel, h)}.")
    out.append("")

    # 7 other cases
    out.append("## 7. Other cases\n")
    for k, c in sorted(bk.cases.items()):
        if not k.startswith(aid + ".k."):
            continue
        v = c["rule, example or reason"].strip()
        note_ids(v)
        if is_na(v):
            out.append(f"- **{c['case']}**: n/a, {v[5:].strip()}.")
        elif v in bk.rules:
            out.append(f"- **{c['case']}**: {bk.ref(rel, v)} · {bk.rule_head[v][0]} ({bk.rule_status(v)}).")
        else:
            out.append(f"- **{c['case']}**: {bk.ref(rel, v)}. {bk.say(v)}")
    out.append("")

    # 8 screen text
    rows = []
    for tb in md.tables(text):
        if tb["header"][:2] == ["id", "screen control"]:
            rows += [r for r in tb["rows"] if r["match"].strip() != "yes"]
    out.append("## 8. Where the screen says something else\n")
    if not rows:
        out.append("None: no row on its page says the screen and the system disagree.\n")
    if rows:
        for r in rows:
            note_ids(r["rule"])
            out.append(f"- {r['screen control']} shows: {r['text shown']}. What really happens: {r['what really happens']} (rule {bk.ref(rel, r['rule'])}).")
        out.append("")

    # rules on other pages
    for q in [q for q, d in bk.questions.items() if d["_file"] == src]:
        if q not in qs:
            qs.append(q)
    for r in list(other_rules):
        note_ids(" ".join(md.as_list(bk.rules[r].get("questions"))))
    out.append("## 9. Rules on other pages that decide part of this\n")
    if not other_rules and not missing:
        out.append("None.\n")
    for r in other_rules:
        out.append(f"- {bk.ref(rel, r)} · {bk.rule_head[r][0]} ({bk.rule_status(r)}).")
    for r in missing:
        out.append(f"- `{r}` · missing: a row names this rule, and no page defines it.")
    out.append("")

    # questions
    out.append("## 10. Open questions on the way\n")
    if not qs:
        out.append("None.\n")
    for q in sorted(qs, key=lambda q: (bk.questions.get(q, {}).get("door") != "one-way", q)):
        d = bk.questions.get(q)
        if not d:
            continue
        out.append(f"- {bk.ref(rel, q)} ({d.get('door')} door, {d.get('status')}): {d.get('ask')} If no answer: {d.get('default_if_no_answer')}.")
    out.append("")
    out.append(f"See also: {link(rel, bk.things[tid]['rel'], 'the ' + tid + ' page')}, "
               f"{link(rel, 'generated/points-at-me.md', 'points at me')}, {link(rel, 'answers/index.md', 'all answer pages')}.")
    return rel, "\n".join(out) + "\n"


def answers_index(bk):
    out = ["---\nid: book.answers\nkind: generated\ntitle: What happens when\nstatus: generated\n---\n",
           "# What happens when\n",
           "Made by `build.py`. Do not edit by hand.",
           "One page per action. Each page joins every rule, linked thing, person part way through, kind, trigger, history row and open question that the action reaches.",
           "Find the thing, then the action. The question \"what happens when someone deletes a <thing>\" is answered on `<thing>-delete.md`.\n"]
    by = defaultdict(list)
    for a, x in bk.actions.items():
        by[x["thing"]].append(a)
    for tid in sorted(by, key=lambda t: bk.things[t]["rel"]):
        out.append(f"## {tid}\n")
        out.append(f"Thing page: {link('answers/index.md', bk.things[tid]['rel'], bk.things[tid]['rel'])}\n")
        for a in sorted(by[tid]):
            out.append(f"- {link('answers/index.md', answer_path(a), bk.title(a))} (`{a}`)")
        out.append("")
    return "\n".join(out) + "\n"


# ------------------------------------------------------------------ blocks in hand pages

def reaches_me(bk, tid):
    rel = bk.things[tid]["rel"]
    own = sorted(a for a, x in bk.actions.items() if x["thing"] == tid)
    out = [START]
    if bk.things[tid]["status"] == "planned":
        out.append("\n## Points at me (made by the script)\n")
    if own:
        out.append("**What happens when someone acts on it:** " +
                   ", ".join(link(rel, answer_path(a), bk.title(a)) for a in own) + ".\n")
    mem = bk.members(tid)
    ins = [(l, r) for l, r in sorted(bk.links.items()) if r["to"] == tid]
    if ins:
        out.append("**Links that store my id.** Each row is defined on the holder's page, with its answers when I am deleted, archived or merged.\n")
        out.append("| link | held by | depends on | if I am deleted | if I am archived | if I am merged |")
        out.append("|---|---|---|---|---|---|")
        for l, r in ins:
            out.append(f"| {l} | {link(rel, bk.things[thing_of(l)]['rel'], thing_of(l))} | {r['depends on']} | {cell(r['if target deleted'])} | {cell(r['if target archived'])} | {cell(r['if target merged'])} |")
        out.append("")
    out.append("**Everything that reaches me.** Every action on another thing that changes this thing" +
               (f" or its members ({', '.join(mem)})" if mem else "") + ". The answer and its rule live on the page in the last column.\n")
    rows = []
    # a. links this thing stores, when their target is deleted, archived or merged
    for lid, r in sorted(bk.links.items()):
        if thing_of(lid) != tid:
            continue
        for a, x in sorted(bk.actions.items()):
            col = END_COLS.get(x["verb"])
            if x["thing"] != r["to"] or not col or x["thing"] == tid:
                continue
            ans, why = bk.answer_cell(r[col])
            if ans == "n/a":
                continue
            what = bk.rule_head.get(why, (bk.questions.get(why, {}).get("ask", why), ""))[0]
            rows.append((a, lid, ans, what, why, a))
    # b. ripple rows of other things' actions on a link this thing stores, or a link into it
    for k, r in sorted(bk.ripple.items()):
        a = k.split("~")[0]
        l = r["link"]
        if a not in bk.actions or bk.actions[a]["thing"] == tid:
            continue
        if thing_of(l) == tid or bk.links.get(l, {}).get("to") == tid:
            rows.append((a, l, r["answer"], r["what happens to the linked thing"], r["rule"], a))
    # c. part-way rows of other things' actions on this thing's or its members' people
    for k, r in sorted(bk.partway.items()):
        a, s = k.split("~")
        if a not in bk.actions or bk.actions[a]["thing"] == tid or shape(s) != "state":
            continue
        if is_na(r["answer"]):
            continue
        if thing_of(s) == tid or thing_of(s) in mem:
            rows.append((a, s, r["answer"], r["what happens to the person"], r["rule"], a))
    if rows:
        out.append("| when someone does | through | answer | what happens | decided by | full answer |")
        out.append("|---|---|---|---|---|---|")
        for a, via, ans, what, why, page in rows:
            out.append(f"| {a} ({cell(bk.title(a))}) | {via} | {ans} | {cell(what)} | {why} | {link(rel, answer_path(page), 'open')} |")
        out.append("")
    else:
        out.append("Nothing on another thing reaches it.\n")
    st = []
    for a in own:
        for kind, sid, txt in bk.starters(a):
            if kind in ("kind", "actor", "action"):
                st.append((sid, a, txt))
    if st:
        out.append("**Its own actions that other things start:**\n")
        out.append("| started by | runs | full answer |")
        out.append("|---|---|---|")
        for sid, a, txt in st:
            out.append(f"| {cell(txt)} (`{sid}`) | {a} | {link(rel, answer_path(a), 'open')} |")
        out.append("")
    out.append(END)
    return "\n".join(out) + "\n"


def action_pointer(bk, aid):
    rel = bk.actions[aid]["rel"]
    return (f"{START}\n> **Full answer:** {link(rel, answer_path(aid), answer_path(aid))} joins this page with every linked thing, "
            f"person part way through, kind, trigger and question it reaches.\n{END}\n")


def screens_block(bk, rel):
    out = [START, "**What happens when you press it.** Each control's action has one answer page.\n",
           "| control | words shown | answer page |", "|---|---|---|"]
    for cid, r in sorted(bk.controls.items()):
        acts = [a for a in control_actions(r) if a in bk.actions]
        if acts:
            pages = " or ".join(link(rel, answer_path(a), answer_path(a)) for a in acts)
            out.append(f"| {cid} | {cell(r['control (words shown)'])} | {pages} |")
    out.append("")
    out.append(END)
    return "\n".join(out) + "\n"


def insert_before(text, anchor, block):
    i = text.find("\n" + anchor)
    if i < 0:
        return text.rstrip("\n") + "\n\n" + block
    return text[: i + 1] + block + "\n" + text[i + 1:]


def pages_with_blocks(B, root):
    """Every hand page that gets a block, with its new full text."""
    bk = Book(B)
    out = {}
    for rel in B["files"]:
        with open(os.path.join(root, rel)) as f:
            raw = f.read()
        base = strip_blocks(raw)
        fm = B["pages"][rel]
        kind, pid = fm.get("kind"), fm.get("id")
        if kind == "thing" and pid in bk.things:
            blk = reaches_me(bk, pid)
            new = base.rstrip("\n") + "\n\n" + blk if bk.things[pid]["status"] == "planned" else insert_before(base, "## 8. Conditions", blk)
        elif kind == "action" and pid in bk.actions:
            new = insert_before(base, "## 1. What it does", action_pointer(bk, pid))
        elif kind == "screens":
            new = insert_before(base, "## Screens", screens_block(bk, rel))
        else:
            continue
        out[rel] = new
    return out


def build_answers(B):
    bk = Book(B)
    out = {"answers/index.md": answers_index(bk)}
    for a in sorted(bk.actions):
        rel, text = answer_page(bk, a)
        out[rel] = text
    return out
