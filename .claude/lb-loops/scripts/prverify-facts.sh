#!/usr/bin/env bash
# bash .claude/lb-loops/scripts/prverify-facts.sh
# pr-verify's review_facts stage, after rebuild, resolve and checks. Finds by script what the review agent
# would otherwise work out by hand. Reads .loop/rebuild.json and .loop/pr-files.txt.
#   browser      true when the review must check the screen. false for a book, backend or other PR, and for a
#                chore/loop-* PR (the build loop already checked it on screen) when no app/ file had a conflict
#                and the base did not change the PR's app files since the PR was made.
#   browserWhy   the line the review puts in `checked` when browser is false.
#   appFiles     the PR's app/ files (first 40).
#   diffStat     the last line of git diff --stat for the rebuilt change.
#   scope        skillsFiles (files in .claude/skills/ or .claude/scripts/), lockWithoutPackage (lockfiles changed
#                with no package.json next to them changed), secretHits (file and kind of an added line that looks
#                like a secret; never its value).
# Writes .loop/review-facts.json. Always exits 0.
mkdir -p .loop
OUT=.loop/review-facts.json
jget() { node -e 'try{const v=JSON.parse(require("fs").readFileSync(process.argv[1],"utf8"))[process.argv[2]];process.stdout.write(v==null?"":(typeof v==="object"?JSON.stringify(v):String(v)))}catch(e){}' "$1" "$2"; }
B=$(jget .loop/rebuild.json base); [ -z "$B" ] && B=main
H=$(jget .loop/rebuild.json head)
KIND=$(jget .loop/rebuild.json kind)
CONFLICTS=$(jget .loop/rebuild.json conflicts)
APP=$(grep '^app/' .loop/pr-files.txt 2>/dev/null || true)
BASE_TOUCHED=""
if [ -n "$APP" ] && [ -n "$H" ]; then
  MB=$(git merge-base "origin/$B" "origin/$H" 2>/dev/null || true)
  [ -n "$MB" ] && BASE_TOUCHED=$(git diff --name-only "$MB" "origin/$B" -- $APP 2>/dev/null | head -20)
  [ -z "$MB" ] && BASE_TOUCHED="merge-base unknown"
fi
git diff --name-only "origin/$B...HEAD" > .loop/review-files.txt 2>/dev/null || : > .loop/review-files.txt
STAT=$(git diff --stat "origin/$B...HEAD" 2>/dev/null | tail -1)
git diff -U0 "origin/$B...HEAD" > .loop/review-added.diff 2>/dev/null || : > .loop/review-added.diff
KIND="$KIND" CONFLICTS="$CONFLICTS" H="$H" APP="$APP" BASE_TOUCHED="$BASE_TOUCHED" STAT="$STAT" node -e '
const fs = require("fs"), e = process.env
const lines = (s) => (s || "").split("\n").map((x) => x.trim()).filter(Boolean)
let conflicts = []; try { conflicts = JSON.parse(e.CONFLICTS || "[]") } catch (x) {}
const app = lines(e.APP), touched = lines(e.BASE_TOUCHED)
const files = lines(fs.readFileSync(".loop/review-files.txt", "utf8"))
let browser = false, browserWhy = ""
if (e.KIND !== "ui") browserWhy = "screen: none, kind " + (e.KIND || "unknown") + " (no app change)"
else if (!e.H.startsWith("chore/loop-")) browser = true
else if (!app.length) browser = true
else if (conflicts.some((f) => f.startsWith("app/"))) browser = true
else if (touched.length) browser = true
else browserWhy = "screen: skipped, checked on screen by the build loop; base did not touch its app files"
// added lines that look like a secret: file and kind only, never the value
const KINDS = [[/-----BEGIN [A-Z ]*PRIVATE KEY/, "private key"], [/ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}/, "GitHub token"],
  [/AKIA[0-9A-Z]{16}/, "AWS key"], [/sk-[A-Za-z0-9]{24,}/, "API key"],
  [/(password|passwd|secret|api[_-]?key|token)["\x27]?\s*[:=]\s*["\x27][^"\x27\s]{8,}["\x27]/i, "password or token assigned"]]
const hits = new Set(); let f = ""
for (const l of fs.readFileSync(".loop/review-added.diff", "utf8").split("\n")) {
  if (l.startsWith("+++ ")) { f = l.replace(/^\+\+\+ (b\/)?/, ""); continue }
  if (!l.startsWith("+")) continue
  const k = KINDS.find(([re]) => re.test(l)); if (k) hits.add(f + ": " + k[1])
}
const dir = (f) => f.replace(/[^/]*$/, "")
const locks = files.filter((f) => /(^|\/)(bun\.lock|pnpm-lock\.yaml|package-lock\.json)$/.test(f))
const lockWithoutPackage = locks.filter((f) => !files.includes(dir(f) + "package.json"))
const o = { kind: e.KIND, browser, browserWhy, appFiles: app.slice(0, 40), appFileCount: app.length,
  baseTouchedAppFiles: touched, diffStat: e.STAT,
  scope: { skillsFiles: files.filter((f) => /^\.claude\/(skills|scripts)\//.test(f)), lockWithoutPackage,
    secretHits: [...hits].slice(0, 20) } }
fs.writeFileSync(".loop/review-facts.json", JSON.stringify(o) + "\n")
' 2>/dev/null || printf '{"browser": true, "browserWhy": "", "failed": "prverify-facts.sh could not write its result"}\n' > "$OUT"
cat "$OUT"
exit 0
