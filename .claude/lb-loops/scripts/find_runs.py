#!/usr/bin/env python3
"""Find the Claude sessions that worked on Legal Brain tickets and write one evidence digest per session.

    find_runs.py LB-595 [LB-596 ...]     sessions whose text names any of these tickets
    find_runs.py --session <id-prefix>   one session (for example the current one)
    find_runs.py --since 3               every Legal Brain session touched in the last 3 days
    options: --out <dir> (default ~/.lb-improve/runs/<stamp>)  --days 30 (how far back to look for ticket keys)

Each digest keeps what a learning pass needs, and little else:
  - the runner's own messages (system reminders stripped), with time,
  - the signals of a miss: tool errors, "denied"/"refused"/"failed" results, context compactions,
    and their correction words ("why", "again", "still", "not working", "I asked", "wrong"),
  - Claude's last text before each of their messages (what they were reacting to), cut short,
  - per session: start, end, length, number of their messages, tool errors and compactions.
Prints one line per session, sessions where the ticket is the main job (named in their first two messages) first,
then by how often the ticket is named. Read MAIN sessions fully; read a "side" one only where it names the ticket.
"""
import argparse, datetime, glob, json, os, re, sys, time

ROOT = os.path.expanduser("~/.claude/projects")
LB_PROJECT = re.compile(r"legal-brain|wt-lb-|ticket-sweeper", re.I)
CORRECTION = re.compile(
    r"\b(why (are|is|did|have|haven't|aren't|you)|again|still (not|no|the)|not working|doesn'?t work|i (have )?asked|"
    r"wrong|missed|you forgot|instead of|don'?t (ask|do)|stop|revert|undo|regression|not (fixed|solved))\b", re.I)
MISS_RESULT = re.compile(r"(denied|refused|not permitted|permission|failed|failing|error|exit code [1-9]|timed out|401|403|404|500)", re.I)


def text_of(content):
    if isinstance(content, str):
        return content
    if isinstance(content, list):
        out = []
        for x in content:
            if isinstance(x, dict) and x.get("type") == "text":
                out.append(x.get("text", ""))
        return "\n".join(out)
    return ""


def clean(t):
    t = re.sub(r"<system-reminder>.*?</system-reminder>", "", t, flags=re.S)
    return t.strip()


def scan(path, key_re=None):
    """Return the session's events, or None when it has no typed message (or never names a wanted ticket).

    Ticket keys are matched only in real work - the runner's messages, Claude's text, tool calls - never in system
    reminders, because the memory index is pasted into every session and names many tickets."""
    events, first, last, n_user, n_err, n_compact = [], None, None, 0, 0, 0
    named = key_re is None
    mentions, primary, user_seen = 0, False, 0
    last_assistant = ""
    for line in open(path, errors="ignore"):
        try:
            d = json.loads(line)
        except ValueError:
            continue
        ts = d.get("timestamp")
        if ts:
            first = first or ts
            last = ts
        if d.get("isSidechain"):
            continue
        if d.get("type") == "system" and "compact" in json.dumps(d).lower():
            n_compact += 1
            events.append((ts, "COMPACTION", ""))
            continue
        msg = d.get("message") or {}
        content = msg.get("content")
        if d.get("type") == "assistant":
            t = text_of(content)
            if t.strip():
                last_assistant = t.strip()
            if key_re:
                calls = [json.dumps(x.get("input", "")) for x in content or [] if isinstance(x, dict) and x.get("type") == "tool_use"]
                hits = len(key_re.findall(clean(t))) + sum(len(key_re.findall(c)) for c in calls)
                mentions += hits
                named = named or hits > 0
            continue
        if d.get("type") != "user" or d.get("isMeta"):
            continue
        if isinstance(content, list) and any(isinstance(x, dict) and x.get("type") == "tool_result" for x in content):
            for x in content:
                if not isinstance(x, dict) or x.get("type") != "tool_result":
                    continue
                body = x.get("content")
                body = text_of(body) if not isinstance(body, str) else body
                if x.get("is_error") or (body and MISS_RESULT.search(body[:400]) and len(body) < 2000):
                    if x.get("is_error"):
                        n_err += 1
                    events.append((ts, "TOOL-ERROR" if x.get("is_error") else "TOOL-SIGNAL", body[:400]))
            continue
        t = clean(text_of(content))
        if not t or t.startswith("<local-command") or t.startswith("<command-stdout") or t.startswith("<task-notification"):
            continue
        n_user += 1
        if key_re:
            hits = len(key_re.findall(t))
            mentions += hits
            named = named or hits > 0
            if hits and n_user <= 2:
                primary = True
        kind = "RUNNER*" if CORRECTION.search(t) else "RUNNER"
        if last_assistant:
            events.append((ts, "CLAUDE-BEFORE", last_assistant[-600:]))
        events.append((ts, kind, t[:2500]))
    if not n_user or not named:
        return None
    return {"mentions": mentions, "primary": primary, "first": first, "last": last, "users": n_user, "errors": n_err, "compactions": n_compact, "events": events}


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("tickets", nargs="*")
    ap.add_argument("--session")
    ap.add_argument("--since", type=float, help="days")
    ap.add_argument("--days", type=float, default=30)
    ap.add_argument("--out")
    a = ap.parse_args()
    if not (a.tickets or a.session or a.since):
        ap.error("give ticket keys, --session or --since")
    out = a.out or os.path.expanduser(f"~/.lb-improve/runs/{datetime.datetime.now():%Y%m%d-%H%M%S}")
    os.makedirs(out, exist_ok=True)
    horizon = time.time() - 86400 * (a.since if a.since else a.days)
    keys = [k.upper() if k.upper().startswith("LB-") else f"LB-{k}" for k in a.tickets]
    key_re = re.compile(r"\b(" + "|".join(re.escape(k) for k in keys) + r")\b", re.I) if keys else None
    found = []
    for path in glob.glob(ROOT + "/*/*.jsonl"):
        sid = os.path.basename(path)[:-6]
        if a.session:
            if not sid.startswith(a.session):
                continue
        else:
            if os.path.getmtime(path) < horizon or not LB_PROJECT.search(path):
                continue
            if key_re:
                with open(path, errors="ignore") as f:
                    if not key_re.search(f.read()):
                        continue
        s = scan(path, key_re if not a.session else None)
        if not s:
            continue
        dest = os.path.join(out, f"{(s['first'] or '')[:10]}_{sid[:8]}.md")
        with open(dest, "w") as o:
            o.write(f"# session {sid}\nproject: {os.path.basename(os.path.dirname(path))}\nraw: {path}\n")
            o.write(f"from {s['first']} to {s['last']}; runner messages {s['users']}; tool errors {s['errors']}; "
                    f"compactions {s['compactions']}\n")
            o.write(f"ticket mentions {s['mentions']}; main ticket of the session: {'yes' if s['primary'] else 'no'}\n")
            o.write("RUNNER* = a message with correction words. Read the raw file for anything cut short.\n\n")
            for ts, kind, body in s["events"]:
                o.write(f"--- [{ts}] {kind}\n{body}\n\n")
        found.append(("MAIN" if s["primary"] else "side", s["mentions"], s["first"] or "", s["users"], s["errors"],
                      s["compactions"], dest))
    print("main/side\tmentions\tstart\this msgs\ttool errors\tcompactions\tdigest")
    for row in sorted(found, key=lambda r: (r[0] != "MAIN", -r[1], r[2])):
        print(*row, sep="\t")
    print(f"{len(found)} session(s) -> {out}", file=sys.stderr)
    return 0 if found else 1


if __name__ == "__main__":
    sys.exit(main())
