#!/usr/bin/env python3
"""N5.1 of the nightly run: closes findings, only with proof.

    python3 close_findings.py --book <book> --work <work> --date <yyyy-mm-dd> \
        --close F-2026-10-01-1=<commit sha or ticket key> [--close ...] [--done-tickets done.json] \
        [--report <work>/nightly/<date>/report.json] [--find [--days 7]]

The findings are the rows of <book>/data/findings.json (write-prd's data.py). A finding is open while its
status is open. Only a row's own id names it: an id inside another finding's text or options is a mention.
--work is read for <work>/inventory.json, to read a source's alias to its folder.
--find reads every open finding and the last --days days of commits, and closes each one a commit
proves fixed: its message says "fixes <id>" (fixed, closes, resolves), or its diff removes the quoted
words. A message that only names the id is not enough for --find. It needs no agent and no --close.

Proof is one of three:
- a key in --done-tickets (a JSON list of Done ticket keys, read in the morning run);
- a commit in this repo whose message names the finding's id;
- a commit whose diff removes a line holding the words the finding quotes, from the file its source
  names (`alias:path "words"`; a line number after the path is dropped, as N2 drops it). The words
  must be gone from that file just after the commit and now: a `;` added, or the call moved into a
  helper, leaves them in, so it is no fix. The alias is read to its folder the way N2 reads it
  (<work>/inventory.json and the book's alias table), so the same path under another folder is
  another file. People who fix code do not know finding ids, so most fixes name none; the removed
  words are the proof. The close line says so, for a person to check.
A closed finding gets status fixed and becomes "<date>: <ref>", or "<date>: <ref>, its diff removes the
quoted line". Its text and options stay as they were.
Never deletes a finding. Closes at most --cap a run.
A findings file data.py refuses (one id on two rows, a row with a missing field) closes nothing: every close
is refused with the file's faults, because the proof cannot say which row it closes.
--report adds the closed count to counts.findings_closed and each refusal to failures.
"""
import argparse
import importlib.util
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.realpath(__file__))


def _id_pattern(fid):
    return rf"(?<![\w-]){re.escape(fid)}(?![\w-])"


def _commit_names(repo, ref, fid):
    if ref.startswith("-"):
        return False
    r = subprocess.run(["git", "log", "-1", "--format=%B", ref], cwd=repo, capture_output=True, text=True)
    return r.returncode == 0 and re.search(_id_pattern(fid), r.stdout) is not None


