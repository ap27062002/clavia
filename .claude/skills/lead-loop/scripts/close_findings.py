#!/usr/bin/env python3
"""N5.1 of the nightly run: closes findings, only with proof.

    python3 close_findings.py --findings <work>/findings --date <yyyy-mm-dd> \
        --close F-2026-10-01-1=<commit sha or ticket key> [--close ...] [--done-tickets done.json] \
        [--report <work>/nightly/<date>/report.json]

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
A closed bullet gets "(closed <date>: <ref>)", or "(closed <date>: <ref>, its diff removes the
quoted line)", and moves, with its sub-lines, to closed/<same file>.
Never deletes a finding. Closes at most --cap a run.
An id on more than one open bullet is refused, because the proof cannot say which one it closes.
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


def open_bullet(fid):
    """The first line of an open bullet that starts with this id, in the shapes the split writes:
    `- <id> · ...` and `- **<anything with no **>** <id> · ...` (also with `* `)."""
    return re.compile(rf"[-*] (?:\*\*[^*\n]+?\*\* )?{re.escape(fid)}(?![\w-])")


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
SC = CF._scan_common()  # scan-gaps' SRC and quote_found


def _git(repo, *args):
    return subprocess.run(["git", *args], cwd=repo, capture_output=True, text=True, errors="replace")


def _diff_removes_quote(repo, ref, bullet, alias_map):
    """True when the commit's diff removes a line holding the bullet's quoted words from the file its
    source names, and the words are in that file neither just after the commit nor now."""
    m = SC.SRC.fullmatch(CF.source_in(bullet))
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


def _find(findings_dir, fid):
    """[(path, start, end)] of every open bullet with this id.

    Looks only at top-level .md files; os.path.isfile skips closed/ and logs/.
    """
    found = []
    for name in sorted(os.listdir(findings_dir)):
        path = os.path.join(findings_dir, name)
        if not (name.endswith(".md") and name != "README.md" and os.path.isfile(path)):
            continue
        lines = open(path, encoding="utf-8").read().splitlines()
        for i, l in enumerate(lines):
            if open_bullet(fid).match(l):
                j = i + 1
                while j < len(lines) and lines[j].startswith((" ", "\t")):
                    j += 1
                found.append((path, i, j))
    return found


def close(findings_dir, closes, date, repo, done_tickets, cap=50, alias_map=None):
    out = {"closed": [], "refused": []}
    for fid, ref in closes.items():
        if len(out["closed"]) >= cap:
            out["refused"].append({"id": fid, "why": f"over the cap of {cap}"})
            continue
        where = _find(findings_dir, fid)
        if not where:
            out["refused"].append({"id": fid, "why": "no open finding with this id"})
            continue
        if len(where) > 1:
            files = ", ".join(os.path.basename(p) for p, _i, _j in where)
            out["refused"].append({"id": fid, "why": f"{len(where)} open findings use this id ({files}); a person closes the right one by hand"})
            continue
        path, i, j = where[0]
        lines = open(path, encoding="utf-8").read().splitlines()
        by_diff = False
        if not (ref in done_tickets or _commit_names(repo, ref, fid)):
            by_diff = _diff_removes_quote(repo, ref, "\n".join(lines[i:j]), alias_map or {})
            if not by_diff:
                out["refused"].append({"id": fid, "why": f"{ref} is not a Done ticket, a commit that names {fid}, "
                                                         f"or a commit whose diff removes the words it quotes from its file"})
                continue
        shown = ref[:12] if re.fullmatch(r"[0-9a-f]{7,40}", ref) else ref
        how = ", its diff removes the quoted line" if by_diff else ""
        block = [lines[i] + f" (closed {date}: {shown}{how})"] + lines[i + 1:j]
        rest = lines[:i] + lines[j:]
        dest = os.path.join(findings_dir, "closed", os.path.basename(path))
        os.makedirs(os.path.dirname(dest), exist_ok=True)
        new = not os.path.exists(dest)
        with open(dest, "a", encoding="utf-8") as fh:
            if new:
                fh.write(f"# Closed findings: {os.path.basename(path)[:-3]}\n\n")
            fh.write("\n".join(block) + "\n")
        with open(path, "w", encoding="utf-8") as fh:
            fh.write("\n".join(rest) + "\n")
        out["closed"].append(fid)
    return out


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--findings", required=True)
    ap.add_argument("--date", required=True)
    ap.add_argument("--close", action="append", default=[])
    ap.add_argument("--done-tickets")
    ap.add_argument("--cap", type=int, default=50)
    ap.add_argument("--report")
    a = ap.parse_args()
    done = set(json.load(open(a.done_tickets))) if a.done_tickets else set()
    closes, bad = {}, []
    for c in a.close:
        if "=" in c:
            k, v = c.split("=", 1)
            closes[k] = v
        else:
            bad.append({"id": c, "why": "give it as F-yyyy-mm-dd-n=<ref>"})
    work = os.path.dirname(os.path.abspath(a.findings))
    got = close(a.findings, closes, a.date, os.getcwd(), done, a.cap, CF.alias_map(work))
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
