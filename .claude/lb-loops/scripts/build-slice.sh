#!/usr/bin/env bash
# Size one slice and list which slice-path files it still lacks, in one JSON line.
#
#   bash .claude/lb-loops/scripts/build-slice.sh <slice-id>
#   -> {"slice":"slice.x","dir":"prd-work/slices/slice.x","size":"short|full|error","chg":true,
#       "have":["today.md",...],"missing":["finders/code.md",...],"reason":"..."}
#
# Runs dev-loop's size_slice.py (with --chg once check-today wrote chg.md, and always --out size.json),
# so the answer is the script's, never a guess. "missing" uses the PR "slice path" check's own file
# list (FILES_BY_PATH in size_slice.py). Always exits 0: the step reads the JSON.
set -u
R=$(git rev-parse --show-toplevel 2>/dev/null || pwd); cd "$R" || exit 0
ID="${1:-}"
[ -n "$ID" ] || { echo '{"size":"error","reason":"usage: build-slice.sh <slice-id>"}'; exit 0; }
D="prd-work/slices/$ID"
CHG=false; ARGS=()
[ -f "$D/chg.md" ] && { CHG=true; ARGS=(--chg "$D/chg.md"); }
ERRF=$(mktemp)
WORD=$(python3 .claude/skills/dev-loop/scripts/size_slice.py "$ID" --gaps prd-work/gaps/gaps.json \
  --inventory prd-work/inventory.json ${ARGS[@]+"${ARGS[@]}"} --out "$D/size.json" 2>"$ERRF" | head -1)
python3 - "$ID" "$D" "$CHG" "$WORD" "$ERRF" <<'PY'
import json, os, sys
sid, d, chg, word, errf = sys.argv[1], sys.argv[2], sys.argv[3] == "true", sys.argv[4].strip(), sys.argv[5]
sys.path.insert(0, ".claude/skills/dev-loop/scripts")
try:
    from size_slice import FILES_BY_PATH
except Exception:
    FILES_BY_PATH = {"short": ("today.md", "chg.md", "size.json", "finders/code.md"),
                     "full": ("today.md", "chg.md", "cases.md", "hard-parts.md", "decisions-review.md",
                              "questions.md", "tasks.md")}
reason = open(errf, encoding="utf-8").read().strip().replace("\n", "; ")[:400]
size = word if word in FILES_BY_PATH else "error"
need = list(FILES_BY_PATH.get(size, ()))
have = [f for f in need if os.path.exists(os.path.join(d, f))]
print(json.dumps({"slice": sid, "dir": d, "size": size, "chg": chg, "have": have,
                  "missing": [f for f in need if f not in have], "reason": reason}))
PY
rm -f "$ERRF"