def _code_findings():
    spec = importlib.util.spec_from_file_location("nightly_code_findings", os.path.join(HERE, "code_findings.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


CF = _code_findings()   # source_in and alias_map: one reader of a source, shared with N2
SC = CF._scan_common()  # scan-gaps' SRC and quote_found, and write-prd's data.py as SC.data


def _git(repo, *args):
    return subprocess.run(["git", *args], cwd=repo, capture_output=True, text=True, errors="replace")


def _diff_removes_quote(repo, ref, said, alias_map):
    """True when the commit's diff removes a line holding the finding's quoted words from the file its
    source names, and the words are in that file neither just after the commit nor now. `said`: the finding's
    text and options (said_of)."""
    m = SC.SRC.fullmatch(CF.source_in(said))
    if not m or ref.startswith("-") or not alias_map.get(m["alias"]):
        return False
    if SC.quote_found(m.group(0), alias_map) is None:
        return False  # the words are still in the file: the bug is still there
    top, diff = _git(repo, "rev-parse", "--show-toplevel"), _git(repo, "show", "--format=", "--unified=0", ref)
    if top.returncode != 0 or diff.returncode != 0:
        return False
    root = os.path.realpath(top.stdout.strip())
    target = os.path.relpath(os.path.realpath(os.path.join(alias_map[m["alias"]], m["path"])), root)
    after = _git(repo, "show", f"{ref}:{target}")
    if after.returncode == 0 and m["quote"] in after.stdout:
        return False  # this commit left the words in (a ; added, the call moved into a helper)
    current = None
    for line in diff.stdout.splitlines():
        if line.startswith("--- "):
            current = line[6:] if line.startswith("--- a/") else None
        elif line.startswith("-") and current == target and m["quote"] in line:
            return True
    return False


def said_of(row):
    """A finding's text and its options, one per line: where its source quote is."""
    return "\n".join([str(row.get("text") or "")] + [str(o) for o in row.get("options") or []])


def open_findings(book):
    """[(id, text and options)] of every open finding in <book>/data/findings.json."""
    return [(r["id"], said_of(r)) for r in SC.data.load(book, "findings") if r["status"] == "open"]


def find_closes(book, repo, alias_map, days=7):
    """{id: commit} for each open finding a commit from the last `days` days proves fixed. No agent: the
    script reads every open finding and every commit itself, so the step can never be skipped.
    Only strong proof counts here: the message says "fixes <id>" (or fixed, closes, resolves), or the
    diff removes the quoted words. A message that only names the id is not enough: on 2026-11-29 all
    34 such commits were the ones that wrote or moved the finding, not ones that fixed it."""
    since = f"--since={days} days ago"
    log = _git(repo, "log", since, "--format=%H%x1f%B%x1e")
    commits = [c.split("\x1f", 1) for c in log.stdout.split("\x1e") if "\x1f" in c] if log.returncode == 0 else []
    found = {}
    for fid, said in open_findings(book):
        if fid in found:
            continue
        says_fixed = re.compile(r"\b(?:fix(?:es|ed)?|close[sd]?|resolve[sd]?)\b[ :]*(?:finding )?" + _id_pattern(fid), re.I)
        sha = next((h.strip() for h, msg in commits if fid in msg and says_fixed.search(msg)), None)
        if not sha:
            m = SC.SRC.fullmatch(CF.source_in(said))
            if m and alias_map.get(m["alias"]) and SC.quote_found(m.group(0), alias_map) is not None:
                path = os.path.join(alias_map[m["alias"]], m["path"])
                touched = _git(repo, "log", since, "--format=%H", "--", path)
                sha = next((h for h in touched.stdout.split() if _diff_removes_quote(repo, h, said, alias_map)), None)
        if sha:
            found[fid] = sha
    return found


def close(book, closes, date, repo, done_tickets, cap=50, alias_map=None):
    out = {"closed": [], "refused": []}
    try:
        rows = SC.data.load(book, "findings")
    except SC.data.DataError as e:
        out["refused"] = [{"id": fid, "why": f"the findings cannot be read, so no close is sure: {e}"} for fid in closes]
        return out
    by_id = {r["id"]: r for r in rows}
    for fid, ref in closes.items():
        if len(out["closed"]) >= cap:
            out["refused"].append({"id": fid, "why": f"over the cap of {cap}"})
            continue
        row = by_id.get(fid)
        if not row or row["status"] != "open":
            out["refused"].append({"id": fid, "why": "no open finding with this id"})
            continue
        by_diff = False
        if not (ref in done_tickets or _commit_names(repo, ref, fid)):
            by_diff = _diff_removes_quote(repo, ref, said_of(row), alias_map or {})
            if not by_diff:
                out["refused"].append({"id": fid, "why": f"{ref} is not a Done ticket, a commit that names {fid}, "
                                                         f"or a commit whose diff removes the words it quotes from its file"})
                continue
        shown = ref[:12] if re.fullmatch(r"[0-9a-f]{7,40}", ref) else ref
        how = ", its diff removes the quoted line" if by_diff else ""
        row.update(status="fixed", becomes=f"{date}: {shown}{how}")
        out["closed"].append(fid)
    if out["closed"]:
        SC.data.save(book, "findings", rows)
    return out


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--book", required=True, help="the book whose data/findings.json holds the findings")
    ap.add_argument("--work", required=True, help="the work folder: its inventory.json reads a source's alias")
    ap.add_argument("--date", required=True)
    ap.add_argument("--close", action="append", default=[])
    ap.add_argument("--done-tickets")
    ap.add_argument("--cap", type=int, default=50)
    ap.add_argument("--report")
    ap.add_argument("--find", action="store_true", help="find the closes itself, from the last --days days of commits")
    ap.add_argument("--days", type=int, default=7)
    a = ap.parse_args()
    done = set(json.load(open(a.done_tickets))) if a.done_tickets else set()
    closes, bad = {}, []
    for c in a.close:
        if "=" in c:
            k, v = c.split("=", 1)
            closes[k] = v
        else:
            bad.append({"id": c, "why": "give it as F-yyyy-mm-dd-n=<ref>"})
    aliases = CF.alias_map(os.path.abspath(a.work))
    if a.find:
        try:
            for fid, sha in find_closes(a.book, os.getcwd(), aliases, a.days).items():
                closes.setdefault(fid, sha)
        except SC.data.DataError as e:
            bad.append({"id": "--find", "why": f"the findings cannot be read: {e}"})
    got = close(a.book, closes, a.date, os.getcwd(), done, a.cap, aliases)
    got["refused"] = bad + got["refused"]
    for r in got["refused"]:
        print(f"refused {r['id']}: {r['why']}")
    print(f"{len(got['closed'])} closed, {len(got['refused'])} refused")
    if a.report:
        try:
            rep = json.load(open(a.report, encoding="utf-8")) if os.path.exists(a.report) else {}
            if not isinstance(rep, dict):
                raise ValueError("not a JSON object")
        except (OSError, ValueError) as e:
            print(f"refused: cannot read the report {a.report}: {e}")
            sys.exit(1)
        counts = rep.setdefault("counts", {})
        counts["findings_closed"] = counts.get("findings_closed", 0) + len(got["closed"])
        rep.setdefault("failures", []).extend({"step": "N5.1", "what": f"refused {r['id']}: {r['why']}"} for r in got["refused"])
        with open(a.report, "w", encoding="utf-8") as fh:
            json.dump(rep, fh, indent=1)
    sys.exit(1 if got["refused"] else 0)
