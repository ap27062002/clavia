#!/usr/bin/env python3
"""Check an agent step's answer and files by script, so a rule is enforced, not only written.

    python3 .claude/lb-loops/scripts/gate.py design  [--looks true|false]
    python3 .claude/lb-loops/scripts/gate.py verify  --answer .loop/out/verify.json [--asks .loop/out/asks.json] [--pass true|false]
    python3 .claude/lb-loops/scripts/gate.py again   --answer .loop/out/verify_again.json [--asks ...] [--pass true|false]

Writes .loop/gate-<mode>.json and prints it: {"ok": bool, "pass": bool, "errors": [...], "warnings": [...]}.
  ok    = the answer and its files follow the step's rules.
  pass  = the step's own pass AND ok (later steps read this pass, never the agent's alone).
An answer the loop could not hand over as JSON is never a failure of the agent: ok stays true, with a warning.
Always exits 0.
"""
import json, os, re, sys

ROOT = os.popen("git rev-parse --show-toplevel 2>/dev/null").read().strip() or os.getcwd()
os.chdir(ROOT)
args = sys.argv[1:]
mode = args[0] if args else ""


def opt(name, default=None):
    if name in args:
        i = args.index(name)
        return args[i + 1] if i + 1 < len(args) else default
    return default


def load(path):
    """JSON from a file the loop wrote from a step's output; None when it is not JSON."""
    if not path or not os.path.exists(path):
        return None
    text = open(path, encoding="utf-8").read().strip()
    if not text:
        return None
    try:
        return json.loads(text)
    except Exception:
        m = re.search(r"[\[{].*[\]}]", text, re.S)
        if m:
            try:
                return json.loads(m.group(0))
            except Exception:
                return None
    return None


errors, warnings = [], []
own_pass = (opt("--pass", "") or "").strip().lower()
own_pass = True if own_pass == "true" else False if own_pass == "false" else None


def design():
    looks = (opt("--looks", "") or "").lower() == "true"
    d = load(".loop/design.json")
    if d is None:
        errors.append("no .loop/design.json: write it (shape in .claude/lb-loops/references/prototype.md)")
        return
    for k in ("looks", "screens", "protoOnly", "accepted"):
        if k not in d:
            errors.append(f".loop/design.json has no \"{k}\" key")
    screens = d.get("screens") or []
    if (looks or d.get("looks")) and not screens:
        errors.append("looks is true but screens is empty: find the prototype screen, or stop")
    for i, s in enumerate(screens, 1):
        if not s.get("proto"):
            errors.append(f"screen {i} has no proto (#hash or design link)")
        md = s.get("design") or ""
        name = (s.get("proto") or "").strip("#/").replace("/", "-") or f"screen-{i}"
        cands = [md] if md else [f".loop/design/{name}.md"]
        have = [c for c in cands if c and os.path.exists(c) and os.path.getsize(c) > 200]
        if not have and not any(f.endswith(".md") and os.path.getsize(os.path.join(".loop/design", f)) > 200
                                for f in (os.listdir(".loop/design") if os.path.isdir(".loop/design") else [])):
            errors.append(f"screen {i}: no .loop/design/<screen>.md with the prototype markup and CSS rules")
        if not s.get("files"):
            warnings.append(f"screen {i} names no prototype files")
    for a in d.get("accepted") or []:
        why = str(a.get("why", "")).strip()
        if not re.match(r"^[ABCD]\b", why):
            errors.append(f"accepted \"{a.get('what', '?')}\": why must start with A, B, C or D and give the reason")


def verify(step):
    ans = load(opt("--answer"))
    asks = load(opt("--asks"))
    if ans is None:
        warnings.append(f"{step} answer not readable as JSON; not checked")
        return
    checks = ans.get("checks") or []
    if not checks:
        errors.append("no checks: write one check per expected result")
    for c in checks:
        what = str(c.get("what", "?"))[:80]
        if step == "verify" and not str(c.get("source", "")).strip():
            errors.append(f"check \"{what}\" has no source: name its book row, or move it to bookGaps")
        shot = str(c.get("screenshot", "")).strip()
        if shot and not shot.startswith("n/a") and not c.get("carried") and not os.path.exists(shot):
            errors.append(f"check \"{what}\": screenshot {shot} does not exist")
        if c.get("pass") is False and own_pass is True:
            errors.append(f"check \"{what}\" failed but the answer says pass true")
    if isinstance(asks, list):
        ins = [a for a in asks if isinstance(a, str) and a.strip().lower().startswith("in")]
        proved = [c for c in checks if "ask:" in str(c.get("what", "")).lower()]
        if len(proved) < len(ins):
            errors.append(f"{len(ins)} \"in\" asks but only {len(proved)} checks start with \"ask:\": "
                          "every in ask needs its own check")
    elif asks is not None:
        warnings.append("asks not a list; not checked")
    if step == "verify":
        try:
            dj = load(".loop/design.json") or {}
        except Exception:
            dj = {}
        if dj.get("screens") and not any(os.path.exists(f".loop/proof/match/{f}") for f in
                                         (os.listdir(".loop/proof/match") if os.path.isdir(".loop/proof/match") else [])
                                         if f.startswith("verify-")):
            errors.append("design.json has screens but no .loop/proof/match/verify-<n>.md: run proto.mjs compare")


if mode == "design":
    design()
elif mode in ("verify", "again"):
    verify(mode)
else:
    errors.append("usage: gate.py design|verify|again")

ok = not errors
res = {"ok": ok, "pass": bool(ok and (own_pass is not False)), "errors": errors[:12], "warnings": warnings[:6]}
if mode == "design":
    res["pass"] = ok
os.makedirs(".loop", exist_ok=True)
json.dump(res, open(f".loop/gate-{mode or 'x'}.json", "w"))
print(json.dumps(res))
